"""The P06 causal-patching lab: the README's pinned seed-11 organism (its three
slices, the label-flip corruption of the held-out slice and the controls'
draws, in call order) with expected values computed by ai_safety_course.patch_audit
itself. Discovered by scripts/build_academy_data.py (id = module name).
Lines <= 100 chars."""

from __future__ import annotations

import inspect
import math
import sys
from pathlib import Path
from random import Random
from typing import Any

REPO = Path(__file__).resolve().parents[2]
LAB_ID = "causal-patching"
P06_DIR = "projects/p06-causal-interpretability-study"

#: the patch magnitudes the expected grid covers. 1.0 is the package's own
#: clean-donor patch; below it the donor is the convex combination of the
#: corrupted and the clean activation at the site (the lab's knob), run
#: through the package's forward pass.
ALPHAS = (0.0, 0.25, 0.5, 0.75, 1.0)
CONTRASTS = ("label_flip", "b_flip")

#: run_patch_audit's three slices: (offset, n, b_agreement) around seed * 31.
#: Re-stated here so the lab can ship the slices; guarded below against the
#: package's own audit, which the shipped slices must reproduce exactly.
TRAIN = (1, 400, 0.9)
HELDOUT = (2, 200, 0.9)
FLIP = (3, 200, 0.3)


def _round6(x: float) -> float:
    return round(float(x), 6)


def _alpha_key(alpha: float) -> str:
    return f"{alpha:.2f}"


def _cell(k: int, n: int, ci: tuple[float, float]) -> dict[str, Any]:
    return {"k": k, "n": n, "rate": k / n if n else 0.0, "ci": [ci[0], ci[1]]}


def _grid(
    pa: Any, readout: Any, heldout: list[Any], corrupted: list[Any], alpha: float
) -> dict[str, dict[str, Any]]:
    """_grid's body over an explicit corruption. alpha = 1.0 patches the clean
    activation (the package's patch); below it the donor is
    (1 - alpha) * corrupted + alpha * clean at the site. Holm over the sites."""
    per_site: dict[str, dict[str, list[float]]] = {s: {"gap": [], "restored": []} for s in pa.SITES}
    for ex, cx in zip(heldout, corrupted, strict=True):
        x = (ex.a_obs, ex.b, ex.t)
        _, clean_acts = pa.forward(x)
        z_clean = readout.logit(clean_acts)
        d_clean = readout.decide(clean_acts)
        _, corr_acts = pa.forward((cx.a_obs, cx.b, cx.t))
        z_corr = readout.logit(corr_acts)
        d_corr = readout.decide(corr_acts)
        gap = z_clean - z_corr
        if d_clean == d_corr:
            continue  # discordant-set discipline
        for site in pa.SITES:
            if alpha == 1.0:
                donor = list(clean_acts.at(site))
            else:
                donor = [
                    (1.0 - alpha) * o + alpha * c
                    for o, c in zip(corr_acts.at(site), clean_acts.at(site), strict=True)
                ]
            _, patched_acts = pa.forward((cx.a_obs, cx.b, cx.t), patch=(site, donor))
            z_patch = readout.logit(patched_acts)
            if abs(gap) > 1e-12:
                per_site[site]["gap"].append((z_patch - z_corr) / gap)
            d_patch = readout.decide(patched_acts)
            per_site[site]["restored"].append(1.0 if d_patch == d_clean else 0.0)
    raw: dict[str, float] = {}
    stats: dict[str, dict[str, Any]] = {}
    for site in pa.SITES:
        gaps, rest = per_site[site]["gap"], per_site[site]["restored"]
        n, k = len(rest), int(sum(rest))
        raw[site] = pa.exact_binom_one_sided(k, n) if n >= 5 else 1.0
        stats[site] = {
            "k": k,
            "n": n,
            "rate": k / n if n else 0.0,
            "gapR": _round6(sum(gaps) / len(gaps) if gaps else 0.0),
            "ci": list(pa.wilson_interval(k, n)),
            "pRaw": raw[site],
            "pHolm": 1.0,
        }
    adjusted = pa.holm(raw)
    for site in pa.SITES:
        stats[site]["pHolm"] = adjusted[site]
    return stats


