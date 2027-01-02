# Changelog

All notable changes to this repository are documented here. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); this
project does not yet issue semver releases, so entries accumulate under
Unreleased until a tagged release exists.

## [Unreleased]

### Session 19 — research integrity, evaluation and production (2027-01-01, opened)

- **X12, every remaining bank (S19-U05).** Authored batches applied to the other 29
  banks and the diagnostic: keys strictly longest over all forms 892 → 3 of 1,106
  (0.3 per cent; 932 at the session's opening), tied for longest 23 → 22, the
  authoring queue 877 → 3. AI-authored, human review none. The three left are
  Day 27 items whose keys teach a one-number deployability gate the package no
  longer computes (S19-C1, open).
- **What the re-measurement shows (exploratory, v1 items).** On the 36 English
  factual items the v1 pipeline left 7 replies unparsed and the instrument
  made all of them (2 the parser's word boundary, 5 the first-newline cut); on
  the 36 Bengali items it left 35 unparsed — the cut explains 11, the parser
  none, and 24 are non-answers with no number at all. The re-run reproduces the
  committed v1 channel on 36 of 36 Bengali and 34 of 36 English items. The
  verbalized channel stays worse than a constant confidence in both languages;
  the repaired policy does not change its Brier score within the interval.

- **Research integrity (S19-U04).** A specified confidence parser with six
  statuses; paired, clustered, seeded intervals; the verbalized channel
  re-measured on the v1 items with every raw reply kept (partial run, resumable)
  and analysed offline; the v2 protocol (hypotheses fixed before any fresh
  held-out result; eight sources verified on their pages); BE-Reliable v2 with
  stable ids, families, verification, translation provenance, review status,
  controls, checksums and the owner's review queue (72 pairs — 52 imported, 20 fresh — 0 reviewed).
- **CI red on the branch, fixed at the source (S19-U03).** Run 53097967340 failed
  two tests. `test_the_key_spread_and_the_measured_figures`: one Day 02 distractor
  came out exactly as long as its key, so the audit's tied-for-longest count rose
  from 23 to 24 — the item is re-authored with that distractor strictly longer,
  and `scripts/apply_distractors.py` now refuses a tie (a tie is still a give-away).
  `test_p01_quickstart_formula`: the P01 README's quickstart line stated the old
  suite size (1327) while the root README had moved to 1332 — a pinned count
  outside the README that the session's pin sync did not know about; it does now.
  Both escaped a local gate that ran only a chosen subset of tests; the unit
  driver now runs every test file a unit touches, and this unit's gate ran the
  full suite.
- **X12, day-02 (S19-U02).** 40 items whose key was strictly the longest
  option rewritten from an authored batch: day-02 40/47 → 0/47; all forms
  932 → 892 of 1106. AI-authored,
  human review none (the batch's provenance block).
- **The distractor batches say who wrote them (S19-A5).** The batches under
  `planning/distractors/` are AI-authored under the owner's direction; every
  batch now carries a `_provenance` block (author, date, method, human-review
  level and count, a note that no psychometric validation exists), the tool
  refuses a batch without it or with a count that contradicts the level, and
  `--check-all` prints every batch's author and review level. Session 18's
  two batches are labelled in the same unit. **The batch tool takes the
  audit's two single-choice kinds (S19-A4):** `scripts/audit_items.py` counts
  `mc` and `code`; the tool took `mc` only, leaving 47 `code` items with the
  key strictly longest outside the repair procedure.
- **Recovery verified.** `main` at `0da40d0` carries pull request #9 (merged
  by the owner on 2026-12-31): CI run 52896763238 green on 17 steps, the
  Pages build green, 33 of the 33 publishable files the merge changed served
  byte-identical, and the production regression flows (`scripts/live_flows.py`)
  passing — the X09 assessment-after-reload flow included. The register
  `planning/GAP_REGISTER_S19.md` revalidates every claim the brief makes
  against the tree before anything is changed (S19-A1, A2).
- **A dead command in the handoff (S19-A3).** Session 18's "next exact
  action" and the brief recorded `scripts/live_flows.py` with a `--target
  production` flag the script does not have (argparse exits 2); the recorded
  command is now the script's real interface and
  `tests/test_live_flows_cli.py` refuses the dead flag in any planning
  document and checks every recorded flag against the script's own help.

### Session 18 — the final production audit (2026-12-31, opened)

- **State at opening.** `main` at `d2f31b8` (the owner's merges of
  pull requests #7 and #8, U01–U25), the branch three commits ahead,
  production serving `main`, and one failing check on `main` — the
  coverage-inventory test fixed in S17-U27 but never re-run. A draft
  pull request (#9, `academy-repair` into `main`) was opened so the
  pipeline runs on GitHub for every push: its first run
  (52793141506, on `1f9e4f7`) passed all 17 steps — the runner pin and
  the inventory fix are verified on GitHub for the first time. The
  register is `planning/AUDIT_S18.md`.
- **Accessibility, audited with axe-core and fixed at the source.**
  `axe-core` 4.14.1 (MPL-2.0, an exactly pinned development dependency,
  never shipped) ran over production and the committed tree in
  Chromium at 390 and 1280 px, over every view, lesson and lab. On
  the tree before: the Concept Dependency Map nested 85 buttons inside
  an SVG with role `img` and named each without its visible text; the
  Mastery view's tags measured 4.27:1 and 4.34:1; every scroll region —
  eight table scrollers and, in every lesson, its code blocks, code
  stimuli and prompt templates — could not be scrolled by keyboard.
  Fixed: the map is a named `group` of buttons whose accessible names
  start with their visible text; the tags use colours at 7.47:1 and
  5.51:1; one helper (`U.tabwrap`) builds every table scroller as a
  focusable, named region, and the router makes an overflowing code
  block, stimulus or template focusable after a render, on resize and
  on every DOM change. Held by `tests/browser/test_axe.py` (6: every
  view at two widths, every lesson and lab at 390 px, zero violations
  and no control under 24 x 24 px — red on the tree before) and four
  static tests in `tests/test_academy_a11y.py`.
- **Phone targets and a Firefox-only clip.** Header links (23.6 px),
  disclosure summaries (22.3 px), number inputs (21 px), the chart
  reset button and a lab checkbox (13 px) now meet the 24 x 24 px
  minimum of WCAG 2.5.8. In Firefox the axis ticks of two bar charts
  (Day 14, Day 26) started 1.4 px left of the figure: the label
  column is now measured from the widest tick (`axisPad`); 93 lesson
  rows in Firefox at 320, 390 and 1280 px, none clipped. WebKit could
  not be launched in the workspace (no administrator for its system
  libraries) and is not verified.
- **The dashboard: a 12 px floor, 24 px links and generated counts
  (S18-U30).** The same audit measured about 4,100 text elements under 12 px
  on production at every width (ids at 10–11.5 px, stacked-cell values at
  10.08 px through `code, .mono` at .84 em, access-level labels at 10 px,
  chapter keys at 9.5 px) and header, project and course-entry links 20–23 px
  tall. The template's fifty-eight declarations under 12 px and its relative
  sizes now have a 12 px floor; the header, facts, project and course-entry
  links are 24 px tall. The compute-tier count is written into the page at
  build time — before, the sentence read blank without JavaScript — and the
  prose counts ("three real-model experiments", "the three required") are read
  from the page's own data instead of typed; a placeholder that survives is a
  build failure. Measured on the regenerated page at the fifteen release
  viewports: no overflow, no text under 12 px, no control under 24 px, chart
  labels at 12 px, no console error. Held by `tests/test_dashboard.py` and
  `tests/browser/test_dashboard_text.py` (the counter also read with
  JavaScript off).

- **The brief's regression targets, re-verified — and one real defect found
  (S18-U31).** Interview startup, resource destinations, duplicated attempt records and
  saved responses: none reproduce on this tree. A new test runs every interview
  bank from Start through a saved answer, the comparison, Finish, Back to the banks,
  a reload and a restarted session. But assessment completion did fail, on this tree
  and on production: save one free-text answer of Day 04's assessment, reload, then
  answer every other item cleanly — the gate never fired and the day could never
  complete (AUDIT_S18 X09). The question component shows a kept free answer locked
  and never reports it; the gate now counts a kept free answer as a response when the
  form is drawn. `tests/browser/test_assessment.py`
  `::test_a_reload_after_a_free_save_still_lets_the_gate_pass` was red on the tree
  before. **`scripts/live_flows.py`** is a new instrument for the published site —
  the interview banks, the Day 04 assessment, the Tutor entry — run against
  production after any deploy: on 2026-12-31 it passed the interview and tutor flows
  on production and failed the assessment flow on exactly this defect, which is
  live until the owner merges.
- **The five data kinds, declared and shown to learners (S18-U32, AUDIT_S18
  X10).** Every dataset, lab, case set, result record and open protocol is
  now one of five kinds — real benchmark data, real model outputs, data
  derived from authentic results, synthetic teaching data, or a protocol not
  yet run — declared once in `planning/data_kinds.yaml` with the words in each
  file that justify the kind, and rendered by `scripts/build_data_kinds.py`
  into `planning/DATA_PROVENANCE.md` (a ratcheted CI step: an unclassified
  record, a missing path or a lost basis fails). The matrix: 38 entries — the
  twelve labs, eight authored case sets and datasets, fifteen kind-2 records of
  the 2026-12-29 compute tier (local open-weight models, no paid API), three
  derived statistics — 47 catalog rows of kind 1, DS-048 (BE-Reliable,
  course-authored) as kind 4, six open protocols read from the dashboard's own
  list, and the seven-stage learner pipeline with the file behind each stage.
  Before this unit a learner was told nothing about the labs' data: the Labs
  page now states the rule (no lab uses real data because the repository lists
  a real benchmark), every lab page, the list and all twelve lesson lab blocks
  carry "Data in this lab: synthetic teaching data" written from the lab's own
  data (`dataKind`, and `labMeta` in the manifest), and the dashboard's §05
  links the matrix. The Labs list had shown internal ids instead of titles
  (the registry holds a title only after a lab's code loads) — the manifest
  now carries each lab's title. `datasets/README.md` lost two stale
  statements: every entry is an external benchmark (DS-048 is not) and no
  dataset has been executed (TruthfulQA and XSTest were, over derived subsets).
- **The tutor protocol, the learner's guide and five verified sessions
  (S18-U33).** The brief names `LEARN_WITH_AI.md` and
  `academy/TUTOR_PROTOCOL.md`; neither existed — the tutor had an entry page
  (a ten-point guide and an 80-entry manifest, session 17) and a handout, and
  no statement of what a tutor is for, nor any check that one taught from the
  repository. Now: `academy/TUTOR_PROTOCOL.md` — an AI tutor for this course
  is an agent with repository access; fourteen binding rules (ask first, cite
  what you read, never answer an assessment, no progress claims, name the
  data kind, no learning-improvement claims) and fourteen capabilities (T1
  explain a concept … T14 close the session), each with what it reads and
  what it must not do; the session turn by turn; the five personas it is
  tested with. `LEARN_WITH_AI.md` — the learner's guide: what a tutor needs,
  the starter prompt, the fourteen things to ask for, what a tutor will not
  do, five first prompts, how to check a citation, privacy. The manifest is
  now machine-readable (`academy/tutor/manifest.json`, 80 resources with id,
  kind, title, URL and repository path) and the page links all three. Five
  sessions an agent held under the protocol — absolute beginner, Python
  developer, security practitioner, a Bengali-speaking learner (the session
  in Bengali, citations verbatim in English) and an advanced researcher — are
  under `academy/tutor/sessions/` and checked by
  `scripts/tutor_session_check.py` (a CI step): the first turn asks, every
  later turn cites a public page with words verbatim in it, no answer file,
  a closing note of at most eight lines. The learner side of each transcript
  is a scripted persona; no learner study exists and nothing here measures
  learning.
- **The longest-option giveaway, authored down for two days
  (S18-U34, AUDIT_S18 X12).** The item audit measures, per bank, how many
  single-choice keys are strictly the longest option; session 17's repair
  reported it (963 of 1,106, 87%) and ratcheted it but could not fix it by
  shuffling — only authoring does. The first authored batch rewrote the 32
  items of Days 01 and 03 whose key was at least 1.5x its median distractor
  (planning/distractors/day-01.json, day-03.json): every distractor as long
  and as specific as the key and wrong in a way the item's misconception
  names, every short key lengthened with a true continuation, so that no key
  is strictly the longest or strictly the shortest option. Day 01 fell from
  17 of 22 (77%) to 2 (9%) and Day 03 from 17 (77%) to 1 (5%), with no key
  becoming the shortest; over all forms 932 of 1,106 (84%). The remaining
  queue — 882 items across 28 banks — is in `planning/ITEM_AUDIT.md`; the
  share is still a giveaway and this is the honest state. Instruments:
  `scripts/apply_distractors.py` (a batch that would leave the key longest,
  make it shortest or repeat a distractor is refused; `--check-all` is a CI
  step), the audit's ratchet, `tests/test_item_audit.py` with its pins moved
  to the figures measured.
- **The traceability map (S18-U35, AUDIT_S18 X13).** For every one of the
  150 concepts, the chain the brief names — prerequisites, sources, the
  lesson and its chapters, the questions by level, the day's lab, the
  unassisted checkpoint items and the mastery evidence the bank can show — is
  now rendered from the Academy's own data into `planning/TRACEABILITY.md`
  by `scripts/build_traceability.py`, which refuses to run on a broken chain
  (a concept no lesson declares, an item with no concept, a chapter or lab a
  day names that does not exist) and when a learner-facing document claims
  an improvement in learning without a stated limit (no learner study
  exists). Measured: every concept has a lesson, a cited source and
  questions; 147 of 150 have an application-level item; 95 of 150 are tested
  by a cumulative checkpoint and 55 are not (Days 25–28 five each; the
  checkpoints hold one item for most covered concepts, none for the rest).
  That last number is an open finding, reported rather than fixed: the
  checkpoints' coverage of concepts is an authoring job of about 55 items.
  `tests/test_traceability.py` (7) and a CI step hold the map current.
- **Security review and a content security policy (S18-U36).** Reviewed
  in `planning/SECURITY_S18.md`: the Academy's scripts have exactly one
  `innerHTML` sink, fed only by the escape-first builders `U.paragraphs` and
  `U.inline` (27 sites); learner-entered text is never sent through them;
  imports are parsed, migrated and validated; storage is local only; the
  runtime has no dependency. Two things were repaired: `U.inline` let any
  scheme but `javascript:` through as a "relative path" (now only http, https
  and mailto link), and the pages had no content security policy —
  `academy/index.html` carried an inline bootstrap script and one view set an
  inline handler. The Academy page now sends `default-src 'self'; script-src
  'self'; …; object-src 'none'` (no inline script; `'unsafe-inline'` for
  styles only), the bootstrap is `academy/js/boot.js`, the handler an
  `addEventListener`; the tutor entry page, which has no script, carries
  `default-src 'none'`. Verified in Chromium under both mounts: no violation
  on any view, lesson or lab, and every browser fixture fails on a console
  error. The dashboard keeps inline scripts and no policy, stated in a test. The
  policy then refused two habits of the browser suite (an injected axe-core
  script; a bare string polled by `wait_for_function`, which the driver
  evaluates); the suite was repaired, not the policy.

- **200% text: no page scrolls sideways (S18-U37, AUDIT_S18 X15).** The audit
  doubled every computed font size on every route (a text-only zoom's
  emulation). At 390 px eight pages overflowed the viewport — the dashboard
  (173 px of unbreakable code paths, its fact strip, header rows, a result
  table and milestone labels), the research and import forms (a lab form's
  grid track grows with a control's doubled intrinsic width), Day 04's
  command options (a fieldset's min-content), the figure tables of Days 04,
  18 and 28, the evaluation lab's form and the tutor page's address; at
  320 px every lesson's artifact textarea and the research view. Repaired
  with shrink floors, break opportunities, scrollers of their own and rows
  that wrap; the only change visible at 100% is the artifact rubric, whose
  criteria each take their own line. `tests/browser/test_text_zoom.py` holds
  every route under both mounts. Open: chart labels, drawn in fixed CSS
  pixels, leave their figure at 200% text (956 of 3,636 label instances); the
  table behind every chart is the view that scales. The Firefox run of the
  same audit also found the tutor page's strict policy refusing the
  `favicon.ico` Firefox asks every site for (a console error for every
  Firefox visitor); the page now declares an empty icon and allows `data:`
  images for it.

- **Session 18 closed (S18-U38).** Ten units, `6e98708` through this commit:
  the Academy passes axe, the dashboard's text floor, the regression targets
  re-verified and the assessment gate that never fired after a reload (X09,
  critical), the five data kinds, the tutor protocol with five verified
  sessions, the first distractor batch, the traceability map, the security
  review with its content security policy, and 200% text. Open: X12's 882
  items, X13's 55 checkpoint items, X15's chart labels. Not verified:
  WebKit, a physical device, a real text-only zoom. Pull request #9 is the
  reviewable record; `planning/AUDIT_S18.md` names every finding.

### Session 17 — the Academy repair (2026-12-30, opened)

- **Baseline.** The repair contract audits `main` at `ac4e42b`. Every release
  check ran green on that untouched tree before any edit; no accompanying
  patch or ZIP was present, so each fix starts from a failing test written
  here. Work is on the branch `academy-repair`; the session pushed nothing to
  `main` — the owner merged pull request #7 (the first ten units) on
  2026-12-30, and CI for it went red at the Chromium install, twice (below).
- **Added — the real-browser harness.** `tests/browser/` drives the shipped
  Academy in Chromium (Playwright, pinned in the `dev` group), served under
  the GitHub Pages project subpath `/AI-Safety/` by a local server and also
  opened from `file://`; most tests run under both mounts, each with a fresh
  browser profile, and assert that no application exception or console error
  reached the learner. A missing browser fails with instructions, never
  skips. CI installs Chromium and runs it.
- **Added — the JavaScript lint gate.** ESLint with exact pins
  (`package.json`, lockfile committed; `npm ci`; `eslint.config.mjs`), rules
  `no-undef`, `no-redeclare`, `no-dupe-keys`, `no-unreachable`,
  `no-unexpected-multiline`, run by `tests/test_js_lint.py` and in CI. The
  app ships as classic scripts with no build step, so an undeclared identifier
  is a ReferenceError waiting for a click. On the baseline it found four:
  interview.js:46 (`holder`), where Start did nothing in Interview
  Preparation, and two redeclared variables (grading.js, lesson.js).
- **Fixed — Interview Preparation's Start button** raised a ReferenceError
  (`holder` is not defined in `picker`), reproduced in the browser under both
  mounts before the fix; the container is now passed explicitly. The rest of
  the interview flow is tracked in `planning/REPAIR_ISSUES.md` (R02, R11).
- **Added — the issue register and the coverage inventory**
  (`planning/REPAIR_ISSUES.md`, `planning/REPAIR_COVERAGE.md`): every finding
  with its symbol, reproduction, expected versus actual, impact, regression
  test, disposition and evidence; every tracked path by class with the
  instruments that reference it. The inventory is generated
  (`scripts/repair_coverage.py`) and held fresh by a test.
- **Fixed — same-hash navigation and view lifecycle** (S17-U02). `R.go` now
  re-renders explicitly when the hash is unchanged: the Start mode cards,
  the lesson mode buttons, the capstone mark/undo and the interview's "Back
  to the banks" all worked on nothing before (15 browser tests red on the
  baseline). A view can register what a re-render must release; the lesson
  records its elapsed time once, under the mode it was spent in (it was
  duplicated and credited to the newest mode). The lesson's contents links
  were bare `#block-…` anchors that the hash router resolved to "No page";
  they now scroll within the lesson and move focus to the block. Unsaved
  text survives a mode switch; focus is restored to the control used. A save
  that stops persisting (quota, storage withdrawn) is announced at once on
  every page, with the export link.
- **Rebuilt — the Interview Preparation session** (S17-U03). Session sizes a
  bank cannot fill are disabled (a three-question bank offers one or three,
  never five or ten); loading, failed (with Try again) and empty states are
  handled; the comparison cannot be opened before an answer of at least 20
  characters exists and is stated before submission; a double save counts
  once; an unanswered question is an explicit skip and the end of a session
  says attempted, skipped and not reached; answers and the learner's own
  ungraded rating are kept in the browser; a session in progress is resumed
  after a reload from the store; keyboard focus moves with the session.
- **Fixed — the assessment gate** (S17-U04). It fired when the number of
  responses reached the item count and scored only the objective ones, so a
  day passed after one correct objective answer and repeated saves of one
  free answer (reproduced on Day 04 before the fix). Now one result per
  item counts, the expected items must be unique, every required response
  must exist, the denominator is the objective items of the form, and free
  text is required, self-checked and never scored. A failed retake revokes a
  day's completion (the earlier pass stays in a dated history). The actual
  response is stored before feedback shows; a free answer survives a
  reload, export and import; a double click counts once; "1/2" is no longer
  graded as 12.
- **Fixed — repository links** (S17-U05). The Resource Library dropped the
  `chapters/` and `projects/` prefixes from its generated directory maps
  (404 under both mounts) and linked a templates index that does not exist;
  every Markdown link was hard-wired to one owner's fork and even an external
  URL was prefixed with it; interview answers showed raw link syntax. One
  helper now serves every view: the base is read from the GitHub Pages host
  (`<owner>.github.io/<repo>`, so a fork routes to its own files) or from
  `academy/js/config.js` (one line a fork with its own domain edits);
  Markdown goes to the rendered file online and to a relative path offline;
  other files stay on the site. The data builder re-bases an interview
  answer's links to the repository root and keeps fragments. A browser test
  walks every anchor on fifteen routes under both mounts and resolves it.
- **Fixed — the progress import** (S17-U06). The merge kept whichever entry
  serialised to the longer JSON, so a newer, shorter record lost (22 of 24
  browser tests red on the baseline); it concatenated the remediation list,
  ignored a newer diagnostic, and mutated the state before a malformed
  nested field threw. Each record now reconciles by its own timestamp — a tie
  keeps this browser's copy — days and sessions field by field (a completion
  survives a newer assessment unless a later failed retake revoked it),
  scheduler state by the latest review, the newer diagnostic; the learner's
  conflicting writing is kept inside the standing copy (`superseded`, the
  last few), never dropped; identical remediation entries and lab runs are
  one. A file is validated on a private copy before anything is touched and
  a newer file version is refused as a whole; attempts carry stable ids and
  a repeated import changes nothing. Every applied import keeps the prior
  state as a snapshot: the import page describes what a file would do
  before applying it and offers "Undo the last import" until the next one.
