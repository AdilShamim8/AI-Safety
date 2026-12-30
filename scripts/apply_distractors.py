#!/usr/bin/env python3
"""apply_distractors — the authored batch that lengthens a key's distractors.

The item audit (planning/ITEM_AUDIT.md) reports that most single-choice items
have a key that is strictly the longest option: a learner who picks the longest
option scores that share blind, and no shuffle can hide it. Only authoring
fixes it — distractors as long and as specific as the key, each wrong in a
way the item's misconception names. A batch is declared in one file per bank
under planning/distractors/<day>.json:

    {"d01-ssa-rec4": ["distractor 1", "distractor 2", "distractor 3"],
     "d01-fh-rec4": {"key": "a lengthened key, when the short one would become
                       the shortest option", "distractors": ["...", "...", "..."]}}

and this instrument writes it into the bank, refusing to when the batch would
make an item worse:

- the item exists, is single-choice and has exactly as many distractors as the
  list, in the order they appear (the key's place is kept);
- no new distractor equals the key or another distractor;
- every new distractor is at least 0.8 x the key's length and at least one is
  as long as the key, so the key stops being strictly the longest option.

Usage:
    uv run python scripts/apply_distractors.py --day day-01 [--write]   (default: check)
    uv run python scripts/apply_distractors.py --check-all
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
BATCHES = REPO / "planning" / "distractors"
MIN_SHARE = 0.8


def _load(day: str) -> tuple[str, dict, str]:
    path = REPO / "academy" / "data" / "banks" / f"{day}.js"
    raw = path.read_text(encoding="utf-8")
    inner = raw[raw.index("(") + 1 : raw.rindex(")")]
    key, body = inner.split(",", 1)
    return key.strip(), json.loads(body.strip()), raw


def _render(key: str, obj: dict) -> str:
    return f"ACADEMY_DEFINE({key}, {json.dumps(obj, indent=1, ensure_ascii=False)});\n"


def _check_batch(items: dict[str, dict], iid: str, entry: list[str] | dict) -> list[str]:
    """The entry is a list (the distractors, the key kept) or a dict with a new
    key and the distractors. After the change the key must be neither strictly
    the longest nor strictly the shortest option: at least one distractor as
    long as the key, one no longer."""
    problems: list[str] = []
    if isinstance(entry, dict):
        new_key, new = entry.get("key"), entry.get("distractors")
    else:
        new_key, new = None, entry
    it = items.get(iid)
    if it is None:
        return [f"{iid}: no such item"]
    if it.get("type") != "mc":
        return [f"{iid}: not single-choice (type {it.get('type')!r})"]
    keys = [c["text"] for c in it["choices"] if c.get("correct")]
    if len(keys) != 1 or not isinstance(new, list):
        return [f"{iid}: not exactly one key, or the batch entry is malformed"]
    key = new_key if isinstance(new_key, str) and new_key.strip() else keys[0]
    if not all(isinstance(d, str) and d.strip() for d in new):
        problems.append(f"{iid}: a distractor is not a non-empty string")
        return problems
    distractors = [c["text"] for c in it["choices"] if not c.get("correct")]
    if len(new) != len(distractors):
        problems.append(f"{iid}: {len(new)} distractors given, the item has {len(distractors)}")
        return problems
    lowered = {d.strip().lower() for d in new}
    if len(lowered) != len(new):
        problems.append(f"{iid}: a distractor is repeated")
    if key.strip().lower() in lowered:
        problems.append(f"{iid}: a distractor equals the key")
    kl = len(key)
    for d in new:
        if len(d) < MIN_SHARE * kl:
            problems.append(f"{iid}: {d[:40]!r} is under {MIN_SHARE:.0%} of the key's length")
    if all(kl > len(d) for d in new):
        problems.append(f"{iid}: the key would stay the longest option (key {kl})")
    if all(kl < len(d) for d in new):
        problems.append(f"{iid}: the key would become the shortest option (key {kl})")
    return problems


def apply(day: str, write: bool) -> int:
    batch_path = BATCHES / f"{day}.json"
    if not batch_path.is_file():
        print(f"{batch_path.relative_to(REPO)}: no batch for {day}")
        return 1
    batch = json.loads(batch_path.read_text(encoding="utf-8"))
    key, bank, raw = _load(day)
    items = {i["id"]: i for i in bank["items"]}
    problems = [p for iid, new in batch.items() for p in _check_batch(items, iid, new)]
    if problems:
        for p in problems:
            print(f"FAIL  {day}: {p}")
        return 1
    # every item in the batch is applied in full or none is
    done, already = 0, 0
    for iid, entry in batch.items():
        it = items[iid]
        new_key = entry.get("key") if isinstance(entry, dict) else None
        new = entry["distractors"] if isinstance(entry, dict) else entry
        k = 0
        same = True
        for c in it["choices"]:
            if c.get("correct"):
                if new_key:
                    same = same and c["text"] == new_key
                    c["text"] = new_key
                continue
            same = same and c["text"] == new[k]
            c["text"] = new[k]
            k += 1
        done += 0 if same else 1
        already += 1 if same else 0
    text = _render(key, bank)
    if text == raw:
        print(f"{day}: batch of {len(batch)} already applied")
        return 0
    if not write:
        print(f"{day}: batch of {len(batch)} not yet applied — run with --write")
        return 1
    (REPO / "academy" / "data" / "banks" / f"{day}.js").write_text(text, encoding="utf-8")
    print(f"{day}: wrote {done} item(s) ({already} already applied) from {batch_path.name}")
    return 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--day", help="the bank to apply (planning/distractors/<day>.json)")
    ap.add_argument("--write", action="store_true", help="write the bank (default: check only)")
    ap.add_argument("--check-all", action="store_true", help="every batch is applied")
    args = ap.parse_args()
    if args.check_all:
        days = sorted(p.stem for p in BATCHES.glob("*.json"))
        codes = [apply(d, False) for d in days]
        applied = sum(1 for c in codes if c == 0)
        print(
            f"{'OK' if applied == len(days) else 'FAIL'}: {applied} of {len(days)} batches applied"
        )
        return 1 if any(codes) else 0
    if not args.day:
        ap.error("--day or --check-all")
    return apply(args.day, args.write)


if __name__ == "__main__":
    sys.exit(main())
