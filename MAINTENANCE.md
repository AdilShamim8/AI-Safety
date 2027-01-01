# MAINTENANCE — keeping the course true

The operating manual for the repository's living parts: what to
regenerate when something changes, which checks must stay green, and
how to add information without breaking the verification chain. If you
are a first-time contributor, read this top to bottom once; every
command is one line and every check is fast.

## The five commands that matter

```bash
uv sync                                          # 1. install (pytest + PyYAML + dev pins)
uv run pytest                                    # 2. the full deterministic suite must pass
uv run python scripts/validate_repo.py           # 3. yaml schemas, local links, file sizes
uv run python scripts/audit_missing.py           # 4. the missing-values audit (0 hard findings)
uv run python scripts/build_dashboard.py         # 5. regenerate index.html after any data change
```

All five run in CI on every push. A commit whose fifth command was not
run is a commit whose dashboard lies — the page is generated, never
hand-maintained.

Two development-only prerequisites (session 17): the Academy's real-browser
tests need Chromium once per machine (`uv run playwright install chromium`)
and its JavaScript lint gate needs the pinned tools (`npm ci`). Without them
those suites fail with instructions rather than skip — a skipped suite is an
unverified one.

## What to do when you change X

| You changed | You must also |
|---|---|
| `research/source-register.yaml` | run the audit (4) and regenerate (5); the dashboard's evidence ladder counts update |
| `research/claims-register.yaml` | same — and every claim you cite in prose must keep its CLM-id |
| `datasets/catalog.yaml` or a card | the audit checks card/license/verification statements; regenerate (5) |
| `planning/content-matrix.yaml` (a unit's status) | regenerate (5) — the chapter map and project cards read from it |
| `chapters/`, `projects/`, `roadmaps/` prose | the validator (3) catches broken local links; new SRC-*/CLM-* mentions are audit-checked for existence |
| `tests/` or `src/` | `uv run ruff check . && uv run black .` then the suite (2) — the same quality gate every commit here passed |
| a dataset, a lab, a result record, a case set or a run artifact | classify it in `planning/data_kinds.yaml` (one of the five kinds, with the words in the file that justify it), then `uv run python scripts/build_data_kinds.py --write`; a new Academy lab also needs its `lab:` entry before `build_academy_data.py` will build it |
| anything the dashboard shows | **regenerate (5) and commit the updated `index.html` in the same commit** |

## Data kinds — what every number is made of (session 18, 2026-12-31)

Every dataset, lab, case set, result record and open protocol is one of five
kinds, declared once in `planning/data_kinds.yaml` and rendered into
`planning/DATA_PROVENANCE.md` by `scripts/build_data_kinds.py`:

1. real benchmark or real-world data (the 47 external catalog entries);
2. authentic model-generated results (the compute tier's ledgers, arms and case
   sets with the model's scores — executed 2026-12-29 on local open-weight
   models, no paid API);
3. reproducibly derived from authentic data (a stated selection of a benchmark,
   or statistics computed from kind-2 records);
4. synthetic or scripted teaching data (all twelve Academy labs, the authored
   case sets, BE-Reliable and the sycophancy probes — course-authored);
5. an unexecuted protocol (the dashboard's own `NOT_EXECUTED` list).

The rule the brief states: **a lab does not use real data because the
repository lists a real benchmark elsewhere.** Every Academy lab is kind 4, and
the learner sees it: the Labs list and every lesson's lab block state each
lab's kind from the manifest (`data/manifest.js` → `labMeta`, read from the
lab's data file by the build), and every lab page carries the line
"Data in this lab: synthetic teaching data" with its note and a link to the
matrix. The dashboard's §05 links the matrix too.

Three instruments hold it:

- `uv run python scripts/build_data_kinds.py --check` (a CI step) fails when the
  matrix is stale, when a declared path is gone, when a file no longer carries
  its `basis` words, or when a tracked file under `projects/*/results*/`,
  `cases*/` or `runs/` has no entry — a new record nobody classified is a
  failure, not a blank row;
- `scripts/validate_academy.py` fails when a lab's data file disagrees with the
  declaration (rebuild with `build_academy_data.py`);
- `tests/test_data_kinds.py` and `tests/browser/test_labs.py` pin the rule, the
  five labels, the twelve labs' kind and the learner-visible lines.

When a result record lands, classify it in the same unit that commits it; the
eight links behind each record (catalog id, revision, license, split, selection,
transformation, run, scoring code) are the provenance manifest's business
(`scripts/provenance_manifest.py --check`), and the two instruments are run
side by side in CI.

## How to add a source (the honest way)

1. **Fetch it yourself.** Actually open the arXiv abstract page / the
   canonical repo / the license file. Do not register from memory or
   from someone else's citation.
2. **Decide the access level**: full-text-read, abstract-read,
   page-inspected, metadata-only, or unavailable (a failed fetch is a
   registrable fact — record it).
3. **Append to `research/source-register.yaml`** with all fourteen
   fields: id, title, authors_or_organization, url, source_type,
   publication_date (verified or null — never inferred from a URL),
   version, accessed_on (today), access_level, evidence_class,
   peer_review_status, supports, limitations, license. Copy an entry
   near yours for the house style.
4. **Register the claim, not the vibe**: if prose will cite a number
   from it, add the claim to `research/claims-register.yaml` with the
   five parts (statement with date and n, source id, evidence
   strength, assumptions, counterevidence).
5. Run the audit (4). It will catch a missing field, a bad access
   level, or a claim pointing at a nonexistent source before CI does.

The learner-facing version of this discipline — with worked examples
and the five-minute drill — is
[prerequisites/verifying-sources.md](prerequisites/verifying-sources.md).

## How to add an incident review

Follow `templates/incident-review.md` strictly: production incident /
controlled demonstration / tabletop / hypothetical, stated up front;
observable facts first; established conclusions attributed; unknowns
kept unknown; the "what this does NOT demonstrate" section is
mandatory. Register the sources first (fetch the tribunal ruling, the
first-party postmortem, or the best press you can actually reach — and
say which it is). Add the row to
`research/notes/incidents/README.md` — the dashboard's incident cards
parse that table. See the existing notes under `research/notes/incidents/` for the house style.

## The registers' invariants (what the audit enforces)

- **Every source has all fourteen fields** and an access level from
  the five-value vocabulary.
- **Every claim references an existing source** and carries its own
  counterevidence field (even if "none observed this session").
- **Every content-matrix unit** that is complete has a verification
  date, and its path exists on disk.
- **Every dataset card** states a license (as observed, with where)
  and a verification date.
- **Every SRC-*/CLM-* id mentioned in any prose file exists in the
  registers** — across all 134+ markdown files, machine-checked.

## The dashboard's data contract

`scripts/build_dashboard.py` reads: the two registers, the dataset
catalog, the content matrix, the incident index table, the
from-scratch track directory, the note files, the test count (via
`pytest --collect-only`), and the commit count (shallow-clone aware —
CI checkouts have no history and the generator says so honestly). If
you add a widget's data, extend `build_data()`; if you change the
page, edit `scripts/dashboard_template.html` — `index.html` itself is
generated output, committed so the page is always browsable at the
repo root and on GitHub Pages without a build step.

### Re-check rotation 5 (2026-11-03) — the DataCamp companion opening

The fifth course's two register URLs were verified before linking:
SRC-CURR-014 (public catalog page) resolved LIVE with the title
corroborating the register entry; SRC-CURR-015 (the course URL)
resolved as the expected sign-in redirect (302) — recorded in the
entry's limitations as the account-wall, not as a failure. The
catalog-page fetch carried the chapter and lesson structure that
CLM-0207..0212 pin — those ids were renumbered to CLM-0224..0229 in S13-P07 after a collision audit found the course block duplicated paper claims; the record stands, the ids moved.

The dashboard's own floors (session 18): no text under 12 px and no link under
24 px — `tests/test_dashboard.py` reads the generated page's CSS and
`tests/browser/test_dashboard_text.py` measures it at 320, 390 and 1280 px under
both mounts. `code, .mono` are `max(.92em, 12px)`: a bare `.84em` made 10.08 px
text out of a 12 px parent. A count is never typed into the template: the
compute-tier counter is filled at build time (`__COMPUTE_TIER__`), the prose
numbers too (`__N_EXECUTED__`, `__N_REQUIRED__`), and an unfilled placeholder
fails the build.

`scripts/live_flows.py` (session 18): the published site, exercised. A passing local
suite does not prove the published site is healthy, so after any deploy run
`uv run python scripts/live_flows.py --out /tmp/live.json` (production) or with
`--local` against the working tree. It drives every interview bank from Start to a
restarted session, the Day 04 assessment (repeated free saves do not pass; the keyed
objective answers do; the free answer survives a reload and an export-import) and the
Tutor entry, and fails on any console error, failed request or foreign origin. Its
first run on production (2026-12-31) found the assessment gate silent after a reload
— fixed in S18-U31, live only once merged.

## CI

`.github/workflows/` runs the quality gates on every push to `main`,
pinned to verified action SHAs (ADR-0002 discipline). A red check is
a finding, never an inconvenience: recent example — the dashboard
commit-count test failed on CI because GitHub's shallow clone has no
history; the fix made the generator honest about shallow clones
instead of making the test weaker. Keep that order of operations.

## Session-2 standing instruments (2026-10-25)

- **Coverage widget**: `build_dashboard.py::_note_coverage` renders
  notes-per-chapter as bars; a zero bar is a regression. It caught
  the nine-chapter silent-skip bug in production — keep it.
- **Incidents timeline**: era-grouped from the incidents README
  table; a new incident needs its era row (the builder assigns by
  incident number — update `_incidents` when the eras grow).
- **Progress trackers**: `roadmaps/progress/*.md` are hand-written;
  the dashboard's counts parse checkbox density per milestone. A
  tracker edit does not need a dashboard change unless milestones
  are added or renamed.
- **Register growth**: every note/incident/dataset addition moves
  the counts the freshness test pins — run the full gate, not just
  the file you touched (the session's own lesson, twice).
- **Count-drift instrument**: `tests/test_count_drift.py` recomputes
  the corpus counts (registers, notebook directories, catalog,
  glossary table, test suite) and requires every count-bearing prose
  surface to carry them — README's structure table, FAQ's source
  count, START_HERE's build state, CITATION.cff's abstract, both
  notes front doors, AWESOME. When the corpus grows, this test
  fails on purpose until the prose catches up: update the surfaces
  in the same commit as the growth, and write counts in digits (a
  number spelled out in words evades the check). Dated records
  (STATUS, CHANGELOG, the judge audit) are deliberately exempt.
  On first run it caught the drift this whole sweep exists for: the
  suite grew with its own eight tests and README still said 594.
- **Register re-check rotations**: URL liveness is sampled, not
  continuous. Two rotations run so far (26 URLs total): rotation 1
  sampled the early session-2 entries, rotation 2 the late ones
  (accountability-era reports and the highest-numbered papers) and
  caught one genuinely dead URL (the ACLU analysis behind incident
  14 had moved sections — corrected in the register with the move
  recorded in its limitations). The discipline for each rotation:
  fetch server-side; a 403/401 from a known bot wall (EEOC,
  Reuters) is alive-but-blocked — confirm via search-result text
  before recording; a 404 is dead until a live replacement is
  located, confirmed, and the register entry corrected in the same
  commit. Next rotation: sample the middle register band
  (SRC-PAPER-100..140, the notes 51-66 spine) plus any entry whose
  limitations mention an unreachable page — re-attempt those first
  (G7's rule: a soft-null stays null only if still unreachable).
- **Rotation 3 (2026-10-25, the link layer)**: redirected from the
  planned middle-band sample by the owner's directive — every URL
  cited in AWESOME.md was fetched and identity-checked before the
  file's entries became clickable links. Scope: all 91 distinct IDs
  cited on that page, through the new standing instrument
  `scripts/verify_links.py` with three priced channels — the arXiv
  spine (51 IDs) title-matched against the arXiv API, the course
  video via YouTube's oEmbed endpoint, and the rest (39) via direct
  server-side GET with title/og:title extraction and a token-overlap
  identity check. Result: 91/91 live, zero dead, zero wrong pages.
  78 title-verified LIVE; 9 YouTube channel/playlist pages alive but
  JS-shelled to this client (identity anchored by the register's
  same-day page inspection and exact handle URLs); 4 bot-blocked
  (OWASP's LLM Top 10, the American Bar Association, ACM's CACM,
  openai.com — all real pages the register corroborates). Honest
  drifts recorded: 80000hours.org/ai now serves "mitigate" where the
  register's fetch read "reduce"; matsprogram.org's page title is
  "MATS Research"; the EU AI Act timeline page leads with
  "Implementation Timeline". The rotation also caught two mis-cited
  governance IDs in AWESOME.md — the RSP and OpenAI Preparedness
  lines pointed at the MCP-spec and Invariant-Labs register entries
  (SRC-REPORT-005/006) instead of SRC-REPORT-008/009 — corrected
  before linking; SRC-REPORT-009's canonical 404 (register-recorded)
  returned 403 to this client and stays deliberately unlinked; its
  url field was cleaned of an inline annotation (the 404 record
  lives in its limitations). Going forward every new link passes
  `verify_links.py --ids <ID>` before landing (AWESOME.md's
  how-to-extend rule 5), pinned by tests/test_awesome_links.py.
  Next rotation: the planned middle register band
  (SRC-PAPER-100..140) plus the full-register sweep --all as the
  link layer's first annual re-check.

### Re-check rotation 4 (2026-10-27) — the lecture-library opening

Ten new sources entered the register with the lecture library:
SRC-VIDEO-011..018 (the four course playlists and their channels)
and SRC-CURR-012..013 (the Harvard course pages, full-text-read;
the CAIS textbook site). All ten were run through
`verify_links.py --ids` before any AWESOME.md link landed: the
YouTube playlist and channel URLs returned live with no
title-extractable page (JS-rendered; the register's limitations
fields carry the API corroboration), the Harvard course page
returned LIVE with a domain match, and the CAIS textbook site
returned live. 10/10 live; zero dead; zero wrong pages. The
AWESOME.md intro's verified-count claim is recomputed from the
file's own ID set by the same sync that regenerated the dashboard.

### Re-check rotation 5 (2026-10-27) — the session-closing sweep

The closing rotation re-verified every URL cited on AWESOME.md
through the same priced channels (arXiv API title-match, YouTube
oEmbed/playlist, server-side GET). The count of unique register IDs
cited on the page is recomputed by the count-sync instrument from the
file itself; the intro's claim carries it. The full-register sweep
(`--all`) ran the same day — see rotation 5b's record if present;
any drift found is recorded here, not silently fixed.

**Rotation 5 run record (2026-10-27):** `exit 0`. Tail of the instrument's report:

```
97/97 live; 0 hard failures
```

### Re-check rotation 5b (2026-10-27) — the full-register sweep

`verify_links.py --all` over every register entry (261 sources at
run time — a dated snapshot: the register has since grown to 264 with
the DataCamp and CampusX courses; the figure records what the sweep
covered that day, not the current total). The arXiv spine title-matched
through the API; YouTube
entries through oEmbed; the rest through server-side GET with title
checks. Bot-blocked hosts (the standing three plus any new) are
reported live-not-dead with register corroboration; the one
expected-dead URL (OpenAI Preparedness canonical 404) passes on its
recorded death. Results recorded below at run time.

**Run record:** exit 0; report tail: `261/261 live; 0 hard failures`.

### Re-check rotation 6 (2026-10-27) — the final double-check sweep

The user's closing request ("double-check everything") earned a sixth
full-register pass after the beginner-organization fixes landed:
`verify_links.py --all` over all 261 sources (that day's snapshot — see rotation 5b's note), exit 0. The YouTube
channel pages (SRC-VIDEO-013..018) report LIVE-NO-TITLE as in every
rotation — JS-rendered pages the register corroborates at page level;
the standing bot-blocked hosts behave identically to rotation 5b; the
one expected-dead URL passes on its recorded death. No register URL
changed state between the session-closing sweep and this one.

**Run record:** exit 0; report tail: `261/261 live; 0 hard failures`.

### The responsive duty (2026-10-28)

The dashboard's phone and desktop behavior is now instrumented twice.
The machine contract is tests/test_responsive.py — it runs in CI with
the suite and pins the viewport meta, both breakpoints, the chip
break-spaces, the reduced-motion gate, focus visibility, the named
table scrollers, the coarse-pointer block, and the two controls
against the template, which remains the only hand-edited surface.
The human instrument is scripts/visual_audit.py — playwright-based,
optional-dependency, run on demand before and after any template
change: it loads the generated page at 360/390/1440/1920 and fails
on horizontal overflow, naming the widest unclipped element. The
standing rule is unchanged in spirit: a template change regenerates
index.html in the same commit (the freshness test enforces it), and
now also answers the audit before it lands.

### The worked-example layer (2026-11-03)

The 44 worked examples were applied note by note through the idempotent applier; their content lives in three modules beside the generator, so the layer regenerates deterministically. No external URL was added by the extension; the register basis is unchanged from rotation 5.

### Re-check rotation 6 (2026-11-03) — the CampusX opening

SRC-CURR-016's URL was verified before linking: the course page
resolved LIVE to the platform's rendered page (title corroborating
the register entry), and the preview URL resolved LIVE to the same
outline in a second session. The curriculum data supplied the 14
lessons with durations that CLM-0213..0218 pin (renumbered CLM-0230..0235 in S13-P07, same collision fix); the platform's own
TENTATIVE marking on the outline is carried in the register entry's
limitations.

### The CampusX worked-example layer (2026-11-03)

The 14 practitioner walk-throughs were applied note by note through the idempotent applier (scripts/apply_campusx_example.py); their content lives in three modules beside the generator, so the layer regenerates deterministically. No external URL was added; the register basis is unchanged from rotation 6.

### The build-block layer (2026-11-03)

The fourteen chapter build blocks and the two project blocks were written directly into the chapter and project READMEs (the watching-companions rows carry the pairings; the build blocks carry the relationship in prose). No generated artifact is involved; the register basis is unchanged.

### Session 13 (2026-11-04) — the bug-hunt session: 32 units, commits 851 through 877

The user's final-check report ("still bugs you did not fix") was taken
as a re-diagnosis mandate, not a defense. Full re-audit across CI, the
five local gates, the live page (console, interactions, anchors, dead
links), and an axe pass found: the live page's two real defects were
color-contrast (ink-3 at 2.8-3.3:1, 15 nodes) and heading-order (three
h2→h4 skips because the group level was a styled div). Both fixed in
P01; axe now reports zero violations.

The deeper findings were data errors no prior session had a test for:
ch05's false-rejection mass stated 10.45% (true 10.44); twelve course
claims issued duplicate ids (CLM-0207..0218, colliding with paper
claims) renumbered to CLM-0224..0235; chapter 02's exercises numbered
in chapter 01's namespace; four dataset cards missing the honest-
boundary section; SRC-PAPER-034's access_level field contradicting its
own prose; SYLLABUS's projects column three cells stale; ROADMAP's
route diagram missing P02; comparison-01's header still saying "1 of
5 planned" with twelve on disk; and five stale count surfaces (FS
track 174→176, p02 157→150, p03 98→87, p01 quickstart 78→876+, the
content-matrix's 20/20-era notes section).

Thirty units landed: P01 a11y, P02-P03 the solutions-math layers (74
parametrized recomputations), P04 doc-count resync, P05 syllabus,
P06 the glossary-ref grammar, P07 register-id uniqueness, P08 register
supports-closure, P09 exercise alignment, P10 dataset cards, P11
notes-closure, P12 the courses layer, P13 roadmaps arithmetic, P14
the FS track, P15 the project-count surfaces, P16 built-page a11y
structure, P17 planning matrix, P18 the chapter sweep, P19 AWESOME,
P20 roadmap diagram, P21 z-convention agreement, P22 meta closures,
P23 incidents, P24 comparisons, P25 ledger, P26 catalog, P27 the glossary columns pin, P28 FAQ, P29 course claims, P30 banner. Suite 832 to 922; every
P30 banner. Suite 832→922; every
count surface now recomputed from disk/collection on each CI run.

P31 addressed the CI root cause: CI had been red since P17 — the planning-
layer test verifies STATUS rows against git objects, but the workflow
cloned shallow (fetch-depth 1), so every pre-P17 sha failed cat-file
on the runner while passing locally on full history. The checkout now
fetches depth 0; the STATUS rows for all 31 units were appended in the
same commit, and this record's own numbers were corrected (it first
shipped saying 903→925 from a build line never re-checked).

P32 closed the session: P31's workflow edit shipped unparsable YAML —
the checkout step's rationale carried ': ' inside a two-line name, so
the run failed with zero jobs and no logs to debug. The fix moved the
rationale to a comment and the file now round-trips a YAML parser
locally before every push. With CI green on both workflows, the
session's STATUS rows are pinned to real shas for all thirty-two
units — every row verified by the planning test, no placeholder left
in the table.
### Session 14 (2026-11-06) — the interview-preparation and selection layers: 48 units including this correction, commits 879 through 926
Opened on the user's finding: the corpus had no interview-preparation
layer and no curated security/safety selections. This session adds an
interviews/ layer grounded only in registered, real-world data (WEF,
ISC2, BLS, Stack Overflow, levels.fyi, OWASP, NIST, EU AI Act, lab
safety frameworks), a selections/ layer, a beginner-first README, and
keeps every surface recomputed from disk. STATUS rows now land one
commit after their unit with the real sha — no placeholder, ever.
Closed with the user's final-verification pass. Delivered: the interviews
layer complete (market, roles, question banks, take-homes — 24 content
pages + 5 indexes, every figure from registered real-world sources with
access levels stated), the selections layer complete (security, safety,
interview, beginner + index), sources 264->275 and claims 218->238
(CLM-0236..0255) with README/CITATION/FAQ surfaces synced and index.html
rebuilt in the same commit as every register change.

The check failures the user flagged were root-caused, not papered over:
the cancelled pages deploy was a push race (a newer push landing mid-
deploy), fixed by making the unit driver wait after every push until
that commit's own CI and pages checks complete green; the final pass
then caught the same hole in the driver's retry path (a superseded
pages failure on eec1a04 slipped through) and closed it — a retry now
waits like the normal path. The live site was verified to serve the
current build (claims 238). One cut background run (P44/P45) was
recovered through the driver's retry path with the recovery recorded
in the commit message.

Honest remaining map (future sessions, not gaps in what shipped):
dashboard rendering for the two new layers, integrity tests for them,
the beginner README rewrite, and selections cross-links from
START_HERE. Recorded in download/session-14-delivery-record.md with
entry points; nothing was padded to reach a number.

## The Academy's browser suite and JavaScript lint (session 17, the repair)

- `tests/browser/` — Playwright (pinned in the `dev` group) drives the real
  files in Chromium, served the way GitHub Pages serves them, under the
  project subpath `/AI-Safety/` (`conftest.py` starts the local server), and
  also opened from `file://`; most tests run under both mounts. Each test
  gets a fresh browser profile; `page.errors` collects every application
  exception and console error, and tests assert it is empty. Run:
  `uv run pytest tests/browser`. Write the failing browser test before the
  fix and record the failure in the issue register
  (`planning/REPAIR_ISSUES.md`).
- `tests/test_js_lint.py` — the lint gate: ESLint, exact pins in
  `package.json` (lockfile committed; `npm ci`), config `eslint.config.mjs`.
  The app ships as classic scripts with no build step, so `no-undef` is the
  rule that matters: on the baseline it found interview.js:46, where Start
  did nothing. A missing install fails the gate with instructions.
- Neither is part of the shipped app: `node_modules/` is ignored, and the
  Academy loads no third-party code (THIRD_PARTY_NOTICES.md).
- Repository links: one helper, `U.repoUrl(path)` in `academy/js/core/util.js`,
  takes a repository-relative path. Online, Markdown opens the rendered file on
  the deploying fork (read from the Pages host `<owner>.github.io/<repo>`),
  other files open as the site serves them; offline they are relative paths.
  A fork with its own domain edits `academy/js/config.js` once. Never write a
  raw `../chapters/…` href in a view; `tests/browser/test_links.py` walks every
  anchor on the main routes under both mounts and resolves it.
- The dashboard's two §05 figures (`scripts/dashboard_template.html`, the
  script under "§05 experiment charts") are drawn at the card's width in CSS
  px with `viewBox`, `width` and `height` set at draw time, text 12 px, and
  redrawn on `resize`; measure a rotated label's scale along its own axis
  (`Math.hypot(ctm.a, ctm.b)` — a −90° label has `ctm.a` = 0). The
  compute-tier counter on the page is read from `planning/STATUS.md` by the
  generator (`_compute_tier`) and filled from the page data by the script:
  never type a count into the template or the generator — a typed "0 of 3"
  stayed there for a whole session. `tests/test_dashboard.py` pins the
  counter, the navigation's numbering and an idempotent second generation.
