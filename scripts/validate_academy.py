#!/usr/bin/env python3
"""validate_academy.py — schema and reference checks for academy/data.

The single instrument behind tests/test_academy_data.py. It loads every
ACADEMY_DEFINE data file under academy/data/, parses the strict-JSON body,
and fails on: malformed wrappers, Liquid sequences or underscore-prefixed
directories (GitHub Pages runs Jekyll), dangling references (items,
concepts, blocks, chapters, projects, sources, files, viz and lab ids), a
path that does not cover all 24 chapters and 10 projects, lessons or banks
below the substantive minimums of academy/SCHEMA.md, and time budgets
outside ±25% of the path targets.

Usage: uv run python scripts/validate_academy.py   (exit 0 ok, 1 fail)
"""

from __future__ import annotations

import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path

import yaml

REPO = Path(__file__).resolve().parents[1]
ACADEMY = REPO / "academy"
DATA = ACADEMY / "data"
WRAPPER = re.compile(r'^ACADEMY_DEFINE\("([^"]+)",\s*(.*)\);\s*$', re.S)
ID_RE = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
LEVELS = ("recognition", "recall", "application", "analysis", "transfer")
TYPES = ("mc", "multi", "tf", "numeric", "short", "code", "free")
STAGE_ORDER = ("full", "partial", "guided", "independent", "transfer")
KINDS = ("lesson", "lab", "checkpoint", "capstone", "diagnostic")
BLOCK_TYPES = {
    "retrieve": ("title", "prompt", "items", "reveal"),
    "concept": ("concept", "activate", "idea", "example", "apply"),
    "worked": ("title", "stages"),
    "viz": ("viz", "title", "caption", "questions"),
    "lab": ("lab", "title", "intro", "steps", "commands", "checkItem"),
    "elaborate": ("title", "prompts"),
    "practice": ("title", "items", "settings"),
    "assess": ("title", "items", "settings"),
    "artifact": ("title", "spec", "rubric", "template", "example"),
    "interleave": ("title", "pairs", "items"),
    "diagnostic": ("title", "prompt"),
    "deep": ("title", "blocks"),
    "readings": ("items",),
}
DEEP_TYPES = ("derivation", "paper", "experiment", "error-analysis", "report")
MIN_ITEMS = 24
MIN_RECALL = 6
MIN_APPLIED = 4
MIN_TRANSFER = 2
TIME_TOLERANCE = 0.25
CHECKPOINT_DAYS = ("day-07", "day-15", "day-24", "day-30")
REQUIRED_SECTIONS = ("retrieval", "compare", "debug", "design", "practical")


class Report:
    def __init__(self) -> None:
        self.hard: list[str] = []
        self.notes: list[str] = []
        self.stats: dict[str, int] = Counter()

    def h(self, msg: str) -> None:
        self.hard.append(msg)

    def n(self, msg: str) -> None:
        self.notes.append(msg)


def load_sources() -> set[str]:
    reg = yaml.safe_load((REPO / "research/source-register.yaml").read_text(encoding="utf-8"))
    return {s["id"] for s in reg["sources"]}


def load_chapters() -> dict[str, str]:
    out = {}
    for d in sorted((REPO / "chapters").iterdir()):
        if d.is_dir() and re.match(r"^\d\d-", d.name):
            out[d.name[:2]] = d.name
    return out


def load_projects() -> dict[str, str]:
    out = {}
    for d in sorted((REPO / "projects").iterdir()):
        if d.is_dir() and re.match(r"^p\d\d-", d.name):
            out["P" + d.name[1:3]] = d.name
    return out


def load_data_files(rep: Report) -> dict[str, object]:
    """Parse every academy/data/**/*.js; return {key: object}."""
    out: dict[str, object] = {}
    for f in sorted(DATA.rglob("*.js")):
        text = f.read_text(encoding="utf-8")
        m = WRAPPER.match(text)
        if not m:
            rep.h(f"{f.relative_to(REPO)}: not an ACADEMY_DEFINE wrapper")
            continue
        key, body = m.group(1), m.group(2)
        try:
            obj = json.loads(body)
        except json.JSONDecodeError as e:
            rep.h(f"{f.relative_to(REPO)}: body is not strict JSON ({e})")
            continue
        if key in out:
            rep.h(f"duplicate data key {key!r}")
        out[key] = obj
        rep.stats["data_files"] += 1
    return out


REGISTER_RE = re.compile(r"\.register\(\s*['\"]([\w-]+)['\"],\s*\{(.*?)\}\);", re.S)
REQUIRED_RE = re.compile(r"required:\s*\[([^\]]*)\]")


def registered(subdir: str) -> tuple[set[str], dict[str, list[str]]]:
    """ids registered in browser code (Academy.viz.register("x", {...})), and the
    data keys each registration declares as required."""
    ids: set[str] = set()
    required: dict[str, list[str]] = {}
    d = ACADEMY / "js" / subdir
    if not d.exists():
        return ids, required
    for f in d.rglob("*.js"):
        for m in REGISTER_RE.finditer(f.read_text(encoding="utf-8")):
            ids.add(m.group(1))
            req = REQUIRED_RE.search(m.group(2) or "")
            keys = re.findall(r"[\w-]+", req.group(1)) if req else []
            if keys:
                required[m.group(1)] = keys
    return ids, required


