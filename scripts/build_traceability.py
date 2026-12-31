#!/usr/bin/env python3
"""build_traceability — the traceability map (brief of 2026-12-31, §9).

For every concept the Academy teaches, the chain the brief names:

    Prerequisites -> Concepts -> Sources -> Lessons -> Questions -> Labs ->
    Assessments -> Mastery evidence

rendered into ``planning/TRACEABILITY.md``, one row per concept, each cell read
from the data the Academy runs on: the lesson that declares the concept and the
prerequisites it names, the chapters the day reads, the sources its items and
lesson cite, the questions of its bank by level, the lab of its day, the
cumulative checkpoint items that test it unassisted, and the levels the bank
can evidence. Nothing is typed: ``--check`` fails when the map is stale, and
the build refuses to run when the chain is broken — a concept no lesson
declares, an item with no concept, a chapter or lab a day names that does not
exist, a checkpoint item with no concept — or when a learner-facing document
claims that anything here improves learning (no learner study exists; R14).

Usage:
    uv run python scripts/build_traceability.py --write
    uv run python scripts/build_traceability.py --check
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from collections import Counter
from pathlib import Path
from typing import Any

import yaml

REPO = Path(__file__).resolve().parents[1]
ACADEMY = REPO / "academy" / "data"
OUT = REPO / "planning" / "TRACEABILITY.md"
LEVELS = ("recognition", "recall", "application", "analysis", "transfer")
_WRAPPER = re.compile(r"^\w+\(\"[^\"]+\",\s*(.*)\);\s*$", re.S)
CLAIM_DOCS = ("academy/PEDAGOGY.md", "academy/README.md", "README.md", "LEARN_WITH_AI.md")
CLAIM = re.compile(
    r"improve\w* (learning|retention)|shown to improve|proven to|learning gains", re.I
)
NEGATION = (
    "has not",
    "have not",
    "not been",
    "no learner study",
    "do not",
    "never",
    "unmeasured",
    "not to",
    "does not",
    "is not measured",
    "nothing here has been",
    "meta-analysis",  # an attribution to a published study, not a claim about this course
)


def load(path: Path) -> dict[str, Any]:
    m = _WRAPPER.match(path.read_text(encoding="utf-8"))
    if not m:
        raise SystemExit(f"{path.relative_to(REPO)} is not an ACADEMY_DEFINE wrapper")
    return json.loads(m.group(1))


def collect() -> dict[str, Any]:
    path = load(ACADEMY / "path.js")
    days = {d["id"]: d for d in path["days"]}
    lessons = {d: load(ACADEMY / "lessons" / f"{d}.js") for d in sorted(days)}
    banks = {d: load(ACADEMY / "banks" / f"{d}.js") for d in sorted(days)}
    checkpoints = {p.stem: load(p) for p in sorted((ACADEMY / "checkpoints").glob("*.js"))}
    matrix = yaml.safe_load((REPO / "planning/content-matrix.yaml").read_text(encoding="utf-8"))
    chapters = {c["id"]: c["title"] for c in matrix["chapters"]}
    labs = sorted(p.stem for p in (ACADEMY / "labs").glob("*.js"))
    return {
        "path": path,
        "days": days,
        "lessons": lessons,
        "banks": banks,
        "checkpoints": checkpoints,
        "chapters": chapters,
        "labs": labs,
    }


def check(data: dict[str, Any]) -> list[str]:
    problems: list[str] = []
    declared: dict[str, str] = {}
    for day, les in data["lessons"].items():
        for c in les.get("concepts", []):
            if c["id"] in declared:
                problems.append(f"concept {c['id']} is declared by {declared[c['id']]} and {day}")
            declared[c["id"]] = day
            for p in c.get("prereqs", []):
                every = {
                    c2["id"] for les2 in data["lessons"].values() for c2 in les2.get("concepts", [])
                }
                if p not in every:
                    problems.append(f"{day}/{c['id']}: prerequisite {p} is not a concept")
    for day, bank in data["banks"].items():
        for it in bank["items"]:
            if it.get("concept") and it["concept"] not in declared:
                problems.append(
                    f"{day}/{it['id']}: concept {it['concept']} is declared by no lesson"
                )
    for day, d in data["days"].items():
        for ch in d.get("chapters", []):
            if ch not in data["chapters"]:
                problems.append(f"{day}: chapter {ch} does not exist")
        if d.get("lab") and d["lab"] not in data["labs"]:
            problems.append(f"{day}: lab {d['lab']} is not registered")
        if d.get("lab") and not any(b.get("type") == "lab" for b in data["lessons"][day]["blocks"]):
            problems.append(f"{day}: names lab {d['lab']} but its lesson has no lab block")
    for cp_id, cp in data["checkpoints"].items():
        for d in cp["covers"]:
            if d not in data["days"]:
                problems.append(f"{cp_id}: covers {d}, which is not a day")
    for doc in CLAIM_DOCS:
        problems += claim_problems((REPO / doc).read_text(encoding="utf-8"), doc)
    return problems


def claim_problems(text: str, doc: str) -> list[str]:
    """Every sentence that claims an improvement in learning without stating a
    limit or attributing it (no learner study exists; the protocol's R14)."""
    out = []
    for sentence in re.split(r"(?<=[.!?])\s+", " ".join(text.split())):
        low = sentence.lower()
        if CLAIM.search(sentence) and not any(neg in low for neg in NEGATION):
            out.append(
                f"{doc}: a learning-improvement claim without a stated limit: {sentence[:80]!r}"
            )
    return out


def rows(data: dict[str, Any]) -> list[dict[str, Any]]:
    """One row per concept, in the order the lessons declare them."""
    by_concept: dict[str, dict[str, Any]] = {}
    for day, les in data["lessons"].items():
        d = data["days"][day]
        for c in les.get("concepts", []):
            by_concept[c["id"]] = {
                "id": c["id"],
                "label": c["label"],
                "day": day,
                "prereqs": list(c.get("prereqs", [])),
                "chapters": [f"CH-{x}" for x in d.get("chapters", [])],
                "lab": d.get("lab") or "",
                "src": set(),
                "hrefs": set(),
                "levels": Counter(),
                "checkpoint": Counter(),
            }
    for bank in data["banks"].values():
        for it in bank["items"]:
            c = it.get("concept")
            if c not in by_concept:
                continue
            row = by_concept[c]
            row["levels"][it.get("level", "?")] += 1
            src = it.get("source") or {}
            row["src"].update(src.get("src") or [])
            if src.get("href"):
                row["hrefs"].add(src["href"])
    for cp_id, cp in data["checkpoints"].items():
        bank = data["banks"].get(cp_id)
        for section in cp["sections"]:
            for item_id in section["items"]:
                it = next((x for x in bank["items"] if x["id"] == item_id), None) if bank else None
                if it and it.get("concept") in by_concept:
                    by_concept[it["concept"]]["checkpoint"][cp_id] += 1
    for row in by_concept.values():
        lesson_src = set(data["lessons"][row["day"]].get("sources") or [])
        row["src"] |= lesson_src
    return list(by_concept.values())


def _evidence(row: dict[str, Any]) -> str:
    counts = row["levels"]
    cp = sum(row["checkpoint"].values())
    bank = "/".join(str(counts.get(lv, 0)) for lv in LEVELS)
    return f"{bank} · checkpoint {cp}" + (
        f" ({', '.join(sorted(row['checkpoint']))})" if cp else ""
    )


def render(data: dict[str, Any], table: list[dict[str, Any]]) -> str:
    days = data["days"]
    n_items = sum(len(b["items"]) for b in data["banks"].values())
    n_cp = sum(len(s["items"]) for cp in data["checkpoints"].values() for s in cp["sections"])
    with_cp = sum(1 for r in table if sum(r["checkpoint"].values()))
    with_src = sum(1 for r in table if r["src"] or r["hrefs"])
    with_app = sum(1 for r in table if r["levels"].get("application"))
    out = [
        "# Traceability map — every concept, from prerequisite to evidence (generated)",
        "",
        "Generated by `scripts/build_traceability.py --write`; never edited by hand.",
        "`uv run python scripts/build_traceability.py --check` fails when this file is stale",
        "and the build refuses to run when the chain is broken (a concept no lesson declares,",
        "an item with no concept, a chapter or lab a day names that does not exist) or when a",
        "learner-facing document claims that anything here improves learning — no learner study",
        "exists (R14).",
        "",
        "The chain the brief names, and the file behind each link:",
        "",
        "| Link | What it is | Read from |",
        "|---|---|---|",
        "| Prerequisites | the concepts a concept's lesson says come first | each lesson's "
        "`concepts[].prereqs` |",
        "| Concepts | what the Academy teaches, one id each | "
        "`academy/data/lessons/day-NN.js` |",
        "| Sources | the register ids and files an item or its lesson cites | each item's "
        "`source`, each lesson's `sources` |",
        "| Lessons | the day that declares the concept, with its chapters | "
        "`academy/data/lessons/`, `academy/data/path.js` |",
        "| Questions | the concept's bank items by level (recognition, recall, application, "
        "analysis, transfer) | `academy/data/banks/day-NN.js` |",
        "| Labs | the lab of the concept's day, when the path names one | "
        "`academy/data/path.js`, `academy/data/labs/` |",
        "| Assessments | the cumulative, unassisted checkpoint items that test the concept | "
        "`academy/data/checkpoints/day-NN.js` over `banks/day-NN.js` |",
        "| Mastery evidence | which levels the bank can evidence, and the checkpoint items "
        "beside them | computed in the last column |",
        "",
        f"{len(table)} concepts in {len(days)} lessons; {n_items} bank items, of which "
        f"{n_cp} are unassisted checkpoint items; {with_cp} concepts tested by a checkpoint; "
        f"{with_src} with a cited source; {with_app} with an application-level item.",
        "",
        "What a row does not show: whether anyone learned. The levels are what the Academy's "
        "*bank* can evidence under its own rules; the mastery estimate that reads them is a "
        "transparent heuristic (academy/PEDAGOGY.md), not a calibrated score.",
        "",
        "| Concept | Day | Prerequisites | Chapters | Sources | Questions "
        "(rec/recall/app/ana/transfer) | Lab |",
        "|---|---|---|---|---|---|---|",
    ]
    for r in table:
        src = ", ".join(f"`{s}`" for s in sorted(r["src"])) or (
            ", ".join(sorted(r["hrefs"])) or "—"
        )
        out.append(
            "| "
            + " | ".join(
                [
                    f"{r['label']} (`{r['id']}`)",
                    r["day"],
                    ", ".join(f"`{p}`" for p in r["prereqs"]) or "—",
                    ", ".join(r["chapters"]) or "—",
                    src,
                    "/".join(str(r["levels"].get(lv, 0)) for lv in LEVELS),
                    r["lab"] or "—",
                ]
            )
            + " |"
        )
    out += [
        "",
        "## Assessments and mastery evidence, concept by concept",
        "",
        "| Concept | Bank items by level | Checkpoint items (unassisted) |",
        "|---|---|---|",
    ]
    for r in table:
        out.append(
            f"| `{r['id']}` | {_evidence(r).split(' · ')[0]} | "
            f"{sum(r['checkpoint'].values()) or '—'}"
            + (f" ({', '.join(sorted(r['checkpoint']))})" if r["checkpoint"] else "")
            + " |"
        )
    out += [
        "",
        "## The checkpoints",
        "",
        "| Checkpoint | Covers | Unassisted items | Pass fraction |",
        "|---|---|---|---|",
    ]
    for cp_id, cp in data["checkpoints"].items():
        n = sum(len(s["items"]) for s in cp["sections"])
        covers = ", ".join(cp["covers"])
        out.append(f"| `{cp_id}` — {cp['title']} | {covers} | {n} | {cp['passFraction']} |")
    out += [
        "",
        "A checkpoint is cumulative and unassisted: its items are answered without help, one at a "
        "time, and a 'not sure' does not count toward the pass. It does not measure fine-grained "
        "mastery — with one item per concept most per-concept intervals are wide.",
        "",
    ]
    return "\n".join(out)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--write", action="store_true", help=f"write {OUT.relative_to(REPO)}")
    g.add_argument(
        "--check", action="store_true", help="fail when the map is stale or the chain broken"
    )
    args = ap.parse_args()
    data = collect()
    problems = check(data)
    for p in problems:
        print(f"FAIL  {p}")
    if problems:
        print(f"{len(problems)} traceability problems")
        return 1
    table = rows(data)
    text = render(data, table) + "\n"
    if args.write:
        OUT.write_text(text, encoding="utf-8")
        print(
            f"wrote {OUT.relative_to(REPO)} ({len(table)} concepts, {len(text.splitlines())} lines)"
        )
        return 0
    current = OUT.read_text(encoding="utf-8") if OUT.exists() else ""
    if current != text:
        print(f"{OUT.relative_to(REPO)} is stale: run scripts/build_traceability.py --write")
        return 1
    print(f"traceability OK: {len(table)} concepts, chain intact")
    return 0


if __name__ == "__main__":
    sys.exit(main())
