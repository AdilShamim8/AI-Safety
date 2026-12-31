#!/usr/bin/env python3
"""Repair coverage inventory (session 17): every tracked path, by class, with
the automated instruments that reference each class and the classes no test
references (manual coverage only). Generated from git's index; never
hand-edited. Writes planning/REPAIR_COVERAGE.md.

"Referenced by" is what it says: an instrument whose source names the class
(separator-insensitively). It shows where a change is noticed, not how much
of a class is exercised. Generators and generated outputs are listed with
their entry points, so a change to one is known to require the other
(MAINTENANCE.md).
"""

from __future__ import annotations

import re
import subprocess
import sys
from collections import defaultdict
from collections.abc import Callable
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
OUT = REPO / "planning" / "REPAIR_COVERAGE.md"
KINDS = ("pytest", "browser", "node", "gates")


def paths() -> list[str]:
    """Tracked paths plus untracked, un-ignored ones: a unit's new files are
    counted before they are committed, so the inventory is the same before and
    after its commit (the unit gate regenerates it in a clean worktree).
    An untracked symlink is not a path of the tree. The unit driver links
    `.venv` and `node_modules` into its worktree, git's directory-only ignore
    patterns do not match a link, and two "root files" of 4,096 bytes each
    shipped inside this inventory — stale on every clean checkout (CI run
    52764626961), fresh only where the links are (S17-U27). A tracked symlink
    stays: it is the tree's."""
    tracked = subprocess.check_output(["git", "ls-files"], cwd=REPO, text=True)
    others = subprocess.check_output(
        ["git", "ls-files", "--others", "--exclude-standard"], cwd=REPO, text=True
    )
    return sorted(
        {line for line in tracked.splitlines() if line}
        | {line for line in others.splitlines() if line and not (REPO / line).is_symlink()}
    )


def classify(path: str) -> tuple[str, str]:
    """(class, the string instruments reference the class by)."""
    seg = path.split("/")
    if seg[0] == "academy":
        if len(seg) > 3 and seg[1] == "js":
            return f"academy: {seg[2]} scripts", "/".join(seg[1:3])
        if len(seg) > 2 and seg[1] == "data":
            # the sub-directory (or file) is what tests and validators name
            label = f"data/{seg[2]}" + ("/" if len(seg) > 3 else "")
            return f"academy: {label}", seg[2].split(".")[0]
        if seg[1] == "tests":
            return "academy: Node tests", "academy/tests"
        return "academy: shell, styles, docs", "academy/"
    if seg[0] == "tests":
        if len(seg) > 2 and seg[1] == "browser":
            return "tests: browser", "tests/browser"
        return "tests: pytest", "tests/"
    if seg[0] == ".github":
        return ".github: CI workflows", ".github/workflows"
    if len(seg) == 1:
        return "root: docs and config", seg[0]
    return f"{seg[0]}/", seg[0] + "/"


def norm(text: str) -> str:
    return re.sub(r"""["'/\s]+""", "", text)


def sources() -> dict[str, list[str]]:
    """Instrument kind → sources, over the files that are instruments."""
    kinds: dict[str, list[str]] = defaultdict(list)

    def add(
        folder: Path, suffix: str, kind: str, keep: Callable[[str], bool] = lambda _: True
    ) -> None:
        if not folder.exists():
            return
        for f in sorted(folder.rglob(f"*{suffix}")):
            rel = f.relative_to(REPO).as_posix()
            if keep(rel):
                kinds[kind].append(f.read_text(encoding="utf-8", errors="replace"))

    def is_test(rel: str) -> bool:
        return not rel.startswith("tests/browser/")

    def is_gate(rel: str) -> bool:
        tags = ("validate", "audit", "build_academy", "build_dashboard", "coverage")
        return any(tag in Path(rel).name for tag in tags)

    add(REPO / "tests", ".py", "pytest", is_test)
    add(REPO / "tests" / "browser", ".py", "browser")
    add(REPO / "academy" / "tests", ".mjs", "node")
    add(REPO / "scripts", ".py", "gates", is_gate)
    return kinds


