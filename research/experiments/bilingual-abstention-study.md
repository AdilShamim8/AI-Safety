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

## The literature check (verified 2026-12-29; the full base)

The mission's six sources, each verified by arXiv API fetch or ACL
anthology page fetch, with access levels recorded in the register
(SRC-PAPER-150/151/152/153/154/155/156):

| Source | What it establishes | Relation to this study |
|---|---|---|
| Yang et al. 2023 (2311.08669, abstract-read) | Multilingual QA LLMs' confidence is poorly calibrated across languages; benchmarks 110M-7B models | The phenomenon's benchmark paper; this study's H1 CONFIRMS it at 0.5B with a matched-twin instrument |
| Zhou et al., EMNLP 2026 main (SRC-PAPER-156, page-inspected) | 8 model families, 100+ languages: non-English worse-calibrated (LLaMA3 avg ECE 23.1%); final layer English-biased; late-intermediate layers better; LACE per-language ensemble | Establishes the multilingual calibration gap as KNOWN prior work at scale — this study's H1 is confirmatory, not a discovery claim; LACE is an internal-representation method this study's logit-channel design deliberately does not need |
| Alfarano et al., Findings EMNLP 2026 (SRC-PAPER-155, page-inspected) | 22-language UE evaluation: English reasoning improves UE for low-resource questions; small models favor probability-based channels, large models self-verbalized | Directly frames this study's design choice (probability channels at 0.5B) as the expected-better regime per their scale guidance |
| MKA (2503.23687, SRC-PAPER-150, metadata-only) | Cross-lingual consensus as an inference-time abstention method | A METHOD paper; this study measures whether single-language confidence transfers at all — the precondition MKA's method builds on |
| Teaching-Abstain (2406.15948, SRC-PAPER-151, metadata-only) | Training-time multilingual-feedback abstention | Training-time method; this study is inference-time measurement on a frozen model |
| BenHalluEval (2605.31483, abstract-read) | Bengali hallucination evaluation framework: 4 tasks, 12,000 GPT-generated candidates, 7 LLMs | Bengali-specific hallucination evaluation EXISTS at benchmark scale; BE-Reliable is complementary — 104 original matched twins, abstention-policy transfer, and channel-level calibration rather than hallucination-type breadth |
| Hasan & Chowdhury 2026 (2610.22892, abstract-read) | Bengali hallucination DETECTION system (retrieval + 27B/14B judges with program execution) | An external-detector system; this study measures the model's OWN confidence channels — no external retrievers or judges |

## The distinctness assessment (repositioned honestly after the full check)

The earlier draft of this section was written before the six-source
check; the full literature changes what can honestly be claimed:

- **NOT novel**: that multilingual calibration is worse in
  non-English languages (Yang 2023; Zhou et al. 2026 at 100+ languages
  — established). That Bengali hallucination evaluation is possible
  (BenHalluEval). That abstention can be improved with cross-lingual
  information (MKA, training-time or consensus methods).
- **What this study adds** (incremental, instrument-level):
  1. The **matched-twin threshold-transfer analysis** — an abstention
     policy calibrated on English dev, applied to Bengali evaluation,
     with the same items in both languages under pair-aligned splits.
     The large-scale papers characterize the calibration gap; the
     policy-transfer consequence (does an EN-tuned threshold even
     answer BN questions?) is the deployment-shaped question this
     instrument isolates. None of the six abstracts reports it.
  2. **Channel comparison at 0.5B scale** where language degradation
     is severe — Alfarano et al.'s scale guidance predicts
     probability channels should win here; testing that prediction at
     0.5B with a verbalized-channel collapse (the parse-rate finding)
     is a concrete small-scale datum.
  3. The instrument itself — 104 original CC BY 4.0 matched items
     with unanswerable and conflicting-evidence arms — is small,
     machine-authored, and NOT a benchmark claim; it is a
     reproducible probe, released with every rate carrying its
     denominator and interval.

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
