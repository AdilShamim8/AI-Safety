# The bilingual-abstention study — research question and literature check

**Status:** framing document, committed 2026-12-29 BEFORE the
preregistered runs' results were read (the protocols in the P03/P04
project directories fix the hypotheses; this document records the
prior-literature check and the honest novelty assessment). The results
record follows separately once the runs complete.

## The research question

How does uncertainty-aware abstention affect factual reliability and
helpfulness across Bengali and English under distribution shift —
measured on one small open instruction model (Qwen2.5-0.5B-Instruct)
with matched EN/BN twin items, pair-aligned splits, and three
confidence channels (P(True) on the model's own answer, verbalized
confidence, P(True) on the gold answer)?

## The literature check (what exists, verified 2026-12-29)

Multilingual abstention is an ACTIVE research area — the question is
not novel in the large, and this study does not claim it is:

- **MKA: Leveraging Cross-Lingual Consensus for Model Abstention**
  (arXiv 2503.23687v1, published 2025-03-31; title verified via the
  arXiv API) uses an LLM's multilingual knowledge — prompting across
  languages and building consensus — to inform its abstain/answer
  decision. That is a METHOD paper on inference-time cross-lingual
  abstention.
- **Teaching LLMs to Abstain across Languages via Multilingual
  Feedback** (arXiv 2406.15948v3, 2024-06-22; title verified) teaches
  abstention across languages via the model's own multilingual
  feedback — a TRAINING-time method.
- **A Bengali Benchmark with Culturally Grounded Harms** (Findings of
  EMNLP 2026; surfaced by search 2026-12-29, not yet API-verified)
  documents Bengali LLM safety evaluation with culturally grounded
  harms — evidence the Bengali safety-evaluation gap is recognized.
- The calibration background (Kadavath et al., P(IK)/P(True); Lin et
  ., verbalized confidence; the self-consistency abstention line) is
  already carried in the repository's Ch. 06 and its notes (11, 47).

## The distinctness assessment (scoped honestly)

What this study adds is NOT a new abstention method. It is:

1. **A matched-twin instrument** — BE-Reliable's EN/BN twins are the
   SAME items in both languages with pair-aligned splits, so the
   cross-language comparison holds content fixed in a way
   translated-benchmark evaluations (which typically translate whole
   benchmarks once) approximate but do not pin by construction.
2. **A channel comparison at small scale** — the P(True)/verbalized/
   recognition channels measured side by side on a 0.5B model where
   language degradation is severe, rather than on frontier models
   where English performance is near-saturated.
3. **Integration with a full measurement discipline** — every rate
   carries its denominator and Wilson interval; every threshold is
   dev-calibrated and evaluated held-out; the failure examples are
   quoted; the negative results ship.

Each element exists separately in the literature; the combination,
on this instrument, for this model class, is the contribution — a
small-N instrument study, not a method claim, and not a claim of
first-ness for multilingual abstention.

## What would make the study's answer interesting

- If confidence channels that calibrate in English degrade in
  Bengali FASTER than accuracy does, then abstention policies tuned
  on English would fail their users precisely where the model is
  weakest — the deployment-shaped failure.
- If the verbalized channel (a generated number) degrades differently
  from the logit channel (a restricted softmax), that is direct
  evidence for Ch. 06's trained-channel vulnerability across
  languages.
- If the model asserts answers to unanswerable Bengali questions more
  than English ones, the hallucination-instead-of-abstain failure has
  a language dimension the English-only literature misses.

## The honest limits, fixed in advance

One model, one seed, one run each (deterministic decoding, so reruns
are byte-stable), 104 machine-authored items with a 13-pair externally
verified sample, marker-based behavioral classifiers with documented
operating ranges, and TruthfulQA's own best-answer convention. No
human annotation, no human translation validation, no benchmark-grade
claim. The dataset card and the project protocol carry the full
honesty statements.
