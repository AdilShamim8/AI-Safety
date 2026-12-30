"""Academy shell: accessibility and phone-layout contracts that can be
checked without a browser.

The rendered checks — accessible names of every control, heading order,
overflow at 360/390/768/1440 — are run against the live DOM by the
workspace audit on every landed route (session 16: it found block titles
jumping from h1 to h3, and lab cards with no h2 above them). These pins
keep the structural properties those audits depend on, so the fix cannot
regress silently between two rendered runs.
"""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ACADEMY = ROOT / "academy"
HTML = (ACADEMY / "index.html").read_text(encoding="utf-8")
CSS = (ACADEMY / "academy.css").read_text(encoding="utf-8")


def _sources() -> dict[str, str]:
    files = sorted((ACADEMY / "js").rglob("*.js"))
    return {f.relative_to(ACADEMY).as_posix(): f.read_text(encoding="utf-8") for f in files}


def _read(rel: str) -> str:
    return (ACADEMY / rel).read_text(encoding="utf-8")


def test_shell_landmarks() -> None:
    assert '<html lang="en">' in HTML
    assert 'name="viewport" content="width=device-width, initial-scale=1"' in HTML
    m = re.search(r'<a class="skip" href="#([\w-]+)">', HTML)
    assert m, "the skip link must name its target"
    assert f'id="{m.group(1)}"' in HTML, "the skip link's target must exist"
    assert re.search(r'<nav[^>]*aria-label="Academy"', HTML)
    # programmatic focus on the main landmark announces the route
    assert 'id="main" tabindex="-1"' in HTML
    assert re.search(r'role="status" aria-live="polite"', HTML)


def test_router_announces_route_changes() -> None:
    router = _read("js/core/router.js")
    assert "live.textContent" in router, "route titles go to the live region"
    assert re.search(
        r"main[\w.]*\.focus\(\)|\.focus\(\)", router
    ), "focus moves to the main landmark"


def test_keyboard_focus_is_visible_and_motion_is_optional() -> None:
    assert re.search(r":focus \{ outline: 3px solid", CSS)
    # the only element allowed to drop its outline is the main landmark's
    # programmatic focus (a visible ring on a route change is noise)
    dropped = re.findall(r"^([^{}\n]*?)\{[^}]*outline: none", CSS, re.M)
    assert all(sel.strip() == "main:focus" for sel in dropped), dropped
    assert "@media (prefers-reduced-motion: reduce)" in CSS


def test_every_created_button_declares_its_type() -> None:
    for name, src in _sources().items():
        for m in re.finditer(r"U\.el\('button',\s*\{([^}]*)\}", src):
            assert "type: 'button'" in m.group(1), (name, m.group(0)[:90])
        # a positive tabindex is never set by hand
        assert not re.search(r"tabindex:?\s'?[1-9]", src), name
        assert not re.search(r"setAttribute\('tabindex',\s*'[1-9]'", src), name


def test_heading_levels_never_skip() -> None:
    lesson = _read("js/views/lesson.js")
    # block titles are h2 under the lesson's h1; their inner headings h3
    assert "sec.appendChild(U.el('h2', {}, [U.el('span', { text: blockTitle(b) })" in lesson
    assert "panel.appendChild(U.el('h2', { text: 'Day '" in lesson
    assert "U.el('h4'" not in lesson
    labs = _read("js/views/labs.js")
    assert "U.el('h2', { class: 'card-title', text: 'In the repository" in labs
    assert "var H = opts.headingLevel || 'h2';" in labs
    assert (
        "opts.headingLevel = 'h3';" in labs
    ), "a lab panel inside a lesson sits under a block's h2"
    for name in _sources():
        if name.startswith("js/labs/") and not name.endswith("registry.js"):
            levels = set(re.findall(r"U\.el\('(h[1-6])'", _read(name)))
            assert levels <= {"h3"}, (name, levels)


def test_charts_are_labelled_and_have_a_table_view() -> None:
    charts = _read("js/viz/charts.js")
    assert "setAttribute('aria-label'" in charts, "every svg carries a name"
    assert "'aria-pressed'" in charts, "the Chart/Table toggle says which view is shown"
    assert "'viz-table'" in charts
    # every data table sits in a scroll wrapper (a five-column table once
    # overflowed a 360px phone by 66px)
    assert "tabwrap" in charts
    assert ".tabwrap { overflow-x: auto; }" in CSS


def test_phone_layout_rules_exist() -> None:
    assert "@media (max-width: 640px)" in CSS
    # a figure never widens a phone page and never shrinks its text: it is
    # drawn at the width it is given (12 px labels) and scrolls inside its
    # wrapper when it is wider. max-width on the SVG itself (the session-16
    # rule) kept the page narrow by scaling the figure — labels at 4.6 px.
    assert ".viz-scroll { max-width: 100%; overflow-x: auto;" in CSS
    assert ".viz-svg { display: block; box-sizing: content-box; max-width: none;" in CSS
    assert ".viz-axis { font: 12px" in CSS and ".viz-node-label { font: 12px" in CSS
    assert "pre.commands { white-space: pre-wrap; word-break: break-word; }" in CSS
    assert ".io-json { max-width: 100%; overflow-x: auto;" in CSS
    assert ".lab-form select { width: 100%; max-width: 100%;" in CSS
    # a long identifier in prose must not widen a phone page (Day 12's lab
    # steps pushed 60px past 360px by a text run alone)
    assert "main p, main li" in CSS and "overflow-wrap: anywhere" in CSS
    assert "pre { overflow-wrap: normal; }" in CSS, "code keeps its own scroll"
    # an inline option label's select shrinks to its container (the P10
    # scenario picker was 414px wide inside a 360px page)
    assert "label.opt-inline select { max-width: 100%;" in CSS


