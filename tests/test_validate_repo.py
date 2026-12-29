"""Tests for the repository pre-commit validator.

The validator enforces the honesty infrastructure (register schemas, local
link integrity, artifact hygiene), so it gets its own regression tests: if
the validator silently stops catching violations, every downstream guarantee
weakens.
"""

import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "scripts"))

import validate_repo  # noqa: E402

FULL_SOURCE_ENTRY = """\
sources:
  - id: SRC-TEST-001
    title: "t"
    authors_or_organization: "t"
    url: "https://example.com"
    source_type: commentary
    publication_date: null
    version: null
    accessed_on: 2026-10-21
    access_level: page-inspected
    evidence_class: synthesis
    peer_review_status: unknown
    supports: ["x"]
    limitations: "t"
    license: unknown
"""


def _make_git_repo(tmp_path: Path) -> Path:
    (tmp_path / ".git").mkdir()
    return tmp_path


def test_datacamp_companion_survives_validation():
    """The generated fifth-course layer must pass the link-integrity
    check: every relative link in the 44 notes and the analysis pages
    resolves on disk (the through-lines, the crosswalk references, and
    the navigate lines)."""

    base = REPO_ROOT / "courses" / "datacamp-ai-security-risk"
    md_files = sorted(base.glob("*.md"))
    assert len(md_files) == 50, f"expected 50 files, found {len(md_files)}"
    link_re = validate_repo.LINK_RE
    checked = 0
    for f in md_files:
        text = f.read_text(encoding="utf-8")
        for m in link_re.finditer(text):
            target = m.group(1)
            if target.startswith(("http://", "https://", "#", "mailto:")):
                continue
            resolved = (f.parent / target.split("#")[0]).resolve()
            assert resolved.exists(), f"{f.name}: broken local link {target}"
            checked += 1
    assert checked >= 150, f"suspiciously few links checked: {checked}"


def test_campusx_companion_survives_validation():
    """The generated sixth-course layer must pass the link-integrity
    check: every relative link in the 14 notes and the five analysis
    pages resolves on disk."""

    base = REPO_ROOT / "courses" / "campusx-ai-security-guardrails"
    md_files = sorted(base.glob("*.md"))
    assert len(md_files) == 20, f"expected 20 files, found {len(md_files)}"
    link_re = validate_repo.LINK_RE
    checked = 0
    for f in md_files:
        text = f.read_text(encoding="utf-8")
        for m in link_re.finditer(text):
            target = m.group(1)
            if target.startswith(("http://", "https://", "#", "mailto:")):
                continue
            resolved = (f.parent / target.split("#")[0]).resolve()
            assert resolved.exists(), f"{f.name}: broken local link {target}"
            checked += 1
    assert checked >= 60, f"suspiciously few links checked: {checked}"


def test_repo_itself_passes_validation():
    errors = (
        validate_repo.check_yaml(REPO_ROOT)
        + validate_repo.check_links(REPO_ROOT)
        + validate_repo.check_sizes(REPO_ROOT)
        + validate_repo.check_liquid(REPO_ROOT)
    )
    assert errors == [], errors


def test_broken_local_link_is_caught(tmp_path):
    _make_git_repo(tmp_path)
    (tmp_path / "page.md").write_text("[missing](nope.md)\n", encoding="utf-8")
    errors = validate_repo.check_links(tmp_path)
    assert any("nope.md" in e for e in errors), errors


def test_external_and_anchor_links_are_ignored(tmp_path):
    _make_git_repo(tmp_path)
    (tmp_path / "page.md").write_text(
        "[ok](https://example.com) [anchor](#section) [mail](mailto:a@b.c)\n",
        encoding="utf-8",
    )
    assert validate_repo.check_links(tmp_path) == []


def test_missing_register_fields_are_caught(tmp_path):
    _make_git_repo(tmp_path)
    research = tmp_path / "research"
    research.mkdir()
    (research / "source-register.yaml").write_text(
        "sources:\n  - id: SRC-X\n    title: x\n", encoding="utf-8"
    )
    errors = validate_repo.check_yaml(tmp_path)
    assert any("SRC-X" in e and "missing fields" in e for e in errors), errors