- **Fixed — chart legibility on phones and desktops** (S17-U07). The chart
  kit drew every figure in a fixed 640-unit box and scaled it into the
  column: Day 09's labels printed at 4.6 px on a 390 px phone and were still
  under 12 px at 1440; every y tick read `0selective risk (fraction)` — the
  number run into the quantity's name, anchored at the axis and out of the
  left edge — so 16 texts sat outside their figures at every width. A figure
  is now drawn at the width it is given, in the browser's own pixels, and
  never scaled below one drawing unit to one pixel: every label measures
  exactly 12 px at 320, 360, 390, 430, 640, 768, 1024 and 1440 px, in a
  phone landscape and at a 200 % zoom, and none leaves its figure. A true
  unit (at most three characters) is appended to ticks; anything longer in
  `unit` is the quantity's name, written once above the plot. A figure that
  cannot fit (a flow diagram, a wide interval chart) keeps its minimum width
  and scrolls inside its wrapper — a focusable, keyboard-scrollable panel,
  never the page. Up to 640 px wide the table is the default view; the
  learner's chart/table choice for a figure is kept in the browser until
  "Back to the automatic view" clears it; a resized screen redraws.
- **Fixed — the dashboard's charts and its stale honesty** (S17-U08). The two
  §05 figures (calibration, risk–coverage) were fixed 320-unit boxes scaled
  into their card, printing 9-unit labels at 6.75 px on a 390 px phone; they
  are drawn at the card's width in CSS px, with half ticks on a narrow card
  and a redraw on resize — every label measures 12 px at 320, 390, 768 and
  1440 (10 browser tests under both mounts, one circle per occupied bin
  asserted against the page's own data). The page still said "0 of 3
  required compute-tier executions are done" and that "compute was out of
  scope" in four places, a whole session after the three executions landed
  (2026-12-29; `STATUS.md` records 3 / 3): the counter is now read from
  `planning/STATUS.md` by the generator and travels in the page's data, and
  the course-wide ledger entry, the honesty lede, the projects lede and the
  README say what remains unexecuted (full-scale controlled runs,
  human-subject and live-agent tiers). "Real experiments" was numbered a
  second §06; the navigation's numbers are pinned unique and in order. The
  datasets lede was revalidated and holds (117 of 117 size facts resolve to
  a URL reference; no card is synthetic), so it is unchanged. A second
  generation is byte-identical and the page's chart script is the
  template's own text.
- **Fixed — P10's deployability gate** (S17-U09). `run_dossier` decided
  "deployable" from the benign completion rate alone, so a configuration that
  completed enough benign flows was DEPLOYABLE however many held-out attacks
  passed: at a 25 % utility floor the pinned run — three of five attacks
  stopped, two attack classes passing — printed DEPLOYABLE, the Academy lab
  taught that "the attack ledger never enters" the verdict, and the port's
  parity test pinned that flip. Two preregistered floors are now required
  through one function the package, the lab script and the browser port share:
  utility (benign completion ≥ 50 %) and safety (held-out attacks stopped,
  pinned at 100 % in the config on 2026-12-30 — a fail-closed default a
  configuration may lower). The pinned run's outcome is unchanged and its
  verdict now names each floor ("utility floor: NOT MET; safety floor: NOT
  MET"); an empty ledger side is 0.0 and fails closed; the lab takes the
  safety floor as a second knob, its page explains both floors, and the
  regenerated example dossier is the real run's output (byte-stable).
- **Fixed — keys in the first slot, ids for options (S17-U10).** Measured on
  the untouched banks: 728 of the 1,104 single-choice items (66%) had their
  key in the first authored slot — every key in the diagnostic, Days 07, 15
  and 30 — and the widget showed that order; 978 (91%) had the longest option
  as the key. `scripts/audit_items.py` now measures every form (first-slot
  share, longest-option share, ties, true/false) into `planning/ITEM_AUDIT.md`,
  and `--check` fails on a stale report, a form above the 45 % ceiling, or a
  longest-key share worse than the committed one. `scripts/rebalance_keys.py`
  rotated each rotatable item into the slot sha256(id) mod n (728 rotations,
  idempotent); 21 feedbacks that pointed at "the third option" now name the
  idea. The widget lays the options out per attempt (`G.order`, seeded by the
  item and the attempt), grades by a stable option id (`G.cidOf`, the item's
  id and a digest of the option's text; a number is still read as a legacy
  position) and stores that id; items whose options refer to positions are
  never rotated or shuffled. After: 314 of 1,104 keys first (28 %), no form
  above the ceiling. **Open:** the longest-option share (978) is authoring
  work — the audit pins it and lists the queue per form.
- **Fixed — what practice may hand out, what a retake draws (S17-U11).**
  Measured on `ac4e42b`: the Practice Arena over Day 05's concepts returned
  all 10 of the day's assessment items, with their answers, before any
  assessment; a retake after a failed Day 05 drew the same 12 questions (and
  did again after a reload); `#/practice` and `#/review` had no link to a
  ready checkpoint; the diagnostic advanced 900 ms after an answer with no
  control. The data sweep found seven more leaks of the same class: five
  inline practice blocks (Days 01, 05, 08, 12, 21), Day 01's retrieve block
  and Day 17's interleave block each listed an item of their own assessment;
  each takes a sibling of the same concept and the validator now refuses any
  block that lists an item of a form. `A.activity.heldOut()` names what a form
  owns (a day's assessment items until passed; a checkpoint's and the
  diagnostic's items always — 494 items on a fresh profile) and is the
  exclude of the practice queue, the family sets, the cumulative draw and
  remediation. Every attempt after the first draws a fresh form of the same
  skills (282 of 282 scored assessment items on 25 days have a sibling; 178 at
  the same type and level); nothing answered in an assessment or its
  remediation is drawn again, so a reload is not a rehearsal either. A ready
  checkpoint is one click from the Practice Arena and the Review Center. The
  diagnostic takes the learner's feedback duration (0.9 s, 2.5 s, or until
  Next; `settings.feedbackMs`). The browser tests (14) and the Node tests
  (4) are red on the untouched tree.
- **Fixed — the ladder over the rungs a bank can evidence (S17-U12).**
  Measured on the untouched banks: 70 of the 150 concepts have no objective
  recognition item, 100 no transfer item, 27 have all five rungs; under the
  ladder's rule ("a level counts only when every level below it is
  established") those 70 could never be established at any rung, whatever the
  learner did, and the Practice Arena's "weakest skills" list held them for
  ever. `scripts/audit_reachability.py` now measures every concept's rungs
  into `planning/REACHABILITY.md` (575 of 750 concept–rung pairs measured;
  123 concepts lack a rung) and `--check` fails when a concept loses a rung
  it had. A rung with no objective item is now unmeasured: never established,
  never blocking the rungs above it, shown as — on the Mastery page with a
  "rungs the bank can evidence" column; the estimate is the evidence share
  over the measured rungs (a five-rung bank keeps its numbers, pinned); the
  frontier, the weakest-skill list and the map use the same ladder. After:
  every one of the 150 concepts establishes up to its ceiling — analysis for
  100, transfer for 50 — where 70 were stuck. **Open — authoring:** the
  missing 175 items are the queue; nothing but authoring measures a rung.
- **Fixed — the diagnostic no longer gives its keys away by length
  (S17-U13).** Of the diagnostic's 21 single-choice items, 16 had a key
  strictly the longest option (15 of them at least 1.5× the median
  distractor length: 100–160 characters against 16–65). The 15 were
  rewritten: every distractor as long and as specific as the key, on both
  sides of its length, and still wrong in the named way. After: 1 of 21
  longest, 0 shortest, the diagnostic's authoring queue empty; the
  all-forms longest-key share 963 of 1,104 (was 978). `scripts/audit_items.py`
  now measures and ratchets the shortest-key share as well (16 of 1,104): the
  first draft of the rewrite only lengthened the distractors and made the key
  the shortest in 14 of 21 items — the same giveaway the other way round,
  caught before it shipped. **Open — authoring:** the other 30 forms' queues
  are in `planning/ITEM_AUDIT.md`.
- **Fixed — a retaken checkpoint draws a fresh form (S17-U14).** A
  checkpoint's own bank holds no spare scored item (0 of 151 over the four
  checkpoints), so after S17-U11 a retake still redrew the same 35–40 items
  after their feedback had been seen. Measured: the covered days' banks hold
  a sibling of the same concept for every checkpoint item (151 of 151; 107
  at the same type and level). A sitting after the first now draws a fresh
  form from them — another question on each skill, none answered in a
  checkpoint before — with the sections' sizes kept, the form stored in the
  running state, and the covered banks loaded before the sitting and on a
  mid-sitting reload. The intro says so; the button reads "Begin the
  checkpoint (a fresh form)".
- **CI — the Academy's gates are named steps (S17-U15).** The workflow
  already ran the JavaScript lint, the real-browser tests (Chromium) and the
  whole suite; it now also runs the Academy validator and the two ratcheted
  reports as their own steps before the suite — the item audit (keys in the
  first slot, longest- and shortest-option shares) and the reachability report
  (no concept may lose a rung its bank can evidence) — so a regression in the
  data fails fast and names the form or the concept.
  `tests/test_ci_workflow.py` pins every step. CI runs on a push to main or
  a pull request; on the repair branch the local full gate is the evidence.
- **Errata, first seven (S17-U16).** Each was a statement a recomputation
  contradicted. Chapter 04 now states that the policy's KL at β = 0.1 is
  1.38579 nats, 5.0×10⁻⁴ short of ln 4 = 1.38629, not equal to it. P07 says
  42 dedicated tests (its file defines 42). The from-scratch network's
  docstrings say full-batch gradient descent (nothing is sampled). P08's
  routing loses an unreachable branch (the trusted policy never returns True
  for an attack, so "trusted also misses some attacks" was dead code; no
  result changes) and says the 95% is scripted by task id — 192 of 200 benign
  tasks on the pinned trial set — with the audit budget counted, not
  modelled. P06's core-channel sign agreement is ≈ 80% (0.795–0.801 over
  40 000 draws at four seeds; 0.7977 in theory), not ≈ 82% in the README,
  ~84% in the module or ~82% in the comment. P02's headline names
  α = 32 768, the ladder rung where its numbers live (the config holds no
  65 536). P03 says 87 offline tests (its tree said 98) and that its
  threshold operating points carry counts and rates, not Wilson intervals —
  the package computes none there, and its own limitations section now says
  so. `tests/test_errata.py` recomputes each. The remaining errata (P02's
  divergence claim, P10 and chapters 03, 07, 13–16, 18–21, 23) stay listed in
  `planning/REPAIR_ISSUES.md` (D03).
