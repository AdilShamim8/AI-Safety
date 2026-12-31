"""The CI workflow carries the Academy's gates as named steps: the JavaScript
lint, the real-browser tests (Chromium), the Academy validator and the three
ratcheted reports. Each was added after a defect that the default `pytest`
step alone did not catch fast enough to see (session 17).

The job's runner is pinned too: `ubuntu-latest` moved to Ubuntu 26.04 the day
the owner merged pull request #7, the pinned Playwright does not name it, and
every step after the Chromium install was skipped."""

from __future__ import annotations

import re
from importlib.metadata import version
from pathlib import Path

import playwright
import yaml

WORKFLOW = Path(__file__).resolve().parents[1] / ".github" / "workflows" / "ci.yml"
# step name → a fragment of its run command
PINS = {
    "JavaScript lint": "npm run lint",
    "Install Chromium for the browser tests": "playwright install",
    "Academy data validation": "scripts/validate_academy.py",
    "Item audit": "scripts/audit_items.py --check",
    "Reachability": "scripts/audit_reachability.py --check",
    "Provenance manifest": "scripts/provenance_manifest.py --check",
    "Data kinds": "scripts/build_data_kinds.py --check",
    "Tutor sessions": "scripts/tutor_session_check.py",
    "Distractor batches": "scripts/apply_distractors.py --check-all",
    "Traceability map": "scripts/build_traceability.py --check",
    "Repository validation": "scripts/validate_repo.py",
    "Missing-values audit": "scripts/audit_missing.py",
    "Tests": "uv run pytest",
}


def steps() -> list[tuple[str, str]]:
    doc = yaml.safe_load(WORKFLOW.read_text(encoding="utf-8"))
    return [(s.get("name", ""), s.get("run", "")) for s in doc["jobs"]["checks"]["steps"]]


def test_every_gate_is_a_named_step() -> None:
    found = steps()
    for name, command in PINS.items():
        hit = [(n, c) for n, c in found if n.startswith(name)]
        assert hit, f"no step named {name!r}"
        assert any(command in c for _n, c in hit), (name, hit)


def test_the_reports_are_checked_before_the_test_suite() -> None:
    """The ratcheted reports fail fast and name the form or the concept; the
    suite runs after them and runs them again through their own tests."""
    names = [n for n, _c in steps()]

    def at(prefix: str) -> int:
        return next(i for i, n in enumerate(names) if n.startswith(prefix))

    reports = at("Item audit")
    assert at("Reachability") == reports + 1
    assert at("Provenance manifest") == reports + 2
    assert at("Data kinds") == reports + 3
    assert at("Tutor sessions") == reports + 4
    assert at("Distractor batches") == reports + 5
    assert at("Traceability map") == reports + 6
    assert reports < at("Tests")
    assert at("JavaScript lint") < at("Tests")
    assert at("Install Chromium for the browser tests") < at("Tests")


def test_the_runner_is_an_ubuntu_the_pinned_playwright_names() -> None:
    """`ubuntu-latest` moved to Ubuntu 26.04 on 2026-12-30, the day the owner
    merged pull request #7: Playwright 1.57.0 names Ubuntu up to 24.04, so the
    Chromium install failed in one second and every later step was skipped
    (both runs of 2026-12-30: the pull request's and its merge's) — on `main`
    nothing after the install steps has run.
    The runner is an explicit LTS label, and Playwright's own registry must
    name it, so the pin and a Playwright upgrade move together or this fails."""
    doc = yaml.safe_load(WORKFLOW.read_text(encoding="utf-8"))
    runner = doc["jobs"]["checks"]["runs-on"]
    m = re.fullmatch(r"ubuntu-(\d\d\.\d\d)", runner)
    assert m, f"{runner!r} is not an explicit Ubuntu LTS label; a moving label broke main"
    registry = Path(playwright.__file__).parent / "driver/package/lib/server/registry/index.js"
    named = set(
        re.findall(
            r'"ubuntu(\d\d\.\d\d)-x64": "builds/chromium/%s/chromium-linux\.zip"',
            registry.read_text(encoding="utf-8"),
        )
    )
    assert named, "Playwright's registry no longer lists its Chromium builds this way"
    lts = m.group(1)
    supported = ", ".join(sorted(named))
    assert lts in named, f"Playwright {version('playwright')} names Ubuntu {supported}, not {lts}"