- Progress import (`academy/js/core/store.js`): a merge reconciles each
  record by its own timestamp, never by the length of its JSON; days and
  sessions reconcile field by field; conflicting learner writing is kept in
  the standing copy's `superseded`. A file is validated on a private copy
  before any mutation; a newer file version is refused. Every applied import
  keeps the prior state as a snapshot (`undoImport`, one level, until the
  next import) and the import page previews a file before applying it. When
  you add a state field with its own timestamp, give it a rule in `stampOf`
  (or a field reconciler) and a case in `tests/browser/test_store.py`.
- Pools and forms (`academy/js/core/activity.js` `heldOut` /
  `assessmentSeen`, `select.js` `freshForm`): a form owns its items — a
  day's assessment items until that assessment is passed, a checkpoint's and
  the diagnostic's always (494 items on a fresh profile). The practice queue,
  the family sets, the cumulative draw and remediation take `heldOut()` as
  their exclude; a new draw over the banks must too (`tests/browser/
  test_pools.py` and `academy/tests/pools.test.mjs` check every one). No
  lesson block may list an item of any assessment, checkpoint or the
  diagnostic (`scripts/validate_academy.py` refuses it; session 17 found
  seven such blocks). Every attempt after the first draws a fresh form with
  `freshForm`: a scored assessment item needs a sibling of its concept
  outside the form, or it stays — when a bank is edited, keep at least one.
  Free text never replaces a scored item. A helper shared by two views goes
  on `A.ui`, never on `A.views`: the boot loop calls every `A.views` function
  as a registration.