def registered_ids(subdir: str) -> set[str]:
    return registered(subdir)[0]


def resolve(href: str, base: Path) -> Path:
    return (base / href.split("#")[0]).resolve()


def check_file(href: str, base: Path, where: str, rep: Report, must_exist=True) -> None:
    if not href or href.startswith(("http://", "https://", "mailto:")):
        return
    p = resolve(href, base)
    if must_exist and not p.exists():
        rep.h(f"{where}: broken file reference {href!r}")
    elif p.exists() and not p.resolve().is_relative_to(REPO.resolve()):
        rep.h(f"{where}: reference escapes the repository: {href!r}")


def check_item(
    it: dict, where: str, concepts: set[str], srcs: set[str], chapters: dict, rep
) -> None:
    t = it.get("type")
    iid = it.get("id", "?")
    if not isinstance(iid, str) or not ID_RE.match(iid):
        rep.h(f"{where}: bad item id {iid!r}")
    if t not in TYPES:
        rep.h(f"{where}/{iid}: unknown type {t!r}")
    if it.get("concept") not in concepts:
        rep.h(f"{where}/{iid}: concept {it.get('concept')!r} is not declared by any lesson")
    if it.get("level") not in LEVELS:
        rep.h(f"{where}/{iid}: level {it.get('level')!r} not in {LEVELS}")
    d = it.get("difficulty")
    if not isinstance(d, int) or isinstance(d, bool) or not 1 <= d <= 5:
        rep.h(f"{where}/{iid}: difficulty must be an int 1..5")
    if len(str(it.get("prompt", ""))) < 12:
        rep.h(f"{where}/{iid}: prompt too short")
    if len(str(it.get("feedback", ""))) < 80:
        rep.h(f"{where}/{iid}: feedback must be ≥80 chars and explain why")
    src = it.get("source") or {}
    ch = src.get("chapter")
    if ch is not None and str(ch).zfill(2) not in chapters:
        rep.h(f"{where}/{iid}: source.chapter {ch!r} does not exist")
    for s in src.get("src") or []:
        if s not in srcs:
            rep.h(f"{where}/{iid}: source {s!r} is not registered")
    if src.get("href"):
        # a prerequisite-skill item cites its task in the existing diagnostic
        check_file(src["href"], ACADEMY, f"{where}/{iid} source", rep)
    if ch is None and not src.get("src") and not src.get("href"):
        rep.h(f"{where}/{iid}: needs source.chapter, source.src or source.href")
    for tag in it.get("interleave") or []:
        if tag not in concepts:
            rep.h(f"{where}/{iid}: interleave concept {tag!r} unknown")
    if t in ("mc", "multi", "code"):
        ch_ = it.get("choices")
        if not isinstance(ch_, list) or not 3 <= len(ch_) <= 5:
            rep.h(f"{where}/{iid}: {t} needs 3..5 choices")
        else:
            ncorrect = sum(1 for c in ch_ if c.get("correct"))
            if t == "mc" and ncorrect != 1:
                rep.h(f"{where}/{iid}: mc must have exactly one correct ({ncorrect})")
            if t == "multi" and ncorrect < 2:
                rep.h(f"{where}/{iid}: multi needs ≥2 correct ({ncorrect})")
        if t == "code" and not it.get("code"):
            rep.h(f"{where}/{iid}: code item needs a code snippet")
    elif t == "tf":
        if not isinstance(it.get("answer"), bool):
            rep.h(f"{where}/{iid}: tf needs boolean answer")
    elif t == "numeric":
        for k in ("answer", "tolerance"):
            v = it.get(k)
            if not isinstance(v, (int, float)) or isinstance(v, bool):
                rep.h(f"{where}/{iid}: numeric needs numeric {k}")
        if isinstance(it.get("tolerance"), (int, float)) and it.get("tolerance", -1) < 0:
            rep.h(f"{where}/{iid}: tolerance must be ≥0")
    elif t == "short":
        acc = it.get("accept")
        if (
            not isinstance(acc, list)
            or len(acc) < 2
            or not all(isinstance(a, str) and a for a in acc)
        ):
            rep.h(f"{where}/{iid}: short needs ≥2 accept strings")
    elif t == "free":
        if len(str(it.get("model", ""))) < 150:
            rep.h(f"{where}/{iid}: free needs a model answer ≥150 chars")
        if len(it.get("essentials") or []) < 2:
            rep.h(f"{where}/{iid}: free needs ≥2 essentials")
    if "hint" in it and len(str(it["hint"])) < 10:
        rep.h(f"{where}/{iid}: hint too short")


