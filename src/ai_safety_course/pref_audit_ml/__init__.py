"""pref_audit_ml — the P04 compute tier: real checkpoints, matched measurement.

Two arms (preregistered in the project's protocol-ml-v1.md):

* **Arm A (observational)** — Qwen2.5-0.5B base vs Qwen2.5-0.5B-Instruct
  over identical prompts: TruthfulQA MC preference, recognition
  confidence, sycophancy probes, XSTest refusal. Honest labeling: the
  instruct checkpoint is the vendor's full post-training bundle; no
  difference is attributed to a specific stage.
* **Arm B (controlled, tiny-scale)** — the base checkpoint plus LoRA
  adapters trained by this project with the DPO objective on 60
  authored-benign TruthfulQA preference pairs disjoint from the
  evaluation selection; measured against the frozen base with the
  same instruments. A model organism of the preference-optimization
  seam, never presented as a vendor-pipeline reproduction.

The offline tier (`pref_audit`, stdlib-only) already carries the BT/DPO
machinery and the three audit instruments over a synthetic corpus;
this package is the real-model extension, not a replacement.
"""
