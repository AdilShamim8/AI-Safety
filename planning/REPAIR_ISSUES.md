# Academy repair — issue register (session 17, 2026-12-30)

The repair contract of 2026-12-30 audits `main` at `ac4e42b` (the audit
reference). Every finding is treated as a claim to revalidate against HEAD
before anything is changed; each row records what was actually reproduced and
what holds the fix. Work is on the branch `academy-repair`; `main` is untouched
(until the owner merges). No accompanying ZIP or combined patch was present in
the workspace when the session began, so every fix is written from a failing
test.

**Dispositions:** `fixed` (regression test green on the branch) · `open`
(revalidated, not yet fixed) · `pending` (contract claim not yet revalidated) ·
`disproved` (does not reproduce on HEAD) · `unverified` (cannot be settled
here; what would settle it is stated).

Coverage is recorded in `planning/REPAIR_COVERAGE.md` (automated versus manual,
per path class, generated from `git ls-files`).

## §2 Learner flows

| ID | Finding | Path : line / symbol | Minimal reproduction (baseline) | Expected / actual | Impact | Regression test | Disposition | Evidence |
|---|---|---|---|---|---|---|---|---|
| R01 | Interview Start does nothing | `academy/js/views/interview.js:46` — `holder` referenced inside `picker()` | `#/interview` → pick a bank → Start: `ReferenceError: holder is not defined`, no session | A session opens / nothing happens, an uncaught exception | Interview Preparation unusable | `tests/browser/test_interview.py::test_start_opens_a_session_for_every_bank` (both mounts) | fixed | Browser run on baseline: 2 failed, "element(s) not found"; ESLint `no-undef` at 46:15; green after passing the container |
| R02 | Same-hash navigation does not render | `academy/js/core/router.js` — `R.go` only assigned `location.hash` | `#/interview`: Finish → "Back to the banks": picker never returns (both mounts); same for Start mode cards, lesson mode buttons, capstone mark/undo | The page re-renders / nothing happened | 15 browser tests red on the baseline | `tests/browser/test_router.py` (21 tests) | fixed (S17-U02) | `R.go(path, {focus})` renders explicitly when the hash is unchanged; a `data-rf` key names the control to focus |
| R03 | Assessment gate passes on a partial set | `academy/js/views/lesson.js` `runAssessment`, `academy/js/core/activity.js` `scoreSet`/`recordAssessment` | Day 04: one objective answer correct, then one free answer saved nine times | the gate waits for every required item and scores all objective items / `local.length >= items.length` passed 1 of 1 (both mounts, red before the fix) | a day could be "passed" with most objectives unanswered | `tests/browser/test_assessment.py::test_one_correct_answer_and_repeated_free_saves_do_not_pass`, `…needs_every_required_response_and_the_full_denominator`, `…incomplete_and_all_free_sets_do_not_pass` | fixed (S17-U04) | one result per item; `expected` ids validated unique; denominator = the objective items of the form; free text required, self-checked, never scored |
| R04 | Free-text saves repeat and are not kept | `academy/js/views/question.js` free widget, `ACT.answer` | click Save twice; reload | one record, text survives reload, export and import / `onAnswer` fired each click; text never stored | duplicate log entries; learner writing lost | `…::test_a_double_click_counts_once_and_the_response_is_stored`, `…::test_a_free_answer_survives_reload_a_second_session_export_and_import` | fixed (S17-U04) | the widget locks after one save; the text lives in `state.explanations[id]` (`ungraded: true`); the response is stored in the log entry before feedback |
| R05 | Library links drop the directory prefixes | `academy/js/views/library.js` `chapterDir`/`projectDir`; `templates/README.md` | `#/library`: chapter "read" → `../01-…/README.md` (HTTP 404 on the Pages path, no such file from disk) | `chapters/01-…`, a real templates list / the generated maps hold bare names; no templates index exists | the library unusable for chapters, projects and templates | `tests/browser/test_links.py::test_every_link_on_the_library_page_resolves` (both mounts) | fixed (S17-U05) | links go through `U.repoUrl('chapters/' + dir + …)`; the eight templates are listed by name |
| R06 | Repository URLs are hard-coded or raw | `academy/js/core/util.js` `U.repoUrl`; labs, research, capstone, interview, diagnostic views | `U.repoUrl('https://example.org/x')` | unchanged / `https://github.com/AdilShamim8/AI-Safety/blob/main/https://example.org/x` — an external address prefixed with one hard-wired fork | wrong on a fork; raw Markdown online; external links broken | `…::test_markdown_routes_to_the_rendered_file_and_local_files_resolve_offline`, `…::test_every_link_on_every_view_resolves` (15 routes × 2 mounts) | fixed (S17-U05) | the base is read from the Pages host (`<owner>.github.io/<repo>`), else `academy/js/config.js`; `.md` → the rendered file, other files → the site; offline → relative paths; `academy/` never doubled |
| R07 | Import merge loses newer state; no validation before mutation | `academy/js/core/store.js` — `importJSON`, `mergeInto` | Merge an export holding a newer, shorter artifact; import a malformed nested field | Newer record wins; nothing changes on a malformed file / the longer JSON won (a newer, shorter artifact lost); remediation and lab runs concatenated; a newer diagnostic ignored; a malformed nested field mutated the state first and threw after | Progress silently lost | `tests/browser/test_store.py` — 11 tests red on the baseline under both mounts (the twelfth, on local dates across time zones, holds there already and documents it) | fixed (S17-U06) | Baseline run: 22 failed of 24 — `'short but new' == 'x'`, a remediation list of 4 for 2 entries, `startedAt` 10 for 400, `KeyError: 'superseded'` (the older writing dropped). Each record now reconciles by its own timestamp, a tie keeping this browser's copy; days and sessions field by field; the learner's conflicting writing kept inside the standing copy; the file validated on a private copy before any mutation and refused as a whole when its version is newer (a gap the test caught in the rewrite); every applied import keeps a snapshot (`undoImport`); the import page describes a file before applying it |
| R08 | A failed retake keeps a misleading pass | `activity.js` `recordAssessment` | pass, complete the day, retake and fail | the latest result shows and completion is revoked / `completedAt` stayed set | Path said "complete" beside a failed assessment | `…::test_a_failed_retake_never_preserves_a_misleading_pass` | fixed (S17-U04) | the previous pass stays in `assessmentHistory`, dated; `completedRevokedAt` records the revocation |
| R09 | A persistent-write failure is silent | `academy/js/core/store.js` `save` | Make `setItem` throw after a good start, then save | A visible warning at once / only a flag changed | Learner believes work is saved | `test_router.py::test_quota_exhaustion_after_a_good_start_warns_immediately`; `…storage_unavailable_warns…` (held on the baseline) | fixed (S17-U02) | `onPersistence` hook; a sticky banner on every page with the export link (`app.js`); reproduced red on the baseline |
| R10 | Start mode cards, lesson mode switches, capstone mark/undo, back/forward, storage unavailable, quota, partial data loads | `views/start.js:111`, `views/lesson.js` mode buttons, `views/capstone.js:46`, `core/router.js` | click each control on its own page | re-render, state and button text follow / no change (red on the baseline) | stale pages | `test_router.py` — each flow; back/forward, refresh, deep links and the unavailable-storage warning held on the baseline; a failed data load is reported as "landing", no exception | fixed (S17-U02) | view registers a dispose hook; drafts and focus carried over the re-render |
| R11 | Interview session: sizes over capacity, empty/loading/error, premature reveal, duplicate submission, unanswered counted, skip/exit counts, requirements before submission, saved answers and rating, resume on reload, focus | `academy/js/views/interview.js` `session` | each behaviour in `tests/browser/test_interview.py` | see the test names / on the baseline: only 1 and 10 were offered regardless of size, an unanswered Finish counted as practised, a double save logged twice, nothing resumed after a reload, focus was lost at every step | a broken practice loop | `tests/browser/test_interview.py` (15 tests: sizes, error/loading/empty states, premature reveal, double save, skip/exit counts, reload, session position and focus) | fixed (S17-U03) | the session lives in the store (`state.interview`) and is resumed from it; nothing is graded (`ungraded: true`) |
| R12 | Lesson contents links left the lesson | `academy/js/views/lesson.js` contents list — `href: '#block-' + b.id` | click a "Blocks in this lesson" link | stay and scroll / the hash router shows "No page at /block-…" (both mounts) | every lesson's contents list | `test_router.py::test_lesson_contents_links_stay_on_the_lesson` | fixed (S17-U02) | links are buttons that scroll within the page and move focus to the block |
| R13 | Elapsed time duplicated and attributed to the newest mode | `views/lesson.js` `leaveOnce` listener | open a day, switch mode, leave | minutes recorded once per interval, under the mode spent in / listener registered per rebuild; the mode already switched gets all the time | pacing hints and the status panel lie | `test_router.py::test_elapsed_time_is_recorded_once_under_the_mode_it_was_spent_in` (120× clock) | fixed (S17-U02) | the router disposes the view; the recorder keeps the mode at mount |
| R14 | Unsaved text lost on a mode switch | `core/router.js` (none) | type in a free answer, switch mode and back | the draft is still there / empty | learner writing lost | `test_router.py::test_lesson_keeps_unsaved_text_across_a_mode_switch` | fixed (S17-U02; in memory for the page session) | `R.drafts` keyed by field id; restored after the lesson's late build |
| N01 | Suite-size counters blind to nested test files | `tests/test_count_drift.py`, `tests/test_projects_layer.py` | add `tests/browser/` | README pins and the dashboard agree / off by the nested suite (four count tests red, two gate runs) | CI red on the first browser suite | the count tests themselves | fixed (S17-U01) | both count a test file at any depth under `tests/` |
| R15 | Incomplete numeric expressions were graded | `academy/js/core/grading.js` `parseNumeric`, `isAnswered` | answer "1/2" to an item keyed 0.5 | not an answer / "1/2" became 12, "3 + 9" became 39 | wrong grades and fake attempts | `…::test_numeric_input_rejects_incomplete_expressions` | fixed (S17-U04) | one number, optional percent, optional unit after a space; decimals and exponents accepted |
| R16 | The assessment intro promised a different set on retake | `views/lesson.js` `runAssessment` intro | read the line | truthful / "You can retake with a different set of questions" while the retake redrew the same `b.items` | a false promise | pending (the fresh-form retake is A04) | open — the sentence now says what happens (A04 will change what happens) | — |
| I02 | Interview answers showed raw Markdown link syntax (a bracketed label, then the address in parentheses) and their parsed links lost fragments | `scripts/build_academy_data.py` `build_interviews`; `U.inline` escaped links | open an answer | a rendered link / literal Markdown syntax; `href.split("#")[0]` | unreadable answers, jumps lost | `…::test_interview_answers_render_links_that_resolve`, `…::test_the_data_build_rebases_answer_links_and_keeps_fragments` | fixed (S17-U05) | answer links are re-based to the repository root with fragments kept; a broken link stops the build; `U.inline` renders safe Markdown links |
| L01 | `var` redeclared | `academy/js/core/grading.js:54` (`ok`) | ESLint `no-redeclare` | — | readability; a lint gate cannot pass | `tests/test_js_lint.py` | fixed | renamed `within` |
| L02 | `var` redeclared | `academy/js/views/lesson.js:344` (`host`) | ESLint `no-redeclare` | — | as above | `tests/test_js_lint.py` | fixed | renamed `vizHost` |

