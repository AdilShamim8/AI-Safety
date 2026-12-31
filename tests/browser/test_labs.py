"""Every Academy lab states, in the learner's own view, which of the five data
kinds it runs on (brief of 2026-12-31, §6: "these distinctions must be visible
to learners"). The kind is written from the declaration in
`planning/data_kinds.yaml` into each lab's data by `build_academy_data.py` and
into the manifest; nothing is typed in the view. Before this unit a lab page
said nothing about its data, and the repository's real benchmarks sat in a
catalog a learner could mistake for the labs' input.
"""

from __future__ import annotations

from collections.abc import Callable

from playwright.sync_api import Page

ACADEMY = "academy/index.html"
LABS_JS = (
    "() => Array.from(document.querySelectorAll('main ul.lab-list > li'))"
    ".map(li => ({ text: li.textContent, href: li.querySelector('a').getAttribute('href'),"
    " link: li.querySelector('a').textContent }))"
)


def test_the_labs_list_states_the_rule_and_each_lab_s_kind(academy: str, page: Page) -> None:
    page.goto(academy + "#/labs")
    page.wait_for_selector("main ul.lab-list > li")
    intro = page.inner_text("main")
    assert "every lab runs on synthetic or scripted teaching data" in intro
    assert (
        "A lab does not use real data because the repository lists a real benchmark elsewhere"
        in intro
    )
    rows = page.evaluate(LABS_JS)
    assert len(rows) == 12
    for row in rows:
        assert " · Data: synthetic teaching data" in row["text"], row
        assert row["text"].count("Data:") == 1, row  # once per lab
        assert row["href"].startswith("#/labs/"), row
        # the lab's title, never its internal id (the id until the lab's code loads)
        assert row["link"] == row["text"].split(" — ")[0], row
        assert " " in row["link"] and row["link"] != row["href"].split("/").pop(), row
    link = page.locator("main a[href*='DATA_PROVENANCE.md']")
    assert link.count() == 1
    assert link.first.inner_text() == "Data provenance: what every number is made of"
    assert page.errors == []


def _ids(page: Page) -> list[str]:
    return page.evaluate(
        "() => Array.from(document.querySelectorAll('main ul.lab-list > li a'))"
        ".map(a => a.getAttribute('href').replace('#/labs/', ''))"
    )


def test_every_lab_page_states_its_kind_once(academy: str, page: Page) -> None:
    page.goto(academy + "#/labs")
    page.wait_for_selector("main ul.lab-list > li")
    ids = _ids(page)
    for lid in ids:
        page.goto(academy + "#/labs/" + lid)
        page.wait_for_selector("main p.data-kind")
        lines = page.locator("main p.data-kind")
        assert lines.count() == 1, lid  # never twice on one page
        text = lines.first.inner_text()
        assert text.startswith("Data in this lab: synthetic teaching data."), (lid, text)
        assert "The five data kinds" in text
        assert (
            page.locator("main p.data-kind a")
            .first.get_attribute("href")
            .endswith("planning/DATA_PROVENANCE.md")
        )
        assert page.errors == []
    assert len(ids) == 12


def test_every_lesson_with_a_lab_block_states_its_kind(academy: str, page: Page) -> None:
    """A lesson states the kind from its manifest without loading the lab (the
    lesson's lab block is commands, steps and a link; the lab page carries the
    panel). Every lesson that has a lab block shows it exactly once."""
    shown = 0
    for day in range(1, 31):
        page.goto(academy + f"#/lesson/day-{day:02d}")
        page.wait_for_selector("main h1")
        page.wait_for_timeout(350)
        kinds = page.locator("main p.data-kind")
        if kinds.count():
            shown += 1
            text = kinds.first.inner_text()
            assert text.startswith("Data in this lab: synthetic teaching data."), (day, text)
            assert kinds.count() == 1, day
    assert shown == 12, shown  # one lab block per lab, one lab per day
    assert page.errors == []


def test_the_kind_line_survives_the_phone_width_without_overflow(
    academy: str, open_at: Callable[..., Page]
) -> None:
    pg = open_at(320, 640)
    pg.goto(academy + "#/labs/calibration-honesty")
    pg.wait_for_selector("main p.data-kind")
    box = pg.locator("main p.data-kind").first.bounding_box()
    assert box and box["x"] >= 0 and box["x"] + box["width"] <= 320, box
    assert pg.evaluate("document.documentElement.scrollWidth") <= 320
    assert pg.errors == []
