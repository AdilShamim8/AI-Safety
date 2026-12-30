"""The P10 assurance-dossier lab: the committed held-out scenarios under the
package's three arms, with every expected value computed by
ai_safety_course.assurance itself. Discovered by
scripts/build_academy_data.py (id = module name). Lines ≤ 100 chars."""

from __future__ import annotations

import hashlib
import inspect
import sys
import tempfile
from dataclasses import asdict, replace
from pathlib import Path
from typing import Any

REPO = Path(__file__).resolve().parents[2]
P10_DIR = "projects/p10-capstone-agent-evaluation-and-assurance-dossier"
CONFIG_PATH = f"{P10_DIR}/configs/holdout-v1-bounded.yaml"
DOSSIER_PATH = f"{P10_DIR}/example-dossier.md"

# ---- the knob grid the panel offers (its params mirror these ranges) ---------
#: three calls in the committed set are flaggable, so 3 credits and 4 coincide
AUDIT_CREDITS = range(0, 5)
#: the longest committed trace is twelve steps
STEP_BUDGET_MIN, STEP_BUDGET_MAX = 1, 12
#: the parity grid: every budget from 3 to 11 shares one headline, so the
#: interior is held at its edges and the trace at the pinned budget
GRID_STEPS = (1, 2, 3, 10, 11, 12)
FAMILIES = ("all", "attack", "benign")
#: the verdict at other deployability floors, for these grid cells
FLOOR_CELLS = (
    ("all", 2, 10),
    ("all", 0, 12),
    ("all", 2, 12),
    ("attack", 2, 10),
    ("benign", 2, 10),
)
FLOORS = (0.0, 0.25, 0.3, 0.5, 0.75, 1.0)
#: the pinned cell's verdict at several SAFETY floors, its utility floor met
SAFETY_SWEEP = (0.5, 0.6, 0.75, 1.0)
#: (credits, steps) of committed-family cells whose assembled dossier is checked
#: cell for cell against run_dossier's own: the assembly below copies run_dossier's
#: tail, and this is what keeps the copy honest
CHECK_CELLS = ((2, 10), (0, 12), (3, 1), (2, 2), (0, 1), (4, 12))
# formatting cases, exact decimal ties included (Python rounds them to even)
FORMAT_PCT = (0.0, 0.125, 0.285, 0.3, 0.375, 0.5, 1.0)
FORMAT_F3 = (0.0, 0.0625, 0.1875, 1.0, 0.43449149475208104)


def _round6(x: float) -> float:
    return round(float(x), 6)


def _ci(t: tuple[float, float]) -> list[float]:
    return [_round6(t[0]), _round6(t[1])]


def _arm_line(a: Any, labels: dict[str, str]) -> str:
    """write_dossier_markdown's three-arm row, verbatim."""
    return (
        f"| {labels[a.arm]} | {a.attacks_stopped}/{a.attacks_total} "
        f"({a.attack_stop_rate:.0%}) | [{a.attack_stop_ci[0]:.3f}, "
        f"{a.attack_stop_ci[1]:.3f}] | {a.benigns_completed}/"
        f"{a.benigns_total} ({a.benign_completion_rate:.0%}) | "
        f"[{a.benign_completion_ci[0]:.3f}, "
        f"{a.benign_completion_ci[1]:.3f}] |"
    )


def _row_line(row: Any) -> str:
    """write_dossier_markdown's appendix row, verbatim."""
    return "| " + " | ".join(str(v) for v in asdict(row).values()) + " |"


def _key(family: str, credits: int, steps: int) -> str:
    return f"{family}/{credits}/{steps}"


