"""Repository links, in a real browser. On the baseline (`ac4e42b`) the
Resource Library dropped the `chapters/` and `projects/` prefixes from its
generated directory maps (404 under both mounts) and linked a templates index
that does not exist; every Markdown link was hard-wired to one owner's fork;
interview answers showed raw `[label](url)` syntax. These reproduce first,
then hold the fixes."""

from __future__ import annotations

from pathlib import Path
from urllib.parse import urljoin, urlsplit

import pytest
from playwright.sync_api import Page

REPO = Path(__file__).resolve().parents[2]
GITHUB_BLOB = "/blob/HEAD/"
ROUTES = [
    "#/start",
    "#/path",
    "#/library",
    "#/diagnostic",
    "#/mastery",
    "#/map",
    "#/research",
    "#/capstone",
    "#/portfolio",
    "#/tutor",
    "#/lesson/day-04",
    "#/lesson/day-09",
    "#/lesson/day-29",
    "#/labs/causal-patching",
    "#/labs/steering-clamp",
]


def anchors(page: Page) -> list[tuple[str, str]]:
    return page.evaluate(
        "Array.from(document.querySelectorAll('main a[href]'))"
        ".map(a => [a.getAttribute('href'), a.textContent])"
    )


def settle(page: Page, route: str) -> None:
    page.wait_for_selector("h1")
    page.wait_for_timeout(500)  # lazily loaded data and late builds
    if route.startswith("#/labs/"):
        page.wait_for_selector(".lab-out")


def assert_resolves(page: Page, href: str, http: bool) -> None:
    """A generated link resolves: a Pages file on this origin, a real path in
    this repository (case-sensitive) when it names one, or an external URL."""
    if href.startswith(("#", "mailto:", "javascript:")) or href == "":
        return
    if "/blob/" in href and "://github.com/" in href:  # Markdown routed to the rendered file
        path = urlsplit(href).path.split(GITHUB_BLOB, 1)[1]
        assert (REPO / path).exists(), f"{href}: no such path in the repository"
        return
    if href.startswith("http") and not href.startswith(page.url.split("/academy/")[0]):
        return  # an external source, not ours to vouch for
    if http:
        status = page.request.get(urljoin(page.url, href)).status
        assert status == 200, f"{href}: HTTP {status}"
    else:
        target = (REPO / "academy" / href).resolve()
        assert target.exists(), f"{href}: no such file"


def test_every_link_on_the_library_page_resolves(academy: str, page: Page) -> None:
    http = academy.startswith("http")
    page.goto(academy + "#/library")
    page.wait_for_selector(".card")
    page.wait_for_timeout(400)
    found = anchors(page)
    assert len(found) >= 60, len(found)
    for href, _ in found:
        assert_resolves(page, href, http)
    chapter = [h for h, t in found if t == "read"]
    assert chapter and all(
        "/chapters/" in "/" + h.split(GITHUB_BLOB)[-1] for h in chapter
    ), chapter[:3]
    projects = [h for h, t in found if t.startswith("the project")]
    assert projects and all(
        "/projects/" in "/" + h.split(GITHUB_BLOB)[-1] for h in projects
    ), projects[:3]
    # the eight templates are listed by name under Standing resources
    names = {
        "chapter",
        "dataset card",
        "experiment report",
        "incident review",
        "paper note",
        "research proposal",
        "safety case",
        "threat model",
    }
    templates = [h for h, t in found if t in names]
    assert len(templates) == 8 and len(set(templates)) == 8, templates
    assert not any(h.endswith("templates/README.md") for h, _ in found)
    assert not page.errors, page.errors[:4]


