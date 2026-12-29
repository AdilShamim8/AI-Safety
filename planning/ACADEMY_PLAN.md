# ACADEMY_PLAN — the AI Safety Academy implementation manifest and acceptance checklist

> Session 16 (opened 2026-12-29). Owner-directed mission: build the
> **AI Safety Academy — Learn, Practice, Research** as a structured
> learning layer on top of the existing curriculum, with at least 150
> genuine commits. This file is the planning record Phase Zero produced
> **before** any feature work: the audit's answers, the architecture, and
> the acceptance checklist. Boxes are ticked in the same commit as the unit
> that satisfies them, never in advance (AGENTS.md honesty rules). Live
> unit-level evidence is the session-16 ledger in
> [STATUS.md](STATUS.md).

## 1. Phase-zero audit (2026-12-29, commit 0f9bc88, 977 commits)

Baseline verified green before any new work: 995 tests (993 passed, 3
ml-gated skips) in 158 s, `ruff` clean, `black` clean, `validate_repo`
OK, `audit_missing` 0 hard findings / 78 soft notes, working tree clean
on `main`, remote `HEAD` equal to local.

### 1.1 What learning content already exists

| Layer | What is there | Where |
|---|---|---|
| Chapters | 24 complete units, each `README.md` (ten-element structure) + `solutions.md`; **72 exercises** (2–5 per chapter) with hints, worked solutions and assessor rubrics | `chapters/NN-*/` |
| Projects | 10 runnable, deterministic, stdlib-first organisms (7 `implemented`, 3 `experiment-executed`: P03, P04, P06); core packages under `src/ai_safety_course/` | `projects/pNN-*/` |
| Prerequisites | A five-task self-graded diagnostic (A–E) with worked answers and skip guidance; six targeted refreshers R1–R6 | `prerequisites/` |
| Schedules | Week-by-week routes only (12 weeks, ~24 weeks, open-ended); a first-90-days plan; artifact-gated progress trackers | `roadmaps/` |
| Lecture library | Six external course companions, 117 notes, 74 open-ended self-assessment prompts | `courses/` |
| Research | 74 paper notes, 12 comparison notes, 14 incident reviews, a 288-entry source register and a 244-entry claims register | `research/` |
| Interviews | 5 role pages, ~43 question-bank items, 6 take-home formats, market notes | `interviews/` |

### 1.2 What is missing for a beginner, and what the Academy must add

- **Nothing interactive and nothing persistent.** The repository
  "preaches but never quizzes" (its own words in the DataCamp companion)
  and refers to "this repository's flashcard method" although no
  flashcard, quiz, or review artifact exists. No learner state is stored
  anywhere; the dashboard has no `localStorage` and no answer checking.
- **No day-level path.** The finest schedule is week-by-week; nothing
  sequences the chapters into bounded daily study sessions with time
  budgets.
- **No assessment engine.** Chapter exercises are graded by the learner
  against a rubric; there is no auto-graded retrieval practice, no
  adaptive selection, no spaced review queue, no cumulative testing
  instrument, and no machine-readable mastery view.
- **Prerequisites are assumed, not built.** The diagnostic tells a learner
  which refresher to do; the Academy must carry the prerequisite
  micro-lessons (probability, ML mechanics, transformers, RL, experiment
  hygiene) *inside* Day 01 so the path is usable from a weaker baseline.
- **Practice and capstone are disconnected from feedback.** Projects run,
  but there is no practice arena that diagnoses an error, names the
  skill gap, and re-assigns a different exercise for the same skill.

### 1.3 What is reused rather than duplicated

The Academy is a **layer, not a second curriculum**. It reuses: the
24 chapters as the deep-reading layer every lesson links into; the 72
chapter exercises as the independent-practice homework (linked, never
re-typeset); the 10 project organisms as the Practical Labs (the exact
README commands, plus faithful in-browser ports for interactive
exploration); `prerequisites/diagnostic.md` tasks A–E as the diagnostic's
domain structure and the R1–R6 refreshers as its remediation output; the
lecture-library companions, paper notes, incident reviews, glossary and
datasets as the Resource Library (all links); `interviews/` as the
Interview Preparation bank (prompt text parsed from the files, answers
linked); `templates/` (research-proposal, safety-case, threat-model,
experiment-report) as the Capstone and Portfolio skeletons. Nothing in
`chapters/`, `projects/`, `courses/`, `research/notes/`, `datasets/` is
rewritten.

