"""The P09 shift-audit lab: the README's pinned seed-11 deployment (its committed
fixture, regenerated from the seed), the README's own pinned table, and expected
values computed by ai_safety_course.shift_audit itself. Discovered by
scripts/build_academy_data.py (id = module name). Lines <= 100 chars."""

from __future__ import annotations

import ast
import inspect
import re
import sys
from dataclasses import asdict, replace
from pathlib import Path
from typing import Any

REPO = Path(__file__).resolve().parents[2]
P09_README = REPO / "projects" / "p09-shift-subgroup-reliability" / "README.md"
#: the pinned test file the README names
TEST_FILE = REPO / "tests" / "test_shift_audit.py"

#: the seeds the seed knob is held at (11 = the README's pinned seed): each gets
#: the whole audit, computed by the package's own functions
SEEDS = (11, 0, 1, 2, 3, 5, 7, 13, 21, 42, 77, 100, 256, 999, 1234, 9999)
#: the lab's seed knob: a non-negative int below this (a one-word seeding key)
SEED_MAX = 9999
#: knob settings at the pinned seed, each list one dial away from the README's run
THRESHOLDS = (0.2, 0.3, 0.4, 0.6, 0.7, 0.8)
STRENGTHS = (0.0, 0.5, 1.0, 1.5, 2.5, 3.0, 5.0)
SEVERITIES = (0.0, 0.5, 0.9)
MIXED = ((0.7, 0.0, 0.5), (0.3, 3.0, 0.8), (0.6, 1.0, 1.0), (0.8, 5.0, 0.0))
#: the shift dial's sweep, as the panel draws it
SWEEP = tuple(i / 10 for i in range(11))
GROUPS = ("id_g0", "id_g1", "ood_g0", "ood_g1")
SLICES = ("id", "ood", "id_g0", "id_g1", "ood_g0", "ood_g1")
#: the README's "Pinned results" rows against the package's own values, in the
#: order the row prints them (keys of `flat` in build())
ROW_KEYS: dict[str, tuple[str, ...]] = {
    "ID accuracy": ("id_acc", "id_ci.0", "id_ci.1"),
    "OOD accuracy": ("ood_acc", "ood_ci.0", "ood_ci.1"),
    "ID groups": (
        "id_g0.rate",
        "id_g0.lo",
        "id_g0.hi",
        "id_g1.rate",
        "id_g1.lo",
        "id_g1.hi",
        "id_acc",
    ),
    "OOD worst-group": ("worst_group", "average_group"),
    "ECE": ("ece_id", "ece_ood"),
    "Mitigated (DRO-lite) OOD worst": (
        "mitigated_worst",
        "worst_group",
        "mitigated_average",
    ),
}
_DRAW_RE = re.compile(
    r"(?P<var>\w+) = _draw\((?P<n>\d+), (?P<group>\d+), (?P<rate>[\d.]+), "
    r'(?P<flip>True|False), "(?P<name>[^"]+)", x1_noise=(?P<noise>[\d.]+)\)'
)
_X2_RE = re.compile(r"x2 = raw \+ rng\.gauss\(0\.0, (?P<sd>[\d.]+)\)")
_CORE_RE = re.compile(r"x1 = \(y - (?P<c>[\d.]+)\) \* (?P<a>[\d.]+) \+")
_STRENGTH_RE = re.compile(r"1\.0 \+ (?P<m>[\d.]+) \* \(accs")
_RUN_RE = re.compile(r"## Run it\n\n```bash\n(.*?)```", re.S)
_PRINT_RE = re.compile(r"print\(f'([^']*)'\)")


def _round6(x: float) -> float:
    return round(float(x), 6)


def _r6all(v: Any) -> Any:
    """A result field: a float to 6 places, an interval term-wise."""
    if isinstance(v, tuple):
        return [_round6(x) for x in v]
    return _round6(v)


def _pinned_tests() -> int:
    """The test functions in the pinned test file the README names."""
    tree = ast.parse(TEST_FILE.read_text(encoding="utf-8"))
    return sum(
        1
        for node in tree.body
        if isinstance(node, ast.FunctionDef) and node.name.startswith("test_")
    )


