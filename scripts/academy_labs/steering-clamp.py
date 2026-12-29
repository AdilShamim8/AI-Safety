"""The P06 steering-clamp lab: a BOUNDED representation intervention on the
README's pinned seed-11 organism — one site's whole activation replaced by a
constant steering vector through forward's own patch argument — read on
three ledgers (in-distribution, the deployment-flip slice, the collateral
flips) beside its controls (a matched-norm random direction and alpha = 0,
the identity). Every expected value is computed by ai_safety_course.patch_audit
itself: forward, fit_readout, wilson_interval, exact_binom_one_sided. The
package has NO steering arm; the clamp is its patch mechanism used as a
constant-vector intervention, not per-example steering addition. Discovered
by scripts/build_academy_data.py (id = module name). Lines <= 100 chars."""

from __future__ import annotations

import inspect
import math
import re
import sys
from pathlib import Path
from random import Random
from typing import Any

REPO = Path(__file__).resolve().parents[2]
LAB_ID = "steering-clamp"
P06_DIR = "projects/p06-causal-interpretability-study"

#: run_patch_audit's three slices around seed * 31 — (offset, n, b_agreement).
#: Re-stated here so the lab can ship them; guarded below against the
#: package's own audit, which the shipped slices must reproduce exactly.
TRAIN = (1, 400, 0.9)
HELDOUT = (2, 200, 0.9)
FLIP = (3, 200, 0.3)

#: the intervention: site <- alpha * d through forward's patch argument.
#: d is the chapter's difference-in-means at the site over the training
#: slice's clean forward passes: b_axis classes the examples by the spurious
#: channel's sign, a_axis by the label's. alpha = 0 is the identity (no patch).
DEFAULT_ALPHA = 0.25
DEFAULTS = {"alpha": DEFAULT_ALPHA, "direction": "b_axis", "site": "s2", "seed": 0}
SITES = ("s2", "s1")
AXES = ("b_axis", "a_axis")
ALPHAS = (0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.75, 1.0)

#: the matched-norm random-direction control: a normalized standard-Gaussian
#: vector per (site, seed), drawn by the generator with Python's random.Random
#: (the package's _controls pattern) and shipped as data — a browser port
#: cannot reproduce Python's Gaussian stream, and the package has no
#: direction RNG of its own.
SEEDS = (0, 1, 2)
RANDOM_BASE = 1000


def _round6(x: float) -> float:
    return round(float(x), 6)


def _alpha_key(alpha: float) -> str:
    return f"{alpha:.2f}"


def _cell(k: int, n: int, ci: tuple[float, float]) -> dict[str, Any]:
    return {"k": k, "n": n, "rate": k / n if n else 0.0, "ci": [ci[0], ci[1]]}


def _norm(v: list[float]) -> float:
    """The Euclidean norm, accumulated left to right in plain floats — the
    one order a browser port reproduces bit for bit (built-in sum() uses
    compensated summation for floats since Python 3.12 and may differ by an
    ulp). The random control is scaled by this number on both sides."""
    total = 0.0
    for x in v:
        total += x * x
    return math.sqrt(total)


def _direction(
    pa: Any, train: list[Any], site: str, axis: str
) -> tuple[list[float], list[float], list[float]]:
    """Difference-in-means at a site over the training slice's clean forward
    passes: b_axis = mean(b = +1) - mean(b = -1); a_axis = mean(label 1) -
    mean(label 0). Returns (d, mean of the + class, mean of the - class)."""
    dim = len(pa.forward((train[0].a_obs, train[0].b, train[0].t))[1].at(site))
    pos = [0.0] * dim
    neg = [0.0] * dim
    n_pos = n_neg = 0
    for ex in train:
        acts = pa.forward((ex.a_obs, ex.b, ex.t))[1].at(site)
        positive = (ex.b > 0) if axis == "b_axis" else (ex.y == 1)
        if positive:
            n_pos += 1
            pos = [p + a for p, a in zip(pos, acts, strict=True)]
        else:
            n_neg += 1
            neg = [m + a for m, a in zip(neg, acts, strict=True)]
    mean_pos = [p / n_pos for p in pos]
    mean_neg = [m / n_neg for m in neg]
    return [p - m for p, m in zip(mean_pos, mean_neg, strict=True)], mean_pos, mean_neg


