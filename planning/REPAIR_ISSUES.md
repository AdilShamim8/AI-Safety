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
| R02 | Same-hash navigation does not render | `academy/js/core/router.js` — `R.go` only assigns `location.hash` | Finish an interview session → "Back to the banks" on `#/interview` → no `hashchange`, card stays | Picker shown / stuck on "Practice finished" | Every "return to this page" control; Start mode cards, lesson mode switch, capstone undo | pending browser test | open (code read) | `R.go = function (path) { global.location.hash = '#' + path; }` |
| R03 | Assessment gate passes on a partial set | `academy/js/views/lesson.js` `runAssessment`, `academy/js/core/activity.js` `scoreSet`/`recordAssessment` | Day 04 assessment: answer one objective item correctly, save one free answer repeatedly | Pass needs every required response and the full objective denominator / `local.length >= items.length` counts self-assessed saves | A day can be "passed" with most objectives unanswered | pending | open (code read) | `onAnswer: function (r) { local.push(r); check(); }`; `objective` = responses, not items |
| R04 | Free-text saves repeat and are not kept | `academy/js/views/question.js` free widget, `ACT.answer` | Click "Save my explanation" twice; reload | One record, text survives reload/export/import / `onAnswer` fires each click; the text is never stored | Duplicate log entries; learner writing lost | pending | open | `btnFree` never disabled; `entry` has no response field |
| R05 | Library links drop the directory prefixes | `academy/js/views/library.js` `chapterDir`/`projectDir`; `templates/README.md` | `#/library`: chapter "read" → `../01-…/README.md` | `../chapters/01-…/README.md`, and a real templates index / 404 under both mounts | Library unusable for chapters, projects, templates | pending | open | `chapters.js` maps hold bare names; no `templates/README.md` exists (eight templates do) |
| R06 | Repository URLs are hard-coded or raw | `academy/js/core/util.js` `U.repoUrl`; `labs.js:86`, `interview.js:50`, `research.js:62` | Open a reading link online | A rendered file on the deploying fork / `…/AdilShamim8/AI-Safety/blob/main/…` hard-coded; other views link raw `.md` | Wrong on a fork; raw Markdown online | pending | open | `var base = … || 'https://github.com/AdilShamim8/AI-Safety/blob/main/'` |
| R07 | Import merge loses newer state; no validation before mutation | `academy/js/core/store.js` `importJSON` | Merge an export with a newer, shorter checkpoint record | Newer record wins / longer JSON wins; remediation is concatenated; a newer diagnostic is ignored; a malformed nested field throws after partial mutation | Progress silently lost | pending | open (code read) | `JSON.stringify(incoming[k][id]).length > …` |
| R08 | A failed retake keeps a misleading pass | `activity.js` `recordAssessment`, `lesson.js` status panel | Pass, complete the day, retake and fail | The latest result shows / `completedAt` stays set | Path says "complete" beside a failed assessment | pending | open (code read) | `d.assessment = record` never revisits `d.completedAt` |
| R09 | A persistent-write failure is silent | `store.js` `save` | Fill the quota, answer an item | An immediate visible warning / `persistent = false` only | Learner believes work is saved | pending | open (code read) | `catch (e) { persistent = false; }` |
| R10 | Start mode cards, lesson mode switches, capstone mark/undo, back/forward, storage unavailable, quota, partial data loads | `views/start.js`, `views/lesson.js`, `views/capstone.js`, `core/router.js` | — | — | — | pending | pending | — |
| R11 | Interview session: sizes over capacity, empty/loading/error, premature reveal, duplicate submission, skip/exit counts, requirements before submit, focus on reload | `views/interview.js` `session` | — | — | — | pending | pending | — |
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
