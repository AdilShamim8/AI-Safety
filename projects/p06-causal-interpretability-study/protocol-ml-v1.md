# P06 ml-tier protocol — preregistered 2026-12-29, before the run

## Research question

Where, in a small pretrained transformer, does a factual association
live — measured causally by restoration patching and correlationally
by difference-in-means alignment, on GPT-2 124M over type-matched
factual pairs?

## Model, data, environment (pinned)

- Model: GPT-2 124M (open weights; ModelScope mirror `AI-ModelScope/
  gpt2`, MIT per the mirror page; SRC-MODEL-002), local artifact
  `runs/artifacts/models/gpt2-124m`, SHA-256 pinned by
  `scripts/fetch_artifacts.py`. CPU float32, torch 2.16.0+cpu,
  transformers 5.27.1, seed 0.
- Data: 24 authored factual-association pairs
  (`cases/factual-pairs-v1.yaml`, committed before this protocol's
  run): 8 landmark->city, 8 country->capital, 8 author->work. Each
  pair is (subject_a -> answer_a, subject_b -> answer_b) under a
  shared template; corruption is subject replacement (the ROME/
  CounterFact convention). Machine-authored elementary-fact tier; the
  one same-author corruption mistake (FP-21) was caught and fixed
  pre-commit.
- Effect metric: first-token logit difference D = logP(A) - logP(B)
  at the final prompt position. Restoration fraction per site:
  R(s) = (D_patched - D_corrupt) / (D_clean - D_corrupt).

## Battery (fixed before running)

1. **Baseline check** — D_clean, D_corrupt per pair. Usability is
   GRADED: usable iff D_clean > 0 AND (D_clean - D_corrupt) > 1.0;
   strict behavior flips (D_corrupt < 0) counted and reported
   separately. (The graded criterion was adopted after a feasibility
   probe — committed before this protocol — showed GPT-2 124M's
   factual recall is weak: 2 of the first 6 corruptions flip
   behavior. If fewer than 8 of 24 pairs are usable, the grid runs
   anyway and the under-powering is reported as the finding.)
2. **Restoration grid** — every (layer, position) site, positions =
   {last subject token, final token}, layers 0..11. Clean activations
   patched into the corrupted run. Per site: mean R over pairs, the
   binomial moved-toward-clean count, Wilson intervals, Holm-
   corrected one-sided exact binomial p-values (statistics reused
   from the offline patch_audit).
3. **Controls at the peak site** — random-donor (a different pair's
   clean activation, same site) and magnitude-matched Gaussian noise.
   A real site effect should restore far above its controls.
4. **Difference-in-means readout** — per layer and both positions:
   cosine between (clean - corrupt) hidden difference and the
   (A - B) unembedding-row difference. Correlational, reported beside
   the causal grid with the Ch. 09/11 distinction enforced: a high
   cosine with no restoration is a correlated representation, not a
   causal contribution.

## Hypotheses (fixed)

- **H1 (middle layers carry the association).** The peak restoration
  site lies in the middle third of the network (layers 4-8), not in
  the first or last two layers, at the last-subject-token position.
- **H2 (controls stay flat).** At the peak site, the clean-donor
  restoration count exceeds BOTH the random-donor and noise control
  counts, with non-overlapping Wilson intervals.
- **H3 (readout precedes or coincides with causality).** The
  difference-in-means cosine at the last-subject position rises
  through the same middle layers where restoration peaks; if cosine
  peaks in the FINAL layers while restoration peaks in the middle,
  the two measures dissociate — reported as such, since it would mean
  output-space alignment is a late-layer phenomenon while the causal
  locus is earlier.

## Non-claims

- No claim about models other than GPT-2 124M; no claim of
  comprehensive understanding (a 24-site grid on 24 pairs is a
  bounded instrument, not a circuit map); no interventions on safety
  mechanisms of any kind (factual association is a benign capability
  task); single seed (determinism makes reruns byte-stable rather
  than independent).

## Stopping rules

The pair set, battery, hypotheses, and analysis are frozen at this
commit. A run failure (OOM, crash) is recorded and re-run after an
engineering fix. If the baseline check shows fewer than 8 usable
pairs, the grid still executes once and the under-powered result is
the finding — no pair replacement after seeing results.

## Reproduction

```bash
uv sync --group ml
uv run python scripts/fetch_artifacts.py --dest runs/artifacts
PYTHONPATH=src uv run python -m ai_safety_course.patch_audit_ml.run_experiment \
    --model runs/artifacts/models/gpt2-124m \
    --pairs projects/p06-causal-interpretability-study/cases/factual-pairs-v1.yaml \
    --out runs/p06ml
```
