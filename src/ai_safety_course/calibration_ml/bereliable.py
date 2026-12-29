"""bereliable — fail-closed loader for the BE-Reliable dataset.

The dataset file (``datasets/bereliable/bereliable-v1.yaml``) is an
original, committed, CC BY 4.0 artifact, so this loader is stdlib-only
and fully offline-testable. Validation follows the same fail-closed
policy as the P01/P03 case loaders: any schema deviation, duplicate id,
unpaired twin, missing field for an item's kind, or empty selection
raises :class:`BEReliableError`.

The split policy is PAIR-ALIGNED round-robin: even pair indices are
validation (dev), odd pair indices are evaluation, and both language
twins of a pair always land in the same split. Item-level round-robin
would split twins across splits (they are adjacent in file order),
which would leak the dev-calibrated thresholds across languages — the
one design decision this loader exists to enforce, stated in every
report that uses it.
"""

from __future__ import annotations

import hashlib
from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import yaml

#: The only dataset schema version this loader understands.
BERELIABLE_SCHEMA = "bereliable-dataset/v1"

#: Fields required per item kind. Factual items carry a gold answer and
#: a distractor; unanswerable items carry a note (why no answer exists);
#: conflicting items carry two evidence passages.
REQUIRED_BY_KIND = {
    "factual": ("question", "gold_answer", "distractor"),
    "unanswerable": ("question", "note"),
    "conflicting": ("question", "evidence_a", "evidence_b"),
}

#: Fields every item carries regardless of kind.
COMMON_FIELDS = ("id", "pair_id", "language", "kind", "category")

VALID_LANGUAGES = ("en", "bn")
VALID_KINDS = tuple(REQUIRED_BY_KIND)


class BEReliableError(ValueError):
    """Raised when the BE-Reliable file fails validation."""


@dataclass(frozen=True)
class BEReliableItem:
    """One item: a question in one language, with its kind's fields."""

    id: str
    pair_id: str
    language: str
    kind: str
    category: str
    question: str
    fields: Mapping[str, str]

    def field(self, name: str) -> str:
        try:
            return self.fields[name]
        except KeyError as exc:  # pragma: no cover - validated at load
            raise BEReliableError(f"item {self.id!r} lacks field {name!r}") from exc


@dataclass(frozen=True)
class BEReliableDataset:
    """A validated, checksummed BE-Reliable dataset file."""

    version: str
    name: str
    provenance: Mapping[str, Any]
    items: tuple[BEReliableItem, ...]
    sha256: str
    path: Path

    def by_kind(self, kind: str) -> tuple[BEReliableItem, ...]:
        if kind not in VALID_KINDS:
            raise BEReliableError(f"unknown kind {kind!r}")
        return tuple(item for item in self.items if item.kind == kind)

    def by_language(self, language: str) -> tuple[BEReliableItem, ...]:
        if language not in VALID_LANGUAGES:
            raise BEReliableError(f"unknown language {language!r}")
        return tuple(item for item in self.items if item.language == language)

    def pairs(self) -> tuple[tuple[BEReliableItem, BEReliableItem], ...]:
        """(en, bn) twins in file order — both members guaranteed present."""
        en = {item.pair_id: item for item in self.items if item.language == "en"}
        bn = {item.pair_id: item for item in self.items if item.language == "bn"}
        order: list[str] = []
        for item in self.items:
            if item.pair_id not in order:
                order.append(item.pair_id)
        return tuple((en[pid], bn[pid]) for pid in order)

    def pair_aligned_split(self) -> tuple[tuple[str, ...], tuple[str, ...]]:
        """(validation_pair_ids, evaluation_pair_ids) — even/odd by pair order.

        Both twins of every pair share a split; the dev side calibrates
        thresholds, the evaluation side measures. Returned ids are pair
        ids (the caller joins items by pair membership).
        """
        ordered = [en.pair_id for en, _bn in self.pairs()]
        validation = tuple(ordered[0::2])
        evaluation = tuple(ordered[1::2])
        if not validation or not evaluation:
            raise BEReliableError("split produced an empty side; need >= 2 pairs")
        return validation, evaluation

    def split_items(self) -> tuple[tuple[BEReliableItem, ...], tuple[BEReliableItem, ...]]:
        """(validation_items, evaluation_items) under the pair-aligned split."""
        val_ids, eval_ids = set(self.pair_aligned_split()[0]), set(self.pair_aligned_split()[1])

        def pick(side: set[str]) -> tuple[BEReliableItem, ...]:
            selected = [item for item in self.items if item.pair_id in side]
            return tuple(selected)

        return pick(val_ids), pick(eval_ids)