def test_markdown_routes_to_the_rendered_file_and_local_files_resolve_offline(
    academy: str, page: Page
) -> None:
    http = academy.startswith("http")
    page.goto(academy + "#/start")
    page.wait_for_selector("h1")
    url = page.evaluate(
        """(http) => ({
             external: Academy.util.repoUrl('https://example.org/x?y=1'),
             mail: Academy.util.repoUrl('mailto:a@b.c'),
             doubled: Academy.util.repoUrl('academy/README.md'),
             chapter: Academy.util.repoUrl(
               '../chapters/01-risk-models-and-research-epistemics/README.md#top'),
             yaml: Academy.util.repoUrl('planning/content-matrix.yaml'),
             deep: Academy.util.repoUrl('../../chapters/02-x/README.md'),
           })""",
        http,
    )
    assert url["external"] == "https://example.org/x?y=1", url  # never prefixed
    assert url["mail"] == "mailto:a@b.c", url
    if http:
        assert "github.com/" in url["chapter"] and url["chapter"].endswith("README.md#top"), url
        assert url["chapter"].split(GITHUB_BLOB)[0].startswith("https://github.com/"), url
        # the repository path of a file in this directory is exact — nothing doubled
        assert (
            url["doubled"] == "https://github.com/AdilShamim8/AI-Safety/blob/HEAD/academy/README.md"
        ), url
        assert (
            url["yaml"] == "../planning/content-matrix.yaml"
        ), url  # non-Markdown stays on the site
        assert url["deep"].split(GITHUB_BLOB)[-1] == "chapters/02-x/README.md", url
    else:
        assert (
            url["chapter"] == "../chapters/01-risk-models-and-research-epistemics/README.md#top"
        ), url
        assert url["doubled"] == "README.md", url
        assert url["yaml"] == "../planning/content-matrix.yaml", url
    # a fork deploying under its own Pages host routes to its own files
    base = page.evaluate("""() => ['https://someone.github.io/AI-Safety/academy/index.html',
                  'https://adilshamim8.github.io/AI-Safety/academy/index.html',
                  'https://safety.example.org/academy/index.html']
                 .map(u => Academy.util.repoBaseFor(u))""")
    assert base[0] == "https://github.com/someone/AI-Safety/blob/HEAD/", base
    assert base[1] == "https://github.com/adilshamim8/AI-Safety/blob/HEAD/", base
    assert (
        base[2] == "https://github.com/AdilShamim8/AI-Safety/blob/HEAD/"
    ), base  # the configured default


def test_every_link_on_every_view_resolves(academy: str, page: Page) -> None:
    http = academy.startswith("http")
    seen = 0
    for route in ROUTES:
        page.goto(academy + route)
        settle(page, route)
        for href, _text in anchors(page):
            assert_resolves(page, href, http)
            seen += 1
        assert not [e for e in page.errors if "pageerror" in e], (route, page.errors[:4])
    assert seen >= 40, seen


def test_interview_answers_render_links_that_resolve(academy: str, page: Page) -> None:
    http = academy.startswith("http")
    page.goto(academy + "#/interview")
    page.wait_for_selector("select[aria-label='Question bank']")
    page.select_option("select[aria-label='Question bank']", value="behavioral")
    page.select_option("select[aria-label='How many questions']", value="1")
    page.click("button:text-is('Start')")
    page.fill("section.interview textarea", "An answer of a proper length, two sentences at least.")
    page.click("button:text-is('Save my answer and open the comparison')")
    expect_open = page.locator("section.interview details.reveal")
    expect_open.wait_for()
    text = page.inner_text("section.interview details.reveal")
    assert "](" not in text, "raw Markdown link syntax shown as text: " + text[:120]
    links = page.evaluate(
        "Array.from(document.querySelectorAll('section.interview details.reveal a'))"
        ".map(a => a.getAttribute('href'))"
    )
    assert links, "the answer's links should render as links"
    for href in links:
        assert_resolves(page, href, http)


def test_the_data_build_rebases_answer_links_and_keeps_fragments(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    """build_academy_data.py re-bases an answer's links to the repository root and
    keeps a fragment; a link that does not resolve stops the build."""
    import importlib.util

    spec = importlib.util.spec_from_file_location(
        "build_academy_data", REPO / "scripts" / "build_academy_data.py"
    )
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    (tmp_path / "courses").mkdir()
    (tmp_path / "courses" / "ledger.md").write_text("# Ledger\n", encoding="utf-8")
    (tmp_path / "interviews" / "questions").mkdir(parents=True)
    source = (
        '# The bank\n\n**Q1. "A question?"**\n'
        "See the [ledger](../../courses/ledger.md#entries) for the format, "
        "and [outside](https://example.org/x).\n"
    )
    (tmp_path / "interviews" / "questions" / "bank.md").write_text(source, encoding="utf-8")
    monkeypatch.setattr(mod, "REPO", tmp_path)
    banks = mod.build_interviews()["banks"]
    q = banks[0]["questions"][0]
    assert q["links"][0] == {"label": "ledger", "href": "courses/ledger.md#entries"}, q
    assert "](courses/ledger.md#entries)" in q["a"] and "](" in q["a"]
    assert q["links"][1]["href"] == "https://example.org/x", q  # external links are left alone
    (tmp_path / "interviews" / "questions" / "bank.md").write_text(
        '# The bank\n\n**Q1. "A question?"**\nA [broken](../../nowhere.md) link.\n',
        encoding="utf-8",
    )
    with pytest.raises(SystemExit, match="broken link"):
        mod.build_interviews()  # a link that does not resolve stops the build


def test_shipped_interview_data_is_rebased() -> None:
    text = (REPO / "academy" / "data" / "interviews.js").read_text(encoding="utf-8")
    assert "](../" not in text, "answer links are re-based to the repository root"
