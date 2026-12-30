"""Chart legibility, in a real browser at every release width. On the baseline
(`ac4e42b`) a fixed 640-unit figure was scaled into a 330 px column (Day 09's
labels 4.6 px at 390), every y tick read "0selective risk (fraction)" and ran
out of the figure's left edge, and the view was always the chart. These
measure first, then hold the fixes."""

from __future__ import annotations

import pytest

WIDTHS = [320, 360, 390, 430, 640, 768, 1024, 1440]

MEASURE = """() => {
  const out = [];
  document.querySelectorAll('main svg.viz-svg').forEach(svg => {
    const sb = svg.getBoundingClientRect();
    svg.querySelectorAll('text').forEach(t => {
      const r = t.getBoundingClientRect(), ctm = t.getScreenCTM();
      const fs = parseFloat(getComputedStyle(t).fontSize);
      out.push({ text: t.textContent, px: Math.round(fs * Math.abs(ctm.a) * 100) / 100,
                 inside: r.left >= sb.left - 0.5 && r.right <= sb.right + 0.5
                     && r.top >= sb.top - 0.5 && r.bottom <= sb.bottom + 0.5,
                 svgW: Math.round(sb.width), label: svg.getAttribute('aria-label') });
    });
  });
  return out;
}"""
SHOW_CHARTS = """() => { Array.from(document.querySelectorAll('.viz-toggle'))
  .filter(b => b.textContent === 'Chart' && b.getAttribute('aria-pressed') !== 'true')
  .forEach(b => b.click()); return document.querySelectorAll('main svg.viz-svg').length; }"""
VIEWS = """() => Array.from(document.querySelectorAll('main .viz'))
  .filter(v => v.querySelector('.viz-toggle'))  // plain tables have no view to choose
  .map(v => v.querySelector('.viz-toggle[aria-pressed="true"]').textContent)"""


def open_lesson(page, academy: str, route: str = "#/lesson/day-09") -> None:
    page.goto(academy + route)
    page.wait_for_selector("main h1")
    page.wait_for_timeout(600)  # late data


def assert_legible(page, where: str) -> int:
    texts = page.evaluate(MEASURE)
    assert texts, f"{where}: no figure is shown"
    small = sorted({(t["px"], t["text"][:30]) for t in texts if t["px"] < 12})
    outside = sorted({(t["label"][:30], t["text"][:30]) for t in texts if not t["inside"]})
    assert not small, f"{where}: labels under 12 px: {small[:6]}"
    assert not outside, f"{where}: text outside its figure: {outside[:6]}"
    return len(texts)


@pytest.mark.parametrize("width", WIDTHS)
def test_every_lesson_figure_is_legible_at_each_width(academy: str, open_at, width: int) -> None:
    page = open_at(width)
    checked = 0
    for day in (2, 9, 13, 16, 27, 29):
        open_lesson(page, academy, f"#/lesson/day-{day:02d}")
        page.evaluate("() => window.scrollTo(0, document.body.scrollHeight)")
        page.wait_for_timeout(300)
        # the default view follows the width: the table up to 640 px, the chart above
        host = page.evaluate("() => document.querySelector('main .viz-host').clientWidth")
        views = page.evaluate(VIEWS)
        want = "Chart" if host > 640 else "Table"
        assert views and all(v == want for v in views), (width, host, views[:4])
        page.evaluate(SHOW_CHARTS)
        page.wait_for_timeout(300)
        checked += assert_legible(page, f"{width}px day-{day:02d}")
        # a figure wider than its host scrolls inside its wrapper, never the page
        overflow = page.evaluate(
            """() => document.documentElement.scrollWidth - document.documentElement.clientWidth"""
        )
        assert overflow <= 0, (width, day, overflow)
    assert checked >= 150, checked
    assert not page.errors, page.errors[:4]


def test_a_wide_phone_and_a_zoomed_page_are_legible_too(academy: str, open_at) -> None:
    page = open_at(844, 390, is_mobile=True, has_touch=True)  # a phone in landscape
    open_lesson(page, academy)
    page.evaluate(SHOW_CHARTS)
    page.wait_for_timeout(300)
    assert_legible(page, "844×390 landscape")
    page.evaluate("() => { document.documentElement.style.zoom = '2'; }")  # 200 % zoom, emulated
    page.wait_for_timeout(500)
    assert_legible(page, "200 % zoom")
    assert not page.errors, page.errors[:4]


