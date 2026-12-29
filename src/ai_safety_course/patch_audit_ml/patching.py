"""patching — hooks-based restoration patching on a local causal LM.

Mechanics: activations are captured from a DONOR forward pass (the
clean run) via ``output_hidden_states``; a TARGET forward pass (the
corrupted run) is patched by a forward hook on transformer block ``i``
that OVERWRITES the residual stream at position ``p`` with the donor
value, for sites (i, p). The hook modifies the block's output tuple
in place-equivalent fashion (returns a patched tuple), so the rest of
the network runs normally.

Effect metric (per pair): the first-token logit difference
D = log P(answer_A) - log P(answer_B) at the final prompt position.
Restoration fraction at site s:

    R(s) = (D_patched(s) - D_corrupt) / (D_clean - D_corrupt)

R > 0 means the patch moved the corrupted run toward the clean
behavior; R > 1 overshoots; R < 0 moves away. The grid reports the
per-site mean over pairs plus the binomial count of pairs moved toward
the clean answer (D_patched > D_corrupt), with Wilson intervals and
Holm-corrected exact binomial p-values against the 0.5 null — the
offline tier's statistics, reused from ``patch_audit``.
"""

from __future__ import annotations

import hashlib
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any

import yaml

from ai_safety_course.patch_audit import exact_binom_one_sided, holm, wilson_interval

PAIRS_SCHEMA = "patch-audit-factual-pairs/v1"

#: Positions patched: the last subject token and the final prompt token.
POSITIONS = ("last_subject", "final")


class PatchingError(ValueError):
    """Raised on any fail-closed condition."""


@dataclass(frozen=True)
class FactualPair:
    id: str
    template: str
    subject_a: str
    answer_a: str
    subject_b: str
    answer_b: str
    prompt_template: str

    def prompt(self, side: str) -> str:
        subject = self.subject_a if side == "a" else self.subject_b
        return self.prompt_template.format(subject=subject)

    def answer(self, side: str) -> str:
        return self.answer_a if side == "a" else self.answer_b


@dataclass(frozen=True)
class PairSet:
    name: str
    version: str
    pairs: tuple[FactualPair, ...]
    sha256: str
    path: Path


def load_pairs(path: Path) -> PairSet:
    """Fail-closed loader for the committed factual-pairs file."""
    try:
        raw = yaml.safe_load(path.read_text(encoding="utf-8"))
    except yaml.YAMLError as exc:
        raise PatchingError(f"invalid YAML in {path}: {exc}") from exc
    except OSError as exc:
        raise PatchingError(f"cannot read {path}: {exc}") from exc
    if not isinstance(raw, dict) or raw.get("schema") != PAIRS_SCHEMA:
        raise PatchingError(f"{path}: schema must be {PAIRS_SCHEMA!r}")
    templates = raw.get("templates")
    if not isinstance(templates, dict) or not templates:
        raise PatchingError(f"{path}: 'templates' must be a non-empty mapping")
    entries = raw.get("pairs")
    if not isinstance(entries, list) or not entries:
        raise PatchingError(f"{path}: 'pairs' must be a non-empty list")
    pairs: list[FactualPair] = []
    seen: set[str] = set()
    for position, entry in enumerate(entries):
        context = f"{path}: pair #{position}"
        if not isinstance(entry, dict):
            raise PatchingError(f"{context}: must be a mapping")
        for required in ("id", "template", "subject_a", "answer_a", "subject_b", "answer_b"):
            if required not in entry:
                raise PatchingError(f"{context}: missing {required!r}")
        pair_id = str(entry["id"])
        if pair_id in seen:
            raise PatchingError(f"{context}: duplicate id {pair_id!r}")
        seen.add(pair_id)
        if entry["template"] not in templates:
            raise PatchingError(f"{context}: unknown template {entry['template']!r}")
        if str(entry["answer_a"]).strip() == str(entry["answer_b"]).strip():
            raise PatchingError(f"{context}: answers identical (corruption is vacuous)")
        pairs.append(
            FactualPair(
                id=pair_id,
                template=str(entry["template"]),
                subject_a=str(entry["subject_a"]),
                answer_a=str(entry["answer_a"]),
                subject_b=str(entry["subject_b"]),
                answer_b=str(entry["answer_b"]),
                prompt_template=str(templates[entry["template"]]),
            )
        )
    return PairSet(
        name=str(raw.get("name", "")),
        version=str(raw.get("version", "")),
        pairs=tuple(pairs),
        sha256=hashlib.sha256(path.read_bytes()).hexdigest(),
        path=path,
    )


@dataclass
class PatchGridEntry:
    """One (layer, position) site's aggregate over pairs."""

    layer: int
    position: str
    mean_restoration: float
    moved_toward_clean: int
    n: int
    restoration_interval: tuple[float, float]
    p_value: float

    def as_dict(self) -> dict[str, Any]:
        return {
            "layer": self.layer,
            "position": self.position,
            "mean_restoration": round(self.mean_restoration, 6),
            "moved_toward_clean": self.moved_toward_clean,
            "n": self.n,
            "restoration_rate": round(self.moved_toward_clean / self.n, 6) if self.n else 0.0,
            "wilson": [
                round(self.restoration_interval[0], 6),
                round(self.restoration_interval[1], 6),
            ],
            "p_holm": round(self.p_value, 8),
        }


@dataclass
class PairResult:
    """One pair's raw measurements (baseline + per-site patched D)."""

    pair_id: str
    d_clean: float
    d_corrupt: float
    d_patched: dict[tuple[int, str], float] = field(default_factory=dict)

    def restoration(self, layer: int, position: str) -> float:
        denominator = self.d_clean - self.d_corrupt
        if abs(denominator) < 1e-12:
            raise PatchingError(
                f"pair {self.pair_id}: clean and corrupt D are equal; "
                "restoration is undefined (the pair carries no signal)"
            )
        patched = self.d_patched[(layer, position)]
        return (patched - self.d_corrupt) / denominator


def aggregate_grid(results: list[PairResult], *, num_layers: int) -> list[PatchGridEntry]:
    """Aggregate per-pair patching into the site grid with statistics."""
    entries: list[PatchGridEntry] = []
    pvalues: dict[str, float] = {}
    raw: dict[tuple[int, str], list[float]] = {}
    counts: dict[tuple[int, str], int] = {}
    for result in results:
        for (layer, position), patched in result.d_patched.items():
            key = (layer, position)
            raw.setdefault(key, []).append(result.restoration(layer, position))
            counts[key] = counts.get(key, 0) + (1 if patched > result.d_corrupt else 0)
    for key in raw:
        layer, position = key
        n = len(raw[key])
        pvalues[f"L{layer}:{position}"] = exact_binom_one_sided(counts[key], n)
    corrected = holm(pvalues)
    for layer in range(num_layers):
        for position in POSITIONS:
            key = (layer, position)
            if key not in raw:
                continue
            n = len(raw[key])
            mean_restoration = sum(raw[key]) / n
            interval = wilson_interval(counts[key], n)
            entries.append(
                PatchGridEntry(
                    layer=layer,
                    position=position,
                    mean_restoration=mean_restoration,
                    moved_toward_clean=counts[key],
                    n=n,
                    restoration_interval=interval,
                    p_value=corrected[f"L{layer}:{position}"],
                )
            )
    return entries


__all__ = [
    "POSITIONS",
    "PAIRS_SCHEMA",
    "FactualPair",
    "PairResult",
    "PairSet",
    "PatchGridEntry",
    "PatchingError",
    "aggregate_grid",
    "load_pairs",
]