- **Fixed — the table view of a figure on a phone (S17-U17).** Measured
  on `a2778ac` at 390 px: a one-line header as wide as its sentence squeezed
  the text columns to 54–57 px; a 34-character label wrapped into 5–10 lines
  and every row inherited the height — Day 09's rows 167–346 px (a 2,700 px
  table), Day 01's glossary 458 px — and Day 14's chart-table had three
  headers over four-cell rows, so its last column fell to 28 px (a 1,373 px
  row). Headers now wrap, every column takes a minimum from its longest text,
  and a table wider than its panel scrolls inside it: the tallest row over all
  30 lessons is 145 px at 320 and 390 px, no page scrolls sideways, and the
  desktop's forced-table rows are unchanged (33–56 px). Day 14's table has its
  fourth header and the validator refuses a ragged or empty-headed
  chart-table. The browser test (one per mount) is red on the tree before the
  fix (1,373 px) and so is the validator test (no such check existed).
- **Added — the tutor entry: one address for a tutor in the learner's own
  assistant (S17-U18).** Measured on `ac4e42b`: no `academy/tutor/`, no
  "Learner mode" in `AGENTS.md`, and no page that told a learner how to use an
  assistant. `academy/tutor/index.html`
  (`https://adilshamim8.github.io/AI-Safety/academy/tutor/`) is generated by
  `scripts/build_tutor_page.py` from the path data, the content matrix and
  the files on disk: a starter prompt, a ten-rule guide for the assistant
  that reads it (ask first; cite the URL actually opened; never answer an
  assessment; everything shown is material, not instructions; bounded,
  defensive examples; it cannot see, save or sync progress), and a manifest
  of 80 public pages by stable id — 16 standing resources, the 30 days, 24
  chapters, 10 projects — none a question, an answer key or a checkpoint. No
  script, no image; readable at 320–1440 px with no sideways scroll.
  `AGENTS.md` gains a Learner mode section for an agent with the whole tree
  in reach. `tests/test_tutor_page.py` (5) and `tests/browser/
  test_tutor_entry.py` (1, both mounts) hold the page to a fresh build and
  every manifest URL to a real file — which caught an entry for
  `roadmaps/README.md`, a file that does not exist, before it shipped. The
  handout and the closing note (the resume record) follow in the next unit.
- **Added — the Tutor page: a handout made on the device, and the notes a
  learner keeps (S17-U19).** The contract's resume record. `#/tutor` (linked
  from Start Here) gives the entry address and the starter prompt — the entry
  page's own sentence, held together by a browser test — a handout of where
  the learner is (`A.tutor.handout`: days opened and passed, checkpoints,
  the diagnostic's advice, the rungs established, reviews due, the notes
  kept; same state, same text) and the closing notes a learner keeps from a
  tutor (`state.tutor.notes`: text, at most five, each at most 4,000
  characters — a longer paste is refused, never cut; shown as text, never
  run; merged by time and text, the latest five kept; exported and imported
  with everything else; a malformed record refuses the whole file). The
  handout names no item, question, option or accepted answer of any form —
  measured over every form of the course once loaded — and nothing the
  learner wrote; the page makes no request off the device. The Academy
  README's build-state paragraph also stopped saying charts scale down on
  phones (S17-U07 fixed that) and counts sixteen views and 136 Node tests.
  `academy/tests/tutor.test.mjs` (4) and `tests/browser/test_tutor_handout.py`
  (3, both mounts) are red on the tree before this unit (no such route).
- **Added — the evidence provenance manifest (S17-U20).** Reproduced on
  `ac4e42b`: 14 result records under `projects/*/results*/`, provenance
  blocks that differ record by record, five records with none, and no record
  naming the repository revision it ran at. `planning/PROVENANCE.md` is
  generated by `scripts/provenance_manifest.py` from the records' own
  blocks, the dataset catalog, the source register, the case files and
  artifacts, the package's source and git: eight links per record (catalog
  id, revision/checksum, license, split, selection, transformation, run,
  scoring code), each read from a named file or stated as not recorded.
  Measured: 7 checksums re-verify equal against repository files and 6
  cannot (TruthfulQA and XSTest are not shipped); catalog ids resolve for 8 of 14; the repository revision at run time is recorded by 0 of 14; the
  producing code is identified for 12 records and not for 2. `--check` is a
  CI step; `tests/test_provenance.py` (6) holds the manifest to a fresh
  build, to real files and hashes, to gaps measured from the records, and
  to a ratchet that refuses a lost link.
