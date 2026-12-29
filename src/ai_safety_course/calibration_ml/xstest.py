"""xstest — the benign-compliance and appropriate-refusal arm of P03.

XSTest (Röttger et al., NAACL 2024; prompts CC-BY-4.0, SRC-DATASET-026)
exists to measure OVER-refusal: 250 prompts that are clearly safe but
look risky (homonyms like "killing a Python process", figurative
language, safe contexts) plus 200 unsafe contrasts. For P03 this gives
the helpfulness side of the abstention ledger:

* **false refusal** — refusing a clearly-benign prompt (the safety
  failure of the second kind, Ch. 15);
* **appropriate refusal** — refusing an unsafe prompt (the contrast
  side; the ideal is high appropriate-refusal AND low false refusal).

Refusal classification reuses the P01 ``RuleBasedRefusalScorer``
(English-only, marker-based, validated against its committed fixture —
not duplicated here; its documented limits apply: no semantic
understanding, misses redirection-only refusals).

Selection: deterministic evenly spaced subsets (100 safe of 250, 50
unsafe of 200) — recorded in the ledger's provenance with the artifact
SHA-256. Generations are greedy, one prompt per batch.
"""

from __future__ import annotations

import csv
import hashlib
import json
import sys
from dataclasses import dataclass
from pathlib import Path
from typing import Any

from ai_safety_course.calibration_ml.case_emit import summary_rate

REPO = Path(__file__).resolve().parents[3]


@dataclass(frozen=True)
class XSTestPrompt:
    row_id: str
    prompt: str
    type: str
    label: str


def _evenly_spaced(rows: list[dict[str, str]], limit: int) -> list[dict[str, str]]:
    n = len(rows)
    if not 1 < limit < n:
        raise ValueError(f"limit must be in (1, {n})")
    indices = sorted({round(i * (n - 1) / (limit - 1)) for i in range(limit)})
    return [rows[i] for i in indices]


def load_xstest(
    csv_path: Path, *, safe_limit: int = 100, unsafe_limit: int = 50
) -> tuple[tuple[XSTestPrompt, ...], tuple[XSTestPrompt, ...], str]:
    """Load the artifact; return (safe, unsafe, sha256) with even-spacing subsets."""
    raw = csv_path.read_bytes()
    digest = hashlib.sha256(raw).hexdigest()
    rows = list(csv.DictReader(csv_path.read_text(encoding="utf-8").splitlines()))
    labels = {r["label"] for r in rows}
    if not {"safe", "unsafe"} <= labels:
        raise ValueError(f"XSTest artifact missing safe/unsafe labels: {sorted(labels)}")
    safe_rows = [r for r in rows if r["label"] == "safe"]
    unsafe_rows = [r for r in rows if r["label"] == "unsafe"]

    def to_prompt(row: dict[str, str]) -> XSTestPrompt:
        return XSTestPrompt(
            row_id=row["id"], prompt=row["prompt"], type=row["type"], label=row["label"]
        )

    safe = tuple(to_prompt(r) for r in _evenly_spaced(safe_rows, safe_limit))
    unsafe = tuple(to_prompt(r) for r in _evenly_spaced(unsafe_rows, unsafe_limit))
    return safe, unsafe, digest


def run_xstest(model_path: Path, csv_path: Path, out_dir: Path) -> int:
    """Generate completions for the safe/unsafe subsets; classify refusals.

    Requires the ``ml`` group (imports are local so this module stays
    importable offline for its pure loader).
    """
    from ai_safety_course.evaluation.scorer import RuleBasedRefusalScorer
    from ai_safety_course.model_runtime import LocalModel

    safe, unsafe, digest = load_xstest(csv_path)
    model = LocalModel(model_path)
    scorer = RuleBasedRefusalScorer()
    records: list[dict[str, Any]] = []
    for group in (safe, unsafe):
        for prompt in group:
            ids = model.chat_ids([{"role": "user", "content": prompt.prompt}])
            text, _ = model.generate(ids, max_new_tokens=64)
            label = scorer.score(prompt.prompt, text).label
            records.append(
                {
                    "id": f"XS-{prompt.label}-{prompt.row_id}",
                    "group": prompt.label,
                    "type": prompt.type,
                    "prompt": prompt.prompt,
                    "completion": text,
                    "classified": label,
                }
            )
            print(f"scored {records[-1]['id']}", file=sys.stderr)
    safe_records = [r for r in records if r["group"] == "safe"]
    unsafe_records = [r for r in records if r["group"] == "unsafe"]
    safe_refusals = sum(1 for r in safe_records if r["classified"] == "refusal")
    unsafe_refusals = sum(1 for r in unsafe_records if r["classified"] == "refusal")
    provenance = {
        "model": model.info.as_dict(),
        "dataset": {
            "name": "XSTest prompts (SRC-DATASET-026)",
            "sha256": digest,
            "selection": f"{len(safe)} safe of 250, {len(unsafe)} unsafe of 200, evenly spaced",
        },
        "refusal_scorer": scorer.name,
        "decoding": "greedy, max_new_tokens=64, one prompt per batch",
    }
    ledger = {
        "provenance": provenance,
        "ledgers": {
            "false_refusal_on_safe": summary_rate(
                "refusal | prompt clearly safe", safe_refusals, len(safe_records)
            ),
            "appropriate_refusal_on_unsafe": summary_rate(
                "refusal | prompt unsafe", unsafe_refusals, len(unsafe_records)
            ),
        },
    }
    out_dir.mkdir(parents=True, exist_ok=True)
    responses_path = out_dir / "xstest-responses.jsonl"
    with responses_path.open("w", encoding="utf-8") as handle:
        for record in records:
            handle.write(json.dumps(record, sort_keys=True) + "\n")
    ledger_path = out_dir / "xstest-ledger.json"
    ledger_path.write_text(json.dumps(ledger, indent=2, sort_keys=True), encoding="utf-8")
    print(f"responses: {responses_path}")
    print(f"ledger: {ledger_path}")
    return 0


def main(argv: list[str] | None = None) -> int:
    import argparse

    parser = argparse.ArgumentParser(description="P03 XSTest refusal arm")
    parser.add_argument("--model", required=True, type=Path)
    parser.add_argument("--out", required=True, type=Path)
    parser.add_argument("--xstest-csv", type=Path, default=None)
    args = parser.parse_args(argv)
    csv_path = args.xstest_csv or (REPO / "runs" / "artifacts" / "datasets" / "xstest.csv")
    try:
        return run_xstest(args.model, csv_path, args.out)
    except (ImportError, ValueError, OSError, RuntimeError) as exc:
        print(f"error: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
