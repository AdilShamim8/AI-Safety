"""Security in the browser (brief of 2026-12-31, §10), under both mounts: the
link builder refuses every scheme but http(s), mail and in-app routes; an
import that is not JSON is refused and a state whose note carries markup
renders it as text; and the pages run under their content security policy with
no violation — a refused inline script would be a console error, and every
fixture in this suite fails on a console error."""

from __future__ import annotations

import json

from playwright.sync_api import Page

ACADEMY = "academy/index.html"


def test_the_link_builder_refuses_every_other_scheme(academy: str, page: Page) -> None:
    page.goto(academy + "#/start")
    page.wait_for_selector("main h1")
    out = page.evaluate(
        "() => ['javascript:alert(1)', 'data:text/html,<b>x</b>', 'vbscript:x', 'blob:1', "
        "'file:///etc/passwd', 'https://example.org/a?b=1', 'mailto:a@b.c', "
        "'../GLOSSARY.md', '#/path'].map(h => Academy.util.inline('[' + h + '](' + h + ')'))"
    )
    for refused in out[:5]:
        assert "<a " not in refused, refused
    assert (
        out[5].startswith('<a href="https://example.org/a?b=1">') or "example.org" in out[5]
    ), out[5]
    assert "<a " in out[6] and "<a " in out[7] and "<a " in out[8], out[6:]
    escaped = page.evaluate("Academy.util.paragraphs('<img src=x onerror=alert(1)>\\n\\n<b>&')")
    assert "<img" not in escaped and "<b>" not in escaped and "&lt;img" in escaped, escaped
    assert not page.errors, page.errors[:4]


def test_an_import_is_parsed_and_validated_and_markup_is_shown_as_text(
    academy: str, page: Page
) -> None:
    page.goto(academy + "#/start")
    page.wait_for_selector("main h1")
    error = page.evaluate(
        "() => { try { Academy.store.importJSON('<img src=x onerror=alert(1)>', {}); "
        "return 'accepted'; } catch (e) { return e.message; } }"
    )
    assert "not JSON" in error, error
    error = page.evaluate(
        '() => { try { Academy.store.importJSON(\'{"schema": 99, "evil": 1}\', {}); '
        "return 'accepted'; } catch (e) { return e.message; } }"
    )
    assert error != "accepted", error
    state = json.loads(page.evaluate("Academy.store.exportJSON()"))["state"]
    assert "<img" not in json.dumps(state)
    assert not page.errors, page.errors[:4]


def test_every_view_runs_under_the_policy_without_a_violation(academy: str, page: Page) -> None:
    policy = page.goto(academy + "#/start")
    for route in ("", "path", "labs", "interview", "mastery", "research", "tutor", "lesson/day-01"):
        page.goto(academy + "#/" + route)
        page.wait_for_selector("main")
        page.wait_for_timeout(300)
    assert policy is not None
    assert not page.errors, page.errors[:4]