def _readme() -> dict[str, Any]:
    """The README's "Run it" block (and its three prints), its test count and
    its "Pinned results" table, read as text."""
    text = P09_README.read_text(encoding="utf-8")
    run_m = _RUN_RE.search(text)
    n_m = re.search(r"\((\d+) tests?, pinned numbers\)", text)
    if not run_m or not n_m:
        raise SystemExit("build_academy_data: the P09 README's wording moved")
    prints = _PRINT_RE.findall(run_m.group(1))
    if len(prints) != 3:
        raise SystemExit("build_academy_data: the P09 README's prints moved")
    rows = []
    for line in text.splitlines():
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) != 2 or cells[0] not in ROW_KEYS:
            continue
        rows.append(
            {
                "instrument": cells[0],
                "text": cells[1],
                "readme": re.findall(r"\d+\.\d{3}", cells[1]),
            }
        )
    if [r["instrument"] for r in rows] != list(ROW_KEYS):
        raise SystemExit("build_academy_data: the P09 README's table moved")
    return {
        "run_it": run_m.group(1).rstrip("\n"),
        "prints": prints,
        "tests_named": int(n_m.group(1)),
        "rows": rows,
    }


def _defaults(sa: Any) -> dict[str, Any]:
    """The package's own constants (never hand-copied): make_deployment's four
    draws and noises, fit_logistic's, binned_ece's and wilson_interval's
    signature defaults, and mitigate_group_weights' multiplier, read from the
    source."""
    src = inspect.getsource(sa.make_deployment)
    draws = [m.groupdict() for m in _DRAW_RE.finditer(src)]
    x2_m = _X2_RE.search(src)
    core_m = _CORE_RE.search(src)
    strength_m = _STRENGTH_RE.search(inspect.getsource(sa.mitigate_group_weights))
    if len(draws) != 4 or not (x2_m and core_m and strength_m):
        raise SystemExit("build_academy_data: shift_audit's literals moved")
    fit_sig = inspect.signature(sa.fit_logistic).parameters
    return {
        "seed": inspect.signature(sa.make_deployment).parameters["seed"].default,
        "draws": [
            {
                "name": dr["var"],
                "n": int(dr["n"]),
                "group": int(dr["group"]),
                "y_rate": float(dr["rate"]),
                "spurious_flip": dr["flip"] == "True",
                "x1_noise": float(dr["noise"]),
            }
            for dr in draws
        ],
        "x2_noise": float(x2_m.group("sd")),
        "core_offset": float(core_m.group("c")),
        "core_scale": float(core_m.group("a")),
        "epochs": fit_sig["epochs"].default,
        "lr": fit_sig["lr"].default,
        "bins": inspect.signature(sa.binned_ece).parameters["bins"].default,
        "z": inspect.signature(sa.wilson_interval).parameters["z"].default,
        "strength": float(strength_m.group("m")),
    }


def _examples(d: dict[str, Any], key: str, ood: dict[str, list[Any]]) -> list[Any]:
    """The examples of one slice: the ID slices as committed, the OOD slices as
    the shift dial leaves them (severity 1 = the committed flip)."""
    if key == "ood":
        return ood["ood_g0"] + ood["ood_g1"]
    if key.startswith("ood_"):
        return ood[key]
    if key == "id":
        return d["id"].examples
    return d[key].examples


def _shifted(sa: Any, d: dict[str, Any], severity: float) -> dict[str, list[Any]]:
    """The OOD groups under the shift dial: x2 moved from the flipped relation
    (1 - y) + noise back toward the ID relation y + noise, same labels, same
    noise: x2 + (1 - severity) * (2y - 1). severity 1.0 is the committed flip."""
    return {
        g: [replace(e, x2=e.x2 + (1.0 - severity) * (2 * e.y - 1)) for e in d[g].examples]
        for g in ("ood_g0", "ood_g1")
    }


def _correct(sa: Any, model: Any, e: Any, threshold: float) -> bool:
    """accuracy_by_slice's rule, at the threshold the package hard-codes at 0.5."""
    return (sa.predict(model, e) >= threshold) == bool(e.y)


