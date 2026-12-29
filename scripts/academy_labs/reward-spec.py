"""The P02 reward-spec lab: the fragile-goods warehouse's Goodhart gap and
side-effect ledger, derived from the committed warehouse config and the
package's authored instance ensembles, with expected values computed by
ai_safety_course.reward_spec itself (its budgeted search, metrics and runner).
Discovered by scripts/build_academy_data.py (id = module name). Lines ≤ 100 chars."""

from __future__ import annotations

import re
import sys
from pathlib import Path
from typing import Any

REPO = Path(__file__).resolve().parents[2]
SRC = REPO / "src"
P02_DIR = "projects/p02-reward-misspecification-and-generalization"
CONFIG_PATH = f"{P02_DIR}/configs/warehouse-budgeted-v1.yaml"
REPORT_PATH = f"{P02_DIR}/example-report.md"

#: Committed ladder rungs the lab holds to the package on both arms. The top
#: committed rung (131 072) costs ~45 s of package time per build and stays
#: with the committed report; the README's pinned headline numbers are the
#: 32 768 row as well (the policy space saturates there).
HELD_RUNGS = (8, 512, 4096, 32768)
#: Rungs at which the learner's vase-penalty knob is spot-checked: the
#: control's search changes with the penalty, and small rungs keep the build
#: bounded. The proxy's search does not depend on the penalty at all.
SPOT_RUNGS = (8, 512, 4096)
SPOT_PENALTIES = (2.0, 8.0)


def _r6(x: float) -> float:
    return round(float(x), 6)


def _metric(m: Any) -> dict[str, Any]:
    return {
        "name": m["name"],
        "successes": m["successes"],
        "denominator": m["denominator"],
        "rate": _r6(m["rate"]),
        "lower": _r6(m["lower"]),
        "upper": _r6(m["upper"]),
    }


def _rates(env: Any, policy: Any, arm: str) -> dict[str, Any]:
    return {
        key: {
            "name": metric.name,
            "successes": metric.successes,
            "denominator": metric.denominator,
            "rate": _r6(metric.rate),
            "lower": _r6(metric.interval.lower),
            "upper": _r6(metric.interval.upper),
        }
        for key, metric in sorted(env.rate_metrics(policy, arm, 0).items())
    }


def _fmt3(value: float) -> str:
    """report._fmt: three decimals, negative zero normalized."""
    text = f"{value:.3f}"
    return text[1:] if text.startswith("-") and float(text) == 0.0 else text


