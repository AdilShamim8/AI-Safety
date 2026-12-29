# AI Safety Academy — Learn, Practice, Research

A structured learning layer on top of this repository's curriculum: a
30-day path (Day 01 … Day 30, never calendar dates) over all 24 chapters
and 10 projects, with retrieve-before-explain lessons, adaptive practice,
spaced review, cumulative checkpoints, rubric-based practical
assessments, and a capstone. Free, offline, no account, no API key; every
learner's progress stays in their own browser.

> **Build state (honest, 2026-12-29): under construction.** The Academy
> is being built in session 16 as one verified unit at a time. Right now
> this directory holds the learning-science basis
> ([PEDAGOGY.md](PEDAGOGY.md)), the data contract
> ([SCHEMA.md](SCHEMA.md)) with its validator, the 30-day path registry
> (`data/path.js`), and the app shell: `index.html` opens to Start Here,
> the 30-Day Path and the Lesson Player (`/lesson/day-NN` — retrieve
> before explain, three modes, hints and "not sure" recorded, a cumulative
> assessment and a rubric self-assessed artifact) and the Practical Labs
> route (`/labs/<id>`): a project's deterministic organism re-implemented in
> the browser and held, by the test suite, to the values the Python package
> computes on the project's committed cases (the P01 evaluation harness is
> the first). The engine core — store, scheduler, mastery, grading and
> adaptive selection — is in `js/core/` and tested headlessly. Lessons and banks land one day at a
> time; the generated manifest (`data/manifest.js`) is what tells the
> truth about which days have content, and the Path and Start Here read
> it, so an unbuilt day is shown as such rather than as a dead link. The
> remaining views (Practice Arena, Review Center, Mastery Dashboard,
> Diagnostic, Labs, Research Lab, Interview Preparation, Capstone,
> Portfolio) land unit by unit. The acceptance checklist in
> [planning/ACADEMY_PLAN.md](../planning/ACADEMY_PLAN.md) is ticked only
> as each item genuinely lands, and the unit ledger is the session-16
> table in [planning/STATUS.md](../planning/STATUS.md). This paragraph is
> rewritten at each milestone.

## What it is for

The chapters teach at depth and grade their exercises against assessor
rubrics; the projects are deterministic organisms you run and report on.
The Academy adds the layer the repository did not have — the repository
says of itself that it "preaches but never quizzes": bounded daily
sessions, immediate feedback, a review queue that persists, and a mastery
view that shows the evidence behind every level.

It does not replace the chapters, projects, routes or schedules; it
sequences them. Every lesson links into the chapter it teaches and the
project it practices, and never restates them.

## How it will be used

- **Online:** `https://adilshamim8.github.io/AI-Safety/academy/`
- **Offline:** clone or download the repository and open
  `academy/index.html` in a browser — no server, no build step, no
  network. Progress is stored in the browser (`localStorage`) and can be
  exported to a JSON file and imported elsewhere.
- **Modes:** Essential (~60 min/day), Standard (~120), Deep research
  (~180–240). Modes change depth and workload, never the label of
  competence; all 30 days are reachable in every mode.

## Design and limits

- Architecture: [ADR-0005](../planning/decisions/0005-academy-learning-layer.md)
  — static, dependency-free, classic-script data files, generated indexes.
- Learning science and its limits: [PEDAGOGY.md](PEDAGOGY.md). The mastery
  estimate and the interval table are transparent heuristics, labelled as
  such; no learner study has evaluated the Academy.
- Data contract for lessons, item banks and labs: [SCHEMA.md](SCHEMA.md),
  enforced by `scripts/validate_academy.py` and `tests/test_academy_data.py`.

## Licensing and authorship

- Original code, tests and generators: MIT under the repository
  [`LICENSE`](../LICENSE). Original instructional prose (lesson text, item
  banks, rubrics, this directory's Markdown): CC BY 4.0 under
  [`LICENSE-DOCS`](../LICENSE-DOCS). The Academy imports no third-party
  code, text or data; project case data shipped to the browser is derived
  from the repository's own committed files, whose own terms (recorded in
  [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)) continue to apply.
- The Academy's lessons, item banks and labs were produced by the
  repository's build agent (an LLM) under the owner's direction. Every
  cited source is in the registers at the access level recorded there; the
  owner should review answers and feedback before relying on them.
