# AI Safety Academy — Learn, Practice, Research

A structured learning layer on top of this repository's curriculum: a
30-day path (Day 01 … Day 30, never calendar dates) over all 24 chapters
and 10 projects, with retrieve-before-explain lessons, adaptive practice,
spaced review, cumulative checkpoints, rubric-based practical
assessments, and a capstone. Free, offline, no account, no API key; every
learner's progress stays in their own browser.

> **Build state (honest, 2026-12-30): the 30-day path is complete as its
> acceptance list specifies it.** Every day of the path carries its data
> on disk: 26 lesson days each with a lesson and a bank (2,252 items over
> 150 concepts; 30 to 132 items per bank), four cumulative checkpoints
> (Days 07, 15, 24 and 30; 35, 36, 40 and 40 unassisted items), and the
> 40-item prerequisite diagnostic. Twelve labs run in the browser — all ten
> projects and two further ports of P06's organism for Days 13 and 14 — each
> held by the test suite to the values its Python package computes. Every lab
> runs on synthetic or scripted teaching data (authored cases, seeded
> generators: no real-world data, no model output) and says so on its own
> page, in the Labs list and in every lesson's lab block; the five data kinds
> behind every number in the repository are in
> [planning/DATA_PROVENANCE.md](../planning/DATA_PROVENANCE.md). The
> For every concept, the chain from its prerequisites and sources to its
> questions, lab, checkpoint items and mastery evidence is in
> [planning/TRACEABILITY.md](../planning/TRACEABILITY.md). The
> sixteen views (the Tutor page among them) and the question component are
> in `js/views/`, the engine in
> `js/core/` (136 headless Node tests through the pytest wrapper); the data
> contract ([SCHEMA.md](SCHEMA.md)) is enforced by
> `scripts/validate_academy.py`, and the generated manifest
> (`data/manifest.js`) still tells the truth about which days have content
> — the Path and Start Here read it, never memory. The acceptance checklist in
> [planning/ACADEMY_PLAN.md](../planning/ACADEMY_PLAN.md) is fully ticked,
> each line with what was actually verified; the unit ledger is the
> session-16 record in [planning/STATUS.md](../planning/STATUS.md).
>
> What this does NOT mean: the item banks were authored in one pass with
> every key recomputed against its chapter, not trialled on learners; the
> mastery estimate is a transparent heuristic, not a calibrated score; the
> labs port the deterministic tiers of the projects, not their torch tiers;
> the accessibility checks are instrument audits (names, heading order,
> focus, overflow at four widths), not a WCAG certification; charts
> are drawn in CSS pixels at the width of their host and every label measures
> 12 px or more from 320 to 1440 px, and at 200% text no page scrolls sideways
> while a chart's labels do leave their figure (the table behind every chart
> is the view that scales); all measured in desktop Chromium only: no
> physical phone, iOS Safari or Firefox has been available to the build);
> and the chapters carry inconsistencies the authoring runs recorded
> for their owners (the ledger lists them by chapter). This paragraph is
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
  exported to a JSON file and imported elsewhere. A merge keeps the newer
  copy of each record and every attempt from both browsers; nothing you
  wrote is dropped; the import page shows what a file would do before it is
  applied and can be undone until the next import.
- **Modes:** Essential (~60 min/day), Standard (~120), Deep research
  (~180–240). Modes change depth and workload, never the label of
  competence; all 30 days are reachable in every mode.
- **A tutor, optional:** [tutor/index.html](tutor/index.html)
  (`https://adilshamim8.github.io/AI-Safety/academy/tutor/`) is one address
  to paste, with its starter prompt, into your own AI assistant. The page
  gives the assistant a bounded guide and a manifest of the curriculum's
  public pages — never a question, an answer key or a checkpoint. Nothing in
  the Academy talks to it, and nothing you do here reaches it; what you
  paste is your choice.

## Design and limits

- Architecture: [ADR-0005](../planning/decisions/0005-academy-learning-layer.md)
  — static, dependency-free, classic-script data files, generated indexes.
- Learning science and its limits: [PEDAGOGY.md](PEDAGOGY.md). The mastery
  estimate and the interval table are transparent heuristics, labelled as
  such; no learner study has evaluated the Academy. The tutor page's guide
  restates those rules for an assistant chosen by the learner; which model
  reads it is theirs to know, and no study of a tutor exists here.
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
