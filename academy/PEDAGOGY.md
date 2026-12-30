# PEDAGOGY — what the AI Safety Academy's design rests on, and what it does not claim

The Academy is a learning layer over the chapters, projects and notes of
this repository. Its design follows evidence-informed principles from
educational psychology and learning science. This file records, for every
method the Academy implements, what the evidence is (with register ids),
what access level was actually achieved for each source, and the limits of
what may be claimed. If you change a design decision, change the matching
claim here and in the registers in the same commit.

**Design record, not a completion claim.** This file describes the design
the Academy's engine implements; the engine is built in session 16 unit by
unit, and the truthful build state is [README.md](README.md) and
[STATUS.md](../planning/STATUS.md). Where this document says the Academy
"does" something, the unit that implemented it is named there with its
tests.

Companion documents: the architecture decision
([ADR-0005](../planning/decisions/0005-academy-learning-layer.md)), the
data contract ([SCHEMA.md](SCHEMA.md)), the audit that scoped the build
([ACADEMY_PLAN.md](../planning/ACADEMY_PLAN.md)), and the pre-existing
self-graded diagnostic the Academy's diagnostic builds on
([prerequisites/diagnostic.md](../prerequisites/diagnostic.md)).

## 0. Status honesty

- The Academy has **not been evaluated on learners**. Nothing here has
  been shown to improve AI-safety learning in a controlled study. What the
  sources support are the general principles (retrieval practice beats
  restudy for retention; spacing beats massing; worked examples then
  fading; feedback matters); the specific implementation — item bank,
  scheduler, level ladder — is an engineering translation of those
  principles, not a validated instrument.
- No certificate, no placement guarantee, no career promise. Progress is a
  record of what the learner did in this app, nothing more.
- All learner state stays in the browser. No telemetry, no account, no
  network call; the Academy is therefore not human-subjects research
  under [RESPONSIBLE_RESEARCH.md](../RESPONSIBLE_RESEARCH.md). If a future
  change collects learner data it needs the review that document requires.

## 1. The methods, their evidence, and the limits of each claim

