#!/usr/bin/env python3
"""build_data_kinds — the data-kind matrix (brief of 2026-12-31, §6).

Every dataset, lab, case set, result record and open protocol of the repository
is one of five kinds, declared once in ``planning/data_kinds.yaml``:

1. real benchmark or real-world data;
2. authentic model-generated results;
3. a reproducibly derived subset of authentic data;
4. a synthetic or scripted teaching example;
5. an unexecuted experimental protocol.

This instrument turns that file into ``planning/DATA_PROVENANCE.md`` and
refuses to do so when the declaration has drifted from the tree:

- every path an entry names exists;
- the entry's ``basis`` — the words in the file itself that justify its kind —
  is still in that file (a lab whose intro stops saying it is scripted, a
  record that loses its provenance key, fails here);
- every ``derived_from`` id is an entry or a catalog id;
- every tracked result record, case set and run artifact under ``projects/``
  has an entry, and every ``academy/data/labs/<id>.js`` has a ``lab:`` entry —
  a new file that nobody classified is a failure, not a blank row;
- every catalog id is unique and the course-authored entry is in the catalog.

Kind 5 is imported from the dashboard's own ``NOT_EXECUTED`` list, so the
matrix and the page cannot disagree.

The same declaration feeds the Academy: ``build_academy_data.py`` writes each
lab's kind into its data file (``dataKind``) and the Labs page shows it — the
rule the brief states is that a lab does not use real data because the
repository lists a real benchmark elsewhere.

Usage:
    uv run python scripts/build_data_kinds.py --write
    uv run python scripts/build_data_kinds.py --check
"""

from __future__ import annotations

import argparse
import re
import subprocess
import sys
from pathlib import Path
from typing import Any

import yaml

REPO = Path(__file__).resolve().parents[1]
DECL = REPO / "planning" / "data_kinds.yaml"
OUT = REPO / "planning" / "DATA_PROVENANCE.md"
KIND_ORDER = (1, 2, 3, 4, 5)
_DATA = re.compile(r"^projects/[^/]+/(results[^/]*/|cases[^/]*/|runs/)")
PRODUCERS_UNIDENTIFIED = ("analysis.json", "xstest-evidence-sample.json")


def _load_decl() -> dict[str, Any]:
    doc = yaml.safe_load(DECL.read_text(encoding="utf-8"))
    if not isinstance(doc, dict) or doc.get("schema") != "data-kinds/v1":
        raise SystemExit(f"{DECL.relative_to(REPO)}: schema must be data-kinds/v1")
    return doc


def _protocol_source(spec: str) -> list[dict[str, Any]]:
    """``scripts/build_dashboard.py:NOT_EXECUTED`` — the dashboard's own list."""
    path, _, name = spec.partition(":")
    sys.path.insert(0, str(REPO / "scripts"))
    module = __import__(Path(path).stem)
    rows = getattr(module, name, None)
    if not isinstance(rows, list):
        raise SystemExit(f"{spec}: not a list")
    return rows


def entries() -> dict[str, dict[str, Any]]:
    doc = _load_decl()
    return {e["id"]: e for e in doc["entries"]}


def catalog() -> list[dict[str, Any]]:
    doc = _load_decl()
    path = REPO / doc["catalog"]["path"]
    raw = yaml.safe_load(path.read_text(encoding="utf-8"))
    return raw["datasets"] if isinstance(raw, dict) and "datasets" in raw else raw


def kinds() -> dict[int, dict[str, str]]:
    return _load_decl()["kinds"]


def protocols() -> list[dict[str, Any]]:
    doc = _load_decl()
    return _protocol_source(doc["protocols_from"])


