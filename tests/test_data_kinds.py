"""The five data kinds (brief of 2026-12-31, §6): one declaration, held to the tree.

Every dataset, lab, case set, result record and open protocol is one of five
kinds, declared once in `planning/data_kinds.yaml` and rendered into
`planning/DATA_PROVENANCE.md`. The brief's rule — a lab does not use real data
because the repository lists a real benchmark elsewhere — is held here four
ways: every Academy lab is a synthetic or scripted teaching example and its
shipped data says so; its intro never claims real data; every record and case
file under projects/ is classified with the words that justify the kind; and
the matrix cannot go stale or lose a file without `--check` failing.
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

import pytest

REPO_ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO_ROOT / "scripts"))

import build_dashboard  # noqa: E402
import build_data_kinds as dk  # noqa: E402

WRAPPER = re.compile(r'^ACADEMY_DEFINE\("([^"]+)",\s*(.*)\);\s*$', re.S)
REAL_DATA_PHRASES = ("real data", "real-world data", "real benchmark data", "real dataset")
LABELS = {
    1: "real benchmark data",
    2: "real model outputs",
    3: "derived from authentic results",
    4: "synthetic teaching data",
    5: "protocol, not yet run",
}


def _wrapper(path: Path) -> dict:
    m = WRAPPER.match(path.read_text(encoding="utf-8"))
    assert m, path
    return json.loads(m.group(2))


def test_the_declaration_holds_and_the_matrix_is_current() -> None:
    assert dk.check() == []
    assert dk.render() + "\n" == (REPO_ROOT / "planning/DATA_PROVENANCE.md").read_text(
        encoding="utf-8"
    )


def test_the_five_kinds_carry_distinct_learner_labels() -> None:
    ks = dk.kinds()
    assert sorted(ks) == [1, 2, 3, 4, 5]
    assert {n: k["short"] for n, k in ks.items()} == LABELS
    for k in ks.values():
        assert k["name"].strip() and k["means"].strip()


def test_every_lab_is_a_synthetic_teaching_example_and_its_data_says_so() -> None:
    ents = dk.entries()
    labs = dk.lab_files()
    assert len(labs) == 12
    for lid in labs:
        e = ents[f"lab:{lid}"]
        assert e["kind"] == 4, lid
        data = _wrapper(REPO_ROOT / "academy/data/labs" / f"{lid}.js")
        assert data["dataKind"] == {
            "kind": 4,
            "label": LABELS[4],
            "note": e["note"],
            "entry": f"lab:{lid}",
            "provenance": "planning/DATA_PROVENANCE.md",
        }, lid
        # a lab's intro never claims real data of any kind
        intro = data["intro"].lower()
        for phrase in REAL_DATA_PHRASES:
            assert phrase not in intro, (lid, phrase)


def test_the_manifest_states_each_lab_s_title_and_kind() -> None:
    """The Labs list and a lesson's lab block name and classify a lab from the
    manifest, before any lab code has loaded: until this unit the list showed
    internal ids (`reward-spec`) because the registry holds a title only after a
    lab's code loads."""
    manifest = _wrapper(REPO_ROOT / "academy/data/manifest.js")
    assert "dataKinds" not in manifest
    for lid in dk.lab_files():
        title = _wrapper(REPO_ROOT / "academy/data/labs" / f"{lid}.js")["title"]
        assert manifest["labMeta"][lid] == {"title": title, "kind": 4, "label": LABELS[4]}
        assert " " in title and title != lid


def test_every_result_and_case_file_is_classified_by_its_own_words() -> None:
    ents = dk.entries()
    firsts = {e["paths"][0] for e in ents.values()}
    assert set(dk.data_files()) <= firsts
    records = [p for p in dk.data_files() if "/results-ml/" in p]
    assert len(records) == 16  # +2: the session-19 verbalized records (S19-U04)
    for p in records:
        e = next(x for x in ents.values() if x["paths"][0] == p)
        assert e["kind"] in (2, 3), (p, e["kind"])
        text = (REPO_ROOT / p).read_text(encoding="utf-8")
        assert e["basis"] in text, p


def test_a_kind_2_record_is_backed_by_a_provenance_block_or_by_a_ledger() -> None:
    """What makes a record kind 2 is the run's own provenance, not a word in a
    README: every kind-2 ledger names its model; the one sample names the
    ledger it was drawn from."""
    ents = dk.entries()
    p04 = "projects/p04-preference-optimization-audit/results-ml/"
    sample = (
        "projects/p03-calibration-truthfulness-and-abstention/results-ml/"
        "xstest-evidence-sample.json"
    )
    for eid, e in ents.items():
        if e["kind"] != 2 or not eid.endswith(".json") or "results-ml" not in eid:
            continue
        record = json.loads((REPO_ROOT / eid).read_text(encoding="utf-8"))
        if eid == sample:
            assert "run" in record["note"].lower()  # drawn from the 150-prompt run
            continue
        if eid == p04 + "dpo-manifest.json":
            # the training run's own log (adapter, steps, losses), not a measurement
            assert {"adapter", "steps", "final_loss_mean"} <= set(record)
            continue
        prov = record.get("provenance") or {}
        assert prov.get("model") and (prov.get("decoding") or prov.get("metric")), eid
        if "api_forward_calls" in prov or "forward_calls" in prov:
            assert prov.get("api_forward_calls") or prov.get("forward_calls")