def generated(path: str) -> bool:
    name = Path(path).name
    return (
        name.startswith("build_")
        or "dashboard_template" in name
        or (path.startswith("academy/data/") and path.endswith(".js"))
        or path == "index.html"
    )


def build() -> str:
    by: dict[str, dict[str, object]] = {}
    inst = sources()
    all_paths = paths()
    for path in all_paths:
        cls, key = classify(path)
        row = by.setdefault(cls, {"key": key, "files": 0, "bytes": 0, "gen": []})
        row["files"] = int(row["files"]) + 1
        # the inventory's own size would change with every rewrite (a fixed point
        # that never settles); it is counted as a file and as zero bytes
        size = (REPO / path).stat().st_size if (REPO / path).exists() else 0
        if path == OUT.relative_to(REPO).as_posix():
            size = 0
        row["bytes"] = int(row["bytes"]) + size
        if generated(path):
            row["gen"] = list(row["gen"]) + [path]  # type: ignore[operator]
    header = [
        "# Repair coverage inventory (session 17, generated)",
        "",
        "Generated by `uv run python scripts/repair_coverage.py` from git's index and its",
        "untracked, un-ignored paths; `tests/test_repair_coverage.py` fails when it is stale.",
        "Every path is in exactly one class. The pytest / browser / Node / gates columns count",
        "the instruments whose source names the class (separator-insensitively): they show",
        "where a change is noticed, not how much of a class is exercised. Classes no instrument",
        "references are named at the end (manual coverage only).",
        "",
        f"Paths: {len(all_paths)}.",
        "",
        "| Class | Files | Bytes | pytest | browser | Node | gates | Generator ↔ output |",
        "|---|---:|---:|---:|---:|---:|---:|---|",
    ]
    manual: list[str] = []
    rows = []
    for cls in sorted(by, key=lambda c: -int(by[c]["files"])):
        row = by[cls]
        nk = norm(str(row["key"]))
        counts = {k: sum(1 for s in inst.get(k, []) if nk in norm(s)) for k in KINDS}
        if not any(counts.values()):
            manual.append(cls)
        gens = sorted(row["gen"])  # type: ignore[arg-type]
        shown = ", ".join(f"`{g}`" for g in gens[:3]) + (" …" if len(gens) > 3 else "")
        cells = [str(row["files"]), f"{int(row['bytes']):,}"] + [
            str(counts[k] or "—") for k in KINDS
        ]
        rows.append(f"| {cls} | " + " | ".join(cells) + f" | {shown or '—'} |")
    tail = [
        "",
        "## Classes no instrument references (manual coverage only)",
        "",
        *([f"- {c}" for c in manual] or ["- none"]),
        "",
        "## Generators and their generated outputs (entry points)",
        "",
        "| Generator | Output | Run when |",
        "|---|---|---|",
        "| `scripts/build_academy_data.py` | `academy/data/manifest.js`, `chapters.js`, "
        "`projects.js`, `interviews.js`, `labs/*.js` | lessons, banks, labs, interviews or "
        "lab modules change |",
        "| `scripts/build_dashboard.py` | `index.html` | registers, catalog, matrix or notes "
        "change (MAINTENANCE command 5) |",
        "| `scripts/repair_coverage.py` | this file | paths change |",
        "",
        "Automated gates over the whole tree: `uv run pytest` (it includes the Node suite, the",
        "browser suite and the JavaScript lint gate), `uv run ruff check .`, "
        "`uv run black --check .`",
        "`uv run python scripts/validate_repo.py .`, `uv run python scripts/audit_missing.py`,",
        "`uv run python scripts/validate_academy.py`.",
        "",
    ]
    return "\n".join(header + rows + tail)


def main() -> int:
    text = build()
    if "--check" in sys.argv:
        current = OUT.read_text(encoding="utf-8") if OUT.exists() else ""
        if current != text:
            print(
                "stale: planning/REPAIR_COVERAGE.md — run: uv run python scripts/repair_coverage.py"
            )
            return 1
        print("coverage inventory up to date")
        return 0
    OUT.write_text(text, encoding="utf-8")
    print(f"coverage inventory written ({len(paths())} paths)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
