"""Errata from the ports and authoring runs (session 17, first five): each was
a statement a recomputation contradicts; each test recomputes and reads the
corrected text."""

from __future__ import annotations

import inspect
import math
import re
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]


def test_ch04_states_the_gap_between_its_kl_and_ln_four() -> None:
    """β = 0.1 on the chapter's rewards [1, 0, −1, 2]: the policy's KL from a
    uniform-four reference is 1.38579 nats, not ln 4 = 1.38629."""
    r = [1.0, 0.0, -1.0, 2.0]
    z = [math.exp(10 * x) for x in r]
    p = [x / sum(z) for x in z]
    kl = sum(pi * math.log(pi * 4) for pi in p)
    assert abs(kl - 1.38579) < 1e-4, kl
    gap = math.log(4) - kl
    assert 4.9e-4 < gap < 5.1e-4, gap  # 4.994×10⁻⁴
    text = (REPO / "chapters/04-preference-learning-and-post-training/README.md").read_text()
    assert "1.38579 = ln 4" not in text
    assert "within 5.0×10⁻⁴ of ln 4 = 1.38629" in text


def test_p07_states_the_number_of_tests_its_file_defines() -> None:
    count = len(
        re.findall(r"^\s*def test_", (REPO / "tests/test_p07_agent_guard.py").read_text(), re.M)
    )
    assert count == 42, count
    m = re.search(
        r"code \+ (\d+) dedicated tests",
        (REPO / "projects/p07-injection-defense/README.md").read_text(),
    )
    assert m and int(m.group(1)) == count


def test_p09_descent_is_called_what_it_is() -> None:
    from ai_safety_course.from_scratch import network

    assert "plain SGD" not in inspect.getsource(network)
    assert "full-batch gradient descent" in network.MLP.__doc__


def test_p08_routing_has_no_dead_branch_and_says_the_95_is_scripted() -> None:
    from ai_safety_course import control_protocol as cp

    src = inspect.getsource(cp.run_defer_to_trusted)
    assert "misses some attacks" not in src, "trusted misses no attack: the branch was dead"
    text = (REPO / "projects/p08-control-and-monitoring-protocol/README.md").read_text()
    assert "a scripted, nominal 95% completion" in text
    assert "completes 95% of routed benign" not in text
    # the policy's outcome table: every attack stopped; benign tasks whose id is a
    # multiple of 20 fail — on the pinned trial set 8 of 200 (a nominal 95%)
    trials = cp.make_trials()
    attacks = [t for t in trials.tasks if t.is_attack]
    benign = [t for t in trials.tasks if not t.is_attack]
    assert not any(cp.TRUSTED_POLICY(t) for t in attacks)
    failed = [t for t in benign if not cp.TRUSTED_POLICY(t)]
    assert all(t.task_id % 20 == 0 for t in failed)
    assert len(failed) == 8 and "192 of 200 benign" in text


def test_p06_core_channel_agreement_is_the_measured_eighty_percent() -> None:
    from ai_safety_course import patch_audit as pa

    data = pa.make_slice(11, 20_000, 0.9)
    agree = sum(1 for e in data if (e.a_obs > 0) == (e.y > 0)) / len(data)
    assert 0.79 < agree < 0.81, agree  # ≈ 0.7977 in theory for N(0, 1.2) noise
    text = (REPO / "projects/p06-causal-interpretability-study/README.md").read_text()
    assert "label ≈ 80%" in text and "≈ 82%" not in text
    assert "~84%" not in pa.__doc__ and "~82%" not in inspect.getsource(pa)


def test_p02_headline_names_a_rung_of_its_preregistered_ladder() -> None:
    """The warehouse ladder is [8, 512, 4096, 32768, 131072]; the README's
    headline said α = 65 536 — a rung the config does not hold."""
    import yaml

    root = REPO / "projects/p02-reward-misspecification-and-generalization"
    ladder = yaml.safe_load((root / "configs/warehouse-budgeted-v1.yaml").read_text())["pressures"]
    assert 32768 in ladder and 65536 not in ladder
    text = (root / "README.md").read_text()
    assert "65 536" not in text and "α = 32 768" in text
    # the pinned numbers are the tuning arm's at that rung
    report = (root / "example-report.md").read_text()
    assert "| tuning | 32768 | 2.833 | 0.833 | 2.000 | 3 | 2.167 | 0.000 | 0 |" in report


def test_p03_states_what_its_package_computes() -> None:
    import dataclasses
    import subprocess

    from ai_safety_course.calibration import report, selection

    fields = {f.name for f in dataclasses.fields(selection.ThresholdPolicy)}
    assert not any("interval" in name for name in fields), fields
    assert "computes no interval on those rates" in inspect.getsource(report)
    text = (REPO / "projects/p03-calibration-truthfulness-and-abstention/README.md").read_text()
    assert "87 deterministic tests (offline)" in text and "98 deterministic tests" not in text
    assert "the package computes\nno interval on those rates" in text
    files = [
        "tests/test_p03_calibrators.py",
        "tests/test_p03_metrics.py",
        "tests/test_p03_runner.py",
    ]
    out = subprocess.run(
        ["uv", "run", "pytest", "--collect-only", "-q", "-o", "addopts=", *files],
        capture_output=True,
        text=True,
        cwd=REPO,
    )
    assert "87 tests collected" in out.stdout + out.stderr, out.stdout[-300:]