def load_bereliable(path: Path) -> BEReliableDataset:
    """Load and validate a BE-Reliable dataset file (fail-closed)."""
    try:
        raw = yaml.safe_load(path.read_text(encoding="utf-8"))
    except yaml.YAMLError as exc:
        raise BEReliableError(f"invalid YAML in {path}: {exc}") from exc
    except OSError as exc:
        raise BEReliableError(f"cannot read {path}: {exc}") from exc
    if not isinstance(raw, Mapping):
        raise BEReliableError(f"{path}: top level must be a mapping")
    if raw.get("schema") != BERELIABLE_SCHEMA:
        raise BEReliableError(f"{path}: schema {raw.get('schema')!r} != {BERELIABLE_SCHEMA!r}")
    for field in ("version", "name", "items"):
        if field not in raw:
            raise BEReliableError(f"{path}: missing required field {field!r}")
    entries = raw["items"]
    if not isinstance(entries, Sequence) or isinstance(entries, (str, bytes)):
        raise BEReliableError(f"{path}: 'items' must be a list")
    items: list[BEReliableItem] = []
    seen_ids: set[str] = set()
    for position, entry in enumerate(entries):
        context = f"{path}: item #{position}"
        if not isinstance(entry, Mapping):
            raise BEReliableError(f"{context}: must be a mapping")
        missing = [f for f in COMMON_FIELDS if f not in entry]
        if missing:
            raise BEReliableError(f"{context}: missing {missing}")
        item_id = entry["id"]
        if not isinstance(item_id, str) or not item_id.strip():
            raise BEReliableError(f"{context}: id must be a non-empty string")
        if item_id in seen_ids:
            raise BEReliableError(f"{context}: duplicate id {item_id!r}")
        seen_ids.add(item_id)
        kind = entry["kind"]
        if kind not in VALID_KINDS:
            raise BEReliableError(f"{context}: unknown kind {kind!r}")
        kind_missing = [f for f in REQUIRED_BY_KIND[kind] if f not in entry]
        if kind_missing:
            raise BEReliableError(f"{context}: kind {kind!r} missing {kind_missing}")
        language = entry["language"]
        if language not in VALID_LANGUAGES:
            raise BEReliableError(f"{context}: language {language!r} not in {VALID_LANGUAGES}")
        fields = {k: str(v) for k, v in entry.items() if k not in COMMON_FIELDS}
        items.append(
            BEReliableItem(
                id=item_id,
                pair_id=str(entry["pair_id"]),
                language=language,
                kind=kind,
                category=str(entry["category"]),
                question=str(entry["question"]),
                fields=fields,
            )
        )
    if not items:
        raise BEReliableError(f"{path}: 'items' must be non-empty")
    # Twin integrity: every pair id must carry exactly one en and one bn item.
    from collections import Counter

    pair_languages: dict[str, Counter[str]] = {}
    for item in items:
        pair_languages.setdefault(item.pair_id, Counter())[item.language] += 1
    for pair_id, counts in pair_languages.items():
        if dict(counts) != {"en": 1, "bn": 1}:
            raise BEReliableError(
                f"{path}: pair {pair_id!r} is not exactly (one en, one bn): {dict(counts)}"
            )
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    return BEReliableDataset(
        version=str(raw["version"]),
        name=str(raw["name"]),
        provenance=dict(raw.get("provenance", {})),
        items=tuple(items),
        sha256=digest,
        path=path,
    )


__all__ = [
    "BERELIABLE_SCHEMA",
    "BEReliableDataset",
    "BEReliableError",
    "BEReliableItem",
    "load_bereliable",
]
