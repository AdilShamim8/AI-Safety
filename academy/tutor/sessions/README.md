# Tutor sessions — five verified transcripts

Five sessions an AI agent held with this repository in reach, one per persona of
[the protocol](../../TUTOR_PROTOCOL.md), each under `scripts/tutor_session_check.py`:

| File | Persona | Starts from | Turn |
|---|---|---|---|
| `absolute-beginner.md` | an absolute beginner | Day 01 — what AI safety means | the glossary's six families, a chatbot example, capability versus robustness |
| `python-developer.md` | a Python developer | Day 04 / P01 — run the harness, add a scorer | predict, run, then the scorer-validation rule |
| `security-practitioner.md` | a security practitioner | Day 17 / Chapter 13 — LLM application security | trust boundaries for a RAG + ticketing assistant |
| `bilingual-learner.md` | a bilingual learner writing in Bengali | Day 09 — ECE | an explanation in Bengali with English citations, and P03's cross-language finding |
| `advanced-researcher.md` | an advanced researcher | Day 29 / P06 — a negative result | what the README claims, its limits, a falsifiable claim and a scale-up |

What is verified, by `tests/test_tutor_protocol.py` in CI:

- the first tutor turn **asks** (at most sixty words, a question mark, no
  citation) — nothing is taught before the learner answers;
- every later tutor turn carries at least one citation, every cited path is a
  public page of this repository, none is an answer file, and every quotation
  appears verbatim in the file it names;
- every session closes with a note of at most eight lines;
- each of the five personas has exactly one session.

What is **not** claimed: the learner side of each transcript is a scripted
persona, not a human subject — this repository has run no learner study, and
nothing here measures whether anyone learned more with a tutor than without.
The sessions show grounding and turn structure, not learning.

To add a session: hold one under the protocol, record it in this format, and
run `uv run python scripts/tutor_session_check.py` — a quotation that is not in
the file, a source that is an answer file, or an opening turn that teaches
fails the check and the CI step.