- CI steps (`.github/workflows/ci.yml`, `tests/test_ci_workflow.py`): the
  Academy's gates are named steps — the JavaScript lint, the Chromium install
  for the real-browser tests, the Academy validator, the item audit and the
  reachability report (both ratcheted) — before `uv run pytest`. A new gate
  goes into the workflow and into that test's pins in the same unit; CI runs
  on a push to main or a pull request, so on a working branch the local full
  gate is the evidence and CI is read after the pull request opens.
  The job's runner is pinned (`ubuntu-24.04`): `ubuntu-latest` moved to
  Ubuntu 26.04 on 2026-12-30, the pinned Playwright (1.57.0) names Ubuntu up
  to 24.04, and the Chromium install failed in one second with every later
  step skipped. Move the pin only together with a Playwright that names the
  newer LTS — `test_the_runner_is_an_ubuntu_the_pinned_playwright_names` reads
  Playwright's own registry and holds the two together. Read the CI run after
  anyone's merge, not only after a push of your own: the owner's pull request
  #7 and its merge were the first times this workflow ran on GitHub, and both
  ran red.
- Accessibility gate (session 18): `axe-core` is an exactly pinned
  development dependency (never shipped). `tests/browser/test_axe.py`
  runs it over every view at 390 and 1280 px and every lesson and lab
  at 390 px — zero violations of WCAG 2.0/2.1/2.2 A and AA, no
  control under 24 x 24 px. The rules that keep it green: a region that
  scrolls is built with `U.tabwrap(label)` (focusable and named), never
  by hand; code blocks, code stimuli and templates are made focusable
  by `R.scrollables` when they overflow (after a render, on resize, on
  every DOM change); the concept map is a named `group` of buttons
  whose accessible names start with their visible text; a tag's text
  clears 4.5:1 on its own ground (`tests/test_academy_a11y.py`). When
  axe finds something new, fix the source and extend the test — never
  add the rule to an allow-list.
