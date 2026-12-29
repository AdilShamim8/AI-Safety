# START HERE

Five minutes from zero to a study plan. This page assumes nothing except that
you can read Markdown and run Python.

## Step 0 — See the whole thing first (5 minutes)

Open **[index.html](index.html)** in a browser — the generated dashboard
shows everything this repository contains and how each piece was verified:
the evidence ladder every source passed, the 24-chapter map, the ten
implemented projects with their pinned results, the dataset catalog, the
source and claims registers (searchable), the three career tracks, and the
beginner quickstart. It is one self-contained file: it works offline, and
every number on it is generated from the repository's own data.

## Step 0.5 — Watch the primer (90 minutes, optional but recommended)

Before the diagnostic, watch the
[Google DeepMind AGI Safety Course](courses/google-deepmind-agi-safety/README.md)
straight through: sixteen short parts (~85 minutes), no mathematics,
the field's own compressed statement of the problem. It will make
every chapter's opening section land faster. The full
[lecture library](courses/README.md) — including Harvard's graduate
seminar, the CAIS textbook course, and the Safeshield governance
series — schedules itself against the chapters in
[courses/study-plans.md](courses/study-plans.md).

## Step 1 — Diagnose honestly (60–90 minutes)

Work the five tasks in [prerequisites/diagnostic.md](prerequisites/diagnostic.md)
**before** looking at the worked answers. They cover the five capabilities the
course assumes: a cross-entropy gradient and a transformer activation
inspection, experiment hygiene, an MDP with a proxy reward, a trust boundary,
and a causal-claims critique. Each task maps to skip guidance: pass it and you
skip a refresher; fail it and [prerequisites/targeted-refreshers.md](prerequisites/targeted-refreshers.md)
tells you exactly what to study and which chapters will hurt without it.

The point is calibration, not gatekeeping: nobody checks your answers, but
the advanced chapters will be unpleasant if the gaps stay open.

One prerequisite applies to every route and is worth five minutes
today: [verifying sources](prerequisites/verifying-sources.md) — where
each kind of information actually lives, what an access level is, and
how to write a falsifiable claim. The whole course runs on that
habit; the dashboard's evidence ladder is what it looks like at
scale.

## Step 2 — Pick a route and a schedule (10 minutes)

- Routes: [alignment research](roadmaps/alignment-research.md),
  [AI security engineering](roadmaps/ai-security-engineering.md),
  [evaluations and assurance](roadmaps/evaluations-and-assurance.md),
  or [audit-only](roadmaps/audit-only.md) if you want the spine — and know that a second, judged deepening pass (notes 33–50,
new real-world datasets and incidents, per-route progress trackers) is
tracked openly in [the session-2 judge audit](planning/SESSION2_JUDGE_AUDIT.md)
  without a specialization — the reviewer's route (≈120 h, no
  PyTorch).
- Schedules: 12-week focused (~10 h/week, a **selection**, not the whole
  course), ~24-week part-time (~6–8 h/week, one full specialization), or
  open-ended research (full curriculum + capstone). The arithmetic is in
  [ROADMAP.md](ROADMAP.md) — the focused route does not pretend 24 advanced
  chapters and 10 projects fit into 12 weeks. For a week-by-week
  concrete opening instead, use [roadmaps/first-90-days.md](roadmaps/first-90-days.md)
  (all roles share weeks 1–4; an artifact gates every Friday).

Exit criteria are **artifacts**, not reading completion: each route ends with
portfolio evidence you can show (a replication, a threat model, a safety
case). Elapsed weeks are an estimate, not a completion criterion.

## Step 3 — Start the spine

Everyone starts with the methodological spine:

1. **Chapter 01 — Risk models and research epistemics** (how safety claims
   are structured, what evidence supports them).
2. **Chapter 02 — Evaluation science and experimental design** (how claims
   are tested; your preregistered evaluation plan is the first artifact).

Then your route's next chapter. Each chapter states its own prerequisites,
outcomes, scope exclusions, and completion criteria; each is tied to a paper
critique, a project, or a specific research deliverable.

## Compute expectations (set them now)

- The **core path is free and CPU-only**. Every project has a CPU smoke mode
  that runs on a laptop with the `core` dependency tier.
- **Local-model experiments** (projects P03, P04, P06, and model paths of
  P01/P08) use small open models on the optional `ml` dependency tier; a
  normal laptop CPU runs them at reduced scale, a GPU makes them pleasant.
  Model downloads are never required for the prose path.
- Nothing in the course requires a paid API. Where a commercial model would
  be interesting, the course instead designs the evaluation so a small local
  model demonstrates the same methodology.

## Current build state (read this once)

The build has reached its target scope and its judged deepening: all 24
chapters, all 10 projects (deterministic and runnable on a laptop), three
executed real-model experiments (2026-12-29 — the bilingual study, the
preference-audit arms, and the GPT-2 patching battery; the research report
is research/experiments/bereliable-report.md), 48
verified dataset cards, 74 paper notes + 12 comparisons + 14 incident
reviews, and the from-scratch researcher track — with
[planning/STATUS.md](planning/STATUS.md)
tracking exactly what exists and what remains honestly not-executed (the
compute-tier experiments and the human-subject tiers). Where a project marks
a tier as not-executed, the README says so and the protocol for running it
is written; nothing is claimed that was not run.

Beside the routes: the
[AI Safety Academy](academy/index.html), a 30-day structured learning
layer over this repository (lessons with retrieval practice, adaptive
practice, spaced review, checkpoints, and browser labs parity-tested
against the projects). All 30 days are built; what that does and does not
mean is in [academy/README.md](academy/README.md). It does not replace the
routes or the schedules; it sequences them, and its Path reads which days
have content from disk. Progress stays in your browser.

## The questions everyone asks next

Compute expectations, route choice, citing the numbers, where datasets
come from, what index.html is — answered with links in
[FAQ.md](FAQ.md).

## Asking questions and reporting problems

- Content errors or citation problems: open an issue (see
  [CONTRIBUTING.md](CONTRIBUTING.md) for what to include).
- Security issues: [SECURITY.md](SECURITY.md) — not public issues.
- Conduct: [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

**The lecture library (2026-10-27):** four external courses — Harvard
CS 2881, the Google DeepMind AGI Safety Course, the CAIS Ethics &
Society course, and the Safeshield governance series — are now
companion-noted end to end: 57 verified videos, 61 notes at that date
(117 notes across six courses now), study plans, self-assessments, and reading maps, with watching companions
in every chapter and watching pointers in every solutions file.
Start from [courses/README.md](courses/README.md).

## If you are starting from zero

If you are starting from zero: the DataCamp *AI Security and Risk Management* course (44 graded lessons, about an hour, no prerequisites) is the library's on-ramp — every concept graded as it lands. Companion [here](courses/datacamp-ai-security-risk/README.md); the pairing is in [the study plans](courses/study-plans.md).

## The practitioner build (2026-11-03)

For the security half: the CampusX *AI Security & Guardrails* course (~5.5 hours published, Hinglish) builds the guardrails layer with the chapters — every layer constructed and red-teamed on two case studies. Its companion is [here](courses/campusx-ai-security-guardrails/README.md); the pairing is in [the study plans](courses/study-plans.md).
