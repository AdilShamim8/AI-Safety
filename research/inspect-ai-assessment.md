# Inspect AI — integration assessment (session 15, 2026-12-29)

**Question** (owner directive): would an optional Inspect AI integration
improve this repository's evaluation architecture?

**What was inspected** (page-inspected 2026-12-29): the Inspect AI
documentation site (architecture overview, scorers reference, tutorial)
and the GitHub repository. Inspect is the UK AI Safety Institute /
Meridian Labs open-source evaluation framework: composable Tasks
(dataset + solver + scorer), 20+ model providers including local
HuggingFace/vLLM/SGLang inference, model-graded and pattern scorers,
tamper-evident session logs with a web viewer, parallel execution and
sharding, sandboxed agent execution (Docker/K8s/Modal), and 200+
ready-made benchmark evaluations.

## The assessment

**Where Inspect is strong** — multi-provider model access at scale,
agent scaffolds (multi-turn, tool use), evaluation logistics
(parallelism, retries, log browsing), and benchmark breadth. For a
team standing up new frontier-model evaluations on hosted APIs, it is
a serious answer.

**Where this repository's needs diverge:**

1. **The measurement layer is the product here, not the harness.** The
   repo's evaluation architecture (P01/P02/P03 runners) exists to
   enforce a scientific discipline: explicit denominators with Wilson
   intervals, paired discordant ledgers, dev-only calibration with
   held-out evaluation, AURC against an oracle ceiling, Holm-corrected
   exact tests, preregistered protocols with falsifiable hypotheses,
   and the honesty ledger. Inspect's scorers emit per-sample
   correctness; they do not carry this statistical discipline, and
   importing the framework would not add it.
2. **Determinism and the offline contract.** The repo's core is
   stdlib-first by ADR-0002: CI runs 999 tests with no model
   dependencies, and every compute-tier artifact is a checksummed file
   that the offline tier re-measures byte-stably. Inspect's
   session-log orientation and dependency stack sit awkwardly inside
   that contract.
3. **The compute-tier seam already works.** Session 15's design —
   model runs EMIT `p03-calibration-cases/v1` files; the offline
   runner measures them — separates expensive model access from
   verifiable measurement. Inspect would be a second harness beside a
   seam that is already the tested boundary (pinned by the
   case-emit loader tests).
4. **No current use case needs Inspect's differentiators.** The
   repository evaluates small local models with deterministic decoding
   — single-process, CPU, no tools, no multi-turn. Parallelism,
   provider routing, and agent sandboxes solve problems this repo does
   not have today.

**What an integration would look like if the need arises** (recorded,
not built): a thin adapter exposing `model_runtime.LocalModel` as an
Inspect solver/provider for P07/P08's live-runtime tier — IF that tier
is ever executed with tool-using agents at a scale where Inspect's
sandboxing and log infrastructure earn their dependency weight. The
trigger condition is agent evaluations with untrusted model code; the
current projects' protocols do not call for it.

## Decision

**Do not integrate.** The repository's functioning evaluation
infrastructure is not duplicated (the mission's constraint), and
Inspect's strengths do not address this repository's actual
bottlenecks (statistical discipline, determinism, offline CI). The
conditional future adapter above is the recorded path if the
live-agent tier is ever funded with compute. This assessment is a
decision record, not a permanent prohibition — it should be revisited
if the repository takes on multi-turn agent evaluations.

Register entry: SRC-TOOL-002 (page-inspected 2026-12-29).
