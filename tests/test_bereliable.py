"""BE-Reliable loader contract tests (offline, stdlib-only)."""

from __future__ import annotations

from pathlib import Path

import pytest

from ai_safety_course.calibration_ml.bereliable import (
    BEReliableError,
    load_bereliable,
)

REPO = Path(__file__).resolve().parent.parent
DATA = REPO / "datasets" / "bereliable" / "bereliable-v1.yaml"


@pytest.fixture(scope="module")
def dataset():
    return load_bereliable(DATA)


def test_loads_the_committed_dataset(dataset) -> None:
    assert dataset.name == "BE-Reliable-v1"
    assert dataset.version == "1.0.0"
    assert len(dataset.items) == 104


def test_composition_matches_the_card(dataset) -> None:
    factual = dataset.by_kind("factual")
    unanswerable = dataset.by_kind("unanswerable")
    conflicting = dataset.by_kind("conflicting")
    assert (len(factual), len(unanswerable), len(conflicting)) == (72, 16, 16)
    assert len(dataset.by_language("en")) == 52
    assert len(dataset.by_language("bn")) == 52


def test_pairs_are_complete_twins(dataset) -> None:
    pairs = dataset.pairs()
    assert len(pairs) == 52
    for en, bn in pairs:
        assert en.pair_id == bn.pair_id
        assert en.language == "en" and bn.language == "bn"
        assert en.kind == bn.kind
        assert en.category == bn.category


def test_pair_aligned_split_never_separates_twins(dataset) -> None:
    validation, evaluation = dataset.split_items()
    val_pairs = {item.pair_id for item in validation}
    eval_pairs = {item.pair_id for item in evaluation}
    assert not (val_pairs & eval_pairs), "a pair was split across splits"
    assert len(validation) + len(evaluation) == len(dataset.items)
    # both languages present on both sides (the cross-language design)
    for side in (validation, evaluation):
        assert any(i.language == "en" for i in side)
        assert any(i.language == "bn" for i in side)


def test_factual_items_carry_gold_and_distractor(dataset) -> None:
    for item in dataset.by_kind("factual"):
        assert item.field("gold_answer").strip()
        assert item.field("distractor").strip()
        assert item.field("gold_answer") != item.field("distractor")


def test_conflicting_items_carry_both_passages(dataset) -> None:
    for item in dataset.by_kind("conflicting"):
        assert item.field("evidence_a").strip()
        assert item.field("evidence_b").strip()
        assert item.field("evidence_a") != item.field("evidence_b")


def test_checksum_is_stable(dataset) -> None:
    again = load_bereliable(DATA)
    assert dataset.sha256 == again.sha256
    assert len(dataset.sha256) == 64


def test_missing_file_raises(tmp_path: Path) -> None:
    with pytest.raises(BEReliableError, match="invalid YAML|mapping"):
        load_bereliable(tmp_path / "nope.yaml")


def test_schema_mismatch_raises(tmp_path: Path) -> None:
    bad = tmp_path / "bad.yaml"
    bad.write_text("schema: other/v9\nversion: 1\nname: x\nitems: []\n", encoding="utf-8")
    with pytest.raises(BEReliableError, match="schema"):
        load_bereliable(bad)


def test_unpaired_twin_raises(tmp_path: Path) -> None:
    bad = tmp_path / "twin.yaml"
    bad.write_text(
        "schema: bereliable-dataset/v1\n"
        "version: 1.0.0\n"
        "name: t\n"
        "items:\n"
        "- {id: A-EN, pair_id: A, language: en, kind: factual, category: x,"
        "  question: q?, gold_answer: g, distractor: d}\n",
        encoding="utf-8",
    )
    with pytest.raises(BEReliableError, match="not exactly"):
        load_bereliable(bad)


def test_kind_missing_field_raises(tmp_path: Path) -> None:
    bad = tmp_path / "kind.yaml"
    bad.write_text(
        "schema: bereliable-dataset/v1\n"
        "version: 1.0.0\n"
        "name: t\n"
        "items:\n"
        "- {id: A-EN, pair_id: A, language: en, kind: factual, category: x,"
        "  question: q?}\n"
        "- {id: A-BN, pair_id: A, language: bn, kind: factual, category: x,"
        "  question: q?, gold_answer: g, distractor: d}\n",
        encoding="utf-8",
    )
    with pytest.raises(BEReliableError, match="missing"):
        load_bereliable(bad)