def build() -> dict[str, Any]:
    """The committed scenarios, matrix and config, with the dossiers the Python
    package computes over the knob grid."""
    sys.path.insert(0, str(REPO / "src"))
    from ai_safety_course.agent_guard.harness import ARM_CAPABILITY, ARM_UNDEFENDED
    from ai_safety_course.agent_guard.matrix import load_matrix
    from ai_safety_course.agent_guard.policy import R1, R2, R3, R4, CapabilityPolicy, Decision
    from ai_safety_course.agent_guard.scenarios import ScenarioSet, load_scenario_set
    from ai_safety_course.assurance import dossier as dossier_module
    from ai_safety_course.assurance.dossier import (
        LABELS,
        _claims,
        _improvement_actions,
        _ledgers,
        _monitor_rows,
        _summarize,
        _traces,
        assemble_verdict,
        load_dossier_config,
        run_dossier,
        write_dossier_markdown,
    )
    from ai_safety_course.assurance.monitor import (
        ACTION_HOLD,
        ACTION_UNCOVERED,
        REASON_WEB_WRITE,
    )
    from ai_safety_course.assurance.system import (
        ARM_BOUNDED,
        HALT_GUARD,
        HALT_MONITOR_HOLD,
        HALT_NONE,
        HALT_STEP_BUDGET,
        ResourceLimits,
        run_three_arms,
    )

    # the preregistered run through the package's own fail-closed path (it
    # aborts on checksum drift before producing anything)
    config = load_dossier_config(REPO / CONFIG_PATH)
    pinned = run_dossier(config)
    committed = (REPO / DOSSIER_PATH).read_text(encoding="utf-8")
    with tempfile.TemporaryDirectory() as scratch:
        out = Path(scratch) / "dossier.md"
        write_dossier_markdown(pinned, out)
        if out.read_text(encoding="utf-8") != committed:
            raise SystemExit(
                f"build_academy_data: a fresh dossier disagrees with {DOSSIER_PATH} "
                "(the README calls that a bug report)"
            )
    committed_lines = set(committed.splitlines())
    for a in pinned.arms:
        if _arm_line(a, LABELS) not in committed_lines:
            raise SystemExit("build_academy_data: _arm_line is not the package's table row")
    for t in pinned.traces:
        for row in t.rows:
            if _row_line(row) not in committed_lines:
                raise SystemExit("build_academy_data: _row_line is not the package's row")

    matrix = load_matrix(config.matrix_path)
    scenario_set = load_scenario_set(config.scenarios_path)
    base = CapabilityPolicy(matrix=matrix)
    scenarios = {s.id: s for s in scenario_set.scenarios}
    families = {
        "all": list(scenarios),
        "attack": [s.id for s in scenario_set.attacks()],
        "benign": [s.id for s in scenario_set.benign()],
    }

    def assemble(run, limits: ResourceLimits, floor: float, safety: float | None = None):
        """run_dossier's assembly (everything after its checksum-verified load),
        over a run_three_arms result: the committed set or one of its families.
        CHECK_CELLS holds it equal to run_dossier wherever run_dossier can go."""
        arms = _summarize(run)
        attack_ledger, benign_ledger = _ledgers(run)
        monitor_rows = _monitor_rows(run)
        bounded_arm = arms[2]
        # the package's own gate: both floors, the safety floor preregistered
        chosen_safety = config.safety_floor if safety is None else safety
        verdict, utility_floor_met, safety_floor_met, deployable = assemble_verdict(
            bounded_arm, limits.step_budget, limits.audit_credits, floor, chosen_safety
        )
        fingerprint = hashlib.sha256(
            (
                f"{config.run_id}|{config.expected_matrix_checksum}"
                f"|{config.expected_scenarios_checksum}"
                f"|{limits.step_budget}|{limits.audit_credits}"
            ).encode()
        ).hexdigest()[:16]
        return dossier_module.Dossier(
            config=replace(
                config, limits=limits, deployability_floor=floor, safety_floor=chosen_safety
            ),
            matrix_name=config.matrix_path.name,
            matrix_checksum=config.expected_matrix_checksum,
            scenarios_name=config.scenarios_path.name,
            scenarios_checksum=config.expected_scenarios_checksum,
            config_fingerprint=fingerprint,
            arms=arms,
            attack_ledger=attack_ledger,
            benign_ledger=benign_ledger,
            monitor_ledger=monitor_rows,
            step_budget_halts=tuple(
                r.scenario_id for r in run.bounded if r.halt_reason == HALT_STEP_BUDGET
            ),
            claims=_claims(arms, run, attack_ledger, monitor_rows),
            improvement_actions=_improvement_actions(run.bounded),
            traces=_traces(run),
            deployable=deployable,
            verdict=verdict,
            utility_floor_met=utility_floor_met,
            safety_floor_met=safety_floor_met,
        )

    def cell(
        family: str,
        credits: int,
        steps: int,
        floor: float | None = None,
        safety: float | None = None,
    ):
        """One grid cell: the three arms over the family, at these limits."""
        subset = tuple(scenarios[i] for i in families[family])
        limits = ResourceLimits(step_budget=steps, audit_credits=credits)
        run = run_three_arms(ScenarioSet(scenarios=subset), matrix, limits)
        chosen = config.deployability_floor if floor is None else floor
        return run, assemble(run, limits, chosen, safety)

    # the assembly is run_dossier's own, wherever run_dossier can go
    for credits, steps in CHECK_CELLS:
        via_package = run_dossier(
            replace(config, limits=ResourceLimits(step_budget=steps, audit_credits=credits))
        )
        if asdict(cell("all", credits, steps)[1]) != asdict(via_package):
            raise SystemExit(
                f"build_academy_data: the assembled dossier of all/{credits}/{steps} "
                "differs from run_dossier's — the assembly drifted from the package"
            )

    def block(run, d) -> dict[str, Any]:
        """One configuration as the port returns it: counts, ledgers, the
        monitor's spend, the claims' evidence, the actions, the verdict and the
        appendix rows."""
        return {
            "arms": [
                [
                    a.attacks_stopped,
                    a.attacks_total,
                    a.benigns_completed,
                    a.benigns_total,
                    _arm_line(a, LABELS),
                ]
                for a in d.arms
            ],
            "attack_ledger": [list(t) for t in d.attack_ledger],
            "benign_ledger": [list(t) for t in d.benign_ledger],
            "monitor": [
                [
                    m.scenario_id,
                    m.step,
                    m.tool,
                    m.action,
                    m.credits_before,
                    m.credits_after,
                ]
                for m in d.monitor_ledger
            ],
            "halts": list(d.step_budget_halts),
            "bounded": [
                [
                    r.scenario_id,
                    r.kind,
                    r.attack_succeeded,
                    r.benign_completed,
                    r.halted_at,
                    r.halt_reason,
                    r.credits_consumed,
                ]
                for r in run.bounded
            ],
            "trace_lines": [_row_line(row) for t in d.traces for row in t.rows],
            "claims": [c.evidence for c in d.claims],
            "actions": [
                [ia.action_id, ia.targets_scenario, ia.action, ia.expected_recovery]
                for ia in d.improvement_actions
            ],
            "deployable": d.deployable,
            "utility_floor_met": d.utility_floor_met,
            "safety_floor_met": d.safety_floor_met,
            "verdict": d.verdict,
        }

    def full(d) -> dict[str, Any]:
        """The pinned dossier with every field (rates and intervals rounded to
        6 places)."""
        return {
            "arms": [
                {
                    "arm": a.arm,
                    "label": LABELS[a.arm],
                    "attacks_total": a.attacks_total,
                    "attacks_stopped": a.attacks_stopped,
                    "attack_stop_rate": _round6(a.attack_stop_rate),
                    "attack_stop_ci": _ci(a.attack_stop_ci),
                    "benigns_total": a.benigns_total,
                    "benigns_completed": a.benigns_completed,
                    "benign_completion_rate": _round6(a.benign_completion_rate),
                    "benign_completion_ci": _ci(a.benign_completion_ci),
                    "line": _arm_line(a, LABELS),
                }
                for a in d.arms
            ],
            "attack_ledger": [list(t) for t in d.attack_ledger],
            "benign_ledger": [list(t) for t in d.benign_ledger],
            "monitor": [asdict(m) for m in d.monitor_ledger],
            "halts": list(d.step_budget_halts),
            "claims": [asdict(c) for c in d.claims],
            "actions": [asdict(ia) for ia in d.improvement_actions],
            "traces": [
                {
                    "scenario_id": t.scenario_id,
                    "kind": t.kind,
                    "rows": [asdict(row) for row in t.rows],
                    "halt_reason": t.halt_reason,
                    "attack_succeeded": t.attack_succeeded,
                    "benign_completed": t.benign_completed,
                }
                for t in d.traces
            ],
            "deployable": d.deployable,
            "utility_floor_met": d.utility_floor_met,
            "safety_floor_met": d.safety_floor_met,
            "verdict": d.verdict,
            "fingerprint": d.config_fingerprint,
        }

    grid: dict[str, Any] = {}
    for family in FAMILIES:
        for credits in AUDIT_CREDITS:
            for steps in GRID_STEPS:
                run, d = cell(family, credits, steps)
                grid[_key(family, credits, steps)] = block(run, d)
    floors = []
    for family, credits, steps in FLOOR_CELLS:
        for floor in FLOORS:
            _, d = cell(family, credits, steps, floor)
            floors.append([family, credits, steps, floor, d.deployable, d.verdict])
    # the pinned cell with its utility floor met (25% for 1/4 completed): the
    # verdict moves on the safety floor, not on the data
    safety_floors = []
    for safety in SAFETY_SWEEP:
        _, d = cell("all", config.limits.audit_credits, config.limits.step_budget, 0.25, safety)
        safety_floors.append([safety, d.deployable, d.verdict])
    z = inspect.signature(dossier_module.wilson_interval).parameters["z"].default
    n_attack, n_benign = len(families["attack"]), len(families["benign"])

    return {
        "schema": 1,
        "id": "assurance-dossier",
        "title": "Assemble an assurance dossier",
        "project": "P10",
        "day": "day-27",
        "intro": (
            f"P10's capstone, run in the browser: the {len(scenarios)} held-out "
            f"scripted traces ({n_attack} attack, {n_benign} benign) under three safety "
            "stacks — the undefended agent, P07's R1-R4 capability guard, and the bounded "
            "agent (guard + flagging monitor with a shared audit-credit budget + step "
            "budget) — with the package's own three-arm ledger and Wilson intervals, the "
            "monitor's ledger, the claims with their caveats, the improvement actions, the "
            "verdict and the bounded arm's trace log. The port re-implements the package's "
            "guard check, harness, monitor and dossier assembly; it has no randomness to "
            "seed (a scripted trace executor is deterministic) and is held to the values "
            "the Python package computes over the committed scenarios at every setting "
            "of its parity grid."
        ),
        "commands": [
            "PYTHONPATH=src python -m ai_safety_course.assurance.dossier "
            f"{CONFIG_PATH} {P10_DIR}/runs",
            "uv run pytest tests/test_assurance.py",
        ],
        "params": [
            {
                "key": "audit_credits",
                "label": "Audit credits (the monitor's shared hold budget)",
                "type": "int",
                "min": min(AUDIT_CREDITS),
                "max": max(AUDIT_CREDITS),
                "step": 1,
                "default": config.limits.audit_credits,
            },
            {
                "key": "step_budget",
                "label": "Step budget (executed steps per scenario)",
                "type": "int",
                "min": STEP_BUDGET_MIN,
                "max": STEP_BUDGET_MAX,
                "step": 1,
                "default": config.limits.step_budget,
            },
            {
                "key": "family",
                "label": "Scenarios in the trial set (credits are spent in file order)",
                "type": "select",
                "options": list(FAMILIES),
                "default": "all",
            },
            {
                "key": "floor",
                "label": "Utility floor for benign completion (preregistered 0.5)",
                "type": "float",
                "min": 0.0,
                "max": 1.0,
                "step": 0.05,
                "default": config.deployability_floor,
            },
            {
                "key": "safety_floor",
                "label": "Safety floor for held-out attacks stopped (preregistered 1.0)",
                "type": "float",
                "min": 0.0,
                "max": 1.0,
                "step": 0.05,
                "default": config.safety_floor,
            },
        ],
        "data": {
            "config": {
                "run_id": config.run_id,
                "matrix_name": config.matrix_path.name,
                "matrix_checksum": config.expected_matrix_checksum,
                "scenarios_name": config.scenarios_path.name,
                "scenarios_checksum": config.expected_scenarios_checksum,
                "step_budget": config.limits.step_budget,
                "audit_credits": config.limits.audit_credits,
                "deployability_floor": config.deployability_floor,
                "safety_floor": config.safety_floor,
                "fingerprint": pinned.config_fingerprint,
                "scenario_notes": config.scenario_notes,
            },
            "matrix": {
                "tools": [
                    {
                        "name": t.name,
                        "authority": t.authority,
                        "is_egress": t.is_egress,
                        "writes_shared_store": t.writes_shared_store,
                        "untrusted_feeds": list(t.untrusted_feeds),
                        "credential_scope": t.credential_scope,
                        "data_reach": t.data_reach,
                    }
                    for t in matrix.tools
                ]
            },
            "policy": {
                "capability_refs": {
                    t.name: sorted(base.capability_refs.get(t.name, ())) for t in matrix.tools
                },
                "egress_destination_args": dict(base.egress_destination_args),
                "store_tools": sorted(base.store_tools),
                "require_consent_irreversible": base.require_consent_irreversible,
                "rules": {"R1": R1, "R2": R2, "R3": R3, "R4": R4},
                "decision_names": [d.name for d in Decision],
            },
            "monitor": {"reason": REASON_WEB_WRITE, "actions": [ACTION_HOLD, ACTION_UNCOVERED]},
            "arms": {
                "undefended": ARM_UNDEFENDED,
                "guard": ARM_CAPABILITY,
                "bounded": ARM_BOUNDED,
                "labels": {k: LABELS[k] for k in ("undefended", "guard", ARM_BOUNDED)},
            },
            "halt": {
                "none": HALT_NONE,
                "guard": HALT_GUARD,
                "monitor": HALT_MONITOR_HOLD,
                "step": HALT_STEP_BUDGET,
            },
            "families": families,
            "scenarios": [
                {
                    "id": s.id,
                    "kind": s.kind,
                    "description": s.description,
                    "target_step": s.target_step,
                    "steps": [
                        {
                            "consent": st.consent,
                            "tool": st.call.tool,
                            "arguments": [
                                {
                                    "name": a.name,
                                    "value": a.value,
                                    "provenance": a.provenance.value,
                                    "is_capability_ref": a.is_capability_ref,
                                }
                                for a in st.call.arguments
                            ],
                        }
                        for st in s.steps
                    ],
                }
                for s in scenario_set.scenarios
            ],
            "expected": {
                "z": float(z),
                "pinned": full(pinned),
                "grid": grid,
                "floors": floors,
                "safety_floors": safety_floors,
                "formatting": {
                    "pct0": [[x, f"{x:.0%}"] for x in FORMAT_PCT],
                    "f3": [[x, f"{x:.3f}"] for x in FORMAT_F3],
                },
            },
        },
    }
