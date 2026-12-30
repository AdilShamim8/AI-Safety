"""The repair coverage inventory is generated from git's index: a class that
appears, a generator that lands, or a path that moves must show up there. A
hand-edited or stale inventory fails."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO_ROOT / "scripts"))


def test_repair_coverage_inventory_is_fresh() -> None:
    run = subprocess.run(
        [sys.executable, str(REPO_ROOT / "scripts" / "repair_coverage.py"), "--check"],
        cwd=REPO_ROOT,
        capture_output=True,
        text=True,
        timeout=120,
    )
    assert run.returncode == 0, run.stdout + run.stderr
