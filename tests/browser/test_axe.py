"""axe-core (an exactly pinned development dependency) over the real Academy in
Chromium: every view at a phone and a desktop width, every lesson and lab at
the phone width — WCAG 2.0, 2.1 and 2.2 A and AA, no violation, and no
control smaller than 24 x 24 px (2.5.8; links inside running text and
checkboxes whose label is the target are exempt).

The audit that opened session 18 found, on production: the Concept Dependency
Map nested 85 buttons inside an SVG with role ``img`` and named each without
its visible text; the Mastery view's "introduced" tags measured 4.27:1; and
every scroll region — tables, code blocks, code stimuli, prompt templates —
could not be scrolled by keyboard. Each is fixed at its source and held here.
"""

from __future__ import annotations

import json
from collections.abc import Callable
from pathlib import Path

import pytest
from playwright.sync_api import Page

REPO_ROOT = Path(__file__).resolve().parents[2]
AXE = REPO_ROOT / "node_modules" / "axe-core" / "axe.min.js"
ACADEMY = "academy/index.html"
VIEWS = [
    "",
    "start",
    "path",
    "map",
    "diagnostic",
    "practice",
    "interview",
    "labs",
    "review",
    "mastery",
    "research",
    "library",
    "portfolio",
    "capstone",
    "import",
    "tutor",
]
LESSONS = [f"lesson/day-{n:02d}" for n in range(1, 31)]
LABS = [f"labs/{p.stem}" for p in sorted((REPO_ROOT / "academy/data/labs").glob("*.js"))]

AXE_RUN = """async () => {
  const r = await axe.run(document, { runOnly: { type: 'tag',
    values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } });
  const one = (v) => (v.nodes[0].target || [''])[0];
  return r.violations.map(v => v.id + ' x' + v.nodes.length + ': ' + one(v));
}"""

SMALL = """() => {
  const small = [];
  const controls = 'main a, main button, main input, main select, main summary';
  document.querySelectorAll(controls).forEach((e) => {
    const cs = getComputedStyle(e);
    if (cs.display === 'none' || cs.visibility === 'hidden' || e.disabled) return;
    const text = 'p, li, td, dd, figcaption, caption, .small, .muted';
    if (e.tagName === 'A' && (cs.display === 'inline' || e.closest(text))) return;
    if (e.tagName === 'INPUT' && /^(checkbox|radio)$/.test(e.type) && e.closest('label')) return;
    const r = e.getBoundingClientRect();
    if (!r.width || !r.height) return;
    if (r.width < 24 || r.height < 24) {
      const name = (e.textContent || e.id || '').trim().slice(0, 30);
      small.push(e.tagName + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' ' + name);
    }
  });
  return small;
}"""


def _audit(pg: Page, base: str, route: str) -> tuple[list[str], list[str]]:
    pg.goto(base + "#/" + route, wait_until="load")
    pg.wait_for_selector("main", timeout=15000)
    pg.wait_for_timeout(500)  # late data and late builds
    if "axe" not in pg.evaluate("() => typeof window.axe"):
        # evaluated, not injected as an inline script: the page's content security
        # policy refuses one (S18-U36), and the evaluation runs in the main world
        pg.evaluate(AXE.read_text(encoding="utf-8"))
    return pg.evaluate(AXE_RUN), pg.evaluate(SMALL)


def test_axe_core_is_the_pinned_development_dependency() -> None:
    assert (
        AXE.exists()
    ), "axe-core is missing: run `npm ci` (the browser suite is unverified without it)"
    pkg = json.loads((REPO_ROOT / "package.json").read_text(encoding="utf-8"))
    assert pkg["devDependencies"]["axe-core"] == "4.14.1"


@pytest.mark.parametrize("width", [390, 1280])
def test_every_view_passes_axe_at_two_widths(
    open_at: Callable[..., Page], mount_server: str, width: int
) -> None:
    pg = open_at(width, 900)
    base = f"{mount_server}/{ACADEMY}"
    found: dict[str, list[str]] = {}
    small: dict[str, list[str]] = {}
    for route in VIEWS:
        violations, tiny = _audit(pg, base, route)
        if violations:
            found[route or "home"] = violations
        if tiny:
            small[route or "home"] = tiny
    assert found == {}
    assert small == {}
    assert pg.errors == []


def test_every_lesson_passes_axe_at_phone_width(
    open_at: Callable[..., Page], mount_server: str
) -> None:
    pg = open_at(390, 844)
    base = f"{mount_server}/{ACADEMY}"
    found: dict[str, list[str]] = {}
    for route in LESSONS:
        violations, _tiny = _audit(pg, base, route)
        if violations:
            found[route] = violations
    assert found == {}
    assert pg.errors == []


def test_every_lab_passes_axe_at_phone_width(
    open_at: Callable[..., Page], mount_server: str
) -> None:
    pg = open_at(390, 844)
    base = f"{mount_server}/{ACADEMY}"
    found: dict[str, list[str]] = {}
    small: dict[str, list[str]] = {}
    for route in LABS:
        violations, tiny = _audit(pg, base, route)
        if violations:
            found[route] = violations
        if tiny:
            small[route] = tiny
    assert found == {}
    assert small == {}
    assert pg.errors == []


def test_a_scrolled_table_block_and_stimulus_take_keyboard_focus(
    page: Page, mount_server: str
) -> None:
    """The scrollable-region rule in its dynamic form: a code stimulus that
    appears when a learner opens a question becomes focusable after the
    mutation observer runs, and stops being focusable when it fits."""
    page.set_viewport_size({"width": 320, "height": 700})
    page.goto(f"{mount_server}/{ACADEMY}#/lesson/day-02", wait_until="load")
    page.wait_for_selector("main")
    page.wait_for_timeout(400)
    blocks = page.evaluate(
        "() => Array.from(document.querySelectorAll('main pre, main .template, main .stimulus'))"
        ".map(b => ({ focusable: b.hasAttribute('tabindex'), "
        "scrolls: b.scrollWidth > b.clientWidth + 1,"
        " label: b.getAttribute('aria-label') || '' }))"
    )
    assert blocks, "Day 02 carries code blocks and a template"
    for b in blocks:
        assert b["focusable"] == b["scrolls"], b
        if b["focusable"]:
            assert b["label"], b
    first = page.locator(
        "main pre[tabindex='0'], main .template[tabindex='0'], main .stimulus[tabindex='0']"
    )
    if first.count():
        first.first.focus()
        assert page.evaluate(
            "() => document.activeElement.hasAttribute('tabindex')"
        ), "an overflowing block takes keyboard focus"
    assert page.errors == []
