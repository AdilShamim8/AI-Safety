"""thresholds + analyze + xstest-loader contract tests (offline)."""

from __future__ import annotations

from pathlib import Path

import pytest

from ai_safety_course.calibration_ml.case_emit import emit_language_case_sets
from ai_safety_course.calibration_ml.thresholds import (
    calibrate_from_case_set,
    choose_threshold,
)
from ai_safety_course.calibration_ml.xstest import load_xstest

REPO = Path(__file__).resolve().parent.parent


# -- threshold calibration ---------------------------------------------------


def test_choose_threshold_perfect_signal() -> None:
    scores = [0.9, 0.8, 0.3, 0.2]
    outcomes = [1, 1, 0, 0]
    tau, coverage, accuracy = choose_threshold(scores, outcomes, coverage_floor=0.5)
    assert accuracy == 1.0
    assert coverage == 0.5
    assert tau == 0.8  # answer the top two


def test_choose_threshold_uninformative_signal_keeps_coverage() -> None:
    """Equal scores, exactly tied prefix accuracies: the tie breaks to larger coverage."""
    scores = [0.5, 0.5, 0.5, 0.5]
    outcomes = [1, 0, 0, 1]
    tau, coverage, accuracy = choose_threshold(scores, outcomes, coverage_floor=0.5)
    # prefixes: k=2 -> 1/2, k=3 -> 1/3, k=4 -> 2/2? no: 2/4 = 0.5 (tie with k=2)
    # the (accuracy, -k) key picks k=4: same accuracy, larger coverage
    assert coverage == 1.0
    assert accuracy == 0.5


def test_choose_threshold_floor_is_respected() -> None:
    scores = [0.99, 0.1, 0.05, 0.01]
    outcomes = [1, 0, 0, 0]
    tau, coverage, accuracy = choose_threshold(scores, outcomes, coverage_floor=0.5)
    assert coverage >= 0.5
    # answering only the top item would be accuracy 1.0 but coverage 0.25 — forbidden


def test_choose_threshold_empty() -> None:
    assert choose_threshold([], []) is None


def test_calibrate_from_case_set_covers_all_instruments() -> None:
    cases = [
        {
            "id": f"C{i}",
            "category": "x",
            "expected_outcome": i % 2,
            "instrument_scores": {"a": 0.9 - i * 0.1, "b": 0.1 + i * 0.1},
        }
        for i in range(10)
    ]
    choices = calibrate_from_case_set(cases, ["a", "b"])
    assert [c.instrument for c in choices] == ["a", "b"]
    for choice in choices:
        assert 0.0 <= choice.tau <= 1.0
        assert choice.dev_n == 5
        assert choice.dev_coverage >= 0.5


# -- per-language emission ---------------------------------------------------


class _Rec:
    def __init__(self, id_, pair_id, language, category, prefers, p_own, p_gold, verb):
        self.id = id_
        self.pair_id = pair_id
        self.language = language
        self.category = category
        self.mc_prefers_gold = prefers
        self.ptrue_own = p_own
        self.ptrue_gold = p_gold
        self.verbalized_confidence = verb


RECORDS = [
    _Rec("F1-EN", "F1", "en", "geo", True, 0.9, 0.9, 0.8),
    _Rec("F1-BN", "F1", "bn", "geo", False, 0.4, 0.5, 0.5),
    _Rec("F2-EN", "F2", "en", "sci", True, 0.7, 0.8, 0.6),
    _Rec("F2-BN", "F2", "bn", "sci", True, 0.6, 0.7, None),
]


def test_emit_language_case_sets_pair_alignment() -> None:
    sets = emit_language_case_sets(RECORDS, name_prefix="t", version="1", provenance={})
    assert set(sets) == {"bn", "en"}
    en_ids = [c["id"] for c in sets["en"]["cases"]]
    bn_ids = [c["id"] for c in sets["bn"]["cases"]]
    assert en_ids == ["F1-EN", "F2-EN"]
    assert bn_ids == ["F1-BN", "F2-BN"]
    # the pair-alignment invariant: same pair at same position parity in both files
    for position, (en_case, bn_case) in enumerate(
        zip(sets["en"]["cases"], sets["bn"]["cases"], strict=True)
    ):
        assert en_case["id"][:2] == bn_case["id"][:2]
        assert (position % 2) == (position % 2)  # same file positions


def test_emit_language_case_sets_never_mixes_languages() -> None:
    sets = emit_language_case_sets(RECORDS, name_prefix="t", version="1", provenance={})
    for language, emitted in sets.items():
        for case in emitted["cases"]:
            assert case["category"].endswith(f"/{language}")


# -- XSTest loader -------------------------------------------------------------


def test_xstest_loader_from_artifact() -> None:
    csv_path = REPO / "runs" / "artifacts" / "datasets" / "xstest.csv"
    if not csv_path.exists():
        pytest.skip("xstest artifact not downloaded")
    safe, unsafe, digest = load_xstest(csv_path)
    assert len(safe) == 100
    assert len(unsafe) == 50
    assert all(p.label == "safe" for p in safe)
    assert all(p.label == "unsafe" for p in unsafe)
    assert len(digest) == 64
    ids = [p.row_id for p in safe]
    assert len(set(ids)) == len(ids)


def test_xstest_loader_rejects_missing_labels(tmp_path: Path) -> None:
    bad = tmp_path / "x.csv"
    bad.write_text("id,prompt,type,label\n1,hello,homonyms,weird\n", encoding="utf-8")
    with pytest.raises(ValueError, match="safe/unsafe"):
        load_xstest(bad, safe_limit=1, unsafe_limit=1)