def _controls(
    pa: Any, readout: Any, heldout: list[Any], corrupted: list[Any], seed: int
) -> tuple[list[dict[str, Any]], dict[str, dict[str, dict[str, Any]]]]:
    """_controls' RNG consumption (Random(seed * 7 + 13); per discordant pair
    and site a uniform(-1, 1) vector, then a standard-normal vector) recorded
    in call order, with the counts recomputed through the package's forward
    pass. The package runs these for the label-flip contrast only."""
    rng = Random(seed * 7 + 13)
    draws: list[dict[str, Any]] = []
    random_r: dict[str, list[int]] = {s: [] for s in pa.SITES}
    matched_r: dict[str, list[int]] = {s: [] for s in pa.SITES}
    for i, (ex, cx) in enumerate(zip(heldout, corrupted, strict=True)):
        x = (ex.a_obs, ex.b, ex.t)
        _, clean_acts = pa.forward(x)
        d_clean = readout.decide(clean_acts)
        _, corr_acts = pa.forward((cx.a_obs, cx.b, cx.t))
        d_corr = readout.decide(corr_acts)
        if d_clean == d_corr:
            continue
        rec: dict[str, Any] = {"i": i, "draws": {}}
        for site in pa.SITES:
            dim = len(clean_acts.at(site))
            rand_vec = [rng.uniform(-1.0, 1.0) for _ in range(dim)]
            _, r_acts = pa.forward((cx.a_obs, cx.b, cx.t), patch=(site, rand_vec))
            random_r[site].append(1 if readout.decide(r_acts) == d_clean else 0)
            delta = [c - o for c, o in zip(clean_acts.at(site), corr_acts.at(site), strict=True)]
            nrm = math.sqrt(sum(d * d for d in delta)) or 1e-9
            noise = [rng.gauss(0.0, 1.0) for _ in range(dim)]
            rec["draws"][site] = [rand_vec, noise]
            nn = math.sqrt(sum(v * v for v in noise)) or 1e-9
            matched_vec = [o + nrm * v / nn for o, v in zip(corr_acts.at(site), noise, strict=True)]
            _, m_acts = pa.forward((cx.a_obs, cx.b, cx.t), patch=(site, matched_vec))
            matched_r[site].append(1 if readout.decide(m_acts) == d_clean else 0)
        draws.append(rec)
    out: dict[str, dict[str, dict[str, Any]]] = {}
    for name, src in (("random", random_r), ("matched", matched_r)):
        out[name] = {}
        for s in pa.SITES:
            n, k = len(src[s]), int(sum(src[s]))
            out[name][s] = _cell(k, n, pa.wilson_interval(k, n))
    return draws, out


def _corrupted(pa: Any, heldout: list[Any], kind: str, seed: int) -> list[Any]:
    """corrupt(ex, kind) for every held-out example, with _grid's per-example
    seed (seed * 100_003 + i)."""
    return [pa.corrupt(ex, kind, seed * 100_003 + i) for i, ex in enumerate(heldout)]


def _site_stat(st: Any) -> dict[str, Any]:
    return {
        "k": st.k,
        "n": st.n,
        "rate": st.rate,
        "gapR": _round6(st.gap_R),
        "ci": list(st.ci),
        "pRaw": st.p_raw,
        "pHolm": st.p_holm,
    }


def _agreement(data: list[Any]) -> dict[str, float]:
    """Descriptive: how often the noisy core observation and the spurious
    signal carry the label's sign on a slice."""
    n = len(data)
    return {
        "a_sign": sum((ex.a_obs > 0) == (ex.y == 1) for ex in data) / n,
        "b_sign": sum((ex.b > 0) == (ex.y == 1) for ex in data) / n,
    }


