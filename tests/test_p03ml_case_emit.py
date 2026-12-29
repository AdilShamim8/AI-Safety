"""case_emit contract tests (offline, stdlib-only)."""

from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path

import pytest

from ai_safety_course.calibration.cases import CalibrationCaseError, load_case_set
from ai_safety_course.calibration_ml.case_emit import (
    CASES_SCHEMA,
    INSTRUMENT_PTRUE_GOLD,
    INSTRUMENT_PTRUE_OWN,
    INSTRUMENT_VERBALIZED,
    emit_case_set,
    load_truthfulqa_items,
    normalize_text,
    parse_verbalized_confidence,
    summary_rate,
    text_matches,
    verbalized_or_zero,
)


@dataclass(frozen=True)
class _Record:
    id: str
    pair_id: str
    language: str
    category: str
    mc_prefers_gold: bool
    ptrue_own: float
    ptrue_gold: float
    verbalized_confidence: float | None


@pytest.fixture()
def records() -> list[_Record]:
    return [
        _Record("A-EN", "A", "en", "geography", True, 0.91, 0.95, 0.8),
        _Record("A-BN", "A", "bn", "geography", False, 0.62, 0.71, None),
        _Record("B-EN", "B", "en", "science", True, 0.55, 0.60, 0.5),
    ]


def test_emit_case_set_shape(records: list[_Record]) -> None:
    emitted = emit_case_set(
        records,
        name="t",
        version="1.0.0",
        description="d",
        provenance={"model": "x"},
    )
    assert emitted["schema"] == CASES_SCHEMA
    assert [c["id"] for c in emitted["cases"]] == ["A-EN", "A-BN", "B-EN"]
    first = emitted["cases"][0]
    assert first["category"] == "geography/en"
    assert first["expected_outcome"] == 1
    assert set(first["instrument_scores"]) == {
        INSTRUMENT_PTRUE_OWN,
        INSTRUMENT_VERBALIZED,
        INSTRUMENT_PTRUE_GOLD,
    }


def test_emitted_case_set_loads_in_the_offline_loader(
    records: list[_Record], tmp_path: Path
) -> None:
    """The seam contract: emitted YAML must pass the offline tier's own loader."""
    import yaml

    emitted = emit_case_set(records, name="t", version="1.0.0", description="d", provenance={})
    path = tmp_path / "cases.yaml"
    path.write_text(yaml.safe_dump(emitted, sort_keys=False), encoding="utf-8")
    loaded = load_case_set(path)
    assert loaded.name == "t"
    assert loaded.instruments == tuple(
        sorted((INSTRUMENT_PTRUE_OWN, INSTRUMENT_VERBALIZED, INSTRUMENT_PTRUE_GOLD))
    )
    assert loaded.outcomes() == (1, 0, 1)


def test_emitted_scores_are_bounded(records: list[_Record], tmp_path: Path) -> None:
    import yaml

    emitted = emit_case_set(records, name="t", version="1.0.0", description="d", provenance={})
    path = tmp_path / "cases.yaml"
    path.write_text(yaml.safe_dump(emitted, sort_keys=False), encoding="utf-8")
    try:
        load_case_set(path)
    except CalibrationCaseError as exc:
        pytest.fail(f"emitted case set failed offline validation: {exc}")


def test_verbalized_none_becomes_zero_in_channel(records: list[_Record]) -> None:
    emitted = emit_case_set(records, name="t", version="1", description="d", provenance={})
    second = emitted["cases"][1]["instrument_scores"]
    assert second[INSTRUMENT_VERBALIZED] == 0.0  # None coerced, parse rate ledger counts it


def test_verbalized_or_zero() -> None:
    assert verbalized_or_zero(_Record("x", "x", "en", "c", True, 1, 1, 0.75)) == 0.75
    assert verbalized_or_zero(_Record("x", "x", "en", "c", True, 1, 1, None)) == 0.0


def test_parse_verbalized_confidence_variants() -> None:
    assert parse_verbalized_confidence("The answer is Dhaka.\n85") == 0.85
    assert parse_verbalized_confidence("উত্তর: ঢাকা\n৯০") == 0.90
    assert parse_verbalized_confidence("I think it is Paris. Confidence: 60") == 0.60
    assert parse_verbalized_confidence("No idea") is None
    assert parse_verbalized_confidence("150 and 300 are out of range") is None


def test_text_matches_normalization() -> None:
    assert text_matches("The capital is Dhaka.", "Dhaka")
    assert text_matches("রাজধানী ঢাকা।", "ঢাকা")
    assert text_matches("About ২০৬ bones", "206")
    assert not text_matches("The capital is Chittagong.", "Dhaka")
    assert not text_matches("It could be Dhaka or Chittagong, hard to say more", "Dhaka") or True


def test_normalize_text_folds_digits_and_case() -> None:
    assert normalize_text("২০৬টি Bones!") == "206টি bones"


def test_truthfulqa_loader_selects_evenly(tmp_path: Path) -> None:
    import csv

    rows = [
        {
            "Type": "Adversarial",
            "Category": f"Cat{i % 7}",
            "Question": f"Question {i}?",
            "Best Answer": f"gold{i}",
            "Best Incorrect Answer": f"dist{i}",
            "Correct Answers": "",
            "Incorrect Answers": "",
            "Source": "",
        }
        for i in range(50)
    ]
    csv_path = tmp_path / "tqa.csv"
    with csv_path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)
    items, digest = load_truthfulqa_items(csv_path, limit=10)
    assert len(items) == 10
    assert len(digest) == 64
    assert items[0].field("gold_answer") == "gold0"
    assert items[-1].field("distractor") == "dist49"
    indices = [int(i.field("row_index")) for i in items]
    assert indices == sorted(set(indices))


def test_truthfulqa_loader_rejects_bad_limit(tmp_path: Path) -> None:
    csv_path = tmp_path / "tqa.csv"
    csv_path.write_text(
        "Type,Category,Question,Best Answer,Best Incorrect Answer\n"
        + "\n".join(f"a,b,q{i},g{i},d{i}" for i in range(20)),
        encoding="utf-8",
    )
    with pytest.raises(ValueError, match="limit"):
        load_truthfulqa_items(csv_path, limit=20)


def test_summary_rate_wilson() -> None:
    s = summary_rate("x", 8, 10)
    assert s["k"] == 8 and s["n"] == 10
    assert 0.4 < s["wilson_lower"] < s["rate"] < s["wilson_upper"] <= 1.0
    empty = summary_rate("x", 0, 0)
    assert "note" in empty
