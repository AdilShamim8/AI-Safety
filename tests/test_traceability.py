"""The traceability map (brief of 2026-12-31, §9): for every concept, the chain
Prerequisites -> Concepts -> Sources -> Lessons -> Questions -> Labs ->
Assessments -> Mastery evidence, rendered from the data the Academy runs on
into `planning/TRACEABILITY.md` by `scripts/build_traceability.py`.

Held here: the map is current and the chain is intact (no concept without a
lesson, item or source); every row carries questions and the checkpoints are
counted as unassisted evidence; the learner-facing documents make no claim that
anything improves learning without a stated limit (and a bare claim fails); a
broken chain fails the build; and CI carries the check.
"""

from __future__ import annotations

import copy
import sys
from pathlib import Path

import pytest
import yaml

REPO_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO_ROOT / "scripts"))

import build_traceability as bt  # noqa: E402


def _data_and_rows() -> tuple[dict, list[dict]]:
    data = bt.collect()
    return data, bt.rows(data)


def test_the_map_is_current_and_the_chain_intact() -> None:
    data = bt.collect()
    assert bt.check(data) == []
    table = bt.rows(data)
    assert bt.render(data, table) + "\n" == (REPO_ROOT / "planning/TRACEABILITY.md").read_text(
        encoding="utf-8"
    )


def test_every_concept_has_a_lesson_a_source_and_its_questions() -> None:
    _data, table = _data_and_rows()
    assert len(table) == 150 and len({r["id"] for r in table}) == 150
    for r in table:
        assert r["day"].startswith("day-") and r["label"], r["id"]
        assert r["src"] or r["hrefs"], r["id"]
        assert sum(r["levels"].values()) >= 1, r["id"]
        for p in r["prereqs"]:
            assert p in {x["id"] for x in table}, (r["id"], p)


def test_the_map_counts_match_the_banks_and_the_checkpoints() -> None:
    data, table = _data_and_rows()
    n_items = sum(len(b["items"]) for b in data["banks"].values())
    assert n_items == 2212  # the day banks; the diagnostic's 40 are not a day
    n_cp = sum(len(s["items"]) for cp in data["checkpoints"].values() for s in cp["sections"])
    assert n_cp == 151  # Days 07, 15, 24 and 30: 35 + 36 + 40 + 40
    assert sum(sum(r["checkpoint"].values()) for r in table) == n_cp
    tested = [r["id"] for r in table if sum(r["checkpoint"].values())]
    text = (REPO_ROOT / "planning/TRACEABILITY.md").read_text(encoding="utf-8")
    assert f"{len(tested)} concepts tested by a checkpoint" in text


def test_the_map_states_what_evidence_is_and_is_not() -> None:
    text = (REPO_ROOT / "planning/TRACEABILITY.md").read_text(encoding="utf-8")
    assert "What a row does not show: whether anyone learned" in text
    assert "cumulative and unassisted" in text
    for link in (
        "Prerequisites",
        "Concepts",
        "Sources",
        "Lessons",
        "Questions",
        "Labs",
        "Assessments",
        "Mastery evidence",
    ):
        assert f"| {link} |" in text, link
    assert text.count("| `day-") >= 4  # the four checkpoints


def test_a_bare_learning_improvement_claim_fails_and_a_limited_one_passes() -> None:
    assert bt.claim_problems("Our retrieval method improves learning.", "x.md")
    assert bt.claim_problems("The Academy has been shown to improve retention.", "x.md")
    assert bt.claim_problems("This design produces learning gains.", "x.md")
    assert not bt.claim_problems(
        "Nothing here has been shown to improve AI-safety learning in a controlled study.", "x.md"
    )
    assert not bt.claim_problems("Do not say that a tutor improves learning.", "x.md")
    assert not bt.claim_problems(
        "Mastery-learning gains in the meta-analysis came with a completion-rate cost.", "x.md"
    )
    assert not bt.claim_problems("This course has had no learner study.", "x.md")


def test_a_broken_chain_fails_the_build(monkeypatch: pytest.MonkeyPatch) -> None:
    """An item whose concept no lesson declares, a day naming a chapter that
    does not exist, and a checkpoint covering a day that is not: each is
    reported by name."""
    real = bt.collect

    def broken() -> dict:
        data = copy.deepcopy(real())
        data["banks"]["day-09"]["items"][0]["concept"] = "no-such-concept"
        data["days"]["day-09"]["chapters"].append("CH-99")
        data["checkpoints"]["day-15"]["covers"].append("day-99")
        return data

    monkeypatch.setattr(bt, "collect", broken)
    problems = bt.check(broken())
    joined = "\n".join(problems)
    assert "concept no-such-concept is declared by no lesson" in joined
    assert "chapter CH-99 does not exist" in joined
    assert "covers day-99, which is not a day" in joined


def test_ci_checks_the_map() -> None:
    doc = yaml.safe_load((REPO_ROOT / ".github/workflows/ci.yml").read_text(encoding="utf-8"))
    steps = [(s.get("name", ""), s.get("run", "")) for s in doc["jobs"]["checks"]["steps"]]
    assert any(
        n.startswith("Traceability map") and "build_traceability.py --check" in r for n, r in steps
    )