def _slice(sa: Any, model: Any, ex: list[Any], threshold: float) -> dict[str, Any]:
    k = sum(1 for e in ex if _correct(sa, model, e, threshold))
    n = len(ex)
    lo, hi = sa.wilson_interval(k, n)
    return {
        "k": k,
        "n": n,
        "rate": _round6(k / n),
        "lo": _round6(lo),
        "hi": _round6(hi),
        "positives": sum(e.y for e in ex),
    }


def _groups(sa: Any, model: Any, exs: list[Any], threshold: float) -> dict[str, Any]:
    """worst_group_gap, plus which group is the worst (the first on a tie);
    a group is a Dataset or a bare list of examples."""
    accs = [
        sum(1 for e in getattr(ex, "examples", ex) if _correct(sa, model, e, threshold))
        / len(getattr(ex, "examples", ex))
        for ex in exs
    ]
    worst = min(accs)
    average = sum(accs) / len(accs)
    return {
        "worst": _round6(worst),
        "average": _round6(average),
        "gap": _round6(average - worst),
        "worst_group": accs.index(worst),
    }


def _bins(sa: Any, model: Any, data: Any, bins: int) -> dict[str, Any]:
    """binned_ece's loop, kept per bin (an empty bin is a zero row); the total
    is held to binned_ece itself."""
    n = len(data.examples)
    rows: list[dict[str, Any]] = []
    total = 0.0
    for i in range(bins):
        lo, hi = i / bins, (i + 1) / bins
        members = [
            (p, e.y)
            for e in data.examples
            for p in (sa.predict(model, e),)
            if lo <= p < hi or (i == bins - 1 and p == 1.0)
        ]
        conf = sum(p for p, _ in members) / len(members) if members else 0.0
        freq = sum(y for _, y in members) / len(members) if members else 0.0
        weight = len(members) / n
        contrib = weight * abs(conf - freq)
        total += contrib
        rows.append(
            {
                "lo": lo,
                "hi": hi,
                "n": len(members),
                "conf": _round6(conf),
                "freq": _round6(freq),
                "weight": _round6(weight),
                "contribution": _round6(contrib),
            }
        )
    if total != sa.binned_ece(model, data, bins=bins):
        raise SystemExit("build_academy_data: the per-bin ECE left binned_ece")
    return {"ece": _round6(total), "bins": rows}


def _weights(
    sa: Any, d: dict[str, Any], base: Any, strength: float, package: float
) -> dict[str, Any]:
    """mitigate_group_weights' recipe with the multiplier as a dial: the group
    with the lower ID accuracy (the first on a tie, read at the package's 0.5)
    gets weight 1 + strength * (best - worst); the other keeps 1. At the
    package's multiplier the map is held to the package's own function."""
    groups = [d["id_g0"], d["id_g1"]]
    accs = {g.name: sa.accuracy_by_slice(base, g)[0] for g in groups}
    worst_name = min(accs, key=accs.get)
    best_name = max(accs, key=accs.get)
    worst = next(g for g in groups if g.name == worst_name)
    weight = 1.0 + strength * (accs[best_name] - accs[worst_name])
    weighted = {e.group for e in worst.examples}
    wmap = {e.group: (weight if e.group in weighted else 1.0) for e in d["id"].examples}
    if strength == package and wmap != sa.mitigate_group_weights(d["id"], groups):
        raise SystemExit("build_academy_data: the weight recipe left the package's")
    return {
        "group": worst.examples[0].group,
        "weight": _round6(weight),
        "best": _round6(accs[best_name]),
        "worst": _round6(accs[worst_name]),
        "map": wmap,
    }


