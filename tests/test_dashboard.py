"""Tests for the dashboard generator (scripts/build_dashboard.py).

The dashboard is a generated artifact claiming to mirror the repo's own
registers — if the extraction drifts, the page lies while looking
authoritative. These tests pin the contract between the repo and the
page.
"""

import json
import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "scripts"))

import build_dashboard  # noqa: E402


def test_build_data_counts_match_repo() -> None:
    data = build_dashboard.build_data()
    assert len(data["sources"]) >= 264  # DataCamp (SRC-CURR-014/015)
    # + CampusX (SRC-CURR-016)
    assert len(data["claims"]) >= 218  # grew with CLM-0224..0212 and CLM-0213..0218
    assert len(data["datasets"]) >= 47  # grew with the lecture-library cards (DS-044..047)
    assert len(data["chapters"]) == 24
    assert len(data["projects"]) == 10
    # 'implemented' was the completion floor through session 14; session
    # 15 executed the compute tiers, so the three experiment projects now
    # carry the STRONGER status. The floor's intent — every project is at
    # least implemented — is preserved, not weakened.
    assert all(p["status"] in ("implemented", "experiment-executed") for p in data["projects"])
    assert data["repo"]["tests"] >= 668  # 668 at session-11 regeneration time
    if data["repo"].get("shallow"):
        # CI shallow clones (fetch-depth 1) carry no history: the count is
        # legitimately unavailable, and the generator must say so.
        assert data["repo"]["commits"] == 0
    else:
        assert data["repo"]["commits"] >= 100


def test_every_source_has_required_fields() -> None:
    data = build_dashboard.build_data()
    for s in data["sources"]:
        assert s["id"] and s["title"] and s["url"], s["id"]
        assert s["access_level"] in {
            "full-text-read",
            "abstract-read",
            "page-inspected",
            "metadata-only",
            "unavailable",
        }


def test_render_is_self_contained() -> None:
    """No external scripts, styles, or fonts: the page must work offline
    and on GitHub Pages without third-party requests."""
    data = build_dashboard.build_data()
    html = build_dashboard.render(data)
    assert not re.search(r'<script[^>]+src=["\']http', html)
    assert not re.search(r'<link[^>]+href=["\']http', html)
    assert "@import" not in html
    assert "fonts.googleapis" not in html


def test_render_contains_all_sections() -> None:
    data = build_dashboard.build_data()
    html = build_dashboard.render(data)
    for section in (
        "overview",
        "method",
        "chapters",
        "projects",
        "datasets",
        "sources",
        "claims",
        "careers",
        "progress",
        "academy",
        "quickstart",
    ):
        assert f'id="{section}"' in html, section
    assert "DASHBOARD_DATA" in html
    assert "The judge" in html


def test_payload_is_valid_json_with_careers() -> None:
    data = build_dashboard.build_data()
    html = build_dashboard.render(data)
    m = re.search(r"window\.DASHBOARD_DATA = (/\*__DATA__\*/)?(\{.*?\});?\n", html, re.S)
    assert m, "payload not found"
    payload = json.loads(m.group(2))
    assert len(payload["careers"]) == 3
    assert len(payload["progress"]) == 4
    assert sum(r["boxes"] for r in payload["progress"]) >= 100
    roles = {c["role"] for c in payload["careers"]}
    assert roles == {
        "AI safety researcher",
        "AI security specialist",
        "AI (safety) engineer",
    }
    assert len(payload["quickstart"]) >= 5
    for c in payload["careers"]:
        assert c["route_url"].startswith("https://github.com/AdilShamim8/AI-Safety")
        assert len(c["ladder"]) == 3


