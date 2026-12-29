"""patch_audit_ml — the P06 compute tier: activation patching on GPT-2 124M.

The offline tier (`patch_audit`) establishes the discipline on a
deterministic two-branch organism; this package runs the same
instrument battery on a real pretrained transformer:

* **factual-association pairs** — 24 type-matched (clean, corrupted)
  prompt pairs (subject replacement, the ROME/CounterFact convention)
  across three templates;
* **restoration patching grid** — clean activations patched into the
  corrupted run at every (layer, position) site; restoration fraction
  R(s) per site with Wilson intervals, exact binomial tests, and
  Holm correction over the grid (the offline tier's own statistics,
  reused, not duplicated);
* **controls** — random-donor patches (a different pair's clean
  activation at the same site) and magnitude-matched noise patches at
  the peak site;
* **difference-in-means readout** — per-layer cosine between the
  (clean - corrupted) final-position residual difference and the
  (answer_A - answer_B) unembedding difference: the linear-alignment
  measure that separates "a correlated representation" from the
  causal contribution the patch grid measures.

What this is not: a comprehensive understanding of GPT-2. A limited
intervention battery on one task family; its conclusions are scoped to
exactly what was measured (the protocol's non-claims section).
"""
