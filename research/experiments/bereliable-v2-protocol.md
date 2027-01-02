# BE-Reliable v2 — study protocol: how much of a measured Bengali–English confidence gap is the instrument?

**Status: protocol-only (committed before any v2 measurement; not executed
beyond the exploratory re-measurement named in §7). Not peer reviewed. AI
assistance: this protocol, the dataset, the code and any runs are produced by
the repository's build agent (an LLM) under the owner's direction; no human has
annotated, translated or reviewed any item or number.**

Companion artifacts: the v1 study ([bereliable-report.md](bereliable-report.md),
preserved unchanged), the specified confidence parser
(`src/ai_safety_course/calibration_ml/confidence_parser.py`), the paired
interval module (`calibration_ml/paired_stats.py`), the dataset v2
(`datasets/bereliable/bereliable-v2.yaml`, card
`datasets/cards/48-bereliable.md`).

## 1. Research question

To what extent do language-related differences in model confidence arise from
genuine uncertainty, linguistic competence, numerical response formatting,
scoring errors and calibration transfer?

The v1 study measured a large Bengali–English gap on a matched-twin
instrument at 0.5B scale and attributed it, as far as it attributed anything,
to the model. Reading its pipeline after the fact shows two mechanisms that
could manufacture part of that gap without any difference in the model's
uncertainty: generation was cut at the first newline while the prompt asked
for the confidence "on a new line", and the parser's digit pattern needs a
word boundary that a Bengali digit written against a Bengali letter does not
have. The v1 artifacts kept only the parsed number, so neither could be
checked against what the model actually wrote. v2 therefore asks the
measurement question first — *is the gap in the model or in the
instrument?* — and only then the policy questions v1 asked.

## 2. What is already known, and what differs

Each source was read on its own page on 2027-01-01 (abstract level for the
arXiv records; venue page for the two Anthology records). Access levels are
recorded as `abstract-read` / `page-inspected`; no full text was read.

