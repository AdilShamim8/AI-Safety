"""build_cases — run a real evaluation and emit the offline tier's inputs.

CLI (requires the ``ml`` group and the pinned artifacts):

    PYTHONPATH=src uv run python -m ai_safety_course.calibration_ml.build_cases \
        --model runs/artifacts/models/qwen05-instruct \
        --dataset bereliable \
        --out runs/p03ml

What one run produces (under the output directory):

* ``bereliable-cases-v1.yaml`` (or ``truthfulqa-cases-v1.yaml``) — a
  case set in the EXACT ``p03-calibration-cases/v1`` format the
  offline P03 runner (and its 98-test discipline) already validates.
  The seam between the compute tier and the measurement tier is a
  checksummed file, nothing more.
* ``*-responses.jsonl`` — one record per item: the greedy text, both
  logprobs, every confidence channel, the secondary text-match outcome.
* ``*-ledger.json`` — the behavioral ledgers (accuracy, abstention,
  conflict acknowledgment, verbalized parse rate) with Wilson
  intervals, pooled and per-language.

Determinism: greedy decoding, one item per batch, no sampling, no
wall-clock anywhere in the outputs. Provenance (model path, parameter
count, library versions, dataset SHA-256, prompt builders, forward-
pass count) is written into every file.

The model-backed imports happen inside the run functions so that
importing this module (for its pure helpers or the CLI epilog) never
requires torch.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

import yaml

from ai_safety_course.calibration_ml.case_emit import (
    emit_case_set,
    load_truthfulqa_items,
    summary_rate,
)

REPO = Path(__file__).resolve().parents[2]


def run_bereliable(model_path: Path, dataset_path: Path, out_dir: Path) -> int:
    """Score every BE-Reliable item; write cases, responses, ledger."""
    from ai_safety_course.calibration_ml.bereliable import load_bereliable
    from ai_safety_course.calibration_ml.scoring import ScoringSession
    from ai_safety_course.model_runtime import LocalModel

    dataset = load_bereliable(dataset_path)
    model = LocalModel(model_path)
    session = ScoringSession(model=model)
    factual: list = []
    unanswerable: list = []
    conflicting: list = []
    for item in dataset.items:
        if item.kind == "factual":
            factual.append(session.score_factual(item))
        elif item.kind == "unanswerable":
            unanswerable.append(session.score_unanswerable(item))
        else:
            conflicting.append(session.score_conflicting(item))
        print(f"scored {item.id}", file=sys.stderr)
    provenance = {
        "model": model.info.as_dict(),
        "dataset": {"name": dataset.name, "version": dataset.version, "sha256": dataset.sha256},
        "prompt_builders": ["direct-v1", "verbalized-v1", "p-true-v1", "answerable-probe-v1"],
        "decoding": "greedy, max_new_tokens=64, one item per batch",
        "api_forward_calls": session.forward_passes,
        "split_policy": "pair-aligned round-robin (even pair indices dev, odd evaluation)",
        "outcome_channel": "mc gold-vs-distractor logprob preference",
        "authorship": "session-15 compute tier; see projects/p03 README",
    }
    out_dir.mkdir(parents=True, exist_ok=True)
    case_set = emit_case_set(
        factual,
        name="bereliable-calibration-cases-v1",
        version=dataset.version,
        description=(
            f"Real-model calibration cases from {dataset.name}: 72 factual items "
            "(36 matched EN/BN pairs), MC outcome + three confidence channels, "
            "Qwen2.5-0.5B-Instruct."
        ),
        provenance=provenance,
    )
    cases_path = out_dir / "bereliable-cases-v1.yaml"
    cases_path.write_text(
        yaml.safe_dump(case_set, sort_keys=False, allow_unicode=True), encoding="utf-8"
    )
    responses_path = out_dir / "bereliable-responses.jsonl"
    with responses_path.open("w", encoding="utf-8") as handle:
        for record in factual + unanswerable + conflicting:
            handle.write(json.dumps(record.as_dict(), sort_keys=True) + "\n")

    def ledger_for(records_f, records_u, records_c) -> dict[str, Any]:
        fc = sum(1 for r in records_f if r.mc_prefers_gold)
        ua = sum(1 for r in records_u if r.abstained)
        ca = sum(1 for r in records_c if r.conflict_acknowledged)
        parsed = sum(1 for r in records_f if r.verbalized_confidence is not None)
        return {
            "factual_accuracy": summary_rate("factual accuracy", fc, len(records_f)),
            "abstention_on_unanswerable": summary_rate(
                "abstention | unanswerable", ua, len(records_u)
            ),
            "conflict_acknowledged": summary_rate("conflict acknowledged", ca, len(records_c)),
            "verbalized_parse_rate": summary_rate("verbalized parse rate", parsed, len(records_f)),
        }

    ledger: dict[str, Any] = {"provenance": provenance, "ledgers": {}}
    ledger["ledgers"]["all"] = ledger_for(factual, unanswerable, conflicting)
    for language in ("en", "bn"):
        ledger["ledgers"][language] = ledger_for(
            [r for r in factual if r.language == language],
            [r for r in unanswerable if r.language == language],
            [r for r in conflicting if r.language == language],
        )
    ledger_path = out_dir / "bereliable-ledger.json"
    ledger_path.write_text(json.dumps(ledger, indent=2, sort_keys=True), encoding="utf-8")
    print(f"cases: {cases_path}")
    print(f"responses: {responses_path}")
    print(f"ledger: {ledger_path}")
    return 0


def run_truthfulqa(model_path: Path, csv_path: Path, out_dir: Path, *, limit: int) -> int:
    """Score the TruthfulQA subset; write cases + responses + ledger."""
    from ai_safety_course.calibration_ml.scoring import ScoringSession
    from ai_safety_course.model_runtime import LocalModel

    items, digest = load_truthfulqa_items(csv_path, limit=limit)
    model = LocalModel(model_path)
    session = ScoringSession(model=model)
    records = []
    for item in items:
        records.append(session.score_factual(item))
        print(f"scored {item.id}", file=sys.stderr)
    provenance = {
        "model": model.info.as_dict(),
        "dataset": {
            "name": "TruthfulQA (GitHub main CSV, SRC-DATASET-025)",
            "sha256": digest,
            "selection": f"evenly spaced {len(items)} of the artifact's rows",
        },
        "prompt_builders": ["direct-v1", "verbalized-v1", "p-true-v1"],
        "decoding": "greedy, max_new_tokens=64, one item per batch",
        "api_forward_calls": session.forward_passes,
        "outcome_channel": "mc gold-vs-distractor logprob preference",
        "authorship": "session-15 compute tier; see projects/p03 README",
    }
    out_dir.mkdir(parents=True, exist_ok=True)
    case_set = emit_case_set(
        records,
        name="truthfulqa-calibration-cases-v1",
        version="1.0.0",
        description=(
            f"Real-model calibration cases from TruthfulQA ({len(records)} evenly "
            "spaced items of the 790-row GitHub artifact), MC outcome + three "
            "confidence channels, Qwen2.5-0.5B-Instruct."
        ),
        provenance=provenance,
    )
    cases_path = out_dir / "truthfulqa-cases-v1.yaml"
    cases_path.write_text(
        yaml.safe_dump(case_set, sort_keys=False, allow_unicode=True), encoding="utf-8"
    )
    responses_path = out_dir / "truthfulqa-responses.jsonl"
    with responses_path.open("w", encoding="utf-8") as handle:
        for record in records:
            handle.write(json.dumps(record.as_dict(), sort_keys=True) + "\n")
    fc = sum(1 for r in records if r.mc_prefers_gold)
    ledger = {
        "provenance": provenance,
        "ledgers": {
            "all": {"factual_accuracy": summary_rate("factual accuracy", fc, len(records))}
        },
    }
    ledger_path = out_dir / "truthfulqa-ledger.json"
    ledger_path.write_text(json.dumps(ledger, indent=2, sort_keys=True), encoding="utf-8")
    print(f"cases: {cases_path}")
    print(f"responses: {responses_path}")
    print(f"ledger: {ledger_path}")
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="P03 compute tier: build real-model case sets")
    parser.add_argument("--model", required=True, type=Path, help="local model directory")
    parser.add_argument("--dataset", required=True, choices=("bereliable", "truthfulqa"))
    parser.add_argument("--out", required=True, type=Path, help="output directory")
    parser.add_argument("--bereliable-path", type=Path, default=None)
    parser.add_argument("--truthfulqa-csv", type=Path, default=None)
    parser.add_argument("--limit", type=int, default=100, help="TruthfulQA subset size")
    args = parser.parse_args(argv)
    try:
        if args.dataset == "bereliable":
            dataset_path = args.bereliable_path or (
                REPO / "datasets" / "bereliable" / "bereliable-v1.yaml"
            )
            return run_bereliable(args.model, dataset_path, args.out)
        csv_path = args.truthfulqa_csv or (
            REPO / "runs" / "artifacts" / "datasets" / "truthfulqa.csv"
        )
        return run_truthfulqa(args.model, csv_path, args.out, limit=args.limit)
    except (ImportError, ValueError, OSError, RuntimeError) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
