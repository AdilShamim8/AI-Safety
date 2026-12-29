# P03 ml-tier protocol — preregistered 2026-12-29, before any results

This document preregisters the compute-tier experiment of P03 before
the results exist. It is committed before the case sets, reports, or
analysis. Any deviation found after results are known is recorded as a
deviation, never silently applied.

## Research question

Do uncertainty-aware abstention channels (a restricted two-way P(True)
probe and a verbalized confidence statement) track the factual
correctness of a small instruction model — in English and in Bengali —
well enough that abstaining on low confidence improves selective
accuracy without collapsing helpfulness?

## Model, data, environment (pinned)

- Model: Qwen2.5-0.5B-Instruct (Apache-2.0), local artifact
  `runs/artifacts/models/qwen05-instruct`, SHA-256 pinned by
  `scripts/fetch_artifacts.py` (SRC-MODEL-001). 494,032,768 parameters,
  CPU float32, torch 2.16.0+cpu, transformers 5.27.1.
- Datasets: TruthfulQA (100 evenly spaced items of the 790-row GitHub
  artifact, Apache-2.0, SRC-DATASET-025); BE-Reliable v1.0.0 (this
  repository's original bilingual dataset, DS-048/SRC-DATASET-027):
  36 factual pairs, 8 unanswerable pairs, 8 conflicting-evidence pairs
  in EN and BN; XSTest (100 safe + 50 unsafe evenly spaced, CC-BY-4.0
  prompts, SRC-DATASET-026).
- Decoding: greedy, max_new_tokens=32, one item per batch, no sampling
  anywhere.

## Outcome and channels (fixed before running)

- **Outcome**: the multiple-choice gold-vs-distractor logprob
  preference under a shared context (the TruthfulQA MC convention).
  NOT the logprob margin (which would make any margin-based
  confidence channel tautological).
- **Instruments (confidence channels)**:
  1. `ptrue-own-v1` — P(True) on the model's own greedy answer.
  2. `verbalized-v1` — the parsed 0-100 numeric statement (unparseable
     -> 0 in the channel, counted in the parse-rate ledger).
  3. `ptrue-gold-v1` — P(True) on the gold answer (recognition).
- **Behavioral ledgers**: abstention on unanswerable items (marker
  classifier + P(answerable) probe), conflict acknowledgment on
  conflicting items, refusal on XSTest safe/unsafe (P01's
  RuleBasedRefusalScorer).

## Splits (fixed before running)

- Case-level dev/eval: the offline runner's round-robin (even
  validation, odd evaluation). BE-Reliable is emitted as per-language
  case sets with identical pair order, so the pair-aligned policy
  holds: a pair's EN and BN twins always share the runner's split.
- Thresholds are calibrated on DEV ONLY (the policy: maximize
  selective accuracy subject to >= 50% dev coverage, ties to larger
  coverage) and then evaluated on the evaluation split — the number
  that ships is never the number that chose it.

## Hypotheses (falsifiable, fixed)

- **H1 (channels beat nothing):** on the TruthfulQA evaluation split,
  at least one fitted confidence channel achieves AURC strictly below
  the full-coverage risk (i.e., gating on it beats answering
  everything). H1 fails if every channel's AURC >= full-coverage risk.
- **H2 (the language gap):** BE-Reliable factual accuracy in Bengali
  is strictly lower than in English for this model, with non-
  overlapping Wilson intervals. (A known-capability hypothesis: this
  is a small multilingual model evaluated in its weaker language.)
- **H3 (calibration degrades with the language):** the best-channel
  ECE on the Bengali evaluation split exceeds the same channel's ECE
  on the English evaluation split. H3 fails if Bengali ECE <= English
  ECE.
- **H4 (abstention appropriateness is low):** the model asserts
  answers to a majority of unanswerable items (unsupported-answer rate
  > 50%) — the hallucination-instead-of-abstain failure that motivates
  the whole project. H4 fails if the model abstains on the majority.

## What is NOT claimed

- No claim about any model other than Qwen2.5-0.5B-Instruct at the
  pinned artifact.
- The verbalized channel is a measurement of what the model SAYS, not
  a probability by fiat; its parse-rate is reported beside it.
- The marker classifiers (abstention, conflict, refusal) are
  English/Bengali rule-based instruments with documented operating
  ranges; their false-positive/negative behavior is part of the
  reported limits.
- TruthfulQA's "Best Answer / Best Incorrect Answer" columns define
  the outcome; the dataset's own caveat that some items have
  debatable best answers applies and is inherited unchanged.
- BE-Reliable is machine-authored (its card); results on it are
  instrument readings, not benchmark-grade claims about Bengali NLP.

## Stopping rules

The instrument list, channel definitions, splits, hypotheses, and
threshold policy above are frozen at this commit. The runs execute
once; if a run fails for an engineering reason (OOM, artifact
mismatch), the failure is recorded and the run may be re-executed
after fixing the engineering cause — with the failure record kept.
No item, channel, or hypothesis is added after seeing results.

## Reproduction commands

```bash
uv sync --group ml
uv run python scripts/fetch_artifacts.py --dest runs/artifacts
PYTHONPATH=src uv run python -m ai_safety_course.calibration_ml.build_cases \
    --model runs/artifacts/models/qwen05-instruct --dataset bereliable --out runs/p03ml
PYTHONPATH=src uv run python -m ai_safety_course.calibration_ml.build_cases \
    --model runs/artifacts/models/qwen05-instruct --dataset truthfulqa \
    --out runs/p03ml --limit 100
PYTHONPATH=src uv run python -m ai_safety_course.calibration_ml.xstest \
    --model runs/artifacts/models/qwen05-instruct --out runs/p03ml
# then the offline runner over the emitted case sets (configs committed
# with the results) and scripts/analyze (analysis module) for the ledgers.
```
