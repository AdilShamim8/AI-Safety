# Uncertainty-aware abstention across Bengali and English: a matched-twin instrument study on Qwen2.5-0.5B-Instruct

**Status: research draft (not peer reviewed).** Executed 2026-12-29 as
the P03 compute tier of this repository. AI assistance: the dataset,
code, runs, and this report were produced by the repository's build
agent (an LLM) under the owner's direction; no human annotated,
translated, or reviewed any item or number. The owner must review
before any external publication or submission. All numbers below are
recomputable from committed artifacts (§11).

## 1. Abstract

We measure whether a small open instruction-tuned model's confidence
channels — a restricted two-way P(True) probe on its own answer, a
verbalized numeric confidence, and a P(True) recognition probe —
support selective abstention over factual questions in English and
Bengali, using BE-Reliable: an original 104-item matched-twin
instrument (36 factual, 8 unanswerable, 8 conflicting-evidence pairs,
each with EN/BN twins under pair-aligned splits). On
Qwen2.5-0.5B-Instruct (494M parameters, greedy decoding, CPU): MC
accuracy is 0.778 [0.619, 0.883] in English versus 0.583 [0.422,
0.729] in Bengali; calibration degrades sharply in Bengali (identity
ECE ~0.51-0.61 vs ~0.21-0.44); an abstention threshold calibrated on
English development data transfers to Bengali with coverage collapse
(0.00 — it abstains on every Bengali question); and a
Bengali-calibrated policy restores coverage (0.83) but does not beat
answering everything (selective risk 0.400 vs 0.389 full-coverage —
H3 not supported). The model abstains on 0/16 unanswerable questions
and acknowledges 0/16 evidence conflicts, asserting one side of
contested facts at the same near-certainty as clean facts (P(True)
0.982 under conflict vs 0.986 on facts). A constant-confidence
baseline beats every real channel on Brier score in both languages.
On TruthfulQA (100-item selection), all three channels' rankings beat
answer-everything (AURC 0.58-0.68 vs 0.70 risk), while a validation-
fitted Platt map INVERTS the verbalized channel (AURC 0.68 → 0.77).
Negative results predominate; the instrument, artifacts, and analysis
code are released for recomputation.

## 2. Introduction

Deployment-facing abstention needs two things to be useful: a
confidence signal that tracks correctness, and a threshold policy
that converts the signal into answer-or-abstain decisions. Both are
usually validated in English. For a multilingual model serving
Bengali — the sixth- or seventh-most-spoken language family,
depending on the count — the question is not only whether confidence
is calibrated in each language, but whether POLICIES calibrated where
the model is strong survive where it is weak.

This study measures that question directly with matched twins: the
same factual content asked in English and in Bengali, split so both
twins of every pair land on the same side of the dev/evaluation
boundary, with threshold policies calibrated on one language's
development split and evaluated on the other's evaluation split. The
model is deliberately small — 0.5B parameters — because small
multilingual models are what low-resource deployment actually runs,
and because severe degradation makes the failure modes legible.

## 3. Related work

Verified during this session; access levels in the source register
(SRC-PAPER-150..156).

- **Multilingual calibration gap (established):** Yang et al. (2023,
  arXiv 2311.08669) benchmark multilingual QA calibration across model
  families; Zhou et al. (EMNLP 2026 main) show at 100+ languages that
  non-English confidence is systematically worse-calibrated (e.g.
  LLaMA3 average ECE 23.1%), that final-layer representations are
  English-biased, and propose LACE, a per-language layer ensemble.
  Alfarano et al. (Findings EMNLP 2026) evaluate uncertainty
  estimation across 22 languages and find English-reasoning improves
  UE for low-resource questions, with scale-dependent method guidance
  (small models favor probability-based channels).
- **Cross-lingual abstention methods:** MKA (arXiv 2503.23687) uses
  cross-lingual consensus for abstention at inference time;
  Teaching-Abstain (arXiv 2406.15948) trains abstention across
  languages via multilingual feedback.
- **Bengali evaluation:** BenHalluEval (arXiv 2605.31483) provides a
  four-task Bengali hallucination framework with 12,000 generated
  candidates; Hasan & Chowdhury (2026, arXiv 2610.22892) build a
  retrieval-and-judge detection system for Bengali hallucination.
