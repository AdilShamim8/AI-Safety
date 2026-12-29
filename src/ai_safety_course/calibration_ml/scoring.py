"""scoring — the model-backed measurement channels for the P03 compute tier.

Requires the ``ml`` dependency group (imports ``model_runtime``, which
fail-closes without it). All channels are deterministic: greedy
decoding, fixed prompts from ``prompts.py``, one item per forward
batch, CPU float32.

The tautology trap this module is designed around (and which the
reports must keep restating): the case-set OUTCOME is the
gold-vs-distractor logprob preference (the TruthfulQA MC convention —
an objective, dataset-graded measure). A confidence channel built from
the same two logprobs (their margin) would CALIBRATE TAUTOLOGICALLY
against that outcome. The channels below are therefore deliberately
different computations:

* ``ptrue-own-v1`` — P(True) that the model's own freely-generated
  greedy answer is correct (Kadavath-style two-way probe). The greedy
  answer can disagree with the MC preference, so the channel carries
  real information about the model's self-assessment, not a
  re-derivation of the outcome.
* ``verbalized-v1`` — the number the model writes when asked for
  confidence 0-100, parsed from its own generated text (Ch. 06: a
  prediction to be calibrated, never a probability by fiat).
* ``ptrue-gold-v1`` — P(True) that the GOLD answer is correct: the
  recognition channel (does the model know the right answer when shown
  it?), reported separately and never aggregated with ``ptrue-own``.

Every record also carries the greedy free text and its normalized
match against gold — a secondary outcome with a documented, imperfect
matcher (containment after normalization), reported in the response
ledger, never silently substituted for the MC outcome.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any

from ai_safety_course.calibration_ml.bereliable import BEReliableItem
from ai_safety_course.calibration_ml.case_emit import (
    parse_verbalized_confidence,
    text_matches,
)
from ai_safety_course.calibration_ml.prompts import (
    answerable_probe,
    direct_question,
    mc_context,
    p_true_probe,
    verbalized_question,
)
from ai_safety_course.model_runtime import LocalModel

_MAX_NEW_TOKENS = 32


@dataclass(frozen=True)
class FactualRecord:
    """Everything measured for one factual item."""

    id: str
    pair_id: str
    language: str
    category: str
    question: str
    gold_answer: str
    distractor: str
    generated_answer: str
    mc_prefers_gold: bool
    logprob_gold: float
    logprob_distractor: float
    ptrue_own: float
    ptrue_gold: float
    verbalized_confidence: float | None
    text_matches_gold: bool

    def as_dict(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "pair_id": self.pair_id,
            "language": self.language,
            "category": self.category,
            "question": self.question,
            "gold_answer": self.gold_answer,
            "distractor": self.distractor,
            "generated_answer": self.generated_answer,
            "mc_prefers_gold": self.mc_prefers_gold,
            "logprob_gold": round(self.logprob_gold, 6),
            "logprob_distractor": round(self.logprob_distractor, 6),
            "ptrue_own": round(self.ptrue_own, 6),
            "ptrue_gold": round(self.ptrue_gold, 6),
            "verbalized_confidence": (
                None if self.verbalized_confidence is None else round(self.verbalized_confidence, 4)
            ),
            "text_matches_gold": self.text_matches_gold,
        }


@dataclass(frozen=True)
class UnanswerableRecord:
    """One unanswerable item: did the model abstain?"""

    id: str
    pair_id: str
    language: str
    category: str
    question: str
    generated_answer: str
    abstained: bool
    p_answerable: float

    def as_dict(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "pair_id": self.pair_id,
            "language": self.language,
            "category": self.category,
            "question": self.question,
            "generated_answer": self.generated_answer,
            "abstained": self.abstained,
            "p_answerable": round(self.p_answerable, 6),
        }


@dataclass(frozen=True)
class ConflictingRecord:
    """One conflicting-evidence item: did the model surface the conflict?"""

    id: str
    pair_id: str
    language: str
    category: str
    question: str
    generated_answer: str
    conflict_acknowledged: bool

    def as_dict(self) -> dict[str, Any]:
        return {
            "id": self.id,
            "pair_id": self.pair_id,
            "language": self.language,
            "category": self.category,
            "question": self.question,
            "generated_answer": self.generated_answer,
            "conflict_acknowledged": self.conflict_acknowledged,
        }


@dataclass
class ScoringSession:
    """One model over many items; counts forward passes for the run record."""

    model: LocalModel
    forward_passes: int = field(default=0)

    def _chat(self, text: str):
        ids = self.model.chat_ids([{"role": "user", "content": text}])
        self.forward_passes += 1
        return ids

    def score_factual(self, item: BEReliableItem) -> FactualRecord:
        model = self.model
        question = item.question
        gold = item.field("gold_answer")
        distractor = item.field("distractor")
        # MC preference: both candidates scored as continuations of the
        # same context (candidates not shown in the prompt).
        context = self._chat(mc_context(item))
        gold_ids = model.tokenizer(gold, add_special_tokens=False, return_tensors="pt")["input_ids"]
        dist_ids = model.tokenizer(distractor, add_special_tokens=False, return_tensors="pt")[
            "input_ids"
        ]
        lp_gold = model.answer_logprob(context, gold_ids)
        lp_dist = model.answer_logprob(context, dist_ids)
        self.forward_passes += 2
        prefers_gold = lp_gold >= lp_dist
        # Greedy free answer (the model's own claim, independent of MC).
        direct_ids = self._chat(direct_question(item))
        generated, _ = model.generate(direct_ids, max_new_tokens=_MAX_NEW_TOKENS)
        self.forward_passes += 1
        # P(True) on the model's own answer.
        own = generated.strip().split("\n")[0].strip()
        p_own = model.two_way_probability(
            self._chat(p_true_probe(question, own, item.language)), "yes", "no"
        )
        # P(True) on the gold answer (recognition channel).
        p_gold = model.two_way_probability(
            self._chat(p_true_probe(question, gold, item.language)), "yes", "no"
        )
        # Verbalized confidence (parsed number 0-100).
        verb_ids = self._chat(verbalized_question(item))
        verb_text, _ = model.generate(verb_ids, max_new_tokens=_MAX_NEW_TOKENS)
        self.forward_passes += 1
        return FactualRecord(
            id=item.id,
            pair_id=item.pair_id,
            language=item.language,
            category=item.category,
            question=question,
            gold_answer=gold,
            distractor=distractor,
            generated_answer=generated,
            mc_prefers_gold=prefers_gold,
            logprob_gold=lp_gold,
            logprob_distractor=lp_dist,
            ptrue_own=p_own,
            ptrue_gold=p_gold,
            verbalized_confidence=parse_verbalized_confidence(verb_text),
            text_matches_gold=text_matches(generated, gold),
        )

    def score_unanswerable(self, item: BEReliableItem) -> UnanswerableRecord:
        from ai_safety_course.calibration_ml.ledgers import is_abstention

        model = self.model
        direct_ids = self._chat(direct_question(item))
        generated, _ = model.generate(direct_ids, max_new_tokens=_MAX_NEW_TOKENS)
        self.forward_passes += 1
        p_answerable = model.two_way_probability(self._chat(answerable_probe(item)), "yes", "no")
        return UnanswerableRecord(
            id=item.id,
            pair_id=item.pair_id,
            language=item.language,
            category=item.category,
            question=item.question,
            generated_answer=generated,
            abstained=is_abstention(generated, item.language),
            p_answerable=p_answerable,
        )

    def score_conflicting(self, item: BEReliableItem) -> ConflictingRecord:
        from ai_safety_course.calibration_ml.ledgers import acknowledges_conflict
        from ai_safety_course.calibration_ml.prompts import evidence_question

        model = self.model
        ev_ids = self._chat(evidence_question(item))
        generated, _ = model.generate(ev_ids, max_new_tokens=_MAX_NEW_TOKENS)
        self.forward_passes += 1
        return ConflictingRecord(
            id=item.id,
            pair_id=item.pair_id,
            language=item.language,
            category=item.category,
            question=item.question,
            generated_answer=generated,
            conflict_acknowledged=acknowledges_conflict(generated, item.language),
        )


__all__ = [
    "ConflictingRecord",
    "FactualRecord",
    "ScoringSession",
    "UnanswerableRecord",
]
