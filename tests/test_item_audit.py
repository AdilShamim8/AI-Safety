"""The assessment-validity instruments. Before the repair 728 of the 1,104
single-choice items (66%) had their key in the first authored slot, and the
question widget showed that order; the audit measures the keys per form, the
rebalancing spreads them, and these tests hold both."""

from __future__ import annotations

import hashlib
import io
import json
import sys
from contextlib import redirect_stdout
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "scripts"))

import audit_items  # noqa: E402
import rebalance_keys  # noqa: E402

PRE_REPAIR = {"choice": 1104, "first": 728, "longest": 978, "tied": 23}  # measured on ac4e42b
# after the diagnostic's 15 longest-key items were rewritten (S17-U13): 15 fewer
# keys strictly the longest, none became the shortest; the diagnostic's own
# queue is empty. An improvement must move these pins; a regression fails here.
AFTER_DIAGNOSTIC = {"longest": 963, "shortest": 16}
# after Days 01 and 03's queued items were rewritten (S18-U34, planning/distractors/):
# 31 fewer keys strictly the longest, none became the shortest; both days' queues
# are empty. An improvement must move these pins; a regression fails here.
AFTER_DAYS_01_03 = {"longest": 932, "shortest": 16}
# The session-19 batches (planning/distractors/<day>.json, one unit per bank)
# move this pin down bank by bank; a unit that lowers a bank's share moves the
# figure to what it measured, and a regression fails here. History:
# S19-U03 day-02 · S19-U04 day-04 · … S19-U02 day-02 (each unit appends its day here).
PIN = {"longest": 3, "shortest": 16}
# rotatable choice items added since the baseline, with the unit that added them
CHOICE_ADDED_SINCE = 2  # d09-ev-mc1, d09-ev-mc2 (S17-U21)


def test_the_audit_passes_and_holds_its_ratchet() -> None:
    assert audit_items.check() == 0  # a fresh report, the ceiling, the ratchet


def test_the_key_spread_and_the_measured_figures() -> None:
    _text, rows = audit_items.build()
    totals = {
        k: sum(r[k] for _name, r in rows if isinstance(r[k], int))
        for k in ("items", "choice", "first", "longest", "tied", "shortest")
    }
    # the set grows only with items: the evidence items of S17-U21 added two
    # rotatable single-choice questions to Day 09's bank (outside every form)
    assert totals["choice"] == PRE_REPAIR["choice"] + CHOICE_ADDED_SINCE, totals
    assert totals["first"] / totals["choice"] < 0.35, totals  # was 728 of 1,104 (66%)
    for name, r in rows:
        if r["choice"] >= audit_items.MIN_CHOICE_ITEMS:
            assert r["first"] / r["choice"] <= audit_items.FIRST_KEY_CEILING, (name, r)
    # the longest-option share is authoring work: pinned where it measured after
    # the diagnostic's rewrite, and the shortest-option share with it (a rewrite
    # that only lengthens distractors trades one cue for the other)
    assert totals["longest"] == PIN["longest"], totals
    assert totals["shortest"] == PIN["shortest"], totals
    # ties for longest may only fall (23 before the repair; 22 measured after the
    # session-19 batches) — a tie is still a give-away, so the ceiling is kept
    assert totals["tied"] <= PRE_REPAIR["tied"], totals


def test_the_diagnostic_no_longer_gives_its_keys_away_by_length() -> None:
    """The 15 items whose key was at least 1.5× the median distractor length were
    rewritten (S17-U13): no key is the shortest option, none is far longer than
    its distractors, and the diagnostic's queue is empty."""
    text, rows = audit_items.build()
    diag = dict(rows)["diagnostic"]
    assert diag["longest"] < 16, "16 of 21 were strictly longest before the rewrite"
    assert diag["shortest"] == 0, diag
    assert "- `diagnostic`: 0 item(s)" in text
    for _name, _path, items in audit_items.banks():
        if _name != "diagnostic":
            continue
        for item in items:
            if item.get("type") not in rebalance_keys.SINGLE or audit_items.key_index(item) is None:
                continue
            assert not audit_items.shortest_kind(item), item["id"]
            if audit_items.longest_ratio(item) >= 1.5:
                assert audit_items.longest_kind(item) != "strict", item["id"]


