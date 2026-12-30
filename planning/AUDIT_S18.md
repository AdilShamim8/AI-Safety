# Session 18 — the final production audit: issue register (2026-12-31)

The brief audits the repository as it stood on 2026-12-31: `main` at `d2f31b8`
(the owner's merges of pull requests #7 and #8), the branch `academy-repair`
three commits ahead, production serving `main`, and one failing GitHub check
on `main`. Every row records what was reproduced, where, what fixed it and
what holds it. The repair's own register for session 17 is
[REPAIR_ISSUES.md](REPAIR_ISSUES.md); every tracked path is classed in
[REPAIR_COVERAGE.md](REPAIR_COVERAGE.md) (901 paths).

The evidence behind the rows: a read-only browser audit
(`audit_s18.py`, in the workspace) of production and of the committed tree in
Chromium at 320, 360, 375, 390, 414, 428, 480, 600, 768, 820, 1024, 1280, 1440
and 1920 px and at 844 x 390 landscape, in Chromium and Firefox at 390 and
1280 px, with axe-core 4.14.1 (WCAG 2.0, 2.1 and 2.2 A and AA) at 390 and
1280 px — every view, lesson and lab, and the dashboard. WebKit could not be
launched in the workspace (system libraries missing, no administrator); it is
not verified. No physical device was available.

Severity: **critical** (a flow is broken or a learner is misled), **serious**
(WCAG A/AA failure or a gate that cannot run), **moderate** (readability,
robustness), **minor**.

| ID | Severity | Finding — reproduced | Fixed in | Held by | Status |
|---|---|---|---|---|---|
| X01 | serious | CI red on `main`: four runs, two causes. Both runs of pull request #7 failed at the Chromium install (`ubuntu-latest` had moved to Ubuntu 26.04; Playwright 1.57.0 does not name it) and skipped every later step; both runs of #8 installed Chromium and then ran the suite 1 failed, 1,240 passed, 3 skipped on `tests/test_repair_coverage.py` (the committed inventory had counted the unit driver's `.venv` and `node_modules` symlinks as two root files). | S17-U24 (runner pin), S17-U27 (inventory) | `tests/test_ci_workflow.py`, `tests/test_repair_coverage.py` | **Fixed and verified on GitHub:** run 52793141506 on the branch head `1f9e4f7` (pull request #9) — 17 of 17 steps green. `main` stays red until the owner merges. |
| X02 | serious | The Concept Dependency Map: `nested-interactive` (85 buttons inside an SVG with `role="img"`) and `label-content-name-mismatch` on 85 nodes (a truncated visible label against a full accessible name). Production, 390 and 1280 px. | S18-U29 (`academy/js/views/map.js`) | `tests/browser/test_axe.py`, `tests/test_academy_a11y.py` | fixed |
| X03 | serious | The Mastery view: `color-contrast` on 30 nodes — `.tag-introduced` at 4.27:1; `.tag-assessed` measured 4.34:1 on the same audit. | S18-U29 (`academy/academy.css`) | `tests/test_academy_a11y.py::test_tag_colours_reach_aa_on_their_own_grounds` | fixed |
| X04 | serious | `scrollable-region-focusable`: every table scroller (eight sites), and in every lesson its code blocks, code stimuli and prompt templates — none could be scrolled by keyboard. | S18-U29 (`U.tabwrap` in `core/util.js`; `R.scrollables` in `core/router.js`, run after a render, on resize and on every DOM change) | `tests/browser/test_axe.py`, `tests/test_academy_a11y.py` | fixed |
| X05 | moderate | Controls under 24 x 24 px: header links 23.6 px tall, disclosure summaries 22.3 px, number inputs 21 px, the chart reset button 16 px, a lab checkbox 13 x 13 px. | S18-U29 (`academy/academy.css`) | `tests/test_academy_a11y.py::test_small_controls_have_a_24px_floor`, the axe tests' size check | fixed |
| X06 | minor | In Firefox only: the axis tick labels of two bar charts (Day 14, Day 26) started 1.4 px left of the figure — a fixed 52 px label column against a wider default face. Chromium was flush at 0. | S18-U29 (`axisPad`, measured, in `viz/charts.js`) | the Firefox audit: 93 lesson rows at 320, 390 and 1280 px, 0 clipped | fixed; Firefox is not in CI (the runner needs its system libraries installed with `--with-deps`) |
| X07 | moderate | The dashboard (`index.html`): about 4,100 text elements under 12 px at every width (ids 10–11.5 px, stacked-cell values 10.08 px, access-level labels 10 px, glossary meta 10–11.8 px, chapter keys 9.5 px); header links 20–21 px tall; the compute-tier counter is blank without JavaScript; the "three real-model experiments" sentences are typed, not generated. | S18-U30 (`scripts/dashboard_template.html`, `scripts/build_dashboard.py`) | `tests/test_dashboard.py` (2 static), `tests/browser/test_dashboard_text.py` (7: 320, 390 and 1280 px under both mounts, and the counter read with JavaScript off) | fixed: about 4,100 → 0 text elements under 12 px at fifteen viewports, 0 targets under 24 px, no overflow |
| X08 | serious | The brief's regression targets — interview startup crash, broken resource destinations, assessment completion logic, duplicated attempt records, saved-response failures — to be re-verified on this tree, not assumed. | — | — | **being verified** |
