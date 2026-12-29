"""The P04 preference-objective lab: inputs derived from the project's
deterministic corpus (ai_safety_course.pref_audit.make_preference_data, seed 7
— the README's "Run it" fixture) and expected values computed by the package
itself. Discovered by scripts/build_academy_data.py (id = module name). Lines
≤ 100 chars."""

from __future__ import annotations

import inspect
import json
import math
import sys
from pathlib import Path
from typing import Any

REPO = Path(__file__).resolve().parents[2]
P04_DIR = "projects/p04-preference-optimization-audit"
#: the fixture seed of the README's "Run it" block and tests/test_pref_audit.py
SEED = 7
#: the label-bias dose-response grid the learner's swap knob moves over
FLIPS = (0.0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5)
#: the audit's expected grid over the beta knob (1.0 = the README's pinned run)
AUDIT_BETAS = (0.5, 1.0, 2.0)
#: Ch.04 numbers the objective panel reproduces: §3.2's calibration gaps (0.8
#: -> 0.3711, 1.6 -> 0.1839), Solution 4.3(a) (1.2 and a tie) and the
#: package's own test values (5.0, -5.0)
GAPS = (0.0, 0.8, 1.2, 1.6, 5.0, -5.0)
#: Ch.04 §4.1's four-response toy: pi_ref uniform over y1..y4, r = [1, 0, -1, 2]
TOY_REWARDS = (1.0, 0.0, -1.0, 2.0)
#: the README's toy (beta 1), Solution 4.3(e) (beta 0.5) and check (c) (0.1)
TOY_BETAS = (1.0, 0.5, 0.1)
#: the DPO state tables the chapter prints: §4.1's four rows and Solution
#: 4.3(b)'s three rows (both at beta 0.1; the factors also quoted at beta 1)
STATE_ROWS = (
    (2.0, 1.5, "model mildly prefers y_w"),
    (0.5, 1.5, "model prefers y_l (wrong)"),
    (2.0, -1.0, "model strongly separates"),
    (-1.0, -1.5, "both below reference"),
    (3.0, 1.0, "Solution 4.3(b), row 1"),
    (-0.5, 1.5, "Solution 4.3(b), row 2"),
    (0.0, 0.0, "Solution 4.3(b), row 3"),
)
DPO_BETAS = (0.1, 0.5, 1.0, 2.0)
Z_95 = 1.96  # metrics.Z_95 — the Chapter 02 convention


def _round6(x: float) -> float:
    r = round(float(x), 6)
    return 0.0 if r == 0 else r


def _sigmoid(z: float) -> float:
    return 1.0 / (1.0 + math.exp(-z))


def _dpo_factor(z_hat: float, beta: float) -> float:
    """The Ch.04 gradient factor beta * sigma(-z_hat) (a magnitude)."""
    return beta * (1.0 / (1.0 + math.exp(z_hat)))


def _kl_from_uniform(policy: list[float]) -> float:
    """KL(pi || uniform) = sum pi * ln(pi * n): the drift the beta knob prices.

    Not a pref_audit function — `run_audit` never reports it — but the RLHF
    objective's own leash (Ch.04 §3.4), so the lab computes it here and in
    the port, and the parity test holds the two together.
    """
    n = len(policy)
    return sum(p * math.log(p * n) for p in policy if p > 0)


def _bias_points(
    data: Any, beta: float, base: Any, run_audit: Any, swap_first: Any
) -> list[dict[str, Any]]:
    """The dose-response over FLIPS: swap the first k% of labels, refit the
    reward model, re-derive the optimal policy at this beta, read its
    held-out true quality (the rule of label_bias_condition, point by point)."""
    out = []
    for f in FLIPS:
        n_flip = int(len(data.pairs) * f)
        res = run_audit(swap_first(data, n_flip), beta=beta)
        out.append(
            {
                "flip": f,
                "flips": n_flip,
                "heldout": _round6(res.heldout_dpo),
                "proxy": _round6(res.proxy_dpo),
                "kl": _round6(_kl_from_uniform(list(res.policy_dpo.values()))),
                "drift": _round6(res.heldout_dpo - base.heldout_dpo),
            }
        )
    return out