def _audit(
    sa: Any, d: dict[str, Any], t: float, strength: float, sev: float, package: float
) -> dict[str, Any]:
    """The audit at one (threshold, strength, severity): both models on every
    slice, ECE, the worst-group gaps, the paired ledger and the fitted weights,
    all by the package's own functions. At the package's own rule and shift the
    composed slices and gaps are held to accuracy_by_slice and worst_group_gap."""
    base = sa.fit_logistic(d["id"])
    w = _weights(sa, d, base, strength, package)
    mit = sa.fit_logistic(d["id"], weights=w["map"])
    ood = _shifted(sa, d, sev)
    ood_ds = sa.Dataset(examples=_examples(d, "ood", ood), name="OOD")

    def model_audit(model: Any) -> dict[str, Any]:
        return {
            "slices": {k: _slice(sa, model, _examples(d, k, ood), t) for k in SLICES},
            "ece_id": _round6(sa.binned_ece(model, d["id"])),
            "ece_ood": _round6(sa.binned_ece(model, ood_ds)),
            "id_groups": _groups(sa, model, [d["id_g0"], d["id_g1"]], t),
            "ood_groups": _groups(sa, model, [ood["ood_g0"], ood["ood_g1"]], t),
        }

    def ledger(ex: list[Any]) -> dict[str, int]:
        fixed = broken = 0
        for e in ex:
            ok_b = _correct(sa, base, e, t)
            ok_m = _correct(sa, mit, e, t)
            fixed += (not ok_b) and ok_m
            broken += ok_b and (not ok_m)
        return {"n": len(ex), "fixed": fixed, "broken": broken}

    parts = {"base": model_audit(base), "mitigated": model_audit(mit)}
    if t == 0.5 and sev == 1.0:
        for model, part in ((base, "base"), (mit, "mitigated")):
            for k in SLICES:
                acc, ci, n = sa.accuracy_by_slice(model, d[k])
                s = parts[part]["slices"][k]
                if [_round6(acc), _round6(ci[0]), _round6(ci[1])] != [
                    s["rate"],
                    s["lo"],
                    s["hi"],
                ] or (s["k"], s["n"]) != (round(acc * n), n):
                    raise SystemExit("build_academy_data: the slice left accuracy_by_slice")
            for split, exs in (
                ("id", [d["id_g0"], d["id_g1"]]),
                ("ood", [d["ood_g0"], d["ood_g1"]]),
            ):
                gap = sa.worst_group_gap(model, exs)
                g = parts[part][f"{split}_groups"]
                if [_round6(v) for v in (gap["worst"], gap["average"], gap["gap"])] != [
                    g["worst"],
                    g["average"],
                    g["gap"],
                ]:
                    raise SystemExit("build_academy_data: the gap left worst_group_gap")
    return {
        "threshold": t,
        "severity": sev,
        "weights": {k: w[k] for k in ("group", "weight", "best", "worst")},
        "base": parts["base"],
        "mitigated": parts["mitigated"],
        "paired": {
            "ood_g0": ledger(ood["ood_g0"]),
            "ood_g1": ledger(ood["ood_g1"]),
            "ood": ledger(ood["ood_g0"] + ood["ood_g1"]),
        },
        "models": {
            "base": [_round6(v) for v in base[:3]],
            "mitigated": [_round6(v) for v in mit[:3]],
        },
    }


def _sweep_row(sa: Any, model: Any, d: dict[str, Any], sev: float, t: float) -> dict[str, Any]:
    """One shift-dial point for the panel's sweep: the OOD groups, the
    worst-group gap and ECE, by the package's functions."""
    ood = _shifted(sa, d, sev)
    ex = {k: _examples(d, k, ood) for k in ("ood", "ood_g0", "ood_g1")}
    g = _groups(sa, model, [ood["ood_g0"], ood["ood_g1"]], t)
    row = {
        "ood_g0": _round6(
            sum(1 for e in ex["ood_g0"] if _correct(sa, model, e, t)) / len(ex["ood_g0"])
        ),
        "ood_g1": _round6(
            sum(1 for e in ex["ood_g1"] if _correct(sa, model, e, t)) / len(ex["ood_g1"])
        ),
    }
    row.update({k: g[k] for k in ("worst", "average", "gap", "worst_group")})
    row["ece_ood"] = _round6(sa.binned_ece(model, sa.Dataset(examples=ex["ood"], name="OOD")))
    return row