| # | Method | What the Academy does | Evidence (register ids) | What it does **not** establish |
|---|---|---|---|---|
| 1 | Retrieval practice | Every lesson opens with retrieve-before-explain items; the explanation renders only after an attempt; short-answer and free-recall items are preferred over recognition where the material allows (CLM-0265) | SRC-PAPER-157 (Roediger & Karpicke 2006; CLM-0262) · SRC-PAPER-158 (Karpicke & Blunt 2011; CLM-0263) · SRC-PAPER-159 (Adesope et al. 2017; CLM-0264) · SRC-PAPER-160 (McDaniel et al. 2007; CLM-0265) | The original studies were laboratory and classroom studies with prose passages, texts and lectures (abstracts read). The effect size for *this* item bank is unknown. Immediate performance is not evidence of retention (SRC-PAPER-180; CLM-0284). |
| 2 | Spaced repetition | Per-item scheduler; default intervals 1, 3, 7, 14, 30 days, each measured from the learner's actual review time; errors and uncertainty reschedule earlier; queue persisted across sessions | SRC-PAPER-162 (Cepeda et al. 2006; CLM-0267) | The specific interval table is a **configurable default, not an optimum**: the meta-analysis found the best interstudy interval depends jointly on the retention interval. The Academy never describes the 1/3/7/14/30 table as "scientifically established". |
| 3 | Cognitive load management | One concept per unit, in the order activate → one idea → concrete example → visualization → notation (only when needed) → implementation → application; long derivations are reserved for Deep mode | SRC-PAPER-163 (Sweller, van Merriënboer & Paas 2019; CLM-0268) · SRC-PAPER-164 (Sweller, Ayres & Kalyuga 2011, book — metadata only) | The theory's architecture statement is supported at abstract level; the individual effects (worked-example, split-attention, redundancy) are not separately cited here. The learning-versus-performance distinction (CLM-0284) is kept separate: a smooth lesson is not evidence of learning. |
| 4 | Worked examples with fading | Every lesson's worked block runs full example → partially completed → guided → independent → transfer; hints are shown only on request and are recorded | SRC-PAPER-166 (Atkinson et al. 2000; CLM-0270) · SRC-PAPER-167 (Renkl, Atkinson & Große 2004; CLM-0271) | The fading study found fewer *unproductive* learning events, not a general gain (CLM-0271 counterevidence). Hints never count toward mastery — a design rule, not a measured outcome. |
| 5 | Feedback | Every graded item explains why the answer is right or wrong, immediately; item-level and concept-level error notes feed the remediation loop | SRC-PAPER-168 (Hattie & Timperley 2007; CLM-0272) · SRC-PAPER-169 (Black & Wiliam 1998; CLM-0273) | The power of feedback can be positive **or negative** depending on type and manner (the abstract says so); the Academy's feedback texts are machine-authored and unreviewed by humans — see §6. |
| 6 | Interleaving | Paired-concept mixed sets after foundations are established: calibration × distribution shift, threat modeling × evaluation design, reward hacking × oversight, interpretability × causal reasoning, security controls × assurance | SRC-PAPER-170 (Rohrer & Taylor 2007; CLM-0274) · SRC-PAPER-171 (Rohrer, Dedrick & Stershic 2015; CLM-0275) | The evidence is from mathematics problem solving; the ds (0.42 immediate, 0.79 at 30 days) are specific to that study and are not transferred to AI-safety material. |
| 7 | Elaborative interrogation and self-explanation | "Why does this happen / what assumption / what would falsify it" prompts; explain-in-your-own-words boxes with essential-idea checklists, misconception checks, and a model explanation revealed only after an attempt; rubric **self-assessment** | SRC-PAPER-172 (Chi et al. 1989; CLM-0276) · SRC-PAPER-173 (Chi et al. 1994; CLM-0277) · SRC-PAPER-174 (Bisra et al. 2018; CLM-0278, g = 0.55) | The 1989 finding is observational (good students self-explain more); the 1994 study is 14 students. The meta-analytic g = 0.55 is across instructional conditions, not a prediction for this course. |
| 8 | Deliberate practice | Every error records the concept and level it diagnosed and assigns a **different** item on the same skill; the Practice Arena takes its queue from those records | SRC-PAPER-175 (Ericsson, Krampe & Tesch-Römer 1993; CLM-0279) | The framework does not show that a particular schedule produces expert performance, and the Academy does not claim it does. |
| 9 | Mastery and transfer | Progress is a level ladder (recognition → recall → application → analysis → independent transfer → research competence) with distinct-session and delayed-retrieval conditions; never time on page | SRC-PAPER-176 (Barnett & Ceci 2002; CLM-0280) · SRC-PAPER-177 (Kulik et al. 1990; CLM-0281) · SRC-PAPER-180 (CLM-0284) | "Transfer" in the ladder means a *novel problem in this app*, not far transfer to a workplace; far-transfer claims are exactly what Barnett & Ceci say are hard to support. Mastery-learning gains in the meta-analysis came with a completion-rate cost. |
| 10 | Active learning | Practice and production tasks dominate every mode; reading alone never completes a day | SRC-PAPER-178 (Chi & Wylie 2014; CLM-0282) · SRC-PAPER-179 (Freeman et al. 2014; CLM-0283) · SRC-PAPER-161 (Dunlosky et al. 2013; CLM-0266) | ICAP is a hypothesis with its authors' own caveats; the Freeman meta-analysis is undergraduate STEM. **No utility rating from Dunlosky et al. is quoted anywhere**: the ratings are in the full text, which was not read. |
| 11 | Prior knowledge and adaptation | The diagnostic places each learner against the five prerequisite domains (A–E) of the existing diagnostic and routes them to the R1–R6 refreshers; the engine serves easier items after errors and harder ones after streaks | SRC-PAPER-165 (Kalyuga 2007; CLM-0269) | The expertise-reversal review argues guidance should adapt to prior knowledge; it does not validate any particular adaptive rule. |
| 12 | Visualization | Each day carries an interactive visualization built from real data (committed artifacts, deterministic organisms, or stated toy models) with a table view for every chart | SRC-PAPER-181 (Mayer 2009, book — description only; CLM-0285) | Only the publisher's description was read; the twelve principles are cited by name, not applied as measured rules. |
| 13 | Formative assessment | Days are gated by demonstrated performance on an assessment, not by elapsed time; the Mastery Dashboard shows the evidence behind every level | SRC-PAPER-169 (Black & Wiliam 1998; CLM-0273) | A 1998 literature review; "substantial gains" are unquantified in the abstract. |