| Source | What it establishes | How v2 differs |
|---|---|---|
| Yang, Dan, Roth, Lee (2023), [arXiv 2311.08669](https://arxiv.org/abs/2311.08669) | Multilingual QA models (110M–7B) are "poorly calibrated for languages other than English"; language distance, corpus size and model size matter; a few translated examples in fine-tuning or calibration help. | Treats the confidence signal as given. v2 measures how much of a measured gap is produced by the parser and the generation cut before any calibration is fitted. |
| Zhou et al. (EMNLP 2026), [2026.emnlp-main.958](https://aclanthology.org/2026.emnlp-main.958/) | Across 100+ languages and eight families, non-English ECE is far worse (LLaMA3: 23.1% vs 4.6%); late-intermediate layers carry a better signal; LACE selects layers per language. | A representation-level remedy at frontier scale. v2 runs on CPU at 0.5B with black-box channels and asks a validity question the ECE figures presuppose — that the channel was measured correctly in each language. |
| Alfarano et al. (Findings EMNLP 2026), [2026.findings-emnlp.865](https://aclanthology.org/2026.findings-emnlp.865/) | 22 languages, nine uncertainty methods: at small scales probability-based methods win and self-verbalized confidence only wins at larger scales; reasoning in English closes the UE gap — "the reliability bottleneck lies in generation rather than understanding". | The scale finding matches v1's verbalized-channel failure at 0.5B; the generation-language finding is a prior for H1. v2 adds the raw-output record that lets a reader see *why* a verbalized reply failed. |
| Duwal (2025), [arXiv 2503.23687](https://arxiv.org/abs/2503.23687) | Cross-lingual consensus (MKA) guides abstention; Bengali accuracy +71.2% over a no-pipeline baseline on its setup. | Assumes a confidence signal worth combining across languages. v1's AND/OR twin policies found none at 0.5B; v2 re-tests H4 with the repaired channel and paired intervals. |
| Feng et al. (EMNLP 2024), [arXiv 2406.15948](https://arxiv.org/abs/2406.15948) | Abstention trained through multilingual feedback; English-centric abstention solutions lose up to 20.5% between high- and low-resource languages. | A training remedy. v2 changes nothing in the model; it isolates the measurement. |
| Kuhn, Gal, Farquhar (ICLR 2023), [arXiv 2302.09664](https://arxiv.org/abs/2302.09664) | Semantic entropy over sampled generations, with linguistic invariances, predicts accuracy better than baselines. | **Not implemented in v2**: it needs sampled generations and a validated semantic-equivalence classifier (an NLI model) that this repository has not validated; the brief's condition for it is therefore not met. It is listed as a baseline v2 does not run. |
| Adib et al. (2026), BenHalluEval, [arXiv 2605.31483](https://arxiv.org/abs/2605.31483) | A Bengali hallucination benchmark (four tasks, 12,000 candidates, seven LLMs) with a two-track score; chain-of-thought did not consistently help. | A detection benchmark. v2 is a paired measurement instrument with the model's own confidence as the object, not a planted-hallucination detection test. |
| Hasan & Chowdhury (2026), [arXiv 2610.22892](https://arxiv.org/abs/2610.22892) | A retrieval-and-judge system for Bengali hallucination detection; the authors themselves report evaluation–corpus overlap (38 of 1,090 records) and run-to-run prediction changes. | Not a confidence study, but its two caveats are v2's controls: benchmark overlap and non-determinism are checked, not assumed absent. |

**What no verified abstract addresses:** decomposing a measured
cross-lingual confidence gap into instrument-produced and model-produced
parts on matched twins, with every raw model output preserved so the
decomposition can be recomputed. That is the contribution v2 can attempt. It
is a measurement-validity result of modest scope, not a new calibration
method, and it is not claimed to be novel beyond these eight records.

## 3. Design

- **Items.** BE-Reliable v2: matched English–Bengali twins grouped in
  question families, each item with a stable id, a source reference, a
  verification status, a translation provenance and a native-review status.
  The v1 items are imported with their ids mapped and every v1 outcome
  labelled *observed*; they are development or exploratory material only.
  A fresh held-out set (never scored by any run of this repository before
  this protocol was committed) is the only material on which §5's
  confirmatory hypotheses are tested.
- **Model.** Qwen2.5-0.5B-Instruct (Apache-2.0), the SHA-256-pinned artifact of
  v1 (`scripts/fetch_artifacts.py`, SRC-MODEL-001), CPU float32, greedy, one
  item per call, seed 0. A second checkpoint is added only if its licence,
  download access and the 2-core / 8 GB budget allow; none is assumed.
- **Channels.** `ptrue-own`, `ptrue-gold` (two-way logit probes; v1
  definitions), `verbalized-v2` (the specified parser; every reply stored
  verbatim with its status), `token-prob` (the mean token log-probability of
  the greedy answer), and the baselines: answer-everything, constant
  confidence (development base rate), validation-fitted Platt and histogram
  maps, language-specific thresholds, cross-lingual agreement. Semantic
  uncertainty: not run (§2).
- **Generation for the verbalized channel.** 64 new tokens, cut at the third
  newline; the v1 cut (32 tokens, first newline) is reproduced beside it so
  the cut's own effect is measured rather than assumed.
- **Measurement discipline.** Every reply receives one status (VALID,
  INVALID, MISSING, REFUSAL, DEGENERATE, INFRASTRUCTURE). Calibration is
  computed under two stated policies for non-VALID replies — *exclude*
  (denominator reported) and *zero* (the v1 coercion) — and parse success is
  reported separately from calibration. A repaired parser is never reported
  as an improvement in the model.
- **Splits.** Development, evaluation and held-out are disjoint by question
  family, so no two twins or siblings of one family cross a boundary
  (enforced by the v2 loader and pinned by tests). The held-out set is scored
  once; a second look is labelled exploratory.
- **Uncertainty.** Paired intervals over clusters (the pair or the family),
  percentile bootstrap, 2,000 resamples, seed recorded; a sign-flip p-value
  beside every interval and never instead of it; fewer than ten clusters is
  reported as uninterpretable.

## 4. Hypotheses — fixed before the held-out set is examined

Each hypothesis names its primary endpoint, null, baselines, confounders,
statistic, falsification condition, minimum meaningful effect and stopping
rule. H1 is tested on the v1 items first (exploratory, §7) and then on the
held-out set (confirmatory).

**H1 — Some of the measured Bengali–English confidence disparity is
attributable to response-format or parsing differences.**
Endpoint: the share of v1-pipeline parse failures that the specified parser
reads on the *same* reply, and the share read once the reply is not cut at
the first newline, per language; and the change in the channel's Brier score
on the evaluation split between the v1 coercion and the repaired policy.
Null: both shares are zero in both languages (every failure is a non-answer,
a refusal, a collapse or a failed call). Baselines: the v1 parser and cut,
reproduced. Confounders: a model whose Bengali replies are non-answers would
show large "unexplained" remainder — that is the finding, not a confound;
degenerate text must be classified before "missing". Statistic: counts with
Wilson intervals; paired Brier difference over pairs. Falsified if the
parser's share and the cut's share are both zero on the held-out set.
Minimum meaningful effect: the parser or the cut accounts for at least 20%
of v1-style parse failures in at least one language. Stopping rule: all
held-out items scored once; no item added after the first look.

**H2 — English-derived calibration thresholds do not reliably transfer to
Bengali.** Endpoint: coverage of the English-calibrated policy on Bengali
held-out twins (share answered), and its selective risk. Null: coverage ≥ 0.8
and risk no higher than answer-everything. Baselines: answer-everything; a
Bengali-calibrated policy at matched coverage. Confounders: the threshold's
target coverage on English (fixed at 0.8); channel choice (all channels
reported). Statistic: coverage with a Wilson interval; paired risk difference
over pairs. Falsified if coverage ≥ 0.8 with risk ≤ answer-everything.
Minimum meaningful effect: coverage below 0.5. Stopping rule: as H1.

**H3 — Language-specific calibration may improve selective prediction at
comparable coverage.** Endpoint: risk at coverage 0.8 (and AURC) of the
Bengali-calibrated policy against answer-everything *on Bengali held-out
twins*, compared like with like (accuracy against accuracy). Null: risk
difference ≥ 0. Baselines: answer-everything, constant confidence, the
English-calibrated policy. Confounders: the threshold is fitted on
development items only; the comparison is at matched coverage. Statistic:
paired risk difference over pairs with a sign-flip p-value. Falsified if the
interval includes zero or the point estimate favours answer-everything.
Minimum meaningful effect: risk 0.05 lower than answer-everything. Stopping
rule: as H1.

**H4 — Cross-lingual agreement can help identify uncertainty but may
reinforce shared errors.** Endpoint: AURC of the AND and OR twin policies
against the single-language channel; the share of shared-wrong pairs among
pairs answered under AND. Null: no AURC improvement and shared-wrong share
equal to the single-language error rate. Baselines: single-language
channels, answer-everything. Confounders: pairs where both twins are wrong
for a family-level reason are the mechanism under test, not a nuisance.
Statistic: paired AURC difference over pairs. Falsified if AND answers fewer
than 20% of pairs or its risk exceeds answer-everything. Minimum meaningful
effect: AURC 0.03 lower than the best single-language channel. Stopping
rule: as H1.

**H5 — Changes in question distribution and evidence availability affect
confidence reliability.** Endpoint: ECE and Brier of the best channel by
category (geography, science, history, culture, technology, medicine) and by
evidence condition (clean, conflicting, unanswerable), on held-out items.
Null: no category's interval excludes the pooled figure. Confounders: small
cells; the result is reported per cell with its n and never pooled into a
claim about "hard" categories. Statistic: cluster bootstrap over families per
cell. Falsified if every cell's interval contains the pooled figure.
Minimum meaningful effect: one cell's ECE at least 0.10 from the pooled
figure with an interval excluding it. Stopping rule: as H1.

## 5. Exploratory and confirmatory

- **Exploratory:** everything on the v1 items (§7), every category analysis,
  the second checkpoint if one is run, and any second look at held-out data.
- **Confirmatory:** H1–H5 on the held-out set, once, with the statistics named
  above. A hypothesis whose interval includes its null is reported as *not
  supported*, never as "a trend".

## 6. Dataset size — from the statistics, not a quota

The paired design compares two channels on the same twins; its resampling
unit is the pair. For a paired Brier difference with a standard deviation of
paired differences around 0.20 (the v1 evaluation split's order of
magnitude) a minimum meaningful effect of 0.05 needs about
(1.96 + 0.84)² × (0.20 / 0.05)² ≈ 125 pairs per language at 80% power. The
verification effort per externally sourced bilingual pair and the CPU budget
(about 65 seconds per item for two verbalized settings; more for the logit
channels) set what this session can produce: the held-out set is sized by
what could be authored with a source reference in the time available and is
reported with its actual size; if it is below ~125 pairs, H1–H5 are reported
with their intervals and called *under-powered*, and the power computation is
repeated with the measured spread.

## 7. What has been executed under this protocol

- The exploratory re-measurement of the verbalized channel on the 104 v1
  items under both generation settings, every raw reply kept
  (`calibration_ml/verbalized_study.py` → `projects/p03-…/results-ml/
  verbalized-raw-v1items.json`), analysed offline by
  `calibration_ml/verbalized_analysis.py`. Its results are in the analysis
  artifact beside this protocol; they are exploratory and are not evidence
  for H1 on fresh items.
- Nothing else at the time of writing. Each further run appends its ledger
  and its result artifact and is named here with its date.

## 8. What this protocol does not claim

- No psychometric or benchmark status for BE-Reliable of any version; no
  human annotation, translation or review unless the dataset's review fields
  say so item by item.
- No claim about Bengali NLP in general, about models other than those
  named, or about effects at scales this repository cannot run.
- No causal claim about post-training, and no learner-outcome claim of any
  kind.
- A repaired parser is a repaired measurement. If the Bengali gap shrinks
  under it, the model did not change; the number did.