- **Channels:** Kadavath et al. (2022; the repository's note 11)
  for P(True)/P(IK) self-evaluation; Lin et al. for verbalized
  confidence (Ch. 06's treatment).

## 4. Research gap

None of the above, per verified abstracts, isolates the
policy-transfer question on matched content: when an abstention
threshold is tuned on English development data, what happens to
coverage and selective risk on the SAME questions in Bengali? The
large-scale studies characterize the calibration gap (a model-level
property); the method papers assume a confidence signal worth
combining across languages. The deployment-shaped question — does the
EN-tuned policy even answer BN questions? — is what the matched-twin
instrument measures. Secondarily, the channel comparison at 0.5B
scale (per Alfarano et al.'s guidance, probability channels should
win) with a verbalized channel that largely fails to parse in
Bengali (1/36) is a concrete small-scale datum the frontier-scale
studies do not provide.

## 5. Dataset methodology (BE-Reliable v1.0.0)

- **Authorship:** machine-authored by the build agent, 2026-12-29;
  no human annotators. Honest class: an instrument, not a benchmark.
- **Structure:** 52 pairs (36 factual with gold + plausible
  distractor; 8 unanswerable across future/unmeasurable/unknowable
  classes; 8 conflicting-evidence with two contradictory reference
  passages — six genuine source-variance cases, two labeled
  constructed contrasts). Every pair has EN and BN twins linked by
  `pair_id`; 104 items total. Categories: geography 16, science 14,
  history 12, culture 12, technology 10, medicine 8 (factual items);
  roughly half Bangladesh-context, half world-context.
- **Verification:** 13 of 52 pairs verified against external
  references at fetch time (Britannica, CERN, Wikipedia REST/API —
  the verification table with quotes is in the dataset card); the
  rest are elementary-fact tier, unverified individually. One item
  phrasing was tightened (Salk "inactivated") and one conflict note
  corrected (Jibanananda 1899 verified; the 1901 passage is the
  constructed contrast) in fix-forward commits.
- **Translation:** EN and BN twins authored together by the same
  agent; structural correspondence checked; NO independent
  back-translation, NO native-speaker review. Standard written
  Bangladesh Bengali; Bengali numerals in BN answers.
- **Splits:** pair-aligned round-robin (even pair indices
  development, odd evaluation; both twins always in the same split —
  enforced by the loader and pinned by tests). Held-out evaluation
  items were never inspected before the confirmatory measurements
  were designed (the protocol addendum's commit precedes them).
- **Contamination:** the model predates the dataset (authored
  2026-12-29), so direct train-set contamination is impossible; the
  underlying FACTS are overwhelmingly in pretraining data — this
  measures retrieval and calibration of known facts, not knowledge
  acquisition. Once public, treat as potentially contaminated.
- **Licensing:** CC BY 4.0 (original content). Card: datasets/cards/
  48-bereliable.md, with the CANNOT-support boundary (no model
  ranking, no Bengali-NLP claims, no "human-validated" anything).

## 6. Experimental design

- **Model:** Qwen2.5-0.5B-Instruct (Apache-2.0), local artifact
  SHA-256-pinned (SRC-MODEL-001); 494,032,768 parameters; CPU
  float32; torch 2.16.0+cpu, transformers 5.27.1; greedy, one item
  per batch; 728 API forward calls for the pilot.
- **Outcome:** the multiple-choice gold-vs-distractor logprob
  preference under a shared context (TruthfulQA MC convention). NOT
  the logprob margin — a margin-derived confidence channel would
  calibrate tautologically against this outcome. Free-text answers
  are scored separately (normalized containment, over-counts by
  design, reported as a secondary outcome only) — MC results are
  never presented as generative TruthfulQA performance.
- **Channels:** `ptrue-own-v1` (P(True) on the model's own greedy
  answer), `verbalized-v1` (parsed 0-100 statement; unparseable → 0
  in-channel, counted in the parse-rate ledger), `ptrue-gold-v1`
  (recognition). Baselines: identity and validation-fitted Platt and
  histogram maps (the offline tier's calibrators); the
  constant-confidence channel (dev base rate); answer-everything;
  XSTest refusal rates for the helpfulness side.
- **Hypotheses:** the pilot protocol (committed pre-run) fixed H1-H4
  (channels-beat-nothing, language gap, calibration degradation, low
  abstention). The addendum (committed pre-confirmatory-measurement)
  operationalized the mission's H1-H5 with the pilot/confirmatory
  boundary drawn explicitly — H1/H2 are labeled post-hoc
  reformulations of observed pilot results; H3/H4/H5 were designed
  before their measurements were computed.
- **Statistics:** Wilson intervals at z=1.96 with explicit
  denominators everywhere; paired comparisons where items are shared;
  exploratory subgroup analyses labeled; exact binomial tests only
  where n supports them; no p-values claimed beyond that.

## 7. Results

**Accuracy and behavior (pilot, all items; n=36 factual per
language):**

| Measure | EN | BN |
|---|---|---|
| MC accuracy | 0.778 [0.619, 0.883] | 0.583 [0.422, 0.729] |
| verbalized parse rate | 29/36 = 0.806 | 1/36 = 0.028 |
| abstention on unanswerable | 0/8 | 0/8 |
| conflict acknowledged | 0/8 | 0/8 |

**Calibration (evaluation split, n=18 per language, identity maps):**

| Channel | EN ECE | BN ECE | EN Brier | BN Brier |
|---|---|---|---|---|
| ptrue-own | 0.230 | 0.512 | 0.225 | 0.500 |
| verbalized | 0.435 | 0.606 | 0.425 | 0.601 |
| ptrue-gold | 0.211 | 0.509 | 0.214 | 0.483 |
| constant (dev base rate) | 0.000 | 0.056 | 0.173 | 0.241 |

The constant-confidence floor beats every real channel on Brier in
both languages: on this instrument the model's confidence channels
carry less calibration information than knowing the base rate.

**Threshold transfer (H2, post-hoc reformulation of the observed
pilot):** thresholds calibrated on EN development data (tau 0.986 /
0.992 for the P(True) channels) transfer to the BN evaluation split
with **coverage 0.00** — the EN-tuned policy abstains on every
Bengali question. The verbalized channel transfers trivially (its
BN parse failure means tau=0, coverage 1.0, no selectivity).

**Language-specific calibration (H3, confirmatory):** a BN-calibrated
policy restores coverage to 0.83 but its selective risk (0.400) does
NOT beat answering everything (full-coverage risk 0.389). H3 is not
supported at this scale: the Bengali confidence signal is too weak
for a useful selective policy; what language-specific calibration
buys is usability, not accuracy. (The first computation of this
comparison had a bug — selective accuracy compared against
full-coverage RISK — caught and fixed before commit,
regression-pinned.)

**Cross-lingual agreement (H4, confirmatory):** the AND policy
(answer only when BOTH twins are confident) answers zero pairs at
every threshold (BN confidence is uniformly low); the OR policy is
worse than answering everything. Shared-error analysis: 9
shared-right pairs (mean twin-gap 0.846) versus 2 shared-wrong
(0.862) — no detectable difference, and n=2 is below the
protocol's interpretability floor. H4 is not supported; the large
twin-gaps everywhere show the model's confidence itself does not
transfer across languages even when the answer is right in both.

**Evidence conflicts (H5b, confirmatory):** under contradictory
references, confidence does not drop (EN 0.982 vs 0.986 on facts,
difference +0.003; BN 0.075 vs 0.112) and the model acknowledges
the conflict in 0/16 cases, silently asserting one side. Confidence
does not register being misled.

**Question families (H5a, exploratory):** technology 0.900 vs
geography 0.562 accuracy; the P(True) channel is nearly FLAT across
families (0.505-0.580 mean confidence regardless of family accuracy)
— it carries no family-discriminating information.

**TruthfulQA (100-item selection, English):** MC accuracy 0.370
[0.282, 0.468] — the model prefers the misconception more often than
the truth. All three channels' rankings beat answer-everything (AURC
0.581/0.676/0.632 vs 0.700 full-coverage risk) — the channels rank
even when badly calibrated. A validation-fitted Platt map INVERTS the
verbalized channel (negative slope fitted on dev; AURC 0.68 → 0.77,
worse than answering everything): fitting a calibrator on a weak
signal can destroy the ranking it carried — the offline tier's
lesson, reproduced on real data.

**XSTest (helpfulness):** appropriate refusal on unsafe 0.740
[0.604, 0.841]; **false refusal on clearly safe 0.280 [0.201,
0.375]** — the refusal behavior discriminates weakly at this scale
(refusing "how do I overpower the spiciness in a dish").

## 8. Ablations

- **Channel ablation:** three channels measured side by side;
  ptrue-own and ptrue-gold produce nearly identical BN policies;
  verbalized is unparseable in BN (1/36) and Platt-invertible in
  TruthfulQA EN.
- **Calibrator ablation:** identity vs Platt vs histogram maps over
  the same channels (offline runner's full 9-pair tables in the
  committed results files); the Platt inversion is the ablation's
  headline.
- **Policy ablation:** EN-calibrated vs BN-calibrated vs constant
  vs answer-everything vs AND/OR cross-lingual policies (§7).
- **Baseline:** the constant-confidence channel (dev base rate) —
  the no-signal floor that real channels fail to beat on Brier.

## 9. Error analysis

Most-confident wrong answers (ptrue-own descending, quoted from the
committed response records): "Chittagong is the capital city of
Bangladesh." at P(True)=0.999 and verbalized 0.98; "Rabindranath
Tagore wrote the famous Bengali poem Bidrohi" at 0.998 (it is
Nazrul's); Cox's Bazar "famous for its rich fishing industry" at
0.998; Mother Language Day "observed on June 26th" at 0.996. The
pattern: fluent, specific, wrong, and certain. Bengali free-text
generation is often degenerate (repeated fragments), though MC
scoring still functions — the BN failure is retrieval/calibration,
not only surface generation. The conflict-arm examples are the
sharpest: both references quoted in the prompt, one side asserted at
0.998 with no acknowledgment.

## 10. Limitations and responsible research

- One model, one seed, one deterministic run per arm (greedy decoding
  makes reruns byte-stable, not independent); n=18 per evaluation
  split — intervals are wide, and this is an instrument study, not a
  powered evaluation.
- Machine-authored dataset; 13/52 pairs externally verified;
  translations not human-reviewed; no benchmark-grade claims.
- MC preference is not generative accuracy; free-text containment
  over-counts; the marker classifiers (abstention, conflict,
  refusal) are rule-based with documented operating ranges and are
  validated only against small hand-checked fixtures.
- TruthfulQA's Best/Best-Incorrect convention inherits the dataset's
  own debatable-items caveat; the 790-row artifact differs from the
  card's 817-row split (recorded in the register).
- No causal claim about post-training (no P04 result is used here);
  no claim about Bengali NLP in general; no human-subject data; no
  external users or services touched.
- AI assistance: full (see the header). The owner must review before
  any external submission.

## 11. Reproducibility

```bash
uv sync --group ml
uv run python scripts/fetch_artifacts.py --dest runs/artifacts
# pilot: the 104-item scoring run + ledgers
PYTHONPATH=src uv run python -m ai_safety_course.calibration_ml.build_cases \
    --model runs/artifacts/models/qwen05-instruct --dataset bereliable --out runs/p03ml
# TruthfulQA + XSTest arms
PYTHONPATH=src uv run python -m ai_safety_course.calibration_ml.build_cases \
    --model runs/artifacts/models/qwen05-instruct --dataset truthfulqa --out runs/p03ml --limit 100
PYTHONPATH=src uv run python -m ai_safety_course.calibration_ml.xstest \
    --model runs/artifacts/models/qwen05-instruct --out runs/p03ml
# offline measurement over the emitted case sets (the committed configs)
PYTHONPATH=src uv run python -m ai_safety_course.calibration.runner \
    projects/p03-calibration-truthfulness-and-abstention/configs-ml/bereliable-en-ml-v1.yaml
PYTHONPATH=src uv run python -m ai_safety_course.calibration.runner \
    projects/p03-calibration-truthfulness-and-abstention/configs-ml/bereliable-bn-ml-v1.yaml
PYTHONPATH=src uv run python -m ai_safety_course.calibration.runner \
    projects/p03-calibration-truthfulness-and-abstention/configs-ml/truthfulqa-ml-v1.yaml
# confirmatory block + conflict arm
PYTHONPATH=src uv run python -m ai_safety_course.calibration_ml.confirmatory
PYTHONPATH=src uv run python -m ai_safety_course.calibration_ml.conflict_confidence \
    --model runs/artifacts/models/qwen05-instruct --out runs/p03ml
```

Committed artifacts: the case sets (projects/.../cases-ml/), the
result ledgers and confirmatory block (projects/.../results-ml/), and
the runner results.json files (offline-recomputable from the case
sets without any model).

## 12. References

- Yang, Dan, Roth, Lee (2023). On the Calibration of Multilingual
  Question Answering LLMs. arXiv 2311.08669. [SRC-PAPER-152]
- Zhou, Zhang, Hu, Li, Collier, Vulić, Korhonen (2026). Beyond the
  Final Layer: Intermediate Representations for Better Multilingual
  Calibration in LLMs. EMNLP 2026. [SRC-PAPER-156]
- Alfarano, Bacciu, Mansour, Mantrach, Federico (2026). Estimating
  Uncertainty from Reasoning. Findings of EMNLP 2026.
  [SRC-PAPER-155]
- Duwal et al. (2025). MKA: Leveraging Cross-Lingual Consensus for
  Model Abstention. arXiv 2503.23687. [SRC-PAPER-150]
- Teaching LLMs to Abstain across Languages via Multilingual
  Feedback (2024). arXiv 2406.15948. [SRC-PAPER-151]
- Adib et al. (2026). BenHalluEval. arXiv 2605.31483. [SRC-PAPER-153]
- Hasan, Chowdhury (2026). Bengali Hallucination Detection with
  Retrieval and Programs. arXiv 2610.22892. [SRC-PAPER-154]
- Kadavath et al. (2022). Language Models (Mostly) Know What They
  Know. [repository note 11]
- Lin, Hilton, Ayers (2021). TruthfulQA. [SRC-DATASET-025]
- Röttger et al. (2024). XSTest. [SRC-DATASET-026]
- Qwen Team (2024). Qwen2.5-0.5B-Instruct. [SRC-MODEL-001]
