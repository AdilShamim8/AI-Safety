"""calibration_ml — the P03 compute tier: real-model scoring over real items.

This package extends the P03 calibration project from scripted instruments
to a local instruction model. The offline core
(``ai_safety_course.calibration``) is unchanged and remains the
measurement engine: this package only *produces* case sets — real model
scores over real dataset items, emitted in the exact
``p03-calibration-cases/v1`` format the offline runner and its 98-test
discipline already validate. The seam is the case-set file; nothing in
the offline tier knows a model exists.

Module layout (stdlib-only modules are offline-testable; scoring is
import-guarded by ``model_runtime``):

* ``bereliable`` — the BE-Reliable dataset loader (offline, stdlib).
* ``prompts`` — the four answering strategies' prompt construction
  (offline, stdlib).
* ``scoring`` — model scoring channels over a ``model_runtime.LocalModel``
  (requires the ``ml`` dependency group).
* ``build_cases`` — the CLI that runs an evaluation and writes the case
  set + response ledger + provenance block (requires ``ml``).
* ``ledgers`` — Wilson-interval behavioral ledgers over response records
  (offline, stdlib; operates on committed response records).
"""