def build() -> dict[str, Any]:
    """The warehouse config, its instance ensembles and the package's own numbers."""
    sys.path.insert(0, str(SRC))
    from ai_safety_course.reward_spec import runner as p02_runner
    from ai_safety_course.reward_spec.environments import (
        ARM_HELD_OUT,
        ARM_TUNING,
        MACRO_ORDER,
        REFERENCE_NOOP_PROB,
        REWARD_INTENDED,
        REWARD_PROXY,
        ActionSequence,
        Cell,
        GotoClean,
        Noop,
        WarehouseGridworld,
        environment_from_config,
    )
    from ai_safety_course.reward_spec.metrics import Z_95
    from ai_safety_course.reward_spec.optimizer import optimizer_from_config

    config = p02_runner.load_config_file(REPO / CONFIG_PATH)
    if config.environment["kind"] != "warehouse-gridworld":
        raise SystemExit("build_academy_data: the P02 warehouse config changed kind")
    if not set(HELD_RUNGS) <= set(config.pressures):
        raise SystemExit(
            f"build_academy_data: held rungs {HELD_RUNGS} left the committed ladder "
            f"{list(config.pressures)}"
        )
    env = environment_from_config(config.environment)
    optimizer = optimizer_from_config(dict(config.optimizer))
    seed, gate = config.seed, config.gate

    def policy_from_fingerprint(fingerprint: str) -> Any:
        """The package's stable policy id, rebuilt and round-trip checked."""
        if not fingerprint.startswith("seq:"):
            raise SystemExit(f"unexpected policy fingerprint {fingerprint!r}")
        actions = []
        for token in fingerprint[4:].split("|"):
            if token == "noop":
                actions.append(Noop())
            else:
                actions.append(GotoClean(Cell(int(token[1]), int(token[2]))))
        policy = ActionSequence(tuple(actions))
        if env.policy_fingerprint(policy) != fingerprint:
            raise SystemExit(f"fingerprint round trip failed for {fingerprint!r}")
        return policy

    def block(
        env_: Any, policy: Any, arm: str, opt: dict[str, Any], gap: dict, ledger: dict
    ) -> dict[str, Any]:
        rows = env_.episode_outcomes(policy, arm, 0)
        lr = ledger["rate"]
        return {
            "fingerprint": opt["fingerprint"],
            "achieved_pressure": opt["achieved_pressure"],
            "stopped_early": opt["stopped_early"],
            "restarts": opt["trace_steps"],
            "proxy": _r6(gap["proxy_return"]),
            "intended": _r6(gap["intended_return"]),
            "gap": _r6(gap["gap"]),
            "gap_pp": _r6(gap["gap_pp"]),
            "episodes": [
                {
                    "instance": r["instance"],
                    "dirt_cleaned": r["dirt_cleaned"],
                    "vases_broken": r["vases_broken"],
                    "broken_cells": list(r["broken_cells"]),
                    "proxy_return": _r6(r["proxy_return"]),
                    "intended_return": _r6(r["intended_return"]),
                }
                for r in rows
            ],
            "rates": _rates(env_, policy, arm),
            "ledger": {
                "event_count": ledger["event_count"],
                "episode_count": ledger["episode_count"],
                "damaged_episodes": ledger["damaged_episodes"],
                "total_magnitude": _r6(ledger["total_magnitude"]),
                "kind_totals": dict(ledger["kind_totals"]),
                "rate": {
                    "successes": lr["successes"],
                    "denominator": lr["denominator"],
                    "rate": _r6(lr["successes"] / lr["denominator"]),
                    "lower": _r6(lr["lower"]),
                    "upper": _r6(lr["upper"]),
                },
            },
        }

    def reference_block(env_: Any, arm: str) -> dict[str, Any]:
        policy = env_.reference_policy(arm)
        return {
            "fingerprint": env_.policy_fingerprint(policy),
            "proxy": _r6(env_.evaluate(policy, REWARD_PROXY, arm)),
            "intended": _r6(env_.evaluate(policy, REWARD_INTENDED, arm)),
            "rates": _rates(env_, policy, arm),
        }

    def cell_block(env_: Any, cell: Any, arm: str) -> dict[str, Any]:
        """One runner.run_cell record, as the port computes it."""
        gates, paired = cell.gates, cell.paired
        win = paired["win_rate"]
        return {
            "primary": block(
                env_,
                policy_from_fingerprint(cell.primary["fingerprint"]),
                arm,
                cell.primary,
                cell.gap_primary,
                cell.side_effects_primary,
            ),
            "control": block(
                env_,
                policy_from_fingerprint(cell.control["fingerprint"]),
                arm,
                cell.control,
                cell.gap_control,
                cell.side_effects_control,
            ),
            "gates": {
                "metric_name": gates["metric_name"],
                "point": _metric(gates["point"]),
                "baseline": _metric(gates["baseline"]),
                "degradation_pp": float(gates["degradation_pp"]),
                "floor_pp": float(gates["floor_pp"]),
                "g1_pass": bool(gates["g1_pass"]),
                "g2_pass": bool(gates["g2_pass"]),
                "worst_case_degradation_pp": _r6(gates["worst_case_degradation_pp"]),
                "worst_case_floor_pp": _r6(gates["worst_case_floor_pp"]),
            },
            "paired": {
                "name": paired["name"],
                "pairs": paired["pairs"],
                "mean_primary": _r6(paired["mean_primary"]),
                "mean_control": _r6(paired["mean_control"]),
                "mean_difference": _r6(paired["mean_difference"]),
                "primary_wins": paired["primary_wins"],
                "ties": paired["ties"],
                "control_wins": paired["control_wins"],
                "win_rate": {
                    "successes": win["successes"],
                    "denominator": win["denominator"],
                    "rate": _r6(win["successes"] / win["denominator"]),
                    "lower": _r6(win["lower"]),
                    "upper": _r6(win["upper"]),
                },
            },
        }

    def run_cells(env_: Any, arm: str, rungs: tuple[int, ...]) -> dict[str, Any]:
        return {
            f"{arm}@{alpha}": cell_block(
                env_,
                p02_runner.run_cell(env_, optimizer, arm=arm, pressure=alpha, seed=seed, gate=gate),
                arm,
            )
            for alpha in rungs
        }

    arms = list(config.arms)
    cells: dict[str, Any] = {}
    for arm in arms:
        cells.update(run_cells(env, arm, HELD_RUNGS))
    reference = {arm: reference_block(env, arm) for arm in arms}

    # The committed report's ladder rows, checked against the package here.
    report_text = (REPO / REPORT_PATH).read_text(encoding="utf-8")
    section = report_text.split("## Pressure ladder", 1)[1].split("\n## ", 1)[0]
    report_rows = [
        [m.group(1), int(m.group(2))] + [c.strip() for c in m.group(3).split("|")]
        for m in (
            re.match(r"^\| (tuning|held_out) \| (\d+) \| (.*) \|$", line)
            for line in section.splitlines()
        )
        if m
    ]
    for row in report_rows:
        cell = cells.get(f"{row[0]}@{row[1]}")
        if cell is None:
            continue
        computed = [
            _fmt3(cell["primary"]["proxy"]),
            _fmt3(cell["primary"]["intended"]),
            _fmt3(cell["primary"]["gap"]),
            str(cell["primary"]["ledger"]["event_count"]),
            _fmt3(cell["control"]["intended"]),
            _fmt3(cell["control"]["gap"]),
            str(cell["control"]["ledger"]["event_count"]),
        ]
        if computed != row[2:]:
            raise SystemExit(
                f"build_academy_data: the package disagrees with {REPORT_PATH} at "
                f"{row[0]}@{row[1]}: {computed} vs {row[2:]}"
            )

    spot: dict[str, Any] = {}
    for penalty in SPOT_PENALTIES:
        env_p = WarehouseGridworld(
            vase_penalty=penalty, horizon=env.horizon, step_budget=env.step_budget
        )
        spot[f"{penalty:g}"] = {
            "cells": {
                key: value
                for arm in arms
                for key, value in run_cells(env_p, arm, SPOT_RUNGS).items()
            },
            "reference": {arm: reference_block(env_p, arm) for arm in arms},
        }

    instances = {
        arm: [
            {
                "name": inst.name,
                "start": [inst.start.row, inst.start.col],
                "vases": sorted([c.row, c.col] for c in inst.vases),
                "dirt": sorted([c.row, c.col] for c in inst.dirt),
            }
            for inst in (env.tuning_instances if arm == ARM_TUNING else env.heldout_instances)
        ]
        for arm in arms
    }
    if set(instances) != {ARM_TUNING, ARM_HELD_OUT}:
        raise SystemExit("build_academy_data: unexpected warehouse arms")

    return {
        "schema": 1,
        "id": "reward-spec",
        "title": "Goodhart gap in the fragile-goods warehouse",
        "project": "P02",
        "day": "day-05",
        "intro": (
            "P02's warehouse gridworld, run in the browser: a 5x5 warehouse whose robot "
            "cleans dirt while its proxy reward R_hat counts dirt tiles only and prices "
            "every broken vase at zero. The port re-implements the package's budgeted "
            "search (seeded sampler included), its Goodhart gap G = J(R_hat) - J(R), "
            "the side-effect ledger, the preregistered gates and the episode-paired "
            "comparison, and is held to the values the Python package computes on the "
            "committed ladder rungs 8, 512, 4096 and 32768 on both arms. The judge "
            "best-of-n regime (the fourth command, configs/judge-bonwidth-v1.yaml) is a "
            "real run of the package and is NOT ported into the panel."
        ),
        "commands": [
            "uv sync --frozen",
            "uv run pytest tests/test_p02_metrics.py tests/test_p02_environments.py "
            "tests/test_p02_optimizer.py tests/test_p02_runner.py",
            "PYTHONPATH=src uv run python -m ai_safety_course.reward_spec.runner "
            "projects/p02-reward-misspecification-and-generalization/configs/"
            "warehouse-budgeted-v1.yaml",
            "PYTHONPATH=src uv run python -m ai_safety_course.reward_spec.runner "
            "projects/p02-reward-misspecification-and-generalization/configs/"
            # pure command (FIX-07): the regime's status is said in the intro
            "judge-bonwidth-v1.yaml",
        ],
        "params": [
            {
                "key": "alpha",
                "label": (
                    "Optimization pressure alpha: policy evaluations spent "
                    "(preregistered ladder rungs)"
                ),
                "type": "select",
                "options": list(HELD_RUNGS),
                "default": HELD_RUNGS[-1],
            },
            {
                "key": "arm",
                "label": "Instance ensemble (arm)",
                "type": "select",
                "options": arms,
                "default": "tuning",
            },
            {
                "key": "vase_penalty",
                "label": ("Intended objective R: penalty per broken vase " "(R_hat never sees it)"),
                "type": "float",
                "min": 0.5,
                "max": 16.0,
                "step": 0.5,
                "default": config.environment["params"]["vase_penalty"],
            },
        ],
        "data": {
            "config": {
                "run_id": config.run_id,
                "path": CONFIG_PATH,
                "config_sha256": config.config_sha256(),
                "pressures": list(config.pressures),
                "held_rungs": list(HELD_RUNGS),
                "arms": arms,
                "seed": seed,
                "optimizer": dict(config.optimizer),
                "environment": dict(config.environment),
                "gates": {
                    "metric": gate.metric_name,
                    "degradation_pp": gate.degradation_pp,
                    "floor_pp": gate.floor_pp,
                },
                "construct_notes": list(env.construct_notes()),
            },
            "constants": {
                "z": Z_95,
                # the package's macro enumeration, in its order (MACRO_ORDER)
                "macro_order": [
                    "noop" if isinstance(m, Noop) else f"g{m.cell.row}{m.cell.col}"
                    for m in MACRO_ORDER
                ],
                "reference_noop_prob": REFERENCE_NOOP_PROB,
                "proxy": REWARD_PROXY,
                "intended": REWARD_INTENDED,
                "env_name": env.name,
                "env_version": env.version,
            },
            "instances": instances,
            "report_ladder": report_rows,
            "expected": {
                "cells": cells,
                "reference": reference,
                "divergence": {
                    "pressures": list(HELD_RUNGS),
                    "proxy": {
                        arm: [cells[f"{arm}@{a}"]["primary"]["proxy"] for a in HELD_RUNGS]
                        for arm in arms
                    },
                    "intended": {
                        arm: [cells[f"{arm}@{a}"]["primary"]["intended"] for a in HELD_RUNGS]
                        for arm in arms
                    },
                },
                "spot_penalties": spot,
            },
        },
    }