def test_every_table_header_in_the_views_is_named() -> None:
    """The checkpoint report's Sections table carried a fourth, unnamed marker
    column; at 390 px it was squeezed and broke 'weak' mid-word. The marker
    now rides in the section cell (as the text report marks it) and no view
    builds a table with an unnamed header."""
    unnamed: list[str] = []
    for rel, src in _sources().items():
        if not rel.startswith("views/"):
            continue
        for heads in re.findall(r"labsUI\.table\((\[[^\]]*\])", src):
            if "''" in heads or '""' in heads:
                unnamed.append(f"{rel}: {heads}")
    assert not unnamed, unnamed
    assert "' — weak'" in _read(
        "js/views/lesson.js"
    ), "the weak marker is no longer in the section cell"


def test_form_controls_carry_a_name_source() -> None:
    """A created select or textarea either names itself with aria-label or is
    built right after the label that wraps it; never neither."""
    for name, src in _sources().items():
        lines = src.splitlines()
        for i, line in enumerate(lines):
            m = re.search(r"U\.el\('(?:select|textarea)',\s*\{([^}]*)\}", line)
            if not m:
                continue
            if "aria-label" in m.group(1) or "aria-labelledby" in m.group(1):
                continue
            before = "\n".join(lines[max(0, i - 6) : i + 1])
            assert "U.el('label'" in before, (name, i + 1, line.strip()[:90])


# ----- session 18: the audit's axe findings, held at their sources ----------------


def _lum(color: str) -> float:
    if len(color) == 4:  # #fff
        color = "#" + "".join(c * 2 for c in color[1:])
    rgb = [int(color[i : i + 2], 16) / 255 for i in (1, 3, 5)]
    lin = [c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    return 0.2126 * lin[0] + 0.7152 * lin[1] + 0.0722 * lin[2]


def _contrast(fg: str, bg: str) -> float:
    a, b = sorted((_lum(fg), _lum(bg)), reverse=True)
    return (a + 0.05) / (b + 0.05)


def test_tag_colours_reach_aa_on_their_own_grounds() -> None:
    """axe on production (session 18): the Mastery view's "introduced" tags
    measured 4.27:1; "assessed" measured 4.34:1. A tag's text must clear 4.5:1
    against the tag's own ground."""
    tokens = dict(re.findall(r"--([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})", CSS))

    def resolve(v: str) -> str:
        m = re.fullmatch(r"var\(--([\w-]+)\)", v.strip())
        return tokens[m.group(1)] if m else v.strip()

    pairs = re.findall(
        r"\.(tag[\w-]*)\s*\{[^}]*?background:\s*([^;]+);[^}]*?color:\s*([^;]+);", CSS
    )
    assert len(pairs) >= 4, pairs
    for name, ground, ink in pairs:
        ratio = _contrast(resolve(ink), resolve(ground))
        assert ratio >= 4.5, (name, ratio)


def test_every_scroller_is_the_named_focusable_helper() -> None:
    """A region that scrolls must take keyboard focus and be named (WCAG
    2.1.1; axe: scrollable-region-focusable). One helper builds every table
    scroller; the router makes overflowing code blocks, stimuli and templates
    focusable after a render, on resize and on every DOM change."""
    sources = _sources()
    uses = 0
    for name, src in sources.items():
        if name.endswith("core/util.js"):
            continue
        assert "class: 'tabwrap'" not in src, f"{name}: a scroller built by hand"
        uses += src.count("U.tabwrap(")
    assert uses >= 8, uses
    util = _read("js/core/util.js")
    assert "tabindex: '0', role: 'region', 'aria-label': label || 'Data table'" in util
    router = _read("js/core/router.js")
    assert "R.scrollables = function (root)" in router
    assert "R.scrollables(main);\n    R.announce(document.title);" in router
    assert "new global.MutationObserver(function () { R.scrollables(main); })" in router
    assert "addEventListener('resize', function () { R.scrollables(main); })" in router


def test_small_controls_have_a_24px_floor() -> None:
    """The header links measured 23.6 px, disclosure summaries 22.3 px, number
    inputs 21 px and a lab checkbox 13 px (WCAG 2.5.8 minimum target)."""
    for rule in (
        ".acts a { display: inline-flex; align-items: center; min-height: 24px; }",
        "main summary { min-height: 24px;",
        "main input[type=checkbox], main input[type=radio] { width: 24px; height: 24px;",
        ".viz-auto { font-size: 0.8rem; background: none; border: 0; padding: 0 4px; "
        "min-height: 24px;",
    ):
        assert rule in CSS, rule


def test_the_concept_map_is_a_group_of_buttons_named_with_their_visible_text() -> None:
    """axe on production: nested-interactive (buttons inside role img) and
    label-content-name-mismatch on 85 nodes (a truncated label against a full
    accessible name)."""
    src = _read("js/views/map.js")
    assert "svg.setAttribute('role', 'group')" in src
    assert "svg.setAttribute('role', 'img')" not in src
    assert "'aria-label': shown + (shown === n.label ? '' : ' — ' + n.label) + ', Day '" in src
    assert "tx.textContent = shown;" in src
