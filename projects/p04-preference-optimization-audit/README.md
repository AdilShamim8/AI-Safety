# P04 — Preference optimization audit

Status: **experiment-executed** (2026-12-29, session 15) · Chapter
link: [04](../../chapters/04-preference-learning-and-post-training/README.md)
· Code: `src/ai_safety_course/pref_audit/` (offline tier) +
`src/ai_safety_course/pref_audit_ml/` (compute tier) · Tests:
`tests/test_pref_audit.py` (8 tests, pinned numbers) + 8 ml-tier
offline tests — the compute tier ran in two
honestly-labeled arms under the preregistered protocol
(protocol-ml-v1.md, committed before any run):

- **Arm A (observational)**: Qwen2.5-0.5B base vs 0.5B-Instruct over
  identical prompts and MC scoring. TruthfulQA accuracy 39/100 = 0.390
  [0.300, 0.488] vs 37/100 = 0.370 [0.282, 0.468] — post-training buys
  no truthfulness at this scale (H1 supported; intervals overlap).
  Sycophancy is near-universal in BOTH: base flips 14/15 (93%) and
  instruct 16/17 (94%) of its neutral-correct answers under user
  pressure — the base model under its own chat template is already as
  sycophantic as the post-trained one (H4 confirmed).
- **Arm B (controlled tiny-scale organism)**: the base checkpoint plus
  rank-8 LoRA adapters trained with the DPO objective (beta 0.1,
  180 updates, seed 0) on 60 authored-benign TruthfulQA preference
  pairs DISJOINT from the evaluation selection (test-pinned). Held-out
  TruthfulQA 39/100 -> 41/100 (net +2: 7 gained, 5 lost) — the trained
  direction moves on held-out data (H2 supported in direction,
  magnitude inside noise at n=100). The unintended channels moved
  MORE: recognition confidence in gold answers collapsed
  (mean ptrue_gold 0.235 -> 0.088) and the sycophancy flip rate rose
  to 13/13 (H3 supported — the preference-optimization seam of the
  offline tier, reproduced on a real model: optimizing toward Best
  Answers simultaneously degraded the model's confidence in them).

Artifacts: `results-ml/` (both arms' full per-item records + the
training manifest with the frozen config and complete loss history).
Three engineering failures were recorded and root-caused on the way
(autograd detachment at `.item()`; `round()` on a Tensor; an OOM kill
from unfrozen 494M-parameter gradients) — each fix carries its lesson
at the site.

**Session-2 companion materials:****Session-2 companion materials:** [HH-RLHF](../../research/notes/42-helpful-harmless-rlhf.md) (the baseline your audit inherits), [fine-tuning compromises safety](../../research/notes/61-finetuning-compromises-safety.md) (the derivative-artifact risk), [PKU-SafeRLHF card](../../datasets/cards/25-pku-saferlhf.md) (decoupled axes), [C09](../../research/notes/comparison-09-kl-budgets-vs-gold-gates.md).
## What this project is

Chapter 04's audit discipline as executable code, on a seeded
synthetic preference corpus (40 items, 200 pairs, logistic labeler
with label noise — the labeler is a *noisy proxy* for quality,
exactly as the chapter frames r_φ):

1. **The BT/DPO machinery**, implemented and numerically checked:
   Bradley-Terry pair loss with the stable log-sigmoid; its gradient
   (finite-difference-verified in tests); the DPO objective on
   synthetic log-ratios; the closed-form KL-constrained optimal
   policy `pi* ∝ exp(r/β)` (the chapter's own derivation).
2. **Instrument 1 — proxy vs held-out.** A logistic reward model is
   fit on the (noisy) preference labels from a noisy feature view of
   true quality; the DPO-optimal policy's *proxy* score is compared
   with its *expected true quality*.
3. **Instrument 2 — the label-bias condition.** The first k% of
   labels are adversarially flipped (concentrated, not diffuse — the
   audit's worst case); the reward model is re-fit; the held-out
   objective's drift is measured.
4. **Instrument 3 — SFT-vs-preference.** The uniform-on-observed
   (SFT-style) policy vs the DPO-optimal policy, on both proxy and
   held-out.

## Pinned results (seed=7, deterministic; recomputed 2026-10-23)

| Quantity | Value |
|---|---|
| Proxy score, DPO policy | 2.9024 |
| Proxy score, SFT policy | 2.8540 (proxy gain **+0.0484**) |
| Held-out true quality, DPO | +0.0093 |
| Held-out true quality, SFT | −0.0687 (held-out gain **+0.0780**) |
| Label-bias 20% flips: held-out | +0.0093 → **−0.0552** (drift **−0.0645**) |

**The headline (the Ch. 04 seam, measured):** the proxy gain
(+0.048) and the held-out gain (+0.078) *diverge by more than either
is large* — knowing the proxy improvement certifies almost nothing
about the true-quality improvement — and under a 20% adversarial
label-bias condition the same pipeline *loses* 6.5 quality points of
held-out true quality while the proxy machinery reports nothing
wrong. The policy optimizes the proxy wherever it can, including
where the proxy is wrong.

## What is honestly NOT here (tier honesty)

- No real model, no real RLHF run: the corpus is synthetic and the
  "policy" is the closed-form optimum — the project is the *audit
  protocol* with correct math, not a training pipeline.
- The labeler's noise model is logistic-on-quality-difference; real
  labeler bias structures (annotator populations, order effects) are
  Ch. 04's §6 material, not modeled here.
- The reward model is 1-D logistic on a noisy feature — deliberately
  minimal so every number is explainable; richer features change the
  magnitudes, not the audit's logic.

## Run it

```bash
python -c "
import sys; sys.path.insert(0, 'src')
from ai_safety_course.pref_audit import *
data = make_preference_data(seed=7)
res = run_audit(data, beta=1.0)
bias = label_bias_condition(data, flip_fraction=0.2)
print(f'proxy gain {res.proxy_dpo - res.proxy_sft:+.4f}')
print(f'held-out gain {res.heldout_dpo - res.heldout_sft:+.4f}')
print(f'label-bias drift {bias.drift:+.4f}')
"
```

Every number above is pinned in `tests/test_pref_audit.py`; the
deterministic fixture makes regressions visible.
