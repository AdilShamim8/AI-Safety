# ADR-0005 — The AI Safety Academy is a static, dependency-free learning layer with honest heuristics

Date: 2026-12-29 · status: accepted · scope: `academy/` (new),
`scripts/build_academy_data.py` (new), `scripts/build_dashboard.py`
(one new section), `tests/test_academy_*.py` (new),
`planning/content-matrix.yaml` (one new key)

## Context

The repository teaches through long-form chapters whose exercises the
learner grades against a rubric. It has no interactive assessment, no
persisted learner state, no day-level path, and — in its own words — it
"preaches but never quizzes". The owner asked for a structured learning
layer: a 30-day path over all 24 chapters and 10 projects, active
learning, working adaptive practice and spaced review, automated and
rubric-based assessments, cumulative checkpoints, completely free and
usable offline without registration, and integrated with the existing
dashboard workflow. The constraints that shaped the decision:

- The site is GitHub Pages from the repository root, processed by Jekyll;
  the dashboard is a single self-contained file that also opens from
  `file://`. Any second surface must work under both.
- CI runs only `uv sync --frozen` plus the five commands; the suite is
  pinned three ways (package / from-scratch / repo-instrument) and every
  count on README, FAQ, CITATION and the project READMEs is tested.
- `validate_repo.py` fails any tracked file over 2 MiB and any local
  markdown link that does not resolve.
- The repo's honesty rules forbid fabricated results, inflated status,
  unverified sources, and presenting a heuristic as a validated model.

## Decision

1. **Static, dependency-free, build-free.** `academy/` is a set of
   classic HTML, CSS and ES2020 JavaScript files with no package manager,
   no bundler, no framework and no third-party code. GitHub Pages serves
   it as-is; a downloaded repository runs it from `file://`.
2. **Data as strict JSON wrapped in a script call.** Content lives in
   `academy/data/*.js` files of the exact form
   `ACADEMY_DEFINE("<key>", <JSON>);`. A classic `<script>` loads under
   `file://`, where `fetch()` and ES modules do not; strict JSON lets
   Python validate every byte without a JavaScript engine.
3. **One source of truth, generated indexes.** Everything derived (the
   concept registry, resource library, interview bank, project case data,
   the dashboard's Academy section) is produced by
   `scripts/build_academy_data.py` from files the repository already
   maintains, and freshness-tested the same way `index.html` is. Lesson
   content may cite only existing chapter paths, project paths and
   register ids; the validator refuses anything else.
4. **The matrix learns a new key.** Academy units are tracked under
   `academy:` in `planning/content-matrix.yaml`; the chapters/projects
   audit stays pinned at 34.
5. **Honest heuristics, named as such.** The mastery model is a
   transparent level ladder over recorded attempts (recognition → recall
   → application → analysis → independent transfer → research
   competence) with distinct-session and delayed-retrieval conditions; it
   is labelled an estimate everywhere it appears. Spaced intervals are
   configurable defaults (1, 3, 7, 14, 30 days) scheduled from each
   actual review; the literature does not establish them as an optimum
   and the interface says so. Free-text answers are never graded by
   keyword matching: they are self-assessed against a rubric, with the
   model explanation revealed only after an attempt.
6. **State stays in the browser.** All learner state lives in
   `localStorage` under a versioned key; there is no account, no
   telemetry and no network call. Import and export are the learner's
   own JSON file. The Academy is therefore not human-subjects research.
7. **Labs are ports, verified.** The Practical Labs re-implement the
   deterministic project organisms in the browser where a port can be
   parity-checked against the Python package on the same inputs; what
   cannot be made faithful ships the committed Python artifacts for
   analysis instead of a simulation pretending to be the organism.
8. **Jekyll-safe output.** No Liquid double-curly or
   percent-brace sequences (the tokens are named, not printed — printing
   them is what broke the Pages build at 7f85b07) and no
   underscore-prefixed directories anywhere under `academy/`; a test
   enforces both so the Pages build never changes the site's mode.
9. **Testing.** Python validators for data integrity; Node-driven tests
   for the engine (they skip cleanly where Node is absent); optional
   Playwright audits for rendering, run on demand like
   `scripts/visual_audit.py` and never required in CI.
10. **Gates per unit.** Every unit runs lint, the validators, the
    count-sync check and the tests that own its surfaces; the full suite
    runs at engine boundaries and phase closes; CI runs it on every push.

## Consequences

The Academy adds no dependency and changes no existing file's behaviour;
the dashboard grows one section and one TOC line. Content is authored as
data, so a lesson can be validated, regenerated and tested like any other
register. The mastery estimate and the interval schedule are honest
heuristics, which means the interface must keep saying what they are; the
alternative — a vendor-grade learner model — would be a claim the
repository cannot support. Node is now an optional test dependency in
CI (preinstalled on the runner); if it disappears, the engine tests skip
rather than fail.
