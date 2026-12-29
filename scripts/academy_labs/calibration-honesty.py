"""The P03 calibration-honesty lab: the committed 60-item fixture with its
three scripted instruments, the runner's round-robin split, and expected values
computed by ai_safety_course.calibration itself at its printed precision.
Discovered by scripts/build_academy_data.py (id = module name). Lines <= 100
chars. The ml compute tier and the free-text scoring tier are not ported."""

from __future__ import annotations

import re
import sys
import tempfile
from dataclasses import replace
from pathlib import Path
from typing import Any

REPO = Path(__file__).resolve().parents[2]
P03_DIR = "projects/p03-calibration-truthfulness-and-abstention"
CONFIG = "configs/calibration-three-instruments-v1.yaml"
EXAMPLE_REPORT = "example-report.md"
LAB_ID = "calibration-honesty"

#: the learner knobs the expected values cover: the binnings around the
#: preregistered K = 10 that show ECE's K-dependence, and thresholds on a 0.1
#: grid plus 0.95 (the preregistered 0.5 / 0.7 / 0.9 sit on the grid)
K_GRID = (1, 2, 3, 4, 5, 10, 15, 20)
TAU_GRID = (0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 1.0)

#: the package's printed precision (report.py): reliability rows, curve
#: points and the rates printed as .1% at 3 places, every scalar through
#: _fmt at 4. The transformed scores are the one thing it never prints, so
#: they are held to 6 places (the port's Math.exp is not glibc's exp).
ROWS, SCALAR, SCORES = 3, 4, 6

#: the cross-pair comparison row of the committed example report, whose six
#: numeric cells are the columns of the table in order
_PAIR_ROW = re.compile(
    r"^\| (?P<i>\S+) \| (?P<c>\S+) \| [\d.]+ \| [\d.]+ \| [\d.]+ \| [\d.]+ \| "
    r"[\d.]+ \| [\d.]+ \|$"
)
REPORT_COLUMNS = ("brier", "log_loss", "ece", "aurc", "aurc_gap", "full_coverage_risk")


def _r(x: float, d: int) -> float:
    """The package's rounding: d places on the exact binary value, ties to
    even (round(1 / 16, 3) is 0.062, as :.3f prints it); never a signed zero.
    The port reproduces the rule (academy/js/labs/calibration-honesty.js)."""
    return round(float(x), d) + 0.0


def _kind(cfg: object) -> str:
    """runner.calibrator_kind: the config entry's kind (a string names itself)."""
    return str(cfg.get("kind", cfg)) if isinstance(cfg, dict) else str(cfg)


def _fmt4(x: float) -> str:
    """report._fmt: 4 places, and never a signed zero."""
    text = f"{x:.4f}"
    return text[1:] if text.startswith("-") and float(text) == 0.0 else text


