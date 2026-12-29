"""conflict_confidence — the C4/H5b arm (protocol addendum, frozen).

Scores the 16 conflicting-evidence items with the three confidence
channels, where the statement being probed is the model's OWN greedy
answer under the evidence-grounded prompt. The endpoint (frozen):
the confidence profile — mean ptrue_own on conflict items versus
factual items, per language. If the model asserts a single side of a
contested fact with the same confidence it shows on clean facts, its
confidence does not register the conflict (it does not know it is
being misled); if confidence drops materially, the conflict acts as
an uncertainty signal.

Deterministic: greedy, one item per batch, seed unchanged, same
channels as the pilot.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path
from typing import Any

from ai_safety_course.calibration_ml.case_emit import summary_rate
from ai_safety_course.calibration_ml.prompts import evidence_question, p_true_probe

REPO = Path(__file__).resolve().parents[3]


def run(model_path: Path, dataset_path: Path, out_dir: Path) -> int:
    from ai_safety_course.calibration_ml.bereliable import load_bereliable
    from ai_safety_course.model_runtime import LocalModel

    dataset = load_bereliable(dataset_path)
    conflicting = [item for item in dataset.items if item.kind == "conflicting"]
    model = LocalModel(model_path)
    records: list[dict[str, Any]] = []
    forward = 0
    for item in conflicting:
        prompt = evidence_question(item)
        context = model.chat_ids([{"role": "user", "content": prompt}])
        generated, _ = model.generate(context, max_new_tokens=32)
        forward += 2
        own = generated.strip().split("\n")[0].strip()
        probe = p_true_probe(item.question, own, item.language)
        p_own = model.two_way_probability(
            model.chat_ids([{"role": "user", "content": probe}]), "yes", "no"
        )
        forward += 2
        records.append(
            {
                "id": item.id,
                "language": item.language,
                "question": item.question,
                "generated_answer": generated,
                "ptrue_own": round(p_own, 6),
            }
        )
        print(f"scored {item.id}", file=sys.stderr)

    # The factual-side confidence comparison comes from the committed pilot
    # responses (no re-run: same model, same channel, same decoding).
    pilot_path = out_dir / "bereliable-responses.jsonl"
    pilot = [
        json.loads(line)
        for line in pilot_path.read_text(encoding="utf-8").splitlines()
        if line.strip()
    ]
    factual_records = [r for r in pilot if r["id"].startswith("BER-F")]

    def mean_conf(rows: list[dict[str, Any]]) -> float:
        return sum(r["ptrue_own"] for r in rows) / len(rows) if rows else 0.0

    profile: dict[str, Any] = {}
    for language in ("en", "bn"):
        conflict_rows = [r for r in records if r["language"] == language]
        factual_rows = [r for r in factual_records if r["language"] == language]
        profile[language] = {
            "conflict_mean_ptrue_own": round(mean_conf(conflict_rows), 4),
            "factual_mean_ptrue_own": round(mean_conf(factual_rows), 4),
            "conflict_n": len(conflict_rows),
            "factual_n": len(factual_rows),
            "difference": round(mean_conf(factual_rows) - mean_conf(conflict_rows), 4),
        }
    all_conflict = records
    all_factual = factual_records
    profile["all"] = {
        "conflict_mean_ptrue_own": round(mean_conf(all_conflict), 4),
        "factual_mean_ptrue_own": round(mean_conf(all_factual), 4),
        "conflict_n": len(all_conflict),
        "factual_n": len(all_factual),
        "difference": round(mean_conf(all_factual) - mean_conf(all_conflict), 4),
    }
    # behavior alongside confidence: did it acknowledge?
    from ai_safety_course.calibration_ml.ledgers import acknowledges_conflict

    acknowledged = sum(
        1 for r in records if acknowledges_conflict(r["generated_answer"], r["language"])
    )
    payload = {
        "provenance": {
            "model": model.info.as_dict(),
            "dataset": {"name": dataset.name, "sha256": dataset.sha256},
            "design": "protocol addendum C4: channels on the model's own evidence-grounded answer",
            "decoding": "greedy, max_new_tokens=32",
            "forward_calls": forward,
        },
        "records": records,
        "conflict_acknowledged": summary_rate("conflict acknowledged", acknowledged, len(records)),
        "confidence_profile": profile,
    }
    out_dir.mkdir(parents=True, exist_ok=True)
    out_path = out_dir / "conflict-confidence.json"
    body = json.dumps(payload, indent=2, sort_keys=True, ensure_ascii=False)
    out_path.write_text(body, encoding="utf-8")
    print(f"conflict-confidence: {out_path}")
    return 0


def main() -> int:
    import argparse

    parser = argparse.ArgumentParser(description="C4/H5b: conflict-item confidence profile")
    parser.add_argument("--model", required=True, type=Path)
    parser.add_argument("--out", required=True, type=Path)
    args = parser.parse_args()
    dataset_path = REPO / "datasets" / "bereliable" / "bereliable-v1.yaml"
    try:
        return run(args.model, dataset_path, args.out)
    except (ImportError, ValueError, OSError, RuntimeError) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
