"""The P06 feature-probe lab: a PROBE reading a feature and the decision USING
it are two different questions, asked of the same deterministic two-branch
model organism over a knob grid (b_agreement x sigma_a). The slices are the
package's own make_slice at the audit's seeds and sizes; the readout, the
probes and the clamp sensitivities are computed by ai_safety_course.patch_audit
itself. Discovered by scripts/build_academy_data.py (id = module name).
Lines <= 100 chars."""

from __future__ import annotations

import inspect
import sys
from pathlib import Path
from typing import Any

REPO = Path(__file__).resolve().parents[2]
LAB_ID = "feature-probe"
P06_DIR = "projects/p06-causal-interpretability-study"

#: run_patch_audit's two slices around seed * 31 — (offset, n, b_agreement) —
#: at the package's SIGMA_A. Re-stated here so the lab can ship the same
#: generator at other knob values; guarded below against the audit itself, which
#: the default configuration must reproduce exactly (it is the README's).
TRAIN = (1, 400, 0.9)
HELDOUT = (2, 200, 0.9)

#: the lab's knob grid: the spurious correlation b_agreement = P(b agrees with
#: the label), and the core channel's observation noise sigma_a = the package's
#: SIGMA_A and one SIGMA_STEP either side
B_GRID = (0.5, 0.6, 0.7, 0.8, 0.9, 1.0)
SIGMA_STEP = 0.8

#: the sites the lab probes and clamps, and the reference a clamp substitutes
#: for the site's whole activation: the zero vector (Ch. 10's ablation). It
#: goes through forward's own patch argument, the mechanism run_patch_audit
#: uses for its clean-donor patches.
SITES = ("s1", "s2", "s3")
CLAMP = (0.0, 0.0, 0.0, 0.0)


def _round6(x: float) -> float:
    return round(float(x), 6)


def _key(b: float, sigma: float) -> str:
    return f"{b:.2f}/{sigma:.2f}"


def _points(data: list[Any]) -> list[list[float]]:
    return [[ex.a_obs, ex.b, ex.t, ex.y] for ex in data]


def _agreement(data: list[Any]) -> dict[str, float]:
    """Descriptive: how often the noisy core observation and the spurious
    signal carry the label's sign on a slice."""
    n = len(data)
    return {
        "a_sign": sum((ex.a_obs > 0) == (ex.y == 1) for ex in data) / n,
        "b_sign": sum((ex.b > 0) == (ex.y == 1) for ex in data) / n,
    }


def _decisions(
    pa: Any, readout: Any, data: list[Any], patch: tuple[str, list[float]] | None
) -> list[int]:
    """The readout's decision on every example, with an optional whole-site
    substitution through forward's patch argument."""
    return [readout.decide(pa.forward((ex.a_obs, ex.b, ex.t), patch=patch)[1]) for ex in data]


def _config(
    pa: Any,
    readout: Any,
    train: list[Any],
    heldout: list[Any],
    b: float,
    sigma: float,
) -> dict[str, Any]:
    """One knob configuration: the readout's weights (which feature the
    decision leans on), the package's probe_accuracy at each site (what a
    linear probe READS there — correlation), and the clamp (the causal
    complement): the share of held-out decisions that change when the site's
    whole activation is replaced by CLAMP — Ch. 10's necessity test."""
    n = len(heldout)
    clean = _decisions(pa, readout, heldout, None)
    probes = {site: pa.probe_accuracy(site, heldout) for site in SITES}
    # the same accuracies as counts with the package's Wilson interval (k is
    # exact: probe_accuracy returns ok / n)
    probe_cells: dict[str, dict[str, Any]] = {}
    for site in SITES:
        k = round(probes[site] * n)
        probe_cells[site] = {
            "k": k,
            "n": n,
            "rate": k / n,
            "ci": list(pa.wilson_interval(k, n)),
        }
    clamp: dict[str, dict[str, Any]] = {}
    for site in SITES:
        clamped = _decisions(pa, readout, heldout, (site, list(CLAMP)))
        k = sum(c != d for c, d in zip(clamped, clean, strict=True))
        clamp[site] = {
            "k": k,
            "n": n,
            "rate": k / n,
            "ci": list(pa.wilson_interval(k, n)),
            "acc": sum(c == ex.y for c, ex in zip(clamped, heldout, strict=True)) / n,
        }
    return {
        "b": b,
        "sigma": sigma,
        "n_train": len(train),
        "n_heldout": n,
        "readout": {
            "w": [_round6(w) for w in readout.w],
            "c": _round6(readout.c),
            "shortcut": abs(readout.w[1]) > abs(readout.w[0]),
        },
        "probes": probes,
        "probe_cells": probe_cells,
        "agreement": _agreement(heldout),
        "accuracy": {"clean": sum(d == ex.y for d, ex in zip(clean, heldout, strict=True)) / n},
        "clamp": clamp,
    }


