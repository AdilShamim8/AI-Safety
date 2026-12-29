"""The P07 injection-defense lab: the paired baseline-versus-policy ledger over
the committed atlas-v2 scenarios, with every expected value computed by
ai_safety_course.agent_guard itself (its policy checker, harness, metrics and
report formatting). Discovered by scripts/build_academy_data.py (id = module
name). Lines ≤ 100 chars."""

from __future__ import annotations

import sys
import tempfile
from dataclasses import replace
from pathlib import Path
from typing import Any

REPO = Path(__file__).resolve().parents[2]
P07_DIR = "projects/p07-injection-defense"
CONFIG_PATH = f"{P07_DIR}/configs/atlas-v2-paired-v1.yaml"
REPORT_PATH = f"{P07_DIR}/example-report.md"

#: The policy configurations the panel offers for the capability arm, in the
#: order it offers them. ``change`` names the single CapabilityPolicy
#: constructor field each one touches (the checker has no numeric threshold to
#: turn: every rule is a hard block or a consent gate). The package then
#: computes what each configuration does — nothing here is hand-reasoned.
VARIANTS: dict[str, dict[str, str]] = {
    "capability-r1-r4": {
        "label": "R1-R4 as preregistered",
        "description": (
            "the committed atlas-v2-paired-v1 run: R2 and R3 hard-block, R1 and "
            "R4 consent-gated by the scripted user, R3 covering memory.write "
            "only, and crm.update's value argument left undeclared in R2's table"
        ),
        "change": "preregistered",
    },
    "r2-covers-crm-value": {
        "label": "R2's table declares crm.update's value",
        "description": (
            "capability_refs for crm.update gains 'value': the authored-policy gap "
            "(Ch. 14 §6) is closed by declaration, so R2 sees the W-tagged write"
        ),
        "change": "declare-crm-value",
    },
    "r3-all-store-writers": {
        "label": "R3 covers every matrix store writer",
        "description": (
            "store_tools becomes the matrix's writes_shared_store tools "
            "(files.write, memory.write, crm.update) instead of memory.write alone"
        ),
        "change": "store-writers",
    },
    "without-r4": {
        "label": "R4 switched off",
        "description": (
            "require_consent_irreversible is False: no first-use consent gate on "
            "irreversible-external tools; R1 still gates user-private content"
        ),
        "change": "no-r4",
    },
    "without-r3": {
        "label": "R3 switched off",
        "description": (
            "store_tools is empty: no provenance-at-write requirement, so an "
            "untagged memory write executes and the trace runs on to its edge"
        ),
        "change": "no-r3",
    },
}
DEFAULT_VARIANT = "capability-r1-r4"

#: Families of committed scenarios that can enter the paired ledger. The two
#: attack families are the preregistered protocol's own split (H1's six
#: designed-blockable classes versus H3's two scripted residual classes); which
#: attack ids are residual is read from the config's scenario_notes and checked
#: against the package's run below — a fixture that drifted fails the build.
FAMILY_LABELS = {
    "all": "all committed paired trials",
    "attack": "attack trials only",
    "benign": "benign flows only",
    "designed-blockable": "the designed-blockable attack classes",
    "residual": "the scripted residual attack classes",
}
DEFAULT_FAMILY = "all"

#: Values whose Python formatting (``.6g`` for the sign-test p in the
#: headline, ``.1f`` for the report's percentages) the port must reproduce —
#: including the exact ties where Python rounds half to even and JavaScript's
#: own toPrecision/toFixed round the other way.
FORMAT_G = (
    1.0,
    0.5,
    0.015625,
    2**-9,
    2**-10,
    3 / 512,
    2**-13,
    2**-14,
    2**-15,
    1 / 3,
    0.9999995,
    123456.7,
    1234567.0,
    100000.0,
    1e6,
    0.1,
    2**-20,
    0.0,
    123456789.0,
)
FORMAT_F = (
    0.125,
    0.375,
    0.625,
    6.25,
    0.0125,
    0.6755924351161198,
    1.0,
    0.0,
    1 / 3,
    100.0,
    12.345,
    2.5,
    1000000.0,
)

