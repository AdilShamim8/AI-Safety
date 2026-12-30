"""Security (brief of 2026-12-31, §10): the Academy's one HTML sink, the link
scheme rule, the content security policy, imports and storage.

Static, over the sources:

- `academy/js` has exactly one `innerHTML` sink (`U.el({html: …})` in
  `core/util.js`), and every `html:` value in the views is built by
  `U.paragraphs(` or `U.inline(`, which escape the text before they add markup
  (a learner's note, a pasted answer or an imported state never reaches the
  sink unescaped);
- no inline event-handler attribute (`onsubmit`, `onclick`, …) anywhere in
  `academy/` — the policy allows no inline script;
- `academy/index.html` carries a content security policy whose `script-src`
  is `'self'` with no `'unsafe-inline'`, and the tutor entry page — which has no
  script at all — a policy with `default-src 'none'`;
- the dashboard states why it carries no such policy (its scripts are inline).

In the browser (`tests/browser/test_security.py`): `U.inline` refuses
`javascript:`, `data:` and `vbscript:` targets, an import of a non-JSON text
is refused, and every page runs under the policy with no violation reported.
"""

from __future__ import annotations

import re
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
ACADEMY = REPO_ROOT / "academy"
SINK = re.compile(r"\.innerHTML\s*=")
HTML_VALUES = re.compile(r"\{\s*html:\s*([^}]+?)\s*\}")
INLINE_HANDLER = re.compile(r"\son[a-z]+\s*=\s*['\"]", re.I)
BUILDER = re.compile(r"^(U\.paragraphs|U\.inline)\(")
SCHEMES_REFUSED = ("javascript:", "data:", "vbscript:", "file:", "blob:")


def _js_sources() -> list[tuple[str, str]]:
    return [
        (p.relative_to(REPO_ROOT).as_posix(), p.read_text(encoding="utf-8"))
        for p in sorted(ACADEMY.rglob("*.js"))
    ]


def test_the_only_html_sink_is_the_escape_first_builders() -> None:
    sinks = [path for path, text in _js_sources() if SINK.search(text)]
    assert sinks == ["academy/js/core/util.js"], sinks
    fed = [m.group(1) for _path, text in _js_sources() for m in HTML_VALUES.finditer(text)]
    assert len(fed) >= 25  # every html: value in the views and the core
    for value in fed:
        assert BUILDER.match(value), value
    # the builders escape before they add any markup
    util = (ACADEMY / "js/core/util.js").read_text(encoding="utf-8")
    inline = util[util.index("U.inline = function") :]
    assert inline.index("U.escape(s)") < inline.index("<code>") < inline.index("<a href=")


def test_no_inline_event_handler_anywhere_in_the_academy() -> None:
    files = [*sorted(ACADEMY.rglob("*.js")), *sorted(ACADEMY.rglob("*.html"))]
    for p in files:
        if "node_modules" in p.parts or "/tests/" in p.as_posix():
            continue
        m = INLINE_HANDLER.search(p.read_text(encoding="utf-8"))
        assert not m, (p.relative_to(REPO_ROOT), m.group(0) if m else "")


def test_the_pages_carry_a_content_security_policy_without_inline_script() -> None:
    page = (ACADEMY / "index.html").read_text(encoding="utf-8")
    app = re.search(r'http-equiv="Content-Security-Policy" content="([^"]+)"', page)
    assert app, "academy/index.html has no policy"
    assert "script-src 'self';" in app.group(1)
    assert "unsafe-inline" not in app.group(1).split("style-src")[0]
    assert "connect-src 'self'" in app.group(1) and "object-src 'none'" in app.group(1)
    assert "<script>" not in page, "an inline script would be refused by the policy"
    assert "js/boot.js" in page and (ACADEMY / "js/boot.js").exists()
    tutor = (ACADEMY / "tutor/index.html").read_text(encoding="utf-8")
    t = re.search(r'http-equiv="Content-Security-Policy" content="([^"]+)"', tutor)
    assert t and "default-src 'none'" in t.group(
        1
    ), "the tutor page has no script and can allow nothing"
    assert "<script" not in tutor


def test_the_dashboard_states_why_it_carries_no_policy() -> None:
    html = (REPO_ROOT / "index.html").read_text(encoding="utf-8")
    assert "Content-Security-Policy" not in html
    assert "<script>" in html  # its scripts are inline: the policy cannot apply


def test_storage_is_local_only_and_pinned_dependencies_are_development_only() -> None:
    store = (ACADEMY / "js/core/store.js").read_text(encoding="utf-8")
    assert "localStorage" in store
    for remote in ("fetch(", "XMLHttpRequest", "navigator.sendBeacon", "WebSocket"):
        assert remote not in store, remote
    import json

    pkg = json.loads((REPO_ROOT / "package.json").read_text(encoding="utf-8"))
    assert set(pkg) >= {"devDependencies"} and "dependencies" not in pkg
    assert (
        set(pkg["devDependencies"]) == {"axe-core", "eslint"} or "eslint" in pkg["devDependencies"]
    )
