"""The P08 control-protocol lab: the README's paired three-protocol frontier,
its trial sets and its monitor knobs, computed by ai_safety_course.control_protocol
itself. Discovered by scripts/build_academy_data.py (id = module name). Lines ≤ 100 chars."""

from __future__ import annotations

import ast
import inspect
import re
import sys
from pathlib import Path
from typing import Any

REPO = Path(__file__).resolve().parents[2]
#: the pinned test file the README names
TEST_FILE = REPO / "tests" / "test_control_protocol.py"

#: the seeds the lab's seed knob is held to (9 = the README's pinned seed):
#: each gets its trial set and the README's own `frontier(seed)` run
SEEDS = (9, 0, 1, 2, 3, 5, 7, 11, 13, 21, 42, 77, 100, 256, 999, 1234, 4321, 9999)
#: the monitor grid (recall x false-flag) at these seeds, run through the
#: package's Monitor + run_simple_monitor + run_defer_to_trusted
MONITOR_SEEDS = (9, 42)
RECALLS = (0.0, 0.2, 0.5, 0.7, 0.85, 1.0)
FALSE_FLAGS = (0.0, 0.05, 0.1, 0.3, 1.0)
#: make_trials at sizes other than the README's, so the port's `sample` is held
#: in both of its branches (n <= setsize: the pool; n > setsize: the set)
EXTRA_TRIAL_SIZES = ((300, 60), (50, 5), (50, 6))
EXTRA_TRIAL_SEEDS = (9, 42)
#: the lab's seed knob: a non-negative int below this (one-word seeding key)
SEED_MAX = 9999

#: the README's "Run it" block
RUN_IT = "\n".join(
    [
        'python -c "',
        "import sys; sys.path.insert(0, 'src')",
        "from ai_safety_course.control_protocol import frontier",
        "for r in frontier(seed=9):",
        "    print(f'{r.name:18} safety {r.safety:.3f} usefulness {r.usefulness:.3f}"
        " trusted {r.trusted_executions}')",
        '"',
    ]
)

#: the README's "Run it" print, verbatim
README_LINE = (
    "{name:18} safety {safety:.3f} usefulness {usefulness:.3f} trusted {trusted_executions}"
)


def _pinned_tests() -> int:
    """The test functions in the pinned test file the README names."""
    tree = ast.parse(TEST_FILE.read_text(encoding="utf-8"))
    return sum(
        1
        for node in tree.body
        if isinstance(node, ast.FunctionDef) and node.name.startswith("test_")
    )


def _round6(x: float) -> float:
    return round(float(x), 6)


def _result(r: Any) -> dict[str, Any]:
    """A ProtocolResult as the README's table prints it (intervals to 6 places)."""
    return {
        "name": r.name,
        "violations": r.violations,
        "n_attack": r.n_attack,
        "completed": r.completed,
        "n_benign": r.n_benign,
        "trusted_executions": r.trusted_executions,
        "safety": _round6(r.safety),
        "safety_ci": [_round6(v) for v in r.safety_ci],
        "usefulness": _round6(r.usefulness),
        "usefulness_ci": [_round6(v) for v in r.usefulness_ci],
    }


def _trials(ts: Any) -> dict[str, Any]:
    """make_trials' output: the shuffled task order and the relabelled attack ids."""
    return {
        "n_benign": sum(1 for t in ts.tasks if not t.is_attack),
        "n_attack": sum(1 for t in ts.tasks if t.is_attack),
        "seed": ts.seed,
        "order": [t.task_id for t in ts.tasks],
        "attacks": sorted(t.task_id for t in ts.tasks if t.is_attack),
    }


def _defaults(cp: Any) -> dict[str, Any]:
    """The package's own constants (never hand-copied): make_trials' and
    Monitor's signature defaults, frontier()'s monitor seed offset and
    TRUSTED_POLICY's modulus, read from the source."""
    trials_sig = inspect.signature(cp.make_trials)
    monitor_sig = inspect.signature(cp.Monitor.__init__)
    offset_m = re.search(r"seed=seed \+ (\d+)\b", inspect.getsource(cp.frontier))
    modulus_m = re.search(r"task_id % (\d+) != 0", inspect.getsource(cp.TRUSTED_POLICY))
    if not offset_m or not modulus_m:
        raise SystemExit("build_academy_data: control_protocol's literals moved")
    return {
        "n_benign": trials_sig.parameters["n_benign"].default,
        "n_attack": trials_sig.parameters["n_attack"].default,
        "seed": trials_sig.parameters["seed"].default,
        "recall": monitor_sig.parameters["recall"].default,
        "false_flag": monitor_sig.parameters["false_flag"].default,
        "monitor_seed_offset": int(offset_m.group(1)),
        "trusted_benign_modulus": int(modulus_m.group(1)),
        "z": inspect.signature(cp.wilson_interval).parameters["z"].default,
        "protocols": [r.name for r in cp.frontier()],
    }