## 2. The mastery estimate — a transparent heuristic, labelled as such

For each concept the engine keeps every attempt (item, level, correct,
hint used, study session). A level counts as **established** when:

- recognition / recall: at least 2 correct unhinted attempts at that level;
- application, analysis: the same, and the attempts must fall in at least
  two different study sessions (a session is a calendar day with activity);
- independent transfer: at least 2 correct unhinted transfer-level attempts
  in different sessions, **including one at least 3 days after the concept's
  last taught day** (delayed retrieval);
- research competence: the capstone rubric self-assessed at the top band
  with the dossier exported — labelled *self-assessed*.

A level is only reported if every level below it is established — among
the rungs the concept's bank can evidence. A rung with no objective item for
the concept (on 2026-12-30: recognition for 70 of the 150 concepts, transfer
for 100; 27 concepts have all five rungs — `planning/REACHABILITY.md`,
generated) is **unmeasured**: never established, never blocking the rungs
above it, shown as — on the Mastery page. Only authoring an item at that rung
measures it. The 0–100 "mastery estimate" is the weighted evidence share at
and below the frontier rung, taken over the measured rungs: each level contributes its weight (recognition 0.10, recall
0.20, application 0.25, analysis 0.20, transfer 0.20, research 0.05)
times its clean unhinted hits over two, counted only while every rung below
it holds; nothing above a missing rung counts. So one clean recognition hit
reads 0.05, two read 0.10, and a learner with five transfer hits but no
recall evidence still reads below 0.10. The estimate is shown next to the
attempt count so nobody reads a number without its sample. This is not
item-response theory, not a calibrated score, and not a psychometrically
validated measure; it is a reproducible rule the learner can inspect in
`js/core/mastery.js` and that `academy/tests/mastery.test.mjs` pins
number for number.

## 3. The spaced-repetition schedule — a configurable default

Default ladder (days between successive successful reviews): **1, 3, 7,
14, 30**. A correct confident answer advances one step; an answer marked
uncertain or taken with a hint moves the item one step back; an incorrect
answer resets the item to the start and schedules it again within the same
session, and the concept is queued for remediation. Intervals are measured
from the learner's actual review, so two learners on the same Day 05 have
different queues. The table is editable in Settings. Cepeda et al.'s
meta-analysis (CLM-0267) is the reason it is not called optimal.

**Forms and practice.** Practice draws from the banks but never from a form
the learner has not met: a day's assessment items stay out of the Practice
Arena until that assessment is passed, and a checkpoint's items stay out
always, so a pass measures the form, not a rehearsed item. Every attempt at
an assessment after the first draws a fresh form of the same skills —
another item of the same concept for each question wherever the bank has
one — and nothing answered in an assessment or its remediation is drawn
again. The evidence here is the structure (a fixed form shown with its
answers measures recall of the answers, not the skill), not a learner study.

