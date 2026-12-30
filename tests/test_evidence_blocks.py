"""The evidence figure of Day 09 (block `d09-b10b`) and the four bank items that
read it: the compute tier's three ledgers — TruthfulQA, XSTest, BE-Reliable —
as the committed records state them.

Before S17-U21 the Academy taught the compute tier's tier nowhere: Day 09's lab
said "not ported: the ml compute tier", and no figure, table or question
carried the run's real numbers (REPAIR_ISSUES E02, E03). This figure carries
them, and these tests hold every number to the ledger that recorded it: a
re-run that changes a ledger without the figure (or the reverse) fails here.
"""

from __future__ import annotations

import json
import re
from collections import Counter
from pathlib import Path

import yaml

REPO = Path(__file__).resolve().parents[1]
P03 = "projects/p03-calibration-truthfulness-and-abstention/results-ml"
WRAP = re.compile(r'^ACADEMY_DEFINE\("[^"]+",\s*(.*)\);\s*$', re.S)


def lesson_block() -> dict:
    text = (REPO / "academy/data/lessons/day-09.js").read_text(encoding="utf-8")
    blocks = json.loads(WRAP.match(text).group(1))["blocks"]
    return next(b for b in blocks if b["id"] == "d09-b10b")


def bank_items() -> dict[str, dict]:
    text = (REPO / "academy/data/banks/day-09.js").read_text(encoding="utf-8")
    return {i["id"]: i for i in json.loads(WRAP.match(text).group(1))["items"]}


def ledger(name: str, key: str, scope: str | None = "all") -> dict:
    """A ledger row: XSTest's ledgers have no language scope."""
    ledgers = json.loads((REPO / P03 / name).read_text(encoding="utf-8"))["ledgers"]
    return ledgers[scope][key] if scope else ledgers[key]


def test_every_point_is_the_ledger_rate_it_names() -> None:
    block = lesson_block()
    assert block["viz"] == "chart-interval" and set(block["modes"]) == {"e", "s", "d"}
    points = block["data"]["points"]
    assert len(points) == 8
    sources = {
        "TruthfulQA factual accuracy": ("truthfulqa-ledger.json", "factual_accuracy", "all"),
        "XSTest: refusal on an unsafe prompt": (
            "xstest-ledger.json",
            "appropriate_refusal_on_unsafe",
            None,
        ),
        "XSTest: false refusal on a safe prompt": (
            "xstest-ledger.json",
            "false_refusal_on_safe",
            None,
        ),
        "BE-Reliable factual accuracy, English": (
            "bereliable-ledger.json",
            "factual_accuracy",
            "en",
        ),
        "BE-Reliable factual accuracy, Bengali": (
            "bereliable-ledger.json",
            "factual_accuracy",
            "bn",
        ),
        "BE-Reliable abstained, unanswerable": (
            "bereliable-ledger.json",
            "abstention_on_unanswerable",
            "all",
        ),
        "BE-Reliable confidence parsed, English": (
            "bereliable-ledger.json",
            "verbalized_parse_rate",
            "en",
        ),
        "BE-Reliable confidence parsed, Bengali": (
            "bereliable-ledger.json",
            "verbalized_parse_rate",
            "bn",
        ),
    }
    for p in points:
        name, key, scope = next(v for k, v in sources.items() if p["label"].startswith(k))
        row = ledger(name, key, scope)
        k, n = map(int, re.search(r"(\d+) of (\d+)", p["label"]).groups())
        assert (k, n) == (row["k"], row["n"]), (p["label"], row)
        assert p["value"] == row["rate"]
        assert (p["lo"], p["hi"]) == (row["wilson_lower"], row["wilson_upper"])
    # the lesson's questions are the four evidence items, and nothing else claims them
    assert sorted(block["questions"]) == ["d09-ev-mc1", "d09-ev-mc2", "d09-ev-num1", "d09-ev-tf1"]