- Checkpoint forms (`academy/js/core/checkpoint.js`): a checkpoint's bank
  holds exactly its items, so a fresh form comes from the covered days' banks
  — `CP.begin` draws it with `A.select.freshForm` when `CP.takenBefore(day)`
  and stores the ids in the running state (`CP.form`); `CP.sections`
  resolves them positionally into the authored sections' sizes through the
  item index, so the covered banks must be loaded before a sitting and
  whenever a sitting on a fresh form is rendered (the lesson view does both).
  A new checkpoint needs a sibling of the same concept in a covered day's
  bank for every item (`academy/tests/pools.test.mjs` measures 151 of 151).
- Distractors on both sides of the key (`scripts/audit_items.py`): the
  audit measures the share of keys that are strictly the longest option and
  the share that are strictly the shortest, per form, and ratchets both
  (`--check`). A rewrite that only lengthens distractors trades one cue for
  the other (session 17's first draft did exactly that): write each
  distractor as long and as specific as the key, with at least one on either
  side of its length, and run `audit_items.py --write` after an authored
  change so the report records the improvement.
- The ladder and the banks (`academy/js/core/mastery.js` `M.rungs`,
  `scripts/audit_reachability.py`): a rung is established by two clean
  answers, so it needs an objective item for the concept. A rung with none
  is unmeasured — never established, never blocking — and every consumer of
  the ladder must pass `rungs`/`rungsFor` (`M.concept`, `M.summary`,
  `frontierLevel`); a consumer that forgets falls back to the old blocking
  rule (`academy/tests/ladder.test.mjs` covers the core). When a bank is
  added or edited run `uv run python scripts/audit_reachability.py --write`;
  `--check` fails when a concept loses a rung it had. The authoring queue is
  the report itself.
- Item keys and option ids (`scripts/audit_items.py`,
  `scripts/rebalance_keys.py`, `academy/js/core/grading.js`): a bank's keys
  must not sit in the first slot above 45 % of its single-choice items, and its
  longest-option key share may only fall (`uv run python scripts/audit_items.py
  --check`; the report `planning/ITEM_AUDIT.md` is generated, `--write` after
  an authored change). When a bank is added or edited, run
  `uv run python scripts/rebalance_keys.py --write` (idempotent: a key's slot
  is sha256(item id) mod n). An option's id is a digest of its text, so no
  item may repeat an option's text; a response is that id (a number in an old
  export is its position). An item whose options refer to positions, or whose
  prompt, feedback, misconception or an option's `why` does ("the second
  option"), keeps its authored order: write the idea, not the slot. The
  pattern is duplicated in the tool and in `grading.js` — change both.