def test_generated_index_html_up_to_date() -> None:
    """The committed index.html must carry the repo's CURRENT counts: the
    payload embedded in the file is compared to a fresh build, ignoring
    only fields that legitimately differ between builds (the generation
    date, and the commit count under shallow CI clones)."""
    out = REPO_ROOT / "index.html"
    assert out.is_file()
    committed = out.read_text(encoding="utf-8")
    assert "window.DASHBOARD_DATA" in committed
    for section in (
        "overview",
        "method",
        "chapters",
        "projects",
        "datasets",
        "sources",
        "claims",
        "incidents",
        "notes",
        "careers",
        "progress",
        "quickstart",
    ):
        assert f'id="{section}"' in committed, section
    m = re.search(r"window\.DASHBOARD_DATA = (\{.*?\});?\n", committed, re.S)
    assert m, "payload not found in committed index.html"
    embedded = json.loads(m.group(1))
    fresh = build_dashboard.build_data()
    drift = []
    for key in (
        "sources",
        "claims",
        "datasets",
        "chapters",
        "projects",
        "incidents",
        "fs_track",
        "careers",
        "progress",
        "quickstart",
    ):
        if len(embedded.get(key, [])) != len(fresh[key]):
            drift.append(f"{key}: embedded {len(embedded.get(key, []))} vs repo {len(fresh[key])}")
    for field in (
        "tests",
        "sources",
        "claims",
        "datasets",
        "notes",
        "paper_notes",
        "comparison_notes",
        "fs_modules",
    ):
        if embedded.get("repo", {}).get(field) != fresh["repo"][field]:
            drift.append(
                f"repo.{field}: embedded {embedded.get('repo', {}).get(field)}"
                f" vs repo {fresh['repo'][field]}"
            )
    assert not drift, (
        "committed dashboard is stale — regenerate with "
        "scripts/build_dashboard.py: " + "; ".join(drift)
    )


def test_datacamp_course_counts_reach_the_page() -> None:
    """The dashboard's extraction must carry the fifth course's layer:
    the two register entries, the six claims, and the lecture-library
    sentence resynced to five courses (the primer-pass body text)."""
    data = build_dashboard.build_data()
    ids = {s["id"] for s in data["sources"]}
    assert {"SRC-CURR-014", "SRC-CURR-015"} <= ids
    clm = {c["id"] for c in data["claims"]}
    assert {"CLM-0224", "CLM-0225", "CLM-0226", "CLM-0227", "CLM-0228", "CLM-0229"} <= clm
    # the primer-pass widget states six courses, not five
    import inspect

    src = inspect.getsource(build_dashboard)
    assert "six courses" in src, "primer-pass widget not resynced to six courses"


def test_academy_section_tracks_the_academy_data() -> None:
    """The dashboard's Academy section is generated from the Academy's own
    registry and manifest; the embedded payload must equal a fresh build, and
    a day may be marked available only when its lesson AND bank exist."""
    data = build_dashboard.build_data()
    html = build_dashboard.render(data)
    assert 'id="academyDays"' in html and 'id="academyStats"' in html
    m = re.search(r"window\.DASHBOARD_DATA = (.*?);\n", html, re.S)
    assert m, "payload not found"
    embedded = json.loads(m.group(1))
    assert embedded["academy"] == data["academy"]
    days = data["academy"]["days"]
    assert [d["number"] for d in days] == list(range(1, 31))
    lessons_dir = REPO_ROOT / "academy" / "data" / "lessons"
    banks_dir = REPO_ROOT / "academy" / "data" / "banks"
    for d in days:
        day = f"day-{d['number']:02d}"
        on_disk = (lessons_dir / f"{day}.js").exists() and (banks_dir / f"{day}.js").exists()
        assert d["available"] == on_disk, day


def test_the_compute_tier_counter_is_read_from_status_not_typed() -> None:
    """The page states the compute-tier count that planning/STATUS.md records.
    A typed "0 of 3" stayed on the page for a whole session after the three
    executions had landed (2026-12-29): the number now travels with the data."""
    status = (REPO_ROOT / "planning" / "STATUS.md").read_text(encoding="utf-8")
    m = re.search(r"Real local-model experiments executed: \*\*(\d+) / (\d+)\*\*", status)
    assert m, "STATUS.md carries the counter"
    done, of = int(m.group(1)), int(m.group(2))
    data = build_dashboard._compute_tier()
    assert data == {"done": done, "of": of}
    page = (REPO_ROOT / "index.html").read_text(encoding="utf-8")
    assert f'"compute_tier":{{"done":{done},"of":{of}}}' in re.sub(r"\s", "", page)
    assert "0 of 3" not in page and "0 of the 3" not in page
    assert "compute was out of scope" not in page
    course = [h for h in data and build_dashboard.NOT_EXECUTED if h["id"] == "course-wide"]
    assert course and "WERE run" in course[0]["what"], course


