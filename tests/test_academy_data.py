"""Academy data instrument: the validator's verdict, plus self-tests that
prove the instrument catches what it claims to catch.

`scripts/validate_academy.py` is the single schema-and-reference check for
everything under academy/. These tests assert (a) it is green on the
committed tree, (b) the path really covers the curriculum, (c) the
instrument itself fails on known-bad inputs — a validator nobody tests is
a validator nobody trusts — and (d) no lesson carries a calendar date.
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

import pytest

REPO_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO_ROOT / "scripts"))

import build_academy_data  # noqa: E402
import validate_academy as va  # noqa: E402

DATA = REPO_ROOT / "academy" / "data"

# Lessons that have landed. Raised in the same commit as each day's content;
# the test fails if one of them disappears from disk.
AUTHORED_LESSONS: tuple[str, ...] = (
    "day-01",
    "day-02",
    "day-03",
    "day-04",
    "day-05",
    "day-06",
    "day-07",
    "day-08",
    "day-09",
    "day-10",
    "day-11",
    "day-12",
    "day-13",
    "day-14",
    "day-15",
    "day-16",
    "day-17",
    "day-18",
    "day-19",
    "day-20",
    "day-21",
    "day-22",
    "day-23",
    "day-24",
    "day-25",
    "day-26",
    "day-27",
    "day-28",
    "day-29",
    "day-30",
)

# A calendar DAY is a month name next to a day number, in either order
# ("15 March", "March 15"). The bare month name alone is not flagged: the
# modal verb ("the policy may refuse") is not a date, and a month-year in a
# source line is not a path day.
_MONTH = r"(january|february|march|april|may|june|july|august|september|october|november|december)"
CALENDAR_DAY = re.compile(
    rf"\b{_MONTH}\s+\d{{1,2}}\b|\b\d{{1,2}}\s+{_MONTH}\b|\b{_MONTH},?\s+\d{{4}}\b",
    re.I,
)
ISO_DATE = re.compile(r"\b20\d\d-\d\d-\d\d\b")


def _data_files() -> list[Path]:
    return sorted(DATA.rglob("*.js")) if DATA.exists() else []


def test_validator_is_green_on_the_committed_tree() -> None:
    rep = va.validate()
    assert not rep.hard, "\n".join(rep.hard[:20])


def test_path_covers_every_chapter_and_project_exactly() -> None:
    rep = va.Report()
    path = va.load_data_files(rep)["path"]
    chapters = [c for d in path["days"] for c in d["chapters"]]
    projects = [p for d in path["days"] for p in d["projects"]]
    assert sorted(chapters) == [f"{n:02d}" for n in range(1, 25)] and len(chapters) == 24
    assert sorted(set(projects)) == [f"P{n:02d}" for n in range(1, 11)]
    assert [d["id"] for d in path["days"]] == [f"day-{n:02d}" for n in range(1, 31)]
    assert all(d["number"] == i + 1 for i, d in enumerate(path["days"]))


def test_authored_lessons_ratchet() -> None:
    present = (
        {p.stem for p in (DATA / "lessons").glob("day-*.js")}
        if (DATA / "lessons").exists()
        else set()
    )
    missing = set(AUTHORED_LESSONS) - present
    assert not missing, f"authored lessons missing from disk: {sorted(missing)}"


def test_no_calendar_dates_in_academy_data() -> None:
    # the curriculum data only: interviews.js is a derived copy of prose that
    # legitimately cites dated facts ("the April 2026 update")
    for f in _data_files():
        if f.name == "interviews.js":
            continue
        text = f.read_text(encoding="utf-8")
        assert not CALENDAR_DAY.search(
            text
        ), f"{f.name} carries a calendar date (a month next to a day or year)"
        assert not ISO_DATE.search(text), f"{f.name} carries an ISO date"


def test_jekyll_safety_of_the_whole_academy_tree() -> None:
    rep = va.Report()
    va.check_jekyll_safety(rep)
    assert not rep.hard, rep.hard


def test_wrapper_parses_strict_json_and_rejects_anything_else() -> None:
    key, body = "lesson.day-99", {"schema": 1, "id": "day-99"}
    good = f'ACADEMY_DEFINE("{key}", {json.dumps(body)});\n'
    m = va.WRAPPER.match(good)
    assert m and m.group(1) == key and json.loads(m.group(2)) == body
    for not_a_wrapper in (
        f"window.A = {json.dumps(body)};",  # not the wrapper
        f'ACADEMY_DEFINE("{key}", {json.dumps(body)})',  # no semicolon
        f'// comment\nACADEMY_DEFINE("{key}", {{}});',  # anything before
        f'ACADEMY_DEFINE("{key}", {json.dumps(body)}); trailing',  # anything after
    ):
        assert not va.WRAPPER.match(not_a_wrapper), not_a_wrapper
    # the wrapper is only the first gate: the body must also be strict JSON
    trailing_comma = f'ACADEMY_DEFINE("{key}", {{"schema": 1,}});'
    m = va.WRAPPER.match(trailing_comma)
    assert m, "wrapper should match so the JSON gate can speak"
    with pytest.raises(json.JSONDecodeError):
        json.loads(m.group(2))


def _good_item(**over: object) -> dict:
    it = {
        "id": "d99-c1-recall",
        "type": "mc",
        "concept": "some-concept",
        "level": "recognition",
        "difficulty": 2,
        "prompt": "What does a proxy objective stand for?",
        "choices": [
            {"text": "The measurable stand-in the optimizer actually maximises", "correct": True},
            {"text": "The evaluator's scoring rubric", "correct": False},
            {"text": "The deployment configuration", "correct": False},
        ],
        "feedback": "A proxy objective is the measurable quantity an optimizer actually "
        "maximises in place of the intended objective, which is why the two can come apart.",
        "source": {"chapter": "03", "anchor": "§3", "src": ["SRC-PAPER-003"]},
    }
    it.update(over)
    return it


def test_instrument_catches_broken_items() -> None:
    srcs = va.load_sources()
    chapters = va.load_chapters()
    concepts = {"some-concept"}
    rep = va.Report()
    va.check_item(_good_item(), "bank.day-99", concepts, srcs, chapters, rep)
    assert not rep.hard, rep.hard
    bad = [
        _good_item(type="quiz"),
        _good_item(concept="undeclared"),
        _good_item(level="understanding"),
        _good_item(difficulty=9),
        _good_item(feedback="Wrong."),
        _good_item(choices=[{"text": "a", "correct": True}, {"text": "b", "correct": True}]),
        _good_item(choices=[{"text": "a", "correct": True}]),
        _good_item(source={"src": ["SRC-PAPER-999"]}),
        _good_item(source={"chapter": "99"}),
        _good_item(source={"anchor": "§1"}),
        _good_item(type="tf"),
        _good_item(type="numeric", answer=1),
        _good_item(type="short", accept=["only one"]),
        _good_item(type="free", model="short"),
        _good_item(interleave=["ghost"]),
    ]
    for i, it in enumerate(bad):
        rep = va.Report()
        va.check_item(it, "bank.day-99", concepts, srcs, chapters, rep)
        assert rep.hard, f"bad item {i} passed the instrument"


def test_instrument_catches_broken_lessons() -> None:
    srcs, chapters = va.load_sources(), va.load_chapters()
    items = {"d99-i1": {"id": "d99-i1"}, "d99-i2": {"id": "d99-i2"}}
    concept = {"id": "some-concept", "label": "x", "oneLine": "y", "prereqs": []}
    path_day = {"id": "day-99", "title": "T", "phase": 1, "lab": None}
    retrieve = {
        "id": "b1",
        "type": "retrieve",
        "modes": ["e", "s", "d"],
        "minutes": {"e": 10, "s": 15, "d": 15},
        "title": "r",
        "prompt": "p",
        "items": ["d99-i1", "d99-i2"],
        "reveal": "x",
    }
    les = {
        "schema": 1,
        "id": "day-99",
        "title": "T",
        "phase": 1,
        "objectives": ["a"] * 4,
        "concepts": [concept],
        "nonClaims": ["n"] * 2,
        "readings": [{"href": "../README.md", "label": "l", "why": "w", "modes": ["e"]}] * 2,
        "blocks": [retrieve],
    }
    rep = va.Report()
    va.check_lesson(
        les, path_day, items, {"some-concept"}, srcs, chapters, set(), {}, set(), rep, False
    )
    msgs = "\n".join(rep.hard)
    # the minimal lesson above must be reported for every missing required block
    for t in ("worked", "viz", "elaborate", "practice", "assess", "artifact", "deep"):
        assert f"needs ≥1 {t} block(s)" in msgs, t
    assert "has no concept block" in msgs
    # a lesson whose first block is not retrieve
    les2 = dict(les, blocks=[dict(retrieve, type="readings", items=[])])
    rep = va.Report()
    va.check_lesson(
        les2, path_day, items, {"some-concept"}, srcs, chapters, set(), {}, set(), rep, False
    )
    assert any("first block must be a retrieve" in m for m in rep.hard)
    # a broken reading href and a non-existent viz/lab id
    les3 = dict(les, readings=[{"href": "../NOPE.md", "why": "w", "modes": ["e"]}] * 2)
    rep = va.Report()
    va.check_lesson(
        les3, path_day, items, {"some-concept"}, srcs, chapters, set(), {}, set(), rep, False
    )
    assert any("broken file reference" in m for m in rep.hard)


def test_instrument_catches_a_block_that_lists_a_form_item() -> None:
    """A block that lists an item of an assessment, a checkpoint or the
    diagnostic shows it with its answer before its form (session 17 found
    seven such blocks: five practice blocks, a retrieve block, an interleave
    block): refused."""
    srcs, chapters = va.load_sources(), va.load_chapters()
    items = {"d99-i1": {"id": "d99-i1"}, "d99-i2": {"id": "d99-i2"}, "d99-a1": {"id": "d99-a1"}}
    concept = {"id": "some-concept", "label": "x", "oneLine": "y", "prereqs": []}
    path_day = {"id": "day-99", "title": "T", "phase": 1, "lab": None}
    retrieve = {
        "id": "b1",
        "type": "retrieve",
        "modes": ["e", "s", "d"],
        "minutes": {"e": 10, "s": 15, "d": 15},
        "title": "r",
        "prompt": "p",
        "items": ["d99-i1", "d99-i2"],
        "reveal": "x",
    }
    practice = {
        "id": "b2",
        "type": "practice",
        "modes": ["e", "s", "d"],
        "minutes": {"e": 10, "s": 15, "d": 15},
        "title": "p",
        "items": ["d99-a1"],
    }
    les = {
        "schema": 1,
        "id": "day-99",
        "title": "T",
        "phase": 1,
        "objectives": ["a"] * 4,
        "concepts": [concept],
        "nonClaims": ["n"] * 2,
        "readings": [{"href": "../README.md", "label": "l", "why": "w", "modes": ["e"]}] * 2,
        "blocks": [retrieve, practice],
    }
    rep = va.Report()
    va.check_lesson(
        les,
        path_day,
        items,
        {"some-concept"},
        srcs,
        chapters,
        set(),
        {},
        set(),
        rep,
        False,
        {"d99-a1"},
    )
    assert any("a practice block lists d99-a1, an item of an assessment" in m for m in rep.hard)
    rep = va.Report()
    va.check_lesson(
        les,
        path_day,
        items,
        {"some-concept"},
        srcs,
        chapters,
        set(),
        {},
        set(),
        rep,
        False,
        {"d99-i1"},
    )
    assert any("a retrieve block lists d99-i1, an item of an assessment" in m for m in rep.hard)


def test_registered_viz_kinds_and_their_required_keys_are_discovered_from_code() -> None:
    ids, required = va.registered("viz")
    assert {"chart-bar", "chart-line", "chart-interval", "chart-matrix"} <= ids
    assert required["chart-bar"] == ["labels", "series"]
    assert required["chart-flow"] == ["layers", "nodes", "edges"]


def test_a_viz_block_without_its_required_data_is_caught() -> None:
    srcs, chapters = va.load_sources(), va.load_chapters()
    items = {"d99-i1": {"id": "d99-i1"}}
    path_day = {"id": "day-99", "title": "T", "phase": 1, "lab": None}
    viz_ids, viz_required = va.registered("viz")
    les = {
        "schema": 1,
        "id": "day-99",
        "title": "T",
        "phase": 1,
        "objectives": ["a"] * 4,
        "concepts": [],
        "nonClaims": ["n"] * 2,
        "readings": [],
        "blocks": [
            {
                "id": "b1",
                "type": "viz",
                "viz": "chart-bar",
                "title": "t",
                "caption": "c",
                "questions": ["d99-i1"],
                "modes": ["e"],
                "minutes": {"e": 3},
            }
        ],
    }
    rep = va.Report()
    va.check_lesson(
        les, path_day, items, set(), srcs, chapters, viz_ids, viz_required, set(), rep, False
    )
    assert any("needs a data object" in m for m in rep.hard), rep.hard
    les["blocks"][0]["data"] = {"labels": ["a"]}
    rep = va.Report()
    va.check_lesson(
        les, path_day, items, set(), srcs, chapters, viz_ids, viz_required, set(), rep, False
    )
    assert any("needs data.'series'" in m for m in rep.hard), rep.hard


def test_generated_data_is_fresh() -> None:
    """Every generated data file — the manifest (the path page marks a day
    available from it) and each lab's data (the port is held to the expected
    values it carries) — must equal a fresh build over the files on disk,
    byte for byte."""
    built = build_academy_data.generated()
    assert built, "the generator produced nothing"
    for key, obj in built.items():
        path = build_academy_data._path_for(key)
        assert path.exists(), f"generated file missing: {path}"
        assert path.read_text(encoding="utf-8") == build_academy_data.render(key, obj), path


def test_every_lab_port_has_generated_data_with_expected_values() -> None:
    """The parity chain: a registered port ⇔ its generated data file, and that
    data carries the values the Python package computed (academy/tests/
    <id>.test.mjs holds the port to them)."""
    ids, _ = va.registered("labs")
    files = sorted(p.stem for p in (DATA / "labs").glob("*.js")) if (DATA / "labs").exists() else []
    assert sorted(ids) == files, (sorted(ids), files)
    for lid in files:
        text = (DATA / "labs" / f"{lid}.js").read_text(encoding="utf-8")
        lab = json.loads(text[len(f'ACADEMY_DEFINE("labs.{lid}", ') : -3])
        assert lab["id"] == lid
        assert "expected" in lab["data"], f"labs.{lid} carries no expected values to be held to"


def test_every_day_with_a_lesson_has_a_bank_and_vice_versa() -> None:
    rep = va.Report()
    data = va.load_data_files(rep)
    lessons = {k.split(".", 1)[1] for k in data if k.startswith("lesson.")}
    banks = {k.split(".", 1)[1] for k in data if k.startswith("bank.")} - {"diagnostic"}
    assert lessons == banks, (sorted(lessons - banks), sorted(banks - lessons))


def test_instrument_catches_prose_in_a_lab_command() -> None:
    """FIX-07: three shipped labs carried a note such as "(needs torch)" at the
    end of a command; copied verbatim, the command fails. Commands are pure."""
    projects = va.load_projects()
    base = {
        "schema": 1,
        "id": "probe-lab",
        "project": "P01",
        "day": "day-04",
        "title": "t",
        "intro": "i",
        "commands": ["uv run pytest tests/test_x.py"],
        "params": [],
    }
    rep = va.Report()
    va.check_lab(dict(base), projects, rep)
    assert not any("prose note" in h for h in rep.hard), rep.hard
    rep = va.Report()
    va.check_lab(
        dict(base, commands=["uv run pytest tests/test_x.py (the pinned tests)"]), projects, rep
    )
    assert any("prose note" in h for h in rep.hard), rep.hard
    # a closing parenthesis that is not a trailing note is left alone
    rep = va.Report()
    va.check_lab(dict(base, commands=['python -c "print(max(1, 2))"']), projects, rep)
    assert not any("prose note" in h for h in rep.hard), rep.hard


# The claim pattern: a surface that says the Academy IS under construction.
# Naming the phrase in a narrative line ("kept the 'under construction' phrase")
# is history, not a claim, and is left alone.
_CLAIMS_CONSTRUCTION = re.compile(
    r"\b(?:is|are|still|remains?|remained|named|open|stays)\s+(?:as\s+)?under construction\b", re.I
)
SURFACES = (
    "README.md",
    "START_HERE.md",
    "ROADMAP.md",
    "FAQ.md",
    "SYLLABUS.md",
    "planning/ACADEMY_PLAN.md",
    "academy/README.md",
    "scripts/dashboard_template.html",
)


def test_build_state_wording_follows_the_manifest() -> None:
    """While every day of the path is on disk, no learner-facing surface says
    the Academy is under construction: the wording follows the manifest, never
    memory. FIX-08 found three surfaces that had kept the phrase after the
    close — the dashboard's Academy paragraph (in the template, so the
    regenerated page carried it), the syllabus heading and the changelog's
    limitations line. The template is checked, not only the generated page."""
    data = va.load_data_files(va.Report())
    days = [d for phase in data["path"]["phases"] for d in phase["days"]]
    on_disk = set(data["manifest"]["lessons"])
    assert set(days) <= on_disk, sorted(set(days) - on_disk)

    # whitespace is squashed: a phrase may wrap across lines in the source
    def flat(rel: str) -> str:
        return " ".join((REPO_ROOT / rel).read_text(encoding="utf-8").split())

    stale = [rel for rel in SURFACES if _CLAIMS_CONSTRUCTION.search(flat(rel))]
    assert not stale, f"these surfaces still say the Academy is under construction: {stale}"
    # the dashboard that ships says what its template says
    assert "Complete as its acceptance list specifies it" in flat("scripts/dashboard_template.html")
    assert "Complete as its acceptance list specifies it" in flat("index.html")
    assert not _CLAIMS_CONSTRUCTION.search(
        flat("index.html")
    ), "the generated dashboard claims construction"
    # the changelog's session-16 entry: the history may be narrated, the claim may not return
    log = (REPO_ROOT / "CHANGELOG.md").read_text(encoding="utf-8")
    start = log.index("### Session 16")
    end = log.find("\n### ", start + 1)
    entry = " ".join(log[start : end if end >= 0 else None].split())
    assert not _CLAIMS_CONSTRUCTION.search(entry), "the session-16 entry claims construction"


def test_checkpoint_intro_states_the_rule_the_component_enforces() -> None:
    """The checkpoint has no skip: the question component refuses an empty
    answer ("Choose or type an answer first.") and treats "not sure" as a flag
    on an answer, never as an abstention. The intro on a checkpoint day says
    exactly that (FIX-08: it read as if "not sure" let a learner pass on an
    item). The two halves are pinned together so neither drifts from the other."""
    views = REPO_ROOT / "academy" / "js" / "views"
    lesson = (views / "lesson.js").read_text(encoding="utf-8")
    question = (views / "question.js").read_text(encoding="utf-8")
    grading = (REPO_ROOT / "academy" / "js" / "core" / "grading.js").read_text(encoding="utf-8")
    at = lesson.index("there is no skip")
    intro = lesson[at : at + 130]
    assert (
        "answer every item" in intro and 'An answer marked "not sure" does not count' in intro
    ), intro
    # the component enforces it: no answer, no submission — "not sure" alone is not an answer
    guard = question[question.index("if (!A.grading.isAnswered(item, response))") :][:120]
    assert "Choose or type an answer first." in guard, guard
    assert "G.isAnswered = function (item, response)" in grading
    # and the flag rides on the answer that was given
    assert "uncertain: ub.checked" in question


def test_instrument_catches_a_ragged_chart_table() -> None:
    """Day 14's `chart-table` had three headers over four-cell rows: the fourth
    column had no name and, on a phone, collapsed to 28 px (a 1,373 px row)."""
    block = {
        "id": "d99-b02",
        "type": "concept",
        "concept": "some-concept",
        "viz": "chart-table",
        "data": {"headers": ["Assumption", "What it licenses"], "rows": [["A1", "text", "extra"]]},
        "modes": ["e", "s", "d"],
        "minutes": {"e": 10, "s": 15, "d": 15},
        "idea": "i" * 200,
        "example": "e" * 120,
        "activate": "a",
        "apply": "d99-i1",
    }
    rep = va.Report()
    va.check_table("lesson.day-99/d99-b02", block, rep)
    assert any(
        "rows [0] have a cell count other than its 2 headers" in m for m in rep.hard
    ), rep.hard
    good = dict(
        block,
        data={
            "headers": ["Id", "Assumption", "What it licenses"],
            "rows": [["A1", "text", "extra"]],
        },
    )
    rep = va.Report()
    va.check_table("lesson.day-99/d99-b02", good, rep)
    assert rep.hard == []
    empty = dict(block, data={"headers": ["Assumption", ""], "rows": [["a", "b"]]})
    rep = va.Report()
    va.check_table("lesson.day-99/d99-b02", empty, rep)
    assert any("empty header" in m for m in rep.hard)
