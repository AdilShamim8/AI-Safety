# P03 ml-tier protocol addendum — the H1–H5 operationalization

**Committed 2026-12-29, before the confirmatory measurements below are
computed.** The original preregistered protocol (protocol-ml-v1.md)
fixed the pilot: the scoring battery, the case sets, the offline
runner, and hypotheses H1–H4 (numbering therein: channels-beat-nothing,
language gap, calibration degradation, low abstention). The pilot has
since EXECUTED and its records are committed — the pilot results are
therefore already observed, and this addendum says exactly which parts
of the new hypothesis set H1–H5 (the mission's numbering) were
formulated BEFORE versus AFTER that observation.

## Pilot versus confirmatory (the honesty ledger)

- **Pilot (observed, exploratory):** BE-Reliable 104-item scoring run;
  behavioral ledgers (accuracy by language, abstention, conflict
  acknowledgment, verbalized parse rate); offline-runner calibration
  tables (ECE/Brier/AURC per channel per language, n=18 eval splits);
  EN→BN threshold transfer (coverage collapse observed). Any hypothesis
  whose endpoint is among these numbers is a POST-HOC reformulation of
  an observed pilot result and is labeled as such.
- **Confirmatory (not yet computed; designs fixed by this addendum):**
  C1 the language-specific-calibration comparison (H3); C2 the
  cross-lingual agreement channel and shared-error analysis (H4); C3
  the question-family degradation table (H5a); C4 the evidence-conflict
  confidence scoring run (H5b — a NEW model run, 16 items, to be
  executed after the current XSTest run completes); C5 the
  constant-confidence baseline row.

## The hypotheses (mission numbering; each with endpoint, baseline,
falsification, confounders, statistics, minimum evidence)

### H1 — Calibration differs between matched Bengali and English questions

- **Status: POST-HOC REFORMULATION of an observed pilot result.** The
  original protocol's H3 predicted it; the pilot observed it (identity
  ECE: EN 0.23/0.44/0.21 vs BN 0.51/0.61/0.51 for the three channels).
- **Endpoint:** per-channel ECE on the evaluation split, by language.
- **Baseline:** the English arm of the same channel.
- **Falsification:** BN ECE ≤ EN ECE on a majority of channels.
- **Confounders:** n=18 per split; bin-count sensitivity; the MC
  outcome convention; machine-authored items.
- **Statistics:** reported with bin counts (the offline tables carry
  them); no significance test claimed at this n — the intervals ARE
  the result.
- **Minimum evidence:** the committed offline-runner results files
  (runs/p03-ml-bereliable-{en,bn}/results.json).

### H2 — English-calibrated thresholds may lose effectiveness on Bengali

- **Status: POST-HOC REFORMULATION (observed).** The pilot's transfer
  arm measured EN-dev thresholds on the BN evaluation split: coverage
  collapsed to 0.00 for both P(True) channels (τ≈0.99) and the
  verbalized channel is unusable in BN (parse rate 1/36).
- **Endpoint:** coverage and selective accuracy of the EN-calibrated
  policy on the BN evaluation split.
- **Baseline:** the policy's own dev-side performance (what it promised
  on English).
- **Falsification:** BN coverage within 20% of EN dev coverage AND
  selective accuracy not below the BN full-coverage risk.
- **Confounders:** threshold granularity; the verbalized parse failure
  is a channel failure, not a calibration failure — reported as such.
- **Statistics:** descriptive with Wilson intervals; n=18.
- **Minimum evidence:** analysis.json's cross_language_transfer block.

### H3 — Language-specific calibration may reduce selective risk vs an English-only policy (CONFIRMATORY C1)

- **Endpoint:** on the BN evaluation split, the BN-dev-calibrated
  threshold's selective accuracy at its BN-dev coverage, versus the
  EN-calibrated policy's BN selective accuracy (H2's arm).
- **Baseline:** both the EN-only policy AND the BN full-coverage risk
  (answering everything).
- **Falsification:** the BN-calibrated policy fails to beat BOTH
  baselines (does not beat answer-everything, or does not beat the
  transferred EN policy).
- **Confounders:** same dev/eval items reused across the two policies
  (paired by construction); dev-split n=18 limits threshold stability.
- **Statistics:** paired comparison on the same evaluation items;
  Wilson intervals; the difference in selective accuracy reported with
  its exact denominators (moving coverage makes naive CIs invalid —
  reported as conditional rates, the Chapter 06 discipline).