### 1.4 How the Academy integrates without a second source of truth

- One data tree, `academy/data/`, written as strict JSON wrapped in a
  `ACADEMY_DEFINE(...)` call (classic script so it also loads under
  `file://`). Every derived index (concept registry, resource library,
  interview bank, project case data) is **generated** by
  `scripts/build_academy_data.py` from the repository's own files and
  freshness-tested, the same contract `index.html` already follows.
- The dashboard gains one `#academy` section whose payload is read from
  the same `academy/data/path.js`; `tests/test_dashboard.py` compares the
  committed `index.html` against a fresh build.
- Lesson content cites only ids that already exist: chapter paths,
  project paths, `SRC-*` register ids, `CLM-*` ids, note filenames. A
  validator refuses anything else, so no claim can outrun the registers.
- New sources enter the Academy only through `research/source-register.yaml`
  (the 14-field schema, verified before registration). The learning-science
  sources are registered there in unit E3 (the next free paper ids).
- The Academy is tracked in `planning/content-matrix.yaml` under a **new
  `academy:` key** — never appended to `chapters:`/`projects:`, whose
  audit is pinned at 34 units.

### 1.5 What must be preserved

All 995 existing tests and their pins (README suite breakdown and
`N-test suite` mentions; `N sources`/`N claims` on README/FAQ/CITATION;
`N tests (R repo + P P01)` in the P01 README; `code + N tests green` in
P02/P03; `audit_content_matrix() == 34`; `chapters == 24`/`projects == 10`;
the 363-row glossary pin; the dashboard's self-containment, 3-`tabwrap`,
zero-`<img>` and responsive pins; the `S\d+-P\d+` STATUS row grammar).
The dashboard generator, the validators, CI, the licensing map, and every
existing chapter, project, note, card, register and template.

### 1.6 Conflicting, outdated or unsupported claims found (to fix forward)

| Claim | Truth | Disposition |
|---|---|---|
| `SYLLABUS.md:69` "Rubrics live in `assessment/` as chapters land" | no `assessment/` directory has ever existed; rubrics live in each `solutions.md` | corrected in the audit-drift unit |
| `SYLLABUS.md:65` "two demanding exercises" per chapter | 2–5 per chapter, 72 in total (pinned by `test_exercise_alignment.py`) | same unit |
| `CONTRIBUTING.md` "13-field schema" | the validator requires 14 fields | same unit |
| README structure table "174 tests" for the from-scratch track | 176 collected | same unit (and kept in sync by the count-sync step thereafter) |
| README/START_HERE/ROADMAP/courses honesty-ledger "57 verified videos with 61 companion notes" | a dated 2026-10-27 snapshot; the library now carries 117 notes | same unit, restated as a dated snapshot |
| `roadmaps/progress/audit-only.md` "eleven incident reviews", `first-90-days.md` "the three incident reviews", `MAINTENANCE.md` "the three existing notes" | 14 incident reviews | same unit |
| `datasets/README.md` heading "43 verified datasets" | 48 cards | same unit |
| P02 README tree block "157 tests" | 150 | same unit |

None of these are Academy defects; they are corrected because the
contract asks for unsupported status claims to be surfaced, and because
the Academy's lessons link into these surfaces.

### 1.7 Legal and licensing

- Original code (the engine, labs, generators, tests): **MIT** under the
  existing `LICENSE`. Original instructional prose (lesson text, item
  banks, rubrics, pedagogy notes, generated learner-facing documents):
  **CC BY 4.0** under `LICENSE-DOCS`. `THIRD_PARTY_NOTICES.md` gains a
  row stating the Academy imports no third-party code, text or data.