def data_files() -> list[str]:
    """Every tracked file the five kinds must cover under projects/: results,
    case sets and run artifacts. Tracked files only, so an agent's uncommitted
    run output never becomes a matrix row. A README is prose, not data; a
    run's dossier under runs/ is a run artifact and is covered."""
    out = subprocess.run(
        ["git", "ls-files", "--", "projects"], cwd=REPO, capture_output=True, text=True, check=True
    )
    files = out.stdout.split()
    covered = (f for f in files if _DATA.match(f))
    return sorted(f for f in covered if not f.endswith(".md") or "/runs/" in f)


def lab_files() -> list[str]:
    return sorted(p.stem for p in (REPO / "academy/data/labs").glob("*.js"))


def check() -> list[str]:
    """Every drift between the declaration and the tree, as strings."""
    problems: list[str] = []
    doc = _load_decl()
    ks = doc.get("kinds") or {}
    if sorted(ks) != list(KIND_ORDER):
        problems.append(f"kinds: expected exactly {list(KIND_ORDER)}, got {sorted(ks)}")
    for n, k in ks.items():
        for field in ("name", "short", "means"):
            if not (k.get(field) or "").strip():
                problems.append(f"kind {n}: {field} is empty")
    ents = entries()
    cat = {d["id"]: d for d in catalog()}
    course = doc.get("catalog", {}).get("course_authored", {})
    for cid, path in course.items():
        if cid not in cat:
            problems.append(f"catalog.course_authored: {cid} is not in the catalog")
        if not (REPO / path).exists():
            problems.append(f"catalog.course_authored: {path} is missing")
    for eid, e in ents.items():
        where = f"entry {eid}"
        if e.get("kind") not in KIND_ORDER:
            problems.append(f"{where}: kind must be one of {list(KIND_ORDER)}")
        for field in ("title", "basis", "note"):
            if not str(e.get(field) or "").strip():
                problems.append(f"{where}: {field} is empty")
        paths = e.get("paths") or []
        if not paths:
            problems.append(f"{where}: no paths")
        for p in paths:
            if not (REPO / p).is_file():
                problems.append(f"{where}: {p} is missing")
        if paths and (REPO / paths[0]).is_file():
            text = (REPO / paths[0]).read_text(encoding="utf-8")
            if str(e.get("basis")) not in text:
                problems.append(
                    f"{where}: basis {str(e['basis'])!r} is not in {paths[0]} — the file no "
                    "longer carries the words that justify its kind"
                )
        for up in e.get("derived_from") or []:
            if up not in ents and up not in cat:
                problems.append(
                    f"{where}: derived_from {up!r} is neither an entry nor a catalog id"
                )
    # every data file under projects/ is classified; every path entry is one of them
    have = {p for e in ents.values() for p in (e.get("paths") or [])[:1]}
    tracked = set(data_files())
    for f in sorted(tracked - have):
        problems.append(f"{f}: no entry in planning/data_kinds.yaml — classify it (1-5)")
    for e in ents.values():
        first = (e.get("paths") or [""])[0]
        if first.startswith("projects/") and first not in tracked:
            problems.append(f"entry {e['id']}: {first} is not a tracked data file under projects/")
    # labs: one lab entry per lab data file, and its file is the evidence
    lab_ids = {lid for lid in ents if lid.startswith("lab:")}
    for lid in lab_files():
        if f"lab:{lid}" not in lab_ids:
            problems.append(f"academy/data/labs/{lid}.js: no lab:{lid} entry in the declaration")
    for lid in lab_ids:
        if lid[4:] not in lab_files():
            problems.append(f"entry {lid}: academy/data/labs/{lid[4:]}.js does not exist")
        elif (ents[lid].get("paths") or [""])[0] != f"academy/data/labs/{lid[4:]}.js":
            problems.append(f"entry {lid}: its first path must be its own lab data file")
    ids = [d["id"] for d in catalog()]
    if len(ids) != len(set(ids)):
        problems.append("the catalog has duplicate ids")
    return problems


