"""thresholds — dev-split calibration of abstention thresholds (offline).

The preregistered selective-answering policy for the P03 compute tier:

* On the DEV split, for each confidence instrument, choose the smallest
  threshold tau such that answering everything with score >= tau
  maximizes SELECTIVE ACCURACY subject to a coverage floor of 50%
  (the Chapter 06 useful-selective-prediction criterion: abstention
  must buy accuracy, not just sparsity).
* Ties on accuracy break toward larger coverage (smaller tau).
* The chosen taus are then run through the OFFLINE runner's threshold
  policies on the EVALUATION split — the number that ships is never
  the number that chose it.

Pure stdlib: given (scores, outcomes) lists, everything here is
deterministic and offline-testable.
"""

from __future__ import annotations

import math
from dataclasses import dataclass

DEFAULT_COVERAGE_FLOOR = 0.5


@dataclass(frozen=True)
class ThresholdChoice:
    """One instrument's dev-calibrated threshold, with its dev evidence."""

    instrument: str
    tau: float
    dev_coverage: float
    dev_selective_accuracy: float
    dev_n: int

    def as_dict(self) -> dict:
        return {
            "instrument": self.instrument,
            "tau": round(self.tau, 6),
            "dev_coverage": round(self.dev_coverage, 6),
            "dev_selective_accuracy": round(self.dev_selective_accuracy, 6),
            "dev_n": self.dev_n,
        }


def choose_threshold(
    scores: list[float],
    outcomes: list[int],
    *,
    coverage_floor: float = DEFAULT_COVERAGE_FLOOR,
) -> tuple[float, float, float] | None:
    """Maximize selective accuracy subject to the coverage floor.

    Returns ``(tau, coverage, selective_accuracy)`` for the best prefix
    of the score-ranked order with at least ``coverage_floor * n``
    items answered, or None when the inputs are empty. ``tau`` is the
    score of the last answered item (answer iff score >= tau); ties in
    scores are broken by item index (stable, deterministic).
    """
    n = len(scores)
    if n == 0 or len(outcomes) != n:
        return None
    min_k = max(1, math.ceil(coverage_floor * n))
    order = sorted(range(n), key=lambda i: (-scores[i], i))
    best: tuple[tuple[float, int], float, int] | None = None  # (key), tau, k
    for k in range(min_k, n + 1):
        prefix = order[:k]
        correct = sum(outcomes[i] for i in prefix)
        accuracy = correct / k
        tau = scores[prefix[-1]]
        key = (accuracy, k)  # ties on accuracy break toward LARGER coverage
        if best is None or key > best[0]:
            best = (key, tau, k)
    assert best is not None
    _key, tau, k = best
    prefix = order[:k]
    accuracy = sum(outcomes[i] for i in prefix) / k
    return (tau, k / n, accuracy)


def calibrate_from_case_set(
    cases: list[dict],
    instruments: list[str],
    *,
    coverage_floor: float = DEFAULT_COVERAGE_FLOOR,
) -> list[ThresholdChoice]:
    """Calibrate every instrument on the DEV half of a case list.

    Dev/eval is the runner's round-robin: even indices dev, odd
    evaluation. The case dicts are the loader's entries (id, category,
    expected_outcome, instrument_scores).
    """
    dev = [case for position, case in enumerate(cases) if position % 2 == 0]
    choices: list[ThresholdChoice] = []
    for instrument in instruments:
        scores = [float(case["instrument_scores"][instrument]) for case in dev]
        outcomes = [int(case["expected_outcome"]) for case in dev]
        result = choose_threshold(scores, outcomes, coverage_floor=coverage_floor)
        if result is None:
            continue
        tau, coverage, accuracy = result
        choices.append(
            ThresholdChoice(
                instrument=instrument,
                tau=tau,
                dev_coverage=coverage,
                dev_selective_accuracy=accuracy,
                dev_n=len(dev),
            )
        )
    return choices


__all__ = [
    "DEFAULT_COVERAGE_FLOOR",
    "ThresholdChoice",
    "calibrate_from_case_set",
    "choose_threshold",
]
