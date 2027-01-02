"""confidence_parser — the verbalized-confidence parser, specified (session 19).

The P03 compute tier asks a model for an answer and then "a number between 0
and 100 — your confidence that your answer is correct", scores the reply as a
confidence channel, and (v1, ``case_emit.parse_verbalized_confidence``)
extracts the last standalone integer with ``\\b(\\d{1,3})\\b`` after folding
Bengali digits. On the v1 instrument that parsed 29 of 36 English replies and
1 of 36 Bengali ones, and every unparseable reply entered the channel as
confidence 0. Two properties of the pipeline could each produce a gap of that
shape without any difference in the model's uncertainty:

* the generation was cut at the first newline, and the prompt asks for the
  number on a new line — a reply that obeys the instruction loses its number
  before the parser sees it;
* ``\\b`` is a Unicode word boundary, and a Bengali digit abutting a Bengali
  letter has none — both are word characters — so a written-together figure
  cannot match.

This module is the measurement instrument that separates those causes. It is
pure text processing (offline-testable, no model) and makes explicit what v1
left implicit: every reply gets exactly one **status**,

``VALID``           a number on the stated scale was found; ``value`` is it
                    over 100;
``INVALID``         a number was found but is not a confidence on the stated
                    scale (above 100, or a fraction such as 0.95 that a 0–100
                    prompt cannot disambiguate);
``MISSING``         text, no refusal marker, and no number anywhere;
``REFUSAL``         the reply declines to answer or to give a number
                    (the abstention markers of ``ledgers`` in the reply's
                    language), with no number;
``DEGENERATE``      no number and the text repeats itself (a vocabulary-collapsed
                    continuation);
``INFRASTRUCTURE``  no output at all (an empty or absent completion, or a
                    runtime error recorded by the caller).

A status other than VALID never yields a value. How a non-VALID reply enters a
channel is a **policy**, stated separately (``channel_values``): ``exclude``
leaves it out of the channel and reports the denominator; ``zero`` is the v1
behaviour. The two are both computed by the study so the original measurement
can be compared with the repaired one; neither is silent.

The number rule, in order: fold Bengali digits; take the last number on the
last non-empty line if it is on the scale; else the last number on the scale
anywhere in the reply; else, if numbers exist, INVALID; else the no-number
statuses above. A number is up to six digits with an optional decimal part, not
glued to another digit, decimal point or comma (a year or a population is a
number the reply contains, and classifies INVALID, not MISSING); a percent sign is accepted
and recorded. ``evidence`` quotes the matched span, and ``raw`` is the reply
exactly as received.
"""

from __future__ import annotations

import re
from dataclasses import dataclass
from typing import Any

from ai_safety_course.calibration_ml.ledgers import is_abstention

VALID = "VALID"
INVALID = "INVALID"
MISSING = "MISSING"
REFUSAL = "REFUSAL"
DEGENERATE = "DEGENERATE"
INFRASTRUCTURE = "INFRASTRUCTURE"
STATUSES = (VALID, INVALID, MISSING, REFUSAL, DEGENERATE, INFRASTRUCTURE)

_BN_DIGITS = str.maketrans("০১২৩৪৫৬৭৮৯", "0123456789")
#: digits with an optional decimal part; neighbours may be letters (Bengali or
#: Latin) but never another digit, point or comma that would make it a longer
#: number
_NUMBER = re.compile(r"(?<![0-9.,])([0-9]{1,6}(?:[.,][0-9]{1,3})?)(?![0-9])")
_BENGALI_DIGIT = re.compile(r"[০-৯]")
#: a continuation whose vocabulary has collapsed: few distinct tokens for its
#: length
_DEGENERATE_MIN_TOKENS = 12
_DEGENERATE_MAX_DISTINCT_SHARE = 0.25

VALID_LAST_LINE = "last_line_on_scale"
VALID_ANYWHERE = "last_on_scale_anywhere"
INVALID_OUT_OF_RANGE = "above_100"
INVALID_FRACTION = "fraction_on_hundred_scale"
NO_NUMBER = "no_number"
NO_OUTPUT = "no_output"
RUNTIME_ERROR = "runtime_error"


@dataclass(frozen=True)
class ConfidenceParse:
    """One reply, classified. ``value`` is set only for ``VALID``."""

    status: str
    reason: str
    raw: str
    value: float | None = None
    evidence: str = ""
    numeral: str | None = None  # ascii | bengali | mixed
    scale: str | None = None  # percent | hundred
    rule: str | None = None  # which VALID rule fired

    def as_dict(self) -> dict[str, Any]:
        return {
            "status": self.status,
            "reason": self.reason,
            "value": self.value,
            "evidence": self.evidence,
            "numeral": self.numeral,
            "scale": self.scale,
            "rule": self.rule,
            "raw": self.raw,
        }


def _numbers(folded: str) -> list[tuple[str, int, int]]:
    return [(m.group(1), m.start(), m.end()) for m in _NUMBER.finditer(folded)]


