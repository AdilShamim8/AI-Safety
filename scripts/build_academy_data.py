#!/usr/bin/env python3
"""build_academy_data.py — generated Academy data, derived only from files the
repository already maintains (ADR-0005 decision 3). Re-run whenever a lesson,
bank, checkpoint, lab, note or interview file lands; tests/test_academy_data.py
holds the committed output to a fresh build.

It emits:
  academy/data/manifest.js         — which lessons, banks, checkpoints, labs and
                                     features exist on disk (the path page marks a
                                     day "available" only when its lesson AND bank
                                     are there)
  academy/data/labs/<id>.js        — each lab's cases (derived from the repository's
                                     committed files) together with EXPECTED values
                                     computed by the project's own Python package;
                                     the in-browser port (academy/js/labs/<id>.js)
                                     is held to them by academy/tests/<id>.test.mjs
Usage: uv run python scripts/build_academy_data.py   (exit 0, writes if changed)
A new lab is a module scripts/academy_labs/<id>.py with build(); nothing is hand-copied.
"""

from __future__ import annotations

import importlib.util
import json
import re
import sys
from collections.abc import Callable
from pathlib import Path
from types import ModuleType

REPO = Path(__file__).resolve().parents[1]
ACADEMY = REPO / "academy"
DATA = ACADEMY / "data"
_WRAPPER = re.compile(r'^ACADEMY_DEFINE\("lesson\.[^"]+",\s*(.*)\);\s*$', re.S)
_LAB_WRAPPER = re.compile(r'^ACADEMY_DEFINE\("labs\.[^"]+",\s*(.*)\);\s*$', re.S)


def _data_kinds() -> ModuleType:
    """scripts/build_data_kinds.py, loaded by path (the lab modules' pattern): the
    declaration in planning/data_kinds.yaml says which of the brief's five kinds
    a lab's data is; a lab with no entry is not built (session 18)."""
    spec = importlib.util.spec_from_file_location(
        "build_data_kinds", REPO / "scripts" / "build_data_kinds.py"
    )
    assert spec and spec.loader, "scripts/build_data_kinds.py"
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


def _stem(key: str) -> str:
    return key.split(".", 1)[1] if "." in key else key


def _ids(subdir: str) -> list[str]:
    d = DATA / subdir
    return sorted(p.stem for p in d.glob("*.js")) if d.exists() else []


def _code_ids(subdir: str) -> list[str]:
    """ids of the lab/viz code files (`js/labs/registry.js` is infrastructure, not a lab).

    The registry file is named without a leading underscore on purpose: GitHub
    Pages' Jekyll never publishes an underscore-leading path (session 16, FIX-05 —
    the lab registry was a 404 in production while every file:// audit passed).
    """
    d = ACADEMY / "js" / subdir
    if not d.exists():
        return []
    return sorted(
        p.stem for p in d.glob("*.js") if not p.stem.startswith("_") and p.stem != "registry"
    )


