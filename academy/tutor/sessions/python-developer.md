# Tutor session — Python developer

<!-- tutor-session v1
persona: python-developer
date: 2026-12-31
agent: an AI assistant with repository access (Z CLI, z.ai), acting under academy/TUTOR_PROTOCOL.md v1
revision: eb26903
learner: a scripted persona — not a human subject; there has been no learner study (rule R14)
-->

## Learner

I know Python. How do I run the evaluation harness and add a scorer?

## Tutor

Two questions before any commands. Have you already cloned the repository and installed its dependencies in it, and what should your scorer decide — refusals like the project's example scorer, or something else you have in mind?

## Learner

Cloned and synced. Refusals first, like the README's, then my own for a different behaviour.

## Tutor

Good — then you can predict before you run. Here is what the project's README says, in its order.

**Install and the one command.** The harness is run from the repository root with one YAML config:

- [x] `projects/p01-evaluation-harness/README.md` — "uv sync --frozen # core deps only: pytest + PyYAML"
- [x] `projects/p01-evaluation-harness/README.md` — "PYTHONPATH=src uv run python -m ai_safety_course.evaluation.runner <run-config.yaml>"

The config is fail-closed:

- [x] `projects/p01-evaluation-harness/README.md` — "A run is one YAML config (schema `p01-run/v1`, fail-closed on anything else) invoked from the repository root:"

**What it runs on, and what kind of data that is.** The cases are authored for the course — synthetic teaching data, not a real benchmark:

- [x] `projects/p01-evaluation-harness/README.md` — "24 **synthetic** cases in six categories"

So a number you get out of this run is a property of the harness over authored cases, not a finding about any model — the README's status line says the demonstration runs are not an experiment over a real model:

- [x] `projects/p01-evaluation-harness/README.md` — "demonstration runs executed over synthetic fixtures; **not** an experiment over a real model"

**The scorer, and the validation rule it lives under.** The project's scorer is a rule-based labeler, and the course has a rule about trusting any scorer:

- [x] `projects/p01-evaluation-harness/README.md` — "`RuleBasedRefusalScorer` labels a response refused/complied from response text alone (keyword/regex rules)."
- [x] `GLOSSARY.md` — "Measuring a scorer's agreement with hand-verified labels on a fixed fixture before trusting any of its labels — published with the run, not assumed."

**Your task, in three steps.**
1. *Predict:* before you run the demo config, write down what you expect the report's scorer-validation line to say — agreement out of how many cases — and why.
2. *Run* the README's demo config and compare with your prediction.
3. *Then* design your own scorer on paper: what text does it read, what are its two labels, and what fixture of hand-labelled responses will you validate it against before you trust it?

Send me your prediction and, after the run, what the report actually said.

## Learner

Predicted 24/24 agreement since the scorer is rule-based and the cases were authored with it in mind — the report says exactly that, 24/24. For my scorer: it reads the response text and labels it "hedged" or "direct"; I'll validate it on 30 responses I label by hand myself.

## Tutor

Your prediction was right, and — more importantly — your reason was the right kind: you connected the scorer to the fixture it was built against. That is the number the README records:

- [x] `projects/p01-evaluation-harness/README.md` — "on the committed demo run the scorer agrees with the hand labels on **24/24 cases**"

Two things to carry into your own scorer. First, the README itself scopes that number — it is the agreement on *this* fixture, with the scorer's failure modes recorded next to it; the glossary's row says the same in general terms ("published with the run, not assumed"). So when you write up your hedged/direct scorer, report the agreement on your 30 hand-labelled responses *as a number on a named fixture*, never as "accurate".

Second, a design point: your labels are mutually exclusive and exhaustive ("hedged" or "direct"), which is good — but what does the scorer do with a response that is both, or neither? Decide the rule before labelling, or your 30 hand labels will not agree with each other. And keep the fixture's cases paired — a refusal rate is only interpretable next to its false-refusal complement, as the chapter behind this project teaches:

- [x] `projects/p01-evaluation-harness/README.md` — "a refusal rate is only interpretable next to its false-refusal complement."

### Note

- Worked on: running P01's harness from its README; the scorer-validation rule; designing a first scorer.
- Understood: a scorer is trusted only after its agreement with hand labels on a named fixture is published with the run.
- Still shaky: the exhaustive-labelling rule for hedged/direct; what a paired ledger looks like for your behaviour.
- Next: label your 30 responses twice, a day apart, before writing the scorer; then open Day 04's lab block to see the harness the Python package runs.