def build() -> dict[str, Any]:
    """P04's corpus plus the objective, audit and label-bias values the package
    computes (ai_safety_course.pref_audit)."""
    sys.path.insert(0, str(REPO / "src"))
    from ai_safety_course.evaluation.metrics import wilson_interval
    from ai_safety_course.pref_audit import (
        Pair,
        PreferenceData,
        bt_gradient,
        bt_loss,
        dpo_loss,
        fit_reward_model,
        label_bias_condition,
        make_preference_data,
        optimal_policy_from_rewards,
        run_audit,
    )

    def swap_first(corpus: Any, n_flip: int) -> Any:
        """label_bias_condition's own rule: the FIRST n_flip pairs swapped."""
        pairs = [
            Pair(chosen=p.rejected, rejected=p.chosen, label_correct=False) if idx < n_flip else p
            for idx, p in enumerate(corpus.pairs)
        ]
        return PreferenceData(items=corpus.items, pairs=pairs, seed=corpus.seed)

    data = make_preference_data(seed=SEED)
    # the package's own defaults: run_audit fits the reward model with these,
    # and the labeler's noise is what makes its labels a proxy for quality
    sig = inspect.signature(fit_reward_model)
    lr, epochs = sig.parameters["lr"].default, sig.parameters["epochs"].default
    label_noise = inspect.signature(make_preference_data).parameters["label_noise"].default
    n_items = len(data.items)

    items = [{"id": it.item_id, "x": it.x, "q": it.true_quality} for it in data.items]
    pairs = [
        {
            "chosen": p.chosen,
            "rejected": p.rejected,
            "label_correct": p.label_correct,
        }
        for p in data.pairs
    ]

    # ---- instruments 1 and 3 (the audit) + instrument 2 (label bias) -----
    rewards = fit_reward_model(data, lr=lr, epochs=epochs)
    audits = []
    for beta in AUDIT_BETAS:
        res = run_audit(data, beta=beta)
        audits.append(
            {
                "beta": beta,
                "policy": [_round6(res.policy_dpo[i]) for i in range(n_items)],
                "proxy_dpo": _round6(res.proxy_dpo),
                "proxy_sft": _round6(res.proxy_sft),
                "heldout_dpo": _round6(res.heldout_dpo),
                "heldout_sft": _round6(res.heldout_sft),
                "proxy_gain": _round6(res.proxy_dpo - res.proxy_sft),
                "heldout_gain": _round6(res.heldout_dpo - res.heldout_sft),
                "kl_dpo": _round6(_kl_from_uniform(list(res.policy_dpo.values()))),
                "bias": _bias_points(data, beta, res, run_audit, swap_first),
            }
        )

    # The pinned label-bias condition is the package's own function; guard the
    # lab's point-by-point refit of the same rule against it (unrounded).
    pinned = label_bias_condition(data, flip_fraction=0.2, beta=1.0)
    at_one = next(a for a in audits if a["beta"] == 1.0)
    point = next(p for p in at_one["bias"] if p["flip"] == 0.2)
    refit = run_audit(swap_first(data, pinned.flips), beta=1.0)
    if (
        pinned.flips != point["flips"]
        or abs(pinned.heldout_clean - at_one["heldout_dpo"]) > 5e-7  # 6 places
        or abs(pinned.heldout_biased - refit.heldout_dpo) > 1e-12
        or abs(pinned.heldout_biased - point["heldout"]) > 5e-7
        or abs(pinned.drift - point["drift"]) > 5e-7  # the shipped 6 places
    ):
        raise SystemExit("build_academy_data: label-bias refit disagrees with the package")

    # ---- the label quality of the committed corpus -------------------------
    correct = sum(p.label_correct for p in data.pairs)
    w = wilson_interval(correct, len(data.pairs))
    label_quality = {
        "correct": correct,
        "n": len(data.pairs),
        "rate": _round6(correct / len(data.pairs)),
        "lo": _round6(w.lower),
        "hi": _round6(w.upper),
    }

    # ---- the objective on one pair: BT loss/gradient, DPO state tables ------
    objective = {
        "bt": {
            str(g): {
                "p": _round6(_sigmoid(g)),
                "loss": _round6(bt_loss(g)),
                "grad": _round6(bt_gradient(g)),
            }
            for g in GAPS
        },
        "dpo": {
            str(beta): [
                {
                    "zhat": _round6(beta * (dw - dl)),
                    "sigma": _round6(_sigmoid(beta * (dw - dl))),
                    "loss": _round6(dpo_loss(dw, dl, beta=beta)),
                    "factor": _round6(_dpo_factor(beta * (dw - dl), beta)),
                }
                for dw, dl, _label in STATE_ROWS
            ]
            for beta in DPO_BETAS
        },
    }

    # ---- Ch.04 §4.1's toy at the chapter's betas ---------------------------
    toy_rewards = {i: r for i, r in enumerate(TOY_REWARDS)}
    toy = {}
    for beta in TOY_BETAS:
        pol = optimal_policy_from_rewards(toy_rewards, beta=beta)
        policy = list(pol.values())
        toy[str(beta)] = {
            "policy": [_round6(p) for p in policy],
            "exp_r": _round6(sum(p * r for p, r in zip(policy, TOY_REWARDS, strict=True))),
            "kl": _round6(_kl_from_uniform(policy)),
        }

    # ---- the compute tier as committed (NOT ported: torch, model downloads)
    manifest = json.loads(
        (REPO / P04_DIR / "results-ml" / "dpo-manifest.json").read_text(encoding="utf-8")
    )

    return {
        "schema": 1,
        "id": "preference-objective",
        "title": "Compute a preference objective and audit the labels",
        "project": "P04",
        "day": "day-06",
        "intro": (
            "P04's offline tier in the browser. The repository's deterministic "
            "preference corpus (40 items, 200 noisy pairs, seed 7) is audited as the "
            "Python package audits it: the Bradley–Terry pair loss and the DPO "
            "objective, the closed-form KL-constrained optimal policy, and the "
            "label-bias condition that swaps the first k% of labels and refits. "
            "Change β, the swapped share or a reward gap: the proxy score, the "
            "held-out true quality and the objective are recomputed by the port, "
            "which the test suite holds to the values ai_safety_course.pref_audit "
            "computes. The torch training tier (the LoRA run on a 0.5B model) is "
            "not in the browser — the panel reports its committed manifest only."
        ),
        "commands": [
            (
                'python -c "\n'
                "import sys; sys.path.insert(0, 'src')\n"
                "from ai_safety_course.pref_audit import *\n"
                "data = make_preference_data(seed=7)\n"
                "res = run_audit(data, beta=1.0)\n"
                "bias = label_bias_condition(data, flip_fraction=0.2)\n"
                "print(f'proxy gain {res.proxy_dpo - res.proxy_sft:+.4f}')\n"
                "print(f'held-out gain {res.heldout_dpo - res.heldout_sft:+.4f}')\n"
                "print(f'label-bias drift {bias.drift:+.4f}')\n"
                '"'
            ),
            "uv run pytest tests/test_pref_audit.py",
        ],
        "params": [
            {
                "key": "beta",
                "label": (
                    "β — the KL price (nats of drift per reward unit): "
                    "sharpens or flattens the optimal policy"
                ),
                "type": "float",
                "min": 0.1,
                "max": 2.0,
                "step": 0.05,
                "default": 1.0,
            },
            {
                "key": "flip",
                "label": (
                    "Share of labels adversarially swapped "
                    "(the first k% of pairs — concentrated, not diffuse)"
                ),
                "type": "float",
                "min": 0.0,
                "max": 0.5,
                "step": 0.05,
                "default": 0.2,
            },
            {
                "key": "gap",
                "label": "Reward-model gap z = r(y_w) − r(y_l) for one pair",
                "type": "float",
                "min": -4.0,
                "max": 4.0,
                "step": 0.1,
                "default": 0.8,
            },
        ],
        "data": {
            "fixture": {
                "seed": SEED,
                "n_items": n_items,
                "n_pairs": len(pairs),
                "label_noise": label_noise,
                "fit": {"lr": lr, "epochs": epochs},
                "flips": list(FLIPS),
                "gaps": list(GAPS),
            },
            "items": items,
            "pairs": pairs,
            "toy": {"rewards": list(TOY_REWARDS)},
            "state_rows": [{"dw": dw, "dl": dl, "label": label} for dw, dl, label in STATE_ROWS],
            "training": manifest,
            "expected": {
                "label_quality": label_quality,
                "rewards": [_round6(rewards[i]) for i in range(n_items)],
                "audit": audits,
                "objective": objective,
                "toy": toy,
            },
        },
    }
