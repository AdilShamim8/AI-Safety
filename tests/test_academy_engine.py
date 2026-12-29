"""Academy engine: the Node-driven headless tests under academy/tests/.

The engine's classic scripts are loaded into a `vm` sandbox with a fake
`localStorage` and tested with Node's built-in runner. Node is preinstalled
on the CI runner; where it is absent this test skips cleanly (one collected
test either way, so the suite-size pins stay environment-canonical — the
session-15 lesson in AGENTS.md).
"""

from __future__ import annotations

import shutil
import subprocess
from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parents[1]
TESTS = REPO / "academy" / "tests"


def _node() -> str | None:
    return shutil.which("node")


def test_engine_suite_green() -> None:
    node = _node()
    if node is None:
        pytest.skip("node not available: the Academy engine tests are JS-only")
    files = sorted(str(p) for p in TESTS.glob("*.test.mjs"))
    assert files, "academy/tests has no *.test.mjs files"
    proc = subprocess.run(
        [node, "--test", "--test-reporter=tap", *files],
        capture_output=True,
        text=True,
        cwd=REPO,
        timeout=600,
    )
    assert (
        proc.returncode == 0
    ), f"node --test exited {proc.returncode}\n{proc.stdout[-4000:]}\n{proc.stderr[-2000:]}"
    # the runner's own tally must agree with what it printed as ok/not ok
    lines = proc.stdout.splitlines()
    ok = sum(1 for line in lines if line.startswith("ok "))
    not_ok = sum(1 for line in lines if line.startswith("not ok "))
    assert not_ok == 0, f"{not_ok} failing Node tests"
    assert (
        ok >= 44
    ), f"only {ok} Node tests ran (15 core + 7 scheduler + 6 grading + 8 mastery + 8 select)"
