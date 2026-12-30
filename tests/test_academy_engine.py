"""Academy engine: the Node-driven headless tests under academy/tests/.

The engine's classic scripts are loaded into a `vm` sandbox with a fake
`localStorage` and tested with Node's built-in runner. Node is preinstalled
on the CI runner; where it is absent this test skips cleanly (one collected
test either way, so the suite-size pins stay environment-canonical — the
session-15 lesson in AGENTS.md).
"""

from __future__ import annotations

import re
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
    assert ok >= 132, (
        f"only {ok} Node tests ran (15 core + 7 scheduler + 6 grading + 9 mastery "
        "+ 8 select + 7 activity + 56 lab parity + 3 diagnostic + 4 checkpoint "
        "+ 3 families + 4 items + 4 pools + 4 ladder + 2 checkpoint forms)"
    )
    # the README's count is the runner's count: a pinned phrase no instrument
    # read went stale once (session 17, four tests landed, the phrase did not move)
    readme = (REPO / "academy" / "README.md").read_text()
    stated = re.search(r"\((\d+) headless Node tests through the pytest wrapper\)", readme)
    assert stated, "academy/README.md no longer states the Node count in the pinned phrase"
    assert (
        int(stated.group(1)) == ok
    ), f"academy/README.md states {stated.group(1)} Node tests; {ok} ran"


def test_every_academy_script_parses() -> None:
    """`node --check` over every classic script: the engine suite only loads the
    core files, so a syntax error in a view slipped past it once (session 16)."""
    node = _node()
    if node is None:
        pytest.skip("node not available")
    files = sorted(str(p) for p in (REPO / "academy" / "js").rglob("*.js"))
    assert len(files) >= 10, files
    for f in files:
        proc = subprocess.run([node, "--check", f], capture_output=True, text=True, cwd=REPO)
        assert proc.returncode == 0, f"{f}: {proc.stderr[-800:]}"


def test_shell_html_is_self_contained_and_accessible() -> None:
    """index.html must load only local files, carry a lang, a skip link and a
    live region, and never pull a script or stylesheet from the network."""
    html = (REPO / "academy" / "index.html").read_text(encoding="utf-8")
    assert '<html lang="en">' in html
    assert 'name="viewport"' in html
    assert 'aria-live="polite"' in html
    assert 'class="skip"' in html
    assert "{{" not in html and "{%" not in html
    assert "<img" not in html
    srcs = re.findall(r'<script src="([^"]+)"', html) + re.findall(r'<link href="([^"]+)"', html)
    assert srcs, "no local scripts"
    for src in srcs:
        assert not src.startswith(("http://", "https://", "//")), src
        assert (REPO / "academy" / src).is_file(), f"index.html references missing {src}"
        # GitHub Pages' Jekyll never publishes an underscore- or dot-leading
        # path: FIX-05 — the lab registry was a 404 in production while every
        # file:// audit passed.
        assert not any(part.startswith(("_", ".")) for part in Path(src).parts), src
    # the data registry must load before the first data file that calls it
    order = re.findall(r'<script src="([^"]+)"', html)
    assert (
        order.index("js/core/util.js")
        < order.index("js/core/data.js")
        < order.index("data/path.js")
    ), order