## Phone and desktop release requirements

| ID | Finding | Path : line / symbol | Minimal reproduction | Expected / actual | Impact | Regression test | Disposition | Evidence |
|---|---|---|---|---|---|---|---|---|
| V01 | Day 09 chart labels 4.6 px at 390; 15 text nodes outside the SVG | `academy/js/viz/charts.js` (fixed 640-unit viewBox) | pending measurement | ≥ 12 px effective, inside the SVG / scaled text | unreadable on phones | pending | pending | contract claim; FIX-09 recorded the limit (about 6 px at 390) |
| V02 | P01 confusion matrix labels 6.3 px at 390, one clipped at 1440 | `academy/js/labs/evaluation-harness.js` | pending measurement | — | unreadable / clipped | pending | pending | contract claim |
| V03 | Table by default up to 640 px; keyboard-accessible scrolling panels; redraw on resize/orientation/zoom; retain explicit choice | `viz/charts.js`, `academy/academy.css` | pending | — | — | pending | pending | contract requirement |
| V04 | Widths 320–1440, landscape, 200 % zoom, reduced motion, devices | harness `tests/browser/conftest.py` | pending | — | — | pending | pending | contract requirement; physical devices are not available here (to be recorded as such) |

## §3 Assessment validity (pending revalidation)

