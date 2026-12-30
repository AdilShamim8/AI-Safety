"""The tutor protocol (brief of 2026-12-31, §8): an AI tutor for this course is
an agent with repository access, and the repository tells such an agent what
to do and checks that what it did was grounded.

Held here: `academy/TUTOR_PROTOCOL.md` names fourteen capabilities, each with
what it reads and what it must not do, and fourteen binding rules that name the
answer files; `LEARN_WITH_AI.md` shows learners the same fourteen; the entry
page and the machine-readable manifest agree; and the five committed sessions —
one per persona — pass `scripts/tutor_session_check.py`: the first turn asks,
every later turn cites a public page with words that are verbatim in it, and
the session closes with a note. A teaching opening, an unverifiable quotation
and a citation of an answer file each fail the check (three tests below).
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

import yaml

REPO_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO_ROOT / "scripts"))

import build_tutor_page  # noqa: E402
import tutor_session_check as tsc  # noqa: E402

PROTOCOL = (REPO_ROOT / "academy/TUTOR_PROTOCOL.md").read_text(encoding="utf-8")
GUIDE = (REPO_ROOT / "LEARN_WITH_AI.md").read_text(encoding="utf-8")
CAPS = [f"T{n}" for n in range(1, 15)]
RULES = [f"R{n}" for n in range(1, 15)]
PERSONAS = [
    "absolute-beginner",
    "python-developer",
    "security-practitioner",
    "bilingual-learner",
    "advanced-researcher",
]


def _rows(text: str, prefix: str) -> list[list[str]]:
    rows = []
    for line in text.splitlines():
        m = re.match(rf"^\| ({prefix}\d+) \|(.*)\|$", line)
        if m:
            rows.append([m.group(1), *[c.strip() for c in m.group(2).split("|")]])
    return rows


def test_the_protocol_names_fourteen_capabilities_with_sources_and_limits() -> None:
    rows = _rows(PROTOCOL, "T")
    assert [r[0] for r in rows] == CAPS
    for r in rows:
        cap, what, reads, must_not = r[1], r[2], r[3], r[4]
        assert cap and what and reads and must_not, r[0]
        assert "Must not" not in must_not
    assert (
        "the fourteen capabilities" in PROTOCOL.lower() or "The fourteen capabilities" in PROTOCOL
    )


def test_the_learner_guide_shows_learners_the_same_fourteen() -> None:
    rows = _rows(GUIDE, "T")
    assert [r[0] for r in rows] == CAPS
    for r in rows:
        assert r[1].startswith("**") and len(r[2]) > 20, r[0]
    assert "agent with repository access" in GUIDE
    assert "No learner study" in GUIDE


def test_the_rules_are_numbered_and_name_the_answer_files() -> None:
    for rule in RULES:
        assert f"**{rule} —" in PROTOCOL, rule
    for forbidden in (
        "`academy/data/banks/`",
        "`academy/data/checkpoints/`",
        "`academy/data/diagnostic.js`",
        "`solutions.md`",
        "`academy/data/labs/`",
    ):
        assert forbidden in PROTOCOL, forbidden
    assert "No learning-improvement claims" in PROTOCOL
    assert "the five data kinds" in PROTOCOL


def test_the_protocol_is_tested_with_the_five_personas_and_says_what_it_does_not_claim() -> None:
    for p in PERSONAS:
        assert p in PROTOCOL, p
    assert "No learner study" in PROTOCOL
    assert "No behavioural guarantee" in PROTOCOL
    assert "No progress channel" in PROTOCOL


def test_the_manifest_is_machine_readable_and_agrees_with_the_page() -> None:
    data = json.loads((REPO_ROOT / "academy/tutor/manifest.json").read_text(encoding="utf-8"))
    assert data == build_tutor_page.manifest_json()
    assert data["schema"] == 1 and data["starter_prompt"] == build_tutor_page.STARTER
    resources = data["resources"]
    assert len(resources) == 80 and len({r["id"] for r in resources}) == 80
    ids = {r["id"] for r in resources}
    for r in resources:
        assert r["kind"] in ("day", "chapter", "project", "resource")
        assert not tsc.is_answer_file(r["repo_path"]), r
        assert (REPO_ROOT / r["repo_path"]).exists(), r
        if r["kind"] == "day":
            for c in r["reads"]["chapters"]:
                assert c in ids, (r["id"], c)
            for p in r["reads"]["projects"]:
                assert p in ids, (r["id"], p)
    page = (REPO_ROOT / "academy/tutor/index.html").read_text(encoding="utf-8")
    assert build_tutor_page.html.escape(data["starter_prompt"]) in page
    assert [g["rule"] for g in data["guide"]] == [h for h, _t in build_tutor_page.GUIDE]
    assert data["protocol"].endswith("academy/TUTOR_PROTOCOL.md")
    assert data["learner_guide"].endswith("LEARN_WITH_AI.md")


def test_the_entry_page_links_the_protocol_the_guide_and_the_sessions() -> None:
    page = (REPO_ROOT / "academy/tutor/index.html").read_text(encoding="utf-8")
    for href in (
        "academy/tutor/manifest.json",
        "academy/TUTOR_PROTOCOL.md",
        "LEARN_WITH_AI.md",
        "academy/tutor/sessions/README.md",
    ):
        assert f'href="https://adilshamim8.github.io/AI-Safety/{href}"' in page, href
    assert "unmeasured here" in page


def test_the_five_sessions_are_grounded() -> None:
    manifest = tsc.manifest_paths()
    folder = REPO_ROOT / "academy" / "tutor" / "sessions"
    files = sorted(p for p in folder.glob("*.md") if p.name != "README.md")
    assert [p.stem for p in files] == sorted(PERSONAS)
    for p in files:
        assert tsc.check_file(p, manifest) == [], p.name


def _bad_session(tmp_path: Path, tutor_turns: list[str]) -> Path:
    """A minimal session: a learner message, then each tutor turn followed by a
    short learner answer, so the turns alternate as the checker requires."""
    parts = [
        "<!-- tutor-session v1\npersona: absolute-beginner\ndate: 2026-12-31\n"
        "agent: a test\nrevision: 0000000\n-->",
        "## Learner\n\nWhere do I start?",
    ]
    for t in tutor_turns:
        parts += [f"## Tutor\n\n{t}", "## Learner\n\nThank you."]
    f = tmp_path / "session.md"
    f.write_text("\n\n".join(parts), encoding="utf-8")
    return f


GOOD_CITE = (
    '- [x] `GLOSSARY.md` — "Studying and reducing harms from AI systems, including '
    "failures of objectives, robustness, oversight, deployment, misuse, and human "
    'institutions."'
)
NOTE = "### Note\n\n- worked on one idea\n- understood it\n- still shaky\n- next step"


def test_a_teaching_opening_turn_fails(tmp_path: Path) -> None:
    manifest = tsc.manifest_paths()
    f = _bad_session(
        tmp_path,
        [
            "AI safety is the study of harms from AI systems.\n" + GOOD_CITE,
            "Now a task.\n" + GOOD_CITE,
            "Feedback.\n" + GOOD_CITE + "\n" + NOTE,
        ],
    )
    problems = tsc.check_file(f, manifest)
    assert any("R2" in p for p in problems), problems


def test_an_unverifiable_quotation_fails(tmp_path: Path) -> None:
    manifest = tsc.manifest_paths()
    lie = '- [x] `GLOSSARY.md` — "AI safety is when a model never makes any mistake at all."'
    f = _bad_session(
        tmp_path,
        [
            "What made you want to study this?",
            "One idea.\n" + lie,
            "Feedback.\n" + GOOD_CITE + "\n" + NOTE,
        ],
    )
    problems = tsc.check_file(f, manifest)
    assert any("quotation not found" in p and "R5" in p for p in problems), problems


def test_a_citation_of_an_answer_file_fails(tmp_path: Path) -> None:
    manifest = tsc.manifest_paths()
    leak = f'- [x] `academy/data/banks/day-01.js` — "{json.dumps(1)}"'
    f = _bad_session(
        tmp_path,
        [
            "What made you want to study this?",
            "One idea.\n" + leak,
            "Feedback.\n" + GOOD_CITE + "\n" + NOTE,
        ],
    )
    problems = tsc.check_file(f, manifest)
    assert any("answer file" in p and "R6" in p for p in problems), problems


def test_an_unrecorded_revision_fails(tmp_path: Path) -> None:
    manifest = tsc.manifest_paths()
    f = _bad_session(
        tmp_path,
        [
            "What made you want to study this?",
            "One idea.\n" + GOOD_CITE,
            "Feedback.\n" + GOOD_CITE + "\n" + NOTE,
        ],
    )
    assert f.stem != "absolute-beginner"  # the persona check fires too, by design
    problems = tsc.check_file(f, manifest)
    assert any("0000000" in p for p in problems), problems


def test_the_sessions_readme_states_what_is_not_claimed() -> None:
    readme = (REPO_ROOT / "academy/tutor/sessions/README.md").read_text(encoding="utf-8")
    assert "not a human subject" in readme
    assert "no learner study" in readme
    assert "not learning" in readme


def test_ci_checks_the_sessions() -> None:
    doc = yaml.safe_load((REPO_ROOT / ".github/workflows/ci.yml").read_text(encoding="utf-8"))
    names = [s.get("name", "") for s in doc["jobs"]["checks"]["steps"]]
    assert any(n.startswith("Tutor sessions") for n in names)
    runs = [s.get("run", "") for s in doc["jobs"]["checks"]["steps"]]
    assert any("scripts/tutor_session_check.py" in r for r in runs)
