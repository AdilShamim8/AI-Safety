"""The JavaScript lint gate (development-only tooling, exact pins in
package.json). It runs ESLint with `no-undef` over the shipped classic scripts
and the Node tests: with no build step, an undeclared identifier is a
ReferenceError waiting for a click (on the baseline, interview.js:46 — Start
did nothing in Interview Preparation). A missing install is a failure with
instructions, not a skip.
"""

from __future__ import annotations

import json
import re
import subprocess
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
ESLINT = REPO_ROOT / "node_modules" / "eslint" / "bin" / "eslint.js"


def test_javascript_lint_is_pinned() -> None:
    package = json.loads((REPO_ROOT / "package.json").read_text(encoding="utf-8"))
    deps = package.get("devDependencies", {})
    assert deps, "package.json must declare the lint tools"
    loose = [f"{k}@{v}" for k, v in deps.items() if not re.fullmatch(r"\d+\.\d+\.\d+", str(v))]
    assert not loose, f"dev tools must be pinned exactly (ADR-0002): {loose}"
    assert "dependencies" not in package, "the shipped app stays dependency-free; dev tools only"
    assert (REPO_ROOT / "package-lock.json").exists(), "the lockfile is committed"


def test_javascript_lint_passes() -> None:
    if not ESLINT.exists():
        raise AssertionError(
            "ESLint is not installed (run `npm ci`) — the JavaScript lint gate did not run"
        )
    run = subprocess.run(
        ["node", str(ESLINT), "--max-warnings", "0", "academy/js", "academy/tests"],
        cwd=REPO_ROOT,
        capture_output=True,
        text=True,
        timeout=300,
    )
    assert run.returncode == 0, (run.stdout[-4000:] + run.stderr[-2000:]) or "no output"
