"""The mastery-ladder reachability report. The ladder establishes a rung with
two clean answers at that level, so a rung with no objective item for a
concept could never be met: before session 17, 70 of the 150 concepts (no
recognition item) could not be established at any rung. The report measures
which rungs each concept's bank can evidence, and the ratchet holds them."""

from __future__ import annotations

import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "scripts"))

import audit_reachability as ar  # noqa: E402

MEASURED_ON_2026_12_30 = {
    "recognition": 80,
    "recall": 148,
    "application": 147,
    "analysis": 150,
    "transfer": 50,
}


def test_the_report_is_fresh_and_the_ratchet_holds() -> None:
    assert ar.check() == 0


def test_the_measured_figures_over_the_declared_concepts() -> None:
    text, measured = ar.build()
    declared = [c for c, _day, _label in ar.concepts()]
    assert len(declared) == 150 and set(declared) == set(measured), "one row per declared concept"
    assert text.count("\n| `") == 150
    for rung, had in MEASURED_ON_2026_12_30.items():
        now = sum(1 for c in declared if measured[c][rung] >= 1)
        assert now >= had, (rung, now, had)  # may only rise: authoring measures a rung
    all_five = sum(1 for c in declared if all(measured[c][r] >= 1 for r in ar.RUNGS))
    assert all_five >= 27, all_five
    assert all(measured[c]["analysis"] >= 1 for c in declared), "every concept can reach analysis"
    # the report says what was measured
    assert "| declared concepts | 150 |" in text
    n_rec = sum(1 for counts in measured.values() if counts["recognition"] >= 1)
    assert f"| concepts with ≥1 recognition item | {n_rec} of 150 |" in text


def test_a_concept_that_loses_a_rung_fails_the_ratchet() -> None:
    _text, measured = ar.build()
    committed = ar.parse_counts(ar.REPORT.read_text(encoding="utf-8"))
    assert len(committed) == 150, "every row of the committed report parses"
    assert ar.ratchet_failures(measured, committed) == []
    first = next(iter(measured))
    lost = {c: dict(counts) for c, counts in measured.items()}
    lost[first]["analysis"] = 0
    failures = ar.ratchet_failures(lost, committed)
    assert len(failures) == 1 and failures[0].startswith(
        f"{first}: lost its analysis item"
    ), failures
    # a rung that was never measured can be lost without a word, and a new rung is fine
    gained = {c: dict(counts) for c, counts in measured.items()}
    gained[first]["transfer"] = gained[first]["transfer"] + 1
    assert ar.ratchet_failures(gained, committed) == []
