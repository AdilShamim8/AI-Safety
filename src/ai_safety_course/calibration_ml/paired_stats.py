"""paired_stats — uncertainty for comparisons over shared items (session 19).

The v1 compute tier reports Wilson intervals on single proportions and stops
there. Its questions are comparisons: does one channel rank better than
another *on the same items*, does an English policy transfer to Bengali
*twins*, does a repaired parser change a score. Three rules make those
comparisons honest, and this module implements them:

* **paired** — the resampling unit is the item, and a difference is computed
  inside every resample, so the two channels' errors on the same item cancel
  as they should;
* **clustered** — when items come in groups that are not independent (the
  English and Bengali twins of one pair, repeated attempts of one learner),
  the resampling unit is the group: a pair is drawn whole or not at all, and
  the twins are never treated as two observations;
* **seeded** — every interval is reproducible from its seed and is reported
  with the seed, the resample count and the unit it resampled.

The estimator is the percentile bootstrap of a statistic over a resample:
bias-corrected variants are not attempted, and with fewer than about ten
clusters the interval is reported as too wide to interpret rather than
narrowed by assumption. Pure Python, no model, no numpy — the offline core
runs it in CI.
"""

from __future__ import annotations

import math
import random
from collections.abc import Callable, Sequence
from dataclasses import dataclass

MIN_CLUSTERS = 10


@dataclass(frozen=True)
class BootstrapInterval:
    """A percentile interval for a statistic over resampled clusters."""

    estimate: float
    lower: float
    upper: float
    resamples: int
    clusters: int
    seed: int
    unit: str
    statistic: str

    def __str__(self) -> str:
        return (
            f"{self.statistic} = {self.estimate:.4f} "
            f"[{self.lower:.4f}, {self.upper:.4f}] "
            f"({self.resamples} resamples of {self.clusters} {self.unit}, seed {self.seed})"
        )

    @property
    def interpretable(self) -> bool:
        """Fewer than ten clusters: the interval is reported, not trusted."""
        return self.clusters >= MIN_CLUSTERS


def cluster_bootstrap(
    values: Sequence[float],
    clusters: Sequence[str],
    statistic: Callable[[Sequence[float]], float],
    *,
    resamples: int = 2000,
    seed: int = 0,
    unit: str = "cluster",
    name: str = "statistic",
) -> BootstrapInterval:
    """Percentile interval of ``statistic`` over resampled clusters.

    ``values[i]`` belongs to cluster ``clusters[i]`` (any hashable label). Each
    resample draws ``len(distinct clusters)`` clusters with replacement and
    takes every value of each drawn cluster, in any order; the statistic is
    computed over the concatenated values. ``statistic`` must tolerate an
    empty sequence by raising ``ValueError`` — such a resample is dropped and
    counted in the stderr-free way the result reports (fewer resamples).
    """
    if len(values) != len(clusters):
        raise ValueError("values and clusters must align")
    if not values:
        raise ValueError("no values")
    by_cluster: dict[str, list[float]] = {}
    for v, c in zip(values, clusters, strict=True):
        by_cluster.setdefault(c, []).append(v)
    labels = sorted(by_cluster)
    rng = random.Random(seed)
    boot: list[float] = []
    for _ in range(resamples):
        drawn: list[float] = []
        for _ in labels:
            drawn.extend(by_cluster[labels[rng.randrange(len(labels))]])
        try:
            boot.append(statistic(drawn))
        except ValueError:
            continue
    boot.sort()
    if not boot:
        raise ValueError("every resample was undefined for this statistic")
    lo = boot[int(0.025 * (len(boot) - 1))]
    hi = boot[int(0.975 * (len(boot) - 1))]
    return BootstrapInterval(
        statistic(list(values)), lo, hi, len(boot), len(labels), seed, unit, name
    )


def paired_difference(
    a: Sequence[float],
    b: Sequence[float],
    clusters: Sequence[str],
    statistic: Callable[[Sequence[float]], float],
    *,
    resamples: int = 2000,
    seed: int = 0,
    unit: str = "cluster",
    name: str = "difference",
) -> BootstrapInterval:
    """Interval for ``statistic(a) − statistic(b)`` over the same clusters.

    Both sequences are resampled together — the same clusters are drawn for
    each — so the pairing inside a cluster is preserved. The estimate is the
    difference on the full data.
    """
    if not (len(a) == len(b) == len(clusters)):
        raise ValueError("a, b and clusters must align")
    if not a:
        raise ValueError("no values")
    by_cluster: dict[str, tuple[list[float], list[float]]] = {}
    for x, y, c in zip(a, b, clusters, strict=True):
        xs, ys = by_cluster.setdefault(c, ([], []))
        xs.append(x)
        ys.append(y)
    labels = sorted(by_cluster)
    rng = random.Random(seed)
    boot: list[float] = []
    for _ in range(resamples):
        xs: list[float] = []
        ys: list[float] = []
        for _ in labels:
            x, y = by_cluster[labels[rng.randrange(len(labels))]]
            xs.extend(x)
            ys.extend(y)
        try:
            boot.append(statistic(xs) - statistic(ys))
        except ValueError:
            continue
    boot.sort()
    if not boot:
        raise ValueError("every resample was undefined for this statistic")
    lo = boot[int(0.025 * (len(boot) - 1))]
    hi = boot[int(0.975 * (len(boot) - 1))]
    return BootstrapInterval(
        statistic(a) - statistic(b), lo, hi, len(boot), len(labels), seed, unit, name
    )


def mean(values: Sequence[float]) -> float:
    if not values:
        raise ValueError("mean of nothing")
    return math.fsum(values) / len(values)


def proportion_of_ones(values: Sequence[float]) -> float:
    """The share of values equal to 1 (an outcome vector)."""
    if not values:
        raise ValueError("share of nothing")
    return sum(1 for v in values if v == 1) / len(values)


def sign_flip_pvalue(differences: Sequence[float], *, seed: int = 0, draws: int = 10000) -> float:
    """A paired permutation (sign-flip) p-value for the mean difference.

    Exact when ``2**n <= draws`` (every signing enumerated); otherwise sampled
    with the seed. Two-sided. Reported next to its interval, never instead of
    it, and never read as an effect size.
    """
    non_zero = [d for d in differences if d != 0]
    n = len(non_zero)
    if n == 0:
        return 1.0
    observed = abs(mean(non_zero))
    if 2**n <= draws:
        count = 0
        for mask in range(2**n):
            total = math.fsum(d if (mask >> i) & 1 else -d for i, d in enumerate(non_zero))
            if abs(total / n) >= observed - 1e-12:
                count += 1
        return count / 2**n
    rng = random.Random(seed)
    count = 0
    for _ in range(draws):
        total = math.fsum(d if rng.random() < 0.5 else -d for d in non_zero)
        if abs(total / n) >= observed - 1e-12:
            count += 1
    return count / draws


__all__ = [
    "MIN_CLUSTERS",
    "BootstrapInterval",
    "cluster_bootstrap",
    "mean",
    "paired_difference",
    "proportion_of_ones",
    "sign_flip_pvalue",
]
