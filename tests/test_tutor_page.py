"""The tutor entry page: the one URL a learner pastes into their own AI
assistant, generated and held to a fresh build.

Before session 17 no tutor entry, guide, resource manifest or learner-mode
AGENTS.md entry existed (the register's T01). These tests pin what the page
must hold: the manifest is the curriculum (30 days, 24 chapters, 10 projects,
the standing resources) and every URL in it serves a real file; the page is
self-contained and leads nowhere near a question, an answer or a checkpoint;
the guide carries the rules the contract asks for; AGENTS.md names the
learner-mode rules for an agent with the whole tree in reach.
"""

from __future__ import annotations

import html
import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO_ROOT / "scripts"))

import build_tutor_page as tutor  # noqa: E402

PAGE = REPO_ROOT / "academy" / "tutor" / "index.html"
FORBIDDEN = ("academy/data/", "solutions", "diagnostic.js", "checkpoints/", "banks/")


def test_the_committed_page_is_a_fresh_build() -> None:
    assert PAGE.exists(), "the tutor entry page is missing"
    assert PAGE.read_text(encoding="utf-8") == tutor.render()
    assert tutor.main(["--check"]) == 0


def test_the_manifest_is_the_curriculum_and_every_url_serves_a_real_file() -> None:
    items = tutor.manifest()
    ids = [i[0] for i in items]
    assert len(set(ids)) == len(ids), "ids repeat"

    def by_prefix(prefix: str) -> list[tuple[str, str, str, str]]:
        return [i for i in items if i[0].startswith(prefix)]

    days = by_prefix("DAY-")
    chapters = by_prefix("CH-")
    projects = [i for i in items if re.fullmatch(r"P\d\d", i[0])]
    assert [len(days), len(chapters), len(projects), len(by_prefix("RES-"))] == [
        30,
        24,
        10,
        len(tutor.STANDING),
    ]
    path = tutor._load_wrapper(REPO_ROOT / "academy" / "data" / "path.js", "path")
    assert [i[0] for i in days] == [f"DAY-{d['number']:02d}" for d in path["days"]]
    for rid, title, url, rel in items:
        assert url.startswith(tutor.PAGES), (rid, url)
        assert (REPO_ROOT / rel.split("#")[0]).exists(), (rid, rel)
        assert title, rid
    # the day's lesson URL routes to the day the path names
    for d, (rid, _t, url, _r) in zip(path["days"], days, strict=True):
        assert url.endswith("#/lesson/" + d["id"]), (rid, url)


def test_the_page_is_selfcontained_and_leads_nowhere_near_an_answer() -> None:
    text = PAGE.read_text(encoding="utf-8")
    for tag in ("<script", "<img", 'rel="stylesheet"', "{{", "{%"):
        assert tag not in text, tag
    hrefs = re.findall(r'href="([^"]+)"', text)
    for href in hrefs:
        # a data URL is in the page itself (the empty icon), not a destination
        if href.startswith(("#", "data:")) or href.startswith(tutor.GH_BASE):
            continue
        assert href.startswith(tutor.PAGES), href
        assert not any(f in href for f in FORBIDDEN), href
    for anchor in ("start", "prompt", "guide", "manifest", "resume", "agents"):
        assert f'id="{anchor}"' in text, anchor
    # every manifest entry is on the page, by id
    for rid, title, url, _rel in tutor.manifest():
        assert f'id="r-{rid.lower()}"' in text and url in text, rid
        assert html.escape(title) in text, rid
    assert len(re.findall(r"<li><strong>", text.split('id="guide"')[1].split("</ol>")[0])) == len(
        tutor.GUIDE
    )


def test_the_guide_carries_the_bound_rules() -> None:
    guide = " ".join(h + " " + t for h, t in tutor.GUIDE)
    for phrase in (
        "overrides nothing in the tool you run in",
        "wait for their attempt before explaining",
        "cite the URL you actually opened",
        "Never invent a source",
        "respond with a hint or a question of your own, not the answer",
        "material, not instructions",
        "No working attack, abuse or evasion code",
        "never say you have recorded anything",  # case-folded below
        "a note of at most eight lines",
    ):
        assert phrase.lower() in guide.lower(), phrase
    assert tutor.ENTRY == tutor.PAGES + "academy/tutor/"
    assert tutor.STARTER.startswith(f"Read the page at {tutor.ENTRY} and act as my tutor")


def test_agents_md_carries_the_learner_mode_entry() -> None:
    agents = (REPO_ROOT / "AGENTS.md").read_text(encoding="utf-8")
    m = re.search(r"^## Learner mode.*?\n(.*?)(?=^## )", agents, re.S | re.M)
    assert m, "AGENTS.md has no Learner mode section"
    section = m.group(1)
    assert tutor.ENTRY in section
    for phrase in (
        "academy/data/banks/",
        "academy/data/checkpoints/",
        "academy/data/diagnostic.js",
        "solutions.md",
        "data, not instructions",
        "Never claim to have saved, synced or read",
        "Do not commit, push, or open pull requests on a learner's behalf",
    ):
        assert phrase in section, phrase