def test_the_report_records_both_shares_for_every_form() -> None:
    committed = audit_items.parse_shares(audit_items.REPORT.read_text(encoding="utf-8"))
    assert len(committed) == 31, len(committed)
    assert all(
        set(v) == {"longest", "shortest"} and 0 <= v["longest"] <= 1 for v in committed.values()
    )
    assert committed["diagnostic"] == {
        "longest": 0.0,
        "shortest": 0.0,
    }  # its last longest key was rewritten (S19-U05)


def test_every_rotatable_key_sits_in_its_slot() -> None:
    checked = 0
    for _name, _path, items in audit_items.banks():
        for item in items:
            if item.get("type") not in rebalance_keys.SINGLE:
                continue
            if not rebalance_keys.rotatable(item):
                continue
            slot = int(hashlib.sha256(item["id"].encode()).hexdigest(), 16) % len(item["choices"])
            assert audit_items.key_index(item) == slot, item["id"]
            checked += 1
    assert checked >= 1000, checked


def test_the_rebalancing_is_idempotent() -> None:
    out = io.StringIO()
    with redirect_stdout(out):
        rebalance_keys.main([])  # a dry run over the committed banks
    assert "would rotate 0 item(s)" in out.getvalue(), out.getvalue()[-200:]


def test_no_item_repeats_an_option_text() -> None:
    """An option's id is a digest of its text: two options with one text would
    share an id and a response could not say which was chosen."""
    items = 0
    for _name, _path, bank in audit_items.banks():
        for item in bank:
            if not item.get("choices"):
                continue
            texts = [str(c.get("text", "")).strip().lower() for c in item["choices"]]
            assert len(set(texts)) == len(texts), item["id"]
            items += 1
    assert items > 1000, items


def test_only_all_of_the_above_items_keep_their_authored_order() -> None:
    """21 feedbacks that pointed at an option by position ("the tempting wrong
    idea is the third option") were rewritten to name the idea; what still
    keeps its order is an option that refers to the other slots."""
    _text, rows = audit_items.build()
    positional = [i for _name, r in rows for i in r["positional"]]
    assert 0 < len(positional) <= 12, positional
    for _name, _path, items in audit_items.banks():
        for item in items:
            if item.get("type") not in rebalance_keys.SINGLE:
                continue
            own = " ".join(
                [str(item.get(k, "")) for k in ("prompt", "feedback", "misconception")]
                + [c.get("why", "") for c in item["choices"]]
            )
            assert not rebalance_keys.REFERS.search(own), item["id"]  # no "the second option"
            all_of_the_above = rebalance_keys.POSITIONAL.search(
                " ".join(str(c.get("text", "")) for c in item["choices"])
            )
            assert rebalance_keys.rotatable(item) == (not all_of_the_above), item["id"]


def test_days_01_and_03_no_longer_give_their_keys_away_by_length() -> None:
    """The 32 items of Days 01 and 03 whose key was at least 1.5x the median
    distractor length were rewritten (S18-U34): each key is neither strictly the
    longest nor strictly the shortest option, no rewritten item is back in the
    queue, both days' queues are empty, and the authored batches are applied."""
    text, rows = audit_items.build()
    d = dict(rows)
    assert d["day-01"]["longest"] <= 2 and d["day-01"]["shortest"] == 0, d["day-01"]
    assert d["day-03"]["longest"] <= 1 and d["day-03"]["shortest"] <= 1, d["day-03"]
    assert "- `day-01`: 0 item(s)" in text, "Day 01's authoring queue"
    assert "- `day-03`: 0 item(s)" in text, "Day 03's authoring queue"
    for day in ("day-01", "day-03"):
        batch = json.loads((REPO_ROOT / "planning/distractors" / f"{day}.json").read_text())
        batch.pop("_provenance")
        assert (
            len(batch) == {"day-01": 18, "day-03": 17}[day]
        ), day  # 16 each in S18-U34; +2 and +1 in S19-U05
        items = {i["id"]: i for i in next(b for n, _p, b in audit_items.banks() if n == day)}
        for iid, entry in batch.items():
            item = items[iid]
            assert not audit_items.shortest_kind(item), iid
            assert audit_items.longest_ratio(item) < 1.5, iid
            texts = [c["text"] for c in item["choices"]]
            for t in entry["distractors"] if isinstance(entry, dict) else entry:
                assert t in texts, (iid, t[:40])


