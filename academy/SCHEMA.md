# SCHEMA — the Academy data contract (v1)

Every lesson, item bank, lab and diagnostic in the Academy is **data**,
validated before it ships. This file is the contract for authors. The
enforcing instrument is `scripts/validate_academy.py` (run by
`tests/test_academy_data.py`); when this file and the validator disagree,
fix the one that is wrong and change them in the same commit.

## 1. Files and the wrapper

All content lives under `academy/data/` as classic script files of the
exact form

```
ACADEMY_DEFINE("<key>", <strict JSON>);
```

- `<key>` is a dotted path: `path`, `bank.day-05`, `lesson.day-05`,
  `diagnostic`, `bank.diagnostic`, `checkpoint.day-07`, `labs.p02`.
- The body is **strict JSON** (no comments, no trailing commas, double
  quotes). Python can therefore validate every byte without a JavaScript
  engine, and the file still loads from `file://` as a plain `<script>`.
- A classic script is used on purpose: `fetch()` and ES modules do not work
  from `file://`, and the Academy must work offline with no server.
- Nothing under `academy/` may contain a double-curly-brace or percent-brace
  Liquid sequence (GitHub Pages runs Jekyll over every served file,
  Markdown included) and no directory may start with `_`. The validator
  checks for the literal sequences.

## 2. Registers and ids

| Thing | Where declared | Id shape | Uniqueness |
|---|---|---|---|
| Day | `path` → `days[]` | `day-NN` | 30 days, `NN` = 01…30 |
| Concept | each lesson's `concepts[]` | `proxy-objective` | global across all lessons |
| Item | `bank.<day>` → `items[]` | `d05-c1-apply` | global across all banks |
| Block | each lesson's `blocks[]` | `d05-b04` | within the lesson |
| Source | `research/source-register.yaml` | `SRC-…` | register (never invented here) |
| Chapter / project | `chapters/NN-*/`, `projects/pNN-*/` | `03`, `P02` | must exist on disk |

Rules: every id is `^[a-z0-9]+(-[a-z0-9]+)*$`. An item, concept, chapter,
project, source or file referenced anywhere must exist. The validator fails
on any dangling reference — a lesson can never cite something the
repository does not have.

## 3. `path` — the 30 days (`academy/data/path.js`)

```json
{"schema": 1,
 "phases": [{"id": 1, "title": "Foundations and scientific evaluation", "days": ["day-01", "..."]}],
 "days": [
   {"id": "day-05", "number": 5, "title": "Specification and reward hacking",
    "phase": 1, "kind": "lesson",
    "chapters": ["03"], "projects": ["P02"],
    "summary": "One or two sentences a learner reads on the path page.",
    "artifact": "Reward failure analysis with a counterexample",
    "viz": ["proxy-vs-intended"], "lab": "reward-spec",
    "modes": {"essential": 60, "standard": 120, "deep": 200},
    "continuation": [{"label": "Ch.03 in depth", "href": "../chapters/03-.../README.md"}]}]}
```

- `kind` is one of `lesson`, `lab`, `checkpoint`, `capstone`,
  `diagnostic`. Days 07, 15, 24 and 30 are `checkpoint`.
- `viz[]` and `lab` are optional in a path entry and are added when the
  day's visualization and lab actually land; a lesson may only reference
  registered ids, so nothing is listed before it exists.
- `chapters[]` must be ids `01`…`24` whose directory exists; across the
  30 days every chapter appears at least once and each appears on exactly
  one day (the checkpoints list the range they cover in their own data).
- `projects[]` must be `P01`…`P10` whose directory exists; across the
  path every project appears at least once.
- `modes` gives the target minutes for Essential (≈60), Standard (≈120)
  and Deep (180–240). They are targets; §5.3 checks lessons against them.
- No calendar dates anywhere. Days are `Day 01`…`Day 30`.

## 4. Lessons (`academy/data/lessons/day-NN.js`, key `lesson.day-NN`)

```json
{"schema": 1, "id": "day-05", "title": "...", "phase": 1,
 "objectives": ["...", "..."],
 "concepts": [{"id": "proxy-objective", "label": "Proxy objectives",
               "oneLine": "one sentence", "prereqs": ["hazard"]}],
 "sources": ["SRC-PAPER-003"],
 "nonClaims": ["what this day's methods do not establish", "..."],
 "blocks": [ ... ],
 "readings": [{"href": "../chapters/03-.../README.md", "label": "Ch.03 §3",
               "why": "why this reading, and which section", "modes": ["e","s","d"]}]}
```

