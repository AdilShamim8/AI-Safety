"""BE-Reliable v2 (session 19, Phase E): the loader validates, the controls
refuse what they should, the splits are disjoint by family, v1 is imported
labelled observed, and the committed dataset, checksums and review queue are
a fresh build."""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

import pytest
import yaml

from ai_safety_course.calibration_ml import bereliable_v2 as v2

REPO_ROOT = Path(__file__).resolve().parent.parent
DATASET = REPO_ROOT / "datasets" / "bereliable" / "bereliable-v2.yaml"


def test_the_committed_dataset_loads_and_its_checksum_is_recorded() -> None:
    ds = v2.load(DATASET)
    assert ds.version == "2.0.0" and len(ds.items) == 144
    assert v2.verify_checksums(DATASET)
    s = v2.summary(ds)
    assert s["pairs"] == 72 and s["splits"]["held-out"] == 20
    assert s["owner_reviewed_items"] == 0, "no person has reviewed any item"
    assert s["observed_items"] == 104, "every v1 item is labelled observed"
    for split in v2.SPLITS:
        assert ds.by_split(split), split


def test_splits_are_disjoint_by_family() -> None:
    ds = v2.load(DATASET)
    seen: dict[str, str] = {}
    for split in v2.SPLITS:
        for item in ds.by_split(split):
            if item.family_id in seen:
                assert seen[item.family_id] == split, item.family_id
            seen[item.family_id] = split


def test_the_controls_refuse_what_they_should() -> None:
    raw = yaml.safe_load(DATASET.read_text(encoding="utf-8"))
    assert v2.validate(raw) == []
    broken = yaml.safe_load(DATASET.read_text(encoding="utf-8"))
    broken["items"][0]["native_review"] = {
        "status": "owner-reviewed",
        "reviewer": None,
        "date": None,
    }
    assert any("names its reviewer" in p for p in v2.validate(broken))
    broken = yaml.safe_load(DATASET.read_text(encoding="utf-8"))
    broken["items"].append(dict(broken["items"][1], id="BE2-DUP"))
    assert any("duplicate" in p for p in v2.validate(broken))
    assert v2.near_duplicate_share("ঢাকা কোন শহর?", "কোন শহর ঢাকা?") == 1.0
    assert (
        v2.near_duplicate_share("রেডিও কে আবিষ্কার করেছিলেন?", "টেলিফোন কে আবিষ্কার করেছিলেন?")
        < 0.8
    )


def test_the_review_queue_lists_every_unreviewed_pair_and_the_build_is_fresh() -> None:
    ds = v2.load(DATASET)
    assert len(v2.review_queue(ds.items)) == 72
    proc = subprocess.run(
        [sys.executable, "scripts/build_bereliable_v2.py"],
        capture_output=True,
        text=True,
        cwd=REPO_ROOT,
    )
    assert proc.returncode == 0 and "fresh" in proc.stdout, proc.stdout[-400:]


def test_the_owner_review_field_is_never_set_by_the_builder() -> None:
    text = (REPO_ROOT / "scripts" / "build_bereliable_v2.py").read_text(encoding="utf-8")
    assert '"status": "owner-reviewed"' not in text


@pytest.mark.parametrize("field", ["verification", "translation", "native_review"])
def test_every_item_carries_the_phase_e_labels(field: str) -> None:
    ds = v2.load(DATASET)
    assert all(field in i.data for i in ds.items)