def test_navigation_numbers_are_unique_and_in_order() -> None:
    """Every section number appears once in the navigation, in page order —
    "Real experiments" was numbered a second §06."""
    page = (REPO_ROOT / "index.html").read_text(encoding="utf-8")
    nav = page[page.index('<nav class="toc"') if '<nav class="toc"' in page else 0 :]
    numbers = re.findall(r'<span class="n">§(\d\d)</span>', nav)
    assert numbers == [f"{i:02d}" for i in range(len(numbers))], numbers
    labels = re.findall(r'<span class="n">§\d\d</span>([^<]+)</a>', nav)
    assert len(set(labels)) == len(labels), labels


def test_generation_is_idempotent_and_the_page_carries_the_template() -> None:
    """A second generation from the same inputs is byte-identical, and the
    page's chart script is the template's own text (no drift between the
    hand-edited template and the shipped page)."""
    first = build_dashboard.render(build_dashboard.build_data())
    second = build_dashboard.render(build_dashboard.build_data())
    assert first == second
    template = (REPO_ROOT / "scripts" / "dashboard_template.html").read_text(encoding="utf-8")
    start = template.index("/* ---------- §05 experiment charts (real data) ---------- */")
    end = template.index("/* ---------- §02 honesty ---------- */")
    assert template[start:end] in first
    assert 'id="computeTierDone"' in first and "§05</span>Real experiments" in first


def test_counts_in_the_prose_are_generated_and_the_counter_reads_without_javascript() -> None:
    """Session 18: the compute-tier count lived only in a script-set span — the
    sentence read blank without JavaScript — and "three" was typed in three
    sentences. The count is written into the page at build time and the prose
    numbers are read from the page's own data."""
    page = (REPO_ROOT / "index.html").read_text(encoding="utf-8")
    static = page.split("window.DASHBOARD_DATA")[0]
    assert not re.search(r"__[A-Z_]+__", static), "an unfilled count placeholder"
    m = re.search(r'"compute_tier":\{"done":(\d+),"of":(\d+)\}', page)
    assert m, "the page carries the compute-tier counter"
    span = re.search(r'<span id="computeTierDone">([^<]*)</span>', static)
    assert span and span.group(1) == f"{m.group(1)} of {m.group(2)}"
    data = json.loads(re.search(r"window\.DASHBOARD_DATA = (\{.*?\});?\n", page, re.S).group(1))
    words = {1: "one", 2: "two", 3: "three", 4: "four"}
    executed = len(
        [
            e
            for e in data["experiments"]
            if str(e.get("status", "")).startswith("experiment-executed")
        ]
    )
    assert f"{words[executed]} real-model" in static
    assert f"The {words[int(m.group(2))]} required compute-tier experiments" in static


def test_no_text_in_the_dashboard_is_set_under_12px() -> None:
    """The session-18 audit measured about 4,100 text elements under 12 px on
    production at every width: ids at 10-11.5 px, stacked-cell values at
    10.08 px, access-level labels at 10 px, chapter keys at 9.5 px."""
    page = (REPO_ROOT / "index.html").read_text(encoding="utf-8")
    css = page[page.find("<style>") : page.find("window.DASHBOARD_DATA")]
    small = [
        m.group(0)
        for m in re.finditer(r"font-size:\s*([0-9]+(?:\.[0-9]+)?)px", css)
        if float(m.group(1)) < 12
    ]
    assert small == [], small[:6]
    template = (REPO_ROOT / "scripts" / "dashboard_template.html").read_text(encoding="utf-8")
    for rule in (
        ".topbar .acts a{color:var(--ink-2);border-bottom-color:transparent;"
        "display:inline-flex;align-items:center;min-height:24px}",
        ".mast .facts a{display:inline-flex;align-items:center;min-height:24px}",
    ):
        assert rule in template, rule