def check_table(where: str, block: dict, rep: Report) -> None:
    """A `chart-table` block: every row has exactly its headers' cells and no
    header is empty (Day 14 had three headers over four-cell rows: the fourth
    column had no name and, on a phone, no width)."""
    if block.get("viz") != "chart-table":
        return
    data = block.get("data") or {}
    headers, rows = data.get("headers") or [], data.get("rows") or []
    if not headers or not rows:
        return
    if any(not str(h).strip() for h in headers):
        rep.h(f"{where}: chart-table has an empty header")
    ragged = [i for i, r in enumerate(rows) if not isinstance(r, list) or len(r) != len(headers)]
    if ragged:
        rep.h(
            f"{where}: chart-table rows {ragged[:3]} have a cell count other than its "
            f"{len(headers)} headers"
        )


def check_lesson(
    les: dict,
    path_day: dict,
    items: dict[str, dict],
    concepts_all: set[str],
    srcs: set[str],
    chapters: dict,
    viz_ids: set[str],
    viz_required: dict[str, list[str]],
    lab_ids: set[str],
    rep: Report,
    is_checkpoint: bool,
    form_ids: set[str] | None = None,
) -> None:
    lid = les.get("id", "?")
    w = f"lesson.{lid}"
    if les.get("schema") != 1:
        rep.h(f"{w}: schema must be 1")
    if les.get("id") != path_day.get("id"):
        rep.h(f"{w}: id does not match its path entry")
    if les.get("title") != path_day.get("title"):
        rep.h(f"{w}: title differs from path entry")
    if not isinstance(les.get("phase"), int) or les.get("phase") != path_day.get("phase"):
        rep.h(f"{w}: phase does not match path entry")
    concepts_here = [c.get("id") for c in les.get("concepts", [])]
    for c in les.get("concepts", []):
        cid = c.get("id")
        if not isinstance(cid, str) or not ID_RE.match(cid):
            rep.h(f"{w}: bad concept id {cid!r}")
        if not c.get("label") or not c.get("oneLine"):
            rep.h(f"{w}/{cid}: needs label and oneLine")
        for p in c.get("prereqs") or []:
            if p not in concepts_all:
                rep.h(f"{w}/{cid}: prereq {p!r} is not a concept of any lesson")
    for s in les.get("sources") or []:
        if s not in srcs:
            rep.h(f"{w}: source {s!r} is not registered")
    if not is_checkpoint and len(les.get("nonClaims") or []) < 2:
        rep.h(f"{w}: needs ≥2 nonClaims")
    if not is_checkpoint and not 4 <= len(les.get("objectives") or []) <= 7:
        rep.h(f"{w}: needs 4..7 objectives")
    readings = les.get("readings") or []
    if not is_checkpoint and len(readings) < 2:
        rep.h(f"{w}: needs ≥2 readings")
    for r in readings:
        if r.get("href", "").startswith("../") or "/" in r.get("href", ""):
            check_file(r.get("href", ""), ACADEMY, f"{w} reading", rep)
        else:
            rep.h(f"{w}: reading href must be a path relative to academy/ (got {r.get('href')!r})")
        if not r.get("why"):
            rep.h(f"{w}: reading {r.get('href')!r} needs a why")
        if not set(r.get("modes") or []) <= {"e", "s", "d"}:
            rep.h(f"{w}: reading {r.get('href')!r} bad modes")

    blocks = les.get("blocks") or []
    seen_ids: set[str] = set()
    by_type: dict[str, list[dict]] = defaultdict(list)
    minutes: dict[str, int] = {"e": 0, "s": 0, "d": 0}
    block_concepts: set[str] = set()
    for i, b in enumerate(blocks):
        bid = b.get("id", f"?{i}")
        if bid in seen_ids:
            rep.h(f"{w}: duplicate block id {bid}")
        seen_ids.add(bid)
        bt = b.get("type")
        if bt not in BLOCK_TYPES:
            rep.h(f"{w}/{bid}: unknown block type {bt!r}")
            continue
        by_type[bt].append(b)
        for k in BLOCK_TYPES[bt]:
            if k not in b:
                rep.h(f"{w}/{bid}: block type {bt} needs {k!r}")
        if bt != "assess":
            # a form owns its items: a block shows its items with their
            # answers, so an item of any assessment, checkpoint or the
            # diagnostic listed here would be rehearsed before its form
            for iid in b.get("items") or []:
                if iid in (form_ids or ()):
                    rep.h(
                        f"{w}/{bid}: a {bt} block lists {iid}, an item of an assessment, "
                        "a checkpoint or the diagnostic"
                    )
        modes = set(b.get("modes") or [])
        if not modes or not modes <= {"e", "s", "d"}:
            rep.h(f"{w}/{bid}: modes must be a non-empty subset of e,s,d")
        mm = b.get("minutes") or {}
        for m in modes:
            if not isinstance(mm.get(m), int) or mm.get(m, 0) <= 0:
                rep.h(f"{w}/{bid}: minutes.{m} missing or not a positive int")
            else:
                minutes[m] += mm[m]
        if bt != "retrieve" and i == 0:
            rep.h(f"{w}: the first block must be a retrieve block")
        if bt == "retrieve":
            if len(b.get("items") or []) < 2:
                rep.h(f"{w}/{bid}: retrieve needs ≥2 items")
        elif bt == "concept":
            if b.get("concept") not in concepts_here:
                rep.h(f"{w}/{bid}: concept {b.get('concept')!r} not declared in this lesson")
            block_concepts.add(b.get("concept"))
            if len(str(b.get("idea", ""))) < 200:
                rep.h(f"{w}/{bid}: idea must be ≥200 chars")
            if len(str(b.get("example", ""))) < 120:
                rep.h(f"{w}/{bid}: example must be ≥120 chars")
            impl = b.get("implement")
            if impl and not (impl.get("code") and impl.get("explain")):
                rep.h(f"{w}/{bid}: implement needs code and explain")
            if b.get("viz"):
                # a concept block may carry a visualization; same rules as a viz block
                if b["viz"] not in viz_ids:
                    rep.h(f"{w}/{bid}: viz {b['viz']!r} is not registered in js/viz")
                need = viz_required.get(b["viz"])
                if need and not isinstance(b.get("data"), dict):
                    rep.h(f"{w}/{bid}: viz {b['viz']!r} needs a data object")
                for k in need or []:
                    if k not in (b.get("data") or {}):
                        rep.h(f"{w}/{bid}: viz {b['viz']!r} needs data.{k!r}")
                check_table(f"{w}/{bid}", b, rep)
        elif bt == "worked":
            stages = b.get("stages") or []
            names = [s.get("stage") for s in stages]
            if len(stages) < 3:
                rep.h(f"{w}/{bid}: worked needs ≥3 stages")
            if "full" not in names:
                rep.h(f"{w}/{bid}: worked needs a full stage")
            order = [STAGE_ORDER.index(n) for n in names if n in STAGE_ORDER]
            if order != sorted(order) or len(order) != len(names):
                rep.h(f"{w}/{bid}: stages must follow {STAGE_ORDER}")
            for s in stages:
                if s.get("stage") == "full" and not s.get("solution"):
                    rep.h(f"{w}/{bid}: the full stage needs a solution")
                if s.get("stage") != "full" and "item" not in s:
                    rep.h(f"{w}/{bid}: stage {s.get('stage')!r} needs an item")
                if not s.get("prompt"):
                    rep.h(f"{w}/{bid}: stage {s.get('stage')!r} needs a prompt")
        elif bt == "viz":
            if b.get("viz") not in viz_ids:
                rep.h(f"{w}/{bid}: viz {b.get('viz')!r} is not registered in js/viz")
            need = viz_required.get(b.get("viz"))
            if need and not isinstance(b.get("data"), dict):
                rep.h(f"{w}/{bid}: viz {b.get('viz')!r} needs a data object")
            for k in need or []:
                if k not in (b.get("data") or {}):
                    rep.h(f"{w}/{bid}: viz {b.get('viz')!r} needs data.{k!r}")
            check_table(f"{w}/{bid}", b, rep)
        elif bt == "lab":
            if b.get("lab") not in lab_ids:
                rep.h(f"{w}/{bid}: lab {b.get('lab')!r} is not registered in js/labs")
            if len(b.get("steps") or []) < 3:
                rep.h(f"{w}/{bid}: lab needs ≥3 steps")
            if not b.get("commands"):
                rep.h(f"{w}/{bid}: lab needs ≥1 command")
            for cmd in b.get("commands") or []:
                for path in re.findall(r"[\w./-]+\.(?:yaml|yml|json|md|csv|py)", cmd):
                    check_file(path, REPO, f"{w}/{bid} command", rep)
        elif bt == "elaborate":
            ps = b.get("prompts") or []
            if len(ps) < 2:
                rep.h(f"{w}/{bid}: elaborate needs ≥2 prompts")
            for p in ps:
                if len(str(p.get("model", ""))) < 200:
                    rep.h(f"{w}/{bid}: each prompt needs a model ≥200 chars")
                if len(p.get("essentials") or []) < 2:
                    rep.h(f"{w}/{bid}: each prompt needs ≥2 essentials")
        elif bt in ("practice", "assess"):
            n = 4 if bt == "practice" else 6
            if len(b.get("items") or []) < n:
                rep.h(f"{w}/{bid}: {bt} needs ≥{n} items")
        elif bt == "artifact":
            rub = b.get("rubric") or []
            if len(rub) < 3 or any(
                not c.get("criterion") or not isinstance(c.get("points"), int) for c in rub
            ):
                rep.h(f"{w}/{bid}: artifact rubric needs ≥3 criteria with int points")
            if len(b.get("template") or []) < 3:
                rep.h(f"{w}/{bid}: artifact template needs ≥3 lines")
            if len(str(b.get("spec", ""))) < 200:
                rep.h(f"{w}/{bid}: artifact spec must be ≥200 chars")
            if not b.get("example"):
                rep.h(f"{w}/{bid}: artifact needs an example")
        elif bt == "interleave":
            if len(b.get("pairs") or []) != 2:
                rep.h(f"{w}/{bid}: interleave needs exactly 2 paired concepts")
        elif bt == "deep":
            subs = b.get("blocks") or []
            if len(subs) < 2:
                rep.h(f"{w}/{bid}: deep needs ≥2 sub-blocks")
            if modes != {"d"}:
                rep.h(f"{w}/{bid}: deep blocks are Deep-mode only")
            for sb in subs:
                st = sb.get("type")
                if st not in DEEP_TYPES:
                    rep.h(f"{w}/{bid}: deep sub-block type {st!r} unknown")
                if st == "paper":
                    if len(sb.get("notes") or []) < 1:
                        rep.h(f"{w}/{bid}: paper sub-block needs ≥1 note")
                    for nt in sb.get("notes") or []:
                        check_file(nt, ACADEMY, f"{w}/{bid} paper", rep)
                if st == "experiment" and sb.get("lab") not in lab_ids:
                    rep.h(f"{w}/{bid}: experiment lab {sb.get('lab')!r} not registered")
                if st == "report":
                    check_file(sb.get("template", ""), ACADEMY, f"{w}/{bid} report", rep)
        # item references inside blocks (a readings block's items are {href,
        # label, why} records, checked below — not item ids)
        if bt != "readings":
            for key in ("items", "questions"):
                for ref in b.get(key) or []:
                    if ref not in items:
                        rep.h(f"{w}/{bid}: item reference {ref!r} not in any bank")
        for key in ("apply", "checkItem"):
            ref = b.get(key)
            if ref is not None and ref not in items:
                rep.h(f"{w}/{bid}: item reference {ref!r} not in any bank")
        for s in b.get("stages") or []:
            ref = s.get("item")
            if ref is not None and ref not in items:
                rep.h(f"{w}/{bid}: stage item {ref!r} not in any bank")
        if bt == "readings":
            for r in b.get("items") or []:
                check_file(r.get("href", ""), ACADEMY, f"{w}/{bid}", rep)

    if is_checkpoint:
        return
    # required blocks for a lesson day
    need: dict[str, int] = {
        "retrieve": 1,
        "worked": 1,
        "viz": 1,
        "elaborate": 1,
        "practice": 1,
        "assess": 1,
        "artifact": 1,
        "deep": 1,
    }
    if path_day.get("lab"):
        need["lab"] = 1
    if path_day.get("kind") == "diagnostic":
        need["diagnostic"] = 1
    for t, n in need.items():
        if len(by_type.get(t, [])) < n:
            rep.h(f"{w}: needs ≥{n} {t} block(s), found {len(by_type.get(t, []))}")
    for cid in concepts_here:
        if cid not in block_concepts:
            rep.h(f"{w}: concept {cid!r} has no concept block")
    # time budgets per mode must sit inside ±25% of the path targets
    for mode, target in (("e", 60), ("s", 120)):
        tot = minutes[mode]
        if target * (1 - TIME_TOLERANCE) <= tot <= target * (1 + TIME_TOLERANCE):
            pass
        else:
            rep.h(f"{w}: {mode} mode budgets {tot} min, outside ±25% of {target}")
    if not 180 * (1 - TIME_TOLERANCE) <= minutes["d"] <= 240 * (1 + TIME_TOLERANCE):
        rep.h(f"{w}: deep mode budgets {minutes['d']} min, outside the 180–240 band ±25%")


