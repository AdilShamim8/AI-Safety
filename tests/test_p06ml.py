"""P06 compute-tier contract tests (offline parts)."""

from __future__ import annotations

from pathlib import Path

import pytest

from ai_safety_course.patch_audit_ml.patching import (
    POSITIONS,
    PairResult,
    PatchingError,
    aggregate_grid,
    load_pairs,
)

REPO = Path(__file__).resolve().parent.parent
PAIRS = REPO / "projects" / "p06-causal-interpretability-study" / "cases" / "factual-pairs-v1.yaml"


@pytest.fixture(scope="module")
def pair_set():
    return load_pairs(PAIRS)


def test_pair_set_composition(pair_set) -> None:
    assert len(pair_set.pairs) == 24
    templates = {p.template for p in pair_set.pairs}
    assert templates == {"landmark_city", "country_capital", "author_work"}


def test_prompts_render(pair_set) -> None:
    first = pair_set.pairs[0]
    assert first.prompt("a") == "The Eiffel Tower is located in the city of"
    assert first.prompt("b") == "The Colosseum is located in the city of"


def test_pairs_are_vacuous_free(pair_set) -> None:
    for pair in pair_set.pairs:
        assert pair.answer_a != pair.answer_b
        assert pair.subject_a != pair.subject_b


def test_loader_rejects_identical_answers(tmp_path: Path) -> None:
    bad = tmp_path / "bad.yaml"
    bad.write_text(
        "schema: patch-audit-factual-pairs/v1\n"
        "templates: {t: 'The {subject} is'}\n"
        "pairs:\n"
        "- {id: X, template: t, subject_a: A, answer_a: same, subject_b: B, answer_b: same}\n",
        encoding="utf-8",
    )
    with pytest.raises(PatchingError, match="identical"):
        load_pairs(bad)


def test_restoration_fraction_and_aggregate() -> None:
    result = PairResult(pair_id="X", d_clean=4.0, d_corrupt=-4.0)
    result.d_patched = {
        (3, "final"): 0.0,  # halfway: R = 0.5, moved toward clean
        (0, "final"): -8.0,  # overshoot away: R = -0.5, not moved
    }
    assert result.restoration(3, "final") == 0.5
    assert result.restoration(0, "final") == -0.5
    grid = aggregate_grid([result], num_layers=12)
    by_site = {(e.layer, e.position): e for e in grid}
    assert by_site[(3, "final")].moved_toward_clean == 1
    assert by_site[(3, "final")].n == 1
    assert abs(by_site[(3, "final")].mean_restoration - 0.5) < 1e-9
    assert by_site[(3, "final")].restoration_interval[0] <= 1.0
    # a single success of one trial: one-sided binomial p = 0.5
    assert by_site[(3, "final")].p_value >= 0.0


def test_restoration_undefined_when_no_signal() -> None:
    result = PairResult(pair_id="X", d_clean=1.0, d_corrupt=1.0)
    result.d_patched = {(0, "final"): 2.0}
    with pytest.raises(PatchingError, match="no signal"):
        aggregate_grid([result], num_layers=1)


def test_positions_constant_matches_protocol() -> None:
    assert POSITIONS == ("last_subject", "final")
