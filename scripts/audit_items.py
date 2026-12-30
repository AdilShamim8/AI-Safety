"""audit_items.py — the assessment-validity audit of the Academy's item banks.

Measured per bank (each a form: a day's bank, or the diagnostic) and in
total, over the authored data under academy/data/banks/ and
academy/data/diagnostic.js:

  first-key share    the share of single-choice items (mc, code) whose key sits
                     in the authored first position — a learner who always
                     picks the first option scores that share blind. (The
                     Academy now shuffles the options on every attempt, so the
                     authored order no longer reaches the learner; the data is
                     held to the same standard for every other reader.)
  longest-key share  the share whose key is strictly the longest option — a
                     learner who picks the longest scores that share blind. Only
                     authoring fixes this: distractors as long and as specific
                     as the key. Keys merely tied for longest are counted apart.
  shortest-key share the share whose key is strictly the shortest option — the
                     same giveaway the other way round (16 of 1,104 when this was
                     added in session 17); a rewrite that only lengthens the
                     distractors trades one cue for the other.
  true share         of true/false items, the share whose answer is true.
  positional options items whose options refer to other positions ("all of the
                     above"): these are never rotated.

The report planning/ITEM_AUDIT.md is generated (--write). --check fails when
the committed report is stale, when a form's first-key share is above
FIRST_KEY_CEILING, or when a form's longest-key or shortest-key share is worse
than the share the committed report records (a ratchet: each may only improve).
A form is compared only when it has at least MIN_CHOICE_ITEMS single-choice
items.

Usage: python scripts/audit_items.py [--write | --check]   (default: print)
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
DATA = REPO / "academy" / "data"
REPORT = REPO / "planning" / "ITEM_AUDIT.md"

WRAPPER = re.compile(r'^ACADEMY_DEFINE\("[^"]+",\s*(.*)\);\s*$', re.S)
FIRST_KEY_CEILING = 0.45
MIN_CHOICE_ITEMS = 8
POSITIONAL = re.compile(
    r"\b(all|none|both|neither)\b.{0,40}\b(above|these)\b|\b(both|either)\s+[A-D]\b",
    re.IGNORECASE,
)
SINGLE = ("mc", "code")


def load_bank(path: Path) -> dict:
    text = path.read_text(encoding="utf-8")
    m = WRAPPER.match(text)
    if not m:
        raise SystemExit(f"{path.relative_to(REPO)}: not an ACADEMY_DEFINE wrapper")
    return json.loads(m.group(1))


def banks() -> list[tuple[str, Path, list[dict]]]:
    out = []
    for path in sorted((DATA / "banks").glob("day-*.js")):
        out.append((path.stem, path, load_bank(path).get("items", [])))
    diag = DATA / "banks" / "diagnostic.js"  # the diagnostic's items (its metadata is separate)
    if diag.exists():
        out.append(("diagnostic", diag, load_bank(diag).get("items", [])))
    return out


def key_index(item: dict) -> int | None:
    for i, c in enumerate(item.get("choices", [])):
        if c.get("correct"):
            return i
    return None


def longest_kind(item: dict) -> str:
    """ "strict": the key alone is the longest option; "tied": it shares the
    top length; "": it is not the longest."""
    k = key_index(item)
    if k is None:
        return ""
    lengths = [len(str(c.get("text", ""))) for c in item["choices"]]
    others = max(lengths[i] for i in range(len(lengths)) if i != k)
    return "strict" if lengths[k] > others else "tied" if lengths[k] == others else ""


def shortest_kind(item: dict) -> bool:
    """the key alone is the shortest option"""
    k = key_index(item)
    if k is None:
        return False
    lengths = [len(str(c.get("text", ""))) for c in item["choices"]]
    return all(lengths[k] < lengths[i] for i in range(len(lengths)) if i != k)


def survey(items: list[dict]) -> dict:
    single = [i for i in items if i.get("type") in SINGLE and key_index(i) is not None]
    tf = [i for i in items if i.get("type") == "tf"]
    positional = [
        i for i in single if any(POSITIONAL.search(str(c.get("text", ""))) for c in i["choices"])
    ]
    return {
        "items": len(items),
        "choice": len(single),
        "first": sum(1 for i in single if key_index(i) == 0),
        "longest": sum(1 for i in single if longest_kind(i) == "strict"),
        "tied": sum(1 for i in single if longest_kind(i) == "tied"),
        "shortest": sum(1 for i in single if shortest_kind(i)),
        "tf": len(tf),
        "true": sum(1 for i in tf if str(i.get("answer")).lower() == "true"),
        "positional": [i["id"] for i in positional],
    }


def share(n: int, d: int) -> str:
    return f"{n}/{d} ({n / d:.0%})" if d else "—"


def longest_ratio(item: dict) -> float:
    """the key's length over the median distractor length (1.0 = equal)."""
    k = key_index(item)
    others = sorted(len(str(c.get("text", ""))) for i, c in enumerate(item["choices"]) if i != k)
    if not others:
        return 0.0
    median = others[len(others) // 2] or 1
    return len(str(item["choices"][k].get("text", ""))) / median


def render(rows: list[tuple[str, dict]], queue: dict[str, list[str]]) -> str:
    total = {
        k: sum(r[k] for _, r in rows if isinstance(r[k], int))
        for k in ("items", "choice", "first", "longest", "tied", "shortest", "tf", "true")
    }
    positional = sum(len(r["positional"]) for _, r in rows)
    lines = [
        "# Item audit — key positions and give-away lengths (generated)",
        "",
        "Generated by `scripts/audit_items.py --write`; never edited by hand.",
        "`uv run python scripts/audit_items.py --check` fails when this file is",
        "stale, when a form's first-position key share is above "
        f"{FIRST_KEY_CEILING:.0%}, or when a form's longest-option or shortest-option key share",
        "is worse than the share recorded here (each may only improve).",
        "",
        "| Form | Items | Single-choice | Key in the first position"
        " | Key strictly the longest option | Tied for longest | Key strictly the shortest option"
        " | True/false: answer true |",
        "|---|---:|---:|---:|---:|---:|---:|---:|",
    ]
    for name, r in rows:
        lines.append(
            f"| `{name}` | {r['items']} | {r['choice']} | {share(r['first'], r['choice'])} | "
            f"{share(r['longest'], r['choice'])} | {r['tied']} | "
            f"{share(r['shortest'], r['choice'])} | {share(r['true'], r['tf'])} |"
        )
    lines.append(
        f"| **All forms** | {total['items']} | {total['choice']} | "
        f"{share(total['first'], total['choice'])} | {share(total['longest'], total['choice'])} | "
        f"{total['tied']} | {share(total['shortest'], total['choice'])} | "
        f"{share(total['true'], total['tf'])} |"
    )
    lines += [
        "",
        "## What the numbers mean",
        "",
        "- **Key in the first position.** Before the repair, 728 of the 1,104 single-choice",
        "  items (66%) had their key first: a learner could score that share by always",
        "  picking the first option. The options are now shuffled on every attempt and",
        "  graded by stable id (`academy/js/core/grading.js`), and the authored data was",
        "  rotated into a spread (`scripts/rebalance_keys.py`). "
        f"{positional} item(s) whose options refer to other positions "
        '("all of the above") are never rotated and are listed below.',
        "- **Key the longest option.** Before the repair, 978 of the 1,104 (91%) had a",
        "  key strictly the longest option (23 more tied for longest). A test-wise",
        "  learner picks the longest option and",
        "  scores this share blind; no shuffle can hide it. Only authoring fixes it —",
        "  distractors as long and as specific as the key — so this share is reported,",
        "  ratcheted (a form may not get worse), and worked down form by form. The",
        "  queue below lists, per form, the items whose key is at least 1.5× the",
        "  median distractor length.",
        "- **Key the shortest option.** The same giveaway the other way round: a",
        "  key that is strictly the shortest among longer distractors is found by",
        "  picking the shortest option. It measured 16 of the 1,104 (1%) when this",
        "  column was added in session 17 — while lengthening the diagnostic's",
        "  distractors, the first draft made the key the shortest in 14 of its 21",
        "  single-choice items. The share is ratcheted like the longest share.",
        '- **True/false.** A form whose answers are nearly all "true" rewards guessing.',
        "",
        "## Authoring queue — the key at least 1.5× the median distractor length",
        "",
    ]
    for name, ids in queue.items():
        lines.append(
            f"- `{name}`: {len(ids)} item(s)" + (f" — {', '.join(ids[:12])}" if ids else "")
        )
        if len(ids) > 12:
            lines.append(f"  … and {len(ids) - 12} more")
    lines += ["", "## Positional options (never rotated)", ""]
    for name, r in rows:
        if r["positional"]:
            lines.append(f"- `{name}`: {', '.join(r['positional'])}")
    lines.append("")
    return "\n".join(lines)


def build() -> tuple[str, list[tuple[str, dict]]]:
    rows, queue = [], {}
    for name, _path, items in banks():
        r = survey(items)
        rows.append((name, r))
        queue[name] = [
            i["id"]
            for i in items
            if i.get("type") in SINGLE and key_index(i) is not None and longest_ratio(i) >= 1.5
        ]
    return render(rows, queue), rows


def check() -> int:
    text, rows = build()
    if not REPORT.exists() or REPORT.read_text(encoding="utf-8") != text:
        print("planning/ITEM_AUDIT.md is stale — run: uv run python scripts/audit_items.py --write")
        return 1
    bad = []
    for name, r in rows:
        if r["choice"] >= MIN_CHOICE_ITEMS:
            if r["first"] / r["choice"] > FIRST_KEY_CEILING:
                bad.append(f"{name}: first-position key share {r['first']}/{r['choice']}")
    # the ratchet: a form's longest-key share may not be worse than the committed one
    # a form's longest-key and shortest-key shares may not be worse than the committed ones
    committed = parse_shares(REPORT.read_text(encoding="utf-8"))
    for name, r in rows:
        if name not in committed or not r["choice"]:
            continue
        for kind in ("longest", "shortest"):
            if r[kind] / r["choice"] > committed[name][kind] + 1e-9:
                bad.append(
                    f"{name}: {kind}-option key share rose to {r[kind]}/{r['choice']} "
                    f"(committed {committed[name][kind]:.0%}) — write the distractors as long "
                    "and as specific as the key, on both sides of its length"
                )
    for line in bad:
        print("ITEM AUDIT: " + line)
    return 1 if bad else 0


def parse_shares(text: str) -> dict[str, dict[str, float]]:
    """per form: the longest-key and shortest-key shares the committed report records"""
    out: dict[str, dict[str, float]] = {}
    for line in text.splitlines():
        m = re.match(
            r"\| `([\w-]+)` \| \d+ \| \d+ \| \d+/\d+ \(\d+%\) "
            r"\| (\d+)/(\d+) \(\d+%\) \| \d+ \| (\d+)/(\d+) ",
            line,
        )
        if m:
            out[m.group(1)] = {
                "longest": int(m.group(2)) / int(m.group(3)),
                "shortest": int(m.group(4)) / int(m.group(5)),
            }
    return out


def main(argv: list[str] | None = None) -> int:
    args = sys.argv[1:] if argv is None else argv
    if "--check" in args:
        return check()
    text, _rows = build()
    if "--write" in args:
        REPORT.write_text(text, encoding="utf-8")
        print(f"written {REPORT.relative_to(REPO)}")
        return 0
    print(text)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