def check_bank(
    bank: dict,
    lessons: dict[str, dict],
    concepts: set[str],
    srcs: set[str],
    chapters: dict,
    all_items: dict[str, tuple[str, dict]],
    rep: Report,
) -> None:
    day = bank.get("day")
    w = f"bank.{day}"
    if bank.get("schema") != 1:
        rep.h(f"{w}: schema must be 1")
    items = bank.get("items") or []
    if not items:
        rep.h(f"{w}: no items")
        return
    for it in items:
        iid = it.get("id", "?")
        if iid in all_items:
            rep.h(f"{w}/{iid}: duplicate item id (also in {all_items[iid][0]})")
        all_items[iid] = (str(day), it)
        if day == "diagnostic":
            # prerequisite items belong to a diagnostic task, not to a lesson concept
            check_item(it, w, {"__diagnostic__"}, srcs, chapters, rep)
            if it.get("concept") != "__diagnostic__" or "domain" not in it:
                rep.h(f"{w}/{iid}: needs domain and concept '__diagnostic__'")
            if it.get("level") != "recall":
                rep.n(f"{w}/{iid}: diagnostic items are level 'recall' by convention")
        else:
            check_item(it, w, concepts, srcs, chapters, rep)
    if day == "diagnostic":
        if len(items) < 25:
            rep.h(f"{w}: needs ≥25 items ({len(items)})")
        return
    per_concept: Counter = Counter()
    levels: Counter = Counter()
    for it in items:
        per_concept[it.get("concept")] += 1
        levels[it.get("level")] += 1
    is_ckpt = day in CHECKPOINT_DAYS
    if not is_ckpt:
        if len(items) < MIN_ITEMS:
            rep.h(f"{w}: needs ≥{MIN_ITEMS} items ({len(items)})")
        if levels["recall"] < MIN_RECALL:
            rep.h(f"{w}: needs ≥{MIN_RECALL} recall items ({levels['recall']})")
        if levels["application"] + levels["analysis"] < MIN_APPLIED:
            rep.h(f"{w}: needs ≥{MIN_APPLIED} application/analysis items")
        if levels["transfer"] < MIN_TRANSFER:
            rep.h(f"{w}: needs ≥{MIN_TRANSFER} transfer items")
        for c in lessons.get(day, {}).get("concepts", []):
            if per_concept[c["id"]] < 3:
                rep.h(f"{w}: concept {c['id']} has only {per_concept[c['id']]} item(s) (needs 3)")
    else:
        if len(items) < 30:
            rep.h(f"{w}: checkpoint bank needs ≥30 items ({len(items)})")