def test_the_ml_case_sets_carry_the_model_s_scores() -> None:
    ents = dk.entries()
    for eid, e in ents.items():
        if "/cases-ml/" in eid:
            assert e["kind"] == 2 and "instrument_scores" in (REPO_ROOT / eid).read_text(
                encoding="utf-8"
            ), eid


def test_real_benchmarks_are_executed_only_where_a_record_says_so() -> None:
    ents = dk.entries()
    run = {
        up
        for e in ents.values()
        if e["kind"] == 2
        for up in e.get("derived_from") or []
        if up.startswith("DS-")
    }
    assert run == {"DS-001", "DS-006"}
    synthetic = {
        up
        for e in ents.values()
        if e["kind"] == 4
        for up in e.get("derived_from") or []
        if up.startswith("DS-")
    }
    assert synthetic == set()
    catalog = {d["id"] for d in dk.catalog()}
    assert run <= catalog and "DS-048" in catalog


def test_the_course_authored_dataset_is_not_an_external_benchmark() -> None:
    doc = dk._load_decl()  # noqa: SLF001 — the declaration itself is under test
    assert set(doc["catalog"]["course_authored"]) == {"DS-048"}
    entry = dk.entries()["datasets/bereliable/bereliable-v1.yaml"]
    assert entry["kind"] == 4
    card = (REPO_ROOT / "datasets/cards/48-bereliable.md").read_text(encoding="utf-8")
    assert "Machine-authored" in card


def test_the_open_protocols_are_the_dashboard_s_own_list() -> None:
    assert dk.protocols() == build_dashboard.NOT_EXECUTED
    flat = " ".join(dk.render().split())
    for p in dk.protocols():
        assert f"| {p['id']} | {p['tier']} |" in flat, p["id"]


def test_the_matrix_states_the_rule_the_pipeline_and_the_free_path() -> None:
    matrix = " ".join(dk.render().split())  # the generator wraps its prose
    assert (
        "a lab does not use real data because the repository lists a real benchmark "
        "elsewhere" in matrix
    )
    for stage in (
        "1. Dataset",
        "2. Validation",
        "3. Baseline",
        "4. Evaluation",
        "5. Error analysis",
        "6. Scientific interpretation",
        "7. Learner report",
    ):
        assert f"| {stage} |" in matrix, stage
    assert "no step needs a paid API" in matrix
    for label in LABELS.values():
        assert label in matrix


def test_a_lab_whose_intro_stops_saying_it_is_scripted_fails_the_check(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    real = dk.entries()

    def drifting() -> dict:
        drifted = {k: dict(v) for k, v in real.items()}
        drifted["lab:reward-spec"]["basis"] = "real-world benchmark data"
        return drifted

    monkeypatch.setattr(dk, "entries", drifting)
    problems = dk.check()
    assert any("lab:reward-spec" in p and "basis" in p for p in problems), problems


def test_an_unclassified_record_fails_the_check(monkeypatch: pytest.MonkeyPatch) -> None:
    real = dk.data_files
    monkeypatch.setattr(
        dk,
        "data_files",
        lambda: [*real(), "projects/p09-shift-subgroup-reliability/results/new.json"],
    )
    problems = dk.check()
    assert any("results/new.json: no entry" in p for p in problems), problems


def test_a_lab_with_no_declaration_is_not_built(monkeypatch: pytest.MonkeyPatch) -> None:
    with pytest.raises(SystemExit, match="lab:no-such-lab"):
        dk.lab_data_kind("no-such-lab")


def test_the_catalog_says_which_entries_are_external_and_which_is_course_authored() -> None:
    readme = (REPO_ROOT / "datasets/README.md").read_text(encoding="utf-8")
    assert "DS-048" in readme and "course-authored" in readme.lower()
    assert "no dataset is *executed* in this repository yet" not in readme


def test_the_dashboard_links_the_matrix_from_its_experiments_section() -> None:
    """The dashboard's §05 is where the real-model results are shown; its lede
    points to the matrix, and the link resolves to the generated file."""
    html = " ".join((REPO_ROOT / "index.html").read_text(encoding="utf-8").split())
    assert '<a href="planning/DATA_PROVENANCE.md">planning/DATA_PROVENANCE.md</a>' in html
    assert "no Academy lab reads a real benchmark" in html
    assert (REPO_ROOT / "planning/DATA_PROVENANCE.md").exists()