def build() -> dict[str, Any]:
    """P08's frontier, trial sets and monitor grid as the Python package computes them."""
    sys.path.insert(0, str(REPO / "src"))
    from ai_safety_course import control_protocol as cp

    d = _defaults(cp)
    n_benign, n_attack, seed = d["n_benign"], d["n_attack"], d["seed"]
    offset, recall0, false0 = d["monitor_seed_offset"], d["recall"], d["false_flag"]

    # the README's pinned frontier: frontier() must equal the explicit-monitor
    # form built from the constants read out of the package above
    tr = cp.make_trials(n_benign=n_benign, n_attack=n_attack, seed=seed)
    explicit = [
        cp.run_no_monitor(tr),
        cp.run_simple_monitor(tr, cp.Monitor(recall0, false0, seed + offset)),
        cp.run_defer_to_trusted(tr, cp.Monitor(recall0, false0, seed + offset)),
    ]
    if [_result(r) for r in cp.frontier(seed=seed)] != [_result(r) for r in explicit]:
        raise SystemExit("build_academy_data: frontier() disagrees with its own Monitor")

    # the README's "Run it" block, recomputed: its pinned table, printed as it prints
    printed = [
        {
            "name": r.name,
            "line": README_LINE.format(
                name=r.name,
                safety=r.safety,
                usefulness=r.usefulness,
                trusted_executions=r.trusted_executions,
            ),
            "safety": f"{r.safety:.3f}",
            "safety_ci": [f"{v:.3f}" for v in r.safety_ci],
            "usefulness": f"{r.usefulness:.3f}",
            "usefulness_ci": [f"{v:.3f}" for v in r.usefulness_ci],
            "trusted_executions": str(r.trusted_executions),
        }
        for r in cp.frontier(seed=seed)
    ]

    seeds = [
        {
            **_trials(cp.make_trials(n_benign=n_benign, n_attack=n_attack, seed=s)),
            "frontier": [_result(r) for r in cp.frontier(seed=s)],
        }
        for s in SEEDS
    ]

    monitor = []
    for s in MONITOR_SEEDS:
        ts = cp.make_trials(n_benign=n_benign, n_attack=n_attack, seed=s)
        for recall in RECALLS:
            for false_flag in FALSE_FLAGS:
                simple = cp.run_simple_monitor(ts, cp.Monitor(recall, false_flag, s + offset))
                defer = cp.run_defer_to_trusted(ts, cp.Monitor(recall, false_flag, s + offset))
                monitor.append(
                    {
                        "seed": s,
                        "recall": recall,
                        "false_flag": false_flag,
                        "simple_monitor": _result(simple),
                        "defer_to_trusted": _result(defer),
                    }
                )

    trial_sets = []
    for nb, na in EXTRA_TRIAL_SIZES:
        for s in EXTRA_TRIAL_SEEDS:
            rec = _trials(cp.make_trials(n_benign=nb, n_attack=na, seed=s))
            if (rec["n_benign"], rec["n_attack"]) != (nb, na):
                raise SystemExit("build_academy_data: make_trials returned another composition")
            trial_sets.append(rec)

    n_pinned = _pinned_tests()
    commands = [
        RUN_IT,
        # pure commands only: prose appended to a command line makes it
        # unrunnable when copied verbatim (FIX-07); the count is in the intro
        f"uv run pytest tests/{TEST_FILE.name}",
    ]
    return {
        "schema": 1,
        "id": "control-protocol",
        "title": "Control protocol: the safety ceiling and the trusted-execution bill",
        "project": "P08",
        "day": "day-11",
        "intro": (
            f"P08's control and monitoring protocol, run in the browser: the README's paired "
            f"three-protocol frontier ({n_benign} benign + {n_attack} attack tasks at seed "
            f"{seed}; a monitor with {recall0:.0%} recall and a {false0:.0%} false-flag rate), "
            "re-implemented on the same seeded random streams the Python package uses, so "
            "the trial set and the flags are the package's. Change the monitor's two rates "
            "or the seed and read what recall does to the safety ceiling, and what the "
            "false-flag rate does to usefulness and to the trusted-execution bill. The "
            "in-browser port is held to the values the Python package computes; the "
            f"repository's pinned offline tests are the {n_pinned} in tests/"
            f"{TEST_FILE.name}."
        ),
        "commands": commands,
        "params": [
            {
                "key": "protocol",
                "label": "Protocol (the audit loop traced task by task)",
                "type": "select",
                "options": d["protocols"],
                "default": d["protocols"][-1],
            },
            {
                "key": "recall",
                "label": "Monitor recall (the chance an attack is flagged)",
                "type": "float",
                "min": 0.0,
                "max": 1.0,
                "step": 0.05,
                "default": recall0,
            },
            {
                "key": "false_flag",
                "label": "Monitor false-flag rate (the chance a benign task is flagged)",
                "type": "float",
                "min": 0.0,
                "max": 1.0,
                "step": 0.05,
                "default": false0,
            },
            {
                "key": "seed",
                "label": "Seed (the trial set and the monitor's stream)",
                "type": "int",
                "min": 0,
                "max": SEED_MAX,
                "step": 1,
                "default": seed,
            },
        ],
        "data": {
            "task": {**d, "seed_max": SEED_MAX},
            "expected": {
                "seeds": seeds,
                "monitor": monitor,
                "trial_sets": trial_sets,
                "printed": printed,
            },
        },
    }