def test_the_view_follows_the_width_until_the_learner_chooses(academy: str, open_at) -> None:
    phone = open_at(390)
    open_lesson(phone, academy)
    assert phone.evaluate(VIEWS)[0] == "Table"
    phone.locator("main .viz").first.locator("button:text-is('Chart')").click()
    assert phone.evaluate(VIEWS)[0] == "Chart"
    back = "button:text-is('Back to the automatic view')"
    assert phone.locator("main .viz").first.locator(back).is_visible()
    phone.reload()  # the choice is kept for that figure, others follow the width
    phone.wait_for_selector("main h1")
    views = phone.evaluate(VIEWS)
    assert views[0] == "Chart" and all(v == "Table" for v in views[1:]), views
    assert phone.evaluate("Object.keys(Academy.store.get().settings.vizViews).length") == 1
    phone.locator("main .viz").first.locator(back).click()
    assert phone.evaluate(VIEWS)[0] == "Table"
    assert phone.evaluate("Academy.store.get().settings.vizViews") == {}
    desktop = open_at(1440)
    open_lesson(desktop, academy)
    assert set(desktop.evaluate(VIEWS)) == {"Chart"}  # 824 px of room: the chart, no choice made
    assert not phone.errors, phone.errors[:4]


def test_a_resized_screen_redraws_and_the_scrolling_panel_is_reachable(
    academy: str, open_at
) -> None:
    page = open_at(1440)
    open_lesson(page, academy)
    before = page.evaluate(MEASURE)[0]["svgW"]
    assert before >= 700, before
    page.set_viewport_size({"width": 390, "height": 844})
    page.wait_for_timeout(500)
    texts = page.evaluate(MEASURE)
    assert texts[0]["svgW"] < before, "the figure should be redrawn at the new width"
    assert_legible(page, "after a resize to 390 px")
    scroll = page.locator("main .viz-scroll").first
    assert scroll.get_attribute("tabindex") == "0", "a panel that scrolls must be focusable"
    overflow = page.evaluate("""() => { const s = document.querySelector('main .viz-scroll');
                   return s.scrollWidth - s.clientWidth; }""")
    assert overflow > 0
    scroll.focus()
    assert scroll.evaluate("s => s === document.activeElement")
    assert not page.errors, page.errors[:4]


def test_a_tick_is_a_number_and_the_quantity_is_named_once(academy: str, open_at) -> None:
    page = open_at(1440)
    open_lesson(page, academy)
    chart = page.evaluate(
        """() => { const svg = Array.from(document.querySelectorAll('main svg.viz-svg'))
             .find(s => s.getAttribute('aria-label') === 'selective risk (fraction)');
          return Array.from(svg.querySelectorAll('text')).map(t => t.textContent); }"""
    )
    assert "selective risk (fraction)" in chart, chart  # written once, above the plot
    assert not any("selective risk" in t and t != "selective risk (fraction)" for t in chart), chart
    assert "0" in chart and "0.23" in chart, chart  # ticks are numbers


def test_reduced_motion_changes_nothing_in_the_figures(academy: str, open_at) -> None:
    page = open_at(1440, reduced_motion="reduce")
    open_lesson(page, academy)
    assert set(page.evaluate(VIEWS)) == {"Chart"}
    assert_legible(page, "reduced motion")
    moving = page.evaluate("""() => Array.from(document.querySelectorAll('main .viz, main .viz *'))
             .map(e => { const c = getComputedStyle(e);
                 return [c.transitionDuration, c.animationName, c.animationDuration].join(' '); })
             .filter(x => !/^0s none 0s$/.test(x))""")
    assert not moving, moving  # nothing to animate: no transition or animation in a figure


def test_the_evaluation_harness_lab_matrix_is_legible_on_a_phone(academy: str, open_at) -> None:
    page = open_at(390)
    page.goto(academy + "#/labs/evaluation-harness")
    page.wait_for_selector("h1")
    page.click("button:text-is('Run in the browser')")
    page.wait_for_selector("main .viz", timeout=15000)
    page.wait_for_timeout(400)
    views = page.evaluate(VIEWS)
    assert views and all(v == "Table" for v in views), views  # a phone opens on the table
    page.evaluate(SHOW_CHARTS)
    page.wait_for_timeout(300)
    assert assert_legible(page, "390 px lab") >= 12  # the confusion matrix
    assert not page.errors, page.errors[:4]