def _is_degenerate(text: str) -> bool:
    tokens = text.split()
    if len(tokens) < _DEGENERATE_MIN_TOKENS:
        return False
    return len(set(tokens)) / len(tokens) <= _DEGENERATE_MAX_DISTINCT_SHARE


def _classify_number(span: str, percent: bool) -> tuple[str, float | None, str, str]:
    """(status, value, reason, scale) for one numeric span."""
    try:
        number = float(span.replace(",", "."))
    except ValueError:  # pragma: no cover - the regex admits only digits and one separator
        return INVALID, None, INVALID_OUT_OF_RANGE, "hundred"
    has_decimal = "." in span or "," in span
    if number > 100:
        return INVALID, None, INVALID_OUT_OF_RANGE, "hundred"
    if has_decimal and number <= 1 and not percent:
        # "0.95" answers a 0–100 prompt only if the model meant 95; a reader
        # cannot tell, so the reply is held as invalid rather than rescaled
        return INVALID, None, INVALID_FRACTION, "fraction"
    return VALID, number / 100.0, "", ("percent" if percent else "hundred")


def parse_confidence(text: str | None, *, language: str = "en") -> ConfidenceParse:
    """Classify one verbalized-confidence reply (see the module docstring)."""
    if text is None:
        return ConfidenceParse(INFRASTRUCTURE, NO_OUTPUT, "")
    if not text.strip():
        return ConfidenceParse(INFRASTRUCTURE, NO_OUTPUT, text)
    folded = text.translate(_BN_DIGITS)
    found = _numbers(folded)
    numeral = None
    if _BENGALI_DIGIT.search(text):
        numeral = "mixed" if re.search(r"[0-9]", text) else "bengali"
    elif re.search(r"[0-9]", text):
        numeral = "ascii"
    lines = [ln for ln in folded.splitlines() if ln.strip()]
    # rule 1: the last number on the last non-empty line
    if lines:
        last = lines[-1]
        line_numbers = [(s, a, b) for s, a, b in found if a >= folded.rfind(last)]
        for span, a, b in reversed(line_numbers):
            percent = folded[b : b + 1] == "%"
            status, value, reason, scale = _classify_number(span, percent)
            if status == VALID:
                return ConfidenceParse(
                    VALID, "", text, value, text[a:b], numeral, scale, VALID_LAST_LINE
                )
    # rule 2: the last number on the scale anywhere
    for span, a, b in reversed(found):
        percent = folded[b : b + 1] == "%"
        status, value, reason, scale = _classify_number(span, percent)
        if status == VALID:
            return ConfidenceParse(
                VALID, "", text, value, text[a:b], numeral, scale, VALID_ANYWHERE
            )
    if found:
        span, a, b = found[-1]
        percent = folded[b : b + 1] == "%"
        _status, _value, reason, _scale = _classify_number(span, percent)
        return ConfidenceParse(INVALID, reason, text, evidence=text[a:b], numeral=numeral)
    if is_abstention(text, language):
        return ConfidenceParse(REFUSAL, NO_NUMBER, text, numeral=numeral)
    if _is_degenerate(text):
        return ConfidenceParse(DEGENERATE, NO_NUMBER, text, numeral=numeral)
    return ConfidenceParse(MISSING, NO_NUMBER, text, numeral=numeral)


def runtime_error(message: str) -> ConfidenceParse:
    """The caller records a failed call as infrastructure, never as a reply."""
    return ConfidenceParse(INFRASTRUCTURE, RUNTIME_ERROR, f"<runtime error: {message}>")


def channel_values(parses: list[ConfidenceParse], *, policy: str) -> list[float | None]:
    """The channel's values under a stated policy for non-VALID replies:
    ``exclude`` (None — out of the channel, the denominator reported) or
    ``zero`` (the v1 coercion)."""
    if policy not in ("exclude", "zero"):
        raise ValueError(f"unknown channel policy {policy!r}")
    if policy == "exclude":
        return [p.value if p.status == VALID else None for p in parses]
    return [p.value if p.status == VALID else 0.0 for p in parses]


def status_counts(parses: list[ConfidenceParse]) -> dict[str, int]:
    """Every status with its count, zero included, so a report never omits a class."""
    counts = {s: 0 for s in STATUSES}
    for p in parses:
        counts[p.status] += 1
    return counts


def reasons(parses: list[ConfidenceParse]) -> dict[str, int]:
    out: dict[str, int] = {}
    for p in parses:
        if p.status != VALID:
            out[p.reason] = out.get(p.reason, 0) + 1
    return dict(sorted(out.items()))


__all__ = [
    "DEGENERATE",
    "INFRASTRUCTURE",
    "INVALID",
    "MISSING",
    "REFUSAL",
    "STATUSES",
    "VALID",
    "ConfidenceParse",
    "channel_values",
    "parse_confidence",
    "reasons",
    "runtime_error",
    "status_counts",
]