| ID | Finding | Disposition |
|---|---|---|
| A01 | 728 of 1,104 MC/code keys first; all A in the diagnostic and Days 07, 15, 30 | pending — `scripts/audit_items.py` to be written |
| A02 | Key strictly longest in 978 of 1,104 (20/20 on Days 24 and 30) | pending |
| A03 | Stable choice IDs, reproducible per-attempt permutations, grade by ID | pending |
| A04 | Same item IDs in practice and assessment (Days 01, 05, 08, 12, 21); retake reuses `b.items`; unseen checkpoints reachable from Practice/Review | pending |
| A05 | Mastery ladder reachability (70/150 concepts without an objective recognition item; 100/150 without transfer; 27 with all five rungs) | pending |
| A06 | Diagnostic advances in 900 ms; no feedback-duration control | pending |

## §4 Evidence (pending)

| ID | Finding | Disposition |
|---|---|---|
| E01 | No provenance manifest connecting catalog ID, revision/checksum, license, split, selection, transformation, run, scoring code | pending |
| E02 | First exercise on `cases-ml/truthfulqa-cases-v1.yaml` + `results-ml/truthfulqa-ledger.json` (37/100, Wilson ≈ [0.282, 0.468]) | pending |
| E03 | XSTest refusal / false-refusal denominators; BE-Reliable as an authored 52-pair instrument | pending |

## §5 Dashboard, project and research accuracy (pending)

| ID | Finding | Disposition |
|---|---|---|
| D01 | `scripts/build_dashboard.py` ≈ line 94; `dashboard_template.html` ≈ 910, 1036, 1192: status contradictions, duplicate §06, provenance overstated | pending |
| D02 | P10 `dossier.py` and the lab label deployability from benign completion alone | pending |
| D03 | Open errata, `planning/STATUS.md` 1809–1832 | pending |

## §6 Tutor (pending)

| ID | Finding | Disposition |
|---|---|---|
| T01 | No tutor entry, guide, resource manifest, or learner-mode AGENTS.md entry; no resume record | pending |

## §7 Interview content (pending)

| ID | Finding | Disposition |
|---|---|---|
| I01 | 30 parsed questions in three separate rounds; seven answers without parsed links; fragment identifiers in `build_academy_data.py` | pending |
