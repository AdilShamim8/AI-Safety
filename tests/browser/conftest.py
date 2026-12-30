"""Real-browser harness for the Academy (the repair contract, session 17).

The shipped app is a set of classic scripts with no build step, so the only
honest test of a learner flow is a browser running the real files. They are
served the way GitHub Pages serves them — under the project subpath
``/AI-Safety/`` — from a local HTTP server, and also opened from ``file://``;
the two mounts behave differently (relative links, storage) and both are
exercised. Chromium is required: a missing browser is a failure with
instructions, never a skip, because a skipped suite is an unverified one.
"""

from __future__ import annotations

import http.server
import threading
import urllib.parse
from collections.abc import Callable, Iterator
from pathlib import Path

import pytest
from playwright.sync_api import Browser, Page, sync_playwright

REPO_ROOT = Path(__file__).resolve().parents[2]
PROJECT = "AI-Safety"
ACADEMY = "academy/index.html"


class _Handler(http.server.SimpleHTTPRequestHandler):
    """Serve the repository under /AI-Safety/ (the Pages project path)."""

    def translate_path(self, path: str) -> str:
        rel = urllib.parse.urlsplit(path).path
        if rel.startswith(f"/{PROJECT}/"):
            rel = rel[len(PROJECT) + 1 :]
        elif rel.rstrip("/") == f"/{PROJECT}":
            rel = "index.html"
        return str(REPO_ROOT / urllib.parse.unquote(rel).lstrip("/"))

    def log_message(self, *args: object) -> None:  # noqa: D102 — silent server
        return


@pytest.fixture(scope="session")
def mount_server() -> Iterator[str]:
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), _Handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield f"http://127.0.0.1:{server.server_port}/{PROJECT}"
    finally:
        server.shutdown()


@pytest.fixture(scope="session")
def browser() -> Iterator[Browser]:
    try:
        pw = sync_playwright().start()
        b = pw.chromium.launch()
    except Exception as e:  # noqa: BLE001 — reported as a failure, with the remedy
        pytest.fail(
            f"Chromium for Playwright is not available ({type(e).__name__}: {e}). "
            "Run: uv run playwright install chromium — the browser suite is unverified without it."
        )
    try:
        yield b
    finally:
        b.close()
        pw.stop()


def _watch(pg: Page) -> Page:
    errors: list[str] = []
    pg.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
    pg.on(
        "console",
        lambda m: (
            errors.append(f"console: {m.text}")
            if m.type == "error" and "favicon" not in m.text
            else None
        ),
    )
    pg.errors = errors
    return pg


@pytest.fixture
def page(browser: Browser) -> Iterator[Page]:
    """A fresh browser profile per test (empty storage). `page.errors` collects
    every application exception and console error; tests assert it is empty."""
    ctx = browser.new_context(viewport={"width": 390, "height": 844})
    pg = _watch(ctx.new_page())
    yield pg
    ctx.close()


@pytest.fixture
def open_at(browser: Browser) -> Iterator[Callable[..., Page]]:
    """open_at(width, height=800, **context options) -> page: a fresh profile at
    a chosen viewport (a phone landscape, a tablet, reduced motion, a time
    zone…), watched like `page`. Contexts close at the end of the test."""
    contexts = []

    def make(width: int, height: int = 800, **options) -> Page:
        ctx = browser.new_context(viewport={"width": width, "height": height}, **options)
        contexts.append(ctx)
        return _watch(ctx.new_page())

    yield make
    for ctx in contexts:
        ctx.close()


@pytest.fixture(params=["http", "file"])
def academy(request: pytest.FixtureRequest, mount_server: str) -> str:
    """Base URL of the Academy under the mount: http (Pages subpath) or file."""
    if request.param == "http":
        return f"{mount_server}/{ACADEMY}"
    return (REPO_ROOT / ACADEMY).as_uri()
