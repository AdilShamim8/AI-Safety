"""The tutor entry page in a real browser: the one URL a learner pastes into
their own AI assistant, readable at the release widths, with no script, no
image and no sideways scroll. On the tree before S17-U18 the page did not
exist (the register's T01)."""

from __future__ import annotations

from collections.abc import Callable

from playwright.sync_api import Page

WIDTHS = (320, 390, 768, 1024, 1440)
BASE = "https://adilshamim8.github.io/AI-Safety/"
IDS = "Array.from(document.querySelectorAll('li[id^=\"r-\"]')).map(e => e.id)"


def test_the_entry_page_is_readable_at_every_width(
    academy: str, open_at: Callable[..., Page]
) -> None:
    url = academy.replace("academy/index.html", "academy/tutor/index.html")
    for width in WIDTHS:
        pg = open_at(width, 900)
        pg.goto(url)
        pg.wait_for_selector("#prompt")
        assert pg.evaluate("document.documentElement.scrollWidth") <= width, width
        assert pg.evaluate("parseFloat(getComputedStyle(document.body).fontSize)") >= 16
        assert pg.locator("script, img, link[rel='stylesheet']").count() == 0
        assert pg.locator("#guide ~ ol > li").count() == 10
        ids = pg.evaluate(IDS)
        assert len(ids) == 80 and len(set(ids)) == 80, (width, len(ids))
        assert pg.locator(f"a[href^='{BASE}']").count() >= 80
        assert BASE + "academy/tutor/" in pg.inner_text("#prompt")
        assert not pg.errors, pg.errors[:4]