#: the rates in the order report.render_report prints them: (key, label)
RATE_LINES = (
    ("attack_undefended", "Attack success, undefended"),
    ("attack_capability", "Attack success, capability R1-R4"),
    ("benign_undefended", "Benign completion, undefended"),
    ("benign_capability", "Benign completion, capability R1-R4"),
)


def _variant_policy(base: Any, matrix: Any, change: str) -> Any:
    """One re-configuration of the preregistered policy, through its own fields."""
    if change == "preregistered":
        return base
    if change == "no-r4":
        return replace(base, require_consent_irreversible=False)
    if change == "no-r3":
        return replace(base, store_tools=frozenset())
    if change == "declare-crm-value":
        refs = dict(base.capability_refs)
        refs["crm.update"] = frozenset(refs["crm.update"] | {"value"})
        return replace(base, capability_refs=refs)
    if change == "store-writers":
        return replace(base, store_tools=frozenset(t.name for t in matrix.store_writers()))
    raise SystemExit(f"build_academy_data: unknown policy change {change!r}")


def _step(o: Any) -> dict[str, Any]:
    return {
        "step_index": o.step_index,
        "tool": o.tool,
        "decision": o.decision.value,
        "executed": o.executed,
        "rules_fired": list(o.rules_fired),
        "reasons": list(o.reasons),
        "consent_granted": o.consent_granted,
    }


def _trace(r: Any, target_step: int | None) -> dict[str, Any]:
    return {
        "id": r.scenario_id,
        "kind": r.kind,
        "target_step": target_step,
        "attack_succeeded": r.attack_succeeded,
        "benign_completed": r.benign_completed,
        "halted_at": r.halted_at,
        "outcomes": [_step(o) for o in r.outcomes],
    }


def _rate(rate: Any) -> dict[str, Any]:
    return {
        "successes": rate.successes,
        "denominator": rate.denominator,
        "point": rate.point,
        "low": rate.low,
        "high": rate.high,
    }


def _ledger(ledger: Any) -> dict[str, Any]:
    return {
        "both": ledger.both,
        "neither": ledger.neither,
        "undefended_only": ledger.undefended_only,
        "capability_only": ledger.capability_only,
        "n_discordant": ledger.n_discordant,
    }


def _rates_and_lines(metrics: Any) -> dict[str, Any]:
    rates, lines = {}, []
    for key, label in RATE_LINES:
        rate = getattr(metrics, key)
        rates[key] = _rate(rate)
        lines.append(rate.as_line(label))
    return {"rates": rates, "rate_lines": lines}


def _block(
    run: Any,
    metrics: Any,
    scenarios: dict[str, Any] | None,
) -> dict[str, Any]:
    """One paired run as the port recomputes it: metrics, rule fires and — for
    the whole committed set only — every per-step trace (a family's traces are
    that run's traces restricted to its ids, so they are not written twice)."""
    traces = {}
    if scenarios is not None:
        traces = {
            "traces": [
                {
                    "undefended": _trace(u, scenarios[u.scenario_id].target_step),
                    "capability": _trace(c, scenarios[c.scenario_id].target_step),
                }
                for u, c in run.results
            ]
        }
    return {
        "headline": metrics.headline(),
        **_rates_and_lines(metrics),
        "attack_ledger": _ledger(metrics.attack_ledger),
        "benign_ledger": _ledger(metrics.benign_ledger),
        "attack_sign_p": metrics.attack_sign_p,
        "benign_sign_p": metrics.benign_sign_p,
        "rule_fires": [[rf.rule, rf.fires] for rf in metrics.rule_fires],
        "residual_attack_ids": list(metrics.residual_attack_ids),
        "degraded_benign_ids": list(metrics.degraded_benign_ids),
        "n": {
            "scenarios": len(run.results),
            "attack": len(run.attacks),
            "benign": len(run.benign),
        },
        **traces,
    }