def build_manifest() -> dict:
    lessons, banks = _ids("lessons"), _ids("banks")
    # a lab is "there" only when its code AND its data both exist
    labs = [i for i in _code_ids("labs") if (DATA / "labs" / f"{i}.js").exists()]
    viz = _code_ids("viz")
    features = (
        sorted(p.stem for p in (ACADEMY / "js" / "views").glob("*.js"))
        if (ACADEMY / "js" / "views").exists()
        else []
    )
    available = [d for d in lessons if d in banks and d != "diagnostic"]
    # concept → the day whose lesson declares it (lessons load lazily in the
    # browser; the checkpoint report and the dependency map read this index)
    concepts: dict[str, str] = {}
    for d in lessons:
        text = (DATA / "lessons" / f"{d}.js").read_text(encoding="utf-8")
        m = _WRAPPER.match(text)
        if not m:
            raise SystemExit(f"academy/data/lessons/{d}.js is not an ACADEMY_DEFINE wrapper")
        for c in json.loads(m.group(1)).get("concepts", []):
            if c["id"] in concepts:
                raise SystemExit(f"concept {c['id']!r} declared by two lessons")
            concepts[c["id"]] = d
    # each lab's title and data kind (the brief's five kinds; planning/data_kinds.yaml),
    # read from the data files on disk, so the Labs list and a lesson's lab block
    # state them without loading every lab's data and code
    kinds = _data_kinds()
    lab_meta = {}
    for i in labs:
        m = _LAB_WRAPPER.match((DATA / "labs" / f"{i}.js").read_text(encoding="utf-8"))
        if not m:
            raise SystemExit(f"academy/data/labs/{i}.js is not an ACADEMY_DEFINE wrapper")
        k = kinds.lab_data_kind(i)
        lab_meta[i] = {
            "title": json.loads(m.group(1))["title"],
            "kind": k["kind"],
            "label": k["label"],
        }
    return {
        "schema": 1,
        "lessons": lessons,
        "banks": banks,
        "available": available,
        "checkpoints": _ids("checkpoints"),
        "labs": labs,
        "labMeta": lab_meta,
        "viz": viz,
        "features": features,
        "concepts": concepts,
        "diagnostic": "diagnostic" in banks and (DATA / "diagnostic.js").exists(),
    }


def render(key: str, obj: dict) -> str:
    """The exact file text for one generated data file."""
    return f'ACADEMY_DEFINE("{key}", {json.dumps(obj, ensure_ascii=False, indent=1)});\n'


def _path_for(key: str) -> Path:
    """The file a data key lives in — the same mapping as Academy.keyToFile."""
    family, dot, name = key.partition(".")
    if not dot:
        return DATA / f"{key}.js"
    return DATA / (family if family == "labs" else family + "s") / f"{name}.js"


def _write(key: str, obj: dict) -> bool:
    out = _path_for(key)
    text = render(key, obj)
    if out.exists() and out.read_text(encoding="utf-8") == text:
        return False
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(text, encoding="utf-8")
    return True


LAB_MODULES = REPO / "scripts" / "academy_labs"


def lab_generators() -> dict[str, Callable[[], dict]]:
    """Every scripts/academy_labs/<id>.py module's build(); the id is the module name."""
    if not LAB_MODULES.exists():
        return {}
    out: dict[str, Callable[[], dict]] = {}
    sys.path.insert(0, str(LAB_MODULES))  # so lab modules can share helpers
    for f in sorted(LAB_MODULES.glob("*.py")):
        if f.stem.startswith("_"):
            continue
        spec = importlib.util.spec_from_file_location(f"academy_lab_{f.stem}", f)
        assert spec and spec.loader, f
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        out[f.stem] = mod.build
    return out


# an entry starts at a line that is entirely bold (Q1. "…", E2. "…", Prompt A — "…", Move 1 — …)
_Q_RE = re.compile(r"^\*\*(?!Navigate\b|How this bank works)(.+?)\*\*\s*$")
_LABELED_RE = re.compile(
    r'^(?P<label>[A-Za-z0-9]+(?:\s+[A-Za-z0-9]+)?\.?\s*(?:—|-)?\s*)"(?P<q>.+)"$'
)
_LINK_RE = re.compile(r"\[([^\]]+)\]\(([^)\s]+)[^)]*\)")
# The three pages structured as rounds rather than as `**Qn.` lists (session 17,
# I01): an entry is a bold label that may run over a line break ("Prompt A —
# "…"**), followed by guidance until the next entry or heading. The header
# lines of a page are bold too and are not entries.
_ROUND_FILES = ("honesty-round", "project-deep-dive", "system-design")
_ROUND_HEADER = ("Navigate:", "What this round is.", "How this bank works.")
_DEEP_DIVE_PROMPT = (
    "Present one artifact you built in the deep-dive round's four moves: "
    "the point, the method, the honest tiers, the follow-up probes."
)