**A tutor, optional and outside the Academy.** A learner may paste one
address into their own AI assistant (`academy/tutor/index.html`: a bounded
guide and a manifest of the curriculum's public pages). The guide restates
this design's rules for a reader the Academy cannot verify: ask before
telling, one idea and one example and then the learner's turn, cite what was
actually read, never answer an assessment, keep examples bounded. The Tutor
page makes a handout of where the learner is — days, rungs, reviews due;
never a question, an answer or the learner's writing — and keeps a tutor's
closing notes as text. The evidence is the pedagogy the guide restates, not a
study of a tutor: none exists, and an assistant's behaviour cannot be
verified from here. Nothing is sent; the learner copies.

**Teach from the evidence the repository has.** Day 09's figure after the lab
is the compute tier's three ledgers, read rather than re-run: eight real
rates, each a count over a stated denominator with its Wilson 95% interval,
and four questions whose work is to read them — what 37 of 100 supports (the
interval includes a coin flip), what 0 of 16 supports (up to about 19%, not
"never"), which denominator a false refusal belongs to, and what BE-Reliable
is (an instrument authored in this repository, 52 pairs, not a validated
benchmark). The numbers are held to the committed ledgers by a test, so the
figure cannot drift from the evidence; the evidence for the design is the
same as for the labs — a learner who reads a real record meets its real
caveats — and no learner study of this figure exists.

## 4. What is deliberately not claimed

- That the Academy makes anyone an expert, job-ready, or a researcher.
- That 30 days covers the full curriculum in depth; Days are bounded
  sessions over 24 chapters, not a replacement for the week-based routes.
- That self-assessed rubrics equal external assessment. Free-text answers
  are **never graded by keyword matching**; the learner self-assesses
  against a rubric and sees a model explanation only after an attempt.
- That the diagnostic is a validated placement test. It is a coarse
  self-check aligned with the existing five-task diagnostic.
- That in-browser labs reproduce the ml-tier experiments. They are
  parity-checked ports of the deterministic core organisms; real-model
  results are cited from the committed artifacts, never re-simulated.

## 5. Access levels, stated truthfully (2026-12-29)

| Source | Access achieved | Notes |
|---|---|---|
| SRC-PAPER-157, -158, -159, -161, -166, -168, -173, -179, -180 | `abstract-read` (Crossref abstract field) | the Crossref "abstract" for SRC-PAPER-158 is only Science's one-sentence summary; the PubMed abstract (PMID 21252317) was read instead |
| SRC-PAPER-160 | `abstract-read` (PubMed 17694901) | |
| SRC-PAPER-162, -171, -176, -178, -169 | `abstract-read` (OpenAlex index record) | publisher pages blocked automated access (Springer 503, Elsevier bot-wall) |
| SRC-PAPER-165 | `abstract-read` (Semantic Scholar record) | |
| SRC-PAPER-167, -170, -174 | `abstract-read` (ERIC records EJ732331, EJ786797, EJ1186664) | |
| SRC-PAPER-164 (Sweller et al. 2011, book) | `metadata-only` | Crossref book record verified; no text read |
| SRC-PAPER-181 (Mayer 2009, book) | `page-inspected` (publisher description in the Crossref record) | no text of the book read |
| SRC-PAPER-163 (Sweller et al. 2019) | `abstract-read` | open access per Unpaywall, but the full text could not be fetched from this network |

**No source was read at `full-text-read` level.** Every number quoted in the
registers and in this file (g = 0.55; ds 0.42 and 0.79; 55%; about half a
letter grade; 317 experiments) is stated in the abstract that was read.

Verification discipline: title search first, DOI lookup second, the
bibliographic fields copied from the Crossref record rather than typed from
memory (this corrected four remembered records — McDaniel et al.'s page
range, Kalyuga's volume, the year and DOI of the second Chi paper, and
Renkl et al.'s DOI — before anything was registered). One candidate
(Kapler, Weston & Wiseheart 2015) was dropped because its abstract could
not be obtained. Chi et al. 1989's author list is given as the Crossref
record deposits it ('Lewis, Matthew W.'), with the discrepancy noted in the
register because the printed byline could not be checked.

## 6. Authorship

The lesson text, item banks, rubrics and this document were produced by the
repository's build agent (an LLM) under the owner's direction. Sources were
verified as described above; the owner should review item answers and
feedback before relying on them. Feedback and model explanations are only
as good as that review — a known limitation of scripted feedback
(CLM-0278's own caveat about scripted prompts applies here).