- Figures (`academy/js/viz/charts.js`, session 17): every figure is drawn in
  CSS px at the width its host has, with `width`/`height` attributes and
  `box-sizing: content-box` — never a fixed viewBox scaled to the column, and
  never `max-width: 100%` on the SVG (either scales the text). Text is 12 px
  or more by measurement; wrap, thin or ellipsize a label to keep it inside
  the figure; measure text with the kit's `textWidth` (bold for `.viz-head`).
  `data.unit` holds a true unit (at most three characters, appended to the
  ticks) or the quantity's name (written once above the plot) — never both
  roles in one string. The table is the default view up to 640 px of host
  width; a choice is kept per figure under `settings.vizViews` (give a
  lesson's figure a `key`). `tests/browser/test_charts.py` measures every
  label at eight widths; extend it when a kind or a field is added. The table
  view wraps its headers and gives every column a `min-width` from its
  longest text (5–18 rem), so a table wider than its panel scrolls inside
  it, never the page; add a column and the row stays a few lines tall. A
  `chart-table` block's `rows` carry exactly their `headers`' cells and no
  header is empty — the validator refuses a ragged one (Day 14 had three
  headers over four-cell rows), and `tests/browser/test_tables.py` measures
  every lesson's rows at 390 px (tallest 145 px at 320 and 390; the desktop's
  forced-table rows are pinned at their 33–56 px).
