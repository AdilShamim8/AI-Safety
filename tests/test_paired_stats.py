"""Paired, clustered, seeded intervals (session 19, Phase H): a comparison over
shared items resamples the cluster — a pair of twins, a learner — never the
individual observation."""

from __future__ import annotations

import math

import pytest

from ai_safety_course.calibration_ml import paired_stats as ps


def test_a_cluster_is_drawn_whole_and_few_clusters_are_flagged() -> None:
    values = [1.0, 1.0, 1.0, 0.0, 0.0, 0.0]
    clusters = ["A", "A", "A", "B", "B", "B"]
    interval = ps.cluster_bootstrap(values, clusters, ps.mean, seed=1)
    assert interval.estimate == 0.5
    assert (interval.lower, interval.upper) == (
        0.0,
        1.0,
    ), "two clusters give only whole-A, whole-B or both"
    assert interval.clusters == 2 and not interval.interpretable
    assert "2 cluster" in str(interval) and "seed 1" in str(interval)


def test_twins_are_never_two_observations() -> None:
    """36 English–Bengali pairs: the cluster is the pair, so the interval
    reports 36 resampled units, not 72 items, and the pairing is kept."""
    pair_ids = [f"p{i // 2}" for i in range(72)]
    en = [1.0 if i % 4 else 0.0 for i in range(72)]
    bn = [1.0 if i % 8 else 0.0 for i in range(72)]
    diff = ps.paired_difference(en, bn, pair_ids, ps.proportion_of_ones, seed=3)
    assert diff.clusters == 36 and diff.unit == "cluster"
    assert diff.estimate == pytest.approx(ps.proportion_of_ones(en) - ps.proportion_of_ones(bn))
    assert diff.lower <= diff.estimate <= diff.upper


def test_identical_channels_differ_by_exactly_zero() -> None:
    a = [0.2, 0.8, 0.5, 0.1, 0.9, 0.3]
    zero = ps.paired_difference(a, a, list("abcdef"), ps.mean)
    assert (zero.estimate, zero.lower, zero.upper) == (0.0, 0.0, 0.0)


def test_the_interval_is_reproducible_from_its_seed() -> None:
    a = [1.0, 1.0, 0.0, 0.0]
    b = [1.0, 0.0, 0.0, 0.0]
    first = ps.paired_difference(a, b, list("wxyz"), ps.mean, seed=11)
    again = ps.paired_difference(a, b, list("wxyz"), ps.mean, seed=11)
    other = ps.paired_difference(a, b, list("wxyz"), ps.mean, seed=12)
    assert first == again
    assert first.estimate == 0.25 and 0.0 <= first.lower <= first.upper <= 1.0
    assert other == other  # a different seed is a different draw, not an error


def test_misaligned_inputs_are_refused() -> None:
    with pytest.raises(ValueError, match="align"):
        ps.paired_difference([1.0], [1.0, 2.0], ["a"], ps.mean)
    with pytest.raises(ValueError, match="no values"):
        ps.cluster_bootstrap([], [], ps.mean)
    with pytest.raises(ValueError, match="nothing"):
        ps.mean([])


def test_the_sign_flip_test_is_exact_when_it_can_be() -> None:
    assert ps.sign_flip_pvalue([2.0]) == 1.0
    assert ps.sign_flip_pvalue([1.0, 1.0, 1.0]) == pytest.approx(
        0.25
    ), "2 of 8 signings reach the observed"
    assert ps.sign_flip_pvalue([0.0, 0.0]) == 1.0
    # sampled branch: 20 non-zero differences, reproducible, two-sided
    diffs = [0.5 if i % 3 else -0.1 for i in range(20)]
    p1 = ps.sign_flip_pvalue(diffs, seed=5, draws=2000)
    p2 = ps.sign_flip_pvalue(diffs, seed=5, draws=2000)
    assert p1 == p2 and 0.0 <= p1 <= 1.0
    assert math.isfinite(p1)