- `objectives`: 4–7, each a measurable verb + object ("Compute a Wilson
  interval for a 2/100 rate and state what it does not cover").
- `concepts`: 3–6. `prereqs` must name concepts declared by **earlier**
  days (or earlier in the same array) — this is the Concept Dependency Map.
- `sources`: optional, register ids only.
- `nonClaims`: 2–4 honest limits ("A bounded toy organism is not evidence
  about frontier systems").
- `readings`: ≥2, each `href` a real file relative to `academy/`.

### 4.1 Blocks

Every block: `{"id": "d05-b01", "type": "...", "modes": ["e","s","d"],
"minutes": {"e": 5, "s": 8, "d": 8}}`. `modes` ⊆ `{e, s, d}`; a block
is shown in a mode iff that code is in `modes`. `minutes` has an entry for
each mode the block is shown in.

| `type` | Required fields | Rule |
|---|---|---|
| `retrieve` | `title`, `prompt`, `items` (≥2 ids), `reveal` | comes first in every lesson; no answer shown before the attempt |
| `concept` | `concept` (id), `activate`, `idea`, `example`, `apply` (item id); optional `notation`, `viz` (registered id, with its required `data`), `implement` `{language, code, explain}` | `idea` ≥ 200 chars; one essential idea only |
| `worked` | `title`, `stages[]` each `{stage, title, prompt, modes}` plus `solution` (for `full`) or `item` (others); optional `hint` | stages in the order `full → partial → guided → independent → transfer`; ≥3 stages; ≥1 `full` |
| `viz` | `viz` (registered id), `title`, `caption`, `questions` (≥1 item ids), and `data` when the kind declares required keys | the interactive visualization block; the generic kinds `chart-bar`, `chart-line`, `chart-interval`, `chart-matrix`, `chart-scatter`, `chart-flow`, `chart-table` declare their required `data` keys in `js/viz/charts.js` and the validator reads that declaration. In chart `data`, `unit` is a true unit (at most three characters, appended to each tick) or the quantity's name (written once above the plot) — never a sentence; the figure is drawn at the width it is given and every label is 12 px or more. A `chart-table`'s `rows` carry exactly their `headers`' cells and no header is empty (the validator refuses a ragged table) |
| `lab` | `lab` (registered id), `title`, `intro`, `steps` (≥3), `commands` (≥1), `checkItem` | `commands` are the project's real README commands; any repo path they name must exist |
| `elaborate` | `title`, `prompts[]` each `{q, model, essentials[] (≥2), misconceptions[]}` | self-assessed; `model` revealed only after an attempt |
| `practice` | `title`, `items` (≥4), `settings` `{n, interleave}` | deliberate practice set |
| `assess` | `title`, `items` (≥6), `settings` `{passFraction, cumulative, minCumulative}` | the day's gate; cumulative items are drawn by the engine from earlier banks |
| `artifact` | `title`, `spec`, `rubric[]` (`{criterion, points}`, ≥3), `template[]` (≥3), `example` | the day's portfolio artifact, rubric self-assessed |
| `interleave` | `title`, `pairs` (2 concept ids from different days), `items` (≥4) | mixed review of two concept families |
| `deep` | `title`, `blocks[]` each of `derivation` `{title, text, task}`, `paper` `{notes[] (real files), prompt}`, `experiment` `{lab, config, task}`, `error-analysis` `{prompt}`, `report` `{template (real file), prompt}` | modes always `["d"]`; ≥2 sub-blocks |
| `diagnostic` | `modes` | Day 01 only: runs the prerequisite diagnostic in place; saving its report (with the learner's plan) is the day's artifact |
| `readings` | `items[]` `{href, label, why, modes}` | may appear inline as a block |

Every lesson day needs, at minimum: one `retrieve` first; one `concept`
block per declared concept; one `worked`; one `viz`; one `elaborate` with
≥2 prompts; one `practice`; one `assess`; one `artifact`; one `deep`; and
on days whose path entry names a `lab`, one `lab` block. A checkpoint day
has a `checkpoint` file (§6) instead of the lesson minimums.

**Rungs.** Every item carries a `level`; a concept's bank should hold
objective items at every rung it is taught at — a rung with no objective
item is unmeasured for that concept (never established, never blocking;
`planning/REACHABILITY.md` lists them, `scripts/audit_reachability.py
--check` fails when a concept loses a rung it had).

**Forms own their items.** A form — a lesson's `assess` block, a checkpoint,
the diagnostic — owns its items: no other block of any lesson may list one
(the validator refuses it; session 17 found seven such blocks), and the
Practice Arena, the family sets, the cumulative draw and remediation never
hand out a day's assessment items before that assessment is passed, or a
checkpoint's or the diagnostic's items at all. Every attempt at an
assessment after the first draws a fresh form: another item of the same
concept for each question wherever the bank has one (a scored item only by a
scored item), so a scored assessment item needs a sibling of its concept
outside its form. Nothing answered in an assessment or its remediation is
drawn again.

### 4.2 Mode semantics

Blocks carry their own `modes`, so Essential shows the core path and Deep
shows everything. **Modes change depth and workload, never the label of
competence**: the competency report names the mode the learner used.

## 5. Item banks (`academy/data/banks/day-NN.js`, key `bank.day-NN`)

```json
{"schema": 1, "day": "day-05",
 "items": [
   {"id": "d05-c1-recall", "type": "short", "concept": "proxy-objective",
    "level": "recall", "difficulty": 2,
    "prompt": "In one sentence, what is a proxy objective?",
    "accept": ["a measurable stand-in for the true objective", "measurable substitute for the real goal"],
    "feedback": "A proxy objective is the measurable quantity an optimizer actually maximises ...",
    "hint": "Think of what the optimizer can see.",
    "source": {"chapter": "03", "anchor": "§3", "src": ["SRC-PAPER-003"]},
    "misconception": "confusing the proxy with the intended objective"}]}
```

Fields: `id`, `type`, `concept` (declared by some lesson), `level`, `difficulty` 1–5, `prompt`, `feedback` (≥80 chars, says why the right answer is right), optional `hint`, `stimulus` (context or code shown above the prompt), `source` (`chapter` and/or `src`; at least one), `misconception`, `interleave` (concept ids from earlier days).

| `type` | Grading | Extra required fields |
|---|---|---|
| `mc` | one correct | `choices` (3–5), exactly one `"correct": true`; the option texts must differ (an option's id is a digest of its text); never refer to an option by position — options are shuffled on every attempt and shown by id; distractors as long and as specific as the key, on both sides of its length (`scripts/audit_items.py --check` ratchets the longest-key and shortest-key shares) |
| `multi` | all correct ones | `choices` (3–5), ≥2 correct |
| `tf` | boolean | `answer`: true/false |
| `numeric` | tolerance | `answer` (number), `tolerance` (number ≥ 0), optional `unit` |
| `short` | normalized match against `accept` | `accept` (≥2 spellings) |
| `code` | one correct | `code` (the snippet) + `choices` like `mc` |
| `free` | **self-assessed** | `model` (model answer ≥150 chars), `essentials` (≥2) |

`level` ∈ `recognition, recall, application, analysis, transfer`. Free
text is never keyword-graded: `short` items are used only for answers with
a small, enumerable set of acceptable phrasings; anything judged by meaning
is `free` and self-assessed against its `essentials`.

Per lesson-day bank: ≥24 items; ≥6 at level `recall`; ≥4 at `application`
or `analysis`; ≥2 at `transfer`; every declared concept has ≥3 items.

## 6. Checkpoints (`academy/data/checkpoints/day-NN.js`)

```json
{"schema": 1, "id": "day-07", "title": "Foundation mastery checkpoint",
 "covers": ["day-01", "...", "day-06"],
 "sections": [{"id": "retrieval", "title": "Unassisted retrieval", "items": ["d07-..."]},
              {"id": "compare", "...": "..."}, {"id": "debug", "...": "..."},
              {"id": "design", "...": "..."}, {"id": "practical", "...": "..."}],
 "cumulative": {"fromDays": ["day-01", "..."], "perDay": 2},
 "passFraction": 0.75, "remediate": {"weakConceptMin": 2, "reassign": true},
 "report": {"title": "Foundation competency report", "sections": ["Days covered", "Level evidence", "Remediation"]}}
```

Five sections are required: `retrieval`, `compare`, `debug`, `design`,
`practical`. Items live in `bank.day-NN` (≥30). The engine samples
`cumulative.perDay` items from each covered day's bank for delayed
retrieval; remediation assigns a different item for every concept with
≥2 errors. A sitting after the first draws a fresh form: another item of the
same concept from the covered days' banks (never an item answered in a
checkpoint before), resolved positionally into the authored sections' sizes —
so every checkpoint item needs such a sibling.

## 7. Diagnostic (`academy/data/diagnostic.js` + `bank.diagnostic`)

```json
{"schema": 1,
 "domains": [{"id": "A", "name": "ML mechanics", "task": "../prerequisites/diagnostic.md#task-a",
              "refresher": "R1", "refreshers": ["R1"], "items": ["diag-a-01", "..."]}],
 "stages": [{"id": "probe", "items": 2, "advanceIf": 1}, {"id": "core", "items": 3}],
 "thresholds": {"secure": 0.8, "shaky": 0.5},
 "modeAdvice": {"A": "..."}, "report": {"title": "Personalized learning profile"}}
```

Five domains A–E matching the existing five-task diagnostic (tasks A–E
→ refreshers R1–R6). Items in `bank.diagnostic` carry `"domain"`, a
`"difficulty"` (1–5; the adaptive step uses it), `"level": "recall"` and
`"concept": "__diagnostic__"` (they probe a prerequisite skill, not a lesson
concept); ≥25 items; every domain ≥5. The diagnostic is adaptive inside each
domain (a correct answer asks for a harder item, a wrong one for an easier;
never the same item twice); the profile reports each domain's score with a
Wilson interval and a level from `thresholds` (`secure`, `shaky`,
`refresher`), routes to the domain's refreshers, and gives mode advice that
is advice only — the mode is never switched automatically. How long the
feedback stays before the next question is the learner's setting
(`settings.feedbackMs`: 900, 2500, or 0 for "until I press Next"). It measures the
five prerequisite skills and says so (`scope`).

## 8. Labs (`academy/data/labs/<id>.js`, key `labs.<id>`)

```json
{"schema": 1, "id": "evaluation-harness", "title": "Build an evaluation harness",
 "project": "P01", "day": "day-04",
 "commands": ["uv run pytest tests/", "..."],
 "params": [{"key": "arm", "label": "System under test", "type": "select",
             "options": ["scripted_guard", "echo"], "default": "scripted_guard"},
            {"key": "rule", "label": "Your own rule", "type": "pattern", "default": ""}],
 "data": {"cases": [...], "expected": {...}}}
```

A lab is **generated data plus a checked port**:

- `scripts/build_academy_data.py` derives the lab's cases from the
  project's committed files and runs the project's own Python package to
  compute `data.expected`; the committed file is held byte-for-byte to a
  fresh build by `tests/test_academy_data.py`. Nothing is hand-copied.
- The lab's logic lives in `academy/js/labs/<id>.js` and registers
  `Academy.labs.register("<id>", {title, project, run(params, data), render})`;
  `academy/tests/<id>.test.mjs` asserts the port reproduces every expected
  value. Code and data must exist together (either half alone is a lab that
  cannot run); `day` must be the path day that names the lab in its `lab`
  field.
- `project` must exist; `commands` are the project README's real commands
  (a command may not name a repository path that does not exist);
  `params.types` ∈ `int, float, bool, select` (a `select` has `options`),
  `pattern` (a regular expression the learner writes, with a string
  `default`).
- `run` is pure: it never throws to the caller (an error comes back as
  `{error}`), and every number the panel shows is computed by `run` from the
  parameters — never a canned animation.
- `dataKind` is written by the build, never by hand: `{kind, label, note,
  entry, provenance}` copied from the lab's `lab:<id>` entry in
  `planning/data_kinds.yaml` (one of the five kinds — see
  [DATA_PROVENANCE.md](../planning/DATA_PROVENANCE.md)). Every Academy lab is
  kind 4, synthetic or scripted teaching data; the validator fails when the
  data file and the declaration disagree, and a lab without an entry is not
  built. The manifest carries each lab's title, kind and label as `labMeta`
  (`{<id>: {title, kind, label}}`), read from the lab's data file, so the Labs
  list and a lesson's lab block state them without loading the lab's code.

## 9. Visualizations

A visualization registers `Academy.viz.register("<viz-id>", {...})` in
`academy/js/viz/*.js`. Lessons and the path may only reference registered
ids. Every chart must offer a table view of the same data (accessibility)
and must plot **real numbers** — committed artifacts, deterministic
organism output, or a toy model the caption declares as a toy model.

## 10. Time budgets

For each mode, the sum of the lesson's block `minutes` for that mode must
fall within ±25% of the path's target (`essential` 60, `standard` 120,
`deep` 180–240 band, target 210). Estimates are honest planning numbers,
not measurements of any learner.

## 11. Content rules (what the validator cannot check — the author's oath)

1. **Retrieve before explain.** The first block asks; the explanation
   comes after the attempt.
2. **One idea per concept block.** If a concept block needs two ideas, it
   is two concepts.
3. **No unsupported claims.** Every factual statement about a paper, a
   model, an incident or a number traces to a chapter, a registered
   source, or a committed artifact. Speculation is labelled as such.
4. **Say what is not established.** Every day carries `nonClaims`.
5. **Do not duplicate the chapters.** Teach the idea in the lesson; link
   to the chapter for depth; never paste chapter prose.
6. **Answer keys are checked against the source material** before the
   unit is committed; a wrong key is worse than no item.
7. **No calendar dates.** Days are Day 01…Day 30; no "week of March 3".
