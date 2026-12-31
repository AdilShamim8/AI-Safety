# Tutor session — advanced researcher

<!-- tutor-session v1
persona: advanced-researcher
date: 2026-12-31
agent: an AI assistant with repository access (Z CLI, z.ai), acting under academy/TUTOR_PROTOCOL.md v1
revision: eb26903
learner: a scripted persona — not a human subject; there has been no learner study (rule R14)
-->

## Learner

Is the P06 patching result publishable as a negative result?

## Tutor

Before I answer that: which parts of P06 have you read so far — the README's results, the preregistered protocol, or the battery itself — and what would "publishable" mean for you: a workshop note, a preprint, or a reviewed paper?

## Learner

The README's results and the protocol document. A preprint, honestly framed.

## Tutor

Then let us look at what the repository itself claims, and where its limits are — those decide how a negative result can be framed.

**What was found, in the project's own words.**

- [x] `projects/p06-causal-interpretability-study/README.md` — "The honest result is negative on all three preregistered hypotheses"

The three, as the README states them: the restoration peak is the trivial final-layer site whose controls restore as much as the clean patch; the middle-layer prediction does not survive correction; and the readout's peak coincides with the generic site:

- [x] `projects/p06-causal-interpretability-study/README.md` — "the predicted middle-layer band does not survive Holm correction"
- [x] `projects/p06-causal-interpretability-study/README.md` — "a correlated representation with no demonstrated causal contribution at this power"

**What makes it a *result* rather than an anecdote.** The protocol was committed before the run — that is the course's whole discipline for negative findings:

- [x] `projects/p06-causal-interpretability-study/protocol-ml-v1.md` — "preregistered 2026-12-29, before the run"
- [x] `GLOSSARY.md` — "Fixing construct, instruments, splits, intervals, decision thresholds, and weakening observations before data are seen."

And every number is committed, so a reader can recompute rather than trust:

- [x] `projects/p06-causal-interpretability-study/README.md` — "Every number and the full grid are committed as machine-readable artifacts"

**What the repository's own research rules say about negative results** — they are a reportable finding here, not a failure to hide:

- [x] `RESPONSIBLE_RESEARCH.md` — "Negative results, failed attempts, exclusions, and deviations are reported with positive results."

**My assessment, with its basis.** As a *preprint* honestly framed, the README's claim supports a narrow statement — on a 24-pair battery with GPT-2 124M, a restoration peak that controls erase is not causal evidence — and the README's own words already limit it to "this power". What it does not support is any claim about factual recall in language models generally; the battery is a toy in size and the readout a correlated one. The repository also forbids calling this peer reviewed:

- [x] `RESPONSIBLE_RESEARCH.md` — "nothing in this repository claims peer review or independent validation it did not receive"

**Your task.** Write the preprint's central claim in one falsifiable sentence — model, battery, the three hypotheses, the correction, the outcome — and then one sentence on what evidence *would* be needed to turn it into a field-level negative result (pairs, models, readouts). I will check both against the README and the protocol.

## Learner

Claim: on GPT-2 124M over 24 type-matched factual pairs, restoration patching under two contrasts and difference-in-means readout found no site whose clean patch restored more than its controls after Holm correction, and the late-layer readout peak coincides with that generic site. To scale: hundreds of pairs across subjects, several model families and sizes, and a readout validated against interventions.

## Tutor

Your sentence is accurate and appropriately narrow. Checking it against the README: the model (GPT-2 124M), the battery (24 pairs), the contrasts, the correction and the outcome all match what I cited above; "no site whose clean patch restored more than its controls" is a fair paraphrase of the first hypothesis' failure. What I would tighten: the README's third finding is not only that the readout peak coincides with the generic site but that this makes the readout *correlated, not causal* — your sentence states the coincidence but not its consequence; add half a clause.

Your scale-up sentence names the right axes. One addition from the protocol's own logic: a negative result at larger scale needs the *weakening observations* written in advance too, otherwise a larger null is as uninterpretable as a smaller one:

- [x] `GLOSSARY.md` — "Fixing construct, instruments, splits, intervals, decision thresholds, and weakening observations before data are seen."

And the finding your sentence understates, in the README's words:

- [x] `projects/p06-causal-interpretability-study/README.md` — "a correlated representation with no demonstrated causal contribution at this power"

### Note

- Worked on: P06's negative result, its preregistration, and how to frame a negative-result preprint.
- Understood: a negative result is reportable when it was preregistered and every number is committed; the claim must stay at the battery's power.
- Still shaky: the consequence of the readout coinciding with the generic site; what weakening observations a scaled-up study needs.
- Next: open `protocol-ml-v1.md` and write the weakening observations for your scaled design before anything else; then Day 29's block on preregistration.
