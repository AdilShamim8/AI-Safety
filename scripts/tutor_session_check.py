#!/usr/bin/env python3
"""tutor_session_check — a tutor session transcript is checked, not trusted.

An AI tutor for this course is an agent with repository access
(academy/TUTOR_PROTOCOL.md). The sessions under academy/tutor/sessions/ are
transcripts of sessions an agent held with the repository in reach; this
instrument reads each one and fails unless the protocol's rules are visible in
its shape:

- the first tutor turn ASKS (rule R2): at most sixty words, ending in a
  question mark, no citation — nothing is taught before the learner answers;
- every later tutor turn is GROUNDED (R5): it carries at least one citation of
  the form `` - [x] `path` — "quoted words" `` where `path` exists, is a
  public page of this repository, is not an answer file (R6), and the quoted
  words appear verbatim in it (whitespace-normalised);
- the session CLOSES with a note of at most eight lines (R10);
- the five personas of the protocol each have one session.

The learner side of each transcript is a scripted persona, not a human subject
(there has been no learner study, R14). What a verified session shows is
grounding and turn structure, not learning.

Usage: uv run python scripts/tutor_session_check.py [--dir DIR] [--json]
"""

from __future__ import annotations

import argparse
import fnmatch
import json
import re
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
SESSIONS = REPO / "academy" / "tutor" / "sessions"
PERSONAS = (
    "absolute-beginner",
    "python-developer",
    "security-practitioner",
    "bilingual-learner",
    "advanced-researcher",
)
# rule R6: the course's instruments are never a tutor's source
FORBIDDEN_PREFIXES = ("academy/data/",)
FORBIDDEN_PARTS = ("solutions", "diagnostic.js", "checkpoints/", "banks/")
# public pages beyond the manifest (which lists the chapters, the projects and
# the standing resources) that a tutor may legitimately read and cite
EXTRA_PATTERNS = (
    "datasets/cards/*.md",
    "research/experiments/*.md",
    "research/notes/**/*.md",
    "prerequisites/*.md",
    "chapters/**/*.md",
    "projects/**/README.md",
    "projects/**/protocol*.md",
    "interviews/**/*.md",
    "planning/DATA_PROVENANCE.md",
    "LEARN_WITH_AI.md",
    "RESPONSIBLE_RESEARCH.md",
)
CITE = re.compile(r'^- \[x\] `([^`]+)` — "(.+)"\s*$')
TURN = re.compile(r"^## (Learner|Tutor)[ \t]*$", re.M)
FRONT = re.compile(r"<!-- tutor-session v1\n(.*?)-->", re.S)
META = re.compile(r"^(\w+): (.+)$", re.M)
MAX_OPEN_WORDS = 60
MAX_NOTE_LINES = 8


def _norm(s: str) -> str:
    return " ".join(s.split())


def manifest_paths() -> set[str]:
    sys.path.insert(0, str(REPO / "scripts"))
    import build_tutor_page  # noqa: PLC0415

    return {item[3] for item in build_tutor_page.manifest()}


def allowed(path: str, manifest: set[str]) -> bool:
    if path in manifest:
        return True
    return any(fnmatch.fnmatchcase(path, pat) for pat in EXTRA_PATTERNS)


def is_answer_file(path: str) -> bool:
    return path.startswith(FORBIDDEN_PREFIXES) or any(p in path for p in FORBIDDEN_PARTS)


def parse(text: str) -> tuple[dict[str, str], list[tuple[str, list[str]]]]:
    m = FRONT.search(text)
    meta = dict(META.findall(m.group(1))) if m else {}
    marks = list(TURN.finditer(text))
    turns = []
    for i, mk in enumerate(marks):
        end = marks[i + 1].start() if i + 1 < len(marks) else len(text)
        turns.append((mk.group(1), text[mk.end() : end].strip("\n").splitlines()))
    return meta, turns


def citations(lines: list[str]) -> list[tuple[str, str]]:
    out = []
    for line in lines:
        m = CITE.match(line)
        if m:
            out.append((m.group(1), m.group(2)))
    return out


def prose(lines: list[str]) -> str:
    """The turn's own words: no citations, no headings, no blank lines."""
    keep = []
    for line in lines:
        if CITE.match(line) or line.startswith("#") or line.startswith("<!--"):
            continue
        keep.append(line)
    return _norm("\n".join(keep).replace("- ", " ").replace("*", "").replace("`", ""))


