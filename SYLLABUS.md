# SYLLABUS — the 24-unit course catalog

One row per chapter unit: what it teaches, what it requires, what it produces.
Depth is not uniform by design: difficult concepts get more space, and
cross-links replace repetition. Chapter directories carry the full treatment
(each with exercises, readings with reasons, and completion criteria); this
page is the map. Completion state lives truthfully in
[planning/STATUS.md](planning/STATUS.md) and `planning/content-matrix.yaml`.
Companion pages: the whole build as a generated dashboard
([index.html](index.html)), the annotated resource index
([AWESOME.md](AWESOME.md)), the route pages
([roadmaps/](roadmaps/) — including [audit-only](roadmaps/audit-only.md)),
the careers mapping ([roadmaps/careers-index.md](roadmaps/careers-index.md)
with [first-90-days.md](roadmaps/first-90-days.md)), and the
verification discipline every reading assumes
([prerequisites/verifying-sources.md](prerequisites/verifying-sources.md)).

| ID | Chapter | Hard prerequisites | Core artifact | Projects |
|---|---|---|---|---|
| 01 | Risk models and research epistemics — hazard/capability/propensity/exposure/severity, causal pathways, operationalization, evidence hierarchies, uncertainty | — | threat hypothesis with weakening observations | — |
| 02 | Evaluation science and experimental design — construct validity, provenance, grouped splits, contamination, adaptive overfitting, power, cluster-aware intervals, effect sizes, reproducibility | 01 | preregistered evaluation plan | P01 |
| 03 | Specification, reward hacking, goal misgeneralization — proxy vs capability vs learned-goal failure, Goodhart, distribution shift | 01 | counterexample analysis + bounded experiment | P02 |
| 04 | Preference learning and post-training — reward modeling, KL regularization, SFT, PPO-style RLHF, DPO, RLAIF, Constitutional AI; what objectives do and don't imply | 03 | one derived objective + label-quality audit | P04 |
| 05 | Scalable oversight — weak-to-strong, debate, decomposition, process vs outcome supervision, correlated errors | 02 | bounded comparison with checkable ground truth | P05 |
| 06 | Honesty, uncertainty, selective prediction — calibration, abstention, risk–coverage, sycophancy; why verbal confidence ≠ truth probability | 02 | calibration analysis | P03 |
| 07 | Deception, scheming, evaluation awareness — model organisms, alignment faking, sandbagging; evidence vs extrapolation | 03 | skeptical evidence table | — |
| 08 | AI control and monitoring — trusted/untrusted assumptions, audit budgets, deferral, adaptive red teams, collusion, safety–usefulness | 05 | control protocol with failure conditions | P08 |
| 09 | Mechanistic interpretability foundations — residual streams, attention/MLP contributions, causal interventions, patching with controls | 02 | causal claim with controls | P06 |
| 10 | Sparse features, circuits, interpretability evaluation — superposition, SAE reconstruction vs usefulness, faithfulness, completeness | 09 | SAE/circuit critique | P06 |
| 11 | Behavioral steering and representation interventions — probes, steering, linear assumptions, confounds, side effects | 09 | held-out intervention evaluation | P06 |
| 12 | Adversarial ML and robustness — evasion, poisoning, backdoors, extraction, membership inference; attacker knowledge; adaptive evaluation | 02 | threat-model comparison | — |
| 13 | LLM application security — direct/indirect injection, trust boundaries, output handling, retrieval risks; why prompts-as-defense fails | 12 | injection-to-framework mapping | P07 |
| 14 | Agent, tool, memory, MCP security — capability-based access, least privilege, delegation, authorization, isolation, dependency compromise | 13 | privilege & trust-boundary matrix | P07 |
| 15 | Red teaming and adversarial evaluation — coverage, adaptive attacks, benign controls, scoring with denominators, over-refusal, responsible reporting | 02, 13 | attack/defense report | P07 |
| 16 | Privacy, provenance, supply chains — memorization, privacy accounting concepts, model artifacts, licenses, dependency integrity | 02 | provenance audit | — |
| 17 | Distribution shift and deployment reliability — OOD, worst-group, drift, uncertainty under shift; covariate vs label vs concept change | 02 | shift-taxonomy analysis | P09 |
| 18 | Reasoning faithfulness and monitorability — CoT faithfulness, hidden actions, monitor evasion; action/outcome evidence | 08 | faithfulness critique | — |
| 19 | Multimodal and embodied safety — cross-modal injection, perceptual failure, sensor shift, sim-to-real limits | 13 | worked multimodal case | — |
| 20 | Misuse, dangerous capabilities, release evaluation — elicitation, access conditions, safeguards, dual-use, release decisions (non-operational) | 15 | release-evaluation design | — |
| 21 | Sociotechnical and systemic risk — automation bias, disparate impact, incentives, power, stakeholders, linguistic coverage | 01 | stakeholder & failure-pathway analysis | — |
| 22 | Safety engineering and assurance — hazard analysis (FMEA/STPA-style), assurance claims, evidence, rebuttals, residual risk | 01, 08 | safety-case draft | P10 |
| 23 | Governance and standards — NIST AI RMF, NIST AML taxonomy, MITRE ATLAS, OWASP GenAI, GPAI guidance, responsible scaling; guidance vs obligation vs proposal | 22 | standards mapping with versions | — |
| 24 | Research practice and capstone execution — scoping, baselines, falsifiability, preregistration, ablations, negative results, ethical release | 02, 22 | research proposal + capstone report | P10 |