- The tutor entry page (`academy/tutor/index.html`, session 17): generated
  by `scripts/build_tutor_page.py` from the path data, the content matrix
  and the files on disk — never edit it by hand. `tests/test_tutor_page.py`
  holds it to a fresh build and every manifest URL to a real file (it caught
  a link to a file that did not exist before the first commit). A fork edits
  `PAGES` and `GH_BASE` in the script. The page is written for an AI
  assistant to read: a change to its guide is a change to what tutors are
  told, so say so in the commit and keep every rule bounded. An agent that a
  learner invites into a clone follows "Learner mode" in `AGENTS.md`: never
  open or paraphrase an answer file (`academy/data/banks/`,
  `academy/data/checkpoints/`, `diagnostic.js`, every `solutions.md`, the
  expected values under `academy/data/labs/`).
- The Tutor page (`#/tutor`, `academy/js/views/tutor.js` over
  `academy/js/core/tutor.js`): the handout is made from the state on the
  device and copied by the learner — it may name days, levels, counts and
  the notes kept, never an item id, a question, an option, an accepted
  answer or the learner's writing (`academy/tests/tutor.test.mjs` checks
  the text against every string of every form). A new figure added to the
  handout keeps that rule. Notes are `state.tutor.notes` ({at, text}; at
  most five, 4,000 characters each — refused, never cut), shown as text,
  merged by time and text in `store.js` (the store reads no later module:
  the cap is written there a second time on purpose). The starter prompt is
  `A.tutor.STARTER(url)`; the entry page carries the same sentence, and
  `tests/browser/test_tutor_handout.py` fails if they part.
- The evidence provenance manifest (`planning/PROVENANCE.md`, session 17):
  generated by `scripts/provenance_manifest.py` over every
  `projects/*/results*/**/*.json`; never edit it by hand. When a result
  record lands or changes, run `--write` in the same unit and include the
  manifest — CI's `--check` fails on a stale manifest and on a record that
  lost a link. A new provenance field in a record is picked up only if the
  generator reads that key (see `link_record`): add the key there, never a
  special case for one record.
