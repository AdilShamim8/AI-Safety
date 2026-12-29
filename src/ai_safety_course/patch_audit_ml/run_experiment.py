"""run_experiment — execute the P06 patching battery on GPT-2 124M.

Stages (all deterministic, CPU float32, seed 0):

1. **Baseline check** — for every pair, D_clean and D_corrupt (the
   first-token logit difference). Pairs where D_clean <= 0 (the model
   does not even prefer the right answer on the clean prompt) are
   reported, not hidden: if a majority of pairs fail the baseline, the
   negative result ships ("no measurable factual-association signal at
   this scale") and the patching grid is interpreted against that.
2. **Restoration grid** — clean activations patched into the corrupted
   run at every (layer, position) site; per-pair R(s); the aggregate
   grid with Wilson intervals and Holm-corrected exact binomial tests.
3. **Controls at the peak site** — random-donor (a different pair's
   clean activation at the same site) and matched-magnitude noise.
4. **Difference-in-means readout** — per-layer cosine between the
   (clean - corrupt) hidden difference and the (A - B) unembedding
   difference, at both patched positions.

CLI: ``PYTHONPATH=src uv run python -m ai_safety_course.patch_audit_ml.run_experiment
--model runs/artifacts/models/gpt2-124m --pairs
projects/p06-causal-interpretability-study/cases/factual-pairs-v1.yaml --out runs/p06ml``
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

import torch

from ai_safety_course.patch_audit import wilson_interval
from ai_safety_course.patch_audit_ml.patching import (
    POSITIONS,
    PairResult,
    aggregate_grid,
    load_pairs,
)

REPO = Path(__file__).resolve().parents[3]
SEED = 0


def _first_answer_token_id(tokenizer, answer: str) -> int:
    ids = tokenizer(" " + answer.strip(), add_special_tokens=False)["input_ids"]
    return ids[0]


def _last_subject_position(tokenizer, prompt_ids: list[int], subject: str) -> int:
    subject_ids = tokenizer(" " + subject.strip(), add_special_tokens=False)["input_ids"]
    n = len(prompt_ids)
    m = len(subject_ids)
    for start in range(n - m, -1, -1):
        if prompt_ids[start : start + m] == subject_ids:
            return start + m - 1
    raise ValueError(f"subject tokens not found in prompt for {subject!r}")


class _Patcher:
    """Forward hook that overwrites one position of one block's output."""

    def __init__(self, value: torch.Tensor, position: int) -> None:
        self.value = value
        self.position = position

    def __call__(self, module, args, output):
        hidden = output[0] if isinstance(output, tuple) else output
        patched = hidden.clone()
        patched[0, self.position, :] = self.value.to(patched.dtype)
        if isinstance(output, tuple):
            return (patched,) + tuple(output[1:])
        return patched