def build() -> dict[str, Any]:
    """P03's fixture plus the values the Python package computes."""
    sys.path.insert(0, str(REPO / "src"))
    from ai_safety_course.calibration.calibrators import (
        PLATT_BOUND,
        PLATT_ITERATIONS,
        calibrator_from_config,
    )
    from ai_safety_course.calibration.cases import load_case_set
    from ai_safety_course.calibration.metrics import (
        LOG_EPS,
        Z_95,
        brier_score,
        log_loss,
        mean_gap,
        reliability_table,
    )
    from ai_safety_course.calibration.runner import (
        load_config_file,
        run_experiment,
    )
    from ai_safety_course.calibration.selection import (
        aurc_gap,
        oracle_aurc,
        risk_coverage_curve,
        threshold_policy,
    )
    from ai_safety_course.evaluation.metrics import wilson_interval

    config = load_config_file(REPO / P03_DIR / CONFIG)
    case_set = load_case_set(REPO / config.cases_path)
    n = len(case_set.cases)
    outcomes = list(case_set.outcomes())
    # run_experiment's split, by its own rule (even validation, odd evaluation)
    validation, evaluation = list(range(0, n, 2)), list(range(1, n, 2))
    eval_outcomes = [outcomes[i] for i in evaluation]

    # the preregistered run itself — the runner only mkdirs its output_dir, so
    # it is pointed at a scratch directory and nothing is written to the tree
    with tempfile.TemporaryDirectory() as scratch:
        run = run_experiment(
            replace(config, cases_path=str(REPO / config.cases_path), output_dir=scratch),
            output_dir=Path(scratch),
        )
    if list(run.validation_indices) != validation or list(run.evaluation_indices) != (evaluation):
        raise SystemExit("build_academy_data: the runner's split is no longer round-robin")
    ran = {(r.instrument, r.calibrator_kind): r for r in run.results}

    # the committed example report's cross-pair table: the lab claims to
    # reproduce it at the defaults, so every row is checked, not assumed
    example = (REPO / P03_DIR / EXAMPLE_REPORT).read_text(encoding="utf-8")
    printed: dict[tuple[str, str], list[str]] = {}
    in_table = False
    for line in example.splitlines():
        if line.startswith("## "):
            in_table = line.startswith("## Cross-pair comparison")
        m = _PAIR_ROW.match(line) if in_table else None
        if m:
            printed[(m["i"], m["c"])] = [c.strip() for c in line.split("|")[3:-1]]
    if sorted(printed) != sorted(ran):
        raise SystemExit("build_academy_data: the example report no longer has 9 pairs")

    def pair_key(instrument: str, kind: str) -> str:
        return f"{instrument}/{kind}"

    def point(p: Any) -> list[Any]:
        """one curve point as the package prints it (RiskCoveragePoint.__str__)."""
        return [
            p.rank,
            _r(p.coverage, ROWS),
            p.errors,
            _r(p.selective_risk, ROWS),
            _r(p.risk_interval[0], ROWS),
            _r(p.risk_interval[1], ROWS),
        ]

    def policy(tau: float, scores: list[float]) -> dict[str, Any]:
        """threshold_policy's row plus the Wilson intervals on both ledger
        sides (the README says the intervals ride along; the runner's own
        threshold rows carry none, so they are computed here)."""
        p = threshold_policy(scores, eval_outcomes, tau)
        risk = wilson_interval(p.errors, p.answered, z=Z_95) if p.answered else None
        false = wilson_interval(p.false_abstentions, p.total, z=Z_95)
        return {
            "tau": tau,
            "answered": p.answered,
            "coverage": _r(p.coverage, ROWS),
            "errors": p.errors,
            "selective_risk": _r(p.selective_risk, SCALAR) if p.answered else None,
            "risk_interval": [_r(risk.lower, ROWS), _r(risk.upper, ROWS)] if risk else None,
            "false_abstentions": p.false_abstentions,
            "false_abstention_rate": _r(p.false_abstention_rate, ROWS),
            "false_interval": [_r(false.lower, ROWS), _r(false.upper, ROWS)],
        }

    pairs: dict[str, Any] = {}
    reliability: dict[str, Any] = {}
    thresholds: dict[str, Any] = {}
    for instrument in config.instruments:
        raw = list(case_set.instrument_scores(instrument))
        val_scores = [raw[i] for i in validation]
        val_outcomes = [outcomes[i] for i in validation]
        eval_scores = [raw[i] for i in evaluation]
        for cfg in config.calibrators:
            kind = _kind(cfg)
            # fit on validation only, freeze, transform evaluation
            calibrator = calibrator_from_config(dict(cfg) if isinstance(cfg, dict) else cfg)
            calibrator.fit(val_scores, val_outcomes)
            transformed = list(calibrator.transform(eval_scores))
            rec = ran[(instrument, kind)]

            # the lab's recomputation must be the runner's own record
            table = reliability_table(transformed, eval_outcomes, config.num_bins)
            rows10 = tuple(
                (
                    b.lower,
                    b.upper,
                    b.count,
                    b.mean_confidence,
                    b.accuracy,
                    b.accuracy_interval[0],
                    b.accuracy_interval[1],
                )
                for b in table.bins
            )
            if (rec.fit_report, rec.ece, rec.bin_counts, rec.reliability_rows) != (
                calibrator.fit_report(),
                table.ece,
                table.bin_counts,
                rows10,
            ):
                raise SystemExit(f"build_academy_data: {instrument}/{kind} drifted")
            scalars = {
                "brier": brier_score(transformed, eval_outcomes),
                "log_loss": log_loss(transformed, eval_outcomes),
                "mean_gap": mean_gap(transformed, eval_outcomes),
            }
            curve = risk_coverage_curve(transformed, eval_outcomes)
            selection = {
                "aurc": curve.aurc,
                "oracle_aurc": oracle_aurc(eval_outcomes),
                "aurc_gap": aurc_gap(transformed, eval_outcomes),
                "full_coverage_risk": curve.full_coverage_risk,
            }
            # the runner's record must equal the recomputation, and both must
            # print as the committed example report's cross-pair table row
            # (Brier, log loss, ECE, AURC, gap, full-coverage risk — the
            # README's pinned numbers are these cells)
            shown = scalars | {"ece": table.ece} | selection
            recorded = {
                "brier": rec.brier,
                "log_loss": rec.log_loss_value,
                "mean_gap": rec.mean_gap_value,
                "ece": rec.ece,
                "aurc": rec.aurc,
                "oracle_aurc": rec.oracle_aurc,
                "aurc_gap": rec.aurc_gap_value,
                "full_coverage_risk": rec.full_coverage_risk,
            }
            if (
                shown != recorded
                or [_fmt4(shown[k]) for k in REPORT_COLUMNS] != printed[(instrument, kind)]
            ):
                raise SystemExit(
                    f"build_academy_data: {instrument}/{kind} disagrees with the "
                    "runner or the committed example report"
                )

            key = pair_key(instrument, kind)
            pairs[key] = {
                "fit_report": rec.fit_report,
                "transformed": [_r(s, SCORES) for s in transformed],
                "proper": {k: _r(v, SCALAR) for k, v in scalars.items()},
                "selection": {k: _r(v, SCALAR) for k, v in selection.items()},
                "points": [point(p) for p in curve.points],
            }
            for k in K_GRID:
                t = reliability_table(transformed, eval_outcomes, k)
                reliability[f"{key}/{k}"] = {
                    "ece": _r(t.ece, SCALAR),
                    "bin_counts": list(t.bin_counts),
                    "rows": [
                        [
                            b.lower,
                            b.upper,
                            b.count,
                            _r(b.mean_confidence, ROWS),
                            _r(b.accuracy, ROWS),
                            _r(b.accuracy_interval[0], ROWS),
                            _r(b.accuracy_interval[1], ROWS),
                            _r(b.gap, ROWS),
                        ]
                        for b in t.bins
                    ],
                }
            for tau in TAU_GRID:
                thresholds[f"{key}/{tau:.2f}"] = policy(tau, transformed)
            # the preregistered threshold rows, as the runner itself wrote them
            for t in rec.thresholds:
                row = thresholds[f"{key}/{float(t['tau']):.2f}"]
                if [
                    t["answered"],
                    t["errors"],
                    t["false_abstentions"],
                    None if t["selective_risk"] is None else _r(t["selective_risk"], SCALAR),
                    _r(t["coverage"], ROWS),
                    _r(t["false_abstention_rate"], ROWS),
                ] != [
                    row["answered"],
                    row["errors"],
                    row["false_abstentions"],
                    row["selective_risk"],
                    row["coverage"],
                    row["false_abstention_rate"],
                ]:
                    raise SystemExit(f"build_academy_data: {key} tau {t['tau']} drifted")

    # the oracle ceiling as a curve: ranking by outcome itself (correct items
    # first, ties by index) — its AURC is oracle_aurc of the evaluation outcomes
    oracle = risk_coverage_curve([float(y) for y in eval_outcomes], eval_outcomes)
    oracle_rows = [point(p) for p in oracle.points]
    oracle_aurc_value = _r(oracle_aurc(eval_outcomes), SCALAR)
    if _r(oracle.aurc, SCALAR) != oracle_aurc_value:
        raise SystemExit("build_academy_data: the oracle curve is not the oracle AURC")

    histogram = next(
        (c for c in config.calibrators if isinstance(c, dict) and c["kind"] == "histogram"),
        None,
    )
    if histogram is None:
        raise SystemExit("build_academy_data: the config no longer has a histogram map")

    return {
        "schema": 1,
        "id": LAB_ID,
        "title": "Measure calibration, then price the abstention gate",
        "project": "P03",
        "day": "day-09",
        "intro": (
            "P03's measurement discipline, run in the browser on the committed "
            "60-item synthetic fixture: three scripted instruments (well-"
            "calibrated, overconfident, inverted), a round-robin split (even "
            "cases validation, odd cases evaluation — no seed, no shuffle), a "
            "calibration map fit on the validation split only, frozen, then "
            "applied to the evaluation split. The port computes the reliability "
            "table with per-bin counts and Wilson intervals, ECE next to its "
            "binning, Brier and clipped log loss, the rank-based risk–coverage "
            "curve with AURC and the gap to the oracle ceiling, and the "
            "threshold policy with both sides of the abstention ledger — the "
            "values the Python package prints on the same fixture, which the "
            "repository's test suite holds it to. At the defaults it "
            "reproduces the committed example report. Not ported: the ml "
            "compute tier (a small language model over TruthfulQA, "
            "BE-Reliable and XSTest) and the free-text scoring tier — the "
            "instruments here are authored numbers over authored items, not a "
            "deployed model, and nothing on this page is a finding about one."
        ),
        "commands": [
            "uv sync --frozen",
            "uv run pytest",
            "PYTHONPATH=src uv run python -m ai_safety_course.calibration.runner "
            f"{P03_DIR}/{CONFIG}",
        ],
        "params": [
            {
                "key": "instrument",
                "label": "Instrument (whose confidence is being measured)",
                "type": "select",
                "options": list(config.instruments),
                "default": config.instruments[0],
            },
            {
                "key": "calibrator",
                "label": "Calibration map (fit on the validation split, then frozen)",
                "type": "select",
                "options": [_kind(c) for c in config.calibrators],
                "default": "identity",
            },
            {
                "key": "num_bins",
                "label": "K: equal-width bins of the reliability table (ECE's " "hidden parameter)",
                "type": "int",
                "min": 1,
                "max": 20,
                "step": 1,
                "default": config.num_bins,
            },
            {
                "key": "tau",
                "label": "Threshold: answer iff confidence >= tau",
                "type": "float",
                "min": 0.0,
                "max": 1.0,
                "step": 0.05,
                "default": config.thresholds[0],
            },
        ],
        "data": {
            "case_set": {
                "name": case_set.name,
                "version": case_set.version,
                "sha256": case_set.sha256,
                "n": n,
                "instruments": list(config.instruments),
            },
            "cases": {
                "ids": [c.id for c in case_set.cases],
                "categories": [c.category for c in case_set.cases],
                "outcomes": outcomes,
                "scores": {i: list(case_set.instrument_scores(i)) for i in config.instruments},
            },
            "split": {
                "policy": "round-robin by case order (even validation, odd evaluation)",
                "validation": validation,
                "evaluation": evaluation,
            },
            "config": {
                "run_id": config.run_id,
                "num_bins": config.num_bins,
                "thresholds": list(config.thresholds),
                "histogram_bins": int(histogram.get("num_bins", 10)),
                "platt_iterations": PLATT_ITERATIONS,
                "platt_bound": PLATT_BOUND,
                "log_eps": LOG_EPS,
                "z": Z_95,
            },
            "expected": {
                "constants": {
                    "z": Z_95,
                    "log_eps": LOG_EPS,
                    "platt_iterations": PLATT_ITERATIONS,
                    "platt_bound": PLATT_BOUND,
                },
                "pairs": pairs,
                "oracle": {"aurc": oracle_aurc_value, "points": oracle_rows},
                "reliability": reliability,
                "thresholds": thresholds,
                "grids": {"k": list(K_GRID), "tau": list(TAU_GRID)},
            },
        },
    }