- An evidence figure (`academy/data/lessons/day-09.js` `d09-b10b`, session 17):
  its points are the committed ledgers' own rates and intervals, and
  `tests/test_evidence_blocks.py` holds each one to the record that wrote it
  (and the README's item count to the banks on disk). A re-run that changes a
  ledger under `projects/*/results*/` must update the figure, its caption and
  its questions in the same unit; the test names the row that moved. Academy
  data carries no ISO date — a record's date belongs in
  `planning/PROVENANCE.md`, which the figure's caption names.
- The repair coverage inventory (`scripts/repair_coverage.py` →
  `planning/REPAIR_COVERAGE.md`, session 17): generated from git's index plus
  the untracked, un-ignored paths, never an untracked symlink. The unit
  driver links `.venv` and `node_modules` into its worktree, a directory-only
  ignore pattern does not match a link, and the two links shipped as "root
  files" — stale on every clean checkout (CI run 52764626961). Regenerate
  whenever a path lands, moves or a class changes; `tests/test_repair_coverage.py`
  fails on a stale inventory and on a counted link. **A file the driver
  leaves modified in the main tree is a finding:** a generator that reads its
  environment differs between the worktree and the tree — find what, before
  restoring.
- Interview banks (`scripts/build_academy_data.py` `build_interviews`, session
  17): a page under `interviews/questions/` is either a `**Qn.` list or a
  round (the three in `_ROUND_FILES`), and both convert into
  `academy/data/interviews.js`. A round's entry is a bold label that starts
  a paragraph — closing at the line's end or before guidance on the same
  line, and allowed to run over a line break — so keep each entry on a
  paragraph of its own and never start a continuation line with bold. Every
  answer must open the corpus (`tests/test_interview_data.py`); a link with
  a fragment must name a real heading of its target, under GitHub's anchor
  rule; a new round page joins `_ROUND_FILES` with its own reading in
  `_round_questions`.

## The Academy (session 16, 2026-12-29) — generated data, validator and gate

The Academy (`academy/`) is a static app over data files. Three kinds of
file, three rules:

| You changed | You must also |
|---|---|
| a hand-authored registry or lesson (`academy/data/path.js`, `lessons/`, `banks/`, `checkpoints/`, `diagnostic.js`) | run `uv run python scripts/validate_academy.py` (hard findings fail CI) and the two Academy test files; a new day is added to the `AUTHORED_LESSONS` ratchet in `tests/test_academy_data.py` in the same commit |
| anything a lab derives from (`projects/`, `src/ai_safety_course/`, `scripts/academy_labs/<id>.py`) or the registry file `academy/js/labs/registry.js` | `uv run python scripts/build_academy_data.py` — every lab's `data.expected` is recomputed by its project's own package, and a lab generator ABORTS the build when the package no longer reproduces its committed anchor (its audit, its example report) |
| anything the dashboard shows (the days and labs above) | regenerate (5) and commit `index.html` in the same commit — the Academy section of the dashboard is generated from the manifest |

Never hand-edit the generated files: `academy/data/manifest.js`,
`interviews.js`, `chapters.js`, `projects.js` and `labs/*.js` —
`tests/test_academy_data.py::test_generated_data_is_fresh` rebuilds them
and compares byte for byte.

The gate, and why each piece exists:

- `uv run python scripts/validate_academy.py` — the data contract: block
  minimums, item keys, prerequisites that exist, lab days with lab blocks,
  checkpoints with five sections, no calendar dates, no Liquid tokens.
- `uv run pytest tests/test_academy_engine.py` — the Node suite (the engine
  and every lab's parity test) through the pytest wrapper; Node 18 or newer
  on `PATH`, skipped cleanly where absent. Its floor is a count: raise it
  when a lab adds tests, never to make a red suite pass.
- `uv run python scripts/validate_repo.py .` — includes the rule that no
  publishable file may sit under an underscore- or dot-leading path (GitHub
  Pages never publishes one), and the Liquid rule.
- **Gate the unit, not the directory.** Authoring agents drop half-finished
  days into a working tree; a working-tree gate passes on content that does
  not ship. Gate and commit in a clean worktree of HEAD plus exactly the
  unit's paths, regenerate the generated data there, and run every test file
  the unit touches in the unit's own gate.

Reading the production URL is a separate duty: a file:// audit cannot see
what the publisher drops, so after a push that adds a served asset, load
the route on the live site once.

## The tutor — protocol, guide, manifest and verified sessions (session 18, 2026-12-31)

An AI tutor for this course is an agent with repository access. Four artifacts
say what it should do and show what one did:

- `academy/TUTOR_PROTOCOL.md` — the agent's contract: fourteen binding rules
  (ask first; read before you teach and cite what you read; never answer an
  assessment — the answer files are named; no progress claims; name the data
  kind; no learning-improvement claims) and fourteen capabilities (`T1`–`T14`),
  each with what it reads and what it must not do. AGENTS.md's *Learner mode*
  points to it.
- `LEARN_WITH_AI.md` — the learner's guide, with the same fourteen
  capabilities and five first prompts. A test holds the two lists equal.
- `academy/tutor/manifest.json` — the manifest machine-readable (80 resources
  with id, kind, title, URL and repository path), written by
  `scripts/build_tutor_page.py` next to the entry page; `--check` holds both
  to a fresh build. Nothing in it leads to a question, an answer or a
  checkpoint, and `tests/test_tutor_protocol.py` asserts that against the
  forbidden set.
- `academy/tutor/sessions/` — five transcripts, one per persona of the
  protocol (`absolute-beginner`, `python-developer`, `security-practitioner`,
  `bilingual-learner`, `advanced-researcher`), checked by
  `scripts/tutor_session_check.py` (a CI step): the first tutor turn asks (at
  most sixty words, a question mark, no citation); every later turn cites a
  public page with words verbatim in it; no answer file; a closing note of at
  most eight lines; the recorded revision is a commit of this repository.

To add or replace a session: hold one under the protocol with the repository
in reach, record it in the format of the five (front matter, `## Learner` and
`## Tutor` turns, citations as `` - [x] `path` — "quoted words" ``), and run
the check — a quotation that is not in the file, a source that is an answer
file or an opening turn that teaches fails it. The learner side of every
transcript is a scripted persona: this repository has run no learner study, and
nothing in it measures whether anyone learned. Do not describe the sessions as
a trial, and do not edit a quotation to make it pass — re-read the file.

## Distractor batches — the longest-option giveaway (session 18, 2026-12-31)

`planning/ITEM_AUDIT.md` reports, per bank, how many single-choice items have
the key as the longest option. A learner who picks the longest option scores
that share blind, and shuffling cannot hide it: only authoring does — every
distractor as long and as specific as the key, each wrong in a way the item's
`misconception` names. A rewrite that only lengthens distractors trades the cue
for its opposite (the key becomes the shortest option), so a batch is written
so that no key is strictly the longest or strictly the shortest option: a
short key is lengthened with a true continuation, a long one kept, one
distractor brackets each side.

An authored batch is one file per bank, `planning/distractors/<day>.json`:

```json
{"_provenance": {"author": "AI-authored (Z CLI) under the owner's direction",
                 "authored": "2027-01-01", "method": "...",
                 "human_review": "none", "human_reviewed_items": 0,
                 "note": "Automated checks only. Not psychometrically validated; ..."},
 "d03-ue-ana1": {"key": "a lengthened key, when the short one would become the shortest option",
                 "distractors": ["...", "...", "..."]},
 "d03-ue-ana2": ["distractors only, the key kept"]}
```

The item may be of either single-choice kind the audit counts, `mc` or `code`
(a command or expression with one correct choice — session 19; before it the
tool took `mc` only and 47 `code` items sat outside the procedure). Every
batch carries one `_provenance` object naming its author, the date, the
method, the human-review level (`none`, `sample` or `full`) and how many items
a person has read — the batches are AI-authored under the owner's direction
and a reader of the bank must be able to see that; a batch without the block,
or with a count that contradicts the level, is refused, and `--check-all`
prints every batch's author and review level.

`uv run python scripts/apply_distractors.py --day <day> --write` applies it
and refuses a batch that would leave the key the longest option, make it the
shortest, repeat a distractor, or shrink one under 80% of the key;
`--check-all` (a CI step) holds every batch applied. Then regenerate the
audit (`uv run python scripts/audit_items.py --write`) — its ratchet allows the
longest and shortest shares to improve only — and move the pins in
`tests/test_item_audit.py` to the figures you measured, with the unit named.
The first batch (Days 01 and 03, 32 items) took the longest-option share from
77% to under 10% on those two days and from 87% to 84% over all forms; the
queue of items still to author is in the report.

## The traceability map (session 18, 2026-12-31)

`planning/TRACEABILITY.md` renders, for every concept, the chain from
prerequisite to evidence from the Academy's own data: the lesson that declares
the concept and the prerequisites it names, the chapters the day reads, the
sources its items and lesson cite, the questions of its bank by level, the
day's lab, the cumulative unassisted checkpoint items that test it, and the
levels the bank can evidence. Regenerate with
`uv run python scripts/build_traceability.py --write` after any lesson, bank,
checkpoint or path change; `--check` is a CI step and fails when the map is
stale, when the chain is broken, or when `academy/PEDAGOGY.md`, `academy/README.md`,
`README.md` or `LEARN_WITH_AI.md` carries a sentence that claims an improvement
in learning without a stated limit or attribution. When you author the
checkpoint items or application items the map shows missing, move the pins in
`tests/test_traceability.py` (the bank and checkpoint counts) to what you
measured.

## Security (session 18, 2026-12-31)

`planning/SECURITY_S18.md` is the review. The rules it leaves behind: markup
only through `U.paragraphs()` / `U.inline()` (escape first) and never another
`innerHTML`; no inline event handler and no inline `<script>` —
`academy/index.html` sends a content security policy that refuses both (the
bootstrap is `academy/js/boot.js`); a link in authored data may be an absolute
http(s) URL, `mailto:`, an in-app route or a repository path, nothing else;
`tests/test_security_s18.py` and `tests/browser/test_security.py` hold all of
it in CI. The dashboard keeps inline scripts and therefore no policy — a
decision, recorded in a test.

## Text zoom — 200% text (session 18, 2026-12-31)

`tests/browser/test_text_zoom.py` doubles every computed font size on every
route and requires that no page then scrolls sideways (WCAG 1.4.4; the
dashboard, every view, the tutor page, every lesson and every lab, under both
mounts at 320 and 390 px). Full zoom is covered by the width audits; a
text-only zoom is its own case because every intrinsic width doubles with the
font while no other length does. The rules it leaves behind:

- A grid or flex track that must not grow with its content takes a floor:
  `grid-template-columns: minmax(0, 1fr)` on `.lab-form`, `min-width: 0` on
  the form's labels and controls (an input's 20-character intrinsic width and
  a select's longest option double with the font).
- A fieldset's `min-inline-size` is `min-content` by default; `fieldset
  { min-width: 0 }` and `overflow-wrap: anywhere` on option text let a long
  command wrap (Day 04's answer options).
- A figure's view (`.viz-view`) and the dashboard's experiment card scroll on
  their own; a wide table never widens the page.
- Code, links, the small faces of the dashboard's header rows and the tutor
  page's addresses may break anywhere; the dashboard's header rows, the
  segmented mode control and the milestone labels wrap.
- When a new control or widget is added, run the test before the unit's gate:
  it names the route and the overflow in its failure message.
- Open (AUDIT_S18 X15): chart labels are drawn in fixed CSS pixels and at
  200% text leave their figure; the table behind every chart is the view that
  scales. A remedy would read the effective label size and re-lay the figure
  out for it; it was not attempted without a real text-only zoom to verify
  against (Playwright cannot drive Firefox's `browser.zoom.full`).