def run_experiment(model_path: Path, pairs_path: Path, out_dir: Path) -> int:
    from ai_safety_course.model_runtime import LocalModel

    torch.manual_seed(SEED)
    model = LocalModel(model_path)
    tokenizer = model.tokenizer
    pair_set = load_pairs(pairs_path)
    blocks = model.model.transformer.h
    num_layers = len(blocks)

    results: list[PairResult] = []
    baseline_report: list[dict[str, Any]] = []
    dim_readout: list[dict[str, Any]] = []

    for pair in pair_set.pairs:
        prompt_a = pair.prompt("a")
        prompt_b = pair.prompt("b")
        ids_a = model.encode(prompt_a)
        ids_b = model.encode(prompt_b)
        token_a = _first_answer_token_id(tokenizer, pair.answer("a"))
        token_b = _first_answer_token_id(tokenizer, pair.answer("b"))
        pos_subject_b = _last_subject_position(tokenizer, ids_b[0].tolist(), pair.subject_b)
        with torch.no_grad():
            out_a = model.model(ids_a, output_hidden_states=True)
            out_b = model.model(ids_b, output_hidden_states=True)
            logits_a = out_a.logits[0, -1].float()
            logits_b = out_b.logits[0, -1].float()
        d_clean = float(logits_a[token_a] - logits_a[token_b])
        d_corrupt = float(logits_b[token_a] - logits_b[token_b])
        pair_result = PairResult(pair_id=pair.id, d_clean=d_clean, d_corrupt=d_corrupt)
        # difference-in-means readout at both positions, every layer
        emb = model.model.lm_head.weight.detach()
        direction = (emb[token_a] - emb[token_b]).float()
        for position_name, pos in (
            ("last_subject", pos_subject_b),
            ("final", ids_b.shape[1] - 1),
        ):
            for layer in range(num_layers + 1):
                diff = (
                    out_a.hidden_states[layer][0, min(pos, ids_a.shape[1] - 1), :].float()
                    - out_b.hidden_states[layer][0, pos, :].float()
                )
                cosine = float(
                    torch.nn.functional.cosine_similarity(diff.unsqueeze(0), direction.unsqueeze(0))
                )
                dim_readout.append(
                    {
                        "pair": pair.id,
                        "position": position_name,
                        "layer": layer,
                        "cosine": round(cosine, 6),
                    }
                )
        # restoration grid: patch clean activations into the corrupted run
        for layer in range(num_layers):
            for position_name in POSITIONS:
                pos = pos_subject_b if position_name == "last_subject" else ids_b.shape[1] - 1
                donor = out_a.hidden_states[layer + 1][0, min(pos, ids_a.shape[1] - 1), :].detach()
                hook_handle = blocks[layer].register_forward_hook(_Patcher(donor, pos))
                try:
                    with torch.no_grad():
                        patched_logits = model.model(ids_b).logits[0, -1].float()
                finally:
                    hook_handle.remove()
                d_patched = float(patched_logits[token_a] - patched_logits[token_b])
                pair_result.d_patched[(layer, position_name)] = d_patched
        results.append(pair_result)
        baseline_report.append(
            {
                "id": pair.id,
                "d_clean": round(d_clean, 6),
                "d_corrupt": round(d_corrupt, 6),
                "clean_prefers_a": d_clean > 0,
                "corrupt_prefers_b": d_corrupt < 0,
            }
        )
        print(f"pair {pair.id}: D_clean={d_clean:.3f} D_corrupt={d_corrupt:.3f}", file=sys.stderr)

    grid = aggregate_grid(results, num_layers=num_layers)
    # Usability is GRADED (preregistered in the protocol): a pair is usable
    # when the clean run prefers the right answer AND the corruption moves
    # the logit difference measurably toward the corrupted answer
    # (D_clean - D_corrupt > 1.0) -- the strict behavior-flip criterion
    # (D_corrupt < 0) is REPORTED but does not gate the grid: small-model
    # factual recall is weak and the graded criterion keeps the study
    # powered while stating exactly how weak the baseline is.
    usable = [r for r in results if r.d_clean > 0 and (r.d_clean - r.d_corrupt) > 1.0]
    strict_flips = sum(1 for r in results if r.d_clean > 0 and r.d_corrupt < 0)
    baseline_pass = len(usable)
    # controls at the peak site (highest mean restoration among significant sites)
    controls: dict[str, Any] = {}
    if grid:
        peak = max(grid, key=lambda e: e.mean_restoration)
        layer, position = peak.layer, peak.position
        random_donor_moves = 0
        noise_moves = 0
        control_n = 0
        generator = torch.Generator().manual_seed(SEED)
        for index, pair in enumerate(pair_set.pairs):
            result = results[index]
            if result not in usable:
                continue
            control_n += 1
            prompt_b = pair.prompt("b")
            ids_b = model.encode(prompt_b)
            token_a = _first_answer_token_id(tokenizer, pair.answer("a"))
            token_b = _first_answer_token_id(tokenizer, pair.answer("b"))
            pos = _last_subject_position(tokenizer, ids_b[0].tolist(), pair.subject_b)
            if position == "final":
                pos = ids_b.shape[1] - 1
            # random donor: the clean run of ANOTHER pair (index+1 mod n), same site
            other = pair_set.pairs[(index + 1) % len(pair_set.pairs)]
            ids_other = model.encode(other.prompt("a"))
            with torch.no_grad():
                out_other = model.model(ids_other, output_hidden_states=True)
            donor_pos = pos
            donor = out_other.hidden_states[layer + 1][
                0, min(donor_pos, ids_other.shape[1] - 1), :
            ].detach()
            handle = blocks[layer].register_forward_hook(_Patcher(donor, pos))
            try:
                with torch.no_grad():
                    patched = model.model(ids_b).logits[0, -1].float()
            finally:
                handle.remove()
            d_random = float(patched[token_a] - patched[token_b])
            random_donor_moves += 1 if d_random > result.d_corrupt else 0
            # matched-magnitude noise
            clean_ids = model.encode(pair.prompt("a"))
            with torch.no_grad():
                out_clean = model.model(clean_ids, output_hidden_states=True)
            site_std = (
                out_clean.hidden_states[layer + 1][0, min(pos, clean_ids.shape[1] - 1), :]
                .float()
                .std()
            )
            noise = torch.randn(donor.shape, generator=generator) * site_std
            handle = blocks[layer].register_forward_hook(_Patcher(noise, pos))
            try:
                with torch.no_grad():
                    patched = model.model(ids_b).logits[0, -1].float()
            finally:
                handle.remove()
            d_noise = float(patched[token_a] - patched[token_b])
            noise_moves += 1 if d_noise > result.d_corrupt else 0
        controls = {
            "peak_site": {"layer": layer, "position": position},
            "random_donor": {
                "moved_toward_clean": random_donor_moves,
                "n": control_n,
                "wilson": list(wilson_interval(random_donor_moves, control_n)),
            },
            "noise": {
                "moved_toward_clean": noise_moves,
                "n": control_n,
                "wilson": list(wilson_interval(noise_moves, control_n)),
            },
        }
    provenance = {
        "model": model.info.as_dict(),
        "pairs": {"name": pair_set.name, "version": pair_set.version, "sha256": pair_set.sha256},
        "seed": SEED,
        "positions": list(POSITIONS),
        "metric": ("first-token logit difference; restoration fraction per offline patch_audit"),
    }
    payload = {
        "provenance": provenance,
        "baseline": {
            "pairs": len(pair_set.pairs),
            "baseline_pass_graded": baseline_pass,
            "strict_behavior_flips": strict_flips,
            "note": (
                "usable (graded): D_clean > 0 AND D_clean - D_corrupt > 1.0; "
                "strict flips (D_corrupt < 0) counted separately; the grid runs on "
                "all pairs, interpretation privileges the usable set"
            ),
            "rows": baseline_report,
        },
        "grid": [entry.as_dict() for entry in grid],
        "controls": controls,
        "dim_readout": dim_readout,
    }
    out_dir.mkdir(parents=True, exist_ok=True)
    out_path = out_dir / "p06ml-results.json"
    out_path.write_text(json.dumps(payload, indent=2, sort_keys=True), encoding="utf-8")
    print(f"results: {out_path}")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="P06 compute tier: patching battery")
    parser.add_argument("--model", required=True, type=Path)
    parser.add_argument("--pairs", type=Path, default=None)
    parser.add_argument("--out", required=True, type=Path)
    args = parser.parse_args(argv)
    default_pairs = (
        REPO / "projects" / "p06-causal-interpretability-study" / "cases" / "factual-pairs-v1.yaml"
    )
    pairs_path = args.pairs or default_pairs
    try:
        return run_experiment(args.model, pairs_path, args.out)
    except (ImportError, ValueError, OSError, RuntimeError) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