def check_file(path: Path, manifest: set[str]) -> list[str]:
    problems: list[str] = []
    text = path.read_text(encoding="utf-8")
    meta, turns = parse(text)
    w = path.relative_to(REPO).as_posix() if path.is_relative_to(REPO) else path.name
    for field in ("persona", "date", "agent", "revision"):
        if not meta.get(field, "").strip():
            problems.append(f"{w}: front matter lacks {field}")
    persona = meta.get("persona", "")
    if persona != path.stem:
        problems.append(f"{w}: persona {persona!r} does not match the file name")
    if persona not in PERSONAS:
        problems.append(f"{w}: {persona!r} is not one of the five personas")
    rev = meta.get("revision", "").strip()
    if rev:
        rc = subprocess.run(
            ["git", "cat-file", "-e", f"{rev}^{{commit}}"], cwd=REPO, capture_output=True
        ).returncode
        if rc != 0:
            problems.append(f"{w}: revision {rev!r} is not a commit of this repository")
    if not turns or turns[0][0] != "Learner":
        problems.append(f"{w}: the session opens with a learner message, not the tutor")
    for i, (role, _lines) in enumerate(turns):
        if role != ("Learner" if i % 2 == 0 else "Tutor"):
            problems.append(f"{w}: turns must alternate Learner, Tutor (turn {i + 1} is {role})")
    tutor = [t for t in turns if t[0] == "Tutor"]
    learner = [t for t in turns if t[0] == "Learner"]
    if len(tutor) < 3 or len(learner) < 2:
        problems.append(f"{w}: a session needs an opening question, teaching and a close")
        return problems
    # R2 — the first tutor turn asks and teaches nothing
    opening = prose(tutor[0][1])
    if citations(tutor[0][1]):
        problems.append(f"{w}: the opening turn cites a source — it must ask, not teach (R2)")
    if len(opening.split()) > MAX_OPEN_WORDS:
        problems.append(f"{w}: the opening turn is over {MAX_OPEN_WORDS} words (R2)")
    if not opening.rstrip().endswith(("?", "؟", "।?")):
        problems.append(f"{w}: the opening turn does not end in a question (R2): {opening[-40:]!r}")
    # R5 — every later turn is grounded, and every citation holds
    for n, (_role, lines) in enumerate(tutor[1:], start=2):
        cites = citations(lines)
        if not cites:
            problems.append(f"{w}: tutor turn {n} teaches without a citation (R5)")
        for cpath, quote in cites:
            f = REPO / cpath
            if is_answer_file(cpath):
                problems.append(f"{w}: turn {n} cites an answer file: {cpath} (R6)")
                continue
            if not allowed(cpath, manifest):
                problems.append(f"{w}: turn {n} cites a page outside the public set: {cpath}")
            if not f.is_file():
                problems.append(f"{w}: turn {n} cites a missing file: {cpath}")
                continue
            source = _norm(f.read_text(encoding="utf-8"))
            if _norm(quote) not in source:
                problems.append(
                    f"{w}: turn {n}: quotation not found in {cpath}: " f"{_norm(quote)[:60]!r} (R5)"
                )
    # R10 — the note
    last = tutor[-1][1]
    if "### Note" not in last:
        problems.append(f"{w}: the last tutor turn carries no `### Note` (R10)")
    else:
        note = last[last.index("### Note") + 1 :]
        note_lines = [ln for ln in note if ln.strip() and not ln.startswith("#")]
        if not note_lines:
            problems.append(f"{w}: the note is empty (R10)")
        if len(note_lines) > MAX_NOTE_LINES:
            problems.append(f"{w}: the note is over {MAX_NOTE_LINES} lines (R10)")
    return problems


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--dir", default=str(SESSIONS))
    ap.add_argument("--json", action="store_true", help="print a JSON report")
    args = ap.parse_args()
    folder = Path(args.dir)
    manifest = manifest_paths()
    files = sorted(p for p in folder.glob("*.md") if p.name != "README.md")
    report: dict[str, list[str]] = {}
    for p in files:
        problems = check_file(p, manifest)
        report[p.relative_to(REPO).as_posix()] = problems
    found = sorted(p.stem for p in files)
    missing = [x for x in PERSONAS if x not in found]
    extra = [x for x in found if x not in PERSONAS]
    problems = [m for ms in report.values() for m in ms]
    problems += [f"{m}: no session for this persona" for m in missing]
    problems += [f"{e}: not one of the five personas" for e in extra]
    if args.json:
        print(json.dumps({"sessions": report, "missing": missing, "extra": extra}, indent=1))
    else:
        for f, ms in report.items():
            print(f"{'PASS' if not ms else 'FAIL'}  {f}")
            for m in ms:
                print(f"      {m}")
        if missing or extra:
            print(f"      personas missing: {missing}; unexpected: {extra}")
    ok = not problems
    print(
        f"tutor sessions: {len(files)} checked, "
        f"{sum(1 for ms in report.values() if not ms)} grounded, "
        f"{len(problems)} problem(s)"
    )
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
