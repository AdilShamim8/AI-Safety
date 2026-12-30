"""The repair coverage inventory is generated from git's index: a class that
appears, a generator that lands, or a path that moves must show up there. A
hand-edited or stale inventory fails."""

from __future__ import annotations

import os
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO_ROOT / "scripts"))

import repair_coverage  # noqa: E402


def test_repair_coverage_inventory_is_fresh() -> None:
    run = subprocess.run(
        [sys.executable, str(REPO_ROOT / "scripts" / "repair_coverage.py"), "--check"],
        cwd=REPO_ROOT,
        capture_output=True,
        text=True,
        timeout=120,
    )
    assert run.returncode == 0, run.stdout + run.stderr


def test_an_untracked_symlink_is_not_a_path_of_the_tree() -> None:
    """The unit driver links .venv and node_modules into its clean worktree, and
    git's directory-only ignore patterns do not match a link: two "root files" of
    4,096 bytes each were counted, and the committed inventory was stale on every
    clean checkout (CI run 52764626961) while fresh wherever the links are."""
    link = REPO_ROOT / "link-for-the-test"
    os.symlink(REPO_ROOT / ".venv", link)
    try:
        others = subprocess.run(
            ["git", "ls-files", "--others", "--exclude-standard"],
            cwd=REPO_ROOT,
            capture_output=True,
            text=True,
        ).stdout.splitlines()
        assert "link-for-the-test" in others  # untracked and un-ignored: the trap
        assert "link-for-the-test" not in repair_coverage.paths()
    finally:
        link.unlink()
