# ROADMAP — the learner's map

The dependency-aware path through the course. Three specializations share a
common methodological spine; three schedules fit different lives; exit
criteria are artifacts you can show, not weeks elapsed or pages read.

Companion pages: route details in [roadmaps/](roadmaps/) (including the
[audit-only](roadmaps/audit-only.md) reviewer's route) · the three role
families mapped to the job market in
[roadmaps/careers-index.md](roadmaps/careers-index.md) · the 24-unit course
catalog in [SYLLABUS.md](SYLLABUS.md) · what exists today in
[planning/STATUS.md](planning/STATUS.md).

## The shape of the course

```text
 COMMON SPINE (everyone)                weeks 1–2 of any plan
 ├─ Ch.01  Risk models & research epistemics
 └─ Ch.02  Evaluation science & experimental design  ── P01 harness
                    │
    ┌───────────────┼────────────────────┐
 ALIGNMENT       AI SECURITY          EVALUATIONS &
 RESEARCH        ENGINEERING          ASSURANCE
 Ch.03→04→05     Ch.12→13→14→15       Ch.05→08→17
 Ch.07, 09–11    Ch.16, 19            Ch.22→23
 P02,P04,P05,P06 P07 (+P08 shared)    P03,P08,P09
    └───────────────┼────────────────────┘
        Ch.20 misuse & release · Ch.21 sociotechnical risk
        Ch.24 research practice ── P10 CAPSTONE (or research capstone)
```

Hard prerequisites are listed per chapter in [SYLLABUS.md](SYLLABUS.md) and
enforced by the route pages. The two most common mistakes this diagram
prevents: starting interpretability (Ch.09) before evaluation science
(Ch.02), and starting LLM application security (Ch.13) before adversarial ML
basics (Ch.12).

## Prerequisites (compact)

| Skill | Assumed at | Check via | Refresh via |
|---|---|---|---|
| Python + scientific stack | spine | diagnostic task A | refresher R1 |
| Probability, linear algebra | spine | diagnostic task A | R1 |
| Gradient optimization, PyTorch | Ch.03 onward | task A | R2 |
| Transformers (mechanics) | Ch.04, Ch.09 | task A | R2 |
| Experiment hygiene | Ch.02 | task B | R3 |
| Basic RL / MDPs | Ch.03, Ch.04 | task C | R4 |
| Threat modeling basics | Ch.12–15 | task D | R5 |
| Causal-claims literacy | Ch.17, Ch.21 | task E | R6 |

Full tasks with worked answers: [prerequisites/diagnostic.md](prerequisites/diagnostic.md).
Targeted refreshers: [prerequisites/targeted-refreshers.md](prerequisites/targeted-refreshers.md).

## The three schedules (plus the reviewer's fourth)

Schedules A–C below are the hour-accurate paths for producers of
artifacts. Two newer companions: the
[audit-only route](roadmaps/audit-only.md) for readers and judges
(~120 h, no PyTorch), and [first-90-days.md](roadmaps/first-90-days.md)
— the concrete week-by-week opening for any route, an artifact gating
every Friday.

### A. Focused 12 weeks (~10 h/week, ~120 h total) — a deliberate selection

Completes the spine, **4–5 chapters of one specialization, 2 projects, and a
mini-capstone artifact** — 7–8 of 24 chapters. It does not pretend to cover
the course. Example for the security route:

| Weeks | Units (≈ hours) |
|---|---|
| 1–2 | Ch.01 (8) + Ch.02 (12) |
| 3–4 | P01 evaluation harness, smoke tier (20) |
| 5–6 | Ch.12 adversarial ML (10) + Ch.13 LLM app security (10) |
| 7–9 | Ch.14 agent/MCP security (10) + P07 injection defense (20) |
| 10–11 | Ch.15 red teaming (10) + benign/attack report (10) |
| 12 | mini-capstone: threat model + regression suite (10) |

Other routes substitute their chapters per the route page (alignment: Ch.03,
04, 05, 07 + P04; evaluations: Ch.05, 06, 08, 17 + P03). ~120 h total.

### B. Part-time ~24 weeks (~7 h/week, ~170 h total) — one full specialization

Spine (Ch.01–02, P01) → 8–9 specialization chapters with 3 projects →
comparison notes → a full capstone-equivalent artifact set. You finish with
all portfolio evidence for one route; the other routes' chapters remain
available later.

### C. Open-ended research route — full curriculum + capstone

All 24 chapters, all 10 projects at their full tiers, 20+ paper notes, and
the P10 capstone (or the alternative research capstone: nearest-baseline
replication plus one controlled extension). No fixed weekly load; exit is the
artifact set. Realistic total effort: 350–500 focused hours; plan accordingly
or explicitly switch to schedule A/B.

## Exit criteria (artifacts, per route)

| Route | You are done when you can show |
|---|---|
| Alignment research | a replication with ablation, a critical research memo, and a falsifiable extension proposal (P04–P06 + capstone variant) |
| AI security engineering | a threat model, an isolated attack/defense evaluation with a regression suite, and a remediation report (P07 + Ch.14/15 artifacts) |
| Evaluations and assurance | a dataset card, validated scorers with uncertainty analysis, a monitoring study, and an evidence-backed safety case (P03/P09 + Ch.22 artifacts) |
| Audit-only (the reviewer's route) | the ability to name any safety report's weakest link, audit a citation one fetch from its primary source, and write the one-page structured critique — reading competence, priced at ≈120 h with no PyTorch ([route page](roadmaps/audit-only.md)) |

Each chapter's own completion criteria (listed in the chapter) are the
intermediate gates; these are the route-level exits.

## Checkpoints (narrow the problem before the capstone)

1. **After the spine:** your preregistered evaluation plan from Ch.02 is
   reviewed against its rubric — if the plan cannot name its denominator,
   stop and fix it before specialization.
2. **Mid-route:** one project report passes self-review against the
   experiment-report template (hypotheses, stopping rules, error analysis).
3. **Pre-capstone:** a one-page research proposal with the nearest baseline
   named and a falsifiable question — the capstone builds only after this
   narrows.

## The AI Safety Academy — the guided 30-day path

The Academy is the structured-learning layer built over this same course:
[academy/index.html](academy/index.html), a dependency-free web app that
runs offline from the repository (no account, no network). It sequences the
same 24 chapters and 10 projects as a path of 30 **days** — units of
study, never calendar dates — with a prerequisite diagnostic on Day 01,
four cumulative checkpoints (Days 07, 15, 24 and 30), a Lesson Player in
three modes (Essential ~60, Standard ~120, Deep ~210 honest minutes a
day), in-browser labs held to the projects' own Python packages, a
spaced-repetition review queue scheduled relative to when you actually
study, a mastery dashboard, and a capstone. It does not replace this
roadmap: the week-based routes below stay the plan for people who have
longer than a day at a time.

All 30 days are built as the acceptance list specifies it (2026-12-30);
what completion does and does not mean is in
[academy/README.md](academy/README.md). The rule that kept the build honest
still holds: a day is shown as available only when both its lesson and its
bank exist on disk, and nothing is claimed that is not on disk — the live
state is the Academy section of the [dashboard](index.html) and the
`academy:` block of `planning/content-matrix.yaml`; the plan and the
acceptance list are in [planning/ACADEMY_PLAN.md](planning/ACADEMY_PLAN.md). The engine
schedules reviews on configurable intervals (the default 1/3/7/14/30
days is a starting default, not an optimum) and its six-level mastery
ladder is a transparent heuristic, not a calibrated score.

## What you will NOT get

No certification, no expertise guarantee, no career promise. The course
builds demonstrable skills and evidence; what that becomes is up to you and
your reviewers.

## The session-3 layer (2026-10-27): the lecture library

The [lecture library](courses/README.md) added the video-course
companions: four courses, 57 verified videos, 61 companion notes (the
2026-10-27 state; the library has since grown to six courses and 117
companion notes, per the library page), per-course pedagogy analyses, and
study plans scheduling the watching
against the chapter sequence. Chapters now carry watching-companions
blocks; the AWESOME index carries the full-courses track; and the
link instrument's rotation 4 (2026-10-27) verified every new URL
live before it landed.

## The session-2 layer (2026-10-25)

Every route now carries: its [progress tracker](roadmaps/progress/README.md)
(artifact-gated milestones with self-audit questions), its session-2
reading spine (route-page blocks), and the dashboard's progress
widget rendering the checkboxes. The audit-only route gained the
[judge's audit](planning/SESSION2_JUDGE_AUDIT.md) as its method
exemplar. The map's shape is unchanged — the spine was complete at
150 commits; session 2 deepened coverage (74 notes, 43 cards, 14
incidents, 12 comparisons) and added the tracking layer the owner
asked for, without moving a single chapter.

The session closed at its 300-commit target with the judged gaps
G1–G7 all CLOSED (the closure table lives in the
audit), the closing surface swept — seven drifted count surfaces
fixed and now pinned by a standing test — and the corpus citable
as version 2.0.0. What did NOT change: the not-executed tiers stay
not-executed in writing, and the token the owner supplied for
pushes stays to-be-rotated — both recorded in planning/STATUS.md.

## Beginner on-ramp —

Beginner on-ramp (2026-11-03): the DataCamp course (~1 hour, graded, no prerequisites) is the fastest first step on any route — pairing in [the DataCamp companion](courses/datacamp-ai-security-risk/README.md).

## Practitioner on-ramp (2026-11-03)

The CampusX *AI Security & Guardrails* course is the build layer for the Ch. 13–16 block — pairing in [the CampusX companion](courses/campusx-ai-security-guardrails/README.md).
