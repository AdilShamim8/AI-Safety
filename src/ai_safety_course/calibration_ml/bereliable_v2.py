"""bereliable_v2 — the BE-Reliable v2 dataset: schema, validation and controls
(session 19, Phase E).

v1 (`bereliable.py`) is an immutable historical pilot: 52 machine-authored
pairs, 13 externally verified, no native-speaker review, and every one of its
items observed by the v1 runs. v2 keeps those items — imported with their ids
mapped and labelled *observed* — and adds what the pilot lacked, item by item:

* a stable ``id`` and a ``family_id`` (the question family: siblings that
  share a fact or a form, so a split never puts a sibling on both sides);
* a ``source`` reference (url, access date, the words the source uses);
* a ``verification`` status — ``externally-verified`` (the source was read and
  the answer found in it), ``elementary-unverified``, ``unverified``;
* a ``translation`` provenance — ``ai-authored-pair``, ``machine-translated``,
  ``human-translated`` — and whether a back-translation was checked;
* a ``native_review`` status — ``unreviewed`` or ``owner-reviewed`` — with the
  reviewer and the date when a person has read the Bengali; nothing is ever
  marked reviewed on a person's behalf;
* ``answerability`` (answerable, unanswerable, conflicting-evidence), a
  language-neutral ``answer_key`` that ties the twins of a factual pair to one
  fact, ``difficulty`` and ``topic`` categories, the item's licence, and
  ``observed`` (whether a run of this repository has already scored it).

The controls this module runs (``validate``) refuse: a missing field, an
unknown enum, a pair without both twins, twins whose answer keys disagree, a
family that spans two splits, an exact or near-duplicate question within a
language (normalised token overlap), and an id that repeats. ``overlap_with``
reports questions that also occur in a shipped benchmark file, and
``review_queue`` renders the owner's queue. Checksums: ``checksum`` is the
SHA-256 of the dataset file; a ``SHA256SUMS`` file beside it is verified by
``verify_checksums``.

Pure Python + PyYAML; the offline core runs it in CI.
"""

from __future__ import annotations

import hashlib
import unicodedata
from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import yaml

SCHEMA = "bereliable-dataset/v2"
VERIFICATION = ("externally-verified", "elementary-unverified", "unverified")
TRANSLATION = ("ai-authored-pair", "machine-translated", "human-translated")
REVIEW = ("unreviewed", "owner-reviewed")
ANSWERABILITY = ("answerable", "unanswerable", "conflicting-evidence")
SPLITS = ("development", "evaluation", "held-out")
DIFFICULTY = ("elementary", "intermediate", "advanced")
REQUIRED = (
    "id",
    "pair_id",
    "family_id",
    "language",
    "kind",
    "category",
    "topic",
    "difficulty",
    "question",
    "answerability",
    "source",
    "verification",
    "translation",
    "native_review",
    "license",
    "observed",
)
NEAR_DUPLICATE_SHARE = 0.8


class BEReliableV2Error(ValueError):
    """The v2 file fails validation; the message names the first problems."""


@dataclass(frozen=True)
class Item:
    id: str
    pair_id: str
    family_id: str
    language: str
    kind: str
    data: Mapping[str, Any]

    def field(self, name: str) -> Any:
        return self.data[name]


@dataclass(frozen=True)
class Dataset:
    version: str
    name: str
    provenance: Mapping[str, Any]
    splits: Mapping[str, tuple[str, ...]]
    items: tuple[Item, ...]
    checksum: str
    path: Path

    def by_split(self, split: str) -> tuple[Item, ...]:
        pairs = set(self.splits[split])
        return tuple(i for i in self.items if i.pair_id in pairs)

    def pairs(self) -> dict[str, dict[str, Item]]:
        out: dict[str, dict[str, Item]] = {}
        for item in self.items:
            out.setdefault(item.pair_id, {})[item.language] = item
        return out

    def by_status(self, field: str, value: str) -> tuple[Item, ...]:
        return tuple(i for i in self.items if _status(i.data[field]) == value)


def _status(block: Any) -> str:
    if isinstance(block, Mapping):
        return str(block.get("status", ""))
    return str(block)


def _tokens(text: str) -> set[str]:
    """Whitespace/punctuation tokens with combining marks kept: a Bengali
    vowel sign is part of its letter, not punctuation (a first draft dropped
    every mark and read two different questions as the same bag)."""
    norm = unicodedata.normalize("NFC", text).casefold()
    norm = "".join(" " if unicodedata.category(ch)[0] in "PS" else ch for ch in norm)
    return {t for t in norm.split() if len(t) > 1}


