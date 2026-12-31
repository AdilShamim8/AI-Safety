"""The dashboard's text and controls, measured in the browser (session 18).
The audit that opened the session found about 4,100 text elements under 12 px
at every width and header links 20-21 px tall on production; the compute-tier
count was an empty span until a script filled it."""

from __future__ import annotations

import re
from collections.abc import Callable
from pathlib import Path

import pytest
from playwright.sync_api import Browser, Page

REPO_ROOT = Path(__file__).resolve().parents[2]

SMALL_TEXT = """() => {
  const small = [];
  document.querySelectorAll('body *').forEach((e) => {
    if (e.closest('[hidden], script, style, template, noscript')) return;
    const own = Array.from(e.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!own) return;
    const cs = getComputedStyle(e);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) return;
    const r = e.getBoundingClientRect();
    if (!r.width && !r.height) return;
    const fs = parseFloat(cs.fontSize);
    if (fs && fs < 12) {
      const name = e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0];
      small.push(name + ' ' + fs + 'px');
    }
  });
  return small;
}"""

SMALL_TARGETS = """() => {
  const small = [];
  const controls = 'body a, body button, body input, body select, body summary';
  document.querySelectorAll(controls).forEach((e) => {
    const cs = getComputedStyle(e);
    if (cs.display === 'none' || cs.visibility === 'hidden' || e.disabled) return;
    const prose = 'p, li, td, dd, figcaption, caption';
    if (e.tagName === 'A' && (cs.display === 'inline' || e.closest(prose))) return;
    const r = e.getBoundingClientRect();
    if (!r.width || !r.height) return;
    if (r.width < 24 || r.height < 24) {
      const box = Math.round(r.width) + 'x' + Math.round(r.height);
      small.push(e.tagName + ' ' + box + ' ' + (e.textContent || '').trim().slice(0, 30));
    }
  });
  return small;
}"""


OVERFLOW = "() => document.documentElement.scrollWidth " "- document.documentElement.clientWidth"


def _dashboard(mount: str) -> str:
    return mount.split("/academy/")[0] + "/index.html"


def _measured(pg: Page) -> tuple[list[str], list[str], int]:
    return (
        pg.evaluate(SMALL_TEXT),
        pg.evaluate(SMALL_TARGETS),
        pg.evaluate(OVERFLOW),
    )


@pytest.mark.parametrize("width", [320, 390, 1280])
def test_no_text_under_12px_and_no_small_target_on_the_dashboard(
    academy: str, open_at: Callable[..., Page], width: int
) -> None:
    pg = open_at(width, 900)
    pg.goto(_dashboard(academy), wait_until="load")
    pg.wait_for_timeout(500)  # the lists render from the page's own data
    small, targets, overflow = _measured(pg)
    assert small == [], small[:6]
    assert targets == [], targets[:6]
    assert overflow <= 0, overflow
    assert pg.errors == []


def test_the_compute_tier_count_is_in_the_page_without_javascript(
    browser: Browser, mount_server: str
) -> None:
    ctx = browser.new_context(java_script_enabled=False, viewport={"width": 1280, "height": 800})
    pg = ctx.new_page()
    pg.goto(_dashboard(f"{mount_server}/academy/index.html"), wait_until="load")
    text = pg.inner_text("#computeTierDone")
    ctx.close()
    assert re.fullmatch(r"\d+ of \d+", text), text