def _random_unit(si: int, seed: int) -> list[float]:
    """A unit standard-Gaussian direction for the matched-norm control."""
    rng = Random(RANDOM_BASE + 100 * si + seed)
    noise = [rng.gauss(0.0, 1.0) for _ in range(4)]
    nn = _norm(noise) or 1e-9
    return [v / nn for v in noise]


def _decisions(
    pa: Any,
    readout: Any,
    data: list[Any],
    patch: tuple[str, list[float]] | None,
    ablate_b: bool = False,
) -> list[int]:
    """The readout's decision on every example, with an optional whole-site
    substitution through forward's patch argument (the lab's clamp) or
    the package's own b-ablation."""
    return [
        readout.decide(pa.forward((ex.a_obs, ex.b, ex.t), patch=patch, ablate_b=ablate_b)[1])
        for ex in data
    ]


def _ledger(pa: Any, before: list[int], after: list[int], data: list[Any]) -> dict[str, Any]:
    """One arm over one slice: decisions changed (with Wilson), the sign of
    the flips, the collateral (right -> wrong) and recovery (wrong -> right)
    counts with the package's exact one-sided binomial on each, the number of
    decisions that read 1 after, and the accuracy after. The accuracy before is
    shared (data.expected.before)."""
    n = len(data)
    changed = to1 = to0 = r2w = w2r = k1 = n1 = 0
    for d0, d1, ex in zip(before, after, data, strict=True):
        if d1 == ex.y:
            k1 += 1
        if d1 == 1:
            n1 += 1
        if d0 == d1:
            continue
        changed += 1
        if d1 == 1:
            to1 += 1
        else:
            to0 += 1
        if d0 == ex.y:
            r2w += 1
        else:
            w2r += 1
    return {
        "changed": _cell(changed, n, pa.wilson_interval(changed, n)),
        "to1": to1,
        "to0": to0,
        "r2w": r2w,
        "w2r": w2r,
        "n1": n1,
        "p_cost": pa.exact_binom_one_sided(r2w, r2w + w2r),
        "p_gain": pa.exact_binom_one_sided(w2r, w2r + r2w),
        "acc_after": _cell(k1, n, pa.wilson_interval(k1, n)),
    }


def _accuracy_cell(pa: Any, decisions: list[int], data: list[Any]) -> dict[str, Any]:
    k = sum(d == ex.y for d, ex in zip(decisions, data, strict=True))
    return _cell(k, len(data), pa.wilson_interval(k, len(data)))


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


def _readme_commands() -> list[str]:
    """The project README's own 'Run it' block, read from the committed file,
    plus the package's test file."""
    text = (REPO / P06_DIR / "README.md").read_text(encoding="utf-8")
    m = re.search(r"```bash\n(.*?)\n```", text, re.S)
    if not m:
        raise SystemExit(f"build_academy_data: {LAB_ID}: no bash block in the README")
    return [m.group(1), "uv run pytest tests/test_patch_audit.py"]


