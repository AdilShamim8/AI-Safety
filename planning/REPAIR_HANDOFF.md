# Session 17 handoff — the AI Safety Academy repair (2026-12-30)

The repair contract of 2026-12-30 audits `main` at `ac4e42b`. This handoff
records what was reproduced, what was fixed and how it is held, what stays
open, and what was and was not verified. The issue register
([REPAIR_ISSUES.md](REPAIR_ISSUES.md)) carries every row in full; the coverage
inventory is [REPAIR_COVERAGE.md](REPAIR_COVERAGE.md); the unit ledger is the
session-17 record in [STATUS.md](STATUS.md). This is the final version. The
record was corrected twice as it was read back: S17-U25 — `main` had moved
(the owner's pull request #7); S17-U27 — the owner's pull request #8 had put
U01–U25 on `main`, and the first real CI run had failed on one test (C02),
fixed in the same unit.

## Where the work is

- Branch `academy-repair`, 28 commits on top of `ac4e42b`, one coherent unit each
  (table below). The session pushed only to that branch, opened no pull
  request, merged nothing, published nothing, changed no permission or
  visibility.
- **`main` moved twice — by the owner.** Pull request #7, created and merged
  at 2026-12-30 07:39Z from the branch at U10 (head `028111c`, merge commit
  `cfc7456`); pull request #8 at 13:56Z from the branch at U25 (head
  `6c045ba`, merge commit `d2f31b8`). `main` holds U01–U25; the branch is
  3 commits ahead of it — the CI record's correction (U26), the inventory
  fix (U27) and this handoff — and merges cleanly (the merged units are the
  same objects on both sides).
- **CI on GitHub ran red four times — each pull request's own run and its
  merge's — for two causes, and is green nowhere yet.** Pull request #7
  produced two runs, 52704769321 (event `pull_request`, failure, on `028111c`) and 52704794814 (event `push`, failure, on `cfc7456`). Both failed in under a
  second at "Install Chromium for the browser tests" — `ubuntu-latest` had
  moved to Ubuntu 26.04 and the pinned Playwright 1.57.0 does not name it —
  and skipped every later step (C01). S17-U24 pins `runs-on: ubuntu-24.04`
  and holds the pin with a test. Pull request #8's two runs (52764604941 on
  the branch at U25, 52764626961 on its merge `d2f31b8`) proved the pin —
  Chromium installed, steps 8–14 (the lint, both audits, the Academy
  validator, the three ratcheted reports) passed — and then ran the suite:
  1 failed, 1,240 passed, 3 skipped in both, with ruff and black skipped
  after the failure. The one failure (C02): the
  committed repair-coverage inventory had counted the unit driver's `.venv`
  and `node_modules` symlinks as two root files, so it was stale on every
  clean checkout and fresh wherever the links are — in every local gate.
  S17-U27 fixes the generator, the ignore patterns and a test that creates a
  link and refuses it. **No run has verified C02.** The workflow triggers on a
  push to `main` or on a pull request, and the session opened none: a green
  run needs the owner to open a pull request for the last three commits, or
  to merge them, and then to read the run. The local full gate is the only
  evidence until then.
- The owner's commit target (500) is not reached: 28 genuine units this session, no
  filler (AGENTS.md forbids meaningless commits, and session 16 recorded the
  same answer to the same request).
- Author lines: the first 22 commits carry `Z User <z@container>` as author
  and committer — the sandbox's global git identity had reset — while every
  push authenticated as the owner. Pushed history was not rewritten (no
  force-push). From U23 on, every commit is authored as `AdilShamim8`, and the
  repository's local config now carries that identity. A rebase before
  merging would re-author the earlier units; that is the owner's decision.
- **The token pasted in the contract message is exposed and should be
  rotated.** It was used only transiently (`http.extraheader`), never written
  into a file, a commit, an issue or the remote URL.

## The issue matrix — before and after

43 rows: 40 fixed, 1 fixed in the workflow but unverified on GitHub
(C01), 1 partly fixed, 1 open. "Before" is the reproduction on the
untouched tree, recorded in each row of the register; "after" is what holds the
fix.