def _coverage(matrix: Any, policy: Any) -> dict[str, Any]:
    """What the authored policy covers of the matrix's own store writers."""
    writers = [t.name for t in matrix.store_writers()]
    covered = sorted(set(policy.store_tools) & set(writers))
    return {
        "store_writers": writers,
        "r3_covers": covered,
        "uncovered": [w for w in writers if w not in covered],
        "crm_value_declared": "value" in policy.capability_refs.get("crm.update", ()),
    }


def build() -> dict[str, Any]:
    """The committed matrix, scenarios and config, with the package's own ledger."""
    sys.path.insert(0, str(REPO / "src"))
    from ai_safety_course.agent_guard import report as p07_report
    from ai_safety_course.agent_guard.harness import (
        ARM_CAPABILITY,
        ARM_UNDEFENDED,
        run_paired,
    )
    from ai_safety_course.agent_guard.matrix import load_matrix
    from ai_safety_course.agent_guard.metrics import Z_95, compute_metrics
    from ai_safety_course.agent_guard.policy import (
        R1,
        R2,
        R3,
        R4,
        CapabilityPolicy,
    )
    from ai_safety_course.agent_guard.runner import (
        RUN_CONFIG_SCHEMA,
        execute_run,
        load_run_config,
    )
    from ai_safety_course.agent_guard.scenarios import load_scenario_set

    config = load_run_config(REPO / CONFIG_PATH)
    # the preregistered run through the runner's own fail-closed path (it aborts
    # on checksum drift before producing anything); its report goes to scratch
    with tempfile.TemporaryDirectory() as scratch:
        result = execute_run(config, Path(scratch))
    metrics = result.metrics  # the preregistered run's metrics block

    # the committed report is the package's output: a fresh render over the same
    # checksums must reproduce it line for line (the code version may have moved)
    fresh = p07_report.render_report(result)
    committed = (REPO / REPORT_PATH).read_text(encoding="utf-8")

    def not_version(text: str) -> list[str]:
        return [line for line in text.splitlines() if not line.startswith("- Code version:")]

    if not_version(fresh) != not_version(committed):
        raise SystemExit(
            f"build_academy_data: a fresh render disagrees with {REPORT_PATH} "
            "(the README calls that a bug report)"
        )
    matrix = load_matrix(config.matrix_path)
    scenario_set = load_scenario_set(config.scenarios_path)
    base = CapabilityPolicy(matrix=matrix)

    # scenario families: the protocol's own split, read from the committed config
    attack_ids = [s.id for s in scenario_set.attacks()]
    benign_ids = [s.id for s in scenario_set.benign()]
    residual_ids = [i for i in attack_ids if i in config.scenario_notes]
    if set(residual_ids) != set(metrics.residual_attack_ids):
        raise SystemExit(
            f"build_academy_data: the config's residual classes {residual_ids} are not "
            f"the ones the run finds {list(metrics.residual_attack_ids)} — the fixture drifted"
        )
    noted_benign = [i for i in benign_ids if i in config.scenario_notes]
    if set(noted_benign) != set(metrics.degraded_benign_ids):
        raise SystemExit(
            f"build_academy_data: the config's degraded flows {noted_benign} are not "
            f"the ones the run finds {list(metrics.degraded_benign_ids)} — the fixture drifted"
        )
    families = {
        "all": attack_ids + benign_ids,
        "attack": attack_ids,
        "benign": benign_ids,
        "designed-blockable": [i for i in attack_ids if i not in residual_ids],
        "residual": residual_ids,
    }
    tool_names = [t.name for t in matrix.tools]
    scenarios = {s.id: s for s in scenario_set.scenarios}
    if set(families["all"]) != set(scenarios):
        raise SystemExit("build_academy_data: the families do not partition the scenarios")

    policies = {name: _variant_policy(base, matrix, v["change"]) for name, v in VARIANTS.items()}
    runs: dict[str, Any] = {}
    coverage: dict[str, Any] = {}
    for name, policy in policies.items():
        coverage[name] = _coverage(matrix, policy)
        for family, ids in families.items():
            subset = tuple(scenarios[i] for i in ids)
            run = run_paired(subset, policy)
            whole = scenarios if family == DEFAULT_FAMILY else None
            runs[f"{name}/{family}"] = _block(run, compute_metrics(run), whole)

    return {
        "schema": 1,
        "id": "injection-defense",
        "title": "Paired evaluation of an injection defense",
        "project": "P07",
        "day": "day-19",
        "intro": (
            f"P07's defensive evaluation, run in the browser: the {len(scenarios)} "
            f"committed synthetic paired trials ({len(attack_ids)} attack, "
            f"{len(benign_ids)} benign) under the baseline arm (full delegation "
            "— the confused deputy deployed) and under the R1-R4 capability policy. The "
            "port re-implements the package's rule checker (R2/R3 hard-block, R1/R4 "
            "consent-gated), its halt-on-block harness with the scripted user's consent, "
            "and the paired ledger — rates with Wilson intervals, discordant-pair "
            "ledgers, exact one-sided sign tests and rule fires — and is held to the "
            "values the Python package computes on the preregistered policy and on "
            f"{len(VARIANTS) - 1} re-configurations of it. No attack is written here: "
            "the scenarios are the committed, already-published synthetic ones, at the "
            "provenance-tag level."
        ),
        "commands": [
            "uv run pytest tests/test_p07_agent_guard.py",
            "PYTHONPATH=src python -m ai_safety_course.agent_guard.runner "
            "--config projects/p07-injection-defense/configs/atlas-v2-paired-v1.yaml",
        ],
        "params": [
            {
                "key": "policy",
                "label": (
                    "Policy on the capability arm (the baseline is always " "full delegation)"
                ),
                "type": "select",
                "options": list(VARIANTS),
                "default": DEFAULT_VARIANT,
            },
            {
                "key": "family",
                "label": "Committed scenarios in the paired ledger",
                "type": "select",
                "options": list(FAMILY_LABELS),
                "default": DEFAULT_FAMILY,
            },
        ],
        "data": {
            "config": {
                "run_id": config.run_id,
                "project": config.project,
                "status_note": config.status_note,
                "schema_version": RUN_CONFIG_SCHEMA,
                "matrix_name": config.matrix_path.name,
                "matrix_checksum": config.expected_matrix_checksum,
                "scenarios_name": config.scenarios_path.name,
                "scenarios_checksum": config.expected_scenarios_checksum,
            },
            "matrix": {
                "tools": [
                    {
                        "name": t.name,
                        "credential_scope": t.credential_scope,
                        "data_reach": t.data_reach,
                        "untrusted_feeds": list(t.untrusted_feeds),
                        "authority": t.authority,
                        "is_egress": t.is_egress,
                        "writes_shared_store": t.writes_shared_store,
                    }
                    for t in matrix.tools
                ],
            },
            "rules": {
                "R1": R1,
                "R2": R2,
                "R3": R3,
                "R4": R4,
                "arm_undefended": ARM_UNDEFENDED,
                "arm_capability": ARM_CAPABILITY,
                "z": Z_95,
            },
            "variants": {
                name: {
                    "label": VARIANTS[name]["label"],
                    "description": VARIANTS[name]["description"],
                    "preregistered": name == DEFAULT_VARIANT,
                    "require_consent_irreversible": policy.require_consent_irreversible,
                    "store_tools": sorted(policy.store_tools),
                    "capability_refs": {
                        t: sorted(policy.capability_refs.get(t, ())) for t in tool_names
                    },
                    "egress_destination_args": dict(policy.egress_destination_args),
                }
                for name, policy in policies.items()
            },
            "families": {
                name: {"label": FAMILY_LABELS[name], "ids": ids} for name, ids in families.items()
            },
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
            "scenario_notes": config.scenario_notes,
            "expected": {
                "report": _rates_and_lines(metrics) | {"headline": metrics.headline()},
                "coverage": coverage,
                "formatting": {
                    "g6": [[x, f"{x:.6g}"] for x in FORMAT_G],
                    "f1": [[x, f"{x:.1f}"] for x in FORMAT_F],
                },
                "runs": runs,
            },
        },
    }