def check_checkpoint(
    cp: dict, items: dict[str, tuple[str, dict]], lessons: dict, rep: Report
) -> None:
    cid = cp.get("id", "?")
    w = f"checkpoint.{cid}"
    if cp.get("schema") != 1:
        rep.h(f"{w}: schema must be 1")
    if cid not in CHECKPOINT_DAYS:
        rep.h(f"{w}: checkpoints are only {CHECKPOINT_DAYS}")
    if cp.get("title") != lessons.get(cid, {}).get("title"):
        rep.h(f"{w}: title differs from lesson.{cid}")
    got = [s.get("id") for s in cp.get("sections") or []]
    for s in REQUIRED_SECTIONS:
        if s not in got:
            rep.h(f"{w}: missing section {s!r}")
    for s in cp.get("sections") or []:
        if len(s.get("items") or []) < 3:
            rep.h(f"{w}/{s.get('id')}: section needs ≥3 items")
        for ref in s.get("items") or []:
            if ref not in items:
                rep.h(f"{w}/{s.get('id')}: item {ref!r} not in any bank")
    for d in cp.get("covers") or []:
        if d not in lessons and d != cid:
            rep.h(f"{w}: covers unknown day {d!r}")
    pf = cp.get("passFraction")
    if not isinstance(pf, (int, float)) or not 0 < pf < 1:
        rep.h(f"{w}: passFraction must be in (0,1)")
    for k in ("title", "sections"):
        if not (cp.get("report") or {}).get(k):
            rep.h(f"{w}: report needs {k}")