def _rebased(m: re.Match[str], f: Path, num: str) -> str:
    """A link in an answer is relative to the questions file: it is re-based to
    the repository root, fragment kept (session 17)."""
    href = m.group(2)
    if re.match(r"^(https?:|mailto:|#)", href):
        return m.group(0)
    path, _, frag = href.partition("#")
    target = (REPO / "interviews" / "questions" / path).resolve()
    if not target.exists():
        raise SystemExit(f"interviews {f.name} Q{num}: broken link {href}")
    return f"[{m.group(1)}]({target.relative_to(REPO)}{'#' + frag if frag else ''})"


def _checked_links(answer: str, f: Path, num: str) -> list[dict[str, str]]:
    """The corpus links an answer carries, each one present on disk."""
    links = [{"label": lab, "href": href} for lab, href in _LINK_RE.findall(answer)]
    for link in links:
        if re.match(r"^(https?:|mailto:|#)", link["href"]):
            continue  # external, mail or in-app: not ours to vouch for
        if not (REPO / link["href"].split("#")[0]).exists():
            raise SystemExit(f"interviews {f.name} Q{num}: broken link {link['href']}")
    return links


def _round_entries(lines: list[str]) -> list[tuple[str, list[str]]]:
    """(label, body lines) for every bold entry of a round page: the bold may
    close at the end of its line (a label alone) or before guidance that
    follows it on the same line, and it may run over a line break."""
    out: list[tuple[str, list[str]]] = []
    i = 0
    while i < len(lines):
        if not lines[i].startswith("**"):
            i += 1
            continue
        starts = i == 0 or not lines[i - 1].strip() or lines[i - 1].startswith("#")
        label = lines[i].strip()
        while label.count("**") == 1 and i + 1 < len(lines):  # runs over a line break
            i += 1
            label += " " + lines[i].strip()
        # an entry starts a paragraph: bold inside a paragraph's continuation
        # lines is prose, and a page's header lines are not entries
        m = re.match(r"^\*\*(.+?)\*\*(.*)$", label, re.S)
        if not m or not starts or m.group(1).startswith(_ROUND_HEADER):
            i += 1
            continue
        rest = m.group(2).strip()
        body = [rest.lstrip("—").strip()] if rest else []
        i += 1
        while i < len(lines) and not lines[i].startswith("**") and not lines[i].startswith("#"):
            body.append(lines[i])
            i += 1
        out.append((" ".join(m.group(1).split()), body))
    return out


def _prose(body: list[str]) -> str:
    """Paragraphs, numbered items and bullets run together as one paragraph;
    list markers and continuation indents go, their words stay."""
    parts = []
    for b in body:
        text = re.sub(r"^\s*(?:- |\d+\.\s)?", "", b.strip()) if b.strip() else ""
        if text:
            parts.append(text)
    return " ".join(parts)


def _round_questions(f: Path, lines: list[str]) -> list[dict]:
    """A round page converted question by question: the honesty round's quoted
    questions with their rehearsed answers; the system-design prompts with the
    house skeleton; the deep-dive round as its one prompt over the four moves."""
    entries = _round_entries(lines)
    out: list[tuple[str, str]] = []
    if f.stem == "honesty-round":
        for label, body in entries:
            m = re.match(r'^"([^"]+)"$', label)
            if m:
                out.append((m.group(1), _prose(body)))
    elif f.stem == "system-design":
        for label, body in entries:
            m = re.match(r'^Prompt ([A-Z]) — "(.+)"$', label, re.S)
            if m:
                out.append((f"Prompt {m.group(1)}: {m.group(2)}", _prose(body)))
    elif f.stem == "project-deep-dive":
        moves = [(lab, b) for lab, b in entries if re.match(r"^Move \d", lab)]
        if moves:
            out.append((_DEEP_DIVE_PROMPT, " ".join(lab + " " + _prose(b) for lab, b in moves)))
    questions = []
    for n, (q, answer) in enumerate(out, 1):
        answer = _LINK_RE.sub(lambda m, f=f, n=n: _rebased(m, f, str(n)), answer)
        links = _checked_links(answer, f, str(n))
        questions.append({"id": f"iv-{f.stem}-{n}", "q": q, "a": answer, "links": links})
    return questions


