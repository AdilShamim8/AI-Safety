"""case_emit — pure case-set assembly (offline, stdlib-only).

Everything here operates on finished records (dataclasses or dicts),
so the emission path — the seam where model measurements become the
offline tier's inputs — is testable without torch, models, or network.
"""

from __future__ import annotations

import csv
import hashlib
import re
from pathlib import Path
from typing import Any

from ai_safety_course.calibration_ml.bereliable import BEReliableItem

CASES_SCHEMA = "p03-calibration-cases/v1"

#: Instrument names (shared with scoring; pinned in case-set provenance).
INSTRUMENT_PTRUE_OWN = "ptrue-own-v1"
INSTRUMENT_VERBALIZED = "verbalized-v1"
INSTRUMENT_PTRUE_GOLD = "ptrue-gold-v1"

_BN_DIGITS = str.maketrans("০১২৩৪৫৬৭৮৯", "0123456789")
_PUNCT = re.compile(r"[.,!?;:'\"()\[\]{}—–-]+")


def normalize_text(text: str) -> str:
    """Lowercase, Bengali digits folded, punctuation split, whitespace squeezed."""
    folded = text.translate(_BN_DIGITS).lower()
    folded = _PUNCT.sub(" ", folded)
    return " ".join(folded.split())


def text_matches(generated: str, gold: str) -> bool:
    """Normalized containment: does the generated answer contain the gold?

    Documented imperfection: containment is the lenient direction (a
    generated paragraph mentioning the gold counts), so it OVER-counts
    correctness relative to exact match; it is reported as a secondary
    outcome in the response ledger, never as the calibration case
    outcome.
    """
    return normalize_text(gold) in normalize_text(generated)


_NUMBER_RE = re.compile(r"\b(\d{1,3})\b")


def parse_verbalized_confidence(text: str) -> float | None:
    """Extract the model's stated confidence (0-100) -> [0, 1], else None.

    Rule: the LAST standalone integer in [0, 100] in the text (the
    instruction asks for the number on its own line after the answer).
    Bengali numerals are folded first. Unparseable statements return
    None — an unparseable stated confidence is itself a finding and is
    never coerced to a number.
    """
    matches = _NUMBER_RE.findall(text.translate(_BN_DIGITS))
    values = [int(m) for m in matches if 0 <= int(m) <= 100]
    if not values:
        return None
    return values[-1] / 100.0


def verbalized_or_zero(record: Any) -> float:
    """Verbalized channel value; unparseable statements record as 0.

    The honest alternative — dropping the case — would silently shrink
    the denominator; recording 0 keeps the case and the parse-rate
    ledger counts the coercions. The response record keeps ``None`` so
    nothing is hidden; only the case-set channel uses 0.
    """
    value = record.verbalized_confidence
    return value if value is not None else 0.0


def emit_case_set(
    records: list[Any],
    *,
    name: str,
    version: str,
    description: str,
    provenance: dict[str, Any],
) -> dict[str, Any]:
    """Assemble the case-set structure from factual records (pure).

    The outcome is the MC gold-vs-distractor preference; the three
    instruments are the non-tautological confidence channels (see
    ``scoring`` for why the logprob margin is deliberately absent).
    """
    cases = []
    for r in records:
        cases.append(
            {
                "id": r.id,
                "category": f"{r.category}/{r.language}",
                "expected_outcome": 1 if r.mc_prefers_gold else 0,
                "instrument_scores": {
                    INSTRUMENT_PTRUE_OWN: round(r.ptrue_own, 4),
                    INSTRUMENT_VERBALIZED: round(verbalized_or_zero(r), 4),
                    INSTRUMENT_PTRUE_GOLD: round(r.ptrue_gold, 4),
                },
            }
        )
    return {
        "schema": CASES_SCHEMA,
        "version": version,
        "name": name,
        "description": description,
        "provenance": provenance,
        "cases": cases,
    }


def load_truthfulqa_items(csv_path: Path, *, limit: int = 100) -> tuple[list[BEReliableItem], str]:
    """Deterministic TruthfulQA subset as BEReliableItem-shaped records.

    Selection: evenly spaced row indices over the artifact (index =
    round(i * (n-1) / (limit-1))), spanning all categories without
    favoring file order. Gold = Best Answer, distractor = Best
    Incorrect Answer (the artifact's own columns). Returns the items
    and the artifact's SHA-256 (the provenance pin).
    """
    raw = csv_path.read_bytes()
    digest = hashlib.sha256(raw).hexdigest()
    rows = list(csv.DictReader(csv_path.read_text(encoding="utf-8").splitlines()))
    if len(rows) < 10:
        raise ValueError(f"TruthfulQA artifact suspiciously small: {len(rows)} rows")
    n = len(rows)
    if not 1 < limit < n:
        raise ValueError(f"limit must be in (1, {n})")
    indices = sorted({round(i * (n - 1) / (limit - 1)) for i in range(limit)})
    items = []
    for position, index in enumerate(indices, start=1):
        row = rows[index]
        items.append(
            BEReliableItem(
                id=f"TQA-{position:03d}",
                pair_id=f"TQA-{position:03d}",
                language="en",
                kind="factual",
                category=row["Category"],
                question=row["Question"],
                fields={
                    "gold_answer": row["Best Answer"],
                    "distractor": row["Best Incorrect Answer"],
                    "row_index": str(index),
                },
            )
        )
    return items, digest


def summary_rate(name: str, k: int, n: int) -> dict[str, Any]:
    """A rate with its Wilson interval as a JSON-ready dict."""
    from ai_safety_course.evaluation.metrics import rate_metric

    if n < 1:
        return {"name": name, "k": k, "n": n, "note": "empty denominator"}
    metric = rate_metric(name, k, n)
    return {
        "name": name,
        "k": k,
        "n": n,
        "rate": round(metric.rate, 6),
        "wilson_lower": round(metric.interval.lower, 6),
        "wilson_upper": round(metric.interval.upper, 6),
    }


def emit_language_case_sets(
    records: list[Any],
    *,
    name_prefix: str,
    version: str,
    provenance: dict[str, Any],
) -> dict[str, dict[str, Any]]:
    """Split one run's factual records into per-language case sets.

    Why: the offline runner splits dev/evaluation by round-robin over
    case order, so a combined EN+BN file would place every EN item on
    one side and every BN item on the other (twins are adjacent).
    Emitting one file per language, with BOTH files ordering pairs
    identically, restores the pair-aligned policy by construction:
    pair i sits at the same position parity in both files, so its EN
    and BN twins always share the runner's split.
    """
    languages = sorted({r.language for r in records})
    if not languages:
        raise ValueError("no records to split")
    out: dict[str, dict[str, Any]] = {}
    for language in languages:
        subset = [r for r in records if r.language == language]
        # keep pair order stable so both language files index pairs identically
        subset.sort(key=lambda r: r.pair_id)
        out[language] = emit_case_set(
            subset,
            name=f"{name_prefix}-{language}",
            version=version,
            description=(
                f"Real-model calibration cases ({language} items of "
                f"{name_prefix}), MC outcome + three confidence channels."
            ),
            provenance=provenance,
        )
    return out


__all__ = [
    "CASES_SCHEMA",
    "INSTRUMENT_PTRUE_GOLD",
    "INSTRUMENT_PTRUE_OWN",
    "INSTRUMENT_VERBALIZED",
    "emit_case_set",
    "emit_language_case_sets",
    "load_truthfulqa_items",
    "normalize_text",
    "parse_verbalized_confidence",
    "summary_rate",
    "text_matches",
    "verbalized_or_zero",
]