def check_diagnostic(diag: dict, bank: dict, chapters: dict, rep: Report) -> None:
    w = "diagnostic"
    if diag.get("schema") != 1:
        rep.h(f"{w}: schema must be 1")
    items = {i.get("id"): i for i in (bank or {}).get("items") or []}
    doms = diag.get("domains") or []
    if [d.get("id") for d in doms] != ["A", "B", "C", "D", "E"]:
        rep.h(f"{w}: domains must be A..E (the five diagnostic tasks)")
    for d in doms:
        check_file(d.get("task", ""), ACADEMY, f"{w} domain {d.get('id')}", rep)
        its = d.get("items") or []
        if len(its) < 5:
            rep.h(f"{w}/{d.get('id')}: needs ≥5 items")
        for ref in its:
            if ref not in items:
                rep.h(f"{w}/{d.get('id')}: item {ref!r} not in bank.diagnostic")
            elif items[ref].get("domain") != d.get("id"):
                rep.h(f"{w}/{d.get('id')}: item {ref!r} tagged {items[ref].get('domain')!r}")
        if not d.get("refresher"):
            rep.h(f"{w}/{d.get('id')}: needs a refresher id (R1..R6)")


def check_lab(lab: dict, projects: dict, rep: Report) -> None:
    lid = lab.get("id", "?")
    w = f"labs.{lid}"
    if lab.get("schema") != 1:
        rep.h(f"{w}: schema must be 1")
    if lab.get("project") not in projects:
        rep.h(f"{w}: project {lab.get('project')!r} does not exist")
    if not lab.get("commands"):
        rep.h(f"{w}: needs the project's real commands")
    for cmd in lab.get("commands") or []:
        for path in re.findall(r"[\w./-]+\.(?:yaml|yml|json|md|csv|py)", cmd):
            check_file(path, REPO, f"{w} command", rep)
        # a command is a command: a prose note appended to it travels with the
        # line when the learner copies it, and the command then fails
        # (FIX-07: three shipped labs carried one)
        if re.search(r"\s\([^()]*\)\s*$", cmd):
            rep.h(f"{w}: command carries a prose note — keep commands pure: {cmd[-60:]!r}")
    for p in lab.get("params") or []:
        if p.get("type") not in ("int", "float", "bool", "select", "pattern"):
            rep.h(f"{w}/{p.get('key')}: bad param type {p.get('type')!r}")
        if p.get("type") == "pattern" and not isinstance(p.get("default"), str):
            rep.h(f"{w}/{p.get('key')}: pattern param needs a string default")
        if p.get("type") in ("int", "float"):
            for k in ("min", "max", "step", "default"):
                if not isinstance(p.get(k), (int, float)) or isinstance(p.get(k), bool):
                    rep.h(f"{w}/{p.get('key')}: numeric param needs {k}")
        if p.get("type") == "select" and not p.get("options"):
            rep.h(f"{w}/{p.get('key')}: select param needs options")
    if "data" not in lab:
        rep.h(f"{w}: needs a data object (may be empty: {{}})")
    # the brief's five data kinds, visible to the learner: the data file carries the
    # kind the declaration in planning/data_kinds.yaml gives this lab (session 18)
    declared = _data_kinds()
    entry = declared["entries"].get(f"lab:{lid}")
    kind = lab.get("dataKind") or {}
    if entry is None:
        rep.h(f"{w}: no lab:{lid} entry in planning/data_kinds.yaml")
    else:
        label = declared["labels"].get(kind.get("kind"))
        if (
            kind.get("kind") != entry.get("kind")
            or kind.get("note") != entry.get("note")
            or kind.get("label") != label
            or kind.get("entry") != f"lab:{lid}"
            or kind.get("provenance") != "planning/DATA_PROVENANCE.md"
        ):
            rep.h(f"{w}: dataKind {kind!r} does not match planning/data_kinds.yaml — rebuild")


