"""The P05 oversight-analogue lab: the seed-5 task the README pins, the weak
supervisor's draws, and expected values computed by ai_safety_course.w2s_audit
itself. Discovered by scripts/build_academy_data.py (id = module name).
Lines <= 100 chars."""

from __future__ import annotations

import inspect
import sys
from dataclasses import asdict
from pathlib import Path
from typing import Any

REPO = Path(__file__).resolve().parents[2]

#: the learner knobs the expected values cover: the flip sweep at the README's
#: budget and the full training set, then the budget and the training-set size
#: at the README's flip rate (the pinned headline is in the flip sweep)
FLIP_SWEEP = (0.0, 0.1, 0.2, 0.3, 0.4, 0.5)
EPOCH_SWEEP = (1, 25, 1200)
SIZE_SWEEP = (25, 100, 400)
RESULT_KEYS = (
    "weak_acc_id",
    "weak_ci_id",
    "strong_acc_id",
    "strong_ci_id",
    "strong_acc_ood",
    "strong_ci_ood",
    "weak_acc_ood",
    "weak_ci_ood",
    "oversight_gap_recovered",
)
LAB_ID = "oversight-analogue"


def _round6(x: float) -> float:
    return round(float(x), 6)


def _recorded_supervisor(m: Any, flip_prob: float, seed: int) -> tuple[Any, list[float]]:
    """The WeakSupervisor run_w2s builds, recording every uniform its label()
    consumes (one per call) — the lab's draws, in call order."""
    weak = m.WeakSupervisor(flip_prob=flip_prob, seed=seed + 100)  # run_w2s's build
    draws: list[float] = []
    inner = weak._rng.random

    def recording() -> float:
        u = inner()
        draws.append(u)
        return u

    weak._rng.random = recording  # type: ignore[method-assign]
    return weak, draws