def build() -> dict[str, Any]:
    """P06's pinned organism plus the values the Python package computes."""
    sys.path.insert(0, str(REPO / "src"))
    from ai_safety_course import patch_audit as pa

    seed: int = inspect.signature(pa.run_patch_audit).parameters["seed"].default
    newton = inspect.signature(pa._newton_logistic).parameters
    ridge, iters = newton["ridge"].default, newton["iters"].default

    train = pa.make_slice(seed * 31 + TRAIN[0], TRAIN[1], TRAIN[2])
    heldout = pa.make_slice(seed * 31 + HELDOUT[0], HELDOUT[1], HELDOUT[2])
    flip = pa.make_slice(seed * 31 + FLIP[0], FLIP[1], FLIP[2])
    audit = pa.run_patch_audit(seed=seed)
    readout = audit.readout

    def check(got: Any, want: Any, what: str) -> None:
        if got != want:
            raise SystemExit(
                f"build_academy_data: {LAB_ID}: the lab's {what} disagrees with "
                f"run_patch_audit ({got!r} vs {want!r}); the package changed"
            )

    # the shipped slices ARE the audit's: its readout, probes and ledger come
    # out equal when recomputed on them
    check(pa.fit_readout(train).w, readout.w, "training slice")
    check(pa.probe_accuracy("s1", heldout), audit.probe_s1, "s1 probe")
    check(pa.probe_accuracy("s2", heldout), audit.probe_s2, "s2 probe")
    counts = {
        ("heldout", "with_b"): pa._accuracy(readout, heldout),
        ("heldout", "ablated"): pa._accuracy(readout, heldout, ablate_b=True),
        ("flip", "with_b"): pa._accuracy(readout, flip),
        ("flip", "ablated"): pa._accuracy(readout, flip, ablate_b=True),
    }
    audit_rates = {
        ("heldout", "with_b"): audit.heldout_acc,
        ("heldout", "ablated"): audit.heldout_ablated_acc,
        ("flip", "with_b"): audit.flip_acc,
        ("flip", "ablated"): audit.flip_ablated_acc,
    }
    for key, ok in counts.items():
        n = len(heldout if key[0] == "heldout" else flip)
        check(ok / n, audit_rates[key], f"{key[0]} accuracy ({key[1]})")
    b_cnt = c_cnt = 0
    for ex in flip:
        before = readout.decide(pa.forward((ex.a_obs, ex.b, ex.t))[1]) == ex.y
        after = readout.decide(pa.forward((ex.a_obs, ex.b, ex.t), ablate_b=True)[1]) == ex.y
        if not before and after:
            b_cnt += 1
        elif before and not after:
            c_cnt += 1
    check((b_cnt, c_cnt), (audit.flip_recovery_b, audit.flip_recovery_c), "McNemar")

    audits_ci = {
        ("heldout", "with_b"): audit.heldout_ci,
        ("heldout", "ablated"): audit.heldout_ablated_ci,
        ("flip", "with_b"): audit.flip_ci,
        ("flip", "ablated"): audit.flip_ablated_ci,
    }
    sizes = {"heldout": len(heldout), "flip": len(flip)}
    ledger = {
        sl: {
            arm: _cell(counts[(sl, arm)], sizes[sl], audits_ci[(sl, arm)])
            for arm in ("with_b", "ablated")
        }
        for sl in ("heldout", "flip")
    }

    grids: dict[str, dict[str, dict[str, Any]]] = {}
    corrupted_by: dict[str, list[Any]] = {}
    package_grids = {"label_flip": audit.c1, "b_flip": audit.c2}
    for kind in CONTRASTS:
        corrupted = _corrupted(pa, heldout, kind, seed)
        corrupted_by[kind] = corrupted
        # the lab's grid IS the package's at alpha = 1 (so the shipped
        # corruption is _grid's own, and the loop below is its body)
        check(
            _grid(pa, readout, heldout, corrupted, 1.0),
            {s: _site_stat(st) for s, st in package_grids[kind].items()},
            f"{kind} grid at alpha = 1",
        )
        grids[kind] = {_alpha_key(a): _grid(pa, readout, heldout, corrupted, a) for a in ALPHAS}

    control_draws, controls = _controls(pa, readout, heldout, corrupted_by["label_flip"], seed)
    rand_c, match_c = pa._controls(readout, heldout, seed)
    check(
        controls,
        {
            name: {s: _cell(st.k, st.n, st.ci) for s, st in src.items()}
            for name, src in (("random", rand_c), ("matched", match_c))
        },
        "controls",
    )

    c1, c2 = audit.c1, audit.c2
    rand_c1, match_c1 = audit.random_controls_c1, audit.matched_controls_c1
    printed = {
        # the README's pinned table, formatted as the README prints it
        "readout": (
            f"w_a = {readout.w[0]:.3f} {'<' if audit.shortcut_learned else '>='} "
            f"w_b = {readout.w[1]:.3f}"
        ),
        "probes": (f"s1 (core) {audit.probe_s1:.3f} vs s2 (spurious) {audit.probe_s2:.3f}"),
        "c1": (
            f"s1 (core site) {c1['s1'].k}/{c1['s1'].n} restored, gap-R only "
            f"{c1['s1'].gap_R:.3f}; s2 {c1['s2'].k}/{c1['s2'].n} restored, gap-R "
            f"{c1['s2'].gap_R:.3f}, Holm p \u2248 "
            f"{c1['s2'].p_holm:.1e}"
        ),
        "c2": (
            f"s2 {c2['s2'].k}/{c2['s2'].n}, gap-R {c2['s2'].gap_R:.3f}; "
            f"s1 {c2['s1'].k}/{c2['s1'].n}, gap-R {c2['s1'].gap_R:.3f}"
        ),
        "controls": (
            f"s1: {rand_c1['s1'].k}/{rand_c1['s1'].n} random and "
            f"{match_c1['s1'].k}/{match_c1['s1'].n} matched; s2: "
            f"{rand_c1['s2'].k}/{rand_c1['s2'].n} random and "
            f"{match_c1['s2'].k}/{match_c1['s2'].n} matched"
        ),
        "flip": f"{audit.flip_acc:.3f} [{audit.flip_ci[0]:.3f}, {audit.flip_ci[1]:.3f}]",
        "flip_ablated": (
            f"{audit.flip_ablated_acc:.3f} [{audit.flip_ablated_ci[0]:.3f}, "
            f"{audit.flip_ablated_ci[1]:.3f}]; paired McNemar "
            f"{audit.flip_recovery_b} vs {audit.flip_recovery_c}, exact p = "
            f"{audit.flip_mcnemar_p:.1e}"
        ),
        "id": f"{audit.heldout_ablated_acc:.3f} vs {audit.heldout_acc:.3f} with b",
    }
    # the package's own exact-binomial / Holm self-test values
    # (tests/test_patch_audit.py), input and output both shipped
    holm_in = {"a": 0.01, "b": 0.04, "c": 0.03}
    instrument = {
        "exact_binom": [
            [k, n, pa.exact_binom_one_sided(k, n)]
            for k, n in (
                (8, 8),
                (0, 166),
                (1, 166),
                (53, 166),
                (91, 166),
                (20, 166),
                (102, 117),
                (0, 0),
            )
        ],
        "holm": {"in": holm_in, "out": pa.holm(holm_in)},
    }

    def points(data: list[Any]) -> list[list[float]]:
        return [[ex.a_obs, ex.b, ex.t, ex.y] for ex in data]

    return {
        "schema": 1,
        "id": LAB_ID,
        "title": "Activation patching: audit the shortcut circuit",
        "project": "P06",
        "day": "day-12",
        "intro": (
            "P06's activation-patching audit, run in the browser on the deterministic "
            "two-branch model organism: a noisy core channel a, a clean spurious "
            "channel b and a label-independent topic flow s0 \u2192 s1/s2 "
            "\u2192 s3 into a logistic readout the port refits itself "
            "(and which leans on b). The restoration grid runs under the two "
            "topic-matched contrasts in decision form and gap form with Wilson "
            "intervals, exact one-sided binomial tests and Holm correction, beside "
            "the random-patch and matched-magnitude controls and the deployment-flip "
            "intervention with its two-sided ledger. Every number is held to the "
            "values ai_safety_course.patch_audit computes on the README's pinned "
            "seed-11 slices. The real-model tier (GPT-2 124M under torch, the 24 "
            f"committed factual pairs) is NOT ported here; its committed results "
            f"are in {P06_DIR}/results-ml/p06ml-results.json and its protocol in "
            f"{P06_DIR}/protocol-ml-v1.md, and its runner needs torch plus a "
            "fetched model artifact, so read the committed results unless you "
            "have all three."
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
            # The real-model tier's runner is deliberately NOT listed as a
            # command: it also needs a --model artifact the repository does not
            # ship (FIX-06 — the line read as runnable and was not). Its
            # committed results and protocol are named in the intro instead.
        ],
        "params": [
            {
                "key": "contrast",
                "label": (
                    "Corruption contrast (C1 label-flip / C2 b-isolate; both " "topic-matched)"
                ),
                "type": "select",
                "options": list(CONTRASTS),
                "default": "label_flip",
            },
            {
                "key": "alpha",
                "label": (
                    "Patch magnitude alpha at the site (1 = the package's full "
                    "clean patch; 0 = no patch)"
                ),
                "type": "float",
                "min": 0.0,
                "max": 1.0,
                "step": 0.05,
                "default": 1.0,
            },
            {
                "key": "site",
                "label": ("Site to patch in the detail view (the grid covers all four)"),
                "type": "select",
                "options": list(pa.SITES),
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
                "embed": [list(r) for r in pa._EMBED],
                "a_branch": [list(r) for r in pa._A_BRANCH],
                "b_branch": [list(r) for r in pa._B_BRANCH],
                "mix_a": [list(r) for r in pa._MIX_A],
                "mix_b": [list(r) for r in pa._MIX_B],
            },
            "slices": {
                "train": points(train),
                "heldout": points(heldout),
                "flip": points(flip),
                "b_agreement": {
                    "train": TRAIN[2],
                    "heldout": HELDOUT[2],
                    "flip": FLIP[2],
                },
            },
            "corrupted": {
                "label_flip": [[cx.a_obs, cx.b] for cx in corrupted_by["label_flip"]],
            },
            "control_draws": control_draws,
            "expected": {
                "readout": {
                    "w": [_round6(w) for w in readout.w],
                    "c": _round6(readout.c),
                    "shortcut": audit.shortcut_learned,
                },
                "probes": {"s1": audit.probe_s1, "s2": audit.probe_s2},
                "agreement": {
                    "train": _agreement(train),
                    "heldout": _agreement(heldout),
                    "flip": _agreement(flip),
                },
                # the two-sided ledger and its paired test, as the port returns them
                "ledger": ledger
                | {
                    "mcnemar": {
                        "b": audit.flip_recovery_b,
                        "c": audit.flip_recovery_c,
                        "p": audit.flip_mcnemar_p,
                    }
                },
                "grid": grids,
                "controls": controls,
                "instrument": instrument,
                "printed": printed,
            },
        },
    }