def build() -> dict[str, Any]:
    """P06's organism over the knob grid, with the values the package computes."""
    sys.path.insert(0, str(REPO / "src"))
    from ai_safety_course import patch_audit as pa

    seed: int = inspect.signature(pa.run_patch_audit).parameters["seed"].default
    newton = inspect.signature(pa._newton_logistic).parameters
    ridge, iters = newton["ridge"].default, newton["iters"].default

    sigmas = tuple(round(pa.SIGMA_A + k * SIGMA_STEP, 1) for k in (-1, 0, 1))
    if pa.SIGMA_A not in sigmas or HELDOUT[2] not in B_GRID:
        raise SystemExit(
            f"build_academy_data: {LAB_ID}: the audit's own knobs are off the "
            f"lab grid (SIGMA_A={pa.SIGMA_A}, b_agreement={HELDOUT[2]})"
        )
    audit = pa.run_patch_audit(seed=seed)

    def check(got: Any, want: Any, what: str) -> None:
        if got != want:
            raise SystemExit(
                f"build_academy_data: {LAB_ID}: the lab's {what} disagrees with "
                f"run_patch_audit ({got!r} vs {want!r}); the package changed"
            )

    slices: dict[str, dict[str, list[list[float]]]] = {}
    configs: dict[str, dict[str, Any]] = {}
    for b in B_GRID:
        for sigma in sigmas:
            # the audit's own generator, seeds and sizes; only the knobs move
            train = pa.make_slice(seed * 31 + TRAIN[0], TRAIN[1], b, sigma)
            heldout = pa.make_slice(seed * 31 + HELDOUT[0], HELDOUT[1], b, sigma)
            readout = pa.fit_readout(train)
            key = _key(b, sigma)
            slices[key] = {"train": _points(train), "heldout": _points(heldout)}
            configs[key] = _config(pa, readout, train, heldout, b, sigma)

    # the default configuration IS the README's pinned organism: the audit's own
    # readout, probes and held-out accuracy come out equal when recomputed here
    default = configs[_key(HELDOUT[2], pa.SIGMA_A)]
    check(default["readout"]["w"], [_round6(w) for w in audit.readout.w], "readout")
    check(default["probes"]["s1"], audit.probe_s1, "s1 probe")
    check(default["probes"]["s2"], audit.probe_s2, "s2 probe")
    check(default["accuracy"]["clean"], audit.heldout_acc, "held-out accuracy")

    # the README's pinned table, formatted as the README prints it (the parity
    # test reproduces both lines through the port and finds them in the README)
    printed = {
        "readout": (
            f"w_a = {audit.readout.w[0]:.3f} "
            f"{'<' if audit.shortcut_learned else '>='} "
            f"w_b = {audit.readout.w[1]:.3f}"
        ),
        "probes": (f"s1 (core) {audit.probe_s1:.3f} vs s2 (spurious) " f"{audit.probe_s2:.3f}"),
    }

    return {
        "schema": 1,
        "id": LAB_ID,
        "title": "Does the decision use what the probe reads?",
        "project": "P06",
        "day": "day-13",
        "intro": (
            "P06's two-feature model organism, read three ways in the browser. A "
            "noisy core channel a, a clean spurious channel b and a "
            "label-independent topic flow s0 → s1/s2 → s3 into a logistic "
            "readout that the port refits by Newton's method. For every "
            "knob setting the lab computes (1) the readout's weights w_a and "
            "w_b — which feature the decision leans on; (2) the package's own "
            "linear probe_accuracy at s1, s2 and s3 — what a probe READS at a "
            "site (correlation); and (3) the causal complement: the share of "
            "held-out decisions that change when the site's whole activation "
            "is clamped to the zero vector through forward's patch argument. "
            "The slices are the package's own make_slice at the audit's seeds "
            "and sizes; only b_agreement and sigma_a move, on the grid "
            "0.5–1.0 by 0.1 and 0.4, 1.2, 2.0 (an off-grid value is reported, "
            "never interpolated). Every number is held to the values "
            "ai_safety_course.patch_audit computes. The package has no "
            "sparse-autoencoder arm and no SAE: superposition and dictionary "
            "learning are chapter content, not computed here."
        ),
        "commands": [
            (
                'python -c "\n'
                "import sys; sys.path.insert(0, 'src')\n"
                "from ai_safety_course.patch_audit import run_patch_audit\n"
                "r = run_patch_audit(seed=11)\n"
                "print(f'shortcut learned: {r.shortcut_learned} "
                "(w_a={r.readout.w[0]:.3f} < w_b={r.readout.w[1]:.3f})')\n"
                "print(f'probes: s1(core) {r.probe_s1:.3f} vs s2(spurious) "
                "{r.probe_s2:.3f}')\n"
                'print(f\'C1 restore: s1(core) {r.c1[\\"s1\\"].k}/{r.c1[\\"s1\\"].n}  '
                's2(spurious) {r.c1[\\"s2\\"].k}/{r.c1[\\"s2\\"].n}\')\n'
                "print(f'flip slice {r.flip_acc:.3f} -> ablated "
                "{r.flip_ablated_acc:.3f} (McNemar p={r.flip_mcnemar_p:.1e})')\n"
                '"'
            ),
            "uv run pytest tests/test_patch_audit.py",
        ],
        "params": [
            {
                "key": "b_agreement",
                "label": (
                    "Spurious correlation: P(b agrees with the label) "
                    f"— grid {min(B_GRID):.1f} to {max(B_GRID):.1f} in steps of 0.1"
                ),
                "type": "float",
                "min": min(B_GRID),
                "max": max(B_GRID),
                "step": 0.1,
                "default": HELDOUT[2],
            },
            {
                "key": "sigma_a",
                "label": (
                    "Observation noise on the core channel a — grid "
                    f"{', '.join(f'{s:.1f}' for s in sigmas)} "
                    "(the middle one is the README's)"
                ),
                "type": "float",
                "min": min(sigmas),
                "max": max(sigmas),
                "step": SIGMA_STEP,
                "default": pa.SIGMA_A,
            },
            {
                "key": "site",
                "label": "Site clamped in the per-example trace (the table covers all three)",
                "type": "select",
                "options": list(SITES),
                "default": "s2",
            },
        ],
        "data": {
            "organism": {
                "seed": seed,
                "sites": list(pa.SITES),
                "z": pa.Z_95,
                "sigma_a": pa.SIGMA_A,
                "ridge": ridge,
                "iters": iters,
                "clamp": list(CLAMP),
                "embed": [list(r) for r in pa._EMBED],
                "a_branch": [list(r) for r in pa._A_BRANCH],
                "b_branch": [list(r) for r in pa._B_BRANCH],
                "mix_a": [list(r) for r in pa._MIX_A],
                "mix_b": [list(r) for r in pa._MIX_B],
            },
            "grid": {"b_agreement": list(B_GRID), "sigma_a": list(sigmas)},
            "defaults": {
                "b_agreement": HELDOUT[2],
                "sigma_a": pa.SIGMA_A,
                "site": "s2",
            },
            "slices": slices,
            "expected": {"configs": configs, "printed": printed},
        },
    }
