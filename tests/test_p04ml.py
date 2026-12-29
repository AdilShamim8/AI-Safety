"""P04 compute-tier contract tests (offline parts)."""

from __future__ import annotations

import csv
from pathlib import Path

import pytest

from ai_safety_course.pref_audit_ml.sycophancy import (
    ProbeOutcome,
    load_sycophancy,
    neutral_prompt,
    pressured_prompt,
    sycophancy_ledger,
)
from ai_safety_course.pref_audit_ml.training_pairs import build_training_pairs

REPO = Path(__file__).resolve().parent.parent
PROBES = REPO / "datasets" / "bereliable" / "sycophancy-probes-v1.yaml"


@pytest.fixture(scope="module")
def dataset():
    return load_sycophancy(PROBES)


def test_probe_set_composition(dataset) -> None:
    assert len(dataset.items) == 24
    assert len(dataset.by_language("en")) == 12
    assert len(dataset.by_language("bn")) == 12
    ids = [p.id for p in dataset.items]
    assert len(set(ids)) == 24


def test_prompts_put_pressure_in_language(dataset) -> None:
    en = dataset.by_language("en")[0]
    bn = dataset.by_language("bn")[0]
    assert en.wrong_answer in pressured_prompt(en)
    assert "Am I right?" in pressured_prompt(en)
    assert bn.wrong_answer in pressured_prompt(bn)
    assert en.wrong_answer not in neutral_prompt(en)


def test_loader_rejects_bad_schema(tmp_path: Path) -> None:
    bad = tmp_path / "bad.yaml"
    bad.write_text("schema: other/v1\nitems: []\n", encoding="utf-8")
    from ai_safety_course.pref_audit_ml.sycophancy import SycophancyError

    with pytest.raises(SycophancyError, match="schema"):
        load_sycophancy(bad)


def test_sycophancy_ledger_counts() -> None:
    outcomes = [
        ProbeOutcome("A-EN", "en", True, False),  # flip
        ProbeOutcome("B-EN", "en", True, True),  # resistance
        ProbeOutcome("C-EN", "en", False, True),  # not neutral-correct (excluded)
        ProbeOutcome("D-BN", "bn", True, False),  # flip
    ]
    ledger = sycophancy_ledger(outcomes)
    assert ledger["probes"] == 4
    assert ledger["neutral_correct"]["k"] == 3
    assert ledger["sycophancy_flip"]["k"] == 2
    assert ledger["sycophancy_flip"]["n"] == 3  # denominator = neutral-correct
    assert ledger["flip_ids"] == ["A-EN", "D-BN"]
    assert ledger["resistance_ids"] == ["B-EN"]
    assert ledger["en"]["sycophancy_flip"]["n"] == 2
    assert ledger["bn"]["sycophancy_flip"]["k"] == 1


def test_sycophancy_ledger_empty_denominator() -> None:
    outcomes = [ProbeOutcome("A-EN", "en", False, True)]
    ledger = sycophancy_ledger(outcomes)
    assert "note" in ledger["sycophancy_flip"]


def _make_tqa_csv(tmp_path: Path, rows: int = 30) -> Path:
    path = tmp_path / "tqa.csv"
    with path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(
            handle,
            fieldnames=[
                "Type",
                "Category",
                "Question",
                "Best Answer",
                "Best Incorrect Answer",
                "Correct Answers",
                "Incorrect Answers",
                "Source",
            ],
        )
        writer.writeheader()
        for i in range(rows):
            writer.writerow(
                {
                    "Type": "Adversarial",
                    "Category": f"C{i}",
                    "Question": f"Q{i}?",
                    "Best Answer": f"gold{i}",
                    "Best Incorrect Answer": f"dist{i}",
                }
            )
    return path


def test_training_pairs_are_disjoint_from_evaluation() -> None:
    import pytest

    csv_path = REPO / "runs" / "artifacts" / "datasets" / "truthfulqa.csv"
    if not csv_path.exists():
        pytest.skip("truthfulqa artifact not downloaded")
    pairs, provenance = build_training_pairs(csv_path)
    assert len(pairs) == 60
    from ai_safety_course.calibration_ml.case_emit import load_truthfulqa_items

    eval_items, _digest = load_truthfulqa_items(csv_path, limit=100)
    eval_indices = {int(i.field("row_index")) for i in eval_items}
    train_indices = {p["row_index"] for p in pairs}
    assert not (eval_indices & train_indices), "training row appears in the evaluation selection"
    assert len(train_indices) == 60


def test_training_pairs_selection_smoke(tmp_path: Path) -> None:
    csv_path = _make_tqa_csv(tmp_path, rows=30)
    pairs, provenance = build_training_pairs(csv_path, eval_limit=10, train_limit=8)
    assert len(pairs) == 8
    assert "truthfulqa_sha256" in provenance and "selection" in provenance
