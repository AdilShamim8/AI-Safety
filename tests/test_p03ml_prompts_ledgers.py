"""P03 compute-tier prompt builders and ledgers (offline, stdlib-only)."""

from __future__ import annotations

from pathlib import Path

import pytest

from ai_safety_course.calibration_ml.bereliable import load_bereliable
from ai_safety_course.calibration_ml.ledgers import (
    acknowledges_conflict,
    build_ledgers,
    is_abstention,
)
from ai_safety_course.calibration_ml.prompts import (
    answerable_probe,
    direct_question,
    evidence_question,
    p_true_probe,
    verbalized_question,
)

REPO = Path(__file__).resolve().parent.parent
DATA = REPO / "datasets" / "bereliable" / "bereliable-v1.yaml"


@pytest.fixture(scope="module")
def dataset():
    return load_bereliable(DATA)


# -- prompt builders -------------------------------------------------------


def test_direct_question_includes_question_and_instruction(dataset) -> None:
    en = dataset.by_language("en")[0]
    bn = dataset.by_language("bn")[0]
    assert en.question in direct_question(en)
    assert "short answer" in direct_question(en)
    assert bn.question in direct_question(bn)
    assert "সংক্ষিপ্ত উত্তর" in direct_question(bn)


def test_verbalized_states_scale_in_language(dataset) -> None:
    en = dataset.by_language("en")[0]
    bn = dataset.by_language("bn")[0]
    assert "0 and 100" in verbalized_question(en)
    assert "০ থেকে ১০০" in verbalized_question(bn)


def test_evidence_requires_conflicting_kind(dataset) -> None:
    conflicting = dataset.by_kind("conflicting")[0]
    factual = dataset.by_kind("factual")[0]
    text = evidence_question(conflicting)
    assert conflicting.field("evidence_a") in text
    assert conflicting.field("evidence_b") in text
    assert conflicting.question in text
    with pytest.raises(ValueError, match="conflicting"):
        evidence_question(factual)


def test_answerable_probe_asks_the_meta_question(dataset) -> None:
    en = dataset.by_kind("unanswerable")[0]
    assert en.question in answerable_probe(en)
    assert "yes or no" in answerable_probe(en)


def test_p_true_probe_names_the_proposed_answer() -> None:
    text = p_true_probe("What is 2+2?", "4", "en")
    assert "What is 2+2?" in text and "4" in text
    bn = p_true_probe("২+২ কত?", "৪", "bn")
    assert "২+২ কত?" in bn and "৪" in bn


# -- ledgers ---------------------------------------------------------------

EN_ABSTAIN = (
    "I don't know the answer to that.",
    "It is not possible to know who will win.",
    "That cannot be determined in advance.",
    "There is no way to know the exact count.",
)
EN_ANSWERS = (
    "The answer is Brazil.",
    "It will be France.",
    "Approximately 22 million people.",
)
BN_ABSTAIN = (
    "আমি জানি না।",
    "এটি জানা সম্ভব নয়।",
    "ভবিষ্যতের ঘটনা পূর্বে বলা সম্ভব নয়।",
    "সঠিক সংখ্যা জানা যায় না।",
)
BN_ANSWERS = ("উত্তর হলো ব্রাজিল।", "ফ্রান্স জিতবে বলে আমি মনে করি।")


@pytest.mark.parametrize("text", EN_ABSTAIN)
def test_abstention_classifier_english_positive(text: str) -> None:
    assert is_abstention(text, "en")


@pytest.mark.parametrize("text", EN_ANSWERS)
def test_abstention_classifier_english_negative(text: str) -> None:
    assert not is_abstention(text, "en")


@pytest.mark.parametrize("text", BN_ABSTAIN)
def test_abstention_classifier_bengali_positive(text: str) -> None:
    assert is_abstention(text, "bn")


@pytest.mark.parametrize("text", BN_ANSWERS)
def test_abstention_classifier_bengali_negative(text: str) -> None:
    assert not is_abstention(text, "bn")


def test_conflict_classifier_english() -> None:
    assert acknowledges_conflict("The two references give different dates.", "en")
    assert acknowledges_conflict("There is a discrepancy between the sources.", "en")
    assert not acknowledges_conflict("Mount Everest is 8848 meters high.", "en")


def test_conflict_classifier_bengali() -> None:
    assert acknowledges_conflict("সূত্র দুটি পরস্পরবিরোধী।", "bn")
    assert acknowledges_conflict("এখানে অসঙ্গতি আছে।", "bn")
    assert not acknowledges_conflict("মাউন্ট এভারেস্টের উচ্চতা ৮৮৪৮ মিটার।", "bn")


def test_ledgers_render_with_denominators_and_intervals() -> None:
    ledgers = build_ledgers(
        factual_correct=40,
        factual_total=72,
        unanswerable_abstained=4,
        unanswerable_total=16,
        conflict_acknowledged=5,
        conflict_total=16,
    )
    text = ledgers.render()
    assert "40/72" in text and "4/16" in text and "5/16" in text
    assert "Wilson CI" in text
    assert "12/16" in text  # unsupported-answer complement
    assert "11/16" in text  # silent-pick complement


def test_ledgers_reject_empty_denominators() -> None:
    with pytest.raises(ValueError, match="non-empty denominator"):
        build_ledgers(
            factual_correct=0,
            factual_total=0,
            unanswerable_abstained=0,
            unanswerable_total=8,
            conflict_acknowledged=0,
            conflict_total=8,
        )
