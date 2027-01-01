"""The live-verification command a handoff records must be the script's real
interface. Session 18's handoff recorded `scripts/live_flows.py --target
production`; the script has no `--target` and exits 2 on it, so a maintainer
following the handoff got an argparse error instead of a verification
(S19-A3)."""

from __future__ import annotations

import re
import subprocess
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
SCRIPT = REPO_ROOT / "scripts" / "live_flows.py"


def test_no_planning_document_records_the_dead_target_flag() -> None:
    offenders = [
        p.relative_to(REPO_ROOT)
        for p in (REPO_ROOT / "planning").glob("*.md")
        if "live_flows.py --target" in p.read_text(encoding="utf-8")
    ]
    assert not offenders, offenders


def test_every_recorded_live_flows_command_names_flags_the_script_accepts() -> None:
    text = (REPO_ROOT / "planning" / "STATUS.md").read_text(encoding="utf-8")
    commands = re.findall(r"scripts/live_flows\.py[^`\n]*", text)
    assert commands, "STATUS.md records no live-verification command"
    help_text = subprocess.run(
        [sys.executable, str(SCRIPT), "--help"], capture_output=True, text=True, check=True
    ).stdout
    for command in commands:
        for flag in re.findall(r"(--[\w-]+)", command):
            assert flag in help_text, (flag, command)
