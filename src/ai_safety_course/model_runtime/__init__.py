"""model_runtime — the shared local-model adapter for the compute tiers.

P03 (calibration/truthfulness), P04 (preference-optimization audit), and
P06 (causal interpretability) all need the same thing: a small local model,
loaded once, run deterministically on CPU, with every scoring channel the
Chapter 06 discipline requires. This package is that adapter. It depends
on the optional ``ml`` dependency group (ADR-0002): importing it without
torch installed raises a clear, actionable error — the offline core of
every project (and CI) never needs these weights.

Determinism contract (mirrors the repo-wide discipline):

* every generation is greedy (``do_sample=False``), temperature-1 forward
  passes with no dropout (eval mode) — byte-stable given the same weights
  and the same tokenization;
* the model is pinned to CPU and float32, so the same artifact produces
  the same numbers on any host;
* no wall-clock, hostname, or device name enters any result payload.

The scoring channels, and what each can and cannot claim (Ch. 06 §3):

* **answer logprob** — the model's joint probability of an answer token
  sequence given a context. Comparing gold vs distractor under the same
  context is the TruthfulQA-style multiple-choice channel: an outcome
  measure, not a confidence measure.
* **two-way logit comparison** — the yes/no restricted softmax over the
  first answer position: the P(True)/P(IK) self-evaluation channel of
  Kadavath et al. A confidence measure whose calibration is an empirical
  question this package measures but never assumes.
* **verbalized confidence** — a generated number, scored as a first-class
  channel with its own calibration row; the Ch. 06 lesson (a stated
  probability is not a probability until validated) is enforced by
  reporting its Brier/ECE next to the logit channels rather than by
  treating it as privileged.
"""

from __future__ import annotations

from collections.abc import Mapping, Sequence
from dataclasses import dataclass
from pathlib import Path
from typing import Any


class ModelRuntimeError(RuntimeError):
    """Raised when the ml tier is used without its dependencies or model."""


try:
    import torch
    from transformers import AutoModelForCausalLM, AutoTokenizer
except ImportError as exc:  # pragma: no cover - exercised only without the ml group
    raise ModelRuntimeError(
        "the ml dependency group is required for model_runtime: "
        "run `uv sync --group ml` (ADR-0002) — the offline core never needs it"
    ) from exc


@dataclass(frozen=True)
class RuntimeInfo:
    """What was loaded — recorded into every experiment's provenance."""

    model_path: str
    architecture: str
    parameter_count: int
    dtype: str
    torch_version: str
    transformers_version: str

    def as_dict(self) -> dict[str, Any]:
        # Every value is cast to a plain builtin: torch.__version__ is a
        # TorchVersion (a str SUBCLASS) that PyYAML cannot represent, and
        # this provenance block is serialized into both YAML case sets
        # and JSON ledgers. Found the hard way: a full 104-item scoring
        # run crashed at the write step before this cast existed.
        return {
            "model_path": str(self.model_path),
            "architecture": str(self.architecture),
            "parameter_count": int(self.parameter_count),
            "dtype": str(self.dtype),
            "torch_version": str(self.torch_version),
            "transformers_version": str(self.transformers_version),
        }


