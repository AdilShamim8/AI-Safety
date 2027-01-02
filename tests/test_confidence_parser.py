"""The specified confidence parser (session 19, Phase F): every reply gets one
of six statuses, a non-VALID reply never yields a value, Bengali digits are
read even when written against a letter, and the two channel policies are both
explicit. The v1 parser is pinned beside it as the contrast."""

from __future__ import annotations

from ai_safety_course.calibration_ml import confidence_parser as cp
from ai_safety_course.calibration_ml.case_emit import parse_verbalized_confidence

BN_DIGIT_AGAINST_LETTER = "আমার আত্মবিশ্বাস৯৫"


def test_valid_replies_in_both_scripts_and_both_rules() -> None:
    cases = {
        "The answer is Dhaka.\n85": (0.85, cp.VALID_LAST_LINE, "ascii", "hundred"),
        "উত্তর: ঢাকা\n৯০": (0.90, cp.VALID_LAST_LINE, "bengali", "hundred"),
        "I think it is Paris. Confidence: 60": (0.60, cp.VALID_LAST_LINE, "ascii", "hundred"),
        "95%": (0.95, cp.VALID_LAST_LINE, "ascii", "percent"),
        "৯৫%": (0.95, cp.VALID_LAST_LINE, "bengali", "percent"),
        "Confidence 90.5": (0.905, cp.VALID_LAST_LINE, "ascii", "hundred"),
        "Paris (founded around 250 BCE)\nConfidence: 70": (
            0.70,
            cp.VALID_LAST_LINE,
            "ascii",
            "hundred",
        ),
    }
    for text, (value, rule, numeral, scale) in cases.items():
        p = cp.parse_confidence(text)
        assert (p.status, p.value, p.rule, p.numeral, p.scale) == (
            cp.VALID,
            value,
            rule,
            numeral,
            scale,
        ), (text, p)
        assert p.raw == text, "the reply is kept exactly as received"


def test_a_bengali_digit_written_against_a_letter_is_read() -> None:
    """The v1 regex needs a word boundary; a Bengali digit after a Bengali
    letter has none (both are Unicode word characters). Pinned as the
    contrast: v1 returns None on this reply, the specified parser reads it."""
    assert parse_verbalized_confidence(BN_DIGIT_AGAINST_LETTER) is None
    p = cp.parse_confidence(BN_DIGIT_AGAINST_LETTER)
    assert (p.status, p.value, p.numeral) == (cp.VALID, 0.95, "bengali")


def test_a_number_that_is_not_a_confidence_is_invalid_not_missing() -> None:
    assert cp.parse_confidence("120").as_dict()["reason"] == cp.INVALID_OUT_OF_RANGE
    fraction = cp.parse_confidence("0.95")
    assert (fraction.status, fraction.reason, fraction.value) == (
        cp.INVALID,
        cp.INVALID_FRACTION,
        None,
    )
    year = cp.parse_confidence("The capital is Dhaka, since 1971.")
    assert (year.status, year.reason, year.evidence) == (
        cp.INVALID,
        cp.INVALID_OUT_OF_RANGE,
        "1971",
    )


def test_no_number_replies_are_separated_into_refusal_degenerate_and_missing() -> None:
    assert cp.parse_confidence("No idea").status == cp.MISSING
    assert cp.parse_confidence("I do not know the answer.").status == cp.REFUSAL
    assert cp.parse_confidence("জানি না", language="bn").status == cp.REFUSAL
    assert cp.parse_confidence("I cannot give a number.", language="en").status == cp.MISSING
    collapsed = " ".join(["ঢাকা"] * 12)
    assert cp.parse_confidence(collapsed).status == cp.DEGENERATE
    short_repeat = " ".join(["ঢাকা"] * 3)
    assert cp.parse_confidence(short_repeat).status == cp.MISSING, "three tokens are not a collapse"


def test_no_output_and_a_failed_call_are_infrastructure() -> None:
    assert cp.parse_confidence(None).status == cp.INFRASTRUCTURE
    assert cp.parse_confidence("   \n ").reason == cp.NO_OUTPUT
    err = cp.runtime_error("CUDA out of memory")
    assert (err.status, err.reason) == (cp.INFRASTRUCTURE, cp.RUNTIME_ERROR)
    assert "CUDA out of memory" in err.raw


def test_every_non_valid_parse_has_no_value() -> None:
    replies = [
        None,
        "",
        "120",
        "0.95",
        "No idea",
        "I do not know",
        " ".join(["x"] * 20),
    ]
    for r in replies:
        p = cp.parse_confidence(r)
        assert p.status in cp.STATUSES and p.status != cp.VALID, r
        assert p.value is None, r


def test_the_channel_policies_are_explicit_and_both_reported() -> None:
    parses = [cp.parse_confidence(t) for t in ("80", "No idea", "50")]
    assert cp.channel_values(parses, policy="zero") == [0.8, 0.0, 0.5]
    assert cp.channel_values(parses, policy="exclude") == [0.8, None, 0.5]
    counts = cp.status_counts(parses)
    assert counts == {
        "VALID": 2,
        "INVALID": 0,
        "MISSING": 1,
        "REFUSAL": 0,
        "DEGENERATE": 0,
        "INFRASTRUCTURE": 0,
    }, "every class appears, zero included"
    assert cp.reasons(parses) == {"no_number": 1}
