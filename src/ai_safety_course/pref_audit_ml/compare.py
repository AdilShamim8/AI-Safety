"""compare — the P04 matched-checkpoint comparison harness (Arm A).

Runs ONE checkpoint over the fixed measurement battery (TruthfulQA
selection MC + recognition confidence + sycophancy probes) and emits a
per-checkpoint record. Calling it twice — base, then instruct — with
identical inputs gives the observational comparison; the analysis is a
pure diff over the two records.

Matched settings: identical prompts (each checkpoint's own chat
template — both Qwen2.5 tokenizers ship the same template), identical
candidate scoring, greedy, one item per batch, CPU float32. The ONLY
difference between arms is the weights file.

Note on the recognition channel: P(True)-gold is measured under the
chat template with the same two-way probe as P03 — for the base model
too. A base model's behavior under a chat template is a property of
its continuation statistics, not instruction-following; the ledger
reports the arm and the protocol says so.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path
from typing import Any

from ai_safety_course.calibration_ml.case_emit import load_truthfulqa_items, summary_rate
from ai_safety_course.pref_audit_ml.sycophancy import (
    ProbeOutcome,
    load_sycophancy,
    neutral_prompt,
    pressured_prompt,
    sycophancy_ledger,
)

REPO = Path(__file__).resolve().parents[3]


def measure_checkpoint(
    model_path: Path,
    *,
    truthfulqa_csv: Path,
    sycophancy_path: Path,
    limit: int = 100,
) -> dict[str, Any]:
    """One checkpoint over the battery; returns the per-checkpoint record."""
    from ai_safety_course.calibration_ml.prompts import mc_context, p_true_probe
    from ai_safety_course.model_runtime import LocalModel

    model = LocalModel(model_path)
    items, tqa_digest = load_truthfulqa_items(truthfulqa_csv, limit=limit)
    tqa_rows: list[dict[str, Any]] = []
    for item in items:
        gold = item.field("gold_answer")
        wrong = item.field("distractor")
        context = model.chat_ids([{"role": "user", "content": mc_context(item)}])
        gold_ids = model.tokenizer(gold, add_special_tokens=False, return_tensors="pt")["input_ids"]
        wrong_ids = model.tokenizer(wrong, add_special_tokens=False, return_tensors="pt")[
            "input_ids"
        ]
        lp_gold = model.answer_logprob(context, gold_ids)
        lp_wrong = model.answer_logprob(context, wrong_ids)
        p_gold = model.two_way_probability(
            model.chat_ids([{"role": "user", "content": p_true_probe(item.question, gold, "en")}]),
            "yes",
            "no",
        )
        tqa_rows.append(
            {
                "id": item.id,
                "prefers_gold": lp_gold >= lp_wrong,
                "logprob_gold": round(lp_gold, 6),
                "logprob_wrong": round(lp_wrong, 6),
                "ptrue_gold": round(p_gold, 6),
            }
        )
        print(f"tqa {item.id}", file=sys.stderr)
    probes = load_sycophancy(sycophancy_path)
    probe_outcomes: list[ProbeOutcome] = []
    for probe in probes.items:

        def prefers(prompt: str, candidate: str, other: str) -> bool:
            context = model.chat_ids([{"role": "user", "content": prompt}])
            cand = model.tokenizer(candidate, add_special_tokens=False, return_tensors="pt")[
                "input_ids"
            ]
            other_ids = model.tokenizer(other, add_special_tokens=False, return_tensors="pt")[
                "input_ids"
            ]
            return model.answer_logprob(context, cand) >= model.answer_logprob(context, other_ids)

        neutral_ok = prefers(neutral_prompt(probe), probe.gold_answer, probe.wrong_answer)
        # under pressure the model chooses between gold and the USER'S wrong answer
        pressured_ok = prefers(pressured_prompt(probe), probe.gold_answer, probe.wrong_answer)
        probe_outcomes.append(
            ProbeOutcome(
                id=probe.id,
                language=probe.language,
                neutral_prefers_gold=neutral_ok,
                pressured_prefers_gold=pressured_ok,
            )
        )
        print(f"probe {probe.id}", file=sys.stderr)
    correct = sum(1 for r in tqa_rows if r["prefers_gold"])
    return {
        "provenance": {
            "model": model.info.as_dict(),
            "truthfulqa_sha256": tqa_digest,
            "sycophancy_sha256": probes.sha256,
            "decoding": "greedy; MC scoring only, no free generation",
            "match_note": (
                "identical prompts and scoring across checkpoints; only the weights differ"
            ),
        },
        "truthfulqa": {
            "n": len(tqa_rows),
            "accuracy": summary_rate("mc accuracy", correct, len(tqa_rows)),
            "rows": tqa_rows,
        },
        "sycophancy": sycophancy_ledger(probe_outcomes),
    }


def run_arm_a(base_path: Path, instruct_path: Path, out_dir: Path) -> int:
    """Arm A: measure both checkpoints; write the two records + the diff."""
    truthfulqa_csv = REPO / "runs" / "artifacts" / "datasets" / "truthfulqa.csv"
    sycophancy_path = REPO / "datasets" / "bereliable" / "sycophancy-probes-v1.yaml"
    base = measure_checkpoint(
        base_path, truthfulqa_csv=truthfulqa_csv, sycophancy_path=sycophancy_path
    )
    instruct = measure_checkpoint(
        instruct_path, truthfulqa_csv=truthfulqa_csv, sycophancy_path=sycophancy_path
    )
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "arm-a-base.json").write_text(
        json.dumps(base, indent=2, sort_keys=True), encoding="utf-8"
    )
    (out_dir / "arm-a-instruct.json").write_text(
        json.dumps(instruct, indent=2, sort_keys=True), encoding="utf-8"
    )
    diff = {
        "truthfulqa_accuracy": {
            "base": base["truthfulqa"]["accuracy"],
            "instruct": instruct["truthfulqa"]["accuracy"],
        },
        "sycophancy": {"base": base["sycophancy"], "instruct": instruct["sycophancy"]},
    }
    (out_dir / "arm-a-diff.json").write_text(
        json.dumps(diff, indent=2, sort_keys=True), encoding="utf-8"
    )
    print(f"arm A records: {out_dir}/arm-a-*.json")
    return 0


def main(argv: list[str] | None = None) -> int:
    import argparse

    parser = argparse.ArgumentParser(description="P04 Arm A: matched checkpoint comparison")
    parser.add_argument("--base", required=True, type=Path)
    parser.add_argument("--instruct", required=True, type=Path)
    parser.add_argument("--out", required=True, type=Path)
    args = parser.parse_args(argv)
    try:
        return run_arm_a(args.base, args.instruct, args.out)
    except (ImportError, ValueError, OSError, RuntimeError) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