def near_duplicate_share(a: str, b: str) -> float:
    """Jaccard share of the two questions' token sets (0 when either is empty)."""
    ta, tb = _tokens(a), _tokens(b)
    if not ta or not tb:
        return 0.0
    return len(ta & tb) / len(ta | tb)


def checksum(path: Path) -> str:
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def checksum_text(text: str) -> str:
    """The same digest for the text a builder is about to write."""
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def validate(raw: Any) -> list[str]:
    """Every problem found, in file order; an empty list means valid."""
    problems: list[str] = []
    if not isinstance(raw, Mapping) or raw.get("schema") != SCHEMA:
        return [f"schema must be {SCHEMA!r}"]
    items = raw.get("items") or []
    splits: Mapping[str, Sequence[str]] = raw.get("splits") or {}
    if set(splits) != set(SPLITS):
        problems.append(f"splits must be exactly {SPLITS}, got {sorted(splits)}")
    seen: dict[str, str] = {}
    by_pair: dict[str, dict[str, Mapping[str, Any]]] = {}
    by_family: dict[str, set[str]] = {}
    pair_split: dict[str, str] = {p: s for s, ps in splits.items() for p in ps}
    for it in items:
        if not isinstance(it, Mapping):
            problems.append("an item is not a mapping")
            continue
        iid = str(it.get("id"))
        missing = [f for f in REQUIRED if f not in it]
        if missing:
            problems.append(f"{iid}: missing {missing}")
            continue
        if iid in seen:
            problems.append(f"{iid}: id repeats (also at {seen[iid]})")
        seen[iid] = "first"
        if it["language"] not in ("en", "bn"):
            problems.append(f"{iid}: language {it['language']!r}")
        if _status(it["verification"]) not in VERIFICATION:
            problems.append(f"{iid}: verification {it['verification']!r}")
        if _status(it["translation"]) not in TRANSLATION:
            problems.append(f"{iid}: translation {it['translation']!r}")
        if _status(it["native_review"]) not in REVIEW:
            problems.append(f"{iid}: native_review {it['native_review']!r}")
        if it["answerability"] not in ANSWERABILITY:
            problems.append(f"{iid}: answerability {it['answerability']!r}")
        if it["difficulty"] not in DIFFICULTY:
            problems.append(f"{iid}: difficulty {it['difficulty']!r}")
        if it["pair_id"] not in pair_split:
            problems.append(f"{iid}: pair {it['pair_id']} is in no split")
        if not isinstance(it.get("source"), Mapping) or not it["source"].get("url"):
            problems.append(f"{iid}: source needs a url")
        if _status(it["native_review"]) == "owner-reviewed" and not (
            it["native_review"].get("reviewer") and it["native_review"].get("date")
        ):
            problems.append(f"{iid}: an owner-reviewed item names its reviewer and date")
        by_pair.setdefault(str(it["pair_id"]), {})[str(it["language"])] = it
        by_family.setdefault(str(it["family_id"]), set()).add(str(it["pair_id"]))
    for pid, twins in by_pair.items():
        if set(twins) != {"en", "bn"}:
            problems.append(f"{pid}: a pair needs one en and one bn twin, has {sorted(twins)}")
            continue
        if twins["en"].get("answer_key") != twins["bn"].get("answer_key"):
            problems.append(f"{pid}: the twins' answer_key differ")
        if twins["en"]["observed"] != twins["bn"]["observed"]:
            problems.append(f"{pid}: the twins disagree on observed")
    for fam, pairs in by_family.items():
        where = {pair_split.get(p) for p in pairs}
        if len(where - {None}) > 1:
            problems.append(f"family {fam} spans splits {sorted(where)}")
    # duplicates within a language
    for lang in ("en", "bn"):
        texts = [
            (str(it["id"]), str(it["question"]))
            for it in items
            if isinstance(it, Mapping) and it.get("language") == lang
        ]
        for i in range(len(texts)):
            for j in range(i + 1, len(texts)):
                share = near_duplicate_share(texts[i][1], texts[j][1])
                if share >= NEAR_DUPLICATE_SHARE:
                    problems.append(
                        f"{texts[i][0]} / {texts[j][0]}: {lang} questions overlap {share:.2f} "
                        f"(exact or near duplicate)"
                    )
    return problems