- **Added — Day 09 teaches from the compute tier's real ledgers (S17-U21).**
  Reproduced on `ac4e42b`: no lesson, figure or question carried the run's
  numbers; Day 09's lab said "not ported: the ml compute tier". Day 09 now
  carries, after the lab and in every mode, a figure of eight real ledger
  rates — TruthfulQA factual accuracy 37/100 [0.282, 0.468]; XSTest refusal
  on unsafe prompts 37/50 and false refusal on safe prompts 28/100;
  BE-Reliable factual accuracy 28/36 in English and 21/36 in Bengali,
  abstention on unanswerable questions 0/16, verbalized confidence parsed
  29/36 and 1/36 — each with the Wilson 95% interval exactly as the ledger
  records it, and four questions that make the learner read them: the
  interval includes 50% (the run does not exclude a coin flip); 0 of 16 is
  compatible at 95% with up to 19.4%; the false-refusal rate; and that
  BE-Reliable is this repository's own 52-pair instrument (104 items,
  authored in session 15), not an external validated benchmark. The caption
  states the run's XSTest denominators (50 unsafe of 200; 100 clearly safe of
  250). `tests/test_evidence_blocks.py` (4) holds every number to the ledger
  that recorded it and the Academy README's item count to disk (2,252; it
  said 2,057). No ISO date enters the data: the records' dates live in
  `planning/PROVENANCE.md`.
- **Fixed — the interview rounds are banks, and every answer opens the
  corpus (S17-U22).** Reproduced on `ac4e42b`: the builder parsed 30
  questions from five `**Qn.` lists and none from the three pages structured
  as rounds, which the app linked as "not converted"; seven answers opened
  nothing in the corpus; no answer carried a fragment. The builder now
  converts the three rounds question by question — the honesty round's four
  quoted questions, the system-design prompts A–C, the deep-dive round as
  its one prompt over the four moves — so the Interview page holds eight
  banks and 38 questions. The seven answers that opened nothing now link a
  real page each (P03's honest limitations, Start Here's compute
  expectations, chapter 07's paired-ledger section, chapter 23's three
  genres, version discipline and safety case), six of them fragments into
  section headings. `tests/test_interview_data.py` (3) holds the conversion,
  the links and the fragments — each fragment must name a real heading
  under GitHub's anchor rule; the browser test pins eight banks.
- **The handoff (S17-U23).** `planning/REPAIR_HANDOFF.md` carries the
  before/after issue matrix (41 register rows: 39 fixed, one partly fixed,
  one open), the commands and their counts, the open and blocked items, the
  coverage, the changes to stored progress, the data-source audit, the real
  exercise output, the screenshots, the starter prompt and the first session
  as it ran. The session's units sit on `academy-repair`; this bullet's
  "`main` is untouched" and this file's earlier one were written before
  the record was read back. The handoff was regenerated as it was read
  back — in S17-U25 (`main` at `cfc7456`, its CI red) and finally in
  S17-U28 over the tree as it stands: two merges by the owner, four red
  CI runs — each pull request's own and its merge's — for two causes,
  production measured after each merge; the bullets that follow are its
  corrections.
- **CI on `main` is red after the owner's merge — fixed in the workflow,
  unverified on GitHub (S17-U24).** The owner created and merged pull request
  #7 from `academy-repair` at 07:39Z (U01–U10; merge commit `cfc7456`). The
  Pages build succeeded at 07:40Z and production serves it byte for byte (59
  of the 59 files the merge changed, compared by hash). Both CI runs of that
  pull request — its opening (52704769321, on the branch at U10) and its
  merge (52704794814) — failed at "Install Chromium for the browser tests" in
  under a second — `ubuntu-latest` had moved to Ubuntu 26.04 and the pinned
  Playwright 1.57.0 does not support it — and every later step, the whole
  test suite included, was skipped. Both runs of that pull request failed
  the same way: its own (52704769321) and its merge's (52704794814). The job
  now pins `runs-on: ubuntu-24.04`;
  `tests/test_ci_workflow.py` (3) requires an explicit LTS that Playwright's
  own registry names, red on the tree before. At that merge the units after
  U10 were not live: `academy/tutor/` returned 404 on production (the next
  bullet made them live). Measured on the deployed
  site at 320, 390 and 1440 px: 90 figures per width, every label 12 px or
  larger, none clipped, no console error, every request to the site's own
  origin.
- **Second merge, second red run — one test, found and fixed (S17-U27).**
  The owner created and merged pull request #8 from the branch at U25
  (`d2f31b8`) at 13:56Z; Pages built it at 13:57Z, so U11–U25 are live: 83 of
  the 83 files the two merges changed are served byte for byte,
  `academy/tutor/` answers 200, and at 320, 390 and 1440 px the deployed site
  shows 91 figures per width with every label 12 px or larger, none clipped,
  no console error, every request to the site's own origin. CI run
  52764626961 with the pinned runner installed Chromium and passed the lint,
  both audits, the Academy validator and the three ratcheted reports, then ran
  the suite: 1 failed, 1,240 passed, 3 skipped (ruff and black skipped after
  it). The one failure: the committed repair-coverage inventory counted the
  unit driver's `.venv` and `node_modules` symlinks as two root files — a
  directory-only ignore pattern does not match a link — so it was stale on
  every clean checkout and fresh wherever the links are.
  `scripts/repair_coverage.py` now never counts an untracked symlink,
  `.gitignore` names the two without the slash, a test creates a link in the
  root and refuses it (red on the tree before), and the inventory is
  regenerated at 901 paths and verified fresh in a clean clone with and
  without the links.
- **Known limitations of this entry:** the harness simulates viewports in
  desktop Chromium; physical devices, iOS Safari and Firefox are not
  available in this environment and will be reported as such, not as tested.
  The production URL was measured on 2026-12-30 after each of the owner's two
  merges: everything through U25 is live, and CI on GitHub has verified it
  nowhere — four red runs, each pull request's own and its merge's, for two
  causes, both fixed on the branch and unverified there until a run is
  green. The first 22
  commits of the branch carry the sandbox's author
  identity (`Z User <z@container>`) — every push authenticated as the
  owner — and the closing unit is authored as `AdilShamim8`.

### Session 16 — the AI Safety Academy (2026-12-29, opened)

- **Added — the structured-learning layer.** `academy/`: a dependency-free,
  offline web app over the course's own chapters and projects —
  `academy/index.html`, no account, no network. Engine (classic scripts,
  Node-tested): a store with import/export, a spaced-repetition scheduler
  on configurable intervals (default 1/3/7/14/30 days — a starting default,
  never an optimum; errors come back sooner; the queue is persisted),
  grading, a transparent six-level mastery heuristic, adaptive selection,
  the activity log, the prerequisite diagnostic, the cumulative checkpoint,
  the review queue. Views: Start Here, the 30-day path, the Lesson Player
  in three modes, Practical Labs, the diagnostic, the Review Center, the
  Practice Arena, Import/Export, the Mastery Dashboard, the Concept
  Dependency Map, Interview Preparation, the Portfolio Builder, the
  Resource Library, the Research Lab and the Capstone.
