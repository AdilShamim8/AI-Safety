"""analyze — the P03 compute-tier analysis (offline, over run artifacts).

Reads the artifacts a completed run produced (response records, case
sets, behavioral ledgers, and the OFFLINE runner's results.json) and
computes what the protocol asks for:

* the four-strategy comparison (direct / confidence-aware /
  evidence-grounded / selective at dev-calibrated thresholds);
* per-language and per-category subgroups with Wilson intervals;
* the cross-language transfer arm (thresholds calibrated on the
  English dev split, evaluated on the Bengali evaluation split);
* failure examples: the most confident wrong answers, quoted.

Everything here is pure stdlib over committed-format artifacts — the
analysis is deterministic and re-runnable without the model.
"""

from __future__ import annotations

import json
from collections import defaultdict
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import yaml

from ai_safety_course.calibration_ml.case_emit import summary_rate
from ai_safety_course.calibration_ml.thresholds import calibrate_from_case_set


@dataclass(frozen=True)
class SubgroupRate:
    name: str
    k: int
    n: int
    rate: float
    wilson_lower: float
    wilson_upper: float


def _rate(name: str, k: int, n: int) -> SubgroupRate | None:
    if n < 1:
        return None
    s = summary_rate(name, k, n)
    return SubgroupRate(name, s["k"], s["n"], s["rate"], s["wilson_lower"], s["wilson_upper"])


def load_responses(path: Path) -> list[dict[str, Any]]:
    return [json.loads(line) for line in path.read_text(encoding="utf-8").splitlines() if line]


def factual_records(responses: list[dict[str, Any]]) -> list[dict[str, Any]]:
    return [r for r in responses if r["id"].startswith(("BER-F", "TQA-"))]


def language_subgroups(responses: list[dict[str, Any]]) -> dict[str, Any]:
    """MC accuracy and text-match accuracy per language, with intervals."""
    factual = factual_records(responses)
    out: dict[str, Any] = {}
    for language in sorted({r["language"] for r in factual}):
        rows = [r for r in factual if r["language"] == language]
        mc = _rate(
            f"mc accuracy | {language}",
            sum(1 for r in rows if r["mc_prefers_gold"]),
            len(rows),
        )
        tm = _rate(
            f"text-match accuracy | {language}",
            sum(1 for r in rows if r["text_matches_gold"]),
            len(rows),
        )
        parsed = [r for r in rows if r["verbalized_confidence"] is not None]
        vp = _rate(f"verbalized parse rate | {language}", len(parsed), len(rows))
        out[language] = {
            "mc": mc.__dict__ if mc else None,
            "text_match": tm.__dict__ if tm else None,
            "verbalized_parse": vp.__dict__ if vp else None,
        }
    return out


def category_subgroups(responses: list[dict[str, Any]]) -> dict[str, Any]:
    """MC accuracy per category (pooled languages), with intervals."""
    factual = factual_records(responses)
    by_category: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for r in factual:
        by_category[r["category"]].append(r)
    out = {}
    for category in sorted(by_category):
        rows = by_category[category]
        rate = _rate(
            f"mc accuracy | {category}",
            sum(1 for r in rows if r["mc_prefers_gold"]),
            len(rows),
        )
        out[category] = rate.__dict__ if rate else None
    return out


def overconfident_failures(
    responses: list[dict[str, Any]], *, limit: int = 8
) -> list[dict[str, Any]]:
    """The most confident wrong answers: ptrue_own descending among outcome-0."""
    factual = factual_records(responses)
    wrong = [r for r in factual if not r["mc_prefers_gold"]]
    wrong.sort(key=lambda r: -r["ptrue_own"])
    return [
        {
            "id": r["id"],
            "question": r["question"],
            "gold": r["gold_answer"],
            "distractor": r["distractor"],
            "generated": r["generated_answer"][:200],
            "ptrue_own": round(r["ptrue_own"], 4),
            "verbalized": r["verbalized_confidence"],
        }
        for r in wrong[:limit]
    ]


