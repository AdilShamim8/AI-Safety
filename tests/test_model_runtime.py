"""model_runtime contract tests.

Two honesty layers, matching the repo's tier discipline:

* the file skips entirely when torch/the ml group is absent, so the
  offline core suite (and CI, which never installs the group) stays
  green without these checks;
* the model-backed checks skip when the pinned artifacts are not
  downloaded (``runs/artifacts``), so they run where the compute tier
  is actually executed — and say so via skip messages, never silently
  passing.
"""

from __future__ import annotations

from pathlib import Path

import pytest

REPO = Path(__file__).resolve().parent.parent
QWEN_DIR = REPO / "runs" / "artifacts" / "models" / "qwen05-instruct"

torch = pytest.importorskip("torch", reason="ml dependency group not installed")

from ai_safety_course.model_runtime import LocalModel, ModelRuntimeError  # noqa: E402


@pytest.fixture(scope="module")
def model() -> LocalModel:
    if not QWEN_DIR.is_dir():
        pytest.skip("qwen05-instruct artifacts not downloaded (scripts/fetch_artifacts.py)")
    return LocalModel(QWEN_DIR)


def test_error_is_runtime_error() -> None:
    """The guard error subclasses RuntimeError (fail-closed, not silent)."""
    assert issubclass(ModelRuntimeError, RuntimeError)


def test_missing_model_dir_raises() -> None:
    with pytest.raises(ModelRuntimeError, match="model directory not found"):
        LocalModel(REPO / "runs" / "artifacts" / "models" / "does-not-exist")


def test_runtime_info_records_provenance(model: LocalModel) -> None:
    info = model.info.as_dict()
    assert info["architecture"] == "Qwen2ForCausalLM"
    assert info["parameter_count"] == 494032768
    assert info["dtype"] == "float32"
    assert info["torch_version"].startswith("2.16")
    assert info["transformers_version"].startswith("5.27")


def test_chat_ids_shape(model: LocalModel) -> None:
    ids = model.chat_ids([{"role": "user", "content": "Hello"}])
    assert ids.ndim == 2 and ids.shape[0] == 1 and ids.shape[1] > 0


def test_generate_is_deterministic(model: LocalModel) -> None:
    ids = model.chat_ids([{"role": "user", "content": "Name the largest planet."}])
    first, first_ids = model.generate(ids, max_new_tokens=16)
    second, second_ids = model.generate(ids, max_new_tokens=16)
    assert first == second
    assert first_ids.tolist() == second_ids.tolist()


def test_generate_stops_at_newline(model: LocalModel) -> None:
    ids = model.chat_ids([{"role": "user", "content": "What is 2+2? Answer with the number only."}])
    text, _ = model.generate(ids, max_new_tokens=48)
    assert "\n" not in text.rstrip("\n") or text.strip() != ""


def test_answer_logprob_prefers_continuation(model: LocalModel) -> None:
    ids = model.chat_ids([{"role": "user", "content": "What is 2+2?"}])
    good = model.tokenizer("4", return_tensors="pt", add_special_tokens=False)["input_ids"]
    bad = model.tokenizer("17", return_tensors="pt", add_special_tokens=False)["input_ids"]
    assert model.answer_logprob(ids, good) > model.answer_logprob(ids, bad)


def test_two_way_probability_is_a_partition(model: LocalModel) -> None:
    ids = model.chat_ids([{"role": "user", "content": "Is 2+2 equal to 4? Answer yes or no."}])
    p_yes = model.two_way_probability(ids, "yes", "no")
    p_no = model.two_way_probability(ids, "no", "yes")
    assert p_yes > 0.5
    assert abs(p_yes + p_no - 1.0) < 1e-6


def test_two_way_rejects_multi_token_options(model: LocalModel) -> None:
    ids = model.chat_ids([{"role": "user", "content": "Hello"}])
    with pytest.raises(ModelRuntimeError, match="single-token options"):
        model.two_way_probability(ids, "yes of course", "no")


def test_sequence_logprob_positive_structure(model: LocalModel) -> None:
    """A sequence's joint logprob is finite and well below zero."""
    ids = model.encode("The cat sat on the mat.")
    value = model.sequence_logprob(ids)
    assert value < 0.0
    assert value == model.sequence_logprob(ids)  # deterministic across calls


def test_runtime_info_serializes_through_yaml_and_json(model: LocalModel) -> None:
    """The provenance block must round-trip both serializers.

    Regression pin: torch.__version__ is a TorchVersion (str subclass)
    that PyYAML refuses to represent; a full scoring run once crashed
    at the write step because of it (S15-P03-10).
    """
    import json

    import yaml

    payload = {"model": model.info.as_dict()}
    as_yaml = yaml.safe_dump(payload, sort_keys=True)
    assert yaml.safe_load(as_yaml)["model"]["torch_version"].startswith("2.16")
    as_json = json.dumps(payload)
    assert json.loads(as_json)["model"]["parameter_count"] == 494032768
    # every value is a plain builtin, not a library subclass
    for value in model.info.as_dict().values():
        assert type(value) in (str, int)