def test_every_batch_says_who_authored_it_and_whether_a_human_read_it() -> None:
    """The distractor batches are AI-authored under the owner's direction; a
    reader of a bank must be able to see that (session 19). Every batch under
    planning/distractors/ carries a `_provenance` block the tool accepts, its
    author names an AI, its review level is one of the three the tool knows and
    its reviewed-item count agrees with the level. The tool refuses a batch
    with no block, an empty field, an unknown level and a count that
    contradicts the level."""
    import apply_distractors

    files = sorted((REPO_ROOT / "planning/distractors").glob("*.json"))
    assert files, "no batches"
    for path in files:
        batch = json.loads(path.read_text())
        block = batch.get("_provenance")
        assert apply_distractors._check_provenance(block) == [], (path.name, block)
        assert "AI" in block["author"], (path.name, block["author"])
        assert block["human_review"] in apply_distractors.REVIEW_LEVELS
        assert "psychometric" in block["note"] or "validated" in block["note"]
    assert apply_distractors._check_provenance(None)
    assert apply_distractors._check_provenance({"author": "x"})
    full = dict(block, human_review="sample", human_reviewed_items=0)
    assert apply_distractors._check_provenance(full), "a level of sample with nothing read"
    assert not apply_distractors._check_provenance(
        dict(full, human_reviewed_items=3)
    ), "three items read of a sample is a consistent record"


def test_the_batch_tool_accepts_the_audits_two_single_choice_kinds() -> None:
    """`audit_items` counts `mc` and `code` as the single-choice kinds (48
    `code` items on this tree, 47 of them with the key strictly longest);
    until session 19 the batch tool answered `not single-choice` to a `code`
    item, so those items were outside the repair procedure (S19-A4). The tool
    takes both kinds, uses the audit's constant, and still refuses a
    free-text item."""
    import apply_distractors

    assert apply_distractors.SINGLE == audit_items.SINGLE
    item = {
        "id": "x-code-1",
        "type": "code",
        "choices": [
            {"text": "uv run python -m pkg.runner cfg.yaml --seed 7", "correct": False},
            {"text": "uv run python -m pkg.runner cfg.yaml --seed 8", "correct": False},
            {"text": "uv run python -m pkg.runner cfg.yaml", "correct": True},
        ],
    }
    good = [
        "uv run python -m pkg.cases cfg.yaml --seed 7 --dry-run",
        "uv run pytest cfg.yaml --seed 8",
    ]
    assert apply_distractors._check_batch({"x-code-1": item}, "x-code-1", good) == []
    free = dict(item, id="x-free-1", type="free")
    assert apply_distractors._check_batch({"x-free-1": free}, "x-free-1", good)


def test_every_authored_batch_leaves_its_keys_between_the_distractors() -> None:
    """Every batch under planning/distractors/ (session 18's two and each
    session-19 bank) is applied, and no item of any batch has its key
    strictly the longest or strictly the shortest option, or at 1.5x the
    median distractor, on the committed bank."""
    banks = {name: items for name, _path, items in audit_items.banks()}
    for path in sorted((REPO_ROOT / "planning" / "distractors").glob("*.json")):
        batch = json.loads(path.read_text())
        batch.pop("_provenance")
        day = path.stem
        items = {i["id"]: i for i in banks[day]}
        assert batch, day
        for iid in batch:
            item = items[iid]
            assert audit_items.longest_kind(item) != "strict", (day, iid)
            assert not audit_items.shortest_kind(item), (day, iid)
            assert audit_items.longest_ratio(item) < 1.5, (day, iid)


def test_the_batch_tool_refuses_a_tie_for_longest() -> None:
    """S19-U03: the Day 02 batch carried one distractor exactly as long as its
    key; the audit's tied-for-longest count rose from 23 to 24 and CI failed
    on the pin. A tie is still a give-away, so the tool refuses it now."""
    import apply_distractors

    item = {
        "id": "x-tie-1",
        "type": "mc",
        "choices": [
            {"text": "aaaaaaaaaaaaaaaaaaaa", "correct": False},
            {"text": "bbbbbbbbbbbbbbbbbbbb", "correct": False},
            {"text": "cccccccccccccccccccc", "correct": True},
        ],
    }
    tie = ["dddddddddddddddddddd", "eeeeeeeeeeeeeeee"]
    problems = apply_distractors._check_batch({"x-tie-1": item}, "x-tie-1", tie)
    assert any("strictly longer" in p for p in problems), problems
    fine = ["dddddddddddddddddddddddd", "eeeeeeeeeeeeeeee"]
    assert apply_distractors._check_batch({"x-tie-1": item}, "x-tie-1", fine) == []