- Project case data shipped to the browser is produced from the
  repository's own committed YAML by the generator; the datasets it
  derives from keep their own terms (TruthfulQA's Apache-2.0 attribution
  and BE-Reliable's CC BY 4.0 notice already in the notices file).
- No learner data leaves the browser: state lives in `localStorage`
  only, there is no telemetry, no account and no network call. The
  Academy is therefore not human-subjects research
  (`RESPONSIBLE_RESEARCH.md`).
- **Authorship statement** (the repo's own honesty convention from
  session 15): the Academy's lessons, item banks and labs were produced by
  the repository's build agent (an LLM) under the owner's direction.
  Every cited source was verified against the registers or the Crossref/
  PubMed/arXiv record before use, and the owner should review before
  relying on any item. Stated on the Start Here page and in
  `academy/README.md`.

## 2. Architecture (ADR-0005)

```
academy/
  index.html            the app shell: one page, hash routes (#/lesson/day-05 …)
  academy.css           tokens reused from the dashboard; phone-first; print
  js/                   vanilla ES2020, zero dependencies, no build step
    core/  util · store (localStorage, import/export) · scheduler (SRS)
           mastery · grading · select (adaptive choice) · router
    views/ start · diagnostic · path · lesson · map · practice · labs ·
           review · mastery · research · interview · capstone · portfolio ·
           library · io
    viz/   chart kit (SVG, no <img>) + bespoke per-day diagrams
    labs/  faithful in-browser ports of the P01–P10 deterministic cores
  data/    path.js · banks/day-NN.js · lessons/day-NN.js ·
           diagnostic.js · checkpoints/ · generated: concepts, library,
           interview, project case data
  README.md · SCHEMA.md · PEDAGOGY.md
tests/test_academy_*.py   data validators + Node-driven engine tests
scripts/build_academy_data.py   generated data; freshness-tested
```

Decisions (full reasoning in ADR-0005): a static, dependency-free app;
classic-script data files so `file://` works; hash routing; a heuristic
and clearly labelled mastery model; spaced intervals as **configurable
defaults** (1/3/7/14/30 days) never presented as an optimum; honest
self-assessment for free text (keyword matching is never used to grade
meaning); Jekyll-safe output (no Liquid double-curly or percent-brace
sequences — named here, never printed: printing them is what broke the Pages
build at 7f85b07 — and no `_`-prefixed directories)
so GitHub Pages keeps serving the root site unchanged.

## 3. The 30-day path (Day 01 … Day 30; never calendar dates)

Mapping verified against `SYLLABUS.md` (hard prerequisites and project
attachments). Phases 1–3 follow the owner's contract through Day 21; the
contract text was truncated mid-Day-21, so **Days 22–30 were designed by
the build following the contract's own pattern** (chapter → day, with
Teach / Practical / Visualization / Artifact) and are labelled `[designed]`.

| Day | Title | Chapters | Projects | Kind |
|---|---|---|---|---|
| 01 | Diagnostic and AI safety foundations | prerequisites | — | diagnostic + lesson |
| 02 | Risk modeling and research epistemology | 01 | — | lesson |
| 03 | Evaluation science and experimental design | 02 | — | lesson |
| 04 | Build an evaluation harness | 02 | P01 | lab lesson |
| 05 | Specification and reward hacking | 03 | P02 | lab lesson |
| 06 | Preference learning and post-training | 04 | P04 | lab lesson |
| 07 | Foundation mastery checkpoint | 01–04 | — | checkpoint |
| 08 | Scalable oversight | 05 | P05 | lab lesson |
| 09 | Honesty, uncertainty and calibration | 06 | P03 | lab lesson |
| 10 | Deception, scheming and evaluation awareness | 07 | — | lesson |
| 11 | AI control and monitoring | 08 | P08 | lab lesson |
| 12 | Mechanistic interpretability foundations | 09 | P06 | lab lesson |
| 13 | Sparse features and circuits | 10 | P06 | lab lesson |
| 14 | Behavioral steering and representation interventions | 11 | P06 | lab lesson |
| 15 | Alignment and interpretability mastery checkpoint | 01–11 | — | checkpoint |
| 16 | Adversarial machine learning | 12 | — | lesson |
| 17 | LLM application security | 13 | — | lesson |
| 18 | AI agent, tool and MCP security | 14 | — | lesson |
| 19 | Red teaming and defensive evaluation | 15 | P07 | lab lesson |
| 20 | Privacy and AI supply-chain security | 16 | — | lesson |
| 21 | Distribution shift and deployment reliability | 17 | P09 | lab lesson |
| 22 | Reasoning faithfulness and monitorability `[designed]` | 18 | — | lesson |
| 23 | Multimodal and embodied safety `[designed]` | 19 | — | lesson |
| 24 | Security and deployment mastery checkpoint `[designed]` | 12–19 | — | checkpoint |
| 25 | Misuse, dangerous capabilities and release evaluation `[designed]` | 20 | — | lesson |
| 26 | Sociotechnical and systemic risk `[designed]` | 21 | — | lesson |
| 27 | Safety engineering and assurance `[designed]` | 22 | P10 | lab lesson |
| 28 | Governance and standards `[designed]` | 23 | — | lesson |
| 29 | Research practice and capstone execution `[designed]` | 24 | P10 | capstone |
| 30 | Final mastery checkpoint, dossier and portfolio `[designed]` | 01–24 | P10 | checkpoint |

