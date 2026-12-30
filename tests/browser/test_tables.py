"""The table view of a figure on a phone. Before the fix (recorded in
`planning/REPAIR_ISSUES.md` V06): a one-line header as wide as its sentence
squeezed the text columns to 54–57 px, a 34-character label wrapped into 5–10
lines, every row inherited that height (Day 09: 167–346 px rows, a 2,700 px
table), and Day 14's last column, without a header, fell to 28 px (a 1,373 px
row). Headers now wrap, every column has a minimum, and a table wider than its
panel scrolls inside it."""

from __future__ import annotations

from playwright.sync_api import Page

ROWS = """() => { const sel = '.viz-host table tbody tr';
  return Array.from(document.querySelectorAll(sel))
    .map(tr => Math.round(tr.getBoundingClientRect().height)); }"""

FIRST_TABLE = """() => { const t = document.querySelector('.viz-host table');
  return { headers: Array.from(t.querySelectorAll('thead th')).map(th => th.textContent),
           columns: Array.from(t.querySelector('tbody tr').children)
             .map(td => Math.round(td.getBoundingClientRect().width)),
           wrap: t.parentElement.scrollWidth, panel: t.parentElement.clientWidth }; }"""


def test_no_lesson_table_row_exceeds_four_lines_on_a_phone(academy: str, page: Page) -> None:
    tallest = 0
    for day in range(1, 31):
        page.goto(academy + f"#/lesson/day-{day:02d}")
        page.wait_for_selector("main h1")
        page.wait_for_timeout(900)
        for h in page.evaluate(ROWS):
            tallest = max(tallest, h)
        # a wide table scrolls inside its panel, never the page
        assert page.evaluate("document.documentElement.scrollWidth") <= 390, day
    assert tallest <= 160, tallest  # was 1,373 on Day 14; 167–458 on Days 01, 09


def test_day09_and_day14_tables_read_line_by_line(academy: str, page: Page) -> None:
    page.goto(academy + "#/lesson/day-09")
    page.wait_for_selector("main h1")
    page.wait_for_selector(".viz-host table")
    page.wait_for_timeout(600)
    first = page.evaluate(FIRST_TABLE)
    assert first["columns"][2] >= 96, first  # the "group" column: 57 px before
    heights = page.evaluate(ROWS)
    assert max(heights[:17]) <= 100, heights[:17]  # 167 px before
    page.goto(academy + "#/lesson/day-14")
    page.wait_for_selector("main h1")
    page.wait_for_timeout(900)
    table = page.evaluate(
        """() => { const ts = Array.from(document.querySelectorAll('.viz-host table'));
          const t = ts.find(t => t.textContent.includes('What it licenses'));
          const width = td => Math.round(td.getBoundingClientRect().width);
          return { headers: Array.from(t.querySelectorAll('thead th')).map(th => th.textContent),
                   columns: Array.from(t.querySelector('tbody tr').children).map(width) }; }"""
    )
    assert table["headers"] == ["Id", "Assumption", "What it licenses", "Failure mode"], table
    assert min(table["columns"]) >= 60, table  # the fourth column: 28 px before
    assert max(page.evaluate(ROWS)) <= 160, page.evaluate(ROWS)
    assert not page.errors, page.errors[:4]