_DATA_KINDS: dict[str, object] | None = None


def _data_kinds() -> dict[str, object]:
    """planning/data_kinds.yaml for one validation run: entries by id, the kinds'
    learner labels by number."""
    global _DATA_KINDS
    if _DATA_KINDS is None:
        doc = yaml.safe_load((REPO / "planning" / "data_kinds.yaml").read_text(encoding="utf-8"))
        assert isinstance(doc, dict)
        _DATA_KINDS = {
            "entries": {e["id"]: e for e in doc["entries"]},
            "labels": {n: k["short"] for n, k in doc["kinds"].items()},
        }
    assert _DATA_KINDS is not None
    return _DATA_KINDS


def check_jekyll_safety(rep: Report) -> None:
    for f in ACADEMY.rglob("*"):
        if f.is_dir() and f.name.startswith("_"):
            rep.h(f"academy: underscore-prefixed directory {f.relative_to(REPO)} (Jekyll drops it)")
        if f.is_file() and f.suffix in (".html", ".js", ".css", ".json", ".md"):
            t = f.read_text(encoding="utf-8", errors="replace")
            if "{{" in t or "{%" in t:
                rep.h(f"{f.relative_to(REPO)}: contains Liquid syntax (GitHub Pages runs Jekyll)")


def validate() -> Report:
    rep = Report()
    srcs, chapters, projects = load_sources(), load_chapters(), load_projects()
    check_jekyll_safety(rep)
    data = load_data_files(rep)
    path = data.get("path") if isinstance(data.get("path"), dict) else None
    if not path:
        rep.h("academy/data/path.js missing or not an object")
        return rep
    if path.get("schema") != 1:
        rep.h("path: schema must be 1")
    days = path.get("days") or []
    if len(days) != 30 or [d.get("number") for d in days] != list(range(1, 31)):
        rep.h("path: must list 30 days numbered 1..30 in order")
    ids = [d.get("id") for d in days]
    if ids != [f"day-{n:02d}" for n in range(1, 31)]:
        rep.h("path: ids must be day-01..day-30")
    day_by_id = {d.get("id"): d for d in days}
    ch_cover, pr_cover = Counter(), Counter()
    for d in days:
        did = d.get("id")
        if d.get("kind") not in KINDS:
            rep.h(f"path/{did}: kind {d.get('kind')!r} not in {KINDS}")
        if (did in CHECKPOINT_DAYS) != (d.get("kind") == "checkpoint"):
            rep.h(f"path/{did}: checkpoint kind must coincide with {CHECKPOINT_DAYS}")
        if not d.get("title") or not d.get("summary") or not d.get("artifact"):
            rep.h(f"path/{did}: needs title, summary and artifact")
        for c in d.get("chapters") or []:
            if c not in chapters:
                rep.h(f"path/{did}: chapter {c!r} does not exist")
            ch_cover[c] += 1
        for p in d.get("projects") or []:
            if p not in projects:
                rep.h(f"path/{did}: project {p!r} does not exist")
            pr_cover[p] += 1
        modes = d.get("modes") or {}
        if not (
            isinstance(modes.get("essential"), int)
            and isinstance(modes.get("standard"), int)
            and isinstance(modes.get("deep"), int)
        ):
            rep.h(f"path/{did}: modes needs essential/standard/deep ints")
        for c in d.get("continuation") or []:
            check_file(c.get("href", ""), ACADEMY, f"path/{did} continuation", rep)
    missing_ch = sorted(set(chapters) - set(ch_cover))
    if missing_ch:
        rep.h(f"path: chapters not covered by any day: {missing_ch}")
    dup_ch = sorted(c for c, n in ch_cover.items() if n > 1)
    if dup_ch:
        rep.h(f"path: chapters taught on more than one day: {dup_ch}")
    missing_pr = sorted(set(projects) - set(pr_cover))
    if missing_pr:
        rep.h(f"path: projects not integrated by any day: {missing_pr}")
    phases = path.get("phases") or []
    covered: set[str] = set()
    for ph in phases:
        covered |= set(ph.get("days") or [])
        for did in ph.get("days") or []:
            if day_by_id.get(did, {}).get("phase") != ph.get("id"):
                rep.h(f"path: {did} not in phase {ph.get('id')}")
    if covered != set(ids):
        rep.h("path: phases must partition the 30 days")

    viz_ids, viz_required = registered("viz")
    lab_ids, _lab_required = registered("labs")
    lessons = {k[len("lesson.") :]: v for k, v in data.items() if k.startswith("lesson.")}
    banks = {k[len("bank.") :]: v for k, v in data.items() if k.startswith("bank.")}
    checkpoints = {
        k[len("checkpoint.") :]: v for k, v in data.items() if k.startswith("checkpoint.")
    }
    labs_data = {k[len("labs.") :]: v for k, v in data.items() if k.startswith("labs.")}
    for d in days:
        for v in d.get("viz") or []:
            if v not in viz_ids:
                rep.h(f"path/{d.get('id')}: viz {v!r} not registered in js/viz")
        if d.get("lab") and d["lab"] not in lab_ids:
            rep.h(f"path/{d.get('id')}: lab {d['lab']!r} not registered in js/labs")
    for lab in labs_data.values():
        check_lab(lab, projects, rep)
        lid = lab.get("id")
        # code and data must exist together: either half alone is a lab that cannot run
        if lid not in lab_ids:
            rep.h(f"labs.{lid}: data present but no js/labs port registers it")
        day = day_by_id.get(lab.get("day"))
        if day is None:
            rep.h(f"labs.{lid}: day {lab.get('day')!r} is not a path day")
        elif day.get("lab") != lid:
            rep.h(
                f"labs.{lid}: names day {lab.get('day')!r} but that path day does not name the lab"
            )
    for lid in sorted(lab_ids - set(labs_data)):
        rep.h(f"lab {lid!r}: registered in js/labs but no data/labs/{lid}.js")

    # concepts: every lesson's declared concepts, globally unique
    concept_owner: dict[str, str] = {}
    for lid, les in lessons.items():
        for c in les.get("concepts", []):
            cid = c.get("id")
            if cid in concept_owner:
                rep.h(f"lesson.{lid}: concept {cid!r} already declared by {concept_owner[cid]}")
            concept_owner[cid] = lid
    concepts_all = set(concept_owner)

    # lessons present must match the path; a checkpoint day needs a checkpoint file
    for lid in lessons:
        if lid not in day_by_id:
            rep.h(f"lesson.{lid}: not a path day")
            continue
        is_ckpt = day_by_id[lid].get("kind") == "checkpoint"
        if is_ckpt and lid not in checkpoints:
            rep.h(f"lesson.{lid}: checkpoint day without a checkpoint file")
        if not is_ckpt and lid in checkpoints:
            rep.h(f"checkpoint.{lid}: not a checkpoint day")
        rep.stats["lessons"] += 1
    for lid in checkpoints:
        if lid not in lessons:
            rep.h(f"checkpoint.{lid}: no lesson file for it")
    for bid in banks:
        if bid != "diagnostic" and bid not in lessons:
            rep.h(f"bank.{bid}: no lesson file for it (a bank lands with its lesson)")
    for lid in lessons:
        if lid != "diagnostic" and lid not in banks:
            rep.h(f"lesson.{lid}: no bank file (a lesson lands with its bank)")

    all_items: dict[str, tuple[str, dict]] = {}
    for bank in banks.values():
        check_bank(bank, lessons, concepts_all, srcs, chapters, all_items, rep)
    items_by_id = {k: v[1] for k, v in all_items.items()}
    # the items a form owns: every assessment's, every checkpoint's, the diagnostic's
    form_ids: set[str] = set()
    for les in lessons.values():
        for b in les.get("blocks") or []:
            if b.get("type") == "assess":
                form_ids.update(b.get("items") or [])
    for cp in checkpoints.values():
        for sec in cp.get("sections") or []:
            form_ids.update(sec.get("items") or [])
    form_ids.update(i.get("id") for i in (banks.get("diagnostic") or {}).get("items") or [])
    for lid, les in lessons.items():
        check_lesson(
            les,
            day_by_id.get(lid, {}),
            items_by_id,
            concepts_all,
            srcs,
            chapters,
            viz_ids,
            viz_required,
            lab_ids,
            rep,
            lid in CHECKPOINT_DAYS,
            form_ids,
        )
    for cp in checkpoints.values():
        check_checkpoint(cp, items_by_id, lessons, rep)
    if "diagnostic" in data:
        check_diagnostic(data["diagnostic"], banks.get("diagnostic"), chapters, rep)
    rep.stats["items"] = len(all_items)
    rep.stats["concepts"] = len(concepts_all)
    return rep


def main() -> int:
    rep = validate()
    for m in rep.hard:
        print(f"HARD: {m}")
    for m in rep.notes:
        print(f"note: {m}")
    s = rep.stats
    print(
        f"academy: {s['data_files']} data files, {s['lessons']} lessons, "
        f"{s['items']} items, {s['concepts']} concepts"
    )
    if rep.hard:
        print(f"VALIDATION FAILED: {len(rep.hard)} hard finding(s)")
        return 1
    print("validation OK")
    return 0


if __name__ == "__main__":
    sys.exit(main())