Coverage: 24/24 chapters (01–17 on Days 02–21 except the checkpoints;
18–24 on Days 22–29), 10/10 projects (P01 04 · P02 05 · P04 06 · P05 08
· P03 09 · P08 11 · P06 12–14 · P07 19 · P09 21 · P10 27/29/30), four
cumulative checkpoints (07, 15, 24, 30).

## 4. Scientific method implemented (sources verified before registration)

| Method | Implementation | Evidence base (registered: `SRC-PAPER-157` … `-181`; claims `CLM-0262` … `CLM-0285`) |
|---|---|---|
| Retrieval practice | every lesson opens with retrieve-before-explain items; solutions render only after an attempt; cumulative and delayed retrieval at checkpoints | Roediger & Karpicke 2006 · Karpicke & Blunt 2011 · Adesope et al. 2017 · McDaniel et al. 2007 |
| Spaced repetition | per-item scheduler, defaults 1/3/7/14/30 days measured from each actual review; errors reschedule earlier; queue persisted | Cepeda et al. 2006 |
| Cognitive load | one concept per unit in the order activate → idea → example → visualization → notation → implementation → application | Sweller, van Merriënboer & Paas 2019 · Sweller, Ayres & Kalyuga 2011 (book) |
| Worked examples, faded | full → partial → guided → independent → transfer; hints recorded and never counted as mastery | Atkinson et al. 2000 · Renkl, Atkinson & Große 2004 |
| Feedback and formative assessment | immediate, specific, explanation-first feedback on every graded item; days gated by demonstrated performance | Hattie & Timperley 2007 · Black & Wiliam 1998 |
| Interleaving | paired-concept mixed sets after foundations (calibration × shift, threat modeling × evaluation design, reward hacking × oversight, interpretability × causal reasoning, security controls × assurance) | Rohrer & Taylor 2007 · Rohrer, Dedrick & Stershic 2015 |
| Self-explanation and elaboration | explain-in-your-own-words prompts with essential-idea checklists, misconception checks and model explanations revealed after an attempt; rubric self-assessed | Chi et al. 1989 · Chi et al. 1994 · Bisra et al. 2018 |
| Deliberate practice | every error records the skill gap and assigns a different item on the same skill | Ericsson, Krampe & Tesch-Römer 1993 |
| Mastery and transfer | level ladder (recognition → recall → application → analysis → independent transfer → research competence) with distinct-session and delayed-retrieval conditions; never time-on-page | Barnett & Ceci 2002 · Kulik, Kulik & Bangert-Drowns 1990 · Soderstrom & Bjork 2015 |
| Active learning | the ICAP framework as the design vocabulary for constructive and interactive tasks | Chi & Wylie 2014 · Freeman et al. 2014 · Dunlosky et al. 2013 |
| Prior knowledge and adaptation | diagnostic-driven refreshers, easier items after errors, harder after streaks | Kalyuga 2007 |
| Visualization | interactive SVG with a table view for every chart | Mayer 2009 (book; description only) |

All 25 sources were verified by Crossref title search **and** direct DOI
lookup before registration (four remembered records were wrong and were
corrected from the record, not from memory); the access level achieved is
`abstract-read` for 23, `metadata-only` for the 2011 book and
`page-inspected` for Mayer's description — no full text was obtainable
from this network, so nothing is quoted beyond the abstracts
(`academy/PEDAGOGY.md` §5). One candidate (Kapler et al. 2015) was
dropped for lack of an abstract.

The registration commit records the access level actually achieved for
each source. Nothing here is presented as a validated psychometric
model: the mastery estimate is a transparent heuristic described in
`academy/PEDAGOGY.md`, and the interval table is a configurable default.

## 5. Modes

Essential (~60 min), Standard (~120 min), Deep research (~180–240 min) —
depth and workload differ, never the label of competence; all 30 days are
reachable in every mode; continuation paths (refreshers, the week-based
schedules, the capstone variants) are listed for learners who need longer.

## 6. Acceptance checklist (tick only in the commit that satisfies the item)