## The watching track (2026-10-27)

The [lecture library](courses/README.md) adds a video and exercise
layer to this syllabus: six external courses — Harvard CS 2881, the
Google DeepMind AGI Safety Course, the CAIS Ethics & Society course,
the Safeshield governance series, the DataCamp AI Security and Risk
Management course, and the CampusX AI Security & Guardrails course —
each with a course page, verified lesson index, and one companion
note per lesson; and for the practitioner half, the CampusX course
constructs the guardrails layer with the chapters it pairs with. The library does not
change the chapter sequence; it schedules watching against it (see
[courses/study-plans.md](courses/study-plans.md)): the DeepMind
course as the 90-minute primer before Chapter 01, the alongside pass
paired chapter-cluster by chapter-cluster, and the Safeshield series
as the operator spine for the assurance-oriented routes. Each
chapter's README carries its own "watching companions" block with the
specific pairings and the reason for each.

## How chapters are assessed

Each chapter carries two to five demanding exercises (72 across the 24
chapters — at least one analysis/derivation and one empirical/design/critical;
`tests/test_exercise_alignment.py` counts them), hints and worked solutions or
an assessor rubric published separately from the prompts in the chapter's
`solutions.md`, and a concrete completion artifact (the "core artifact"
column above) with explicit completion criteria. Reading lists are 2–4 essential
primary sources with reasons and section pointers, verified in the
[source register](research/source-register.yaml) at the stated access level.

## Where the projects attach

P01 evaluation harness (Ch.02) · P02 reward misspecification (Ch.03) ·
P03 calibration/abstention (Ch.06) · P04 preference optimization audit
(Ch.04) · P05 weak-to-strong analogue (Ch.05) · P06 causal interpretability
(Ch.09–11) · P07 injection defense (Ch.13–15) · P08 control protocol (Ch.08) ·
P09 shift/subgroup reliability (Ch.17) · P10 capstone assurance dossier
(Ch.22+24). Full specifications land with each project's directory;
requirements are tracked in `planning/content-matrix.yaml`.

## The Academy's day map

The [AI Safety Academy](academy/index.html) sequences the same chapters and
projects as a path of 30 days — units of study, never calendar dates —
with a prerequisite diagnostic on Day 01 and cumulative checkpoints on
Days 07, 15, 24 and 30. Every day of the path is built; the mapping:

- **Phase 1 (Days 01–07):** Day 01 diagnostic + Ch.01 · Day 02 Ch.01 ·
  Day 03 Ch.02 · Day 04 Ch.02 + P01 · Day 05 Ch.03 + P02 · Day 06 Ch.04 +
  P04 · Day 07 checkpoint over Days 01–06.
- **Phase 2 (Days 08–15):** Day 08 Ch.05 + P05 · Day 09 Ch.06 + P03 ·
  Day 10 Ch.07 · Day 11 Ch.08 + P08 · Day 12 Ch.09 + P06 · Day 13 Ch.10 +
  P06 · Day 14 Ch.11 + P06 · Day 15 checkpoint over Days 01–11.
- **Phase 3 (Days 16–24):** Day 16 Ch.12 · Day 17 Ch.13 · Day 18 Ch.14 ·
  Day 19 Ch.15 + P07 · Day 20 Ch.16 · Day 21 Ch.17 + P09 · Day 22 Ch.18 ·
  Day 23 Ch.19 · Day 24 checkpoint over Days 12–19.
- **Phase 4 (Days 25–30):** Day 25 Ch.20 · Day 26 Ch.21 · Day 27 Ch.22 +
  P10 · Day 28 Ch.23 · Day 29 Ch.24 + the P10 capstone · Day 30 the final
  checkpoint, dossier and portfolio.

A day is available in the Academy only when both its lesson and its bank
exist on disk; everything else says it is landing. Which days and labs
have landed is never stated from memory here — read the `academy:` block
of `planning/content-matrix.yaml` or the Academy section of the
[dashboard](index.html#academy), both generated from disk.

## Scope boundaries (course-level)

The course covers present-day demonstrated harms and uncertain frontier
risks, keeping them separate: malicious use, unintended failures,
loss-of-control hypotheses, and systemic effects are treated with different
evidence standards, not as one undifferentiated "risk." High-consequence
misuse domains stay non-operational (evaluation and governance level only).
No chapter promises a safety proof; every chapter includes where its methods
fail.
