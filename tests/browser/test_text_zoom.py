"""200% text — WCAG 1.4.4 (brief of 2026-12-31, section 3; S18-U37).

The session's audit doubled every computed font size on every route and found
pages scrolling sideways on a phone: a lab form's content-sized grid track (an
input's character width doubles with the font and a select keeps its longest
option on one line), a fieldset's min-content under a long command, an option
label, a reflection textarea's 20-character intrinsic width, a figure table
with no scroller, a segmented control that could not wrap, the dashboard's
unbreakable code paths, fact strip, header rows and milestone labels, and the
tutor page's address. Each was repaired with a shrink floor, a wrap or a
scroller of its own. Nothing here changes the layout at 100%: every rule is a
floor or a break opportunity that only a page wider than its viewport reaches.

The emulation is the audit's: a text-only zoom multiplies every computed font
size by two. Every size is read before any is written (a nested element must
not be doubled twice), and the pass is idempotent, so content that renders
late is caught by a second pass. The instrument: after doubling, the document
does not scroll sideways on the dashboard, every view, the tutor page, every
lesson and every lab, under both mounts, on a 320 px and a 390 px phone.

What it does not cover: chart labels. A chart is drawn in fixed CSS pixels, so
at 200% text a label can leave its figure; the table behind every chart is the
view that scales, and the default one at phone widths (planning/AUDIT_S18.md
X15 records the measurement). A real text-only zoom (Firefox's
``browser.zoom.full = false``) was not available in the workspace.
"""

from __future__ import annotations

from collections.abc import Callable, Iterator
from pathlib import Path

import pytest
from playwright.sync_api import Browser, BrowserContext, Page

REPO_ROOT = Path(__file__).resolve().parents[2]
ACADEMY = REPO_ROOT / "academy"
ACADEMY_PAGE = REPO_ROOT / "academy" / "index.html"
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
LABS = [f"labs/{p.stem}" for p in sorted((ACADEMY / "data" / "labs").glob("*.js"))]

DOUBLE = """() => {
  const mark = 'data-text-doubled';
  const els = Array.from(document.querySelectorAll('body, body *'))
    .filter((e) => !e.hasAttribute(mark) && !e.closest('[hidden]'));
  // every size is read before any is written: a size read after its parent was
  // written would already be doubled
  const sizes = els.map((e) => parseFloat(getComputedStyle(e).fontSize));
  els.forEach((e, i) => {
    if (!sizes[i]) return;
    e.style.fontSize = (sizes[i] * 2) + 'px';
    e.setAttribute(mark, '');
  });
  return els.length;
}"""
OVERFLOW = "() => document.documentElement.scrollWidth " "- document.documentElement.clientWidth"


def _dashboard(mount: str) -> str:
    return mount.split("/academy/")[0] + "/index.html"


@pytest.fixture
def phone(browser: Browser) -> Iterator[Callable[..., Page]]:
    """A page at a chosen width, a fresh profile per call; contexts close at the end."""
    contexts: list[BrowserContext] = []

    def make(width: int) -> Page:
        ctx = browser.new_context(viewport={"width": width, "height": 844})
        contexts.append(ctx)
        return ctx.new_page()

    yield make
    for ctx in contexts:
        ctx.close()


def _routes(mount: str) -> list[tuple[str, str]]:
    out = [("dashboard", _dashboard(mount))]
    out += [(v or "home", mount + (f"#/{v}" if v else "")) for v in VIEWS]
    out.append(("tutor-page", mount.rsplit("/", 1)[0] + "/tutor/index.html"))
    out += [(lesson, mount + "#/" + lesson) for lesson in LESSONS]
    out += [(lab, mount + "#/" + lab) for lab in LABS]
    return out


def test_no_page_scrolls_sideways_at_double_text(
    mount_server: str, phone: Callable[..., Page]
) -> None:
    # the stylesheet is one file under both mounts; the phone widths are the
    # binding ones (320 and 390 under http, 390 under file)
    mounts = [
        (f"{mount_server}/{ACADEMY_PAGE.relative_to(REPO_ROOT).as_posix()}", 320),
        (f"{mount_server}/{ACADEMY_PAGE.relative_to(REPO_ROOT).as_posix()}", 390),
        (ACADEMY_PAGE.as_uri(), 390),
    ]
    wide: list[tuple[str, int, str, int]] = []
    for mount, width in mounts:
        pg = phone(width)
        for key, url in _routes(mount):
            # a fresh document every time: two routes differ only by the hash,
            # and the doubled sizes of the page before must not leak into this
            pg.goto("about:blank")
            pg.goto(url, wait_until="load")
            if key.startswith("labs/"):
                pg.wait_for_selector("form.lab-form", timeout=15000)
            elif key.startswith("lesson/"):
                pg.wait_for_selector("main > section, main > div", timeout=15000)
            pg.wait_for_timeout(250)  # late data, late panels
            pg.evaluate(DOUBLE)
            pg.wait_for_timeout(200)  # a lab panel inside a lesson renders late
            pg.evaluate(DOUBLE)
            pg.wait_for_timeout(100)
            over = pg.evaluate(OVERFLOW)
            if over > 0:
                which = "file" if mount.startswith("file") else "http"
                wide.append((which, width, key, over))
    assert wide == [], f"at 200% text: {wide}"


def test_the_double_pass_is_idempotent_and_doubles_once(
    mount_server: str, phone: Callable[..., Page]
) -> None:
    pg = phone(390)
    pg.goto("about:blank")
    pg.goto(f"{mount_server}/academy/index.html#/start", wait_until="load")
    pg.wait_for_selector("main")
    pg.wait_for_timeout(200)
    size = "() => parseFloat(getComputedStyle(document.querySelector('main p')).fontSize)"
    base = pg.evaluate(size)
    assert pg.evaluate(DOUBLE) > 10
    assert pg.evaluate(size) == pytest.approx(base * 2)
    pg.evaluate(DOUBLE)
    assert pg.evaluate(size) == pytest.approx(base * 2), "a second pass doubled it again"