### Phase zero
- [x] Audit complete; baseline gates green before new work (0f9bc88)
- [x] `planning/ACADEMY_PLAN.md` manifest + checklist committed
- [x] ADR-0005 accepted
- [x] Learning-science sources verified and registered; counts resynced; dashboard regenerated
- [x] Audit drift corrected forward (§1.6)

### Engine
- [x] App shell, router, storage, import/export — loads from file:// and from the production URL with zero network requests; export, import, a malformed file refused and the typed reset exercised on the live site
- [x] Path registry (30 days) + the manifest's concept index + the Concept Dependency Map view
- [x] Grading, scheduler, mastery, adaptive selection — Node-tested (107 headless Node tests via the pytest wrapper: engine + ten lab parity suites)
- [x] Prerequisite Diagnostic (tasks A–E) → personalized profile + baseline skills report — engine and view verified; the 40-item diagnostic bank landed with Day 01
- [x] Lesson Player with three modes; retrieve-before-explain gating; hints recorded (interaction smoke + Chromium render at 360/390/768/1440, clean console)
- [x] Practice Arena (deliberate practice loop) + Spaced Repetition Review Center (persisted queue) — views audited at 360/390/768/1440
- [x] Mastery Dashboard with the six competence levels — every estimate shown with the evidence behind it and labelled a heuristic
- [x] Checkpoint framework + cumulative/delayed testing + remediation + competency reports — engine and runner verified; Day 07's data authored (35 items over 31 concepts of Days 01–06) and exercised through the real engine; Days 15, 24 and 30 not yet
- [x] Practical Labs: in-browser ports parity-checked against the Python organisms — all ten projects ported (P01–P10) plus two further ports of P06's organism for Days 13 and 14 (`feature-probe`, `steering-clamp`), each parity-tested against its package
- [x] Visualization kit + per-day interactive visualizations — the kit (six kinds, each with a Chart/Table toggle and a table view), charts on every lesson day; every svg carries an aria-label and the rendered audit refuses an unlabelled svg (a full WCAG audit of the chart markup was not run and is not claimed)
- [x] Research Lab · Interview Preparation · Capstone · Portfolio Builder · Resource Library — built and audited at 360/390/768/1440; the capstone's day-29 data is not yet authored

### Content — every day substantive, no placeholders
- [x] Day 01 … Day 06 (phase 1 lessons)
- [x] Day 07 checkpoint
- [x] Day 08 … Day 14 (phase 2 lessons) — all landed (08–14, each lab day with its lab)
- [x] Day 15 checkpoint (36 items over Days 01–14, simulated through the real engine)
- [x] Day 16 … Day 23 (phase 3 lessons) — all landed (16–23, lab days 19 and 21 with their labs)
- [x] Day 24 checkpoint (40 items over Days 01–23)
- [x] Day 25 … Day 29 (phase 4 lessons + capstone) — all landed (25–29, lab day 27 with its lab, Day 29 the capstone day's lesson)
- [x] Day 30 final checkpoint (40 items across the 26 lesson days, nine on the capstone day)
- [x] Interleaved review sets for the five paired-concept families — every lesson carries an interleave block over its day's pairings, and the Practice Arena offers each of the five families (PEDAGOGY.md row 6) as a mixed set that alternates its two sides and takes the least-seen items (`A.review.familyQueue`, Node-tested against the committed banks)

### Integration and honesty
- [x] Dashboard `#academy` section generated from `academy/data/path.js` and the manifest; `index.html` regenerated; freshness test extended
- [x] README, START_HERE, ROADMAP, FAQ, SYLLABUS, CHANGELOG, MAINTENANCE, CONTRIBUTING and THIRD_PARTY_NOTICES updated with truthful status
- [x] `content-matrix.yaml` `academy:` key (rewritten from disk before every unit); STATUS ledger rows with commit shas (continued through FIX-05)
- [x] a11y + responsive tests for the Academy shell — `tests/test_academy_a11y.py` pins landmarks, focus visibility, reduced motion, button types, heading levels, chart labelling, the phone rules and control names; the rendered a11y audit (accessible names, heading order, progressbar semantics) and the visual audit at 360/390/768/1440 run on every landed route
- [x] Offline check: `file://` load with zero external requests on every audited route; progress persists in localStorage and survives export/import
- [x] Full gate green at the closing unit (the whole suite, ruff, black, validate_repo, audit_missing in a clean worktree); CI green on every push since FIX-04 and read after each wave; the remote head verified after every push by the driver
