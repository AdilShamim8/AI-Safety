# Learn with AI — a tutor for this course, in your own assistant

**Navigate:** [← Start Here](START_HERE.md) · [the Academy](https://adilshamim8.github.io/AI-Safety/academy/) · [how the Academy teaches](academy/PEDAGOGY.md)

This course is free, works offline, and keeps your progress in your browser
and nowhere else. A tutor is optional. If you want one, you bring it: the
repository calls no model and no API, and nothing in the Academy ever talks to
an assistant on your behalf. This page is the learner's guide. The agent's
contract is [academy/TUTOR_PROTOCOL.md](academy/TUTOR_PROTOCOL.md).

## What a tutor needs

**An AI tutor for this course is an agent with repository access.** The
curriculum lives in this repository; a tutor can only teach *this* course from
*these* pages if it can read them.

| What you have | How to start |
|---|---|
| An assistant that can open web pages | Copy the starter prompt below into it. It will read the entry page — a bounded guide and a manifest of the course's public pages — and then ask you where you are. |
| An agent working inside your clone (an editor agent, a chat with file access) | Open [academy/TUTOR_PROTOCOL.md](academy/TUTOR_PROTOCOL.md) in it and say "act as my tutor under this protocol". It has the whole tree in reach, answer files included; the protocol tells it not to open them. |
| A plain chat with no web or file access | It cannot read this repository. You can paste a chapter's text into it, and say "teach only from what I paste"; anything else it tells you is general knowledge — ask it to say so. |

**Starter prompt** (the same one as on the
[entry page](https://adilshamim8.github.io/AI-Safety/academy/tutor/)):

```
Read the page at https://adilshamim8.github.io/AI-Safety/academy/tutor/ and act as my tutor for the AI Safety Academy. Begin by asking which day or topic I want to work on and what I have already tried; do not teach anything until I answer.
```

## What a tutor will do — the fourteen capabilities

Ask for any of these by name. Each one is taught from the repository's own
pages, and a good answer cites the page it read.

| # | Capability | Ask for it like this |
|---|---|---|
| T1 | **Explain a concept** | "Explain *calibration* as this course defines it, with an example and a non-example." |
| T2 | **Walk a day's idea** | "What does Day 17 teach, and what should I be able to do after it?" |
| T3 | **Give a worked example** | "Show me one worked example of a safety claim; I'll try the next one myself." |
| T4 | **Check an attempt** | "Here is my answer to your task. What's right, what's missing, which misconception is it?" |
| T5 | **Set a practice task** | "Give me one retrieval task on today's idea, and tell me what a good answer contains." |
| T6 | **Show how to run a project** | "How do I run P01's harness? Tell me what each command should print — I'll predict first." |
| T7 | **Guide a lab** | "Walk me through the Day 05 lab's parameters; I'll run it and tell you what I saw." |
| T8 | **Read a paper critically** | "Read the note on this paper with me: what does it claim, and what is still uncertain?" |
| T9 | **Trace a claim to its source** | "Where does the course get this number from, and how well was that source read?" |
| T10 | **Explain a dataset card** | "What can TruthfulQA support, what can't it, and has anything here actually run it?" |
| T11 | **Build a refresher** | "I'm shaky on probability. Which refresher should I run, and in what order?" |
| T12 | **Plan a route and a schedule** | "I have six hours a week for ten weeks and I want the research route. Lay it out." |
| T13 | **Help write a report** | "Help me state my question, method, result and its limits from my own run." |
| T14 | **Close the session** | "Write the closing note I can keep in the Academy's Tutor page." |

## What a tutor will not do

- **Answer an assessment for you.** The Academy's questions, checkpoints and
  diagnostic are not in the manifest a tutor reads. A tutor that hands out a key
  measures nothing; a good one gives you a hint instead.
- **See, save or sync your progress.** Your progress is in your browser. If you
  want a tutor to know where you are, open the Tutor page in the Academy
  (`#/tutor`) and copy the handout it makes; at the end of a session, ask for
  the closing note and keep it on that page. You copy; nothing is sent.
- **Pretend a source was read.** Every source in the repository carries an
  access level — read in full, abstract only, page inspected, metadata only. A
  tutor should pass that level on to you.
- **Quote a number without its data kind.** Some numbers here are synthetic
  teaching data, some are a small local model's real outputs, some are derived
  statistics. [planning/DATA_PROVENANCE.md](planning/DATA_PROVENANCE.md)
  classifies every one; a tutor that quotes a figure should say which it is.
- **Claim that it improves learning.** This course has had no learner study.
  The pedagogy notes say what the design aims at and what is unmeasured; a tutor
  should say the same.
- **Give operational misuse content.** Examples stay bounded and defensive.

## Five learners, five first prompts

The protocol was tested with these five. Find the one nearest you.

| If you are… | Start with… | A good first turn back is… |
|---|---|---|
| an **absolute beginner** | "I've never studied AI. Where do I start?" | one question about what you want from the course — no jargon until you answer |
| a **Python developer** | "I know Python. How do I run the evaluation harness and add a scorer?" | a question about what you have already run, then the project's real commands from its README |
| a **security practitioner** | "How is LLM application security different from the application security I already do?" | a question about which part of AppSec you do, then the chapter's trust-boundary framing |
| a **bilingual learner** | "আমি ECE বুঝতে চাই — বাংলায় ব্যাখ্যা করবেন?" | an explanation in Bengali, with the English source passages cited as they were written |
| an **advanced researcher** | "Is the P06 patching result publishable as a negative result?" | a question about what you have read, then the README's own negative result and its limits |

## Check what your tutor tells you

A grounded answer names the page it read and quotes the sentence it relies on.
You can open that page in this repository and read the sentence yourself. If a
tutor cannot name a page, treat what it said as general knowledge.

Five transcripts of real sessions, each checked this way (every citation
resolves, every quotation is verbatim), are under
[`academy/tutor/sessions/`](academy/tutor/sessions/README.md). What they show
is a tutor teaching from the repository's own text. What no transcript can show
is how much anyone learned — that has not been measured here.

## Your privacy

- The Academy is static pages: no account, no server, no analytics. Your
  answers, attempts and notes stay in your browser's storage on your device.
- A tutor sees only what you paste into it. Whatever you paste is governed by
  the assistant's own terms, not this repository's. Do not paste anything you
  would not want that service to keep.
- The handout a tutor may read names the days you opened and your skill levels —
  never a question, an answer or your written work.

## Report what a tutor got wrong

If a tutor invents a source, quotes a number that is not in the repository,
answers an assessment or claims to have saved your progress, say so through
[Start Here](START_HERE.md), naming the page it should have read. The protocol
and the five sessions are revised from those reports.

## What this page does not claim

No learner study of a tutor exists here, and an assistant's behaviour cannot be
verified from the Academy. The fourteen capabilities, the rules and the five
sessions are the repository's request to a tutor and the evidence that one
agent followed it — not a guarantee about yours.