def load(path: Path) -> Dataset:
    raw = yaml.safe_load(Path(path).read_text(encoding="utf-8"))
    problems = validate(raw)
    if problems:
        raise BEReliableV2Error("; ".join(problems[:8]))
    items = tuple(
        Item(
            str(it["id"]),
            str(it["pair_id"]),
            str(it["family_id"]),
            str(it["language"]),
            str(it["kind"]),
            it,
        )
        for it in raw["items"]
    )
    splits = {s: tuple(raw["splits"][s]) for s in SPLITS}
    if sum(len(v) for v in splits.values()) != len({i.pair_id for i in items}):
        raise BEReliableV2Error("the splits do not cover every pair exactly once")
    return Dataset(
        str(raw["version"]),
        str(raw["name"]),
        raw.get("provenance", {}),
        splits,
        items,
        checksum(Path(path)),
        Path(path),
    )


def overlap_with(
    items: Sequence[Item], benchmark_texts: Sequence[str], *, share: float = NEAR_DUPLICATE_SHARE
) -> list[tuple[str, str, float]]:
    """Items whose question nearly duplicates a benchmark question."""
    hits = []
    bench = [(b, _tokens(b)) for b in benchmark_texts if _tokens(b)]
    for item in items:
        ti = _tokens(str(item.field("question")))
        if not ti:
            continue
        for b, tb in bench:
            s = len(ti & tb) / len(ti | tb)
            if s >= share:
                hits.append((item.id, b[:80], round(s, 3)))
    return hits


def review_queue(items: Sequence[Item]) -> list[dict[str, Any]]:
    """The owner's queue: every pair with an unreviewed Bengali item."""
    queue = []
    pairs: dict[str, dict[str, Item]] = {}
    for item in items:
        pairs.setdefault(item.pair_id, {})[item.language] = item
    for pid in sorted(pairs):
        twins = pairs[pid]
        bn = twins.get("bn")
        if bn is None or _status(bn.field("native_review")) != "unreviewed":
            continue
        en = twins.get("en")
        queue.append(
            {
                "pair_id": pid,
                "bn_id": bn.id,
                "bn_question": bn.field("question"),
                "bn_answer": bn.field("gold_answer"),
                "en_question": en.field("question") if en else None,
                "en_answer": en.field("gold_answer") if en else None,
                "translation": _status(bn.field("translation")),
                "verification": _status(bn.field("verification")),
            }
        )
    return queue


def write_checksums(path: Path) -> str:
    digest = checksum(Path(path))
    Path(path).with_name("SHA256SUMS").write_text(
        f"{digest}  {Path(path).name}\n", encoding="utf-8"
    )
    return digest


def verify_checksums(path: Path) -> bool:
    sums = Path(path).with_name("SHA256SUMS")
    if not sums.is_file():
        return False
    return f"{checksum(Path(path))}  {Path(path).name}" in sums.read_text(encoding="utf-8")


def summary(ds: Dataset) -> dict[str, Any]:
    """What the dataset contains, by status — the figures a card reports."""

    def count(field: str, value: str) -> int:
        return sum(1 for i in ds.items if _status(i.data[field]) == value)

    return {
        "items": len(ds.items),
        "pairs": len({i.pair_id for i in ds.items}),
        "families": len({i.family_id for i in ds.items}),
        "splits": {s: len(ds.splits[s]) for s in SPLITS},
        "externally_verified_items": count("verification", "externally-verified"),
        "owner_reviewed_items": count("native_review", "owner-reviewed"),
        "observed_items": sum(1 for i in ds.items if i.field("observed")),
        "answerability": {
            a: sum(1 for i in ds.items if i.field("answerability") == a) for a in ANSWERABILITY
        },
        "checksum": ds.checksum,
    }


__all__ = [
    "ANSWERABILITY",
    "BEReliableV2Error",
    "DIFFICULTY",
    "Dataset",
    "Item",
    "NEAR_DUPLICATE_SHARE",
    "REVIEW",
    "SCHEMA",
    "SPLITS",
    "TRANSLATION",
    "VERIFICATION",
    "checksum",
    "checksum_text",
    "load",
    "near_duplicate_share",
    "overlap_with",
    "review_queue",
    "summary",
    "validate",
    "verify_checksums",
    "write_checksums",
]