def build_interviews() -> dict:
    """The interview question banks, derived from interviews/questions/*.md:
    every `**Qn. question**` with the paragraph that answers it and the
    corpus links it carries (re-based to academy/ and checked by the validator)."""
    base = REPO / "interviews" / "questions"
    banks = []
    for f in sorted(base.glob("*.md")):
        if f.name == "README.md":
            continue
        lines = f.read_text(encoding="utf-8").split("\n")
        title = lines[0].lstrip("# ").strip() if lines else f.stem
        if f.stem in _ROUND_FILES:
            questions = _round_questions(f, lines)
            if not questions:
                raise SystemExit(f"interviews {f.name}: the round converted to no questions")
            banks.append(
                {
                    "id": f.stem,
                    "title": title,
                    "file": "../interviews/questions/" + f.name,
                    "questions": questions,
                }
            )
            continue
        questions = []
        i = 0
        while i < len(lines):
            m = _Q_RE.match(lines[i])
            if not m:
                i += 1
                continue
            text = m.group(1).strip()
            lm = _LABELED_RE.match(text)
            if lm:
                text = lm.group("q")
            num = str(len(questions) + 1)
            body: list[str] = []
            i += 1
            while i < len(lines) and not _Q_RE.match(lines[i]) and not lines[i].startswith("#"):
                body.append(lines[i])
                i += 1
            answer = " ".join(x.strip() for x in body if x.strip())

            answer = _LINK_RE.sub(lambda m, f=f, num=num: _rebased(m, f, num), answer)
            links = _checked_links(answer, f, num)
            questions.append({"id": f"iv-{f.stem}-{num}", "q": text, "a": answer, "links": links})
        banks.append(
            {
                "id": f.stem,
                "title": title,
                "file": "../interviews/questions/" + f.name,
                "questions": questions,
            }
        )
    banks = [b for b in banks if b["questions"]]
    return {
        "schema": 1,
        "source": "interviews/questions (derived; never hand-copied)",
        "banks": banks,
    }


def build_dir_index(dirname: str, pattern: str) -> dict[str, str]:
    """id → directory name for chapters (01 → 01-risk-models-…) and projects."""
    out: dict[str, str] = {}
    for d in sorted((REPO / dirname).iterdir()):
        m = re.match(pattern, d.name)
        if d.is_dir() and m:
            out[m.group(1)] = d.name
    if dirname == "projects":
        return {k.upper(): v for k, v in out.items()}  # the path names projects P01…P10
    return out


def generated() -> dict[str, dict]:
    """Every generated file: key → object (manifest first, then labs sorted)."""
    out = {
        "manifest": build_manifest(),
        "interviews": build_interviews(),
        "chapters": build_dir_index("chapters", r"^(\d\d)-"),
        "projects": build_dir_index("projects", r"^(p\d\d)-"),
    }
    kinds = _data_kinds()
    for lid, gen in sorted(lab_generators().items()):
        obj = gen()
        if obj.get("id") != lid:
            raise SystemExit(f"academy lab {lid}: module name and id differ")
        obj["dataKind"] = kinds.lab_data_kind(lid)  # the kind, shown to the learner
        out[f"labs.{lid}"] = obj
    return out


def main() -> int:
    changed = False
    objs = generated()
    objs.pop("manifest")
    # labs and indexes first, the manifest LAST: the manifest's lab list is
    # read from the data files on disk, so a NEW lab was invisible to a first
    # build and listed only on the second (session 16, the Day 13 port).
    for key, obj in objs.items():
        if _write(key, obj):
            changed = True
            print(f"{key}: regenerated")
    if _write("manifest", build_manifest()):
        changed = True
        print("manifest: regenerated")
    print("academy data: " + ("regenerated" if changed else "up to date"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
