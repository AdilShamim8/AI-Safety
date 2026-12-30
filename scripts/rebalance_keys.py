"""rebalance_keys.py — rotate every rotatable single-choice item's options so
that the key's authored position is spread over the slots, not piled on the
first one (707 of 1,083 items, 65%, had it there before the repair).

A one-time, meaning-preserving transformation of the committed banks
(2026-12-30, repair S17-U10): each mc/code item's options are rotated so the
key lands in slot sha256(item id) mod n — the options are independent
statements, so their order carries no meaning — unless
  * an option refers to other positions ("all of the above", "both A and B"),
    or
  * the item's own text (prompt, feedback, misconception, an option's `why`)
    refers to options by position or letter ("option A", "(b)").
Such items keep their authored order and are listed; they are also the items
the question widget must never shuffle. The files are written back with the
repository's own serializer (indent 1, ensure_ascii False), so nothing else in
a bank changes byte for byte. `--write` applies; without it the script reports
what would change. `uv run python scripts/audit_items.py --check` holds the
result: no form may have more than 45% of its keys in the first position.
"""

from __future__ import annotations

import hashlib
import json
import re
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
DATA = REPO / "academy" / "data"
WRAPPER = re.compile(r'^ACADEMY_DEFINE\("([^"]+)",\s*(.*)\);\s*$', re.S)
SINGLE = ("mc", "code")
POSITIONAL = re.compile(
    r"\b(all|none|both|neither)\b.{0,40}\b(above|these)\b|\b(both|either)\s+[A-D]\b",
    re.IGNORECASE,
)
REFERS = re.compile(
    # letters are matched case-sensitively: "answers a different question" and
    # a chapter citation such as "solutions 7.1(d)" are not references to options
    r"\b(options?|choices?|answers?|Options?|Choices?|Answers?)\s+[A-D1-4]\b|\b[A-D]\s*(and|or)\s*[A-D]\b"
    r"|\b(?<!no )(first|second|third|last|fourth)\s+option\b"
    r"|\bOptions?\s+[a-d]\b|\boptions\s+[a-d]\b",
)


def rotatable(item: dict) -> bool:
    if item.get("type") not in SINGLE:
        return False
    choices = item.get("choices", [])
    if not choices or sum(1 for c in choices if c.get("correct")) != 1:
        return False
    if any(POSITIONAL.search(str(c.get("text", ""))) for c in choices):
        return False
    blob = " ".join(
        [str(item.get(k, "")) for k in ("prompt", "feedback", "misconception")]
        + [str(c.get("why", "")) for c in choices]
    )
    return not REFERS.search(blob)


def rotated(item: dict) -> dict:
    """The same item with its key at the slot sha256(item id) mod n: running
    the transformation again finds the key already there and changes nothing."""
    n = len(item["choices"])
    key_idx = next(i for i, c in enumerate(item["choices"]) if c.get("correct"))
    target = int(hashlib.sha256(item["id"].encode()).hexdigest(), 16) % n
    k = (target - key_idx) % n  # a right rotation by k carries the key to its slot
    out = dict(item)
    out["choices"] = item["choices"][-k:] + item["choices"][:-k] if k else list(item["choices"])
    return out


def process(path: Path) -> tuple[int, list[str], str | None]:
    text = path.read_text(encoding="utf-8")
    m = WRAPPER.match(text)
    if not m:
        raise SystemExit(f"{path.relative_to(REPO)}: not an ACADEMY_DEFINE wrapper")
    key, body = m.group(1), m.group(2)
    data = json.loads(body)
    changed, kept = 0, []
    items = []
    for item in data.get("items", []):
        if rotatable(item):
            new = rotated(item)
            if new["choices"] != item["choices"]:
                changed += 1
            items.append(new)
        else:
            if item.get("type") in SINGLE:
                kept.append(item["id"])
            items.append(item)
    data["items"] = items
    out = f'ACADEMY_DEFINE("{key}", {json.dumps(data, ensure_ascii=False, indent=1)});\n'
    return changed, kept, (out if out != text else None)


def main(argv: list[str] | None = None) -> int:
    args = sys.argv[1:] if argv is None else argv
    write = "--write" in args
    paths = sorted((DATA / "banks").glob("day-*.js")) + [DATA / "banks" / "diagnostic.js"]
    total = 0
    for path in paths:
        changed, kept, new = process(path)
        total += changed
        note = f", kept in authored order: {', '.join(kept)}" if kept else ""
        print(f"{path.name}: {changed} item(s) rotated{note}")
        if write and new:
            path.write_text(new, encoding="utf-8")
    print(("written " if write else "would rotate ") + f"{total} item(s)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