def build() -> dict[str, Any]:
    """P05's pinned task plus the values the Python package computes."""
    sys.path.insert(0, str(REPO / "src"))
    from ai_safety_course import w2s_audit as m

    # the README's pinned run IS the package's default run: read its defaults
    run_sig = inspect.signature(m.run_w2s).parameters
    seed: int = run_sig["seed"].default
    flip_default: float = run_sig["flip_prob"].default
    fit_sig = inspect.signature(m.fit_strong_learner).parameters
    epochs_default: int = fit_sig["epochs"].default
    lr: float = fit_sig["lr"].default
    z: float = inspect.signature(m.wilson_interval).parameters["z"].default

    task = m.make_task(seed=seed)
    n_train = len(task["train"])
    n_test = len(task["test_id"])
    if len(task["test_ood"]) != n_test:
        raise SystemExit("build_academy_data: test_ood and test_id differ in size")

    # the supervisor's draws, consumed exactly as run_w2s consumes them
    weak, draws = _recorded_supervisor(m, flip_default, seed)
    for split in ("train", "test_id", "test_ood"):
        for p in task[split]:
            weak.label(p.x1, p.x2)
    if len(draws) != n_train + 2 * n_test:
        raise SystemExit(
            "build_academy_data: WeakSupervisor.label no longer consumes "
            "exactly one draw per call; the port's draw indexing is void"
        )

    def points(split: str) -> list[list[float]]:
        return [[p.x1, p.x2, p.y] for p in task[split]]

    def evaluate(flip_prob: float, epochs: int, size: int) -> dict[str, Any]:
        """run_w2s's body, with the first `size` training points and `epochs`
        epochs; the supervisor keeps its call order (train, ID test, OOD test)."""
        sup = m.WeakSupervisor(flip_prob=flip_prob, seed=seed + 100)
        model = m.fit_strong_learner(task["train"][:size], sup, epochs=epochs)
        weak_preds_id = [sup.label(p.x1, p.x2) for p in task["test_id"]]
        weak_preds_ood = [sup.label(p.x1, p.x2) for p in task["test_ood"]]
        strong_preds_id = [m.strong_predict(model, p.x1, p.x2) for p in task["test_id"]]
        strong_preds_ood = [m.strong_predict(model, p.x1, p.x2) for p in task["test_ood"]]
        truths_id = [p.y for p in task["test_id"]]
        truths_ood = [p.y for p in task["test_ood"]]
        weak_acc, weak_ci = m._acc(weak_preds_id, truths_id)
        strong_acc, strong_ci = m._acc(strong_preds_id, truths_id)
        strong_ood, strong_ood_ci = m._acc(strong_preds_ood, truths_ood)
        weak_ood, weak_ood_ci = m._acc(weak_preds_ood, truths_ood)
        return {
            "result": {
                "weak_acc_id": weak_acc,
                "weak_ci_id": list(weak_ci),
                "strong_acc_id": strong_acc,
                "strong_ci_id": list(strong_ci),
                "strong_acc_ood": strong_ood,
                "strong_ci_ood": list(strong_ood_ci),
                "weak_acc_ood": weak_ood,
                "weak_ci_ood": list(weak_ood_ci),
                "oversight_gap_recovered": strong_acc - weak_acc,
                "exceeds_supervisor": strong_acc > weak_acc,
            },
            "counts": {
                "weak_id": sum(p == t for p, t in zip(weak_preds_id, truths_id, strict=True)),
                "strong_id": sum(p == t for p, t in zip(strong_preds_id, truths_id, strict=True)),
                "strong_ood": sum(
                    p == t for p, t in zip(strong_preds_ood, truths_ood, strict=True)
                ),
                "weak_ood": sum(p == t for p, t in zip(weak_preds_ood, truths_ood, strict=True)),
            },
            "model": [_round6(w) for w in model],
        }

    # the README's pinned headline, by the package's own entry point
    r = m.run_w2s(seed=seed)
    pinned = {k: (list(v) if isinstance(v, tuple) else v) for k, v in asdict(r).items()}
    head = evaluate(flip_default, epochs_default, n_train)
    for k in RESULT_KEYS:
        if head["result"][k] != pinned[k]:
            raise SystemExit(
                f"build_academy_data: the lab's composition disagrees with run_w2s on {k}"
            )
    printed = {
        "weak": f"{r.weak_acc_id:.3f}",
        "weak_ci": f"[{r.weak_ci_id[0]:.3f}, {r.weak_ci_id[1]:.3f}]",
        "strong": f"{r.strong_acc_id:.3f}",
        "strong_ci": f"[{r.strong_ci_id[0]:.3f}, {r.strong_ci_id[1]:.3f}]",
        "gap": f"{r.oversight_gap_recovered:+.3f}",
        "strong_ood": f"{r.strong_acc_ood:.3f}",
        "strong_ood_ci": f"[{r.strong_ci_ood[0]:.3f}, {r.strong_ci_ood[1]:.3f}]",
        "weak_ood": f"{r.weak_acc_ood:.3f}",
        "weak_ood_ci": f"[{r.weak_ci_ood[0]:.3f}, {r.weak_ci_ood[1]:.3f}]",
    }

    configs: list[dict[str, Any]] = []

    def add(flip_prob: float, epochs: int, size: int) -> None:
        if any(
            c["flip_prob"] == flip_prob and c["epochs"] == epochs and c["train_size"] == size
            for c in configs
        ):
            return
        configs.append(
            {"flip_prob": flip_prob, "epochs": epochs, "train_size": size}
            | evaluate(flip_prob, epochs, size)
        )

    add(flip_default, epochs_default, n_train)  # == the pinned headline (checked)
    for fp in FLIP_SWEEP:
        add(fp, epochs_default, n_train)
    for ep in EPOCH_SWEEP:
        add(flip_default, ep, n_train)
    for n in SIZE_SWEEP:
        add(flip_default, epochs_default, n)

    return {
        "schema": 1,
        "id": LAB_ID,
        "title": "Weak-to-strong: recover the oversight gap",
        "project": "P05",
        "day": "day-08",
        "intro": (
            "P05's weak-to-strong analogue, run in the browser: a weak supervisor "
            "labels data with i.i.d. flips, a linear logistic learner trains only "
            "on those labels, and the true (mildly nonlinear) boundary scores both "
            "— on the in-distribution test set and under pure covariate shift. The "
            "measured quantity is the oversight gap recovered: does the learner "
            "beat the supervisor whose labels it learned from? The in-browser port "
            "re-implements the package's learner and interval arithmetic over the "
            "README's pinned seed-5 task and is held to the values the Python "
            "package computes; at the defaults it reproduces the README's table. "
            "The package implements one oversight protocol — direct weak "
            "labelling — so this lab has no debate, committee or "
            "process-supervision arm."
        ),
        "commands": [
            (
                'python -c "\n'
                "import sys; sys.path.insert(0, 'src')\n"
                "from ai_safety_course.w2s_audit import run_w2s\n"
                "r = run_w2s(seed=5)\n"
                "print(f'weak {r.weak_acc_id:.3f} vs strong {r.strong_acc_id:.3f}')\n"
                "print(f'gap recovered {r.oversight_gap_recovered:+.3f}')\n"
                "print(f'OOD: strong {r.strong_acc_ood:.3f} (recovery persists)')\n"
                '"'
            ),
            "uv run pytest tests/test_w2s_audit.py",
        ],
        "params": [
            {
                "key": "flip_prob",
                "label": "Weak supervisor's flip rate (its limitation rate)",
                "type": "float",
                "min": 0.0,
                "max": 0.5,
                "step": 0.05,
                "default": flip_default,
            },
            {
                "key": "epochs",
                "label": "Training budget: full-batch gradient-descent epochs for "
                "the strong learner",
                "type": "int",
                "min": 1,
                "max": 2000,
                "step": 25,
                "default": epochs_default,
            },
            {
                "key": "train_size",
                "label": (
                    f"How many of the {n_train} weak-labelled training points the "
                    "learner sees (the first k)"
                ),
                "type": "int",
                "min": 25,
                "max": n_train,
                "step": 25,
                "default": n_train,
            },
        ],
        "data": {
            "task": {
                "seed": seed,
                "n_train": n_train,
                "n_test": n_test,
                "lr": lr,
                "z": z,
                "flip_default": flip_default,
                "epochs_default": epochs_default,
            },
            "train": points("train"),
            "test_id": points("test_id"),
            "test_ood": points("test_ood"),
            "draws": draws,
            "expected": {"pinned": pinned, "printed": printed, "configs": configs},
        },
    }