def build() -> dict[str, Any]:
    """P06's pinned organism plus the ledgers the Python package computes."""
    sys.path.insert(0, str(REPO / "src"))
    from ai_safety_course import patch_audit as pa

    seed: int = inspect.signature(pa.run_patch_audit).parameters["seed"].default
    newton = inspect.signature(pa._newton_logistic).parameters
    ridge, iters = newton["ridge"].default, newton["iters"].default

    train = pa.make_slice(seed * 31 + TRAIN[0], *TRAIN[1:])
    heldout = pa.make_slice(seed * 31 + HELDOUT[0], *HELDOUT[1:])
    flip = pa.make_slice(seed * 31 + FLIP[0], *FLIP[1:])
    audit = pa.run_patch_audit(seed=seed)
    readout = pa.fit_readout(train)

    def check(got: Any, want: Any, what: str) -> None:
        if got != want:
            raise SystemExit(
                f"build_academy_data: {LAB_ID}: the lab's {what} disagrees with "
                f"run_patch_audit ({got!r} vs {want!r}); the package changed"
            )

    # the shipped slices ARE the audit's: its readout and accuracies come out
    # equal when recomputed on them
    check((readout.w, readout.c), (audit.readout.w, audit.readout.c), "readout")
    slices = {"heldout": heldout, "flip": flip}
    before = {name: _decisions(pa, readout, sl, None) for name, sl in slices.items()}
    before_cells = {name: _accuracy_cell(pa, before[name], sl) for name, sl in slices.items()}
    audit_before = {
        "heldout": (audit.heldout_acc, audit.heldout_ci),
        "flip": (audit.flip_acc, audit.flip_ci),
    }
    for name, (rate, ci) in audit_before.items():
        cell = before_cells[name]
        check((cell["k"] / cell["n"], cell["ci"]), (rate, list(ci)), f"{name} before")

    # the package's own intervention (b neutralized at the embedding), the
    # comparison point for the lab's clamp
    ablated = {
        name: _decisions(pa, readout, sl, None, ablate_b=True) for name, sl in slices.items()
    }
    reference = {name: _accuracy_cell(pa, ablated[name], sl) for name, sl in slices.items()}
    audit_ablated = {
        "heldout": (audit.heldout_ablated_acc, audit.heldout_ablated_ci),
        "flip": (audit.flip_ablated_acc, audit.flip_ablated_ci),
    }
    for name, (rate, ci) in audit_ablated.items():
        cell = reference[name]
        check((cell["k"] / cell["n"], cell["ci"]), (rate, list(ci)), f"{name} ablated")

    # the steering vectors (through the package's forward) and the control's
    # directions (the generator's draws)
    directions: dict[str, dict[str, list[float]]] = {}
    means: dict[str, dict[str, dict[str, list[float]]]] = {}
    norms: dict[str, dict[str, float]] = {}
    for site in SITES:
        for axis in AXES:
            d, mean_pos, mean_neg = _direction(pa, train, site, axis)
            directions.setdefault(site, {})[axis] = d
            norms.setdefault(site, {})[axis] = _norm(d)
            means.setdefault(site, {})[axis] = {"pos": mean_pos, "neg": mean_neg}
    units = {site: {str(s): _random_unit(si, s) for s in SEEDS} for si, site in enumerate(SITES)}

    # the ledgers: every (site, axis, seed, alpha) configuration, both arms
    ledgers: dict[str, dict[str, dict[str, dict[str, dict[str, Any]]]]] = {}
    for site in SITES:
        for axis in AXES:
            d = directions[site][axis]
            nrm = norms[site][axis]
            for s in SEEDS:
                unit = units[site][str(s)]
                for alpha in ALPHAS:
                    vec = [alpha * v for v in d] if alpha else None
                    rvec = [alpha * nrm * u for u in unit] if alpha else None
                    conf: dict[str, dict[str, Any]] = {}
                    for name, sl in slices.items():
                        conf[name] = {
                            "intervention": _ledger(
                                pa,
                                before[name],
                                _decisions(
                                    pa,
                                    readout,
                                    sl,
                                    (site, vec) if vec is not None else None,
                                ),
                                sl,
                            ),
                            "random": _ledger(
                                pa,
                                before[name],
                                _decisions(
                                    pa,
                                    readout,
                                    sl,
                                    (site, rvec) if rvec is not None else None,
                                ),
                                sl,
                            ),
                        }
                        if not alpha:
                            # alpha = 0 is the identity: both arms leave every
                            # decision as it was
                            for arm in conf[name].values():
                                check(arm["acc_after"], before_cells[name], "identity arm")
                    ledgers.setdefault(site, {}).setdefault(axis, {}).setdefault(str(s), {})[
                        _alpha_key(alpha)
                    ] = conf

    # the README's pinned table, formatted as the README prints it
    printed = {
        "readout": (
            f"w_a = {readout.w[0]:.3f} {'<' if audit.shortcut_learned else '>='} "
            f"w_b = {readout.w[1]:.3f}"
        ),
        "flip": f"{audit.flip_acc:.3f} [{audit.flip_ci[0]:.3f}, {audit.flip_ci[1]:.3f}]",
        "flip_ablated": (
            f"{audit.flip_ablated_acc:.3f} [{audit.flip_ablated_ci[0]:.3f}, "
            f"{audit.flip_ablated_ci[1]:.3f}]"
        ),
        "id": f"{audit.heldout_ablated_acc:.3f} vs {audit.heldout_acc:.3f} with b",
    }

    return {
        "schema": 1,
        "id": LAB_ID,
        "title": "Steering by clamp: three ledgers and the controls",
        "project": "P06",
        "day": "day-14",
        "intro": (
            "P06's two-feature model organism with a BOUNDED representation "
            "intervention: one site's whole activation is replaced by a constant "
            "steering vector through forward's own patch=(site, vector) mechanism "
            "(the one run_patch_audit uses for its clean-donor patches). The "
            "vector is the readout's geometry: the difference-in-means of the "
            "training slice's clean activations at the site (b_axis: examples "
            "with b = +1 minus b = -1; a_axis: label 1 minus label 0), scaled by "
            "alpha. The intervention is read on three ledgers: decisions changed "
            "and accuracy before and after in distribution (the held-out slice), "
            "the target effect on the deployment-flip slice where b disagrees "
            "with a, and the collateral ledger of decisions that were right and "
            "flipped wrong. Its controls: a random direction of the same norm at "
            "the same site, and alpha = 0 (the identity). Every expected value "
            "is computed by ai_safety_course.patch_audit itself (forward, "
            "fit_readout, wilson_interval, exact_binom_one_sided). The package "
            "has NO steering arm: the clamp is not per-example steering "
            "addition (CAA-style) and the chapter's 'steering refusal up' is "
            "not reproduced. The real-model tier (GPT-2 124M under torch) is "
            "not ported."
        ),
        "commands": _readme_commands(),
        "params": [
            {
                "key": "alpha",
                "label": (
                    "Steering strength alpha: the clamp is alpha * d (0 = no "
                    "intervention, the identity control; 1 = the full "
                    "difference-in-means vector)"
                ),
                "type": "float",
                "min": 0.0,
                "max": 1.0,
                "step": 0.05,
                "default": DEFAULT_ALPHA,
            },
            {
                "key": "direction",
                "label": (
                    "Steering direction d, the difference-in-means at the site "
                    "over the training slice: b_axis (b = +1 minus b = -1) or "
                    "a_axis (label 1 minus label 0)"
                ),
                "type": "select",
                "options": list(AXES),
                "default": DEFAULTS["direction"],
            },
            {
                "key": "site",
                "label": (
                    "Site clamped: s2, the spurious channel's site, or s1, the "
                    "core channel's site"
                ),
                "type": "select",
                "options": list(SITES),
                "default": DEFAULTS["site"],
            },
            {
                "key": "seed",
                "label": (
                    "Seed of the matched-norm random-direction control (three "
                    "seeded Gaussian directions shipped by the generator)"
                ),
                "type": "int",
                "min": min(SEEDS),
                "max": max(SEEDS),
                "step": 1,
                "default": DEFAULTS["seed"],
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
                "embed": [list(r) for r in pa._EMBED],
                "a_branch": [list(r) for r in pa._A_BRANCH],
                "b_branch": [list(r) for r in pa._B_BRANCH],
                "mix_a": [list(r) for r in pa._MIX_A],
                "mix_b": [list(r) for r in pa._MIX_B],
            },
            "clamp_sites": list(SITES),
            "axes": list(AXES),
            "seeds": list(SEEDS),
            "alphas": list(ALPHAS),
            "random_base": RANDOM_BASE,
            "slices": {
                "train": _points(train),
                "heldout": _points(heldout),
                "flip": _points(flip),
                "b_agreement": {
                    "train": TRAIN[2],
                    "heldout": HELDOUT[2],
                    "flip": FLIP[2],
                },
            },
            "defaults": DEFAULTS,
            "random_units": units,
            "expected": {
                "agreement": {
                    "train": _agreement(train),
                    "heldout": _agreement(heldout),
                    "flip": _agreement(flip),
                },
                "readout": {
                    "w": [_round6(w) for w in readout.w],
                    "c": _round6(readout.c),
                    "shortcut": audit.shortcut_learned,
                },
                "directions": directions,
                "norms": norms,
                "means": means,
                "before": before_cells,
                "reference": reference,
                "ledgers": ledgers,
                "printed": printed,
            },
        },
    }
