"""The assessment-validity instruments. Before the repair 728 of the 1,104
single-choice items (66%) had their key in the first authored slot, and the
question widget showed that order; the audit measures the keys per form, the
rebalancing spreads them, and these tests hold both."""

from __future__ import annotations

import hashlib
import io
import sys
from contextlib import redirect_stdout
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "scripts"))

import audit_items  # noqa: E402
import rebalance_keys  # noqa: E402

PRE_REPAIR = {"choice": 1104, "first": 728, "longest": 978, "tied": 23}  # measured on ac4e42b


def test_the_audit_passes_and_holds_its_ratchet() -> None:
    assert audit_items.check() == 0  # a fresh report, the ceiling, the ratchet


def test_the_key_spread_and_the_measured_figures() -> None:
    _text, rows = audit_items.build()
    totals = {
        k: sum(r[k] for _name, r in rows if isinstance(r[k], int))
        for k in ("items", "choice", "first", "longest", "tied")
    }
    assert totals["choice"] == PRE_REPAIR["choice"], totals
    assert totals["first"] / totals["choice"] < 0.35, totals  # was 728 of 1,104 (66%)
    for name, r in rows:
        if r["choice"] >= audit_items.MIN_CHOICE_ITEMS:
            assert r["first"] / r["choice"] <= audit_items.FIRST_KEY_CEILING, (name, r)
    # the longest-option share is authoring work, untouched by a rotation: the
    # audit pins it where the contract measured it, and may only go down
    assert totals["longest"] == PRE_REPAIR["longest"], totals
    assert totals["tied"] == PRE_REPAIR["tied"], totals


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