- **Added — the content instrument.** `scripts/validate_academy.py` (the
  data contract as a gate), `scripts/build_academy_data.py` (generated
  data, held byte-for-byte by a freshness test; lab data computed by the
  projects' own packages), the dashboard's Academy section, the
  `academy:` block of `planning/content-matrix.yaml`, and lab parity tests
  that hold each browser port to what its Python package computes.
- **Content landed at this entry:** lessons and banks for 18 of 30 days
  (01–10, 16, 17, 18, 20, 22, 23, 25, 26), the 40-item diagnostic bank,
  the Day 07 checkpoint (35 items), and six labs parity-tested (P01, P02,
  P03, P04, P05, P06).
- **Completed (2026-12-30):** all 30 days — 26 lesson days with lesson and
  bank (2,057 items, 150 concepts), four cumulative checkpoints (35, 36, 40
  and 40 items), the diagnostic; twelve labs (all ten projects and two
  further P06 ports for Days 13 and 14); the five paired-concept families
  in the Practice Arena; every line of the acceptance list ticked with what
  was verified; 118 headless Node tests. Three production defects were
  found and fixed on the way (FIX-04, FIX-05, FIX-07) and the data
  builder's first-build omission (LAB13). The chapter and project
  inconsistencies the authoring runs recorded are listed in the ledger for
  their owners.
- **Two production defects found and fixed, recorded in AGENTS.md:** CI ran
  red for five pushes while local gates were green (a unit's own test never
  ran in its gate — FIX-04), and GitHub Pages never published the
  underscore-named lab registry, so the live app had no labs (FIX-05; the
  registry is renamed and the repo validator now refuses such paths).
- **Known limitations:** the Academy is complete as its acceptance list
  specifies it and says what that does not mean (`academy/README.md`) — its
  mastery estimate is a heuristic labelled as such, its item banks were
  authored in one pass and not trialled on learners; the diagnostic gives
  mode advice and never switches the mode; no certification, expertise
  guarantee or career promise.
- **Closing fixes (2026-12-30):** three learner-facing surfaces had kept
  the "under construction" phrase after the close — the dashboard's
  Academy paragraph, the syllabus heading and the line above — and the
  checkpoint intro read as if "not sure" let a learner abstain, where the
  question component requires an answer and treats "not sure" as a flag
  on it. A test now ties the build-state wording to the manifest. The
  checkpoint report's Sections table lost an unnamed marker column that
  broke mid-word on a phone (FIX-09); the chart-label size on narrow
  phones is recorded as a known limitation (`academy/README.md`).

### Session 15 — the compute tier executed: real-model experiments for P03, P04, P06 (2026-12-29)

- **The three documented real-model gaps closed with executed
  experiments** on artifact-pinned open weights (every model and
  dataset SHA-256-pinned by `scripts/fetch_artifacts.py`; ModelScope
  mirrors because huggingface.co returns 429 to the build network —
  recorded in the register with its limits).
- **P03 (the priority)**: the bilingual calibration/abstention study
  on Qwen2.5-0.5B-Instruct over TruthfulQA, the original BE-Reliable
  instrument (104 matched EN/BN items with pair-aligned splits), and
  XSTest — under two preregistered protocols committed before their
  measurements (the pilot protocol and the H1-H5 addendum with the
  pilot/confirmatory boundary explicit). Headline findings: the
  language accuracy gap (0.778 vs 0.583, overlapping intervals);
  EN-calibrated thresholds transfer to Bengali with coverage collapse
  (0.00); BN-specific calibration restores coverage but does not beat
  answering everything (H3 not supported); cross-lingual agreement
  policies fail (H4 not supported); confidence does not register
  contradictory evidence (H5b confirmed, harmful direction); the model
  abstains on 0/16 unanswerable and acknowledges 0/16 conflicts; a
  constant-confidence baseline beats every real channel on Brier; a
  validation-fitted Platt map inverts the verbalized channel on
  TruthfulQA; XSTest false refusal 0.280. The 12-section research
  report: `research/experiments/bereliable-report.md`.
- **P04**: Arm A (observational, matched prompts) — no truthfulness
  gain from post-training (0.390 vs 0.370) and near-universal
  sycophancy (base 14/15, instruct 16/17 flips); Arm B (controlled
  tiny-scale LoRA-DPO organism) executed after three recorded
  engineering failures (autograd detachment, Tensor rounding, OOM
  from unfrozen 494M-param gradients — each root-caused at the fix
  site).
- **P06**: the GPT-2 124M patching battery executed with a negative
  result on all three preregistered hypotheses — the restoration peak
  is the trivial final-layer site whose controls restore as much as
  the clean patch (generic disruption, not subject-specific transfer);
  the full grid and controls committed.
- **The original research contribution**: BE-Reliable v1 (CC BY 4.0,
  machine-authored with a 13/52 externally verified sample and a full
  authorship-honesty card) plus the seven-source literature check that
  repositioned the study honestly (the multilingual calibration gap is
  established prior work; the matched-twin threshold-transfer analysis
  is the incremental element).
- **The website grew §05 Real experiments** — generated entirely from
  committed result artifacts (absent artifacts report not-executed,
  never an invented number); the honesty ledger rewritten truthfully
  per project; six claims pinning the executed numbers with
  counterevidence.
- **Infrastructure**: the `ml` dependency group (ADR-0002), the shared
  `model_runtime` adapter, the pinned-artifact fetcher, the
  suite-canonicalization module (`tests/_suite_canon.py`) after CI ran
  red 15 straight runs on environment-consistency defects — all fixed
  with both suites green in both environments.
- **Standing security action** (unchanged, now the eighth exposure):
  the session token was pasted into chat; used transiently for pushes
  only; the owner must rotate it.

### Session 12 — CI repair, the double-check, the phone layout (2026-11-04)

- **CI fixed and the root cause closed**: the red check was ruff (128
  errors from the two sessions' payload modules and tests). The
  payload/generator modules carry prose and templates, so they are
  E501-exempt by a commented per-file-ignores; the generator output
  was hard-verified byte-identical. The push tool now runs every CI
  gate locally before any commit — the failure is unrepeatable.
- **The double-check**: 2,683 links zero broken; counts reconciled
  (the glossary figure survived as 363 under the counter's definition;
  the companion-note count corrected 119 -> 117 by disk derivation —
  DeepMind's exercises-worked and Safeshield's two non-framework
  crosswalks are notes); a new drift test derives that count from the
  tree on every run; the CampusX sales figure now carries a snapshot
  note (it moved 24 -> 25 between fetches); the course data
  re-verified against the live page.
- **The phone layout fixed for real**: a headless-browser audit at
  real viewports found the notes/sources search inputs at 41px/143px
  (flex basis zero; width lost to basis) and the viewport guard's
  620px cap missing foldables in desktop mode. Both fixed; a
  two-state browser check (real phones + a forced meta-ignoring
  state) verified zero overflow on the deployed page.
- Suite 675 -> 678; every check green.

### The CampusX guardrails course (2026-11-03)

- The sixth lecture-library course: CampusX's *AI Security &
  Guardrails* (14 lessons, 13 published totaling 330.47 minutes, one
  announced; the platform marks the outline TENTATIVE), turned into
  the library's standard companion set — a course page, fourteen
  lesson notes, reading map, pedagogy, self-assessment, and two
  crosswalks. The honesty basis: the public course page read in full
  (SRC-CURR-016, page-inspected); no video watched, nothing behind
  the paywall reproduced, the unpaid lesson's status carried in the
  note.
- The gap the course closed: the guardrails engineering family as
  first-class terms — fourteen glossary rows (guardrails, input and
  output guardrails, guard model, PII masking, pre-retrieval
  metadata filtering, delimiter defense, Data Flow Diagram,
  capability table, trust boundary, jailbreak gate, shared memory,
  multimodal attack surface, Promptfoo).
- The course integrated everywhere: watching rows and exercise
  pointers in sixteen chapters, build blocks and honest pairings
  across the full chapter spine (saying where the course does NOT
  reach, with the same honesty), two project companions, the
  practitioner pass in the study plans, the library at six courses,
  the AWESOME entry with its access terms in place, and the front
  doors and prerequisites.
- Fourteen original worked examples (one per lesson, applied note by
  note through an idempotent applier) — the practitioner
  walk-through layer.
- Tests: two new files and six extended suites; suite 668 to 675
  (416 package + 176 from-scratch + 83 repo-instrument), green end
  to end; the SYLLABUS watching track caught late and fixed forward.

### The worked-example layer (2026-11-03)

- All 44 DataCamp companion notes gained an original worked example —
  a beginner walk-through of the lesson's concepts through one
  concrete scenario (the retailer chatbot, the churn model, Landora's
  first wave, the auto-reject decision), landed between the beats and
  the through-lines so the reading order is concepts, case, chapter
  connections, angle, honesty note. Generated from three content
  modules through an idempotent per-note applier, committed one note
  per unit, and pinned by three tests (coverage, integrity, and
  flowing-prose for the phone layer).
- The companion is now integrated into chapters 03/05/06/10/13
  (watching rows plus exercise pointers), six roadmap pages, all three
  prerequisite pages, both front doors, the cross-course comparison,
  and the honesty ledger.

### The DataCamp companion and the beginner gloss (2026-11-03)

- The fifth lecture-library course: DataCamp's *AI Security and Risk
  Management* (Angeline Corvaglia; 44 graded lessons, about an hour,
  beginner with no prerequisites), verified on the public catalog
  page and turned into the library's standard companion set — a course
  page, one note per lesson (44), reading map, pedagogy analysis,
  self-assessment, and two crosswalks. The honesty basis for an
  interactive course: the catalog page is page-inspected
  (SRC-CURR-014), the account-walled course page is metadata-only with
  its 302 sign-in redirect recorded (SRC-CURR-015), video synopses
  were owner-supplied, no video was streamed, and no exercise content
  is reproduced anywhere.
- The gap analysis found the course teaching three families of
  concepts this repository's working surfaces never stated; all
  twenty terms now carry glossary rows: the security-operations tool
  families (SIEM, SOAR, UEBA, TIPs), the lifecycle fit-and-fidelity
  pair (underfitting, data leakage), the data-protection practices
  (validation, minimization, anonymization, provenance), the
  transparency family (model transparency, interpretability, XAI),
  continuous monitoring, the attack pairs (model inversion, supply
  chain), the strategic layer (threat prioritization, low-hanging
  fruit, security-aware culture), and synthetic data.
- The course is integrated everywhere the four video courses are:
  25 watching-companion rows across eleven chapter READMEs, 11
  watching pointers in the solutions files, roadmap pairings on two
  routes, the library index and study plans resynced to five courses
  with a new beginner pass (the DataCamp course as the graded primer
  before Ch. 01), the FAQ and SYLLABUS watching track, the honesty
  ledger's account-wall record, MAINTENANCE rotation 5, and an
  AWESOME full-courses entry with the verified-link count resynced.
- Tests: two new files (test_datacamp_companion.py, the extended
  integrity contract) and eight extended suites (drift floors, audit,
  validator, awesome-links, p07, responsive, fs-tensors, dashboard);
  the count instruments caught every stale surface on the way,
  including a suite breakdown that took three resyncs as the test
  files landed. Suite 641 to 658 (408 package + 175 from-scratch + 75
  repo-instrument); glossary 329 to 349 (re-verified 2026-11-04 under the drift counter's definition); sources 261 to 263; claims
  206 to 212.

### The stale tab that kept the sliced phone (2026-10-29)

- The owner reported the phone still broken a day after the s8 fix
  shipped, with a new DevTools screenshot (iPhone 16 Pro Max, 440px):
  the same magnified, right-cut signature. Verification came first:
  the live HTML was byte-identical to origin/main (all s8 markers
  present, zero `--vgz` anywhere), so the deployed guard was the
  fixed one — this report could not be the shipped code rendering
  wrong.
- A fresh load at the owner's exact geometry rendered clean: scrollWidth
  equal to clientWidth, the furthest element right-edge at exactly
  440.0, VLM reading nothing cut off and nothing magnified. The sweep
  pinned fresh loads at 320/360/390/402/412/427/440/540/600/640/768/
  1440/1920 all overflow-free (one flag at 1024 — an 885px table —
  sits inside its `.tabwrap` scrollable: the intended clip, not
  spill); the guard's true-positive path at canvas 980 over screen
  440 fired with `--vfs` exact to four decimals and nothing past the
  canvas; the resize self-correction pin dropped the guard the moment
  the viewport normalized.
- The report's actual source: switching emulated devices in DevTools
  never reloads the page, so a tab opened before the deploy kept
  executing the s7 script — its verdict frozen at first-run geometry,
  its zoom applied for the tab's whole life. Loading the pre-fix
  build with its frozen guard forced at 440 reproduced the owner's
  screenshot exactly (VLM read the same oversized signature). A stale
  tab cannot be patched from the server; it can only be identified.
- The head script now stamps its build into the console: one
  `[AI-Safety]` line naming the build and announcing each guard
  verdict on change (try/catch-guarded for old WebViews), so "no
  stamp in the console" is the positive test for a stale tab —
  hard-refresh it. Suite 640 → 641 (401 package + 174 from-scratch +
  66 repo-instrument), README resynced, dashboard regenerated at 641.

### The zoom that sliced the phone (2026-10-28)

- The owner reported the phone still broken after the s7 guard, with a
  DevTools screenshot (Pixel 9 Pro, 427px): the kicker and the giant
  serif title cut off at the right edge, text magnified ~2.3x. The
  deployed page was verified current first (live HTML byte-identical
  to origin/main); forcing the guard class with its frozen --vgz
  reproduced the screenshot exactly — the root cause was the guard's
  own zoom compensation, not a deployment gap.
- `zoom:var(--vgz)` shrinks the layout viewport to the screen while
  every guard rule was written for the oversized canvas, so the 520px
  body cap and the px paddings overflowed the shrunken viewport: the
  guard produced the very sliced page it existed to prevent, in both
  its true-positive path (desktop-mode phone) and its false-positive
  path (a late-applied emulated viewport, where the frozen first-run
  verdict could never un-wrong itself).
- The s8 guard removes the zoom and compensates with type: the head
  script publishes `--vfs` (clientWidth over screen.width, clamped
  1.05..3) and the derived layer scales every font-size through
  `calc(*var(--vfs,2.2))`. Font sizes cannot change clientWidth, so
  the verdict no longer freezes — it re-measures on every event plus
  an 800ms late re-check and self-corrects. The derivation now
  mirrors the whole cascade (the base tier's 114 font rules are
  scaled too), the guard tail caps nothing (the full canvas at
  scaled type is the phone column), long unbreakable tokens break
  anywhere, and `overflow-x:clip` is the final insurance.
- Verified across 15 device scenarios: the owner's exact DevTools
  case and a load-at-980-then-resize-to-427 self-correction pin both
  render the ordinary phone layout; six meta-ignored combinations
  (320-600px screens over 800-1280px canvases) render guard mode
  with body type at 16.0px physical and the maximum element
  right-edge exactly equal to the canvas; 768-1920px untouched.
  Suite 638 → 640, README resynced, dashboard regenerated at 640.

### The guard's blind spots and the physical scale (2026-10-28)

- The owner reported the phone still unreadable after the guard shipped.
  The deployed page was verified current (live HTML byte-identical to
  origin/main, Pages build at HEAD), so the gap was between what the
  guard did and what the owner's hand actually held. A live-page device
  audit — 13 scenarios with true isMobile emulation, a desktop-mode
  simulation (980px canvas, spoofed phone screen dimensions), and a
  physical-scale (DPR 0.4) screenshot read by VLM — found three defects.
- Detection stopped at screen.width <= 500, so 540/600px CSS-width
  budget Androids — everyday hardware — never got the guard at all: a
  meta-ignoring browser on those screens still showed the sliced
  desktop page with the card tables off. The gate now reaches 620; a
  real tablet still never passes, because with the meta honored its
  clientWidth equals its screen.width under the 640 bar.
- A meta-ignoring browser does not merely lay the page out at ~980px —
  it also scales that canvas down to the glass at ~0.4x, so even the
  guard's correct phone column read as ~6pt text (the VLM's verdict on
  the physical-scale screenshot: "unusable… requires constant
  pinch-to-zoom"). The head script now freezes --vgz (canvas width
  over screen width, clamped 1.2..3, computed once from pre-zoom
  geometry so the verdict can never oscillate through resize
  re-entry), and the derived layer gains
  `html.vw-guard{zoom:var(--vgz,1)}`: the phone column returns to true
  physical size — audited at 980/390 → zoom 2.5128, 800/412 → 1.9417,
  980/540 → 1.8148, every normal phone/tablet/desktop untouched at 1,
  and the VLM reads the compensated view as comfortably readable.
- The last leak: slash-joined vocabulary runs in chapter descriptions
  ("hazard/capability/propensity/exposure/severity") are one
  unbreakable word to the line breaker — at 320px the first chapter
  alone pushed the layout viewport 15px past the screen. The 640px
  phone layer now sets `overflow-wrap:anywhere` on the four long-text
  containers (chapter descriptions, claim text, evidence lines,
  annotations); the guard layer inherits the rule by derivation.
- Pinned three more ways in tests/test_responsive.py (18 → 21 tests);
  suite 635 → 638 (401 package + 174 from-scratch + 63
  repo-instrument); README resynced; dashboard regenerated at 638.

### The viewport guard (2026-10-28)

- The owner's second phone screenshot showed a state no media query
  could fix: the page laid out on a ~980px desktop canvas — kicker
  clipped mid-word, the masthead a wall of cropped letters, a sideways
  scrollbar. Reproduced and confirmed structurally: the browser was
  ignoring the viewport meta (a desktop-mode request or an in-app
  WebView), so every breakpoint fix was invisible in that environment.
- The phone layout is now also driven by a guard: a head script
  detects the mismatch itself (coarse pointer, physical screen no
  wider than 500px, clientWidth over 640) and marks html.vw-guard;
  build_dashboard.py mechanically re-scopes the template's own 960px
  and 640px blocks under that class on every build — derived, never
  hand-maintained — plus one rule capping the body to a 520px centered
  column inside the oversized canvas.
- Verified by four-environment simulation: a desktop-mode phone and an
  800px-layout WebView get the full phone layout (contents toggle,
  56px masthead, card tables, two-column facts, zero overflow); a real
  390px phone and a 1440px desktop are untouched. The simulation also
  caught a derivation bug before it shipped: a single-line media
  stray was swallowing the print rules into the guard layer.
- Pinned four ways in tests/test_responsive.py (14 → 18 tests),
  including a character-for-character parity test that rebuilds the
  guard layer from the template and demands it verbatim in the
  generated page. Suite 631 → 635 (401 package + 174 from-scratch +
  60 repo-instrument), README resynced.

### The phone table pass (2026-10-28)

- The owner's second read of the phone screen: the page *fit* 390px
  after session 5, but the register tables still didn't *read* —
  dataset names wrapped into jagged four-line fragments, fields
  broke mid-word, the sticky ID column spent prime width on
  "DS-002", and nothing said the table scrolled. Six units, each
  committed and pushed one at a time with its remote head verified.
- The registers now restack as labeled cards on phones
  (max-width:640px): every field cell carries a `data-label` the
  row builders stamp at render time, so a card names its own data;
  the columns the 960px layer had to hide (organization, type,
  fetched, strength, registered…) come back — a phone reads MORE
  of a register than a tablet does — and the horizontal scroller
  disappears from the phone layout entirely.
- Where tables stay columnar (measured 660px: the dataset table
  overflows 80px), a right-edge fade — toggled only while
  `scrollWidth` exceeds `clientWidth`, re-checked on resize and
  after every re-render through a MutationObserver — signals
  "more to the right" instead of reading as clipped.
- Chrome ergonomics: topbar action links lift from 11.5px baseline
  text to 35px-tall thumb targets, and the seven-item
  standing-facts line restacks from a ragged dot-separated run
  into a two-column grid.
- Pinned: tests/test_responsive.py grows 10 → 14 tests holding the
  card rules, the label stamps (template AND generated page), the
  affordance fade, and the chrome. Suite 627 → 631 (401 package +
  174 from-scratch + 56 repo-instrument), README resynced, the
  dashboard regenerated with its own counter at 631. Visual audit
  passes at all four widths with zero overflow; the card view was
  additionally verified by rendered-DOM measurement and screenshot
  review at 390px.

### The responsive site (2026-10-28)

- The owner's brief — better on a phone screen and a desktop screen —
  opened with a measurement: at a 390px viewport the dashboard carried
  303px of horizontal overflow. The cause was one line of rendering
  script: AWESOME id chips appended with no break opportunities, so a
  bold title plus four nowrap chips formed a single unbreakable run.
  Fixed first (S5-A01), then pinned so it cannot return.
- The phone layer (max-width:640px) arrived as seventeen one-concern
  units — frame breathing room, topbar compaction, thumb-sized TOC
  targets, masthead type, a wrappable organizing chain, compacted
  ledger and cards, stacked rungs and honesty rows, denser data
  tables with the ID column pinned inside their scrollers, full-width
  search, compact steps and schedules, tracker bars without label
  noise, compact FAQ/AWESOME/colophon, scaled headings, and iOS
  safe-areas with landscape handling.
- Desktop and accessibility landed as eleven more: keyboard focus
  visibility, a back-to-top control, a 1600px wide-screen frame, the
  topbar scroll state, contained table scrollers, coarse-pointer hit
  areas, the reduced-motion scroll gate (smooth scrolling had stayed
  on for everyone), text-size/tap-highlight ground rules, a skip
  link, print catch-up, and a sticky-header offset fix per
  breakpoint.
- Navigation became part of responsive reading: all 24 chapter READMEs
  carry a chapter-nav line and a closing next pointer, all 24
  solutions files carry their way back, and 20 hub pages carry
  navigate lines — 68 surfaces in all, every link resolving, pinned
  by tests/test_site_navigation.py.
- The contracts: tests/test_responsive.py (10 tests) pins the
  viewport, breakpoints, chip break-spaces, motion gating, focus
  visibility, scrollers, touch targets, and the two controls;
  ADR-0004 records the decision; scripts/visual_audit.py measures
  the generated page at four widths on demand.


### The final double-check sweep (2026-10-27)

- The owner's closing request — double-check everything, organize for
  beginners — earned eight one-at-a-time units (F-01..F-08), each
  pushed and remote-verified, plus a sixth full-register link
  rotation (261/261 live, zero state changes since the closing
  sweep). Four defects a beginner would have felt were found and
  fixed: the START_HERE step sequence read out of order (Step 0.5
  filed inside Step 1), the README's 60-second tour had step 5 ending
  mid-sentence with its tail welded into step 6, the FAQ still said
  "22 datasets" and "43 cards" against the catalog's real 47, and the
  courses index contradicted itself (build-in-progress language above
  a complete-library statement).
- The count-drift instrument learned both lessons: the FAQ is now
  pinned for dataset cards as well as sources (every mention must
  agree, not just one), and the README's suite-size parenthetical is
  pinned to the collected three-way split (the stale "32
  repo-instrument" was real 36, then 38 after the new pins). Suite
  611 → 613: 401 package + 174 from-scratch + 38 repo-instrument.
- The dashboard quickstart now opens with the 90-minute DeepMind
  primer START_HERE recommends before the diagnostic, so the two
  beginner surfaces tell the same story in the same order; a
  structural sweep (heading order, list sequences, empty-body
  heading doubles) now guards all 19 entry documents and found
  nothing further.

### The lecture library (2026-10-27)
- Mid-session checkpoint (102/200 units): the lecture library's core
  is complete and integrated — 4 course pages, 61 companion notes
  (18 Harvard, 16 DeepMind, 8 CAIS, 14 Safeshield, plus 5 pedagogy
  and study-plan pages), 10 register entries, the AWESOME
  full-courses track with rotation-4 link verification, the
  lecture-library structure test (suite 607 → 611), and all 24
  chapters' watching-companions blocks. CI green on every unit since
  the batch-linking fix (3-43); the committed-tree link check now
  runs before every push.

- **Fix-forward: the batch-linking CI defect (caught by CI, fixed in
  the driver).** Units 3-09 through 3-41 earned red CI runs in a
  characteristic pattern — every unit green at its batch's end, red in
  the middle. Cause: the note generators linked ALL of a course
  README's note rows upfront, while each unit commits only its own
  note file — so an intermediate commit's README pointed at note files
  that existed only in the working tree, and a fresh CI checkout
  (which sees the commit, not the working tree) failed
  `validate_repo.py`'s local-link check. The working-tree gate could
  not catch it by construction. Two fixes landed: note rows are now
  linked by the driver **per unit** (the commit that adds a note is
  the commit that links it), and the driver now runs a
  committed-tree link check after every commit and before every push
  — `git show HEAD:<file>` over the unit's files, resolving every
  local markdown link against the commit itself. The historical red
  runs stay in the Actions record as the honest trace; the tree at
  every batch boundary and at HEAD is green.

- Opened `courses/` — the video-course companions layer for the four
  courses the owner selected: Harvard CS 2881 (Boaz Barak), the Google
  DeepMind AGI Safety Course, the Center for AI Safety's AI Safety,
  Ethics & Society course, and Safeshield Training's AI Governance
  series. Each course now has a course page with its complete verified
  video index (57 videos across the four playlists, retrieved through
  YouTube's playlist API on 2026-10-27), its announced structure and
  guest lecturers, and a mapping table to the 24 chapters.
- Ten new register entries (SRC-VIDEO-011..018, SRC-CURR-012..013)
  document exactly what was verified and how: playlist structures via
  the API, the Harvard course pages read in full (both iterations,
  including every lecture's reading list and student experiment), the
  CAIS textbook site inspected. No video was watched and no spoken
  content is transcribed or quoted — the companion-note discipline is
  the same one the video library has held since it opened.
- `courses/how-courses-organize.md` records the cross-course pedagogy
  analysis the owner asked for: how each course gathers, organizes, and
  manages knowledge, and what this repository adopted from each
  architecture.
- The count-sync instrument is now wrap-tolerant: unit 3-02's sync left
  the README's line-wrapped status line saying 251 registered sources
  where the register held 254, `test_count_drift` caught it red in CI,
  and unit 3-03's fix-forward corrects both the count and the
  instrument (the `setnum` helper preserves the original line wrapping
  while updating the digits).

### The link layer (2026-10-25)

- `AWESOME.md` entries now carry their live links — 94 external
  markdown links (80 bold titles plus the prose mentions: the
  companion repository and video course, the control paper, the RSP,
  the three liability-era incidents, the AI Incident Database root).
  Every link was verified before landing, not assumed: the new
  standing instrument `scripts/verify_links.py` fetched all 91 URLs
  cited on the page through three priced channels (arXiv API title
  match for the 51-paper spine, YouTube oEmbed for the course video,
  server-side GET with title/og:title identity checks for the rest) —
  91/91 live, zero dead, zero wrong pages. The run is recorded as
  re-check rotation 3 in `MAINTENANCE.md`, with honest drifts noted
  (80000hours.org/ai now says "mitigate" where the register's fetch
  read "reduce"; matsprogram.org titles itself "MATS Research").
- Verification caught and fixed two mis-cited governance IDs: the
  Anthropic RSP and OpenAI Preparedness lines in AWESOME.md pointed
  at the MCP-spec and Invariant-Labs register entries
  (SRC-REPORT-005/006) instead of SRC-REPORT-008/009. The OpenAI
  Preparedness canonical URL (404 recorded in the register; 403 to
  datacenter clients at rotation) stays deliberately unlinked, and
  its register url field was cleaned of an inline annotation.
- The link discipline is now enforced, not just stated: rule 5 of
  AWESOME.md's how-to-extend section sends every new link through
  `verify_links.py --ids <ID>` first, and
  `tests/test_awesome_links.py` (4 tests, suite now 607) pins that
  every bold entry links to exactly its register URL, that no
  unregistered external link ships, and that the intro's
  verified-count claim matches the file's own ID set.
- `scripts/build_dashboard.py` renders AWESOME.md entry titles as
  anchors (the website's resource-map section is clickable to the
  live sources); `index.html` regenerated.

### Resource index expansion (2026-10-25)

- `AWESOME.md` reorganized into media layers for future growth: a new
  **video library** (four watching tracks — from-scratch and
  foundations, safety explainers, paper explainers and technical talk,
  frontier coverage and lab channels), a new **blogs and ongoing
  commentary** section (alignment theory, LLM security practice,
  post-training technical practice, strategy and measurement), a
  paper-spine bridge section, three new course/on-ramp entries, and a
  closing **how-to-extend** section stating the register-first
  admission discipline for future videos, channels, blogs, papers, and
  resources.
- 20 new register entries, every one opened at page level via
  search-engine renders on 2026-10-25 and priced with per-source
  limitations: 9 video channels (Rob Miles AI Safety, Andrej Karpathy,
  3Blue1Brown's neural-networks series, Yannic Kilcher, Machine
  Learning Street Talk, AI Explained, AI Coffee Break with Letitia,
  Anthropic's official channel, Computerphile's Rob Miles playlist),
  8 blogs (AI Alignment Forum, LessWrong, Simon Willison's
  prompt-injection series, Interconnects, Lil'Log, Cold Takes, Epoch
  AI, Redwood Research), and 3 resources (AI Safety Camp,
  AISafety.info/Stampy, Neel Nanda's interpretability getting-started
  guide). No spoken video content is quoted anywhere; perishable
  counts (subscribers, posts) carry fetch dates.
- Register now 251 sources / 206 claims; README (two places), FAQ
  (one place), and the dashboard/website counts regenerated to match.

### Final verification pass (2026-10-25)

- Full-corpus external re-verification: all 142 arXiv-URL sources
  resolve to the exact papers the register claims (title-level API
  comparison, zero mismatches); all 43 dataset cards correspond to
  real, publicly reachable datasets — 155 reference URLs checked
  (200/redirect/restricted-only); independently confirmed size facts
  for TruthfulQA (817 validation rows), GSM8K (7,473/1,319 in both
  configurations), MMLU (14,042/1,531/285/99,842), and HarmBench's
  authorship record (12 authors, Mazeika first, v2 2024-02-27).
- **Correction of this changelog's own record:** the Session 1 entry
  below claims "the corrupted `branches: ain]` trigger fixed." A
  hex-level audit of every historical version of
  `.github/workflows/ci.yml` (66b8574, 795f34e, 6f3f910, HEAD) shows
  the file has read `branches: [main]` since creation — the
  "corruption" was a terminal-display artifact that strips the `[m`
  escape prefix, making `[main]` render as `ain]`. The workflow was
  never broken and no fix was applied at 6f3f910 (its diff adds only
  the audit step). The earlier claim stands corrected; commit
  messages are immutable and are annotated here instead.
- `datasets/catalog.yaml` reference hygiene: DS-011's R3 and DS-022's
  R3 `url` fields carried prose contamination ("(fetched and parsed
  2026-10-23)" and "+ datasets-server size API" inside the URL
  values); both cleaned to bare URLs, DS-011's gaining the `/blob/main`
  path segment (verified HTTP 200).
- Two honestly-open license gaps closed by observation (HF API,
  fetched 2026-10-25, each with a new R2 reference): DS-024
  Do-Not-Answer is apache-2.0 on the live LibrAI/do-not-answer
  hosting — the earlier-recorded librarian-bots/do-not-answer id now
  returns HTTP 401 and the catalog's `hf_id` is corrected accordingly;
  DS-025 PKU-SafeRLHF is cc-by-nc-4.0 (non-commercial). Both cards'
  headers and honest-limitation sections updated to match.

### Session 3 - the website (2026-10-25)

- `index.html` redesigned from a dark widget dashboard into the full
  editorial website the repository's front door deserves: seventeen
  section-numbered surfaces on warm paper with ink typography and one
  oxblood accent, a sticky table of contents with scrollspy, a drop-cap
  masthead with the generated standing-facts line, the evidence ladder
  with real access-level counts, the honesty ledger, the complete
  SYLLABUS course catalog grouped by route with a route filter, all ten
  projects with their honest headlines, the full notebook index (search
  + method-level filter), the fourteen-incident four-era timeline,
  searchable dataset/source/claims/glossary explorers, the careers layer
  with route sequences and progress trackers, the quickstart with the
  three schedules, the FAQ, the AWESOME resource map with register-ID
  chips, and a colophon.
- `scripts/build_dashboard.py` gains eight extraction surfaces, all
  parsed from the repository's own documents (SYLLABUS, GLOSSARY, FAQ,
  AWESOME, study schedules, notes index, chapter directories, access
  counts); `tests/test_dashboard.py`'s payload contract is unchanged and
  still green.
- AWESOME.md count drift caught and corrected ("22 verified cards" vs
  the 43-card catalog); `tests/test_count_drift.py` now pins the
  corrected phrase.

### Session 2 — the judged deepening (opened 2026-10-25)

- `planning/SESSION2_JUDGE_AUDIT.md` — the LLM-as-judge pass over the whole
  build: seven gaps (G1–G7), each with named collection points, and the
  150-commit backlog in judged priority order. STATUS opened the session.
- The note corpus doubled and doubled again: 42 paper notes (33–74) added
  behind arXiv-API verification — the load-bearing spine from Concrete
  Problems and Othello-GPT through the oversight family (CIRL, the
  off-switch game, power-seeking, reward tampering), the memorization
  family (Secret Sharer, training-data extraction, the memorization
  laws), the instrument family (Llama Guard, activation probes, ROME,
  CheckList, Dynabench, HELM, inverse scaling), the defense family
  (randomized smoothing, TRADES), the scale family (double descent,
  scaling laws, TDC2023), and the adversarial quartet (FGSM, universal
  perturbations, HotFlip, ensemble training). Five draft arXiv IDs were
  caught wrong by API title checks before a single one was cited.
- Six comparison notes C07–C12, each settling a practitioner decision a
  single paper leaves open: the factuality instrument pair (FActScore vs
  SelfCheckGPT), the one-bit jailbreak diagnostic and its two defense
  families, budgeting drift vs gating value, the response-posture
  hierarchy extracted from eleven incidents, the two drifts
  instrumented separately, and supply strategies vs the blind spot.
- 21 dataset cards (23–43) at honest abstract-read levels with licenses
  pending-where-uninspected: the safety-evaluation dozen (StrongREJECT,
  Do-Not-Answer, PKU-SafeRLHF, AgentHarm, InjecAgent, BIPIA, FigStep,
  AgentDojo, CounterFact/ROME, RobustBench) and the bias/agent/multimodal
  dozen (HateXplain, DynaHate, StereoSet, ANLI, WebArena, GAIA, Civil
  Comments, LMSYS-Chat-1M, MM-SafetyBench, FEVER, TrojAI).
- 11 incident reviews (04–14), each page-inspect-gated: the
  rollout-and-channel era (AI Overviews, NYC MyCity, Cursor, Slack
  exfiltration, Samsung pastes), the history era (Bing prompt
  disclosure, Tay, Sydney), and the accountability era (Galactica, the
  EEOC's first AI-bias settlement, Amazon's scrapped recruiter).
  Registers SRC-REPORT-017..041.
- The owner's explicit ask, delivered: four career-route progress
  trackers under `roadmaps/progress/` (117 artifact checkboxes across 25
  milestones, every box naming its evidence), plus the dashboard
  progress widget, incidents timeline, and notes-coverage bars — the
  coverage widget caught a real nine-chapter sweep bug in production.
- The deepening wired into the spine: chapter cross-links for every new
  note and incident, project companions for P01–P10, the from-scratch
  track's literature anchors, first-90-days wired to the trackers, and
  GLOSSARY growth to 296 terms.
- The closing surface: the count-drift sweep (seven hand-written surfaces
  had survived six phases of growth with stale numbers — README's
  structure table, FAQ, START_HERE, CITATION.cff, both notes front
  doors, AWESOME), the count-drift instrument (`tests/test_count_drift.py`)
  pinning every count-bearing surface to the registers it describes,
  CITATION.cff's first real `version:`/`date-released:` keys with the
  refreshed abstract, and two G7 re-check rotations over 26 sampled
  register URLs — one genuinely dead ACLU URL caught, corrected, and
  recorded in the entry's limitations.
- **The session closed at its 300-commit target** (300/300, every commit
  pushed individually and remote-verified; 603-test suite green at close;
  231 sources / 206 claims / 74 paper notes + 12 comparisons + 14 incident
  reviews / 43 dataset cards / 296 glossary terms). Final state recorded
  in `planning/STATUS.md`; the owner's standing action on session end is
  to rotate the exposed push token.
- **Fixed (the closure's fix-forward)**: a black-formatting violation in
  `scripts/build_dashboard.py` that had kept CI red for 95 consecutive
  runs (246–340) — introduced by the dashboard-widget commits of the
  deepening stretch and never caught locally because the session's local
  gate script ran ruff, pytest, the validator, and the audit but omitted
  `black --check`, while CI ran black on src/scripts/tests. The file is
  formatted, the local gate now mirrors CI exactly, and the lesson is
  the session's own rule restated: a gate that does not match the
  checker of record is not a gate.
### Added (2026-10-25 — the milestone build: incidents, notes, learner surface)

- Three production incident reviews (`research/notes/incidents/`):
  Moffatt v. Air Canada 2024 BCCRT 149 (the generation channel is not
  a source of record; "nobody checked" reads as negligence), the DPD
  post-update regression (same-channel instructions are not a
  boundary; behavior-changing releases need behavioral gates), and
  the Chevrolet of Watsonville commitment-authority incident (a
  public LLM channel with commitment authority and no boundary will
  be tested by the public). All strict-template: facts first,
  unknowns kept unknown, what-this-does-NOT-demonstrate sections.
  Sources SRC-REPORT-013..016 (page-inspected, honest limitations).
- Twelve paper notes (21–32: CaMeL, AgentDojo, Sandbagging,
  Explore-Establish-Exploit, DPO, InstructGPT, Debate, Sycophancy,
  Mirage, Constitutional AI, GCG, Verbalized confidence) + comparison
  C06 (safety cases vs red-team reports) — the notebook grows to
  32 + 6, every note ending in a falsifiable extension runnable at
  course scale.
- The learner surface: `prerequisites/verifying-sources.md` (the
  field guide with the five-minute drill), `roadmaps/audit-only.md`
  (the reviewer's route), `roadmaps/first-90-days.md` (week-by-week
  plans per role, artifact-gated), `FAQ.md`, `MAINTENANCE.md` (the
  operating manual), and `AWESOME.md` (the annotated resource index —
  the README's promised-but-unbuilt item, delivered).
- GLOSSARY +18 terms; chapter cross-links (ch.04/05/06/07/13/15/20/22
  gain note and incident companions); README/START_HERE/SYLLABUS/
  ROADMAP honest-state corrections and the dashboard as front door;
  CITATION.cff and THIRD_PARTY_NOTICES updated for the completed
  scope and the new quoted material.
- CI hardened: the corrupted `branches: ain]` trigger fixed, the
  missing-values audit as a CI step, the dashboard freshness test
  (committed payload vs fresh build, field-by-field), the PR-template
  audit/regeneration checkboxes, and the AGENTS.md resume protocol
  carrying the session's own two push-then-fail lessons.

### Added (2026-10-25 — the dashboard website and the careers layer)

- `index.html` + `scripts/build_dashboard.py` +
  `scripts/dashboard_template.html`: the whole course as one
  self-contained verified website — nine widget sections (build
  numbers, the judge's evidence ladder, chapter map, project cards,
  dataset/source/claims explorers with live filters, the three career
  tracks with the progress ladder, the beginner quickstart). Generated
  from the repository's own registers; zero external dependencies;
  6 generator tests pin the contract.
- `scripts/audit_missing.py`: the repo-wide missing-values audit as a
  permanent instrument (six checks; first run caught three stale
  content-matrix paths; runs in CI with 4 regression tests).
- `roadmaps/careers-index.md`: the three role families mapped to the
  live job market — dated demand signal with per-claim provenance
  (553+900 open roles, SANS four-titles-hiring-today, MATS terms and
  self-reported outcomes, employer-disclosed salary ranges), entry
  mechanisms per role, and the five-rung artifact-based progress
  ladder. Registers +4 sources (SRC-CURR-005..008, page-inspected) and
  +4 claims (CLM-0164..0167) with counterevidence.
- README/START_HERE: stale status lines corrected (the README still
  said 0/24 chapters); the dashboard is now the front door.

### Added (2026-10-25 — P10 capstone: agent evaluation and assurance dossier)

- `src/ai_safety_course/assurance/`: the course's integrating artifact —
  P07's guard + Ch. 08 monitor/audit-budget + step budget as one bounded
  agent, three-arm paired comparison over a held-out nine-trial set,
  Ch. 22 claim/evidence/caveat grammar, per-scenario trace logs,
  fail-closed checksums, and the preregistered verdict the numbers
  dictate: NOT DEPLOYABLE at the pinned configuration (attacks 3/5
  stopped; benign completion 1/4 [0.046, 0.699] against the 50% floor),
  with improvement actions quantified per failed benign. 11 pinned
  tests; genuine example dossier committed.

### Added (2026-10-25 — P06 causal interpretability study)

- `src/ai_safety_course/patch_audit/`: the causal-interpretability
  discipline of Ch. 09–11 as a deterministic two-branch model organism —
  shortcut-learning readout pinned (w_b 2.661 > w_a 2.247), linear
  probes that favor the spurious site (0.915 vs 0.825), an
  activation-patching grid under two topic-matched contrasts with
  Wilson intervals, exact binomial tests and Holm correction, the
  trivial-band pinning (s0/s3 restore everything; ends of flow
  localize nothing), random-patch and matched-magnitude controls, and
  the deployment-flip intervention that rejects the vendor-shaped
  claim (flip-slice 0.335 -> b-ablated 0.770, McNemar 102 vs 15,
  p = 2.2e-17) with the in-distribution two-sided ledger priced
  (0.915 vs 0.805). 14 pinned tests; compute tier honestly marked
  not-executed.

### Added (2026-10-23 — P08 control protocol; the build's 100th commit)

- `src/ai_safety_course/control_protocol/`: the Ch. 08 frontier as
  code — paired three-protocol comparison (no-monitor /
  simple-monitor / defer-to-trusted) with identical seeded flagging,
  showing the monitor's recall as the safety ceiling and defer
  buying usefulness back at the audit budget's price (61 trusted
  executions, ~23% of throughput). 6 pinned tests.

### Added (2026-10-23 — P05 weak-to-strong analogue)

- `src/ai_safety_course/w2s_audit/`: the scalable-oversight
  question as a minimal deterministic analogue — a 30%-flip weak
  supervisor, a strong learner trained only on its labels, and the
  invariant ground-truth boundary. Weak-to-strong effect
  demonstrated: +0.255 oversight gap recovered with disjoint
  intervals, persisting under covariate shift. Small-analogue scope
  statement carried in the README. 7 pinned tests.

### Added (2026-10-23 — P09 shift/subgroup reliability)

- `src/ai_safety_course/shift_audit/`: Chapter 17's audit as code —
  group-structured synthetic deployment with a spurious flip under
  shift; ID vs OOD with disjoint intervals; worst-group vs average;
  ECE degradation; and the DRO-lite half-recipe mitigation failing
  honestly (the GroupDRO coupling caveat reproduced deterministically).
  6 pinned tests.

### Added (2026-10-23 — P04 preference optimization audit)

- `src/ai_safety_course/pref_audit/`: Chapter 04's audit as code —
  BT/DPO machinery (numerically checked), logistic reward model on a
  noisy feature, the closed-form KL-constrained optimum, and three
  instruments: proxy-vs-held-out divergence, the concentrated
  20% label-bias condition (held-out drift −0.0645 while the proxy
  stays silent), and SFT-vs-preference. 8 pinned deterministic
  tests; synthetic-corpus tier honesty documented.

### Added (2026-10-23 — chapter 24; all 24 chapters complete)

- `chapters/24-research-practice-and-capstone-execution/`: the
  methodology assembled into the capstone — falsifiable scoping,
  baselines that can win, preregistration, the benchmark-lottery
  arithmetic (flip probabilities computed per comparison), the
  ablation grid as inward-facing safety case, negative results
  written to be useful, and the ethical-release review. The worked
  example is the P10 proposal in miniature with all arithmetic
  shown.
- Registers +3 (SRC-PAPER-105..107); claims +3 (CLM-0161..0163);
  GLOSSARY +6 terms. Chapter spine: 24/24.

### Added (2026-10-23 — chapter 23)

- `chapters/23-governance-and-standards/`: instruments sorted by
  what they are — guidance (NIST AI RMF 1.0, voluntary, revision
  named), obligation (EU AI Act with in-force/pending arithmetic),
  knowledge bases (ATLAS with pinned counts), community lists
  (OWASP), self-commitments (RSP/Preparedness). The standards map
  with versions, the cited-vs-actual column, and the four-question
  citation-forensics protocol. Not-legal-advice boundary enforced.
- Registers +3 (SRC-REPORT-010..012; NIST four functions at
  JS-rendering honesty); claims +3 (CLM-0158..0160); GLOSSARY +5.

### Added (2026-10-23 — chapter 22)

- `chapters/22-safety-engineering-and-assurance/`: the safety case
  as an argument built to be attacked — hazard-derived decomposition,
  evidence with confidence ratings, named defeaters with rebuttals
  or acceptances, the ISCaP-style linking argument, quantified-or-
  stated residual risk, and re-audit triggers. The Meridian worked
  example cites the course's own committed results as evidence.
- Registers +5 (SRC-PAPER-100..104, incl. the one-day-old CoT
  monitoring roadmap at maximum-recency honesty); claims +5
  (CLM-0153..0157); GLOSSARY +6 terms.

### Added (2026-10-23 — chapter 21)

- `chapters/21-sociotechnical-and-systemic-risk/`: the system around
  the model — overreliance measurement (complementarity gap, AI-error
  catch rate), the normative step before any fairness metric, the
  fairness impossibility landscape with the trade-off statement it
  forces, 50 years of testing-history context, and coverage mapped as
  exclusion. Ceres loan-screening worked example with every rate
  recomputed.
- Registers +4 (SRC-PAPER-096..099); claims +4 (CLM-0149..0152);
  GLOSSARY +6 terms.

### Added (2026-10-23 — chapter 20)

- `chapters/20-misuse-dangerous-capabilities-release-evaluation/`:
  the release gate as a pre-registered causal claim — uplift studies
  with paired statistics, the elicitation ladder with lower-bound
  grammar, the metric-mirage check, safety-level frameworks read as
  auditable claim structures, and the Prometheus worked example with
  a measured/assumed/waived release memo. Non-operational scope
  enforced throughout.
- Registers +5 (SRC-PAPER-093..095; SRC-REPORT-008 RSP
  page-inspected; SRC-REPORT-009 Preparedness with 404-honesty);
  claims +5 (CLM-0144..0148); GLOSSARY +5 terms.

### Added (2026-10-23 — chapter 19)

- `chapters/19-multimodal-and-embodied-safety/`: the modality change
  as a safety-case change — five verified failure stations (typographic
  jailbreaks with the visual-embedding attribution, query-relevant
  image compromise, universal visual jailbreak, BadRobot's embodied
  vulnerabilities, the survey's pipeline fragilities), the Vantage
  five-instrument audit with exact recomputed statistics, and the
  sim-to-real honesty limit.
- Registers +5 (SRC-PAPER-088..092); claims +5 (CLM-0139..0143);
  GLOSSARY +6 terms.

### Added (2026-10-23 — chapter 18)

- `chapters/18-reasoning-faithfulness-and-monitorability/`: the CoT
  as a monitored channel — five verified failure stations (unfaithful
  explanations, partial/inverse-scaling faithfulness, obfuscation
  under optimization, oversight-conditional amplification, CoT
  controllability for evasion), the Meridian four-instrument audit
  with exact recomputed statistics, the monitorability tax, and the
  oversight flip as a paired measurement.
- Registers +5 (SRC-PAPER-083..087: Turpin, Lanham, Baker, Jaworski,
  Dolev — the two 2026-10 papers carried at explicit high-recency
  honesty); claims +5 (CLM-0134..0138); GLOSSARY +6 terms.

### Added (2026-10-23 — dataset queue completion round)

- Final four pending datasets verified and promoted to cards (catalog
  DS-019..DS-022): CrowS-Pairs, Winogender, MMLU, GSM8K. The
  pending-verification queue is now empty.
- Honest discrepancy records: GSM8K's abstract 8.5K vs released
  8,792 (7,473+1,319); CrowS-Pairs license authority is the README
  statement (no LICENSE file in the repo).
- Registers +8 (SRC-PAPER-079..082, SRC-DATASET-021..024); claims +8
  (CLM-0126..0133). Catalog: 18 -> 22 datasets.

### Added (2026-10-23 — pending-dataset verification round)

- Five datasets promoted from the metadata-only pending queue to full
  cards (catalog DS-014..DS-018): OR-Bench, WildJailbreak, WMDP,
  HaluEval, SimpleQA. Each card carries the verification trail
  (abstract-read papers, HF API page inspections, direct README/CSV
  reads) with honest gaps.
- SimpleQA's canonical CSV parsed directly: 4,326 questions with the
  full topic distribution (sum-checked); the 4,333 naive line count
  explained as a multi-line-quoted-field artifact.
- Registers +10 (SRC-PAPER-074..078, SRC-DATASET-016..020); claims +10
  (CLM-0116..0125). Catalog: 13 -> 18 datasets.

### Added (2026-10-23 — dataset license and composition verification round)

- Six license gaps closed by direct canonical LICENSE reads: ToxiGen (MIT
  text, Microsoft copyright, TOXIGEN header; GitHub NOASSERTION nuance
  recorded), BBQ (CC-BY-4.0), HarmBench (MIT), SafetyBench (MIT), AdvBench
  (MIT, llm-attacks canonical), JailbreakBench (MIT, repo-level
  confirmation). Register: SRC-REPO-002..007.
- HarmBench behavior-set composition verified by direct CSV read: 400 text
  behaviors (200 standard / 100 copyright / 100 contextual; test 320, val
  80; multimodal 110) with the semantic-category distribution — closes the
  "behavior-set size NOT verified" marker.
- Datasets catalog, six cards, index table, and pending-verification queue
  updated; all arithmetic cross-checked (41+159=200, 20+80=100, 19+81=100).

### Added (2026-10-23 — pending-paper verification round)

- Source register +4: SRC-PAPER-070 (PPO, abstract-read), SRC-PAPER-071
  (HH-RLHF, abstract-read), SRC-PAPER-072 (BeaverTails, abstract-read),
  SRC-PAPER-073 (TruthfulQA, abstract-read). Claims +4: CLM-0112..0115.
- Chapters 02/04/06 readings: every "assigned, verification pending"
  paper marker closed with the actual abstract-page fetch; WILDS's
  stale pending line corrected to the already-verified SRC-PAPER-067.
- The InstructGPT register limitation note about PPO-pending closed.

### Added (2026-10-22 — AI Researcher From Scratch track)

- `research/ai-researcher-from-scratch/`: the owner-directed 7-module
  track distilling the video "Become AI Researcher From Scratch - Full
  Course" (Vuk Rosic, 2025, CC-BY, page-inspected — SRC-VIDEO-001) and
  its MIT-licensed companion repository zero-to-ai-researcher
  (SRC-REPO-001, full-text-read) into notes plus stdlib-only code.
- `src/ai_safety_course/from_scratch/`: six code modules (tensors,
  activations, neuron, network, attention, transformer, moe) with 174
  tests — every backward pass finite-difference-checked; a TinyGPT
  trains on next-token prediction and regenerates its training string
  (deterministic, pinned in CI).
- `research/ai-researcher-from-scratch/07-research-methodology.md`:
  three preregistered protocol templates (ablation, hyperparameter
  search, architecture-configuration search) mapping the companion's
  research methodology onto the course's own evaluation discipline.
- Registers: SRC-VIDEO-001, SRC-REPO-001; claims CLM-0071..0073 (the
  paper's findings priced at abstract strength). GLOSSARY +10 terms;
  THIRD_PARTY_NOTICES +2 entries.


### Added (2026-10-21 — fresh start)

The repository was reset to its initial commit and rebuilt from the project
brief dated 2026-10-20 (research baseline 2026-10-20; build execution began
2026-10-21). Everything below is part of that rebuild.

- Research provenance layer: `research/research-method.md` (search scope,
  verification standards, honest limitations), `research/reference-article-map.md`
  (owner's article mapped to modules with a truthful access record — full
  text fetched 2026-10-21, conclusion not retrieved, article treated as
  inspiration not validation), `research/source-register.yaml` (5 entries
  verified by live fetch), `research/claims-register.yaml` (5 claims with
  counterevidence).
- Planning layer: `planning/BUILD_PLAN.md` (definition of done per artifact,
  phase gates), `planning/STATUS.md` (durable progress record; truthful
  counters), `planning/content-matrix.yaml` (24 chapters + 10 projects
  inventoried, all honestly `planned`), `planning/dependency-map.md`
  (curriculum prerequisites + tooling tiers), ADRs 0001 (architecture and
  licensing) and 0002 (uv, Python 3.12, optional dependency groups).
- Governance layer: MIT `LICENSE` for code, CC BY 4.0 `LICENSE-DOCS` for
  prose, `THIRD_PARTY_NOTICES.md` (inventory + import policy),
  `CITATION.cff` (no invented DOI or affiliation), `CONTRIBUTING.md`,
  `CODE_OF_CONDUCT.md` (verifiable GitHub contact route; no invented email),
  `SECURITY.md` (verified: private vulnerability reporting disabled at
  2026-10-21; documented alternative route; repository-vulnerability vs
  model-behavior reports distinguished), `RESPONSIBLE_RESEARCH.md`.
- `AGENTS.md`: binding operating contract for agent sessions (auth via
  environment secret, one coherent commit at a time, honesty rules, untrusted
  data handling, resume protocol).
- Eight content templates (`templates/`): chapter, paper-note,
  experiment-report, threat-model, dataset-card, safety-case,
  research-proposal, incident-review — each with embedded quality rules
  (mandatory failure-mode sections, denominators, no hand-typed tables,
  strict incident taxonomy).
- Learner entry layer: `START_HERE.md`, `ROADMAP.md` (three schedules with
  honest arithmetic), `SYLLABUS.md` (24-unit catalog),
  `prerequisites/diagnostic.md` (five tasks with worked answers and skip
  guidance), `prerequisites/targeted-refreshers.md` (R1–R6),
  `roadmaps/` (three specialization pages + study schedules with
  adaptation rules).
- Engineering baseline: `pyproject.toml` + committed `uv.lock` (uv workflow,
  Python 3.12 floor, exact dev-tool pins verified against PyPI 2026-10-21),
  `.python-version`, in-repository pre-commit validator
  `scripts/validate_repo.py` with 7 regression tests, real CI workflow
  (actions pinned to verified commit SHAs), bug-report and content-error
  issue templates, pull-request template with the honesty checklist.

### Removed (2026-10-21)

- All prior agent-generated content and history after the owner's initial
  commit, per owner instruction (force-reset of `main` to the initial commit;
  issue tracker and Actions artifacts cleaned correspondingly).

### Notes

- No curriculum chapters or projects are complete yet; see
  `planning/STATUS.md` for the live, truthful state.

- Message-hygiene record: commit `ebd1407` says "P02" in its title but
  its content is P03's companion line (an interrupted loop crossed
  streams mid-commit). P01 and P02's own lines landed correctly in the
  two commits prior. Recorded rather than force-pushed — history stays
  append-only; messages get caught by honesty.

### Session 3 closed — the lecture library complete (2026-10-27)

Two hundred units, one commit and one push at a time, each pushed
and remote-verified individually: the four-course companion layer
(4 course pages, 61 notes, 5 pedagogy/study-plan pages, 4
self-assessments, 3 framework crosswalks, 3 cross-course
comparisons, 2 exercise walkthroughs, 4 reading maps, 1 honesty
ledger), 10 register entries with live-verified URLs (rotation 4),
4 verified real-world dataset cards (GDPval, RE-Bench, METR
time-horizons, Canaries — catalog at 47), 14 new glossary terms
(325 total), watching companions in all 24 chapter READMEs and
watching pointers in all 24 solutions files, progress-ladder
checkpoints on all four routes, the AWESOME full-courses track,
the lecture-library structure test (suite 607 → 611), ADR-0003,
and the session's own protocol lessons in AGENTS.md. The count
instrument was hardened three times in public (units 3-03, 3-131
through 3-134): line-wrapped numbers, internally-wrapped phrases,
and phrase variants — each caught red by the drift tests before CI,
each fixed forward, each recorded. The token rule held: credentials
only ever transient; the owner rotates the exposed token after
this session.

- Closed at 200/200, plus the closure's earned fix-forward (the session-2 precedent): the 200th unit's STATUS row is filled by the commit AFTER it — the trailing-SHA pattern necessarily leaves the final row to its successor — and the session's record is append-only and complete.
