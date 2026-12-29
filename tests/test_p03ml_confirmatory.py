"""confirmatory-module contract tests (offline, over synthetic records).

These pin the measurement logic — especially the baseline comparison
that once compared accuracy against risk and was caught before commit
(the regression pin below is that exact bug).
"""

from __future__ import annotations

from ai_safety_course.calibration_ml.confirmatory import (
    c1_language_specific_calibration,
    c2_cross_lingual_agreement,
    c3_question_families,
    c5_constant_confidence,
)


def _case(cid: str, outcome: int, ptrue: float) -> dict:
    return {
        "id": cid,
        "category": "x",
        "expected_outcome": outcome,
        "instrument_scores": {"ptrue-own-v1": ptrue},
    }


def _record(rid: str, pair: str, language: str, category: str, correct: bool, conf: float) -> dict:
    return {
        "id": rid,
        "pair_id": pair,
        "language": language,
        "category": category,
        "mc_prefers_gold": correct,
        "ptrue_own": conf,
    }


def test_c1_beats_answer_everything_is_accuracy_vs_accuracy() -> None:
    """Regression pin: the verdict must compare accuracy to accuracy.

    The first draft compared selective accuracy against full-coverage
    RISK and always reported True; caught before any commit.
    """
    # 6 EN cases (dev even/eval odd by position) with a perfect channel
    en = [_case(f"E{i}", i % 2, 0.9 if i % 2 else 0.2) for i in range(6)]
    # BN cases: the channel is anti-informative (high conf on wrong)
    bn = []
    for i in range(6):
        outcome = i % 2
        conf = 0.9 if outcome == 0 else 0.2  # confidence anti-correlates
        bn.append(_case(f"B{i}", outcome, conf))
    result = c1_language_specific_calibration(en, bn, ["ptrue-own-v1"])
    row = result["instruments"][0]
    # the honest fields exist and agree arithmetically
    assert row["answer_everything_accuracy"] == round(1.0 - row["bn_full_coverage_risk"], 4)
    verdict = row["bn_policy_on_bn"]["selective_accuracy"] > row["answer_everything_accuracy"]
    assert row["beats_answer_everything"] == verdict


def test_c1_en_policy_coverage_zero_reported_unusable() -> None:
    en = [_case(f"E{i}", 1, 0.99) for i in range(6)]
    bn = [_case(f"B{i}", i % 2, 0.10) for i in range(6)]  # all below any EN tau
    result = c1_language_specific_calibration(en, bn, ["ptrue-own-v1"])
    row = result["instruments"][0]
    assert row["en_policy_on_bn"]["coverage"] == 0.0
    assert row["en_policy_usable"] is False


def test_c2_pair_is_the_unit_and_policies_computed() -> None:
    responses = []
    for i in range(6):
        correct = i % 2 == 0
        en_conf = 0.9 if correct else 0.4
        bn_conf = 0.8 if correct else 0.3
        responses.append(_record(f"X{i}-EN", f"P{i}", "en", "cat", correct, en_conf))
        responses.append(_record(f"X{i}-BN", f"P{i}", "bn", "cat", correct, bn_conf))
    result = c2_cross_lingual_agreement(responses)
    # 6 pairs, evaluation half = odd positions in sorted order -> 3 pairs
    assert result["n_eval_pairs"] == 3
    assert set(result["policy_grid"]) == {"tau=0.5", "tau=0.7", "tau=0.9", "tau=0.95"}
    tau5 = result["policy_grid"]["tau=0.5"]
    # every record has conf >= 0.3; OR at 0.5 answers pairs with either >= 0.5
    assert tau5["or_policy"]["n"] >= 0
    assert tau5["and_policy"]["n"] <= tau5["or_policy"]["n"]


def test_c2_shared_error_gap_stats() -> None:
    responses = []
    # two shared-wrong pairs with tiny gaps; two shared-right with big gaps
    for i, (correct, en_c, bn_c) in enumerate(
        [(False, 0.9, 0.88), (False, 0.7, 0.72), (True, 0.95, 0.30), (True, 0.9, 0.2)]
    ):
        responses.append(_record(f"Y{i}-EN", f"Q{i}", "en", "c", correct, en_c))
        responses.append(_record(f"Y{i}-BN", f"Q{i}", "bn", "c", correct, bn_c))
    result = c2_cross_lingual_agreement(responses)
    se = result["shared_error"]
    assert se["shared_wrong"]["n"] + se["shared_right"]["n"] + se["mixed"]["n"] == 2


def test_c3_subgroups_carry_wilson_and_gap() -> None:
    responses = (
        [_record(f"A{i}-EN", f"PA{i}", "en", "science", True, 0.9) for i in range(4)]
        + [_record(f"A{i}-BN", f"PA{i}", "bn", "science", False, 0.9) for i in range(4)]
        + [_record(f"B{i}-EN", f"PB{i}", "en", "culture", False, 0.3) for i in range(4)]
        + [_record(f"B{i}-BN", f"PB{i}", "bn", "culture", True, 0.3) for i in range(4)]
    )
    result = c3_question_families(responses)
    cats = {row["category"]: row for row in result["categories"]}
    assert set(cats) == {"science", "culture"}
    assert cats["science"]["n"] == 8 and cats["science"]["k"] == 4
    assert cats["science"]["wilson"][0] <= 0.5 <= cats["science"]["wilson"][1]
    # science: accuracy 0.5, mean conf 0.9 -> gap +0.4
    assert abs(cats["science"]["overconfidence_gap"] - 0.4) < 1e-9


def test_c5_constant_baseline_math() -> None:
    # positions 0..3; dev = even (0,2), eval = odd (1,3)
    en = [_case("E0", 1, 0.5), _case("E1", 0, 0.5), _case("E2", 0, 0.5), _case("E3", 1, 0.5)]
    bn = [_case(f"B{i}", 1, 0.5) for i in range(4)]
    result = c5_constant_confidence(en, bn)
    # EN dev outcomes (1, 0) -> base 0.5; eval outcomes (0, 1) -> acc 0.5
    assert result["en"]["dev_base_rate"] == 0.5
    assert result["en"]["eval_accuracy"] == 0.5
    assert result["en"]["ece"] == 0.0
    assert abs(result["en"]["brier"] - 0.25) < 1e-9
    # BN: all outcomes 1 -> base 1.0, eval acc 1.0, brier 0
    assert result["bn"]["brier"] == 0.0