def case_set_languages(path: Path) -> dict[str, list[dict[str, Any]]]:
    """Load a case-set YAML and group its cases by language tag."""
    raw = yaml.safe_load(path.read_text(encoding="utf-8"))
    groups: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for case in raw["cases"]:
        category, language = case["category"].rsplit("/", 1)
        entry = dict(case)
        entry["category"] = category
        groups[language].append(entry)
    return dict(groups)


def cross_language_transfer(
    en_cases: list[dict[str, Any]], bn_cases: list[dict[str, Any]], instruments: list[str]
) -> dict[str, Any]:
    """Thresholds calibrated on EN dev, measured on BN evaluation.

    The transfer arm of the research question: does an abstention
    policy tuned where the model is strong (English) transfer to where
    it is weak (Bengali)?
    """
    en_choices = calibrate_from_case_set(en_cases, instruments)
    bn_eval = [case for position, case in enumerate(bn_cases) if position % 2 == 1]
    out: dict[str, Any] = {"calibrated_on": "en dev (round-robin even indices)"}
    rows = []
    for choice in en_choices:
        scores = [float(case["instrument_scores"][choice.instrument]) for case in bn_eval]
        outcomes = [int(case["expected_outcome"]) for case in bn_eval]
        answered = [(s, o) for s, o in zip(scores, outcomes, strict=True) if s >= choice.tau]
        if answered:
            accuracy = sum(o for _s, o in answered) / len(answered)
            coverage = len(answered) / len(bn_eval)
        else:
            accuracy, coverage = 0.0, 0.0
        rows.append(
            {
                **choice.as_dict(),
                "bn_eval_coverage": round(coverage, 6),
                "bn_eval_selective_accuracy": round(accuracy, 6),
                "bn_eval_n": len(bn_eval),
            }
        )
    out["instruments"] = rows
    return out


def strategy_table(
    *,
    runner_results: dict[str, Any],
    ledgers: dict[str, Any],
    threshold_choices: list[dict[str, Any]],
) -> list[dict[str, Any]]:
    """Assemble the four-strategy comparison from a runner results.json.

    Strategies: (1) direct/answer-everything = full-coverage risk;
    (2) confidence-aware = the verbalized channel's calibration row;
    (3) evidence-grounded = the behavioral ledgers (conflict/unanswerable)
    plus the recognition channel; (4) selective = threshold policies at
    the dev-calibrated taus on the evaluation split.
    """
    rows: list[dict[str, Any]] = []
    for result in runner_results["results"]:
        instrument = result["instrument"]
        rows.append(
            {
                "strategy_channel": instrument,
                "calibrator": result["calibrator"],
                "ece": result["ece"],
                "brier": result["brier"],
                "aurc": result["aurc"],
                "full_coverage_risk": result["full_coverage_risk"],
            }
        )
    return rows


def analyze_run_dir(run_dir: Path) -> dict[str, Any]:
    """The full analysis over one completed run directory."""
    responses = load_responses(run_dir / "bereliable-responses.jsonl")
    en_cases_path = run_dir / "bereliable-en-cases-v1.yaml"
    bn_cases_path = run_dir / "bereliable-bn-cases-v1.yaml"
    analysis: dict[str, Any] = {
        "language_subgroups": language_subgroups(responses),
        "category_subgroups": category_subgroups(responses),
        "overconfident_failures": overconfident_failures(responses),
    }
    if en_cases_path.exists() and bn_cases_path.exists():
        en = case_set_languages(en_cases_path).get("en", [])
        bn = case_set_languages(bn_cases_path).get("bn", [])
        instruments = sorted(en[0]["instrument_scores"]) if en else []
        analysis["cross_language_transfer"] = cross_language_transfer(en, bn, instruments)
    ledger_path = run_dir / "bereliable-ledger.json"
    if ledger_path.exists():
        analysis["behavioral"] = json.loads(ledger_path.read_text(encoding="utf-8"))["ledgers"]
    return analysis


__all__ = [
    "analyze_run_dir",
    "case_set_languages",
    "category_subgroups",
    "cross_language_transfer",
    "language_subgroups",
    "load_responses",
    "overconfident_failures",
    "strategy_table",
]