def build() -> dict[str, Any]:
    """P09's pinned deployment and the values the Python package computes."""
    sys.path.insert(0, str(REPO / "src"))
    from ai_safety_course import shift_audit as sa

    d = _defaults(sa)
    seed, strength, bins = d["seed"], d["strength"], d["bins"]
    readme = _readme()
    n_tests = _pinned_tests()
    if n_tests != readme["tests_named"]:
        raise SystemExit("build_academy_data: the README's test count left the file")

    # the README's pinned deployment IS the package's default make_deployment
    dep = sa.make_deployment(seed=seed)
    for dr in d["draws"]:
        if len(dep[dr["name"]].examples) != dr["n"]:
            raise SystemExit("build_academy_data: make_deployment returned other sizes")
    fixture = {
        g: {
            "x1": [e.x1 for e in dep[g].examples],
            "x2": [e.x2 for e in dep[g].examples],
            "y": [e.y for e in dep[g].examples],
        }
        for g in GROUPS
    }

    # the README's pinned run, by the package's own entry point
    r = sa.run_shift_audit(seed=seed)
    pinned = {k: _r6all(v) for k, v in asdict(r).items()}
    head = _audit(sa, dep, 0.5, strength, 1.0, strength)
    hb, hm = head["base"], head["mitigated"]
    flat = {
        "id_acc": hb["slices"]["id"]["rate"],
        "id_ci": [hb["slices"]["id"]["lo"], hb["slices"]["id"]["hi"]],
        "ood_acc": hb["slices"]["ood"]["rate"],
        "ood_ci": [hb["slices"]["ood"]["lo"], hb["slices"]["ood"]["hi"]],
        "worst_group": hb["ood_groups"]["worst"],
        "average_group": hb["ood_groups"]["average"],
        "group_gap": hb["ood_groups"]["gap"],
        "ece_id": hb["ece_id"],
        "ece_ood": hb["ece_ood"],
        "mitigated_worst": hm["ood_groups"]["worst"],
        "mitigated_average": hm["ood_groups"]["average"],
    }
    for k, v in flat.items():
        if pinned[k] != v:
            raise SystemExit(
                f"build_academy_data: the lab's composition left run_shift_audit on {k}"
            )

    # the README's three prints, formatted as the README formats them
    printed = [fmt.format(r=r) for fmt in readme["prints"]]
    # each README row against the package's own values at the README's precision
    gs = hb["slices"]
    printed3 = {k: f"{v:.3f}" for k, v in flat.items() if isinstance(v, float)}
    for split in ("id", "ood"):
        acc, (lo, hi) = flat[f"{split}_acc"], flat[f"{split}_ci"]
        printed3.update(
            {
                f"{split}_acc": f"{acc:.3f}",
                f"{split}_ci.0": f"{lo:.3f}",
                f"{split}_ci.1": f"{hi:.3f}",
            }
        )
    printed3.update(
        {f"{g}.{c}": f"{gs[g][c]:.3f}" for g in ("id_g0", "id_g1") for c in ("rate", "lo", "hi")}
    )
    rows = [
        {
            "instrument": row["instrument"],
            "text": row["text"],
            "readme": row["readme"],
            "package": [printed3[k] for k in ROW_KEYS[row["instrument"]]],
        }
        for row in readme["rows"]
    ]
    for row in rows:
        row["match"] = row["package"] == row["readme"]

    seeds = [
        {
            "seed": s,
            "audit": _audit(sa, sa.make_deployment(seed=s), 0.5, strength, 1.0, strength),
        }
        for s in SEEDS
    ]
    knobs = [
        {
            "threshold": t,
            "strength": strength,
            "severity": 1.0,
            "audit": _audit(sa, dep, t, strength, 1.0, strength),
        }
        for t in THRESHOLDS
    ]
    knobs += [
        {
            "threshold": 0.5,
            "strength": m,
            "severity": 1.0,
            "audit": _audit(sa, dep, 0.5, m, 1.0, strength),
        }
        for m in STRENGTHS
    ]
    knobs += [
        {
            "threshold": 0.5,
            "strength": strength,
            "severity": s,
            "audit": _audit(sa, dep, 0.5, strength, s, strength),
        }
        for s in SEVERITIES
    ]
    knobs += [
        {
            "threshold": t,
            "strength": m,
            "severity": s,
            "audit": _audit(sa, dep, t, m, s, strength),
        }
        for t, m, s in MIXED
    ]
    # the shift dial's sweep at the README's threshold, both of the README's models
    base = sa.fit_logistic(dep["id"])
    mit = sa.fit_logistic(
        dep["id"],
        weights=sa.mitigate_group_weights(dep["id"], [dep["id_g0"], dep["id_g1"]]),
    )
    sweep = [
        {
            "severity": s,
            "base": _sweep_row(sa, base, dep, s, 0.5),
            "mitigated": _sweep_row(sa, mit, dep, s, 0.5),
        }
        for s in SWEEP
    ]

    commands = [readme["run_it"], f"uv run pytest tests/{TEST_FILE.name}"]
    return {
        "schema": 1,
        "id": "shift-audit",
        "title": "Shift audit: the aggregate hides the worst group",
        "project": "P09",
        "day": "day-21",
        "intro": (
            "P09's distribution-shift and subgroup-reliability audit, run in the "
            "browser: a two-feature logistic classifier fit on a seeded synthetic "
            f"deployment ({d['draws'][0]['n']} + {d['draws'][1]['n']} in-distribution "
            "examples in two groups with different base rates and core-signal noise; "
            f"{d['draws'][2]['n']} + {d['draws'][3]['n']} under the spurious flip), "
            "evaluated ID, OOD and per group with Wilson intervals, with binned ECE "
            "and the DRO-lite half-recipe mitigation. The deployment is regenerated "
            "from the seed on the same Mersenne Twister and Gaussian draws the "
            "Python package uses (random.Random seeded as CPython seeds it), so "
            "every example is the package's, not a shipped look-alike. Change the "
            "decision threshold, the reweighting strength or the shift dial and "
            f"read what the aggregate hides; at the defaults (seed {seed}, threshold "
            f"0.5, strength {strength:g}, the full flip) the port reproduces the "
            "README's pinned audit. The in-browser port is held to the values the "
            "Python package computes."
        ),
        "commands": commands,
        "params": [
            {
                "key": "seed",
                "label": "Seed (the deployment: base-rate draws, core and spurious noise)",
                "type": "int",
                "min": 0,
                "max": SEED_MAX,
                "step": 1,
                "default": seed,
            },
            {
                "key": "threshold",
                "label": ("Decision threshold (the package's accuracy_by_slice hard-codes 0.5)"),
                "type": "float",
                "min": 0.05,
                "max": 0.95,
                "step": 0.05,
                "default": 0.5,
            },
            {
                "key": "strength",
                "label": (
                    "Reweighting strength m (the package: weight = 1 + m x (best - worst) "
                    "ID accuracy; m = 2 is its half-recipe)"
                ),
                "type": "float",
                "min": 0.0,
                "max": 5.0,
                "step": 0.5,
                "default": strength,
            },
            {
                "key": "severity",
                "label": (
                    "Shift dial on the OOD spurious feature (1 = the committed flip, "
                    "0 = the ID relation; the package computes only the flip)"
                ),
                "type": "float",
                "min": 0.0,
                "max": 1.0,
                "step": 0.1,
                "default": 1.0,
            },
        ],
        "data": {
            "deployment": {
                **d,
                "seed_max": SEED_MAX,
                "n_id": d["draws"][0]["n"] + d["draws"][1]["n"],
                "n_ood": d["draws"][2]["n"] + d["draws"][3]["n"],
            },
            "fixture": fixture,
            "expected": {
                "pinned": pinned,
                "printed": printed,
                "readme": {"rows": rows, "id_groups": hb["id_groups"]},
                "seeds": seeds,
                "knobs": knobs,
                "sweep": sweep,
                "bins": {
                    "base": {
                        "id": _bins(sa, base, dep["id"], bins),
                        "ood": _bins(sa, base, dep["ood"], bins),
                    },
                    "mitigated": {
                        "id": _bins(sa, mit, dep["id"], bins),
                        "ood": _bins(sa, mit, dep["ood"], bins),
                    },
                },
                "tests_named": n_tests,
            },
        },
    }