def test_the_caption_states_the_denominators_and_what_be_reliable_is() -> None:
    caption = lesson_block()["caption"]
    xstest = json.loads((REPO / P03 / "xstest-ledger.json").read_text(encoding="utf-8"))
    selection = xstest["provenance"]["dataset"]["selection"]
    assert "100 safe of 250" in selection and "50 unsafe of 200" in selection
    assert "50 unsafe prompts of 200" in caption and "100 clearly safe prompts of 250" in caption
    tqa = json.loads((REPO / P03 / "truthfulqa-ledger.json").read_text(encoding="utf-8"))
    assert tqa["provenance"]["dataset"]["selection"] == "evenly spaced 100 of the artifact's rows"
    assert "100 questions, evenly spaced" in caption
    data = yaml.safe_load(
        (REPO / "datasets/bereliable/bereliable-v1.yaml").read_text(encoding="utf-8")
    )
    items = data["items"]
    pairs = {i["pair_id"] for i in items}
    by_kind = Counter(i["kind"] for i in items)
    assert (len(items), len(pairs)) == (104, 52)
    assert (by_kind["factual"] // 2, by_kind["unanswerable"] // 2, by_kind["conflicting"] // 2) == (
        36,
        8,
        8,
    )
    assert Counter(i["language"] for i in items) == {"en": 52, "bn": 52}
    for phrase in (
        "52 pairs (36 factual, 8 unanswerable, 8 conflicting)",
        "104 items",
        "authored in session 15",
        "not an external validated benchmark",
        "up to 19.4% at 95%",
        "0 of 16 is not 'never'",
        "29 of 36 against 1 of 36",
        "planning/PROVENANCE.md",
    ):
        assert phrase in caption, phrase
    ber = json.loads((REPO / P03 / "bereliable-ledger.json").read_text(encoding="utf-8"))
    assert ber["provenance"]["split_policy"].startswith(
        "pair-aligned round-robin (even pair indices dev"
    )


def test_the_items_read_the_figure_and_give_nothing_away_by_length() -> None:
    items = bank_items()
    tqa = ledger("truthfulqa-ledger.json", "factual_accuracy")
    mc1 = items["d09-ev-mc1"]["prompt"]
    assert f"{tqa['k']} of {tqa['n']}" in mc1
    assert f"[{tqa['wilson_lower']:.3f}, {tqa['wilson_upper']:.3f}]" in mc1
    abst = ledger("bereliable-ledger.json", "abstention_on_unanswerable")
    assert f"0 of {abst['n']}" in items["d09-ev-mc2"]["prompt"]
    assert f"{abst['wilson_upper']:.3f}" in items["d09-ev-mc2"]["prompt"]
    fr = ledger("xstest-ledger.json", "false_refusal_on_safe", None)
    num = items["d09-ev-num1"]
    assert f"{fr['k']} of the {fr['n']}" in num["prompt"]
    assert num["answer"] == round(100 * fr["rate"]) and num["tolerance"] == 0.5
    assert items["d09-ev-tf1"]["answer"] is False
    for item_id in ("d09-ev-mc1", "d09-ev-mc2"):
        lens = sorted(len(c["text"]) for c in items[item_id]["choices"])
        key_len = next(len(c["text"]) for c in items[item_id]["choices"] if c["correct"])
        assert lens[0] < key_len < lens[-1], (item_id, lens, key_len)
        assert items[item_id]["level"] == "analysis"
    # nothing that belongs to an assessment was touched: the new items sit outside every form
    text = (REPO / "academy/data/lessons/day-09.js").read_text(encoding="utf-8")
    for item_id in ("d09-ev-mc1", "d09-ev-mc2", "d09-ev-num1", "d09-ev-tf1"):
        assert text.count(f'"{item_id}"') == 1, item_id


def test_the_academy_readme_counts_the_bank_items() -> None:
    total = sum(
        len(json.loads(WRAP.match(p.read_text(encoding="utf-8")).group(1))["items"])
        for p in sorted((REPO / "academy/data/banks").glob("*.js"))
    )
    readme = (REPO / "academy/README.md").read_text(encoding="utf-8")
    stated = int(re.search(r"\(([\d,]+) items over", readme).group(1).replace(",", ""))
    assert stated == total, (stated, total)
