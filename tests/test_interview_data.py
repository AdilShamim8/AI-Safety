"""The interview banks, derived by `scripts/build_academy_data.py` from
`interviews/questions/*.md`.

Before session 17 (REPAIR_ISSUES I01) the three pages structured as rounds —
the honesty round, the system-design prompts, the project deep-dive — converted
to no questions and were linked, not converted; seven of the thirty answers
opened nothing in the corpus; and no answer used a fragment. These tests hold
the conversion, the links and the fragments to the pages on disk.
"""

from __future__ import annotations

import json
import re
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
WRAPPER = re.compile(r'^ACADEMY_DEFINE\("[^"]+",\s*(.*)\);\s*$', re.S)
HEADING = re.compile(r"^#{1,6}\s+(.+?)\s*#*\s*$")
SEVEN_WITHOUT_LINKS = (
    "iv-behavioral-2",
    "iv-behavioral-3",
    "iv-behavioral-4",
    "iv-governance-1",
    "iv-governance-2",
    "iv-governance-3",
    "iv-governance-4",
)


def banks() -> list[dict]:
    text = (REPO / "academy" / "data" / "interviews.js").read_text(encoding="utf-8")
    return json.loads(WRAPPER.match(text).group(1))["banks"]


def questions() -> dict[str, dict]:
    return {q["id"]: q for bank in banks() for q in bank["questions"]}


def slug(title: str) -> str:
    """A heading's anchor as GitHub renders it: lower case, punctuation gone,
    each space a hyphen."""
    return re.sub(r"\s", "-", re.sub(r"[^\w\s-]", "", title.lower()))


def anchors(rel: str) -> set[str]:
    lines = (REPO / rel).read_text(encoding="utf-8").split("\n")
    return {slug(m.group(1)) for m in map(HEADING.match, lines) if m}


def test_the_three_rounds_are_banks_and_the_five_lists_are_unchanged() -> None:
    by_id = {b["id"]: len(b["questions"]) for b in banks()}
    assert by_id == {
        "behavioral": 5,
        "coding": 10,
        "governance": 5,
        "honesty-round": 4,
        "project-deep-dive": 1,
        "red-team-reading": 3,
        "system-design": 3,
        "theory": 7,
    }, by_id
    q = questions()
    assert q["iv-honesty-round-1"]["q"] == "What did you not test?"
    assert q["iv-honesty-round-1"]["a"].startswith("Always answer with the list")
    for n, prompt in enumerate("ABC", 1):
        assert q[f"iv-system-design-{n}"]["q"].startswith(f"Prompt {prompt}: ")
    assert "Greshake note" in q["iv-honesty-round-1"]["a"], "the named gap links its note"
    deep = q["iv-project-deep-dive-1"]
    assert deep["q"].startswith("Present one artifact you built")
    for move in ("Move 1", "Move 2", "Move 3", "Move 4"):
        assert move in deep["a"], move
    assert "the [example report](projects/p01-evaluation-harness/example-report.md)" in deep["a"]


def test_every_answer_opens_the_corpus() -> None:
    q = questions()
    assert len(q) == 38
    without = sorted(i for i, x in q.items() if not x["links"])
    assert without == [], without
    for i in SEVEN_WITHOUT_LINKS:
        assert q[i]["links"], i


def test_a_fragment_names_a_real_heading() -> None:
    fragments = 0
    for x in questions().values():
        for link in x["links"]:
            path, _, frag = link["href"].partition("#")
            if re.match(r"^(https?:|mailto:|#)", link["href"]):
                continue
            assert (REPO / path).exists(), (x["id"], link)
            assert not link["href"].startswith("../"), (x["id"], link)
            if frag:
                fragments += 1
                assert frag in anchors(path), (x["id"], link)
    assert fragments >= 6, fragments