def test_invalid_access_level_is_caught(tmp_path):
    _make_git_repo(tmp_path)
    research = tmp_path / "research"
    research.mkdir()
    bad = FULL_SOURCE_ENTRY.replace("page-inspected", "skimmed")
    (research / "source-register.yaml").write_text(bad, encoding="utf-8")
    errors = validate_repo.check_yaml(tmp_path)
    assert any("invalid access_level" in e for e in errors), errors


def test_valid_register_entry_passes(tmp_path):
    _make_git_repo(tmp_path)
    research = tmp_path / "research"
    research.mkdir()
    (research / "source-register.yaml").write_text(FULL_SOURCE_ENTRY, encoding="utf-8")
    assert validate_repo.check_yaml(tmp_path) == []


def test_oversize_file_is_caught(tmp_path):
    _make_git_repo(tmp_path)
    big = tmp_path / "big.bin"
    big.write_bytes(b"x" * (validate_repo.MAX_FILE_BYTES + 1))
    errors = validate_repo.check_sizes(tmp_path)
    assert any("big.bin" in e for e in errors), errors


def test_liquid_sequence_in_a_rendered_file_is_caught(tmp_path):
    """The 2026-12-29 Pages outage: an unterminated double curly brace in a
    Markdown file Jekyll renders took the production site down for six pushes
    while CI stayed green. Rendered files must describe Liquid tokens in words."""
    _make_git_repo(tmp_path)
    (tmp_path / "page.md").write_text("a {{ x and b {% if y %}\n", encoding="utf-8")
    (tmp_path / "site.html").write_text("<p>{{ site.title }}</p>", encoding="utf-8")
    errors = validate_repo.check_liquid(tmp_path)
    assert any("page.md" in e for e in errors), errors
    assert any("site.html" in e for e in errors), errors


def test_liquid_braces_in_non_rendered_code_are_exempt(tmp_path):
    _make_git_repo(tmp_path)
    # a Python f-string and a JS template literal are not served content
    (tmp_path / "gen.py").write_text('x = f"{prefixed}{{{scaled}}}"\n', encoding="utf-8")
    (tmp_path / "app.js").write_text("const s = `${a}{{b}}`;", encoding="utf-8")
    assert validate_repo.check_liquid(tmp_path) == []


def test_describing_a_liquid_token_in_words_is_allowed(tmp_path):
    _make_git_repo(tmp_path)
    (tmp_path / "ok.md").write_text(
        "Never write a double-curly-brace Liquid sequence in a served file.\n", encoding="utf-8"
    )
    assert validate_repo.check_liquid(tmp_path) == []


def test_underscore_leading_asset_is_caught(tmp_path):
    """The 2026-12-29 production 404: GitHub Pages' Jekyll never publishes a
    path that starts with an underscore, so academy/js/labs/_registry.js existed
    in the repository, resolved in every local audit and file:// render, and was
    a 404 on the live site — the app loaded without its lab registry."""
    _make_git_repo(tmp_path)
    app = tmp_path / "academy" / "js" / "labs"
    app.mkdir(parents=True)
    (app / "_registry.js").write_text("// registry\n", encoding="utf-8")
    (app / "registry.js").write_text("// registry\n", encoding="utf-8")
    (tmp_path / "_drafts" / "page.md").parent.mkdir()
    (tmp_path / "_drafts" / "page.md").write_text("draft\n", encoding="utf-8")
    errors = validate_repo.check_underscore(tmp_path)
    assert any("labs/_registry.js" in e for e in errors), errors
    assert any("_drafts/page.md" in e for e in errors), errors
    assert not any("labs/registry.js" in e for e in errors), errors


def test_underscore_in_code_trees_is_exempt(tmp_path):
    _make_git_repo(tmp_path)
    # a private Python module and a test helper are never served content
    (tmp_path / "src" / "pkg" / "_helpers.js").parent.mkdir(parents=True)
    (tmp_path / "src" / "pkg" / "_helpers.js").write_text("x\n", encoding="utf-8")
    (tmp_path / "tests").mkdir()
    (tmp_path / "tests" / "_suite_canon.py").write_text("x = 1\n", encoding="utf-8")
    assert validate_repo.check_underscore(tmp_path) == []