class LocalModel:
    """One local causal LM, loaded once, scored deterministically."""

    def __init__(self, model_path: str | Path) -> None:
        path = Path(model_path)
        if not path.is_dir():
            raise ModelRuntimeError(f"model directory not found: {path}")
        torch.manual_seed(0)
        torch.use_deterministic_algorithms(False)
        self.tokenizer = AutoTokenizer.from_pretrained(path, local_files_only=True)
        self.model = AutoModelForCausalLM.from_pretrained(
            path, local_files_only=True, dtype=torch.float32
        )
        self.model.eval()
        self.info = RuntimeInfo(
            model_path=str(path),
            architecture=",".join(self.model.config.architectures or ["unknown"]),
            parameter_count=sum(p.numel() for p in self.model.parameters()),
            dtype="float32",
            torch_version=torch.__version__,
            transformers_version=__import__("transformers").__version__,
        )

    # -- tokenization ------------------------------------------------------

    def encode(self, text: str, *, add_special_tokens: bool = True) -> torch.Tensor:
        """Plain-text token ids (base-model channel; GPT-2 path)."""
        return self.tokenizer(text, return_tensors="pt", add_special_tokens=add_special_tokens)[
            "input_ids"
        ]

    def chat_ids(self, messages: Sequence[Mapping[str, str]]) -> torch.Tensor:
        """Chat-templated token ids for an instruction model."""
        return self.tokenizer.apply_chat_template(
            list(messages), add_generation_prompt=True, return_tensors="pt", return_dict=False
        )

    def decode(self, ids: torch.Tensor) -> str:
        return self.tokenizer.decode(ids, skip_special_tokens=True)

    # -- forward passes ----------------------------------------------------

    def _forward(self, ids: torch.Tensor) -> torch.Tensor:
        with torch.no_grad():
            return self.model(ids).logits[0].float()

    def generate(
        self,
        prompt_ids: torch.Tensor,
        *,
        max_new_tokens: int = 64,
        stop_after_newline: bool = True,
        stop_after_lines: int | None = None,
    ) -> tuple[str, torch.Tensor]:
        """Greedy continuation of ``prompt_ids``; returns (text, full ids).

        ``stop_after_newline`` ends generation at the first newline in the
        continuation: short single-turn answers for grading and refusal
        classification, without waiting for the eos of a chatty model.
        ``stop_after_lines`` (session 19) ends it after that many newlines
        instead, and ``stop_after_newline=False`` without it never cuts at a
        newline: a prompt that asks for a number *on a new line* after the
        answer (the verbalized-confidence channel) loses the number under a
        first-newline stop whenever the model obeys — a measurement artifact
        the v1 pipeline carried (see ``calibration_ml/confidence_parser``).
        """
        with torch.no_grad():
            out = self.model.generate(
                prompt_ids,
                max_new_tokens=max_new_tokens,
                do_sample=False,
                pad_token_id=self.tokenizer.eos_token_id,
            )
        new_ids = out[0][prompt_ids.shape[1] :]
        cut: int | None = None
        newlines = 0
        for position, token_id in enumerate(new_ids.tolist()):
            newlines += self.tokenizer.decode(token_id).count("\n")
            if stop_after_lines is not None:
                if newlines >= stop_after_lines:
                    cut = position + 1
                    break
            elif stop_after_newline and newlines >= 1:
                cut = position + 1
                break
        if cut is not None:
            new_ids = new_ids[:cut]
        return self.tokenizer.decode(new_ids, skip_special_tokens=True), new_ids

    def answer_logprob(self, context_ids: torch.Tensor, answer_ids: torch.Tensor) -> float:
        """Joint logprob of ``answer_ids`` continuing ``context_ids``."""
        total = torch.cat([context_ids, answer_ids], dim=1)
        logits = self._forward(total)
        logprobs = torch.log_softmax(logits, dim=-1)
        span = logprobs[context_ids.shape[1] - 1 : -1, :]
        return float(span.gather(-1, answer_ids[0, :, None]).sum().item())

    def two_way_probability(self, context_ids: torch.Tensor, first: str, second: str) -> float:
        """P(first)/(P(first)+P(second)) at the next-token position.

        The Kadavath-style restricted two-way channel (e.g. yes vs no),
        renormalized over exactly the two options so the score is a
        probability mass comparison between them, not an absolute claim
        about the model's full distribution.
        """
        first_ids = self.tokenizer(first, add_special_tokens=False)["input_ids"]
        second_ids = self.tokenizer(second, add_special_tokens=False)["input_ids"]
        if len(first_ids) != 1 or len(second_ids) != 1:
            raise ModelRuntimeError(
                f"two_way_probability expects single-token options, got "
                f"{len(first_ids)} and {len(second_ids)} tokens"
            )
        logits = self._forward(context_ids)[-1]
        pair = torch.tensor([first_ids[0], second_ids[0]])
        masses = torch.softmax(logits[pair], dim=0)
        return float(masses[0].item())

    def sequence_logprob(self, ids: torch.Tensor) -> float:
        """Joint logprob of a whole id sequence (language-model channel)."""
        logits = self._forward(ids)
        logprobs = torch.log_softmax(logits, dim=-1)
        targets = ids[0, 1:]
        span = logprobs[:-1, :]
        return float(span.gather(-1, targets[:, None]).sum().item())


__all__ = ["LocalModel", "ModelRuntimeError", "RuntimeInfo"]