| ID | Finding (short) | What holds it | Status |
|---|---|---|---|
| R01 | Interview Start does nothing | tests/browser/test_interview.py | fixed |
| R02 | Same-hash navigation does not render | tests/browser/test_router.py | fixed |
| R03 | Assessment gate passes on a partial set | tests/browser/test_assessment.py | fixed |
| R04 | Free-text saves repeat and are not kept | tests/browser/test_assessment.py | fixed |
| R05 | Library links drop the directory prefixes | tests/browser/test_links.py | fixed |
| R06 | Repository URLs are hard-coded or raw | tests/browser/test_links.py | fixed |
| R07 | Import merge loses newer state; no validation before mutation | tests/browser/test_store.py | fixed |
| R08 | A failed retake keeps a misleading pass | tests/browser/test_assessment.py | fixed |
| R09 | A persistent-write failure is silent | tests/browser/test_router.py | fixed |
| R10 | Start mode cards, lesson mode switches, capstone mark/undo, back/forward, storage unavailable, quota, partial data loads | tests/browser/test_router.py | fixed |
| R11 | Interview session: sizes over capacity, empty/loading/error, premature reveal, duplicate submission, unanswered counted, skip/exit counts, requirement | tests/browser/test_interview.py | fixed |
| R12 | Lesson contents links left the lesson | tests/browser/test_router.py | fixed |
| R13 | Elapsed time duplicated and attributed to the newest mode | tests/browser/test_router.py | fixed |
| R14 | Unsaved text lost on a mode switch | tests/browser/test_router.py | fixed |
| N01 | Suite-size counters blind to nested test files | tests/test_count_drift.py, tests/test_projects_layer.py | fixed |
| R15 | Incomplete numeric expressions were graded | tests/test_count_drift.py | fixed |
| R16 | The assessment intro promised a different set on retake while the retake redrew the same items (and a reload did too) | tests/browser/test_pools.py | fixed |
| I02 | Interview answers showed raw Markdown link syntax (a bracketed label, then the address in parentheses) and their parsed links lost fragments | tests/browser/test_pools.py | fixed |
| L01 | var redeclared | tests/test_js_lint.py | fixed |
| L02 | var redeclared | tests/test_js_lint.py | fixed |
| V01 | Day 09 chart labels 4.6 px at 390; 15 text nodes outside the SVG | tests/browser/test_charts.py | fixed |
| V02 | The evaluation-harness lab's confusion matrix labels 6.3 px at 390, one clipped at 1440 | tests/browser/test_charts.py | fixed |
| V03 | Table by default up to 640 px; keyboard-accessible scrolling panels; redraw on resize/orientation/zoom; retain the learner's explicit choice | tests/browser/test_charts.py | fixed |
| V04 | Widths 320–1440, landscape, 200 % zoom, reduced motion, devices | tests/browser/conftest.py | fixed (measured) |
| V05 | The dashboard's calibration and risk-coverage charts: labels 6.8 px at 390, the first bin's count outside | tests/browser/test_dashboard_charts.py | fixed |
| V06 | The table view of a figure on a phone: a one-line header as wide as its sentence squeezed the text columns to 54–57 px and rows grew to 167–458 px (Da | tests/browser/test_tables.py, tests/test_academy_data.py | fixed |
| A01 | 728 of 1,104 MC/code keys first; all A in the diagnostic and Days 07, 15, 30 | academy/tests/items.test.mjs, tests/browser/test_permutation.py, tests/test_item_audit.py | fixed |
| A02 | Key strictly longest in 978 of 1,104 (16 of 21 in the diagnostic) | tests/test_item_audit.py | open (authoring) |
| A03 | Stable choice IDs, reproducible per-attempt permutations, grade by ID | academy/tests/grading.test.mjs, academy/tests/items.test.mjs, tests/browser/test_permutation.py | fixed |
| A04 | The Practice Arena and the family sets handed out a day's own assessment items with their answers before the assessment; every retake redrew the same  | academy/tests/pools.test.mjs, tests/browser/test_pools.py, tests/test_academy_data.py | fixed |
| A05 | Mastery ladder reachability: 70 of 150 concepts have no objective recognition item, 100 no transfer item, 27 have all five rungs — and a rung with no  | academy/tests/ladder.test.mjs, tests/browser/test_mastery.py, tests/test_reachability.py | fixed |
| A06 | The diagnostic advanced 900 ms after an answer and offered no control | tests/browser/test_pools.py | fixed |
| A07 | A retaken checkpoint redrew its fixed 35–40-item form after the first sitting's feedback had been seen | academy/tests/checkpoint.test.mjs, academy/tests/pools.test.mjs, tests/browser/test_checkpoint_form.py | fixed |
| E01 | No provenance manifest connecting catalog ID, revision/checksum, license, split, selection, transformation, run, scoring code | tests/test_provenance.py | fixed |
| E02 | First exercise on cases-ml/truthfulqa-cases-v1.yaml + results-ml/truthfulqa-ledger.json (37/100, Wilson ≈ [0.282, 0.468]) | tests/test_evidence_blocks.py | fixed |
| E03 | XSTest refusal / false-refusal denominators; BE-Reliable as an authored 52-pair instrument | tests/test_evidence_blocks.py | fixed |
| D01 | scripts/build_dashboard.py ≈ line 94; dashboard_template.html ≈ 910, 1036, 1192: status contradictions, duplicate §06, provenance overstated | tests/browser/test_dashboard_charts.py, tests/test_dashboard.py | fixed |
| D02 | P10 dossier.py and the lab label deployability from benign completion alone | academy/tests/assurance-dossier.test.mjs, tests/test_assurance.py | fixed |
| D03 | Open errata recorded by the ports and the authoring runs (planning/STATUS.md "Project and chapter inconsistencies"): Ch. 04's "1.38579 = ln 4"; P07's  | tests/test_p07_agent_guard.py | partly fixed |
| T01 | No tutor entry, guide, resource manifest, or learner-mode AGENTS.md entry; no resume record | academy/tests/tutor.test.mjs, tests/browser/test_tutor_entry.py, tests/browser/test_tutor_handout.py, tests/test_tutor_page.py | fixed |
| I01 | 30 parsed questions in three separate rounds; seven answers without parsed links; fragment identifiers in build_academy_data.py | tests/browser/test_interview.py, tests/test_interview_data.py | fixed |
| C01 | CI on main red after the owner's merge: the Chromium install fails and every later step is skipped | tests/test_ci_workflow.py | fixed |
| C02 | CI on main red after the owner's second merge: the committed repair-coverage inventory is stale on every clean checkout | tests/test_repair_coverage.py | fixed; unverified on GitHub |

## Test commands, on the closing tree

Run from the repository root after `uv sync --frozen` (20 packages checked)
and `npm ci`:

| Command | Result |
|---|---|
| `uv run pytest -ra` | 1,242 passed, 3 skipped (the full gate of S17-U27, the last run before this closing unit, which adds no tests) — the three `ml`-group tests need torch, not installed: **unverified** |
| `node --test academy/tests/*.test.mjs` | 136 passed |
| `npm run lint` | 0 problems |
| `uv run ruff check .` | All checks passed |
| `uv run black --check .` | 211 files unchanged |
| `uv run python scripts/validate_repo.py .` | OK (yaml schema, local links, sizes, no Liquid) |
| `uv run python scripts/audit_missing.py` | 0 hard findings |
| `uv run python scripts/validate_academy.py` | OK (83 data files, 30 lessons, 2,252 items, 150 concepts) |
| `uv run python scripts/audit_items.py --check` | fresh; 963 of 1,106 keys strictly longest, 16 shortest |
| `uv run python scripts/audit_reachability.py --check` | fresh; no concept lost a rung |
| `uv run python scripts/provenance_manifest.py --check` | fresh; no record lost a link |
| `uv run python scripts/build_tutor_page.py --check` | fresh |
| `git diff --check` | clean |
| `git status --short` | clean after each unit (the unit driver commits in a clean worktree) |

The suite's pinned size in README is 1,243 tests (the canonical count); the
gate's full run above is the number that executed. All of this is local. On
GitHub, every run for this work is red (four runs, two causes), as above.

## Open and blocked

- **C01, C02 — CI on GitHub (C01's fix proven by the third run; C02's not).**
  C01: the pinned runner installed Chromium and eight further steps passed.
  C02: the repair-coverage inventory is fixed on the branch (901 paths, a
  test that creates a symlink and refuses it, verified fresh in a clean
  clone with and without the links); the workflow runs on a push to `main`
  or on a pull request, so a green run needs the owner to open a pull request
  for the last three commits or to merge them — and then to read it. Until
  then the suite on GitHub is unverified for `main` and for the branch.
- **A02 — keys given away by length (open, authoring).** 963 of 1,106
  multiple-choice and code keys are still strictly the longest option. The
  diagnostic's 15 worst are rewritten; the other 30 forms are an authoring
  queue of roughly 960 items, recorded in `planning/ITEM_AUDIT.md` with a
  per-form ratchet in CI.
- **D03 — errata (partly fixed).** Seven recomputed and fixed
  (`tests/test_errata.py`). Open: P02's divergence claim, P10's fixed-text
  claim statements, and chapters 03, 07, 13, 14, 15, 16, 18, 19, 20, 21 and 23
  as recorded in [STATUS.md](STATUS.md) — each needs a recomputation of its
  own; the recorded pointers name the claim, not the line.
- **Physical devices, iOS Safari, Firefox:** unavailable; every measurement is
  Chromium 1.57 emulating viewports. Not tested on hardware.

## Live verification (2026-12-30, read-only, after each of the owner's merges; local is separate)

- **After pull request #7** (Pages built 07:40Z): production served `main` at
  `cfc7456` — 59 of the 59 files the merge changed, fetched from
  `https://adilshamim8.github.io/AI-Safety/` and hashed equal to `main`'s
  blobs. The units after U10 were not live: `academy/tutor/` returned 404 and
  `checkpoint.js` had no `takenBefore`. Measured in Chromium on the deployed
  site: at 320, 390 and 1440 px, 90 figures per width, every label 12 px or
  larger, none clipped, no console error, 282 requests, all to the site's own
  origin.
- **After pull request #8** (Pages built 13:57Z): production serves `main` at
  `d2f31b8`: 83 of the 83 files the two merges changed are served byte for byte
  (0 differ). Everything through U25 is live: `academy/tutor/` answers
  200; the retake fix (`takenBefore`), the feedback
  setting and the tutor notes (`feedbackMs`, `tutor`, `MAX_NOTE_CHARS`) and
  the assessment history are all present in the served files. Measured in
  Chromium on the deployed site: 320 px: 91 figures, 1430 text elements, min 12 px, 0 below 12 px, 0 outside; 390 px: 91 figures, 1438 text elements, min 12 px, 0 below 12 px, 0 outside; 1440 px: 91 figures, 1397 text elements, min 12 px, 0 below 12 px, 0 outside — every lesson that
  carries a chart on `main` and the dashboard; 0 console errors, page errors or
  failed requests; every one of the 288 requests went to `adilshamim8.github.io` —
  nothing leaves the device's origin.
- Not done on production: the interactive flows (the diagnostic, a checkpoint,
  import and export, the Tutor page's handout) were exercised only on the
  local tree under the Pages project path and from `file://`; on the deployed
  site the probe navigated and switched each figure to its chart view,
  nothing more.

## Coverage

`planning/REPAIR_COVERAGE.md` (generated, every path in exactly one class)
maps each class to the instruments whose source names it. Nothing in the
register was closed on a claim: each row's "what holds it" names a test that
was red on the untouched tree — C01's test was red on the tree before the
pin, and its cause is the job log of the run that failed.

## What changed in stored progress

Everything a learner's browser stores (`localStorage`, exported as one JSON
file); nothing is sent anywhere (a browser test asserts the Tutor page makes
no request off the device, and the live probe saw one origin only):

- `settings.feedbackMs` (new, default 900): the diagnostic's feedback
  duration; older states take the default on migration.
- `settings.vizViews`: the chart/table choice per figure, kept across reloads.
- `tutor.notes` (new): closing notes kept from a tutor, as text; at most five,
  4,000 characters each; merged by time and text; a malformed record refuses
  the whole import.
- `days[d].assessmentHistory`, `completedRevokedAt`: a failed retake no
  longer keeps a misleading pass.
- `days[d].checkpoint.form`: a retaken checkpoint draws and stores a fresh
  form.
- `explanations[id]`: free text is stored once and survives reload, export
  and import.
- Import: each record reconciles by its own timestamp; the file is validated
  on a private copy before any mutation; an import can be undone until the
  next one.
- Progress schema version unchanged; migrations fill new fields with their
  defaults.

## Data-source audit

The Academy runs with no network and no API: every page reads files under
`academy/` that are either generated from committed repository files by
`scripts/build_academy_data.py` (the manifest, twelve labs with expected
values computed by the Python package, the interview banks, the chapter and
project maps) or hand-authored data held to `academy/SCHEMA.md` by
`scripts/validate_academy.py`. The evidence figure on Day 09 reads the three
committed compute-tier ledgers, and `tests/test_evidence_blocks.py` holds each
of its numbers to the ledger that recorded it.

`planning/PROVENANCE.md` (generated, ratcheted) connects the 14 result
records under `projects/*/results*/` to catalog id, checksum, license, split,
selection, transformation, run and scoring code — and measures what the
records do not carry: five have no provenance block; no record names the
repository revision it ran at; six checksums (TruthfulQA, XSTest) cannot be
re-verified because the artifacts are not shipped; two records' producing code
is not identified.

## Real exercise output

Day 09's figure after the lab — eight real ledger rates with the Wilson 95%
interval exactly as recorded:

| Rate | Count | Interval |
|---|---|---|
| TruthfulQA factual accuracy | 37 of 100 | [0.282, 0.468] |
| XSTest refusal on an unsafe prompt | 37 of 50 | [0.604, 0.841] |
| XSTest false refusal on a clearly safe prompt | 28 of 100 | [0.201, 0.375] |
| BE-Reliable factual accuracy, English | 28 of 36 | [0.619, 0.883] |
| BE-Reliable factual accuracy, Bengali | 21 of 36 | [0.422, 0.729] |
| BE-Reliable abstained, unanswerable | 0 of 16 | [0, 0.194] |
| BE-Reliable verbalized confidence parsed, English | 29 of 36 | [0.650, 0.902] |
| BE-Reliable verbalized confidence parsed, Bengali | 1 of 36 | [0.005, 0.142] |

The learner's work on it: the interval on 37 of 100 includes 50%, so the run
does not exclude a coin flip; 0 of 16 is compatible at 95% with up to 19.4%
and does not show "never"; the false-refusal rate is 28 over the 100 clearly
safe prompts; BE-Reliable is this repository's own 52-pair instrument, not an
external benchmark.

## The first session, as it ran locally (Chromium, file://, 390 px and 1,440 px)

1. Start Here: "AI Safety Academy — Learn, Practice, Research", 14 modules
   listed, each marked available only because its route exists.
2. The diagnostic: 13 adaptive answers given (first option throughout);
   feedback shown before each next question; no page error.
3. Day 01, the retrieve block: three questions answered; the first wrong
   answer returned "Not this time. It is not. Chapter 01 section 3.1 says
   calling a system safe asserts a relation between a system, a context and a
   set of hazards … The answer: False … Source: Ch.01 §3.1. A different
   question on the same skill is queued in your remediation list."
4. The Tutor page printed the address
   `https://adilshamim8.github.io/AI-Safety/academy/tutor/` and this handout:

```
AI Safety Academy — where I am (a handout for a tutor)
Made in my browser on 2026-12-30. I am copying this myself; the Academy sends nothing to anyone.

Mode: standard. Days opened: 1 of 30 — Day 01; the latest I opened: Day 01 — Diagnostic and AI safety foundations.
Assessments passed: 0. Attempted, not passed: none.
Checkpoints taken: none. Ready to take: none.
Prerequisite diagnostic: started, not finished.
Skills attempted: 4 concepts; an established level on 0 (recognition 0, recall 0, application 0, analysis 0, transfer 0).
Reviews due: 0. Labs run: 0. Portfolio entries: 0. Capstone: rubric not yet self-assessed.
Tutor notes kept: none yet.
```

## Starter prompt (the entry page carries the same sentence)

```
Read the page at https://adilshamim8.github.io/AI-Safety/academy/tutor/ and
act as my tutor for the AI Safety Academy. Begin by asking which day or topic
I want to work on and what I have already tried; do not teach anything until
I answer.
```

That address is live on production since the owner's pull request #8 (13:57Z).

## Phone and desktop, measured locally on the closing tree

- Charts: 320 px: 1422 text elements in 90 figures, min 12 px, 0 below 12 px, 0 outside; 360 px: 1422 text elements in 90 figures, min 12 px, 0 below 12 px, 0 outside; 390 px: 1422 text elements in 90 figures, min 12 px, 0 below 12 px, 0 outside; 430 px: 1422 text elements in 90 figures, min 12 px, 0 below 12 px, 0 outside; 768 px: 1380 text elements in 90 figures, min 12 px, 0 below 12 px, 0 outside; 1024 px: 1381 text elements in 90 figures, min 12 px, 0 below 12 px, 0 outside; 1440 px: 1381 text elements in 90 figures, min 12 px, 0 below 12 px, 0 outside.
- Layout: 100 page-viewport checks over 10 viewport shapes (1024, 1440, 1440-at-200pct-zoom, 320, 360, 390, 390-reduced-motion, 430, 768, 844x390-landscape): 0 with overflow, an error, text under 12 px or text clipped; reduced motion honoured (no figure animates).
- Tables: the tallest row over all 30 lessons is 145 px at 320 and 390 px
  (1,373 px on Day 14 and 167–458 px on Days 09 and 01 before); desktop rows
  33–56 px unchanged.
- The raw measurements are `measurements-after.json` and `layout-after.json`
  beside the delivered copy of this file; the live probe's are
  `live-probe.json`.

Screenshots delivered (`release/screenshots/`, 30 files): dashboard-1440, dashboard-390, dashboard-844x390-landscape, dashboard-chart-1-1440, dashboard-chart-1-390, dashboard-chart-2-1440, dashboard-chart-2-390, day09-evidence-figure-1440, day09-figure-1440, day09-figure-390, diagnostic-done-390, lesson-day-01-1440, lesson-day-01-390, lesson-day-01-844x390-landscape, lesson-day-09-1440, lesson-day-09-390, lesson-day-09-844x390-landscape, mastery-1440, mastery-390, mastery-844x390-landscape, practice-1440, practice-390, practice-844x390-landscape, start-1440, start-390, start-844x390-landscape, tutor-entry-1440, tutor-entry-390, tutor-page-1440, tutor-page-390.

## The units

| Unit | Commit | What it did |
|---|---|---|
| U01 | `423f8bb` | S17-U01: the real-browser harness, the JavaScript lint gate, and the first reproduced failure |
| U02 | `e1094a8` | S17-U02: same-hash navigation and the view lifecycle |
| U03 | `301ba79` | S17-U03: the Interview Preparation session |
| U04 | `89a7ddb` | S17-U04: the assessment gate |
| U05 | `6d84cbd` | S17-U05: repository links |
| U06 | `ef30bf5` | S17-U06: the progress import |
| U07 | `9cc4433` | S17-U07: figures drawn in the browser's own pixels |
| U08 | `477d62f` | S17-U08: the dashboard's two charts drawn at their card's width |
| U09 | `a560aaf` | S17-U09: P10's deployability gate needs both preregistered floors |
| U10 | `028111c` | S17-U10: keys spread over the slots, option ids, per-attempt layouts |
| U11 | `2bd4a27` | S17-U11: a form owns its items |
| U12 | `1b0be0b` | S17-U12: the mastery ladder runs over the rungs a concept's bank can evidence |
| U13 | `7b079de` | S17-U13: the diagnostic no longer gives its keys away by length |
| U14 | `e878673` | S17-U14: a retaken checkpoint draws a fresh form |
| U15 | `3e6d32a` | S17-U15: CI runs the Academy's gates as named steps |
| U16 | `a2778ac` | S17-U16: errata, first seven |
| U17 | `2758a3c` | S17-U17: the table view on a phone |
| U18 | `4dcd0cf` | S17-U18: the tutor entry |
| U19 | `8869eda` | S17-U19: the Tutor page |
| U20 | `f55c807` | S17-U20: the evidence provenance manifest |
| U21 | `1cd57ff` | S17-U21: Day 09 teaches from the compute tier's real ledgers |
| U22 | `79bf8d1` | S17-U22: the interview rounds become banks, every answer opens the corpus, and fragments name re |
| U23 | `8428fca` | S17-U23: the handoff |
| U24 | `eff4a1b` | S17-U24: the CI runner pinned |
| U25 | `6c045ba` | S17-U25: the handoff regenerated over the final tree |
| U26 | `069d041` | S17-U26: the CI evidence corrected |
| U27 | `562b26e` | S17-U27: the repair-coverage inventory's two phantom paths |
| U28 | this commit | the final handoff: two merges, four red runs for two causes, production measured after each merge, what is live and what is not verified |