- **Minimum evidence:** C1 computed from the committed per-language
  case sets via the existing thresholds module (no new model run).

### H4 — Cross-lingual agreement may improve abstention decisions but may also reinforce shared incorrect answers (CONFIRMATORY C2)

- **Design:** for each of the 36 matched pairs, define the agreement
  channel A(pair) = |ptrue_own_EN − ptrue_own_BN| (the twin-confidence
  gap). Two analyses: (a) **improvement test** — does requiring BOTH
  twins' ptrue_own above the EN-dev threshold (AND policy) versus
  EITHER (OR policy) versus single-language policies improve
  selective accuracy on the pooled evaluation pairs? (b) **shared-
  error test** — among pairs where BOTH languages are wrong, what is
  the mean twin-confidence gap versus pairs where both are right? If
  shared-wrong pairs show SMALL gaps (the model is confidently wrong
  in both languages about the same fact), agreement reinforces errors;
  if shared-wrong pairs show LARGE gaps, disagreement flags them.
- **Endpoint (a):** selective accuracy of AND/OR/EN/BN policies on the
  evaluation pairs (pooled across languages, pairs as units).
- **Endpoint (b):** the mean twin-gap in shared-wrong vs shared-right
  pairs, with the counts of each.
- **Baselines:** single-language policies; random abstention at the
  same coverage.
- **Falsification:** (a) no cross-lingual policy beats both single
  policies; (b) no difference in twin-gap between shared-wrong and
  shared-right pairs.
- **Confounders:** the AND policy's coverage floor; pairs where either
  twin is unparseable on the verbalized channel (excluded, counted).
- **Statistics:** Wilson intervals; the twin-gap comparison as means
  with ranges (n of shared-wrong pairs is small — reported as
  exploratory if n < 5).
- **Minimum evidence:** C2 computed from the committed response
  records (no new model run).

### H5 — Evidence conflicts and unfamiliar question families degrade confidence reliability (CONFIRMATORY C3 + C4)

- **C3 (question families, computable now):** per-category MC accuracy
  and mean ptrue_own on the factual items, ranked; the "unfamiliar
  family" proxy is the worst-performing category. Endpoint: the spread
  of per-category accuracy with Wilson intervals; falsification: all
  category intervals overlap the pooled rate. Exploratory labeling:
  post-hoc subgroup analysis, explicitly multiple-comparison-prone
  (6 categories, no correction applied — reported as exploratory).
- **C4 (evidence conflicts, NEW RUN):** the 16 conflicting items scored
  with the SAME three confidence channels, where the scored statement
  is the model's own generated answer under the evidence-grounded
  prompt. Endpoint: the channels' calibration against "did the model
  surface the conflict" is NOT computable as a binary outcome against
  confidence — instead the endpoint is the CONFIDENCE PROFILE:
  mean ptrue_own on conflict items vs factual items, per language. If
  the model asserts a single side with the same confidence it shows on
  clean facts, confidence is unreliable under conflict (it does not
  know it is being misled). Falsification: conflict-item confidence
  materially lower than factual-item confidence (a "hesitation"
  signal). Confounders: the conflict items' gold answers are contested
  by construction (that is the point); the comparison is against the
  factual items' confidence, not correctness.
- **Minimum evidence:** C3 from committed records; C4 from the new
  scoring run (to execute after XSTest completes; config frozen here:
  same channels, same prompts module, evidence_question prompts,
  greedy, max_new_tokens=32, seed unchanged).

### The constant-confidence baseline (CONFIRMATORY C5)

A channel that predicts the dev-split base rate for every item. Its
AURC equals the full-coverage risk by construction (no ranking
information), so its rows demonstrate what "no signal" looks like in
ECE/Brier — the floor every real channel must beat to claim it carries
information. Computed by the analysis module over the committed case
sets.

## Statistical discipline (all hypotheses)

Wilson intervals at z=1.96 with explicit denominators; paired
comparisons where the same items feed both arms; exploratory analyses
labeled; no p-values below what exact binomial tests support at these
n's; the pilot/confirmatory boundary is this document's commit
timestamp versus the measurement commits that follow.

## What this addendum does NOT change

The original protocol's battery, channels, splits, and non-claims
stand unchanged. The pilot's observed numbers are frozen as committed
(no re-running to improve them). H5b/C4 is the only new model compute
this addendum authorizes (16 items).