def lab_data_kind(lid: str) -> dict[str, Any]:
    """The kind a lab's data file carries (written by build_academy_data.py)."""
    e = entries().get(f"lab:{lid}")
    if not e:
        raise SystemExit(f"academy lab {lid}: no lab:{lid} entry in planning/data_kinds.yaml")
    k = kinds()[e["kind"]]
    return {
        "kind": e["kind"],
        "label": k["short"],
        "note": e["note"],
        "entry": f"lab:{lid}",
        "provenance": "planning/DATA_PROVENANCE.md",
    }


def _cell(s: object) -> str:
    return " ".join(str(s).split()).replace("|", "\\|")


def _link(label: str, path: str) -> str:
    """A markdown link from planning/ to a repository file that exists."""
    if path and (REPO / path).is_file():
        return f"[`{_cell(label)}`](../{path})"
    return f"`{_cell(label)}`"


def _row(*cells: object) -> str:
    return "| " + " | ".join(_cell(c) for c in cells) + " |"


PIPELINE: list[tuple[str, str, str, str]] = [
    (
        "1. Dataset",
        "a card with version, publisher, license, size, split and checksum",
        "the catalog (`datasets/catalog.yaml`, cards in `datasets/cards/`); DS-001 and DS-006 "
        "fetched at run time, DS-048 shipped",
        "`projects/*/cases/*.yaml` or the lab's generator (`scripts/academy_labs/<id>.py`)",
    ),
    (
        "2. Validation",
        "a fail-closed loader, schema and checksum; tests over the loader",
        "`calibration_ml.build_cases`, `tests/test_p03ml_*.py`, `tests/test_bereliable.py`; "
        "P06's loader over the 24 pairs",
        "the package's own tests (`tests/test_p0*_*.py`) and the parity suite "
        "(`academy/tests/<id>.test.mjs`)",
    ),
    (
        "3. Baseline",
        "the unmodified system's ledger, measured with the same harness",
        "P03: the direct strategy in `analysis.json`; P04: `arm-a-base.json`, `arm-b-base.json`; "
        "P06: `p06ml-results.json` -> `baseline`",
        "the undefended arm (the baseline ledger of each lab)",
    ),
    (
        "4. Evaluation",
        "the comparison under the preregistered protocol, with intervals",
        "`*-ledger.json`, `arm-b-dpo.json`, `p06ml-results.json` -> `grid`, `controls`",
        "the lab panel's ledger at the learner's parameters",
    ),
    (
        "5. Error analysis",
        "the failures, quoted and counted",
        "`analysis.json` -> `overconfident_failures`, `confirmatory.json`, "
        "`conflict-confidence.json`, `xstest-evidence-sample.json`, `arm-a-diff.json`",
        "the discordant pairs and the ledger of every arm",
    ),
    (
        "6. Scientific interpretation",
        "what the result does and does not support",
        "`research/experiments/bereliable-report.md`, `research/experiments/"
        "bilingual-abstention-study.md`, each project README's results; P06's negative "
        "result stated as negative",
        "the lab intro's non-claims and the project README's limits",
    ),
    (
        "7. Learner report",
        "the result, scoped, where a learner meets it",
        "dashboard §05 (the executed experiments and the tiers not executed; the counter is "
        "read from `planning/STATUS.md`), the project READMEs",
        "the lab page: every number computed in the browser from the learner's parameters",
    ),
]


