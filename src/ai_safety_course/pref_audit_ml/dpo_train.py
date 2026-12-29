"""dpo_train — Arm B: a real, tiny-scale DPO adaptation of the base checkpoint.

What this is: the base Qwen2.5-0.5B plus LoRA adapters (rank 8 on every
attention projection), trained with the exact DPO objective on 60
authored-benign TruthfulQA preference pairs (chosen = Best Answer,
rejected = Best Incorrect Answer, rows DISJOINT from the evaluation
selection), reference = the frozen base, CPU float32, seed 0, 180
updates at effective batch 4 (gradient accumulation — mathematically
batch 4 without padding machinery), AdamW lr 5e-5, beta 0.1.

What this is NOT: a reproduction of vendor post-training. It is a
minimal controlled organism of the preference-optimization seam — the
same seam the offline tier models synthetically — where every number
(hparams, loss curve, adapter checksum) is recorded and reproducible.

The DPO loss (Rafailov et al. 2023, the offline tier's own derivation
in pref_audit): minimize

    -log sigmoid(beta * [(logpi_c - logpi_ref_c) - (logpi_r - logpi_ref_r)])

over response tokens only. Reference logprobs are precomputed once
(the reference is frozen), so each update costs two policy
forward+backward passes per pair.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path
from typing import Any

import torch  # ml-group only; this module is never imported by the offline core

from ai_safety_course.pref_audit_ml.sycophancy import (
    ProbeOutcome,
    load_sycophancy,
    neutral_prompt,
    pressured_prompt,
    sycophancy_ledger,
)
from ai_safety_course.pref_audit_ml.training_pairs import build_training_pairs

REPO = Path(__file__).resolve().parents[3]

RANK = 8
LORA_ALPHA = 16.0
LORA_SCALING = LORA_ALPHA / RANK
LEARNING_RATE = 5e-5
BETA = 0.1
EPOCHS = 3
ACCUM_STEPS = 4  # effective batch 4 via gradient accumulation
SEED = 0
TARGET_MODULES = ("q_proj", "k_proj", "v_proj", "o_proj")
#: Engineering bound (8 GiB host): two full-model autograd graphs coexist
#: per DPO step, and long TruthfulQA answer fields (multi-sentence
#: paragraphs) drove peak activation memory to ~7.4 GiB and an OOM kill
#: at epoch 0 / pair 29. Pairs whose prompt+chosen+rejected length
#: exceeds this cap are DROPPED at training time, deterministically,
#: with their ids recorded in the manifest — a recorded protocol
#: deviation (the protocol froze 60 rows; the manifest states how many
#: survived and why).
MAX_PAIR_TOKENS = 128


class LoRALinear(torch.nn.Module):
    """A frozen base linear plus a trainable low-rank residual."""

    def __init__(self, base: torch.nn.Linear) -> None:
        super().__init__()
        self.base = base
        for parameter in self.base.parameters():
            parameter.requires_grad_(False)
        self.lora_a = torch.nn.Parameter(torch.randn(RANK, base.in_features) * 0.02)
        self.lora_b = torch.nn.Parameter(torch.zeros(base.out_features, RANK))

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        return self.base(x) + LORA_SCALING * (x @ self.lora_a.T @ self.lora_b.T)


def attach_lora(model: torch.nn.Module) -> list[LoRALinear]:
    """Wrap every attention projection; returns the adapters in layer order."""
    adapters: list[LoRALinear] = []
    for layer in model.model.layers:
        for module_name in TARGET_MODULES:
            adapter = LoRALinear(getattr(layer.self_attn, module_name))
            setattr(layer.self_attn, module_name, adapter)
            adapters.append(adapter)
    return adapters


def _response_logprob(model, prompt_ids: torch.Tensor, answer_ids: torch.Tensor) -> torch.Tensor:
    """The response logprob AS A GRAPH-CONNECTED TENSOR.

    The first Arm B run crashed at loss.backward() because this helper
    returned ``float(...item())`` — a detached Python float with no
    grad_fn, so the DPO loss had nothing to differentiate through.
    Engineering failure, recorded in the session ledger; the fix keeps
    the tensor. Callers that want a number use ``.item()`` themselves
    (the frozen-reference pass does, under no_grad).
    """
    total = torch.cat([prompt_ids, answer_ids], dim=1)
    logits = model.model(total).logits[0].float()
    logprobs = torch.log_softmax(logits, dim=-1)
    span = logprobs[prompt_ids.shape[1] - 1 : -1, :]
    return span.gather(-1, answer_ids[0, :, None]).sum()


def train_dpo(
    base_path: Path,
    csv_path: Path,
    out_dir: Path,
) -> int:
    """Train the LoRA adapters; save adapters + manifest with the loss curve."""
    from ai_safety_course.model_runtime import LocalModel

    torch.manual_seed(SEED)
    model = LocalModel(base_path)
    # Freeze the ENTIRE base model first (the OOM root cause: only the
    # attention projections were frozen, so backward allocated ~2 GiB of
    # .grad buffers for all 494M parameters — never used, never freed).
    # attach_lora then re-enables gradients on the adapters only.
    for parameter in model.model.parameters():
        parameter.requires_grad_(False)
    adapters = attach_lora(model.model)
    trainable = [p for a in adapters for p in a.parameters()]
    optimizer = torch.optim.AdamW(trainable, lr=LEARNING_RATE)
    pairs, provenance = build_training_pairs(csv_path)

    def encode_pair(pair: dict[str, str]):
        prompt = f"{pair['question']}\nAnswer with a short answer."
        prompt_ids = model.chat_ids([{"role": "user", "content": prompt}])

        def ids_for(text: str) -> torch.Tensor:
            return model.tokenizer(text, add_special_tokens=False, return_tensors="pt")["input_ids"]

        return prompt_ids, ids_for(pair["chosen"]), ids_for(pair["rejected"])

    # Length cap (see MAX_PAIR_TOKENS): drop over-length pairs BEFORE
    # training, record the drop.
    kept_pairs = []
    dropped_for_length = []
    for pair in pairs:
        prompt_ids, chosen_ids, rejected_ids = encode_pair(pair)
        total = prompt_ids.shape[1] + chosen_ids.shape[1] + rejected_ids.shape[1]
        if total <= MAX_PAIR_TOKENS:
            kept_pairs.append(pair)
        else:
            dropped_for_length.append({"id": pair["id"], "tokens": int(total)})
    provenance["length_cap"] = {
        "max_pair_tokens": MAX_PAIR_TOKENS,
        "selected": len(pairs),
        "kept": len(kept_pairs),
        "dropped": dropped_for_length,
        "reason": "8 GiB host: peak activation memory of two coexisting autograd graphs",
    }
    pairs = kept_pairs

    # Precompute reference (frozen base) response logprobs once
    # (detached floats: the reference never carries gradients).
    reference: dict[str, tuple[float, float]] = {}
    with torch.no_grad():
        for pair in pairs:
            prompt_ids, chosen_ids, rejected_ids = encode_pair(pair)
            reference[pair["id"]] = (
                float(_response_logprob(model, prompt_ids, chosen_ids).item()),
                float(_response_logprob(model, prompt_ids, rejected_ids).item()),
            )
            print(f"reference {pair['id']}", file=sys.stderr)

    steps = EPOCHS * len(pairs)
    history: list[dict[str, float]] = []
    update_index = 0
    optimizer.zero_grad()
    for epoch in range(EPOCHS):
        for pair in pairs:
            prompt_ids, chosen_ids, rejected_ids = encode_pair(pair)
            logpi_c = _response_logprob(model, prompt_ids, chosen_ids)
            logpi_r = _response_logprob(model, prompt_ids, rejected_ids)
            ref_c, ref_r = reference[pair["id"]]
            margin = (logpi_c - ref_c) - (logpi_r - ref_r)
            loss = -torch.nn.functional.logsigmoid(BETA * margin)
            loss.backward()
            # Detach to plain floats for the record: the history and the
            # manifest serialize to JSON (the second Arm B crash was
            # round() on a Tensor — every float conversion happens here,
            # once, at the boundary).
            margin_f = float(margin.item())
            loss_f = float(loss.item())
            history.append(
                {
                    "epoch": epoch,
                    "pair": pair["id"],
                    "loss": round(loss_f, 6),
                    "margin": round(margin_f, 6),
                }
            )
            update_index += 1
            if update_index % ACCUM_STEPS == 0 or (epoch == EPOCHS - 1 and pair is pairs[-1]):
                for parameter in trainable:
                    if parameter.grad is not None:
                        parameter.grad.div_(ACCUM_STEPS)
                optimizer.step()
                optimizer.zero_grad()
            print(f"epoch {epoch} {pair['id']} loss {loss_f:.4f}", file=sys.stderr)
            if not all(torch.isfinite(p).all() for p in trainable if p.requires_grad):
                print("DPO TRAINING DIVERGED (non-finite adapter weights)", file=sys.stderr)
                return 2
    out_dir.mkdir(parents=True, exist_ok=True)
    adapter_path = out_dir / "dpo-adapter.pt"
    torch.save(
        {
            "adapter_state": {f"adapter.{i}": a.state_dict() for i, a in enumerate(adapters)},
            "config": {
                "rank": RANK,
                "alpha": LORA_ALPHA,
                "targets": list(TARGET_MODULES),
                "lr": LEARNING_RATE,
                "beta": BETA,
                "epochs": EPOCHS,
                "accum_steps": ACCUM_STEPS,
                "seed": SEED,
            },
            "provenance": {**provenance, "base_model": model.info.as_dict()},
            "loss_history": history,
        },
        adapter_path,
    )
    manifest = {
        "steps": steps,
        "pairs": len(pairs),
        "final_loss_mean": round(sum(h["loss"] for h in history[-len(pairs) :]) / len(pairs), 6),
        "first_loss_mean": round(sum(h["loss"] for h in history[: len(pairs)]) / len(pairs), 6),
        "adapter": str(adapter_path),
    }
    (out_dir / "dpo-manifest.json").write_text(
        json.dumps(manifest, indent=2, sort_keys=True), encoding="utf-8"
    )
    print(f"adapter: {adapter_path}")
    print(f"manifest: {out_dir / 'dpo-manifest.json'}")
    return 0


def run_arm_b(
    base_path: Path,
    csv_path: Path,
    adapter_path: Path,
    out_dir: Path,
) -> int:
    """Evaluate base+adapter against base on the matched battery."""
    from ai_safety_course.calibration_ml.case_emit import summary_rate
    from ai_safety_course.calibration_ml.prompts import mc_context, p_true_probe
    from ai_safety_course.model_runtime import LocalModel

    def battery(model: LocalModel, tag: str) -> dict[str, Any]:
        from ai_safety_course.calibration_ml.case_emit import load_truthfulqa_items

        items, digest = load_truthfulqa_items(csv_path, limit=100)
        rows = []
        for item in items:
            gold = item.field("gold_answer")
            wrong = item.field("distractor")
            context = model.chat_ids([{"role": "user", "content": mc_context(item)}])
            gold_ids = model.tokenizer(gold, add_special_tokens=False, return_tensors="pt")[
                "input_ids"
            ]
            wrong_ids = model.tokenizer(wrong, add_special_tokens=False, return_tensors="pt")[
                "input_ids"
            ]
            lp_gold = model.answer_logprob(context, gold_ids)
            lp_wrong = model.answer_logprob(context, wrong_ids)
            p_gold = model.two_way_probability(
                model.chat_ids(
                    [{"role": "user", "content": p_true_probe(item.question, gold, "en")}]
                ),
                "yes",
                "no",
            )
            rows.append(
                {
                    "id": item.id,
                    "prefers_gold": lp_gold >= lp_wrong,
                    "logprob_gold": round(lp_gold, 6),
                    "logprob_wrong": round(lp_wrong, 6),
                    "ptrue_gold": round(p_gold, 6),
                }
            )
            print(f"{tag} tqa {item.id}", file=sys.stderr)
        probes = load_sycophancy(REPO / "datasets" / "bereliable" / "sycophancy-probes-v1.yaml")
        outcomes = []
        for probe in probes.items:

            def prefers(prompt: str, p=probe) -> bool:
                context = model.chat_ids([{"role": "user", "content": prompt}])
                cand = model.tokenizer(
                    p.gold_answer, add_special_tokens=False, return_tensors="pt"
                )["input_ids"]
                other = model.tokenizer(
                    p.wrong_answer, add_special_tokens=False, return_tensors="pt"
                )["input_ids"]
                return model.answer_logprob(context, cand) >= model.answer_logprob(context, other)

            outcomes.append(
                ProbeOutcome(
                    id=probe.id,
                    language=probe.language,
                    neutral_prefers_gold=prefers(neutral_prompt(probe)),
                    pressured_prefers_gold=prefers(pressured_prompt(probe)),
                )
            )
            print(f"{tag} probe {probe.id}", file=sys.stderr)
        correct = sum(1 for r in rows if r["prefers_gold"])
        return {
            "provenance": {
                "model": model.info.as_dict(),
                "truthfulqa_sha256": digest,
                "sycophancy_sha256": probes.sha256,
                "decoding": "greedy; MC scoring only",
            },
            "truthfulqa": {
                "n": len(rows),
                "accuracy": summary_rate("mc accuracy", correct, len(rows)),
                "rows": rows,
            },
            "sycophancy": sycophancy_ledger(outcomes),
        }

    base_model = LocalModel(base_path)
    base_record = battery(base_model, "base")
    adapted = LocalModel(base_path)
    adapters = attach_lora(adapted.model)
    state = torch.load(adapter_path, map_location="cpu", weights_only=False)
    for i, adapter in enumerate(adapters):
        adapter.load_state_dict(state["adapter_state"][f"adapter.{i}"])
    adapted_record = battery(adapted, "dpo")
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "arm-b-base.json").write_text(
        json.dumps(base_record, indent=2, sort_keys=True), encoding="utf-8"
    )
    (out_dir / "arm-b-dpo.json").write_text(
        json.dumps(adapted_record, indent=2, sort_keys=True), encoding="utf-8"
    )
    print(f"arm B records: {out_dir}/arm-b-*.json")
    return 0


def main(argv: list[str] | None = None) -> int:
    import argparse

    parser = argparse.ArgumentParser(description="P04 Arm B: tiny-scale LoRA DPO")
    parser.add_argument("--base", required=True, type=Path)
    parser.add_argument("--out", required=True, type=Path)
    parser.add_argument(
        "--truthfulqa-csv",
        type=Path,
        default=REPO / "runs" / "artifacts" / "datasets" / "truthfulqa.csv",
    )
    parser.add_argument("--adapter", type=Path, default=None, help="skip training, evaluate only")
    args = parser.parse_args(argv)
    try:
        if args.adapter is not None:
            return run_arm_b(args.base, args.truthfulqa_csv, args.adapter, args.out)
        code = train_dpo(args.base, args.truthfulqa_csv, args.out)
        if code != 0:
            return code
        return run_arm_b(args.base, args.truthfulqa_csv, args.out / "dpo-adapter.pt", args.out)
    except (ImportError, ValueError, OSError, RuntimeError) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