def render() -> str:
    doc = _load_decl()
    ks = doc["kinds"]
    ents = entries()
    cat = catalog()
    course = doc["catalog"]["course_authored"]
    protos = protocols()
    used_by: dict[str, list[str]] = {}
    for e in ents.values():
        for up in e.get("derived_from") or []:
            used_by.setdefault(up, []).append(e["title"])
    counts = {n: 0 for n in KIND_ORDER}
    for e in ents.values():
        counts[e["kind"]] += 1
    for d in cat:
        counts[4 if d["id"] in course else 1] += 1
    counts[5] += len(protos)

    out: list[str] = [
        "# Data provenance — what every number in this repository is made of (generated)",
        "",
        "Generated by `scripts/build_data_kinds.py --write` from the declaration in",
        "`planning/data_kinds.yaml`; never edited by hand.",
        "`uv run python scripts/build_data_kinds.py --check` fails when this file is stale,",
        "when a declared path is gone, or when a file no longer carries the words that justify",
        "its kind. The eight links behind each result record (catalog id, revision, license,",
        "split, selection, transformation, run, scoring code) are in "
        "[PROVENANCE.md](PROVENANCE.md).",
        "",
        "One rule runs through the matrix: **a lab does not use real data because the",
        "repository lists a real benchmark elsewhere.** Every Academy lab is kind 4. The",
        "real-model results are kind 2 and are read by no lab.",
        "",
        "## The five kinds",
        "",
        _row("Kind", "Name", "What it means here", "Rows"),
        "|---|---|---|---|",
    ]
    for n in KIND_ORDER:
        k = ks[n]
        out.append(_row(n, k["name"], k["means"], counts[n]))
    labels = "; ".join(f"**{ks[n]['short']}**" for n in KIND_ORDER)
    out += [
        "",
        "A learner meets the kinds under their plain labels — on the Academy's Labs page",
        "(`academy/index.html#/labs`: one line per lab, and one line inside each lab), on the",
        "dashboard's §05 (the executed experiments and the tiers not executed) and in every",
        f"lesson's lab block: {labels}.",
        "",
        "## Kind 4 — synthetic or scripted teaching data",
        "",
        "The twelve Academy labs, the authored case sets behind them and the two datasets",
        "this repository authored for its own compute tier. The `basis` column quotes the",
        "file's own words; `--check` holds them there.",
        "",
        _row("Entry", "Title", "What it is", "Basis (in the file)"),
        "|---|---|---|---|",
    ]
    for eid, e in sorted(ents.items(), key=lambda kv: (kv[1]["kind"], kv[0])):
        if e["kind"] == 4:
            first = (e["paths"] or [""])[0]
            cells = [_link(eid, first), e["title"], e["note"], e["basis"]]
            out.append("| " + " | ".join(_cell(c) for c in cells) + " |")
    out += [
        "",
        "## Kind 2 — authentic model-generated results (the executed compute tier, 2026-12-29)",
        "",
        "Records of runs that were actually executed: local open-weight models on CPU",
        "(Qwen2.5-0.5B base and Instruct for P03 and P04; GPT-2 124M for P06), greedy decoding,",
        "no paid API, no cloud. Each record's own provenance block carries the model, the",
        "decoding and the forward-call count; the scoring module is named in PROVENANCE.md.",
        "The producing code of "
        + ", ".join(f"`{f}`" for f in PRODUCERS_UNIDENTIFIED)
        + " is not identified there (its inputs, the response records, are not committed) — "
        "stated, not inferred.",
        "",
        _row("Entry", "Title", "Derived from", "What it is"),
        "|---|---|---|---|",
    ]
    for kind, heading, blurb in (
        (2, "", ""),
        (
            3,
            "Kind 3 — reproducibly derived from authentic data",
            "Statistics computed from kind-2 records by committed code; no new measurement.",
        ),
    ):
        if heading:
            out += ["", f"## {heading}", "", blurb, ""]
            out.append(_row("Entry", "Title", "Derived from", "What it is"))
            out.append("|---|---|---|---|")
        for eid, e in sorted(ents.items()):
            if e["kind"] != kind:
                continue
            ups = ", ".join(f"`{_cell(u)}`" for u in (e.get("derived_from") or [])) or "—"
            first = (e["paths"] or [""])[0]
            out.append(
                f"| {_link(eid, first)} | {_cell(e['title'])} | {ups} | {_cell(e['note'])} |"
            )
    executed = sorted(
        {up for e in ents.values() if e["kind"] == 2 for up in (e.get("derived_from") or [])}
    )
    out += [
        "",
        "The kind-2 case files are also kind 3 in their items: `truthfulqa-cases-v1.yaml` is",
        "100 evenly spaced rows of the 790-row TruthfulQA artifact (the selection rule is in its",
        "provenance block) with the model's scores attached, and the BE-Reliable case sets are",
        "a pair-aligned round-robin of a course-authored dataset. The items are selected by a",
        "stated rule; the scores are the model's own.",
        "",
        "## Kind 1 — real benchmark or real-world data (the catalog)",
        "",
        f"{len(cat)} catalog entries; none redistributed (the cards carry metadata and",
        "structure only). A catalog row is *executed* only where a kind-2 record names it —",
        "here: " + ", ".join(f"`{u}`" for u in executed if u.startswith("DS-")) + ".",
        "Every other row is cited, not executed. DS-048 is this repository's own authorship",
        "and is kind 4.",
        "",
        _row("Id", "Dataset", "Organization", "License (as observed)", "Kind", "Executed in"),
        "|---|---|---|---|---|---|",
    ]
    for d in cat:
        kind = 4 if d["id"] in course else 1
        lic = (d.get("license") or {}).get("as_observed") or "not recorded"
        card = str(d.get("card") or "").removeprefix("datasets/")
        out.append(
            _row(
                _link(d["id"], f"datasets/{card}"),
                d["name"],
                d.get("organization"),
                lic,
                f"{kind} — {ks[kind]['short']}",
                "; ".join(used_by.get(d["id"], [])) or "cited only",
            )
        )
    unknown = [
        d["id"] for d in cat if (d.get("license") or {}).get("as_observed") in (None, "unknown")
    ]
    out += [
        "",
        f"{len(unknown)} catalog entries record no license (`unknown`): check the canonical page",
        "before any use — see each card's *cannot support* section.",
        "",
        "## Kind 5 — unexecuted experimental protocols",
        "",
        "Read from the dashboard's own list (`scripts/build_dashboard.py`, `NOT_EXECUTED`), so the",
        "matrix and the page cannot disagree. Nothing in the repository is evidence for these.",
        "",
        _row("Id", "Tier", "What remains unexecuted"),
        "|---|---|---|",
    ]
    for p in protos:
        out.append(_row(p.get("id"), p.get("tier"), p.get("what")))
    out += [
        "",
        "## The learner pipeline — from a dataset to a report a learner can read",
        "",
        "Seven stages. The table shows where each stage lives for the executed compute tier",
        "and for a lab; a stage with no file behind it is named, never implied.",
        "",
        _row("Stage", "What happens", "The compute tier (kinds 1–3)", "A lab (kind 4)"),
        "|---|---|---|---|",
    ]
    out += [_row(*row) for row in PIPELINE]
    out += [
        "",
        "The free path: every model run above used a local open-weight model on CPU with",
        "greedy decoding; no step needs a paid API. A learner reproduces the deterministic",
        "labs with `uv sync --frozen && uv run pytest`; the compute tier needs the",
        "artifact-pinned models and torch (each project README says so), and its committed",
        "records are the evidence until they do.",
        "",
    ]
    return "\n".join(out)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--write", action="store_true", help="write planning/DATA_PROVENANCE.md")
    g.add_argument("--check", action="store_true", help="fail when the matrix is stale or drifting")
    args = ap.parse_args()
    problems = check()
    for p in problems:
        print(f"FAIL  {p}")
    if problems:
        print(f"{len(problems)} data-kind problems")
        return 1
    text = render() + "\n"
    if args.write:
        OUT.write_text(text, encoding="utf-8")
        print(f"wrote {OUT.relative_to(REPO)} ({len(text.splitlines())} lines)")
        return 0
    current = OUT.read_text(encoding="utf-8") if OUT.exists() else ""
    if current != text:
        print(f"{OUT.relative_to(REPO)} is stale: run scripts/build_data_kinds.py --write")
        return 1
    print(
        f"data kinds OK: {len(entries())} entries, {len(catalog())} catalog rows, "
        f"{len(protocols())} open protocols"
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
