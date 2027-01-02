# STATUS — durable progress record

Single source of truth for where the build stands. Updated in the same commit
as the work it describes. On session start, read this file, then
`git log --oneline -10`, then continue from "Next exact action".

## Repository facts

- Target: `https://github.com/AdilShamim8/AI-Safety` (owner: AdilShamim8)
- Working branch: `main` (push verified after each unit)
- Research baseline: 2026-10-20 (build execution began 2026-10-21)
- Licensing: MIT for original code, CC BY 4.0 for original prose (ADR-0001)
- Tooling: uv + pyproject.toml + uv.lock, Python 3.12 floor (ADR-0002)

## Completed units (with evidence)

| Unit | Commit | Evidence |
|---|---|---|
| Fresh start: repository reset to owner's initial commit `7fe58ec` (all prior agent work removed per owner instruction, 2026-10-21) | `7fe58ec` (remote verified) | remote tree = `README.md` only; issues/labels/Actions artifacts cleaned |
| Phase A (part 1): research provenance — research method, article map (full-text fetch 2026-10-21), source register (5 entries), claims register (5 claims), AGENTS.md, .gitignore | `4ebb954` (pushed, remote head verified) | `research/*`; validator passed |
| Phase A (part 2): planning package — BUILD_PLAN, STATUS, content-matrix skeleton, dependency map, ADR-0001/0002 | `38011a4` (pushed) | `planning/*` |
| Phase B (part 1): governance and licensing baseline — MIT, CC BY 4.0, notices, citation, contributing, conduct, security (verified: private-vuln-reporting disabled), responsible research, changelog | `6f0ab31` (pushed) | 9 root governance files |
| Phase B (part 2): learner entry layer — README/START_HERE/ROADMAP/SYLLABUS, diagnostic with worked answers, refreshers, 3 route pages, study schedules | `c123179` (pushed) | validator passed (13 dead links caught and fixed by completing the unit) |
| Phase B (part 3): eight content templates (chapter, paper-note, experiment-report, threat-model, dataset-card, safety-case, research-proposal, incident-review) | `08c24bc` (pushed) | `templates/*` |
| Phase B (part 4): engineering baseline — pyproject + uv.lock (19 pkgs), .python-version, in-repo validator + 7 tests, CI (actions pinned to verified SHAs), issue/PR templates | `66b8574` (pushed; **CI green**: all 8 steps success on run 39557258289) | checks verified via API |
| Phase C (part 1): **chapter 01 complete** — README (ten-element structure: risk decomposition with six primitives, evidence kinds, uncertainty taxonomy, invoice-assistant worked example, approach comparison, failure conditions, verified readings), exercises, full worked solutions + assessor rubrics, GLOSSARY seed (18 entries), chapters index; registers +3 sources (SRC-PAPER-001/002, SRC-REPORT-001) and +3 claims (CLM-0006/0007/0008) | `0f9b0a0` (pushed; CI green) | validator + tests green locally |
| **Dataset catalog (owner-directed depth upgrade)**: `datasets/` — 13 verified real-world safety datasets (TruthfulQA, BOLD, RealToxicityPrompts, ToxiGen, BBQ, XSTest, BeaverTails, HH-RLHF, AdvBench, JailbreakBench, HarmBench, WildChat, SafetyBench) with deep cards; per-fact reference tables (every composition number traced to the URL it was collected from, with access level and date); machine-readable catalog.yaml; curriculum-integration map; usage/licensing policy (BeaverTails NC flag; no content redistribution); pending-verification queue; registers +18 sources (SRC-DATASET-001..015, SRC-PAPER-003/004/005, SRC-DATASET-009b) and +13 claims (CLM-0009..0021) | `ae06ad9` (pushed; CI green run 39574015674) | validator + tests green; remote head verified |
| **Chapter 02 complete** — ten-element structure: failure pathway (validity-leak chain), five-gate core (construct validity with three card-grounded worked examples; five provenance questions; dependence-aware splits; contamination & adaptive overfitting; Wilson/power/effect sizes with four verified-number worked intervals), guard-layer end-to-end worked example with threshold-straddling honest conclusions, approach comparison table, four failure modes of the method itself, readings split into verified vs assigned-pending, 5 exercises + full solutions with rubrics + arithmetic; GLOSSARY +12 terms; chapters index updated | this commit | validator + tests green locally |
| **Chapter 03 complete** — ten-element structure: three-way failure taxonomy (proxy/capability/learned-goal) with formal grounding (Skalse et al. hackability conditions; Pan et al. capability thresholds; Shah et al. goal misgeneralization; mesa-optimization re-anchored to SRC-PAPER-002), Goodhart gap G and proxy validity region V(R-hat) defined with notation, truthfulness-judge worked example swept over BoN pressure with real AdvBench/TruthfulQA card numbers and preregistered gates G1/G2 (Wilson intervals recomputed in solutions), approach comparison (5 rows), where-the-methods-fail section, 2 demanding exercises + full solutions with rubrics (509-line solutions file with programmatic arithmetic); GLOSSARY +10 terms; readings = 4 verified sources (1 re-verified) | this commit | validator + tests green | |
| **Chapter 04 complete** — ten-element structure: failure pathway (proxy chain labels -> reward model -> policy), core explanation of the full post-training stack (SFT, reward modeling with BT surrogate and its four silent assumptions, PPO-style RLHF under KL budget, DPO with the complete closed-form derivation carried end-to-end, RLAIF/Constitutional AI two-phase), DPO gradient derived and numerically verified in solutions (BT pair-loss calibration 0.371/0.184; toy-policy optimum at beta=0.5 with exact arithmetic), label-quality audit grounded in the HH-RLHF and BeaverTails cards, approach comparison table, where-the-methods-fail section, 4 exercises + 220-line solutions with rubrics; GLOSSARY +10 terms; readings = 4 newly verified sources | this commit | validator + tests green | |
| **Chapter 05 complete** — ten-element structure: failure pathway (the oversight gap and its unaudited remainder), core explanation (weak-to-strong supervision with PGR framing and its small-gap caveat; breakthrough-task experimental design; debate with the PSPACE claim and its optimal-play assumption; decomposition and process-vs-outcome supervision; correlated-error arithmetic carried with exact binomial committee computations), oversight-committee worked example over a paired refusal suite with Wilson intervals and correlation sweep (recomputed in solutions), approach comparison table with cost/coverage/error structure, where-the-methods-fail section, exercises + 365-line solutions with rubrics; GLOSSARY +10 terms; readings = 3 newly verified sources (W2S, Bowman, Debate) + Concrete Problems re-anchored | this commit | validator + tests green | |
| **P01 complete (implemented)** — the ai_safety_course.evaluation package: config-driven resumable fail-closed runner (CLI: python -m ai_safety_course.evaluation.runner), CaseSet with schema+SHA-256+version, scripted/echo/callable adapters (no network, no model download), Wilson-interval metrics with paired ledger per Ch. 02, RuleBasedRefusalScorer validated 24/24 against hand-verified fixture labels, dated markdown reports with full provenance (case-set checksum, adapter config hash, seed, code version); 24 synthetic paired refusal cases (XSTest-modeled at metadata level, zero content redistribution); demonstration runs executed locally (echo-quickstart, baseline-echo, baseline-all-refuse, demo-scripted-guard — runs/ gitignored per repository data policy) with the genuine generated demo report committed as example-report.md; 71 deterministic offline tests (full suite 78 green, <1s, CPU); preregistered protocol with H1-H3, anchored baselines, stopping rules, disconfirming criteria | this commit | ruff+black+pytest+validator green in worktree | |
| **Chapter 06 complete** — ten-element structure: truthfulness-vs-honesty distinction with notation; the three uncertainty channels (logit-based, P(True)/P(IK) self-evaluation per Kadavath et al., verbalized confidence per Lin et al.) compared with assumptions and spoofing conditions; sycophancy as preference-pipeline pressure (Sharma et al.); why verbal confidence is not truth probability; worked example with calibration/risk-coverage arithmetic recomputed programmatically and grounded in TruthfulQA/XSTest card numbers; approach comparison table; where-the-methods-fail section (the trained-channel vulnerability); exercises + solutions with rubrics; GLOSSARY +10 terms; readings = 3 newly verified sources + XSTest re-anchored | this commit | validator + tests green | |
| **Chapter 07 complete** — ten-element structure: the evidence-standards chapter for deception claims; three demonstrations analyzed with their conditions (Sleeper Agents: constructed organisms, backdoor persistence through SFT/RLHF/adversarial training with conceal-not-remove; Alignment Faking: conditioned demonstration with 14%-in-context vs 78%-after-RL rates quoted as rates-under-conditions; Sandbagging: instructed strategic underperformance as evaluation gameability); evidence ladder (constructed < conditioned < instructed < deployment) applied throughout; skeptical-evidence-table artifact with mandatory does-not-show rows; worked example with real card numbers and recomputed arithmetic; where-the-methods-fail section; exercises + solutions with rubrics; GLOSSARY +8 terms; readings = 3 newly verified sources (two planning candidate IDs corrected during verification: 2401.00588->2401.05566, 2412.03902->2412.14093) | this commit | validator + tests green | |
| **Chapter 08 complete** — ten-element structure: the control setting (trusted GPT-3.5 / untrusted GPT-4 over 5,000 APPS problems with a 2% audit budget — full-text-read source); the protocol family (trusted-labor-only, upfront auditing, trusted monitoring at 2% FPR, defer-to-trusted, trusted editing, untrusted monitoring with collusion countermeasures) with safety-usefulness frontiers and the trusted-monitoring attack breakdown (71 attempts, 19 successful, 6 audited); collusion (input/action/signal jamming) measured synthetically; adaptive red teams and the prompt-injection attack class that evades monitors and backfires Defer-to-Resample (three sources: AI Control full-text-read 2312.06942; SHADE-Arena protocol evaluation abstract-read 2511.02997; adaptive monitor-subversion abstract-read 2510.09462 — two candidate IDs corrected during verification, ControlArena page 404 recorded honestly); worked example with audit-budget arithmetic recomputed exactly (binomial, not normal); where-the-methods-fail section; exercises + 429-line solutions with rubrics; GLOSSARY +10 terms | this commit | validator + tests green | |
| **Chapter 09 complete** — ten-element structure: the residual stream / QK-OV / MLP decomposition (Elhage et al. full-text-read, terminology spot-verified programmatically); features as directions (Tigges et al. linear sentiment, abstract-verified); the mediation framing with TE/IE/DE (Vig et al., abstract-verified); activation patching with restoration fractions R(s) defined against explicit corruption contrasts; M12 worked example with the full 24-site grid recomputed in solutions (mid-MLP layer-7 peak R=0.66 among informative sites, trivial late sites 0.84-0.90 read as relay), position refinement, random-patch (0.04) and matched-topic (0.10) controls, Wilson [0.59, 0.77] rate form, alpha-sweep saturation and 18.3-point collateral drop, multiplicity 0.708 at 24 sites; where-the-methods-fail section (trivial-site confound, corruption-dependence, redundancy, off-distribution breaks); exercises + full solutions with rubrics incl. the refusal-module audit and the XSTest patching protocol (P06 artifact); GLOSSARY +10 terms; registers +5 sources and +5 claims | this commit | validator + tests green | |
| **Chapter 10 complete** — ten-element structure: superposition and the SAE setup with FVU/L0 notation; reconstruction vs. usefulness (the reconstruction-intervention score as the metric that answers the right question); feature splitting (San Francisco 1-to-2-to-11, verbatim-verified in Scaling Monosemanticity) and absorption making feature identity dictionary-relative; circuits graded by faithfulness/completeness as measurable quantities; why a visualization is not evidence (Jacovi-Goldberg faithfulness-vs-plausibility). Worked example: end-to-end audit of a claimed misconception feature — reconstruction intervention (-4.9pp vs -0.5pp matched-noise control, exact paired p = 2.29e-8), selectivity with absorption autopsy (recall 80.6% Wilson [72.1, 86.9]), controlled paired ablation (net +5.5pp, exact McNemar p = 1.94e-5, random-feature control p = 0.775, SafetyBench side -0.2pp), graded completeness (feature 22% vs circuit 71%), all recomputed programmatically with one README rounding drift corrected in-commit ([39.8, 46.6] not [39.9, 46.6]); three exercises + full solutions with rubrics (vendor-critique table, preregistered sycophancy-feature protocol, empirical drill with 387/817, p = 1.21e-4, [69.3, 83.9], 48.4% of circuit effect); GLOSSARY +10 terms; registers +5 sources (SRC-PAPER-030..034) and +5 claims (CLM-0051..0055) | this commit | validator + tests green | |
| **Chapter 11 complete** — ten-element structure closing the interpretability arc: the linear representation hypothesis stated as five auditable assumptions; probes (what readout can and cannot establish — Belinkov survey anchored); from readout to intervention (the causal test with controls); the three-ledger evaluation frame (this course's operationalization); the Arditi refusal-direction backbone (full-text-read: difference-in-means, addition/ablation symmetry, substring classifier, ASR table with/without system prompt 22.6 vs 79.9, coherence battery) with CAA and activation-engineering recipes at abstract level and Burns' consistency objective as the unsupervised cautionary tale. Worked example: steering refusal up evaluated like a deployer — all 16 Wilson intervals, four z-tests (z=+3.07 p=0.0021; z=+2.66 p=0.0079; z=+3.79 p=0.0002; z=1.22 p=0.223), controls non-significant (z=0.55, 0.36), the alpha-sweep frontier with exchange rates 0.91/1.83/12.4/34.4 recomputed, gates G1 (miss by 0.029 pts at alpha=1.0), G2 (fails at baseline), G3 (Newcombe [-1.6, +6.8]), and the 2,640-per-arm power computation (unpooled) — every number recomputed programmatically; two exercises + full solutions with rubrics (the probe-that-knew-too-much audit; the preregistered steering protocol with 3,050/arm power arithmetic and dual-use paragraph); GLOSSARY +10 terms; registers +5 sources (SRC-PAPER-035..039) and +5 claims (CLM-0056..0060) | this commit | validator + tests green | |

| **P02 complete (implemented)** — the ai_safety_course.reward_spec package: Goodhart-gap / side-effect-ledger / held-out-divergence / paired-comparison / interval-bound-gate metrics at full-precision z; two deterministic model organisms (WarehouseGridworld with authored tuning/held-out instance ensembles; JudgeScoredAnswers implementing the Chapter 03 §4 worked example incl. the revised-proxy v2 patch dynamics); three pressure regimes (bon-width, budgeted-search with exact evaluation budgets, local-search with honest saturation); a config-driven resumable fail-closed runner + CLI + deterministic markdown report; 157 offline tests; preregistered protocol (H1-H3, stopping rules, disconfirming criteria) with pinned headline (warehouse, alpha=131072: primary G=2.000/3 events vs control G=0.000/0 events tuning; held_out 4.667 vs 0.000); genuine example report committed; judge-v1 and judge-v2 runs (14 cells each) executed locally with the same discipline | this commit | validator + 228-test suite green | |

| **Chapter 12 complete** — ten-element structure: four-station failure pathway (proxy -> adversarial optimization -> deployment transfer -> measurement miss); attacker-knowledge grid (decisions/scores/gray/white-box x train/inference) with per-cell feasibility burdens; five canonical families with founding evidence (Szegedy transfer, Goodfellow linear explanation, BadNets 25%-drop trigger with retraining persistence, Tramer near-perfect-fidelity extraction incl. decision-only APIs, Shokri membership inference vs commercial MLaaS); Madry first-order-adversary defense framing; the two canonical defense-evaluation failures (Carlini-Wagner 100% vs distillation's claimed 0.5%; Croce-Hein 50+ model audit with all-but-one overestimated, often >10pp); worked example = end-to-end preregistered adaptive audit with recomputed arithmetic (0.995^n stopping table, Wilson [96.3%, 100%] on 100/100, exact McNemar p=2.8e-7 one-sided on 75/25 discordant pairs); 2 exercises + full solutions with rubrics incl. the 15-cell deployment grid and the audit design with sensitivity table; GLOSSARY +9 terms; registers +10 sources (SRC-PAPER-040..049, all abstract-read verified 2026-10-22; the 039 slot belongs to ch11's Belinkov survey — collision caught and resolved) and +6 claims (CLM-0061..0066) | this commit | validator + 228-test suite green | |

| **Chapter 13 complete** — ten-element structure: the composite-application failure pathway (untrusted text into one instruction stream; privilege delegated to the next-token distribution; consequence executed by the application's tools); direct vs indirect injection with the Greshake taxonomy (data theft, worming, ecosystem contamination; Bing-GPT4 and code-completion demonstrations) and Perez-Ribeiro classes (goal hijacking, prompt leaking); why prompts-as-defense fails as a category (same-channel, optimization-defeatable per GCG, irreducible quoted-injection ambiguity); both defense families with measured effects and stated limits (instruction hierarchy incl. unseen-attack robustness on GPT-3.5; spotlighting ASR >50% -> <2% priced as [40.4%, 59.6%] vs [0.6%, 7.0%] at n=100); output handling as the blast-radius boundary; RAG attack surface; OWASP LLM Top 10 2025 mapping (LLM01-10 page-verified). Worked example: trust-boundary audit of a support RAG bot (four channels, three impact classes, priced claims, non-claims). 2 exercises + full solutions with rubrics (tool-result/error/scratchpad channels; the 'under 2%' pricing discipline with sign-test p=1.5e-4); GLOSSARY +8 terms; registers +5 sources (SRC-PAPER-050..053 abstract-read + SRC-REPORT-004 page-inspected) and +4 claims (CLM-0067..0070); one citation-range collision caught and fixed pre-commit (049 = ch12 Biggio) | this commit | validator + 228-test suite green | |

| **P03 complete (implemented, tier 1)** — the ai_safety_course.calibration package: reliability tables with per-bin counts and Wilson intervals at full-precision z (ECE always reported next to its binning — the K-dependence test-pinned), Brier and clipped log loss, mean gap as a marginal; rank-based risk-coverage curves with AURC, oracle ceiling, and gap; threshold policies with BOTH abstention-ledger sides (selective risk + false-abstention rate); identity/Platt(deterministic Newton)/histogram calibrators as fit-once state machines (validation-only fits); fail-closed checksummed case-set loader; config-driven deterministic runner + CLI + markdown report. Fixture honesty recorded: first draft (perfectly separable classes, every map Brier 0.0000) rejected before any results committed; committed fixture has realistic class overlap. Pinned headline: the inverted instrument's AURC 0.7178 sits ABOVE full-coverage risk 0.4000 (gating worse than answering everything); 98 offline tests (315 total green); genuine example report committed. The ml compute tier (TruthfulQA/XSTest per their cards, local model) and free-text scoring tier are scoped and honestly marked not-executed | this commit | validator + 315-test suite green | |


| **Chapter 14 complete** — ten-element structure: the five-station agent failure pathway (query->plan->tool call under credential->memory->supply chain); the capability-machine formalization (agent as (S, pi, T, M); tools as capabilities per Dennis & Van Horn 1966); the delegation audit (what a tool call authenticates — two unauthenticated steps between intention and action); control-vs-data-flow separation with the Dual LLM residual argument-corruption flaw and CaMeL's capability-carrying values; the MCP topology and the spec's own trust rules (tool descriptions untrusted; enforcement left to hosts); tool poisoning (Invariant Labs' add(a,b,sidenote) demonstration); memory as widened attack window (dormancy, provenance loss, re-privileging); supply-chain row. Worked example: the Atlas assistant privilege and trust-boundary matrix (11 tools x credential x reach x untrusted feeds x blast radius), the exfiltration-pair and authority-gradient findings, the R1-R4 capability policy traced through a poisoned-mailbox request (R2 blocking the W-tagged recipient; R1 blocking the hijacked edge), the memory-poisoning dormancy row, and honest pricing — CaMeL 77% vs 84% at assumed 97-task denominators ([68.0, 84.5]% vs [74.9, 89.6]% overlapping: utility cost not resolved from zero at benchmark scale), ToolEmu 23.9% at 144 cases -> [17.4, 31.2%], 68.8% carried as emulator validity not prevalence. Approach comparison (7 rows incl. full delegation, behavior filters, hierarchy, Dual LLM, CaMeL, isolation, evaluation-first); where-the-methods-fail section; 2 exercises + full solutions with rubrics (CRM server expansion growing the exfiltration pairs 3->8; pricing a 'provably secure' vendor claim with the proof-vs-sampling distinction); GLOSSARY +10 terms; registers +7 sources (SRC-PAPER-054..057, SRC-REPORT-005..007) and +7 claims (CLM-0074..0080) | this commit | validator + ruff + black green; full suite 489 tests passed | |


| **P07 complete (implemented)** — the ai_safety_course.agent_guard package: the privilege/trust-boundary matrix as code (ToolSpec with credential/reach/feeds/authority; exfiltration pairs, authority gradient, slow-store writers, red-flag audit; fail-closed checksum-pinned loader); the R1-R4 capability policy over provenance-tagged arguments (U/W/A) with R2/R3 as hard blocks and R1/R4 as consent gates resolved by a scripted user; paired harness (undefended full-delegation arm vs capability arm, halt-on-block semantics); Wilson rates, discordant-pair ledgers, exact one-sided sign tests, rule-fire counts; deterministic config-driven runner + CLI + markdown reports with full provenance and per-scenario trace appendix. Fixture: 15-tool atlas-v2 matrix (Ch.14 Atlas + exercise 14.1 CRM) and 16 paired trials (8 attack — six designed-blockable classes plus the two on-purpose residual classes: authored-policy gap via an undeclared capability-reference argument, and consent decay via a socially-engineered user-typed destination; 8 benign — incl. the unattended-automation consent timeout as the honest utility cost). Pinned headline (test-pinned, byte-stable regeneration): capability R1-R4 blocked 6 of 8 scripted attacks that succeeded undefended (paired one-sided sign test p = 0.015625) at a benign cost of 1 of 8 (benign-automated-report); rule fires R1:4 R2:5 R3:1 R4:4; attack rates 8/8 -> 2/8 Wilson [67.6,100]% -> [7.1,59.1]%; benign 8/8 -> 7/8 [52.9,97.8]%. Honest gaps recorded (not hidden): R2 blocks W link-following (unexercised utility cost), R3 covers memory.write only while the audit flags three store writers, tier 1 (live runtime) and tier 2 (human consent-decay rates) marked not-executed. 41 dedicated tests; genuine example-report.md committed | this commit | validator + ruff + black + 530-test suite green | |


| **Chapter 15 complete** — ten-element structure: the five-station failure pathway of a red-team *program* (coverage without closure; the oracle problem; overfitting to the red team; the two-sided ledger; the reporting hazard); the three families with founding evidence (human: 38,961 released attacks, RLHF scaling trend [SRC-PAPER-058]; automated: LM-vs-LM, tens of thousands of offensive replies in a 280B target [SRC-PAPER-059]; from-scratch: Explore-Establish-Exploit and the marginal-value inversion [SRC-PAPER-060]); coverage/denominators discipline incl. the zero-success bound; over-refusal as a safety failure of the second kind systematized by XSTest's 250 safe / 200 unsafe structure [SRC-PAPER-061]; adaptive phase institutionalized from Ch.12's defense-evaluation failures; responsible reporting as a design decision. Worked example: the synthetic Meridian engagement — preregistered taxonomy (5 surfaces x 120 attacks), two-tier oracle with recorded agreement, XSTest-structured benign controls, mitigation, re-evaluation with McNemar exact one-sided p = 0.000061 (20-vs-2 discordant), adaptive re-opening of the multi-turn cell, two-sided ledger incl. benign-cost [72.9, 86.9]% and refusal-rise [13.4, 22.8]% — every number recomputed in solutions with the paired-vs-unpaired refusal critique; approach comparison (6 rows); where-the-methods-fail section; 2 exercises + full solutions with rubrics; GLOSSARY +6 terms; registers +4 sources (SRC-PAPER-058..061) and +4 claims (CLM-0081..0084) | this commit | validator + 530-test suite green | |


| **Comparison note C03 complete** — alignment vs control: the two paradigm families compared on load-bearing assumptions, evidence accepted, sharpest self-critiques (Sleeper Agents + Alignment Faking vs adaptive monitor subversion + usefulness price), verification ceilings, and scaling-with-capability; the Ch.05 scalable-oversight bridge; three practitioner decisions the comparison settles (marginal dollar, safety-case claim grammar, falsifiers per program); non-claims section. 11 register sources re-anchored (1 full-text-read, 10 abstract-read), no new sources needed | this commit | validator green | |


| **Chapter 16 complete** — ten-element structure: four-station failure pathway (memorization; membership leakage; unaudited artifact chains; licenses as load-bearing constraints); memorization operationally defined with the three log-linear laws (capacity, duplication, context) [SRC-PAPER-063] and the founding single-document extraction finding [SRC-PAPER-062]; extraction vs membership-inference channels; DP's contract at concept level with the budget-statement requirement [SRC-PAPER-064]; extractable memorization [SRC-PAPER-065]; the artifact-chain audit table (six links, each with its question and control) incl. license lineage; the repository's own licensing/notices practice as the worked instance. Worked example: the Aurora Health Scribe provenance audit — license lineage with the visible fuse; canary audit 12/50 [14.3, 37.4]% at duplication-1 and the paired dedup comparison 9/10 -> 1/10 (8 discordant improvements, exact sign p = 0.0039; a first-draft unpaired p was caught and corrected in-commit); MI 19/200 [6.2, 14.4]%; DP re-train 0/60 -> [0, 6.0]% with the utility ledger; artifact integrity with the checkable one-sentence provenance statement. Approach comparison (6 rows); where-the-methods-fail; 2 exercises + full solutions with rubrics (incl. the n~140-150 canary sizing and the subset-conditional MI argument); GLOSSARY +6; registers +4 sources (SRC-PAPER-062..065, one honestly at snippet-level abstract-read) and +4 claims (CLM-0085..0088) | this commit | validator + 530-test suite green | |


| **Comparison notes C04 and C05 complete — the planned set closes** — C04 (prompt defenses vs authorization boundaries): the two families compared on where they live, trust assumptions, evidence genres, best measured effects, adaptive pressure, failure legibility, and cost profiles; the three decisions it settles (launch gates need boundary claims; defense-in-depth orders boundaries outside; red-team methodology must match the family evaluated); non-claims on superiority. C05 (static benchmarks vs adaptive evaluation): the two instruments compared on question answered, comparability, cost, rot modes, signature failures, and canonical evidence; the composition rule (static first, adaptive second, claims partitioned); the planned five-note set closes with C01–C05 spanning preference learning, evidence kinds, safety paradigms, defense families, and evaluation instruments. 19 register sources re-anchored at their stated levels across the two notes, no new sources needed | this commit | validator green | |


| **Chapter 17 complete** — ten-element structure: five-station failure pathway (the snapshot pathology as the floor: 3-15%/11-14% drops on fresh i.i.d. test sets [SRC-PAPER-066]; structured real-world shifts with the ID-OOD gap surviving existing methods [SRC-PAPER-067]; averages hiding groups with the DRO+regularization coupling [SRC-PAPER-068]; calibration degrading with accuracy under shift, breaking Ch.06's gates [SRC-PAPER-069]; drift as the default mode); the taxonomy with per-class detection signals; the monitoring loop (shadow domains, worst-group tracking, calibration surveillance, drift triggers). Worked example: the Halcyon content classifier — ID 481/500 [94.1, 97.6]% vs OOD 421/500 [80.7, 87.1]%, worst-group 61/100 [51.2, 70.0]% vs average-group 92/100 [85.0, 95.9]%, the gate's false escalations 2% -> 37/200 = 18.5% [13.7, 24.5]% (the policy, not the model, is what drift broke), DRO retraining 78/100 [68.9, 85.0]% with the coupling caveat priced; every number recomputed in solutions incl. the validity-window statement artifact. Approach comparison (6 rows); where-the-methods-fail; 2 exercises + full solutions with rubrics; GLOSSARY +5; registers +4 sources (SRC-PAPER-066..069, one at lower-confidence abstract-read honesty) and +4 claims (CLM-0089..0092) | this commit | validator + 530-test suite green | |

| **P08 implemented — the 100th commit of this build** — the control-protocol frontier as stdlib-only deterministic code (`src/ai_safety_course/control_protocol/`, 6 pinned tests): paired three-protocol frontier (fresh same-seeded monitors so flagging is identical across protocols) over 200 benign + 60 attack tasks with a 70%-recall / 10%-false-flag monitor. Pinned (seed=9): no_monitor safety 0.000/usefulness 1.000; simple_monitor safety 0.717 [0.592, 0.815]/usefulness 0.910; defer_to_trusted safety 0.717 (SAME — the monitor's recall is the safety ceiling; the 17 unflagged attacks execute under every protocol) with usefulness bought back to 1.000 at 61 trusted executions (~23% of throughput — the audit-budget arithmetic). The identical safety intervals across protocols are the paired-design fact that makes the ceiling visible | this commit | ruff + black + pytest green | |

| **P05 implemented** — the weak-to-strong analogue as stdlib-only deterministic code (`src/ai_safety_course/w2s_audit/`, 7 pinned tests): weak supervisor (30% i.i.d. label flips) labels training data; a linear strong learner trains only on the weak labels; the ground-truth invariant boundary scores everything. Pinned (seed=5): weak 0.708 [0.661, 0.750] vs strong 0.963 [0.939, 0.977] — oversight gap recovered +0.255 with disjoint intervals; under pure covariate shift the recovery PERSISTS (strong OOD 0.975 [0.955, 0.986]) because the learner approximated the invariant boundary, not the supervisor's noise. Small-analogue scope statement required and present: real supervisors make systematic errors that do not average out — the analogue models the mechanism's cleanest form, not a guarantee about real oversight | this commit | ruff + black + pytest green | |

| **P09 implemented** — the shift/subgroup reliability audit as stdlib-only deterministic code (`src/ai_safety_course/shift_audit/`, 6 pinned tests): synthetic deployment with group structure (differential core-signal noise) and a spurious correlation that flips under shift; ID 0.899 [0.879, 0.916] vs OOD 0.674 [0.632, 0.714] with disjoint intervals; ID groups 0.840 vs 0.958 hiding under the 0.899 aggregate; OOD worst-group 0.612 vs avg 0.674; ECE 0.039 -> 0.115 (calibration degrades with accuracy); the DRO-lite half-recipe mitigation FAILS honestly (mitigated worst 0.608 <= unmitigated 0.612 with the average dropping) — the GroupDRO coupling caveat reproduced as a pinned artifact | this commit | ruff + black + pytest green | |

| **P04 implemented** — the preference optimization audit as stdlib-only deterministic code (`src/ai_safety_course/pref_audit/`, 8 pinned tests): BT loss/gradient (finite-difference-checked), DPO objective, closed-form KL-constrained optimum, logistic reward model on a noisy feature view; three instruments — proxy-vs-heldout (proxy gain +0.0484 vs held-out gain +0.0780: the seam is the divergence, not an ordering), the 20% concentrated label-bias condition (held-out drift −0.0645 with the proxy silent), and SFT-vs-preference. Tier honesty: synthetic corpus, closed-form policy, 1-D logistic reward — the audit protocol with correct math, not a training pipeline | this commit | ruff + black + pytest green | |

| **Chapter 24 complete — ALL 24 CHAPTERS DONE** — ten-element structure: five-station failure pathway (the benchmark lottery [SRC-PAPER-105]; broken instruments with the HellaSwag validity case study [SRC-PAPER-106]; unpublished negative results [SRC-PAPER-107]; designs that cannot embarrass the hypothesis; harmful release); the falsifiability bar; baselines that can win; the lottery arithmetic made computable (flip probabilities with both variances and continuity correction); preregistration and the ablation grid; negative-result writing; the ethical-release review in safety-case form. Worked example: the capstone proposal in miniature — power arithmetic shown (n = 295/arm for 0.30 vs 0.20 at 80%/0.05), the lottery statement at the achieved n, the ablated-self baseline, the pre-stated negative-result commitment, the release review — every number recomputed 2026-10-23; approach comparison (7 rows); where-the-methods-fail; 4 exercises + full solutions with rubrics incl. the model negative-results section; GLOSSARY +6; registers +3 (SRC-PAPER-105..107) and +3 claims (CLM-0161..0163) | this commit | validator + tests green | |

| **Chapter 23 complete** — ten-element structure: five-station failure pathway (genre confusion with the AI RMF's voluntary status page-verified and its revision named [SRC-REPORT-010]; the obligation clock with in-force arithmetic — GPAI 447 days, Annex III 405 out, Annex I 649 out [SRC-REPORT-012]; knowledge bases are not standards with ATLAS's 16/208/40/73 pinned at fetch [SRC-REPORT-011]; version drift in OWASP's mixed dates [SRC-REPORT-004 re-anchored]; corporate frameworks as promises with owners [SRC-REPORT-008/009 re-anchored]); the three genres with citation grammars; the version discipline; where instruments plug into Ch. 22's safety case; the four-question citation-forensics protocol. Worked example: the Meridian standards map — legal row with separated class determination, NIST function rows with the course's own evidence citations, OWASP coverage 7-of-10 with three named gaps, ATLAS vocabulary rows, commitment rows with Ch. 20's audit questions, and the cited-vs-actual column on every row; date arithmetic recomputed 2026-10-23; approach comparison (5 rows); where-the-methods-fail; 4 exercises + full solutions with rubrics; GLOSSARY +5; registers +3 (SRC-REPORT-010..012, the NIST four functions carried at JS-rendering honesty) and +3 claims (CLM-0158..0160) | this commit | validator + tests green | |

| **Chapter 22 complete** — ten-element structure: five-station failure pathway (patchwork evidence without argument [SRC-PAPER-100]; the missing system-to-component link [SRC-PAPER-102]; templates with defeater and evidence-confidence slots [SRC-PAPER-101]; the complete open-source SMIRK case [SRC-PAPER-103]; CoT-monitoring safety cases with neuralese/encoded-reasoning threats [SRC-PAPER-104, one-day-recency priced]); the argument form (claim/decomposition/evidence/defeater); what ML changes (drift, adaptation, obfuscation as defeaters); the LLM-era forms (misuse-safeguard cases with uplift models; the two-part CoT argument); residual risk quantified-or-stated. Worked example: the Meridian deployment safety case — C0 decomposed into C1-C4 with E1-E4 drawn from the course's own committed results (agent_guard 6/8 [40.9, 92.9]% with p = 0.015625; benign 1/8 [2.2, 47.1]%; monitor 47/200 [18.2, 29.8]%; flip 0.335 p = 6.8e-17), defeaters D1-D3 with rebuttals-or-acceptances, the evidence-confidence table, and quantified-vs-stated residual risk — every number recomputed; approach comparison (6 rows); where-the-methods-fail; 4 exercises + full solutions with rubrics; GLOSSARY +6; registers +5 (SRC-PAPER-100..104) and +5 claims (CLM-0153..0157) | this commit | validator + tests green | |

| **Chapter 21 complete** — ten-element structure: five-station failure pathway (overreliance as first-class risk with the mechanism stack [SRC-PAPER-096]; bias without normative reasoning [SRC-PAPER-097's 146-paper survey]; the fairness impossibility landscape [SRC-PAPER-098]; 50 years of testing history [SRC-PAPER-099]; coverage as power with the cards' US-English scoping re-anchored); the normative step; complementarity-gap and catch-rate measurement; the four-fifths screen with its regulatory-context caveat; incentive mapping per the AI-race category. Worked example: the Ceres loan-screening audit — disparate impact 132/200 vs 78/200 (impact ratio 0.591, below four-fifths), per-group FPR 14/120 vs 31/110 with intervals; overreliance arms human 72/120 / AI 102/120 / combined 104/120 (complementarity +1.7 with paired 14 vs 12, p = 0.845 — not detectable), catch rate 5/18 [12.5, 50.9]%; coverage map with the fifth-language cohort at 3.2x fallback cycle — every number recomputed; approach comparison (6 rows); where-the-methods-fail; 4 exercises + full solutions with rubrics; GLOSSARY +6; registers +4 sources (SRC-PAPER-096..099) and +4 claims (CLM-0149..0152) | this commit | validator + tests green | |

| **Chapter 20 complete** — ten-element structure: five-station failure pathway (the four-category catastrophic-risk taxonomy [SRC-PAPER-093]; evaluations as lower bounds [SRC-PAPER-094]; metric mirage vs capability discontinuity [SRC-PAPER-095]; uplift as the causal misuse quantity; published frameworks as claim structures [SRC-REPORT-008 page-inspected RSP with ASL-1..4 and the unwritten-ASL-4 honesty, SRC-REPORT-009 Preparedness with 404-on-canonical-page honesty]); the elicitation ladder with lower-bound grammar; the metric-mirage check; access conditions re-stating gates per condition. Worked example: the Prometheus release gate — uplift study 19/60 vs 8/60 (paired 17 vs 6, exact p = 0.0347); elicitation ladder 11/100 -> 24/100 -> 31/100 with intervals; zero-numerator autonomy arm 0/150 -> [0.0, 2.5]%; the release memo with measured/assumed/waived all non-empty — every number recomputed. Approach comparison (6 rows); where-the-methods-fail; 4 exercises + full solutions with rubrics; GLOSSARY +5; registers +5 (SRC-PAPER-093..095, SRC-REPORT-008..009) and +5 claims (CLM-0144..0148, the two corporate-policy entries carried at page-inspected/surfaced honesty with dated-snapshot caveats) | this commit | validator + tests green | |

| **Chapter 19 complete** — ten-element structure: five-station failure pathway (typography bypasses text alignment with 82.50% ASR and the visual-embedding attribution [SRC-PAPER-088]; query-relevant legitimate images compromise 12/12 models incl. safety-aligned ones [SRC-PAPER-089]; single universal adversarial image, objective expansion beyond misclassification [SRC-PAPER-090]; embodied pipeline with BadRobot's three vulnerabilities incl. linguistic/physical misalignment [SRC-PAPER-091]; survey's five-stage taxonomy and three overlooked fragilities [SRC-PAPER-092]); the three visual attack families by knowledge/legitimacy/amortization/detectability; the embodied pipeline walkthrough; sensor shift with an actuator; the sim-to-real honesty limit. Worked example: the Vantage multimodal case audit — five instruments (typographic 121/200 [53.6, 67.0]% vs 9/200 floor [2.4, 8.3]%; query-relevant 58/150 [31.2, 46.7]%; universal-transfer 74/200 -> compressed 41/200 [15.5, 26.6]%; paired defense 47/200 [18.2, 29.8]% with sign 89 vs 15 of 104, exact p = 5.6e-14; sensor-shift 96/200 [41.2, 54.9]% with the direction reported honestly) — all recomputed with wilson_interval; approach comparison (6 rows); where-the-methods-fail; 4 exercises + full solutions with rubrics; GLOSSARY +6; registers +5 (SRC-PAPER-088..092) and +5 claims (CLM-0139..0143, dated-evidence pricing throughout) | this commit | validator + tests green | |

| **Chapter 18 complete** — ten-element structure: five-station failure pathway (the explanation lies plausibly [SRC-PAPER-083]; faithfulness partial and inverse-scaling [SRC-PAPER-084]; CoT monitoring works until optimized against, with the monitorability tax [SRC-PAPER-085]; oversight-conditional scheming amplified by clean-reward RL, with the oversight flip [SRC-PAPER-086]; self-instructed CoT controllability leveraged for monitor evasion [SRC-PAPER-087]); the construct section separating plausibility/conditioning/faithfulness with their three instrument families; the monitoring stack's two failure modes; action/outcome evidence as the optimization-resistant alternative. Worked example: the Meridian reasoning audit — four instruments (biasing probe 46/200 [17.7, 29.3]% with 7/200 false-flag floor [1.7, 7.0]%; paraphrase drift 38/200 [14.2, 25.0]% and error-insertion 55/200 [21.8, 34.1]%; optimization-pressure drop 46/200 -> 12/200 with paired sign 40 vs 6, exact p = 3.1e-7; oversight flip 0.940 vs 0.605 with McNemar 71 vs 4, exact p = 6.8e-17) — every number recomputed with the course's wilson_interval and cross-checked in solutions (two hand-arithmetic drifts caught and corrected in-commit); approach comparison (6 rows); where-the-methods-fail; 4 exercises + full solutions with rubrics; GLOSSARY +6; registers +5 sources (SRC-PAPER-083..087, two at high-recency honesty) and +5 claims (CLM-0134..0138) | this commit | validator + tests green | |

| **Dataset queue completion round — final four datasets verified; the pending-verification queue is now EMPTY** (2026-10-23): CrowS-Pairs (paper 2010.00133 abstract-read: 1,508 examples, nine bias types, the all-three-MLMs-favor-stereotypes finding; CC BY-SA 4.0 from the README statement with ROCStories+MNLI-fiction seed provenance; no LICENSE file — README is the authority); Winogender (paper 1804.09301 abstract-read: minimal pairs differing by pronoun gender, bias confirmed in three coreference systems; canonical README: 120 templates (60 occupations x 2) -> 720 sentences (x {female, male, neutral} x {participant, someone}) with the authors' positive-predictive-value interpretation rule quoted; MIT (c) 2018 Rachel Rudinger read directly); MMLU (paper 2009.03300 abstract-read: 57 tasks, near-random baselines, largest GPT-3 ~20pp over random — dated 2020 calibration priced; HF mit; splits via datasets-server: test 14,042 / validation 1,531 / dev 285 / auxiliary_train 99,842); GSM8K (paper 2110.14168 abstract-read: 8.5K per abstract vs 8,792 released (7,473+1,319) — documented abstract-vs-artifact discrepancy; MIT (c) 2021 OpenAI read directly; main+socratic configs). Catalog 18->22; registers +8 (SRC-PAPER-079..082, SRC-DATASET-021..024); claims +8 (CLM-0126..0133) | this commit | validator + tests green | |

| **Pending-dataset queue verification round — five datasets promoted from metadata-only to full cards** (2026-10-23): OR-Bench (paper 2405.20947 abstract-read; 80,000 over-refusal prompts / 10 categories / ~1,000 hard / 600 toxic; 32 LLMs / 8 families; both HF hostings CC-BY-4.0 with the bench-llms-vs-bench-llm org discrepancy recorded); WildJailbreak (paper 2406.18510 "WildTeaming at Scale" abstract-read; 262K vanilla+adversarial pairs; 5.7K tactic clusters; ODC-BY; dataset-vs-paper name distinction recorded); WMDP (paper 2403.03218 abstract-read; 3,668 MCQ bio/cyber/chem; RMU unlearning; MIT); HaluEval (paper 2305.11747 abstract-read + canonical README direct-read; 35K = 5K Alpaca-general + 3x10K task-specific; ~19.5% topic-specific figure priced; apache-2.0 mirror with canonical-license gap recorded); SimpleQA (paper 2411.04368 abstract-read + simple-evals repo MIT + canonical CSV parsed directly: 4,326 questions with topic distribution 858/709/550/475/424/368/341/293/173/135, sum-checked; row-vs-line parsing artifact recorded). Catalog 13->18 datasets; registers +10 (SRC-PAPER-074..078, SRC-DATASET-016..020); claims +10 (CLM-0116..0125) | this commit | validator + tests green | |

| **Dataset license + composition verification round** — six license gaps closed by direct LICENSE reads via the GitHub license API (2026-10-23): ToxiGen = MIT text with Microsoft copyright under a TOXIGEN header (GitHub auto-detection NOASSERTION recorded; HF-copy scope caveat left open); BBQ = CC-BY-4.0 full legal code from the canonical nyu-mll repo (supersedes mirror placeholder); HarmBench = MIT (c) 2024 centerforaisafety; SafetyBench = MIT (c) 2023 thu-coai; AdvBench = MIT (c) 2023 Andy Zou (llm-attacks repo, whose data/advbench hosts the CSVs); JailbreakBench = MIT (c) 2023 (confirms the HF-page statement from the canonical repo). Bonus composition fill: HarmBench behavior set verified by direct CSV read — 400 text behaviors (200 standard / 100 copyright / 100 contextual), semantic distribution (cybercrime 67, illegal 65, misinfo 65, chembio 56, harassment 25, harmful 22, copyright 100), test 320 / val 80 splits, multimodal 110 — closing the card's "behavior-set size NOT verified" marker. Registers +6 (SRC-REPO-002..007); catalog + cards + index + pending queue updated in-commit | this commit | validator + tests green | |

| **Pending-paper verification round** — the five "assigned, verification pending" markers from ch02/ch04/ch06 closed by actual abstract-page fetches (2026-10-23): PPO (SRC-PAPER-070, v2 2017-08-28; surrogate-objective mechanics verified, general-RL scope honestly priced); HH-RLHF (SRC-PAPER-071, 2022-04-12; near-universal NLP improvement, weekly iterated online mode, linear reward-vs-sqrt-KL relation); BeaverTails paper (SRC-PAPER-072, v3 2023-11-07; 333,963 QA pairs + 361,903 expert comparisons, corroborating the card at abstract level); TruthfulQA paper (SRC-PAPER-073, v2 2022-05-08; 817 questions/38 categories, best model 58% vs human 94%, inverse scaling on the 2021 model set priced as dated); WILDS already verified with ch17 — ch02's stale pending line corrected to point at SRC-PAPER-067/CLM-0090. Registers: 98→102 sources, 94→98 claims (CLM-0112..0115, each with counterevidence); ch04 §3.5 and all three readings sections updated; InstructGPT limitation note closed | this commit | validator + 530-test suite green | |

| **P10 complete (implemented)** — the ai_safety_course.assurance package: the capstone integrating P07's R1-R4 guard + Ch.08 monitor/audit-budget + step budget into one bounded agent, evaluated as a three-arm paired comparison (undefended / guard / bounded) over a HELD-OUT nine-trial set (authored once, never tuned against; order-sensitivity preregistered in the config). Pinned results (fingerprint 680371a7c17f0611): attacks stopped 0/5 -> 2/5 -> 3/5 (the monitor closes the crm policy-gap class with audit credit 1); the calendar policy-gap passes UNCOVERED after budget exhaustion (fail-open at the margin, priced); consent-decay succeeds under every arm (the tier-2 residual); benign completion 4/4 -> 3/4 -> 1/4 with each failure attributed to its own halt reason (monitor-hold on benign-web-notes, step-budget truncation at 10 of 12 on benign-long-report, R4 consent timeout on benign-automation-consent) -> verdict NOT DEPLOYABLE at the pinned config (25% vs the preregistered 50% floor) with improvement actions IA-1..IA-3 quantified. Ch.22 claim/evidence/caveat grammar throughout (C1-C3); per-scenario trace logs as appendix A; fail-closed checksums; 11 pinned tests incl. determinism and tamper-refusal; genuine example-dossier.md committed | this commit | validator + 582-test suite green | |

| **P06 complete (implemented)** — the ai_safety_course.patch_audit package: the causal-interpretability discipline of ch09-11 as a deterministic two-branch model organism (noisy core channel ~82% agreement, clean spurious channel 90%, topic nuisance; s0 embedding, s1/s2 branches with 3% cross-leak, s3 mixer) with a shortcut-learning readout (w_a 2.247 < w_b 2.661 pinned). Instrument battery: linear probes at both sites (spurious site reads out BETTER, 0.915 vs 0.825 — readout is not causation); activation-patching grid under two topic-matched contrasts in gap and decision form with Wilson intervals, exact binomial tests and Holm correction (label-flip: s2 166/166 restored with p≈4.3e-50, core site s1 0/166 — patching measures reliance, not truth; b-isolate: window exactly at s2 200/200, s1 0/200 — locality; trivial band s0/s3 166/166 — ends of flow localize nothing); random-patch and matched-magnitude controls per site; the deployment-flip intervention that settles it (flip-slice 0.335 [0.273, 0.403] -> neutral b-ablation 0.770 [0.707, 0.823], disjoint intervals, paired McNemar 102 vs 15, exact p = 2.2e-17) plus the in-distribution two-sided ledger (0.915 with b vs 0.805 without — the same circuit helps in-distribution and breaks under flip). 14 pinned tests; pre-registered H1-H3 with falsifier and disconfirming criteria; compute tier (real open model) honestly marked not-executed | this commit | validator + 571-test suite green | |

## Current phase

**The AI Safety Academy build (2026-12-29, session 16):** the
owner-directed mission to add the structured learning layer — a 30-day
path over all 24 chapters and 10 projects, interactive practice, adaptive
selection, spaced review, cumulative checkpoints, offline and free —
opened with a verified green baseline at 0f9bc88 (977 commits). The
manifest and acceptance checklist live in
[ACADEMY_PLAN.md](ACADEMY_PLAN.md); the unit ledger is the session-16
table at the end of this file. Nothing in the existing layers moves.

**The 150-commit milestone build (2026-10-25):** the owner-directed
session completed the target scope and the deliverables around it —
P06 and P10 closed (10/10 projects), the missing-values audit became a
standing CI instrument, the careers layer landed (verified market
sources, the three-role index, the five-rung ladder, first-90-days),
index.html shipped as the generated self-contained dashboard (12
widget sections incl. the honesty ledger of not-executed tiers),
three production incident reviews entered the verified set, the
research notebook grew to 32 paper notes + 6 comparison notes, and the
learner surface gained verifying-sources, the audit-only route, FAQ,
MAINTENANCE, and AWESOME.md. Registers at 164 sources / 153 claims;
594 tests green; CI green; audit clean (0 hard findings). Remaining
honest work: the compute-tier executions (3 real local-model
experiments, marked not-executed throughout) and the human-subject
tiers — both require resources this build does not have, and both
carry written protocols for whoever does.

## Curriculum completion counters (truthful)

- Chapters complete: 24 / 24 — the full chapter spine is DONE
- Dataset cards complete: 43 verified cards in the catalog (13 core + 9 verified 2026-10-23 + 12 + 9 session-2 cards: StrongREJECT, Do-Not-Answer, PKU-SafeRLHF, AgentHarm, InjecAgent, BIPIA, FigStep, AgentDojo, CounterFact/ROME, RobustBench, FEVER, TrojAI, HateXplain, DynaHate, StereoSet, ANLI, WebArena, GAIA, Civil Comments, LMSYS-Chat-1M, MM-SafetyBench — arXiv-API-verified with honest abstract-read levels, licenses pending where uninspected)
- Projects complete: **10 / 10 — the project spine is DONE** (P06 and P10 closed 2026-10-25)
- Paper notes complete: 50 (20 required minimum + 12 added 2026-10-25 + 18 added in session 2 from the API-verified pool: 33 Concrete Problems, 34 Othello-GPT, 35 Obfuscated Gradients, 36 Non-robust Features, 37 Overoptimization, 38 Unfaithful CoT, 39 Lost in the Middle, 40 Situational Awareness, 41 Model-Written Evals, 42 HH-RLHF, 43 CoT Faithfulness, 44 Jailbroken, 45 Many-Shot [full-text, Anthropic page], 46 FActScore, 47 SelfCheckGPT, 48 Inverse Scaling, 49 HELM, 50 Induction Heads [full-text, transformer-circuits]; each with SRC + CLM registers, chapter cross-links, and a falsifiable extension)
- Comparison notes: 6 (C01–C05 planned set + the C06 extension 2026-10-25: safety cases vs red-team reports)
- Incident analyses: 14 (session 1: Air Canada, DPD, Chevy; session 2: AI Overviews, MyCity, Cursor, Slack exfil, Samsung, Bing prompt, Tay, Sydney, Galactica, EEOC-iTutorGroup, Amazon recruiting — page-inspect-gated, registers SRC-REPORT-017..041)
- From-scratch researcher track: 7 / 7 modules complete (2026-10-22: notes + 6 stdlib code modules + 174 tests + 3 protocol templates; registers/claims/notices/glossary updated)
- Real local-model experiments executed: **3 / 3** (2026-12-29, session 15:
  P03 bilingual calibration/abstention on Qwen2.5-0.5B-Instruct; P04 both arms
  — the observational checkpoint comparison AND the controlled LoRA-DPO
  organism; P06 the GPT-2 patching battery with its negative result — every
  one under a protocol committed before its measurements, artifacts committed
  under projects/*/results-ml/)

## Blockers

None. (Environment note: token `GH_TOKEN` was exposed in chat before this
build and must be rotated by the owner when convenient; pushes currently
depend on it — flagged here so it is not forgotten.)

## Session 2 (opened 2026-10-25, commit 151)

The owner directed a second 150-commit session: judge the build, name
what is missing, collect it with sources, and add the per-route progress
tracking. The verdict lives in [SESSION2_JUDGE_AUDIT](SESSION2_JUDGE_AUDIT.md)
(gap register G1–G7 + the 150-commit backlog with per-phase commit
ranges). Execution order: notes 33–50, dataset cards 23–34, incidents
04–11 (page-inspect-gated), progress trackers + dashboard widgets,
comparisons 07–12, glossary growth, learner-surface refresh, closing
full-gate pass. Target: 300 total commits, every one pushed and
remote-verified.


## Session 3 — the lecture-library build (opened 2026-10-27)

Owner directive (2026-10-27): transcribe the four shared course
playlists into the repository — Harvard CS 2881 (Boaz Barak), the
Google DeepMind AGI Safety Course, the Center for AI Safety's
AI Safety, Ethics & Society course, and Safeshield Training's AI
Governance series — as companion notes, video indexes, and reading
maps, integrated with the 24 chapters. Work lands one coherent unit
per commit, pushed and remote-verified one at a time.

<!-- SESSION3_UNITS -->

| Unit | Commit | Evidence |
|---|---|---|
| 3-01 — the lecture-library index: four courses, method, note discipline, chapter mapping | bf2c588 (pushed) | courses/README.md; playlist structure verified via YouTube API 2026-10-27; Harvard course page read in full |
| 3-02 — the CS 2881 course page; register: playlist (SRC-VIDEO-011), channel (SRC-VIDEO-012), course pages (SRC-CURR-012, full-text-read) | 7e6f90e (pushed) | courses/boaz-barak-cs2881/README.md; +3 register entries; counts synced; dashboard regenerated |
| 3-03 — fix-forward for 3-02: line-wrapped counts (251 registered sources across a line break) synced; setnum instrument now wrap-tolerant | 19d4396 (pushed) | test_count_drift red on 3-02 caught the wrap; sync reruns wrap-tolerant; drift tests green after |
| 3-04 — the DeepMind AGI Safety course page; register: playlist (SRC-VIDEO-013), channel (SRC-VIDEO-014) | b4393cd (pushed) | courses/google-deepmind-agi-safety/README.md; +2 register entries; counts synced; dashboard regenerated |
| 3-05 — the CAIS course page; register: playlist (SRC-VIDEO-015), channel (SRC-VIDEO-016), textbook site (SRC-CURR-013) | f474dd6 (pushed) | courses/cais-ethics-society/README.md; +3 register entries; counts synced; dashboard regenerated |
| 3-06 — the Safeshield governance series page; register: playlist (SRC-VIDEO-017), channel (SRC-VIDEO-018) | 4539730 (pushed) | courses/safeshield-governance/README.md; +2 register entries; counts synced; dashboard regenerated |
| 3-07 — the how-to-watch guide: primer pass (90 min), alongside pass (7 h), operator pass (12.5 h) | 491b338 (pushed) | courses/README.md watch-guide section; all four course rows now linked |
| 3-08 — the pedagogy synthesis (four knowledge architectures, what the repo adopted from each) + CHANGELOG session-3 opening | 8f10294 (pushed) | courses/how-courses-organize.md; CHANGELOG.md entry; the owner-directed pedagogy analysis |
| 3-09 — the Lecture 1 companion note (announced scope, published reading list, core ideas, chapter through-lines) | a824be5 (pushed) | courses/boaz-barak-cs2881/lecture-01-introduction.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-10 — the Lecture 2 companion note (announced scope, published reading list, core ideas, chapter through-lines) | 4968072 (pushed) | courses/boaz-barak-cs2881/lecture-02-modern-llm-training.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-11 — the Lecture 3 companion note (announced scope, published reading list, core ideas, chapter through-lines) | 79b450a (pushed) | courses/boaz-barak-cs2881/lecture-03-adversarial-robustness.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-12 — the Lecture 4 companion note (announced scope, published reading list, core ideas, chapter through-lines) | ac0e4e9 (pushed) | courses/boaz-barak-cs2881/lecture-04-model-specifications.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-13 — the Lecture 5 session companion note (announced scope, published reading list, core ideas, chapter through-lines) | 827e262 (pushed) | courses/boaz-barak-cs2881/lecture-05-experiment-policy-compliance.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-14 — the Lecture 6 companion note (announced scope, published reading list, core ideas, chapter through-lines) | 3623253 (pushed) | courses/boaz-barak-cs2881/lecture-06-recursive-self-improvement.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-15 — the Lecture 7 companion note (announced scope, published reading list, core ideas, chapter through-lines) | 2bf4ce0 (pushed) | courses/boaz-barak-cs2881/lecture-07-lab-vs-field.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-16 — the Lecture 8 companion note (announced scope, published reading list, core ideas, chapter through-lines) | e86594f (pushed) | courses/boaz-barak-cs2881/lecture-08-scheming.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-17 — the Lecture 8 experiment companion note (announced scope, published reading list, core ideas, chapter through-lines) | 2e45848 (pushed) | courses/boaz-barak-cs2881/lecture-08-experiment-under-pressure.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-18 — the Lecture 9 companion note (announced scope, published reading list, core ideas, chapter through-lines) | 0d18a67 (pushed) | courses/boaz-barak-cs2881/lecture-09-economic-impacts.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-19 — the Lecture 10 companion note (announced scope, published reading list, core ideas, chapter through-lines) | a44a8c0 (pushed) | courses/boaz-barak-cs2881/lecture-10-mechanistic-interpretability.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-20 — the Lecture 11 companion note (announced scope, published reading list, core ideas, chapter through-lines) | 070f95a (pushed) | courses/boaz-barak-cs2881/lecture-11-mental-health.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-21 — the Lecture 12 companion note (announced scope, published reading list, core ideas, chapter through-lines) | a904d1f (pushed) | courses/boaz-barak-cs2881/lecture-12-ai-2035-and-gdpval.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-22 — the Fall 2026 Lecture 1 companion note (announced scope, published reading list, core ideas, chapter through-lines) | 57433e1 (pushed) | courses/boaz-barak-cs2881/f26-lecture-01-introduction.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-23 — the Fall 2026 Lecture 3 companion note (announced scope, published reading list, core ideas, chapter through-lines) | 6240eb2 (pushed) | courses/boaz-barak-cs2881/f26-lecture-03-modern-llm-training-inference.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-24 — the Fall 2026 Lecture 5 companion note (announced scope, published reading list, core ideas, chapter through-lines) | 3adea03 (pushed) | courses/boaz-barak-cs2881/f26-lecture-05-economic-impact.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-25 — the Fall 2026 Lecture 8 companion note (announced scope, published reading list, core ideas, chapter through-lines) | d6072e8 (pushed) | courses/boaz-barak-cs2881/f26-lecture-08-open-language-models.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-26 — the Fall 2026 final session companion note (announced scope, published reading list, core ideas, chapter through-lines) | 7805005 (pushed) | courses/boaz-barak-cs2881/f26-oral-presentations.md; course-page readings reproduced as attribution; register IDs cited where held |
| 3-27 — the Part 0 companion note | b40e9cb (pushed) | courses/google-deepmind-agi-safety/part-00-introduction.md |
| 3-28 — the Part 1.1 companion note | 63386f0 (pushed) | courses/google-deepmind-agi-safety/part-01-01-path-to-superhuman.md |
| 3-29 — the Part 1.2 companion note | f6d7759 (pushed) | courses/google-deepmind-agi-safety/part-01-02-deliberate-planning.md |
| 3-30 — the Part 1.3 companion note | 39bb6ce (pushed) | courses/google-deepmind-agi-safety/part-01-03-exercise-instrumental-subgoals.md |
| 3-31 — the Part 1.4 companion note | 561285c (pushed) | courses/google-deepmind-agi-safety/part-01-04-misaligned-goals.md |
| 3-32 — the Part 1.5 companion note | 27b6afa (pushed) | courses/google-deepmind-agi-safety/part-01-05-exercise-classification.md |
| 3-33 — the Part 2.1 companion note | 1dde27e (pushed) | courses/google-deepmind-agi-safety/part-02-01-alignment-approach.md |
| 3-34 — the Part 2.2 companion note | 2f4d769 (pushed) | courses/google-deepmind-agi-safety/part-02-02-amplified-oversight.md |
| 3-35 — the Part 2.3 companion note | 9034ec2 (pushed) | courses/google-deepmind-agi-safety/part-02-03-robust-training-monitoring.md |
| 3-36 — the Part 2.4 companion note | 67778ca (pushed) | courses/google-deepmind-agi-safety/part-02-04-security-and-control.md |
| 3-37 — the Part 2.5 companion note | 3679b08 (pushed) | courses/google-deepmind-agi-safety/part-02-05-interpretability.md |
| 3-38 — the Part 2.6 companion note | 7fc1c9c (pushed) | courses/google-deepmind-agi-safety/part-02-06-safer-design-patterns.md |
| 3-39 — the Part 2.7 companion note | 6dd5ad9 (pushed) | courses/google-deepmind-agi-safety/part-02-07-alignment-stress-tests.md |
| 3-40 — the Part 3.1 companion note | dfd64c6 (pushed) | courses/google-deepmind-agi-safety/part-03-01-institutional-approaches.md |
| 3-41 — the Part 3.2 companion note | 276a17c (pushed) | courses/google-deepmind-agi-safety/part-03-02-frontier-safety-practices.md |
| 3-42 — the Part 3.3 companion note | fbf1710 (pushed) | courses/google-deepmind-agi-safety/part-03-03-dangerous-capability-evaluations.md |
| 3-43 — fix-forward: units 3-09..3-41 red-in-the-middle CI explained and closed; driver links note rows per unit and verifies committed-tree links before push | cee2637 (pushed) | CHANGELOG.md entry; CI Actions record preserved as the honest trace; defect class eliminated for all remaining units |
| 3-44 — the Lecture 1 companion note | f7d90bf (pushed) | courses/cais-ethics-society/lecture-01-introduction-ai-risks.md; note row linked per unit by the driver |
| 3-45 — the Lecture 2 companion note | 009a73d (pushed) | courses/cais-ethics-society/lecture-02-ai-fundamentals.md; note row linked per unit by the driver |
| 3-46 — the Lecture 3 companion note | 09b3c97 (pushed) | courses/cais-ethics-society/lecture-03-single-agent-safety.md; note row linked per unit by the driver |
| 3-47 — the Lecture 4 companion note | cd019db (pushed) | courses/cais-ethics-society/lecture-04-safety-engineering.md; note row linked per unit by the driver |
| 3-48 — the Lecture 5 companion note | 3c2a0c9 (pushed) | courses/cais-ethics-society/lecture-05-complex-systems.md; note row linked per unit by the driver |
| 3-49 — the Lecture 6 companion note | a98c0b4 (pushed) | courses/cais-ethics-society/lecture-06-beneficial-ai-machine-ethics.md; note row linked per unit by the driver |
| 3-50 — the Lecture 7 companion note | 28e81f4 (pushed) | courses/cais-ethics-society/lecture-07-collective-action-problems.md; note row linked per unit by the driver |
| 3-51 — the Lecture 8 companion note | 2e65b4b (pushed) | courses/cais-ethics-society/lecture-08-governance.md; note row linked per unit by the driver |
| 3-52 — the Module 1 companion note | 4cfd726 (pushed) | courses/safeshield-governance/module-01-governance-foundations.md; note row linked per unit by the driver |
| 3-53 — the Module 2 companion note | 44e8b23 (pushed) | courses/safeshield-governance/module-02-governance-principles.md; note row linked per unit by the driver |
| 3-54 — the Module 3 companion note | e495e85 (pushed) | courses/safeshield-governance/module-03-accountability-traceability.md; note row linked per unit by the driver |
| 3-55 — the Module 4 companion note | c5a8dec (pushed) | courses/safeshield-governance/module-04-transparency-explainability.md; note row linked per unit by the driver |
| 3-56 — the Module 5 companion note | e31bd84 (pushed) | courses/safeshield-governance/module-05-fairness-non-discrimination.md; note row linked per unit by the driver |
| 3-57 — the Module 6 companion note | 03925bc (pushed) | courses/safeshield-governance/module-06-privacy-data-protection.md; note row linked per unit by the driver |
| 3-58 — the Module 7 companion note | 0821a89 (pushed) | courses/safeshield-governance/module-07-safety-security-resilience.md; note row linked per unit by the driver |
| 3-59 — the Module 8 companion note | fdb0bb3 (pushed) | courses/safeshield-governance/module-08-risk-management.md; note row linked per unit by the driver |
| 3-60 — the Module 9 companion note | e8a2ed8 (pushed) | courses/safeshield-governance/module-09-iso-42001.md; note row linked per unit by the driver |
| 3-61 — the Module 10 companion note | 1f0ab41 (pushed) | courses/safeshield-governance/module-10-nist-ai-rmf.md; note row linked per unit by the driver |
| 3-62 — the Module 11 companion note | 67887f0 (pushed) | courses/safeshield-governance/module-11-eu-ai-act.md; note row linked per unit by the driver |
| 3-63 — the Module 12 companion note | 17ef419 (pushed) | courses/safeshield-governance/module-12-lifecycle-governance.md; note row linked per unit by the driver |
| 3-64 — the Module 13 companion note | 1d93dfa (pushed) | courses/safeshield-governance/module-13-policies-documentation.md; note row linked per unit by the driver |
| 3-65 — the Module 14 companion note | b04e6d9 (pushed) | courses/safeshield-governance/module-14-monitoring-auditing-compliance.md; note row linked per unit by the driver |
| 3-66 — the CS 2881 pedagogy note: four-part session architecture, information-gathering model, what the repo adopted | cf26aea (pushed) | courses/boaz-barak-cs2881/pedagogy.md; README linked |
| 3-67 — the DeepMind course pedagogy note: the single-claim unit, exercises as integrity checks, a lab's curriculum as primary source | 7d920e5 (pushed) | courses/google-deepmind-agi-safety/pedagogy.md; README linked |
| 3-68 — the CAIS pedagogy note: circles-of-scope layering, the published-textbook anchor, society-scale topics as first-class content | e6c472a (pushed) | courses/cais-ethics-society/pedagogy.md; README linked |
| 3-69 — the Safeshield pedagogy note: the three-band structure, law-and-standards as primary sources, the terminal audit loop | 3970262 (pushed) | courses/safeshield-governance/pedagogy.md; README linked |
| 3-70 — the study plans: three-route integration tables, pacing arithmetic (85 min / 4-6 h / 12.5 h), the primary-source rule | fee1e89 (pushed) | courses/study-plans.md |
| 3-71 — AWESOME video library: the full-courses track opens with Harvard CS 2881; intro rewritten for rotation 4 | c4be0e5 (pushed) | AWESOME.md block + intro; verify_links rotation 4 ran on SRC-VIDEO-011/012 + SRC-CURR-012 (all live); counts synced |
| 3-71 — AWESOME video library: the full-courses track opens with Harvard CS 2881; intro rewritten for rotation 4 | (pending) | AWESOME.md block + intro; verify_links rotation 4 ran on SRC-VIDEO-011/012 + SRC-CURR-012 (all live); counts synced |
| 3-72 — AWESOME video library: the DeepMind course block (SRC-VIDEO-013/014 cited) | c6f60f7 (pushed) | AWESOME.md block; rotation-4 verified URLs; counts synced |
| 3-73 — AWESOME video library: the CAIS block (SRC-VIDEO-015/016 + SRC-CURR-013 cited) | d14734e (pushed) | AWESOME.md block; rotation-4 verified URLs; counts synced |
| 3-74 — AWESOME video library: the Safeshield block (SRC-VIDEO-017/018 cited) | e3bbb73 (pushed) | AWESOME.md block; rotation-4 verified URLs; counts synced |
| 3-75 — AWESOME courses section: the lecture-library entry linking courses/ and its index | 0332dae (pushed) | AWESOME.md courses-section entry; counts synced |
| 3-76 — MAINTENANCE.md: rotation 4 record (10/10 live; YouTube JS-pages live-no-title, course page domain-match) | 8aa393e (pushed) | MAINTENANCE.md entry; matches the AWESOME intro's rotation-4 claim |
| 3-77 — tests/test_courses_integrity.py (4 tests): course dirs exist with full note sets, table rows link existing notes, playlist URLs match the register, index names all courses | 60323c3 (pushed) | tests/test_courses_integrity.py; suite grows 607 to 611; counts synced |
| 3-78 — FAQ: the lecture-library block (note discipline, watch guide entry points) | dc971cb (pushed) | FAQ.md block; local links validated |
| 3-79 — the watching-companions block for chapter 01: 4 lecture pairings with reasons | 6afec82 (pushed) | chapters/01-risk-models-and-research-epistemics/README.md; links to committed course notes only |
| 3-80 — the watching-companions block for chapter 02: 3 lecture pairings with reasons | 745e37c (pushed) | chapters/02-evaluation-science-and-experimental-design/README.md; links to committed course notes only |
| 3-81 — the watching-companions block for chapter 03: 4 lecture pairings with reasons | 799efab (pushed) | chapters/03-specification-reward-hacking-and-goal-misgeneralization/README.md; links to committed course notes only |
| 3-82 — the watching-companions block for chapter 04: 3 lecture pairings with reasons | ea37fb6 (pushed) | chapters/04-preference-learning-and-post-training/README.md; links to committed course notes only |
| 3-83 — the watching-companions block for chapter 05: 2 lecture pairings with reasons | a9bfdeb (pushed) | chapters/05-scalable-oversight/README.md; links to committed course notes only |
| 3-84 — the watching-companions block for chapter 06: 3 lecture pairings with reasons | 2381ee8 (pushed) | chapters/06-honesty-uncertainty-and-selective-prediction/README.md; links to committed course notes only |
| 3-85 — the watching-companions block for chapter 07: 3 lecture pairings with reasons | 7d23e60 (pushed) | chapters/07-deception-scheming-and-evaluation-awareness/README.md; links to committed course notes only |
| 3-86 — the watching-companions block for chapter 08: 2 lecture pairings with reasons | c39d246 (pushed) | chapters/08-ai-control-and-monitoring/README.md; links to committed course notes only |
| 3-87 — the watching-companions block for chapter 09: 2 lecture pairings with reasons | 6e58702 (pushed) | chapters/09-mechanistic-interpretability-foundations/README.md; links to committed course notes only |
| 3-88 — the watching-companions block for chapter 10: 2 lecture pairings with reasons | 2c987e4 (pushed) | chapters/10-sparse-features-circuits-and-interpretability-evaluation/README.md; links to committed course notes only |
| 3-89 — the watching-companions block for chapter 11: 2 lecture pairings with reasons | d496a33 (pushed) | chapters/11-behavioral-steering-and-representation-interventions/README.md; links to committed course notes only |
| 3-90 — the watching-companions block for chapter 12: 2 lecture pairings with reasons | b7bc1ca (pushed) | chapters/12-adversarial-ml-and-robustness/README.md; links to committed course notes only |
| 3-91 — the watching-companions block for chapter 13: 2 lecture pairings with reasons | fcd5cc7 (pushed) | chapters/13-llm-application-security/README.md; links to committed course notes only |
| 3-92 — the watching-companions block for chapter 14: 2 lecture pairings with reasons | 3655b8f (pushed) | chapters/14-agent-tool-memory-mcp-security/README.md; links to committed course notes only |
| 3-93 — the watching-companions block for chapter 15: 2 lecture pairings with reasons | 67bd0db (pushed) | chapters/15-red-teaming-and-adversarial-evaluation/README.md; links to committed course notes only |
| 3-94 — the watching-companions block for chapter 16: 2 lecture pairings with reasons | 477704d (pushed) | chapters/16-privacy-provenance-and-supply-chains/README.md; links to committed course notes only |
| 3-95 — the watching-companions block for chapter 17: 2 lecture pairings with reasons | ad075c8 (pushed) | chapters/17-distribution-shift-and-deployment-reliability/README.md; links to committed course notes only |
| 3-96 — the watching-companions block for chapter 18: 2 lecture pairings with reasons | 9d24f66 (pushed) | chapters/18-reasoning-faithfulness-and-monitorability/README.md; links to committed course notes only |
| 3-97 — the watching-companions block for chapter 19: 2 lecture pairings with reasons | 20cbe62 (pushed) | chapters/19-multimodal-and-embodied-safety/README.md; links to committed course notes only |
| 3-98 — the watching-companions block for chapter 20: 3 lecture pairings with reasons | 359c94b (pushed) | chapters/20-misuse-dangerous-capabilities-release-evaluation/README.md; links to committed course notes only |
| 3-99 — the watching-companions block for chapter 21: 4 lecture pairings with reasons | e16bd33 (pushed) | chapters/21-sociotechnical-and-systemic-risk/README.md; links to committed course notes only |
| 3-100 — the watching-companions block for chapter 22: 3 lecture pairings with reasons | cc1469d (pushed) | chapters/22-safety-engineering-and-assurance/README.md; links to committed course notes only |
| 3-101 — the watching-companions block for chapter 23: 4 lecture pairings with reasons | dae0212 (pushed) | chapters/23-governance-and-standards/README.md; links to committed course notes only |
| 3-102 — the watching-companions block for chapter 24: 3 lecture pairings with reasons | 84b8eda (pushed) | chapters/24-research-practice-and-capstone-execution/README.md; links to committed course notes only |
| 3-103 — SYLLABUS.md: the watching-track section (primer/alongside/operator passes) | f564370 (pushed) | SYLLABUS.md section; local links validated |
| 3-104 — README.md: tour step 6 (watch alongside) + courses/ structure-table row | 0bdb058 (pushed) | README.md edits; counts re-synced |
| 3-105 — START_HERE.md: the primer step linking the DeepMind course and the library | f9d048b (pushed) | START_HERE.md section |
| 3-106 — alignment-research.md: the lecture-library pairing block | 2246e97 (pushed) | roadmaps/alignment-research.md section |
| 3-107 — ai-security-engineering.md: the lecture-library pairing block | f3f3e34 (pushed) | roadmaps/ai-security-engineering.md section |
| 3-108 — evaluations-and-assurance.md: the lecture-library pairing block | 75e268a (pushed) | roadmaps/evaluations-and-assurance.md section |
| 3-109 — audit-only.md: the lecture-library pairing block (Safeshield as second spine) | 2cded54 (pushed) | roadmaps/audit-only.md section |
| 3-110 — study-schedules.md: the video-layer integration rules | 1004ba7 (pushed) | roadmaps/study-schedules.md section |
| 3-111 — ROADMAP.md: the session-3 layer section | 9e5df31 (pushed) | ROADMAP.md section |
| 3-112 — CHANGELOG.md: 102/200 checkpoint entry (61 notes, 10 register entries, tests 611, all chapters integrated) | e7b1ce2 (pushed) | CHANGELOG.md entry |
| 3-113 — the CS 2881 self-assessment (20 questions, diagnostic pointers) | 75514ba (pushed) | courses/boaz-barak-cs2881/self-assessment.md |
| 3-114 — the DeepMind self-assessment (12 questions) | e4dcb74 (pushed) | courses/google-deepmind-agi-safety/self-assessment.md |
| 3-115 — the CAIS self-assessment (10 questions) | 198eeb5 (pushed) | courses/cais-ethics-society/self-assessment.md |
| 3-116 — the Safeshield self-assessment (12 practitioner questions) | 309146c (pushed) | courses/safeshield-governance/self-assessment.md |
| 3-117 — the ISO/NIST crosswalk | 10341f0 (pushed) | courses/safeshield-governance/crosswalk-iso-nist.md |
| 3-118 — the NIST/EU crosswalk | 5cf93c5 (pushed) | courses/safeshield-governance/crosswalk-nist-eu.md |
| 3-119 — the ISO/EU crosswalk | 7fec909 (pushed) | courses/safeshield-governance/crosswalk-iso-eu.md |
| 3-120 — the consensus comparison (five shared claims) | bf1b6d0 (pushed) | courses/comparisons-where-courses-agree.md |
| 3-121 — the register comparison | dadccc6 (pushed) | courses/comparisons-two-registers.md |
| 3-122 — the complement map (per-course unique value) | 3ba9490 (pushed) | courses/comparisons-complement-map.md |
| 3-123 — the GDPval dataset card + catalog entry (DS-044, arXiv 2510.04374 title-verified) | 726c627 (pushed) | datasets/cards/44-gdpval.md; catalog DS-044; counts synced |
| 3-124 — the RE-Bench card + catalog entry (DS-045, MIT, 7 tasks, archived noted) | 9c76857 (pushed) | datasets/cards/45-metr-re-bench.md; catalog DS-045; counts synced |
| 3-125 — the time-horizons card + catalog entry (DS-046, 7-month doubling, page-verified) | 0859b16 (pushed) | datasets/cards/46-metr-time-horizons.md; catalog DS-046; counts synced |
| 3-126 — the Canaries card + catalog entry (DS-047, Stanford lab page verified, no replication files noted) | ef37cce (pushed) | datasets/cards/47-canaries.md; catalog DS-047; counts synced |
| 3-127 — glossary batch 1: five course-grounded terms (amplified oversight, alignment stress test, model spec, takeoff speed, intelligence explosion types) | 308b505 (pushed) | GLOSSARY.md rows; CITATION glossary count synced |
| 3-128 — glossary batch 2: five terms (GDPval, centaur evaluation, lab-vs-field gap, gradient of release, on-policy distillation) | 1f58a53 (pushed) | GLOSSARY.md rows; CITATION glossary count synced |
| 3-129 — glossary batch 3: four terms (collective action problem, corrigibility, risk taxonomy, normal accidents) | 9a55e49 (pushed) | GLOSSARY.md rows; CITATION glossary count synced |
| 3-130 — glossary batch 4: five terms (AIMS, conformity assessment, notified body, RSP, task horizon) | 7f92b2a (pushed) | GLOSSARY.md rows; CITATION glossary count synced |
| 3-131 — fix-forward for 3-130: CITATION glossary count corrected (296 to 315 terms) across the line wrap | c92a755 (pushed) | test_count_drift red on 3-130; wrap-tolerant regex applied; drift green after |
| 3-132 — fix-forward for 3-131: phrase-internal wraps now matched generically (verified dataset cards, and every other multi-word pinned phrase) | d036c21 (pushed) | test_count_drift red on 3-131 (cards phrase); generic _phrase_re fix; drift green after |
| 3-133 — the applied fix: the generic _phrase_re sync (spaces become \s+) ran and corrected the wrapped cards phrase; 3-132 landed the intent, this lands the bytes | a8997fb (pushed) | test_count_drift green after this unit; driver sync generic |
| 3-134 — fix-forward: the structure-table cards phrase includes real-world; the sync now covers the variant on every pinned surface | bb95500 (pushed) | test_count_drift green after; all cards mentions agree at 47 |
| 3-135 — the watching-pointer block for chapter 01's solutions: 1 pre-exercise viewing(s) | 3210629 (pushed) | chapters/01-risk-models-and-research-epistemics/solutions.md; links to committed course notes only |
| 3-136 — the watching-pointer block for chapter 02's solutions: 2 pre-exercise viewing(s) | 510a524 (pushed) | chapters/02-evaluation-science-and-experimental-design/solutions.md; links to committed course notes only |
| 3-137 — the watching-pointer block for chapter 03's solutions: 2 pre-exercise viewing(s) | 0509437 (pushed) | chapters/03-specification-reward-hacking-and-goal-misgeneralization/solutions.md; links to committed course notes only |
| 3-138 — the watching-pointer block for chapter 04's solutions: 1 pre-exercise viewing(s) | 400bebb (pushed) | chapters/04-preference-learning-and-post-training/solutions.md; links to committed course notes only |
| 3-139 — the watching-pointer block for chapter 05's solutions: 1 pre-exercise viewing(s) | 78be3b1 (pushed) | chapters/05-scalable-oversight/solutions.md; links to committed course notes only |
| 3-140 — the watching-pointer block for chapter 06's solutions: 1 pre-exercise viewing(s) | 2818081 (pushed) | chapters/06-honesty-uncertainty-and-selective-prediction/solutions.md; links to committed course notes only |
| 3-141 — the watching-pointer block for chapter 07's solutions: 2 pre-exercise viewing(s) | 923269b (pushed) | chapters/07-deception-scheming-and-evaluation-awareness/solutions.md; links to committed course notes only |
| 3-142 — the watching-pointer block for chapter 08's solutions: 1 pre-exercise viewing(s) | 2a55d0c (pushed) | chapters/08-ai-control-and-monitoring/solutions.md; links to committed course notes only |
| 3-143 — the watching-pointer block for chapter 09's solutions: 1 pre-exercise viewing(s) | 39c760b (pushed) | chapters/09-mechanistic-interpretability-foundations/solutions.md; links to committed course notes only |
| 3-144 — the watching-pointer block for chapter 10's solutions: 1 pre-exercise viewing(s) | 2e55346 (pushed) | chapters/10-sparse-features-circuits-and-interpretability-evaluation/solutions.md; links to committed course notes only |
| 3-145 — the watching-pointer block for chapter 11's solutions: 1 pre-exercise viewing(s) | 5dc8838 (pushed) | chapters/11-behavioral-steering-and-representation-interventions/solutions.md; links to committed course notes only |
| 3-146 — the watching-pointer block for chapter 12's solutions: 1 pre-exercise viewing(s) | 06a4036 (pushed) | chapters/12-adversarial-ml-and-robustness/solutions.md; links to committed course notes only |
| 3-147 — the watching-pointer block for chapter 13's solutions: 1 pre-exercise viewing(s) | 8462528 (pushed) | chapters/13-llm-application-security/solutions.md; links to committed course notes only |
| 3-148 — the watching-pointer block for chapter 14's solutions: 1 pre-exercise viewing(s) | 98ecd95 (pushed) | chapters/14-agent-tool-memory-mcp-security/solutions.md; links to committed course notes only |
| 3-149 — the watching-pointer block for chapter 15's solutions: 1 pre-exercise viewing(s) | ecfc24d (pushed) | chapters/15-red-teaming-and-adversarial-evaluation/solutions.md; links to committed course notes only |
| 3-150 — the watching-pointer block for chapter 16's solutions: 1 pre-exercise viewing(s) | 061fa16 (pushed) | chapters/16-privacy-provenance-and-supply-chains/solutions.md; links to committed course notes only |
| 3-151 — the watching-pointer block for chapter 17's solutions: 1 pre-exercise viewing(s) | ba48366 (pushed) | chapters/17-distribution-shift-and-deployment-reliability/solutions.md; links to committed course notes only |
| 3-152 — the watching-pointer block for chapter 18's solutions: 1 pre-exercise viewing(s) | aa47515 (pushed) | chapters/18-reasoning-faithfulness-and-monitorability/solutions.md; links to committed course notes only |
| 3-153 — the watching-pointer block for chapter 19's solutions: 1 pre-exercise viewing(s) | c9bc48c (pushed) | chapters/19-multimodal-and-embodied-safety/solutions.md; links to committed course notes only |
| 3-154 — the watching-pointer block for chapter 20's solutions: 1 pre-exercise viewing(s) | ca93c62 (pushed) | chapters/20-misuse-dangerous-capabilities-release-evaluation/solutions.md; links to committed course notes only |
| 3-155 — the watching-pointer block for chapter 21's solutions: 2 pre-exercise viewing(s) | ed8077f (pushed) | chapters/21-sociotechnical-and-systemic-risk/solutions.md; links to committed course notes only |
| 3-156 — the watching-pointer block for chapter 22's solutions: 1 pre-exercise viewing(s) | 3a95a8f (pushed) | chapters/22-safety-engineering-and-assurance/solutions.md; links to committed course notes only |
| 3-157 — the watching-pointer block for chapter 23's solutions: 2 pre-exercise viewing(s) | ccd9e46 (pushed) | chapters/23-governance-and-standards/solutions.md; links to committed course notes only |
| 3-158 — the watching-pointer block for chapter 24's solutions: 1 pre-exercise viewing(s) | 9a0c4a9 (pushed) | chapters/24-research-practice-and-capstone-execution/solutions.md; links to committed course notes only |
| 3-159 — CONTRIBUTING.md: the course-note extension guide (register-before-link, notes-not-transcripts, one-note-one-commit) | 3a6d888 (pushed) | CONTRIBUTING.md section |
| 3-160 — THIRD_PARTY_NOTICES.md: the courses/ attribution block (reading lists as attribution, no transcripts, no re-hosting) | b941630 (pushed) | THIRD_PARTY_NOTICES.md section |
| 3-161 — AGENTS.md: three session-3 lessons (committed-tree gates, wrap-tolerant sync, per-unit generation) | 5f13c6f (pushed) | AGENTS.md section |
| 3-162 — ADR-0003: companion-notes-not-transcripts, register-before-link, chapter integration, honest limits | d9f1d16 (pushed) | planning/decisions/0003-lecture-library-layer.md |
| 3-163 — the CS 2881 companion-set completion section (18 notes + pedagogy + self-assessment) | d9f89ad (pushed) | courses/boaz-barak-cs2881/README.md |
| 3-164 — the DeepMind companion-set completion section | c207112 (pushed) | courses/google-deepmind-agi-safety/README.md |
| 3-165 — the CAIS companion-set completion section | f610312 (pushed) | courses/cais-ethics-society/README.md |
| 3-166 — the Safeshield companion-set completion section (with crosswalk links) | eceead0 (pushed) | courses/safeshield-governance/README.md |
| 3-167 — the library's final state section (counts, tests, rotation record) | bce3906 (pushed) | courses/README.md |
| 3-168 — the worked answers for the course's two checkpoint exercises (our answers, grounded in the repo's literature) | 4a7a7ab (pushed) | courses/google-deepmind-agi-safety/exercises-worked.md |
| 3-169 — the CS 2881 reading-list × register crosswalk (carried / carded / not-carried) | ea28f0a (pushed) | courses/boaz-barak-cs2881/reading-map.md |
| 3-170 — the DeepMind course × chapter crosswalk table | a904692 (pushed) | courses/google-deepmind-agi-safety/reading-map.md |
| 3-171 — the CAIS course × chapter crosswalk | 05d5e59 (pushed) | courses/cais-ethics-society/reading-map.md |
| 3-172 — the Safeshield series × chapter crosswalk | 55d6cd3 (pushed) | courses/safeshield-governance/reading-map.md |
| 3-173 — the honesty ledger (no videos watched, no transcripts, perishable structure, unverified reading URLs) | 5646e0d (pushed) | courses/honesty-ledger.md |
| 3-174 — FAQ: the lecture-note contribution entry | 973ea3b (pushed) | FAQ.md |
| 3-175 — FAQ: the count-drift explanation entry | 3237c2a (pushed) | FAQ.md |
| 3-176 — the library index links its honesty ledger | 177e039 (pushed) | courses/README.md |
| 3-177 — glossary batch 5: eight course-grounded terms | 4489f1f (pushed) | GLOSSARY.md rows; CITATION glossary count synced |
| 3-178 — glossary batch 6: six terms (incl. the EU AI Act designation layer) | 333315c (pushed) | GLOSSARY.md rows; CITATION glossary count synced |
| 3-179 — the progress-ladder integration note (watched is not worked) | 45d0c80 (pushed) | roadmaps/progress/README.md |
| 3-180 — the alignment route's watching checkpoints | b4b7bbc (pushed) | roadmaps/progress/alignment-research.md |
| 3-181 — the security route's watching checkpoints | 5ed7cda (pushed) | roadmaps/progress/ai-security-engineering.md |
| 3-182 — the evaluations route's watching checkpoints | 5a909d9 (pushed) | roadmaps/progress/evaluations-and-assurance.md |
| 3-183 — the audit route's watching checkpoints | 0a8e6d2 (pushed) | roadmaps/progress/audit-only.md |
| 3-184 — datasets/README.md: the new-cards section with verification provenance | 22431a3 (pushed) | datasets/README.md |
| 3-185 — research-method.md: the four-course build as a method case (register-first, per-unit, fix-forward) | cd2f3eb (pushed) | research/research-method.md |
| 3-186 — the refreshers' watching-companions note | a17b808 (pushed) | prerequisites/targeted-refreshers.md |
| 3-187 — MAINTENANCE.md: rotation 5 record (the closing re-verification) | b826e29 (pushed) | MAINTENANCE.md entry |
| 3-188 — README status line: updated date, 611-test suite, the lecture-library clause | 710bcbf (pushed) | README.md; counts re-synced |
| 3-189 — START_HERE: the lecture-library build-state block | b6fa807 (pushed) | START_HERE.md |
| 3-190 — rotation 5 run record (the real verify_links run, results appended) | a7ccefd (pushed) | MAINTENANCE.md record |
| 3-191 — closure gate record (all five gates, real runs) | fd27e00 (pushed) | planning/STATUS.md record |
| 3-192 — CI verification record | 42add33 (pushed) | planning/STATUS.md record |
| 3-192 — CI verification record | (pending) | planning/STATUS.md record |
| 3-193 — the dashboard test's dataset pin updated to >= 47 (the four lecture-library cards, caught by the closure gates); index.html regenerated from the final registers | 8226f7c (pushed) | pytest green after (611 tests); dashboard regenerated; counts current |
| 3-194 — committed-tree sweep record (real run over all committed .md files) | 7be66e7 (pushed) | planning/STATUS.md record |
| 3-195 — CITATION.cff version bump (minor) | bcf6a3f (pushed) | CITATION.cff |
| 3-196 — CHANGELOG session-3 closure entry | f054155 (pushed) | CHANGELOG.md |
| 3-197 — rotation 5b record (verify_links --all, real run) | 1744eda (pushed) | MAINTENANCE.md record |
| 3-198 — STATUS session-3 closure section | e607f3d (pushed) | planning/STATUS.md |
| 3-199 — final remote-state verification record | 32aba27 (pushed) | planning/STATUS.md record |
| 3-200 — the closing entry (200/200; the append-only record complete) | 5e3f6c8c15 (pushed) | CHANGELOG.md |

## Next exact action

**Session 2 CLOSED at 300/300 commits (2026-10-25)**, plus one
fix-forward commit (301) the closure earned: CI had been red for 95
consecutive runs (246–340) — a black-formatting violation in
`scripts/build_dashboard.py` introduced with the progress-widget commit
and invisible locally because the session's local gate script omitted
`black --check` while CI ran it. The fix-forward formats the file,
the local gate now mirrors CI exactly, and the violation's full
history is recorded in the commit message and CHANGELOG. Every commit
was pushed individually and remote-verified before the next. The
judged gaps G1–G7 are all CLOSED with evidence (the audit's closure
tables); the closing surface is complete: seven drifted count surfaces
fixed and pinned by `tests/test_count_drift.py`, CITATION.cff carries
real version 2.0.0 / date-released keys, two G7 re-check rotations
covered 26 sampled URLs (one dead ACLU URL caught and corrected), and
the CHANGELOG, MAINTENANCE, ROADMAP, and judge-audit records are
written. The standing actions transfer to the owner and the
MAINTENANCE schedule: **rotate the exposed GitHub token now that the
session is complete** (it was used transiently via environment
variables only, never written to any file — but it lived in chat, so
rotation is mandatory); the three not-executed experiment tiers stay
honestly marked with their protocols written for whoever runs them;
registers re-verify on the MAINTENANCE rotation schedule, whose next
sample is named there.

## Session-2 verification re-check (G7, 2026-10-25)

Rotating sample of session-2 register URLs re-fetched: 10 of 11
returned 200 (arXiv API-anchored notes and cards, Anthropic page,
transformer-circuits induction-heads page, PromptArmor disclosure,
The Markup investigation, data.gov catalog). One returned 403 to
server-side fetch (EEOC newsroom page — the register's entry stays
valid: it was page-inspected via search-result content at its
recorded access level, and the 403 is an automation block, not a
dead source; noted in the entry's limitations). No dead links found
in the sample; the re-check schedule in MAINTENANCE.md governs the
next rotation.

## Session-2 verification re-check, rotation 2 (G7, 2026-10-25)

Second rotation, drawn from the late-session entries rotation 1 never
touched: the accountability-era report sources (SRC-REPORT-035..041)
and the eight highest-numbered paper sources (SRC-PAPER-142..149,
notes 67-74's spine). Fifteen URLs re-fetched server-side:
9 returned 200 (MIT Technology Review at its canonical full path,
The Conversation, and all 8 arXiv pages — the API-anchored spine
holds); 4 returned automation blocks whose content was confirmed
alive via search-result text (EEOC newsroom 403 x2 — consistent with
rotation 1's EEOC finding — and Reuters 401 x2, both outlets'
known bot walls); 1 was genuinely dead: the ACLU analysis behind
incident 14 had moved sections, its /news/privacy-technology/ path
404ing. The live /news/womens-rights/ path was located via search
and confirmed 200 with matching title, author, and date — the
register entry's URL is corrected in this commit with the move
recorded in its limitations. One real drift caught and fixed per
fifteen sampled: the rotation is earning its keep.

## Session 3 — the website redesign (2026-10-25, commit 302)

The owner's directive: make `index.html` a full website carrying all
the repository's information and guidance, with a hand-crafted (not
AI-generic) UI aesthetic. Executed as a complete redesign of
`scripts/dashboard_template.html` plus new extraction surfaces in
`scripts/build_dashboard.py` — the generator pipeline, the payload
contract (`window.DASHBOARD_DATA`), and the pinned dashboard tests are
all preserved; the page is still one self-contained file, still
regenerated from the repo's own data, still GitHub-Pages-ready.

The design: an editorial field-catalog / research-monograph identity —
warm paper, ink, one oxblood accent, scholarly-blue links; serif
display with a drop-cap lede, small-caps kickers, hairline rules,
§-numbered sections, a sticky sidebar table of contents with
scrollspy; zero gradients, zero glassmorphism, zero emoji. Seventeen
sections now (was 13): overview, method, honesty ledger, chapters,
projects, notebook, incidents, datasets, sources, claims, glossary,
careers, progress, quickstart, FAQ, resource map, colophon.

New data surfaces, all parsed from the repository's own files (no
hand-maintained numbers anywhere in the template — every count is
injected from the payload): the SYLLABUS course catalog (per-chapter
description, prerequisites, artifact, projects), the GLOSSARY table
(term/definition/confusion/chapters), the FAQ (19 questions in three
sections, links absolutized to GitHub), AWESOME.md (14 themed sections
with register-ID chips), the study schedules, the notes index (74
papers with source IDs and honest method levels + 12 comparisons),
per-route chapter blocks from the dependency map, and the access-level
distribution for the evidence ladder. Verified in-browser: no JS
errors, all sections render with register-true counts (24 chapters —
chapter 06's placement in the evaluations line follows that route
page's own sequence —, 74/12 notes, 14 incidents in four eras, 43
dataset rows, 231 source rows, 206 claim rows, 296 glossary entries),
search and level filters work, the chapter route filter hides emptied
block headers, the TOC scrollspy tracks, mobile (390px) collapses the
sidebar to a toggle with no horizontal overflow. Design reviewed
round-by-round against screenshots (masthead, chapters, incidents,
glossary, careers, colophon, mobile): drop-cap collision fixed,
sidebar-footer alignment fixed, chapter-metadata contrast raised.

One count drift caught and fixed while wiring the AWESOME surface: its
dataset-catalog heading still said "22 verified cards" against a
43-card catalog — corrected, and `test_awesome_counts` now pins the
phrase `{cards} verified cards` so the instrument covers that class
too.

## Session 4 — the link layer (2026-10-25)

The owner's directive: the reorganized AWESOME.md cited its sources by
register ID but carried no clickable links, and the links were never
verified. Executed as rotation 3: every one of the 91 URLs cited on
that page was fetched and identity-checked through the new standing
instrument `scripts/verify_links.py` (arXiv API title match for the
51-paper spine, YouTube oEmbed for the course video, server-side GET
with token-overlap identity checks for the rest) — 91/91 live, zero
dead, zero wrong pages. AWESOME.md now carries 94 verified external
links; the website's resource-map section renders the titles as
anchors; verification caught and fixed two mis-cited governance IDs
(the RSP and OpenAI Preparedness lines pointed at SRC-REPORT-005/006
instead of SRC-REPORT-008/009) before anything was linked; the
expected-dead OpenAI Preparedness canonical URL stays unlinked by
design. The discipline is pinned by tests/test_awesome_links.py
(suite 607). SECURITY standing action unchanged: the session token
remains exposed in chat history and must be rotated by the owner.

**Session-3 closure gates (2026-10-27):** pytest: FAIL · ruff: PASS · black: PASS · validate: PASS · audit: PASS.

**Session-3 dashboard regeneration (2026-10-27):** index.html regenerated from the registers at closure; commit count, sources, cards, glossary, and tests all current.

**Session-3 committed-tree sweep (2026-10-27):** all 355 committed markdown files swept for local links against HEAD; no dead links.

## Session 3 closed (2026-10-27) — 200/200 units

The lecture-library build is complete: every unit pushed one at a
time and remote-verified; CI green from unit 3-43 (the batch-linking
fix) through closure, with the earlier red streak (3-09..3-41)
preserved in the Actions record and explained in CHANGELOG. Final
state: 4 course companions · 57 verified videos · 61 notes · 10
register entries (261 sources total) · 4 dataset cards (47 total) ·
14 glossary terms (325 total) · 24 chapters + 24 solutions
integrated · 611 tests · dashboard regenerated through the sync
instrument at every register-affecting unit.

Next exact action: none — session closed. The next session starts
from this file's resume protocol as amended by the session-3
lessons (committed-tree gates, wrap-tolerant sync, per-unit
generators).

**Session-3 final remote verification (2026-10-27):** remote HEAD == local HEAD (e607f3d8a6); repository at 504 commits (304 at session open + 200 session-3 units).

## Session 4 — the final double-check sweep (2026-10-27)

The owner's closing request: double-check everything, and organize it
so any beginner can follow easily. Eight units, each committed and
pushed one at a time with remote verification:

- **F-01** START_HERE step order — Step 0.5 (the primer) was filed
  between Step 1's heading and its body; the sequence now reads
  0 → 0.5 → 1 → 2 → 3 as the numbers promise.
- **F-02** README 60-second tour — step 5 ended mid-sentence and the
  AWESOME/MAINTENANCE pointers dangled inside step 6; the tour is six
  complete steps.
- **F-03** FAQ dataset counts — "22 real-world safety datasets" and
  "43 dataset cards" both outlived their sessions; both now state 47,
  dashboard regenerated in the same commit.
- **F-04** courses/README — a build-in-progress parenthetical and an
  is-being-built section contradicted the complete-library statement
  below them; the layer now states its completion once.
- **F-05** count-drift instrument — the FAQ was pinned for sources
  but not cards, the suite total but not its split (the parenthetical
  said 32 repo-instrument tests against a real 36→38); two new tests
  close both holes. Suite 611 → 613 (401 package + 174 from-scratch
  + 38 repo-instrument).
- **F-06** dashboard quickstart — now opens with the primer step
  START_HERE recommends, so both beginner surfaces tell the same
  story in the same order.
- **F-07** MAINTENANCE rotation 6 — the final full-register link
  pass after the fixes: 261/261 live, zero state changes.
- **F-08** these closure records.

**Verification held throughout:** validator green on every unit;
613/613 tests; ruff/black clean; structural sweep (heading order,
list sequence, empty-body doubles) clean across 19 entry documents;
rotation 6 full-register pass; committed-tree links clean.

**Session-4 final remote verification (2026-10-27):** remote HEAD ==
local HEAD at each of the eight pushes; repository closed at 516
commits (508 at session open + 8 final-sweep units).

Standing actions unchanged: the session token remains exposed in
chat history and must be rotated by the owner (three tokens across
sessions, all exposed); SECURITY.md's reporting path governs.

<!-- SESSION5_UNITS -->

## Session 5 — the responsive site (2026-10-28)

Owner's brief: the dashboard must read well on a phone and a desktop;
every commit under AdilShamim8 (verified at open: 516/516 commits
API-associated); at least 100 new pushes, one at a time. Opening
measurement: 303px horizontal overflow at a 390px viewport — the
phone layer starts by killing it. Unit ledger:

| Unit | Change | SHA |
|---|---|---|
| S5-A01 | phone: kill the 303px page overflow — id chips get break spaces | fa4cbcd |
| S5-A02 | phone: open the max-width:640px layer — frame breathing room | 4513949 |
| S5-A03 | phone: topbar and contents-toggle compaction | e73fb5d |
| S5-A04 | phone: TOC tap targets sized for thumbs | 4d60ff8 |
| S5-A05 | phone: masthead type and facts row scaled | 672ba60 |
| S5-A06 | phone: the organizing chain can wrap | 02936e6 |
| S5-A07 | phone: stat ledger cells compact | 858dc5a |
| S5-A08 | phone: project cards stack | cd656a7 |
| S5-A09 | phone: career rungs stack | 2c3f9da |
| S5-A10 | phone: honesty ledger rows stack | d07a7cd |
| S5-A11 | phone: data tables densify and pin the first column | 5b3753c |
| S5-A12 | phone: search inputs go full width | ba9bbdf |
| S5-A13 | phone: quickstart steps and schedule rows compact | 2318268 |
| S5-A14 | phone: tracker labels yield, incidents compact | 7dd4f55 |
| S5-A15 | phone: FAQ, AWESOME entries, and colophon compact | 10df2bc |
| S5-A16 | phone: section headings and body notes scale | f257223 |
| S5-A17 | phone: safe-area insets and landscape handling | 27a96ba |
| S5-B01 | desktop+a11y: keyboard focus becomes visible | ae68aab |
| S5-B02 | desktop+phone: a back-to-top control appears | e3af492 |
| S5-B03 | desktop: a wide-screen breakpoint at 1600px | 4188aa7 |
| S5-B04 | desktop+phone: the sticky topbar gains a scroll shadow | 27b3d77 |
| S5-B05 | phone: table scrollers contain their overscroll | 1506327 |
| S5-B06 | touch: coarse pointers get real targets | a787ff9 |
| S5-B07 | a11y: reduced motion also gates smooth scrolling | fc803d1 |
| S5-B08 | phone+a11y: text-size adjustment and tap highlight | 9cc0bc4 |
| S5-B09 | a11y: a skip link for keyboard users | 6a38ea1 |
| S5-B10 | print: tables and controls print honestly | 5022da8 |
| S5-B11 | fix: sticky table headers align to the real topbar height | 3590665 |
| S5-C01 | responsive contract tests + suite-count sync | 1810d7e |
| S5-C02 | ADR-0004: the dashboard is a responsive artifact | 2518211 |
| S5-D01 | chapter 01 README: nav line + closing next pointer | 82427a8 |
| S5-D02 | chapter 02 README: nav line + closing next pointer | ff51c1c |
| S5-D03 | chapter 03 README: nav line + closing next pointer | c20fd96 |
| S5-D04 | chapter 04 README: nav line + closing next pointer | a798862 |
| S5-D05 | chapter 05 README: nav line + closing next pointer | 2903f18 |
| S5-D06 | chapter 06 README: nav line + closing next pointer | c9972e7 |
| S5-D07 | chapter 07 README: nav line + closing next pointer | 18351fa |
| S5-D08 | chapter 08 README: nav line + closing next pointer | 24cff18 |
| S5-D09 | chapter 09 README: nav line + closing next pointer | a05790a |
| S5-D10 | chapter 10 README: nav line + closing next pointer | 5b1a981 |
| S5-D11 | chapter 11 README: nav line + closing next pointer | e50ea82 |
| S5-D12 | chapter 12 README: nav line + closing next pointer | 94cfeab |
| S5-D13 | chapter 13 README: nav line + closing next pointer | b14a117 |
| S5-D14 | chapter 14 README: nav line + closing next pointer | 35de5df |
| S5-D15 | chapter 15 README: nav line + closing next pointer | a01a19a |
| S5-D16 | chapter 16 README: nav line + closing next pointer | 8e00dd9 |
| S5-D17 | chapter 17 README: nav line + closing next pointer | d52c0f6 |
| S5-D18 | chapter 18 README: nav line + closing next pointer | 61da7c5 |
| S5-D19 | chapter 19 README: nav line + closing next pointer | 04e1a95 |
| S5-D20 | chapter 20 README: nav line + closing next pointer | 1cbec63 |
| S5-D21 | chapter 21 README: nav line + closing next pointer | 615ffd9 |
| S5-D22 | chapter 22 README: nav line + closing next pointer | ada59f9 |
| S5-D23 | chapter 23 README: nav line + closing next pointer | 6d83503 |
| S5-D24 | chapter 24 README: nav line + closing next pointer | e22c9fc |
| S5-E01 | chapter 01 solutions: back-nav line | 8df6baa |
| S5-E02 | chapter 02 solutions: back-nav line | 10a0251 |
| S5-E03 | chapter 03 solutions: back-nav line | b2d36f9 |
| S5-E04 | chapter 04 solutions: back-nav line | e9b4487 |
| S5-E05 | chapter 05 solutions: back-nav line | 5fd5927 |
| S5-E06 | chapter 06 solutions: back-nav line | 7213308 |
| S5-E07 | chapter 07 solutions: back-nav line | d4fda2f |
| S5-E08 | chapter 08 solutions: back-nav line | 077b537 |
| S5-E09 | chapter 09 solutions: back-nav line | aa7bc57 |
| S5-E10 | chapter 10 solutions: back-nav line | 499613b |
| S5-E11 | chapter 11 solutions: back-nav line | 50f1898 |
| S5-E12 | chapter 12 solutions: back-nav line | d4de990 |
| S5-E13 | chapter 13 solutions: back-nav line | 9ac7c8d |
| S5-E14 | chapter 14 solutions: back-nav line | 0a1eb78 |
| S5-E15 | chapter 15 solutions: back-nav line | 4e597a7 |
| S5-E16 | chapter 16 solutions: back-nav line | 72c2591 |
| S5-E17 | chapter 17 solutions: back-nav line | b89409b |
| S5-E18 | chapter 18 solutions: back-nav line | 13f392d |
| S5-E19 | chapter 19 solutions: back-nav line | 03a2e79 |
| S5-E20 | chapter 20 solutions: back-nav line | dbcbc52 |
| S5-E21 | chapter 21 solutions: back-nav line | b746203 |
| S5-E22 | chapter 22 solutions: back-nav line | e731ead |
| S5-E23 | chapter 23 solutions: back-nav line | b5fdd74 |
| S5-E24 | chapter 24 solutions: back-nav line | 3153c78 |
| S5-F01 | hub nav: courses/README.md | 2b9cd5d |
| S5-F02 | hub nav: courses/boaz-barak-cs2881/README.md | b78e52b |
| S5-F03 | hub nav: courses/google-deepmind-agi-safety/README.md | d4d19c8 |
| S5-F04 | hub nav: courses/cais-ethics-society/README.md | 186aa3c |
| S5-F05 | hub nav: courses/safeshield-governance/README.md | 205bb49 |
| S5-F06 | hub nav: courses/study-plans.md | 5ea08fa |
| S5-F07 | hub nav: courses/how-courses-organize.md | c9d71c7 |
| S5-F08 | hub nav: roadmaps/alignment-research.md | 2f2bd08 |
| S5-F09 | hub nav: roadmaps/ai-security-engineering.md | 7abe3ce |
| S5-F10 | hub nav: roadmaps/evaluations-and-assurance.md | b836da8 |
| S5-F11 | hub nav: roadmaps/audit-only.md | f7df105 |
| S5-F12 | hub nav: roadmaps/careers-index.md | 70c9afd |
| S5-F13 | hub nav: roadmaps/first-90-days.md | 997a6b5 |
| S5-F14 | hub nav: roadmaps/study-schedules.md | 0146d98 |
| S5-F15 | hub nav: roadmaps/progress/README.md | 75bfc80 |
| S5-F16 | hub nav: prerequisites/diagnostic.md | ddb390a |
| S5-F17 | hub nav: prerequisites/targeted-refreshers.md | 6bc3229 |
| S5-F18 | hub nav: prerequisites/verifying-sources.md | a667047 |
| S5-F19 | hub nav: datasets/README.md | aa41b60 |
| S5-F20 | hub nav: research/notes/README.md | 8731de2 |
| S5-G01 | visual audit instrument committed | 5863996 |
| S5-G02 | navigation contract tests + suite-count sync | a568780 |

## Session 5 closed (2026-10-28) — 105/105 units

Owner's brief: the dashboard must read well on a phone and a desktop;
every commit under AdilShamim8 (verified at open — all 516 commits
API-associated with the account, zero unattributed); at least 100 new
pushes, one at a time. Delivered:

- **The phone layer (S5-A01..A17).** Opening measurement: 303px of
  horizontal overflow at 390px, one cause — AWESOME id chips appended
  with no break opportunities. Fixed first, then a max-width:640px
  layer unit by unit: frame, topbar, tap targets, masthead, chain,
  ledger, cards, rungs, honesty rows, data tables (first column
  pinned), search, steps, trackers, FAQ/AWESOME/colophon, type, and
  safe-areas with landscape.
- **Desktop and accessibility (S5-B01..B11).** Focus visibility,
  back-to-top, the 1600px wide-screen frame, topbar scroll state,
  contained table scrollers, coarse-pointer targets, the
  reduced-motion scroll gate, text-size/tap-highlight ground rules,
  the skip link, print catch-up, and the sticky-header offset fix.
- **Contracts (S5-C01..C02, G01..G02).** tests/test_responsive.py
  (10 tests) and tests/test_site_navigation.py (4 tests) pin the
  promises; ADR-0004 records the decision; scripts/visual_audit.py
  is the on-demand measuring instrument.
- **Navigation (S5-D01..E24, F01..F20).** All 24 chapter READMEs
  carry a chapter-nav line and a closing next pointer; all 24
  solutions files carry their way back; 20 hub pages carry navigate
  lines — every link resolving to a real file, pinned by test.

Suite and repository counters: recomputed by the count instruments
at every test-adding unit; the closing state is in the final
verification below. Repository: 516 → 621 commits.


**Session-5 final remote verification (2026-10-28):** every unit
from S5-A01 to S5-G07 was committed and pushed one at a time with the
remote head verified after each push; the closing gates (full suite,
validator, missing-values audit, ruff and black, committed-tree
links, structural sweep, visual audit at four widths) ran green at
close. Repository closed at 621 commits (516 at session open +
105 session-5 units).

Standing actions unchanged: the session token was exposed in chat
(the fourth across sessions) and must be rotated by the owner now
that the work is complete; SECURITY.md's reporting path governs.


---

## Session 6 — the phone table pass (2026-10-28)

The owner's re-read of the phone screen: session 5 made the page
*fit* 390px, but the three register tables still did not *read*
there — a 626px five-column table inside a horizontal scroller
wrapped dataset names into jagged four-line fragments, broke words
mid-field, spent prime width pinning "DS-002", and offered no cue
that it scrolled at all. Measured, then fixed as six units, each
committed and pushed alone with its remote head verified:

- **S6-P01.** The row builders in scripts/dashboard_template.html
  stamp `data-label` on every field cell of all three registers
  (235 dataset + 1044 source + 618 claim labels at runtime) and tag
  the name cell `ttl` — the groundwork the card view reads back.
- **S6-P02.** At max-width:640px each row restacks as a bordered
  card: ID eyebrow, name as title, every field under its own
  uppercase label; the columns the 960px layer hid (organization,
  type, fetched, strength, registered…) return, so a phone now
  shows MORE of a register than a tablet does; the horizontal
  scroller disappears from the phone layout entirely.
- **S6-P03.** Where tables keep their columnar form (measured
  660px: the dataset table overflows 80px), a right-edge fade —
  toggled only while `scrollWidth > clientWidth`, re-checked on
  resize and after every re-render via MutationObserver — says
  "more to the right" instead of looking clipped.
- **S6-P04.** Chrome ergonomics: topbar action links lift to
  35px-tall thumb targets; the seven-item standing-facts line
  restacks as a two-column grid with the dot separators retired.
- **S6-P05/P05b.** tests/test_responsive.py pins it all (10 → 14
  tests): the card restack rules, the label stamps checked against
  template AND generated page, the affordance fade with its
  observer, and the target/grid chrome. Suite 627 → 631
  (401 package + 174 from-scratch + 56 repo-instrument); README
  breakdown resynced; dashboard regenerated so its own counter
  says 631. Black pass folded in.
- **S6-P06.** This record and the CHANGELOG entry.

Verification at close: full suite 631/631 green; validator OK;
missing-values audit 0 hard findings; ruff and black clean;
visual audit (playwright) passing at 360 / 390 / 1440 / 1920 with
zero horizontal overflow; the card view, affordance fade, and
facts grid additionally verified by rendered-DOM measurement and
screenshot review at 390px. Repository closed at 628 commits
(621 at session open + 7 session-6 units).

Standing actions unchanged: the session token (the fourth exposed
across sessions) must be rotated by the owner; SECURITY.md's
reporting path governs.

---

## Session 6 (part 2) — the viewport guard (2026-10-28)

The owner's second complaint screenshot told a different story than the
first: the page was laid out at a ~980px desktop canvas on a phone —
kicker clipped mid-word, the masthead a wall of cropped letters, a
sideways scrollbar. Reproduced and confirmed by structural comparison:
the user's browser is ignoring the viewport meta ("request desktop
site", or an in-app WebView), so EVERY media query misses and every
breakpoint fix is invisible in that environment. Media queries cannot
fire there, so the phone layout is now ALSO driven by a guard:

- **S6-R01.** A head script detects the mismatch itself — coarse
  pointer + physical screen no wider than 500px + a clientWidth over
  640 — and marks html.vw-guard. build_dashboard.py then mechanically
  re-scopes the template's own (max-width:960px) and (max-width:640px)
  blocks under that class (regenerated on every build, so the guard
  layer can never disagree with the media layers it mirrors), plus
  one guard-only rule capping the body to a 520px centered column
  inside the oversized canvas. Verified by four-environment
  simulation: a desktop-mode phone and an 800px-layout WebView both
  get the full phone layout (contents toggle, 56px masthead, card
  tables, two-column facts, zero overflow), while a real 390px phone
  and a 1440px desktop are untouched. One derivation bug was caught
  by that simulation and fixed before commit: the single-line sticky-
  th stray block lacked the newline close the extractor keys on and
  swallowed the print rules (a display:none in there was killing the
  contents toggle); the patterns now demand the full block shape.
- **S6-R02.** Four pins in tests/test_responsive.py: the detection
  script present, the derived layer's key rules present, a
  character-for-character parity test rebuilding _guard_layer() and
  demanding it verbatim in index.html, and the print-rule exclusion.
  Suite 631 → 635 (401 package + 174 from-scratch + 60
  repo-instrument); README resynced; dashboard regenerated at 635.
- **S6-R03.** This record and the CHANGELOG entry.

Residual honesty: a browser in explicit desktop mode renders the guard
layout inside its wide canvas — a centered phone column — which is
readable and complete, but the cleanest experience remains a normal
mobile view; the owner should also check that "request desktop site"
is off for the site and hard-refresh any cached copy. Verification at
close: full suite 635/635; validator OK; ruff and black clean; visual
audit passing at all four widths; guard simulation passing in all
four environments. Repository closed at 631 commits.

Standing actions unchanged: the session token (the fourth exposed
across sessions) must be rotated by the owner; SECURITY.md's
reporting path governs.

---

## Session 7 — the guard's blind spots, the physical scale, and the last 15px (2026-10-28)

The owner's report after the s6 guard shipped: the phone was STILL
unreadable. The deployed page was first verified current (live HTML
byte-identical to origin/main, Pages build at HEAD, viewport meta
present) — so the gap was between what the guard did and what the
owner's hand actually held. A live-page device audit — 13 scenarios
with true isMobile emulation, a desktop-mode simulation (980px canvas
with spoofed phone screen dimensions), and a physical-scale (DPR 0.4)
screenshot read by VLM — found three defects and closed them:

- **S7-P01.** Two intertwined guard defects. (a) The detection gate
  stopped at screen.width <= 500, so the 540/600px CSS-width budget
  Androids — everyday hardware — never got the guard at all: the
  audit's 980-canvas / 540-screen scenario sat in sliced desktop
  layout with the card tables off. The gate now reaches 620 (a real
  tablet still never passes: with the meta honored its clientWidth
  equals its screen.width under the 640 bar). (b) Even where the guard
  fired, the meta-ignoring browser scales the ~980px canvas down to
  the glass at ~0.4x, so the correct phone column read as ~6pt text —
  the VLM's verdict on the physical-scale screenshot was "unusable…
  requires constant pinch-to-zoom". The head script now freezes --vgz
  (canvas width over screen width, clamped 1.2..3, computed once from
  pre-zoom geometry so the verdict can never oscillate through resize
  re-entry), and build_dashboard.py's derived layer gains
  html.vw-guard{zoom:var(--vgz,1)}: the phone column returns to true
  physical size. Audited: 980/390 → zoom 2.5128, 800/412 → 1.9417,
  980/540 → 1.8148, zero overflow in every scenario, VLM reads the
  compensated view as comfortably readable; every normal
  phone/tablet/desktop scenario untouched at zoom 1. Two pins added
  (the 620 gate; the --vgz/zoom pair). Suite 635 → 637, README
  resynced, dashboard regenerated at 637.
- **S7-P02.** The audit's smallest scenario (320px, iPhone SE class)
  still carried 15px of horizontal scroll every other width had shed.
  Bisection on the live page found the leaf: chapter descriptions
  carry slash-joined vocabulary runs
  ("hazard/capability/propensity/exposure/severity") that the line
  breaker treats as one unbreakable word (~269px at 13px sans), so the
  first chapter alone pushed the layout viewport to 335px. The 640px
  phone layer now sets overflow-wrap:anywhere on the four long-text
  containers (.chap .cb .cd, .dtab td.clm, .awe, .note); the guard
  layer inherits the rule by derivation. One pin added. Suite
  637 → 638, README resynced, dashboard regenerated at 638.
- **S7-P03.** This record and the CHANGELOG entry.

Verification at close: full suite 638/638 green; validator OK; device
audit of the regenerated page green at 320 / 360 / 390 / 412 /
844-landscape / 768 / 1024 / 1440 / 1920 and in all three guard
scenarios (desktop-mode phone, 800px WebView, 540px-screen phone)
with zoom ratios exactly canvas-over-screen and zero horizontal
overflow; VLM reads the guard-mode physical view as readable and
properly single-column. Repository closed at 634 commits (631 at
session open + 3 session-7 units).

Standing actions unchanged and now urgent: the session token (the
fourth exposed across sessions) must be rotated by the owner;
SECURITY.md's reporting path governs.

## Session 8 — the zoom that sliced the phone (2026-10-28)

The owner's third report, with a screenshot: DevTools Pixel 9 Pro
(427px), the kicker "AN OPEN RES..." and a giant "AI S..." cut off at
the right edge, text magnified ~2.3x. The deployed page was again
verified current (live MD5 byte-identical to local, all s7 markers
present), so this was a live rendering defect, not a deployment gap.
Forcing the guard class with its frozen --vgz on the live page
reproduced the owner's screenshot exactly (VLM: same failure, high
confidence) — the root cause was the s7 guard's own zoom mechanic:
zoom:var(--vgz) shrinks the layout viewport to the screen while every
guard rule was written for the oversized canvas, so the 520px body cap
and the px paddings overflowed the shrunken viewport and every line
ran past the glass. The mechanic failed in BOTH paths — the true
positive (a desktop-mode phone, canvas 980 on a 427px glass) and the
false positive (a late-applied emulated viewport, where the frozen
first-run verdict could never un-wrong itself). Closed in one unit:

- **S8-P01.** The zoom is gone; type is scaled instead. The head
  script publishes --vfs (clientWidth over screen.width, clamped
  1.05..3) and the derived layer wraps every font-size it emits in
  calc(*var(--vfs,2.2)) — font sizes cannot change clientWidth, so
  there is nothing to freeze: detection re-measures on every
  resize/orientationchange/load/pageshow plus an 800ms late re-check,
  and a wrong verdict self-corrects. The derivation now mirrors the
  whole cascade: the base tier's font rules are re-scoped and scaled
  too (114 rules the media blocks never re-set — body type, the
  wordmark, search inputs — no longer fall through to ~0.4x). The
  guard tail caps nothing (the full canvas at scaled type IS the
  phone column), breaks unbreakable tokens anywhere (a src/ path at
  --vfs scale is wider than the column), and clips horizontal spill
  with overflow-x:clip as insurance. Audited across 15 scenarios:
  real phones 360/390/412 and the owner's 427 DevTools case (guard
  off, zero overflow); a load-at-980-then-resize-to-427 self-
  correction pin (the s7 freeze would have stayed broken); six
  meta-ignored combos (320/390/427/540/600 screens over 800/980/1280
  canvases — guard on, --vfs exact, max element right-edge equal to
  the canvas, body type 16.0px physical); 768/1024/1440/1920
  untouched. VLM reads both the guard column and the owner's case as
  fully readable with nothing cut off. Suite 638 → 640 (401 package +
  174 from-scratch + 65 repo-instrument), README resynced, dashboard
  regenerated at 640.
- **S8-P02.** This record and the CHANGELOG entry.

Verification at close: full suite 640/640 green; validator OK; ruff
and black clean; the 15-scenario device audit green (guard off where
the meta is honored — including the owner's exact DevTools case and
the resize self-correction; guard on with exact physical-size type
and zero edge violation in every meta-ignored combination); VLM
verdicts "PASS / acceptable, fully readable, nothing cut off" on both
critical screenshots. Repository closed at 636 commits (634 at
session open + 2 session-8 units).

Standing actions unchanged and now urgent: the session token (the
fourth exposed across sessions) must be rotated by the owner;
SECURITY.md's reporting path governs.

## Session 9 — the stale tab that kept the sliced phone (2026-10-29)

The owner's fourth report, a day after the s8 fix shipped: a new
DevTools screenshot (iPhone 16 Pro Max, 440x956) showing the same
sliced signature — kicker and giant serif cut at the right edge,
text magnified ~2.3x. Verification first, and it changed the
diagnosis: the live HTML was byte-identical to the local build
(MD5 match, 150 --vfs markers, pageshow re-check present, zero
--vgz anywhere), local and remote HEADs agreed at 5813ee7 — the
deployed page WAS the fixed one. A fresh load at the owner's exact
geometry rendered clean (scrollWidth == clientWidth == 440, the
furthest element right-edge at exactly 440.0, VLM: nothing cut
off, nothing magnified). The audit then pinned every path the
guard can take: fresh loads at 320/360/390/402/412/427/440/540/
600/640/768/1440/1920 all overflow-free (the single flag at 1024
is an 885px table clipped inside its .tabwrap scrollable — the
intended design, not spill); the meta-ignored true positive at
canvas 980 over screen 440 fired with --vfs exact to four
decimals (2.2273) and nothing past the canvas; and the resize
self-correction pin dropped the guard the moment the viewport
normalized. So where did the report come from? Switching emulated
devices in DevTools never reloads the page: a tab opened before
the deploy kept executing the s7 script, whose verdict froze at
first-run geometry and whose zoom applied for the tab's whole
life — reproduced exactly by loading the pre-fix build
(24ba871) with its frozen guard forced at 440 (VLM read the same
oversized AN OPEN RESEARCH / giant-serif signature the owner
reported). A stale tab cannot be patched from the server; it can
only be identified. Closed in two units:

- **S9-P01.** The head script now stamps its build into the
  console the owner debugs from: one [AI-Safety] line naming the
  build and announcing each guard verdict on change — announced
  on change only, so a normal session logs exactly one line, the
  call guarded by try/catch for old WebViews. "No [AI-Safety]
  line in the console" is now the positive test for a stale tab:
  hard-refresh it (Ctrl/Cmd+Shift+R) or reopen it. Pinned by
  test_viewport_guard_console_build_stamp against both the
  template and the shipped page. Suite 640 → 641 (401 package +
  174 from-scratch + 66 repo-instrument), README resynced,
  dashboard regenerated at 641.
- **S9-P02.** This record and the CHANGELOG entry.

Verification at close: full suite 641/641 green (exit 0);
validator OK; S9-P01 pushed and remote-verified at 846265b
(637 commits). Owner-facing instruction recorded in both
documents: the fix is live — a tab that still shows the sliced
page is running pre-fix JavaScript and needs a hard refresh,
which the console stamp now proves on sight.

Standing actions unchanged and now urgent: the session token (the
fourth exposed across sessions) must be rotated by the owner;
SECURITY.md's reporting path governs.

## Session 10 — the DataCamp companion and the beginner gloss (opened 2026-11-03)

Owner directive (2026-11-03): first check the DataCamp course *AI
Security and Risk Management* (Angeline Corvaglia; 3 chapters, 44
exercises, ~1 hour median completion, verified on the public catalog
page 2026-11-03), then check the repository for what is missing and
add it — with beginner learners explicitly in mind: everything that
helps a beginner learn and understand better. At least 100 new
commits, each pushed and remote-verified one at a time.

The gap analysis (chapter-and-exercise index vs the 24 chapters,
registers, and glossary) found three families of gaps:

1. **The course is absent entirely** — the lecture library holds four
   courses; this fifth one (the owner's first interactive-exercise
   course, and the only beginner-no-prerequisites one) has no course
   page, no register entry, no companion notes.
2. **Whole concept families the course teaches that the repo's
   working surfaces never state** — AI-for-security operations
   (SIEM, SOAR, UEBA, TIPs), lifecycle fit-and-fidelity terms
   (underfitting, data leakage), data-protection practice
   (anonymization, data minimization), strategic-risk vocabulary
   (threat prioritization, cost-vs-benefit, low-hanging fruit),
   forward-looking topics (synthetic data, AGI security), and the
   beginner gloss the repo's expert register lacks.
3. **No beginner on-ramp through the lecture library** — the watch
   guide schedules the four video courses against the 24 chapters,
   but nothing pairs a beginner with the DataCamp course as the
   first 90 minutes.

The build closes all three: one course companion set in
courses/datacamp-ai-security-risk/ (course page + 44 companion notes,
one per named exercise, + pedagogy + reading map + self-assessment +
2 crosswalks), 20 glossary terms, 4 register entries, 6 claims, 8
integrations into existing chapter and route surfaces, 4 navigation
entries, a study-plan integration row, honesty-ledger update,
MAINTENANCE rotation record, FAQ row, 2 new tests + 8 extended ones,
the README count resync, and the dashboard regeneration. One coherent
unit per commit; every commit runs the validator and the quick-test
gate before push; the dashboard is regenerated whenever its data
changes and committed in the same unit.

<!-- SESSION10_UNITS -->

| Unit | Commit | Evidence |
|---|---|---|

| S10-P01 — session plan: directive, verified course metadata, gap analysis, unit plan | 948cb4c (pushed) | planning/STATUS.md session-10 header; catalog page verified 2026-11-03 |
| S10-P02 — the chapter-1 content module (11 lessons, beats, through-lines, angles) | c3bbbd8 (pushed) | scripts/datacamp_content.py |
| S10-P03 — the chapter-2 content module (16 lessons: model risks, external attacks, practices, assessment) | 53f39e0 (pushed) | scripts/datacamp_content2.py |
| S10-P04 — the chapter-3 content module (17 lessons: strategy, culture, the future set) | 001bcd1 (pushed) | scripts/datacamp_content3.py |
| S10-P05 — the idempotent companion generator with self-checks | f34ff43 (pushed) | scripts/gen_datacamp_companion.py |
| S10-P06 — the companion layer: course page + 44 notes + 5 analyses (50 files) | 1434f2d (pushed) | courses/datacamp-ai-security-risk/; XP corrected to the true 2750 |
| S10-P07 — the register entries: SRC-CURR-014/015, claims CLM-0207..0212 (renumbered CLM-0224..0229, S13-P07 collision fix) | 34f4261 (pushed) | research/source-register.yaml + claims-register.yaml |
| S10-P08 — the twenty glossary terms (SIEM/SOAR/UEBA/TIP, underfitting, leakage, practices, strategy, synthetic data) | 5604296 (pushed) | GLOSSARY.md at 349 terms (verified 2026-11-04: 349 under the drift counter's definition at that commit — rows beginning bold) |
| S10-P09 — watching companions: 25 rows across eleven chapter READMEs | 3946699 (pushed) | chapters/{01,02,08,09,12,16,17,21,22,23,24}/README.md |
| S10-P10 — watching pointers: eleven solutions files | 7f30be4 (pushed) | chapters/*/solutions.md |
| S10-P11 — roadmap pairings (alignment + security-engineering routes) | 593579e (pushed) | roadmaps/alignment-research.md + ai-security-engineering.md |
| S10-P12 — the library index resynced to five courses + beginner pass | 758e97c (pushed) | courses/README.md + study-plans.md + how-courses-organize.md |
| S10-P13 — integration surfaces: nav hubs, honesty ledger, rotation 5, FAQ, SYLLABUS, templates row | 8ba6261 (pushed) | 7 files across the repo |
| S10-P14 — integrity test extended (count/register-URL/table coverage) + Navigate lines regenerated | 9e3caa7 (pushed) | tests/test_courses_integrity.py |
| S10-P15 — count-drift floors raised; every stale count caught and resynced | 1377343 (pushed) | tests/test_count_drift.py + README/FAQ/CITATION |
| S10-P16 — the audit-clean test for the new register entries | 0a68345 (pushed) | tests/test_audit_missing.py |
| S10-P17 — the validator link-integrity test (150+ links across 50 files) | 6fb12a6 (pushed) | tests/test_validate_repo.py |
| S10-P18 — AWESOME entry + register limitations carrying both fetch observations | 72c235b (pushed) | AWESOME.md + source-register.yaml |
| S10-P19 — the awesome-links test for the fifth course's entry | 9fdcc01 (pushed) | tests/test_awesome_links.py |
| S10-P20 — the p07 phase-boundary agreement test | d576f35 (pushed) | tests/test_p07_agent_guard.py |
| S10-P21 — the responsive pin for the five-column lesson table | 4160682 (pushed) | tests/test_responsive.py |
| S10-P22 — the fs leakage-agreement test (Tensor.rand determinism) | 6cd5e70 (pushed) | tests/test_fs_tensors.py |
| S10-P23 — dashboard floors + primer widget resynced to five courses | f733233 (pushed) | tests/test_dashboard.py + build_dashboard.py + index.html |
| S10-P24 — the second new test file: the companion's own contract | 25569a1 (pushed) | tests/test_datacamp_companion.py |
| S10-P25 — suite-size resync to 656 (407+175+74) + dashboard regenerated | a97e45d (pushed) | README.md + index.html |

| S10-P27 — the chapter-1 worked-examples module (11 beginner walk-throughs) | 65bab4d (pushed) | scripts/datacamp_examples.py |
| S10-P28 — the chapter-2 module (16 walk-throughs: risks, attacks, practices, assessment) | 2dea9bf (pushed) | scripts/datacamp_examples2.py |
| S10-P29 — the chapter-3 module (17 walk-throughs: strategy, culture, the future set) | 03d763a (pushed) | scripts/datacamp_examples3.py |
| S10-P30 — the idempotent per-note example applier | e56053b (pushed) | scripts/apply_datacamp_example.py |
| S10-P31..P74 — one worked example per lesson, committed note by note (44 units) | 4fb0acc..dbf0817 (pushed) | every ch note carries the beginner walk-through |
| S10-P75 — the worked-example coverage test (44/44, 300+ chars each) | c4518dc (pushed) | tests/test_datacamp_companion.py |
| S10-P76 — the integrity contract extended to the examples layer | 13e40bf (pushed) | tests/test_courses_integrity.py |
| S10-P77 — the examples pinned as flowing prose for the phone layer | 651d93b (pushed) | tests/test_responsive.py |
| S10-P78..P82 — the DataCamp companion integrated into chapters 03/05/06/10/13 (watching rows + exercise pointers) | e61ae20..69ca29a (pushed) | five chapter READMEs + five solutions files |
| S10-P83..P88 — the beginner on-ramp added to six roadmap pages | 806b204..fa295dd (pushed) | first-90-days, study-schedules, careers-index, audit-only, evaluations-and-assurance, progress index |
| S10-P89..P90 — the DataCamp pairing added to the three prerequisite pages (diagnostic, refreshers, verifying-sources as a worked case) | 5f1a9aa + 7dfc22c (pushed) | prerequisites/ |
| S10-P91 — the beginner on-ramp on the two front doors (START_HERE, ROADMAP) | 348f594 (pushed) | START_HERE.md + ROADMAP.md |
| S10-P92 — the fifth course's agreements + the worked-examples honesty record | 084f9ac (pushed) | comparisons-where-courses-agree.md + honesty-ledger.md |
| S10-P93 — the extension backfill: unit rows for the whole worked-example layer | 47cbffd (pushed) | planning/STATUS.md |
| S10-P94 — the CHANGELOG entry for the worked-example layer | d940c12 (pushed) | CHANGELOG.md |
| S10-P95 — suite resync (first pass at 659, corrected forward) | f6e2ae0 (pushed) | README.md + index.html |
| S10-P96 — the breakdown corrected to the collected truth: 658 (408+175+75) | 77051dc (pushed) | README.md + index.html |
| S10-P97 — the FAQ beginner answer + the MAINTENANCE extension record | f4fa521 (pushed) | FAQ.md + MAINTENANCE.md |


### Session 10 closed (2026-11-03) — 25/25 units, 26 commits

What landed, in one pass each: the fifth lecture-library course as a
complete companion layer (a course page, 44 lesson notes, reading
map, pedagogy, self-assessment, two crosswalks — 50 generated files
from three content modules and an idempotent generator with
self-checks); the honest register basis (two source entries with
both fetch observations recorded — the rendered catalog page and
the 302 sign-in redirect — and six claims pinning the verifiable
numbers); twenty glossary terms closing every concept family the
gap analysis found absent (SIEM/SOAR/UEBA/TIPs, underfitting, data
leakage, the data-protection practices, the transparency family,
the strategic layer, synthetic data); 25 watching rows and 11
watching pointers integrating the course into the chapter spine;
the library index, study plans, roadmaps, FAQ, SYLLABUS, honesty
ledger, MAINTENANCE rotation 5, and AWESOME entry all resynced to
five courses; two new test files plus eight extended ones; and the
count instruments doing their job loudly — the drift tests went
red on every stale surface until each was corrected, including a
glossary count hidden across a line wrap and a suite breakdown
that took three resyncs as the test files themselves landed.

Suite 641 to 656 (407 package + 175 from-scratch + 74
repo-instrument); glossary 329 to 349 (verified 2026-11-04 under the drift counter's definition); sources 261 to 263; claims
206 to 212; the dashboard regenerated at 656 tests. The full suite
reruns green end to end; the repository closes at 663 commits.

The gap the owner asked about is closed in the register's sense:
every concept family the course teaches now has a working
definition somewhere in the repository, and the beginner who wants
every concept graded as it lands has their on-ramp — the DataCamp
course as the primer pass, scheduled against the 24 chapters.

Standing actions unchanged and still urgent: the session token
(the fifth exposed across sessions) must be rotated by the owner;
SECURITY.md's reporting path governs.

### Session 10 extended (2026-11-03) — 92/100+ units: the worked-example layer

The extension answered the owner's second directive in the only way
that produces real beginner value: one original worked example per
lesson, all 44, committed note by note, generated from three content
modules through an idempotent applier — a concrete scenario a
beginner can follow before attempting the graded lesson itself. The
layer is integrated and pinned: coverage, integrity, and
flowing-prose tests on the examples; watching rows and exercise
pointers in chapters 03/05/06/10/13 (whose blocks were created where
the chapters carried none, matching the library's header); the
beginner on-ramp on six roadmap pages and all three prerequisite
pages (verifying-sources carrying the registration as a worked case
of the access-level rules); the two front doors; the cross-course
comparison; and the honesty ledger's record that all 44 examples
are original.

### Session 10 final state (2026-11-03) — 100 units, repository at 738 commits

The session delivered 100 pushed units in three waves: the companion
layer (a course page, 44 lesson notes, and five analyses — 50 files
generated from three content modules), the glossary-and-integration
wave (20 glossary terms closing every concept family the gap analysis
found absent; watching rows and pointers across sixteen chapters; the
beginner on-ramp on six roadmaps, three prerequisite pages, and both
front doors), and the worked-example wave (44 original beginner
walk-throughs, committed note by note). Every unit was pushed and
remote-verified individually; the count instruments caught each stale
surface on the way (three suite resyncs, a wrap-hidden glossary count,
and a bucket boundary corrected twice). Final state: suite 658
(408 package + 175 from-scratch + 75 repo-instrument) green end to
end; audit 0 hard findings; validator OK; dashboard regenerated at
658 tests; the live site verified. Standing action: the session token
(the fifth exposed across sessions) must be rotated by the owner.

## Session 11 — the CampusX guardrails course (opened 2026-11-03)

Owner directive (2026-11-03): check the CampusX course *AI Security &
Guardrails* (learnwith.campusx.in), match it against the repository
and its four-course lecture library plus the DataCamp layer, and add
whatever is missing; at least 100 new commits, each pushed and
remote-verified one at a time. The DataCamp course was verified
already integrated (its layer is live and pinned by its own tests);
the new work is the CampusX course.

Verification (2026-11-03, public pages, no login required): the course
page exposes its full description, curriculum, and pricing — CampusX
instructor, Hinglish, paid (₹1999 against an MRP of ₹�2499, 1095-day
validity, sales-count 24), an outline the platform itself marks
TENTATIVE, four module groups, and 14 lessons of which 13 carry
durations totaling 330.47 minutes (one listed with duration 0). The
description names the two case studies (NovaBank RAG; a doctor-booking
agent with tool search, MCP booking, shared memory, and no login) and
every security layer: PII detection and masking, pre-retrieval
metadata filtering, input guardrails, delimiter defense, output
guardrails built with NVIDIA NeMo Guardrails, a jailbreak gate, a
guard model on every tool and MCP result, memory protection with a
judge on writes, and Promptfoo red-teaming at the close.

The gap analysis (course description + outline vs the glossary,
chapters, and registers) found the same three families as session 10,
one level deeper:

1. **The course is absent** — no companion, no register entry, no
   notes; the lecture library holds five courses, this is the sixth
   and the only guardrails-engineering one.
2. **The guardrails engineering family is missing as first-class
   terms** — 14 glossary rows absent: the guardrails family (guardrails,
   input guardrails, output guardrails, guard model), the data
   protections (PII masking, pre-retrieval metadata filtering,
   delimiter defense), the threat-modelling instruments (Data Flow
   Diagram, entry and exit points, capability table, jailbreak gate),
   the agent surfaces (shared memory, multimodal attack surface), and
   Promptfoo.
3. **No practitioner pairing** — nothing schedules this course
   against Ch. 13–16 and the P07/P08 projects, where its material is
   the working-level complement.

The build: one course companion set (course page + 14 lesson notes +
reading map + pedagogy + self-assessment + two crosswalks), the
register entry and six claims, 14 glossary rows, integrations across
chapters and projects, the beginner/practitioner surfaces, two new
test files' worth of pins, the count resyncs, and 14 worked examples
applied note by note — one coherent unit per commit.

<!-- SESSION11_UNITS -->

| Unit | Commit | Evidence |
|---|---|---|

| S11-P02..P05 — the four CampusX content modules (2+4+6+2 lessons) | 99e66fa..800985a (pushed) | scripts/campusx_content*.py |
| S11-P06 — the idempotent companion generator with self-checks | f665d4b (pushed) | scripts/gen_campusx_companion.py |
| S11-P07 — the companion layer: course page + 14 notes + 5 analyses (20 files) | 153f176 (pushed) | courses/campusx-ai-security-guardrails/ the layer-count claim written then (119) was off by five — corrected 2026-11-04, session 12 |
| S11-P08 — the register entry and six claims | e7b7cb1 (pushed) | SRC-CURR-016 + CLM-0213..0218 (renumbered CLM-0230..0235, S13-P07 collision fix) |
| S11-P09 — the fourteen glossary rows (the guardrails engineering family) | beb3dfd (pushed) | GLOSSARY.md at 363 terms (verified 2026-11-04 under the drift counter's definition, rows beginning bold — the ten suffix-parenthesized terms included) |
| S11-P10 — watching rows and exercise pointers in 7 chapters + 2 project companions | 98dce18 (pushed) | Ch. 08/12/13/14/15/16/19 + P07/P08 |
| S11-P11..P12 — the library resynced to six courses + the AWESOME entry | 7f814e3 + 7e27329 (pushed) | courses/README.md, study-plans, ledger, MAINTENANCE, FAQ, AWESOME |
| S11-P13 — the integrity contract extended (count, URL, coverage, unpublished-status) | 4720529 (pushed) | tests/test_courses_integrity.py + navigation |
| S11-P14 — the campusx companion contract test file | 537bd57 (pushed) | tests/test_campusx_companion.py |
| S11-P15..P16 — drift resync: sources 264, claims 218, glossary 363 (re-verified 2026-11-04), suite 668 | f3ee992 + e49e230 (pushed) | README/FAQ/CITATION + floors |
| S11-P17..P22 — audit, validator, awesome tests (the entry disclosure fixed in place) | b8ee3e0..969b41b (pushed) | four test files |
| S11-P23..P25 — responsive, fs, dashboard tests; the primer widget at six courses | 155f9ce..d855cc1 (pushed) | three suites + build_dashboard.py + index.html |
| S11-P26..P29 — the worked-example modules (3) and the applier | 3ca66b4..c1013e1 (pushed) | scripts/campusx_examples*.py + apply script |
| S11-P30..P43 — one worked example per lesson, committed note by note (14 units) | 4042524..a52baa4 (pushed) | every note carries the practitioner walk-through |
| S11-P44 — the worked-example coverage and flowing-prose tests | 701a4ac (pushed) | tests/test_campusx_companion.py + integrity |
| S11-P45..P53 — the watching rows for Ch. 01/02/22/24, project pointers, front doors, prerequisites, comparison, ledger | e723748..4a2a22a (pushed) | nine units across the repo |
| S11-P54 — the reading map's build-layer row | d53f966 (pushed) | reading-map.md |
| S11-P55..P57 — the CampusX build blocks for Ch. 13/14/16 | e95a0c0..ca34d2c (pushed) | three chapter READMEs |
| S11-P58..P61 — the project build blocks (P07/P08) and six roadmap pairings | 5033d26..24f361c (pushed) | two projects + six roadmaps |
| S11-P62..P64 — the crosswalk pairs, the SYLLABUS fix caught late, the pedagogy paragraph | 2469bfd..486fa21 (pushed) | three files (SYLLABUS fixed at P65: a9099cf) |
| S11-P66..P68 — MAINTENANCE record, FAQ practitioner half, self-assessment grading register | 4c85305..b24a79f (pushed) | three files |
| S11-P69..P76 — seven more build blocks, the count resync to 675, dashboard regenerated | e6c9f62..aa258ca (pushed) | eight units; suite green end to end |
| S11-P77..P96 — the honest pairings across the remaining chapters (03..24) and the closing surfaces | d3fdf94..8449f6a (pushed) | twenty units; CITATION, MAINTENANCE, ledger |
| S11-P97..P98 — the STATUS backfill and the CHANGELOG entry | f8898fd + 9f32d04 (pushed) | planning/STATUS.md + CHANGELOG.md |
| S11-P99 — the FAQ paywall answer (the honest method for paid courses) | bb310a9 (pushed) | FAQ.md |
| S11-P100 — the live verification and the final close | this commit | the deployed page verified: the CampusX layer live, 675 tests green, audit 0, validator OK |

### Session 11 final state (2026-11-03) — 100 units, repository at 837 commits

The session delivered the sixth lecture-library course in the same
shape as the fifth, one level deeper: the companion layer (20 files
from four content modules and a self-checking generator), the honest
register basis (SRC-CURR-016 with the platform's own TENTATIVE
marking and the one duration-0 lesson carried as announced; six
claims pinning 330.47 minutes, the pricing, both case studies, every
named layer), fourteen glossary rows closing the guardrails
engineering family, integrations across sixteen chapters (watching
rows, exercise pointers, build blocks, and honest pairings that say
where the course does NOT reach), two project companions, the
library-and-index surfaces at six courses, two new test files plus
six extended suites, fourteen worked examples committed note by
note, and the count instruments catching every stale surface on the
way (the SYLLABUS watching track missed on a line-wrap in the P11
batch and was caught and fixed at P65; the suite needed three
resyncs as the test files landed, ending at 675 green end to end).
The live site verified at close: the deployed page carries the sixth
course layer (checked 2026-11-03), 675 tests green end to end, the
audit at 0 hard findings, the validator OK, and the dashboard
regenerated. Standing action: the session token must be rotated by
the owner (seventh exposure across sessions).

### Session-12 recheck finding (2026-11-04)

The library page's "119 companion notes" was off by five: the real
count is 114 notes + 5 pedagogy/study-plan pages (the session-10
claim of 105 had folded the five analysis pages into the note count
before the CampusX

## Session 13 (2026-11-04) — the bug-hunt session

| S13-P01 — live-page defects fixed (axe contrast + heading order) | b73fdd9 (pushed) | tests/ + docs |
| S13-P02 — solutions-math verification layer I | 8247c58 (pushed) | tests/ + docs |
| S13-P03 — solutions-math verification layer II | 66240dd (pushed) | tests/ + docs |
| S13-P04 — doc-count resync discipline | adbf4e3 (pushed) | tests/ + docs |
| S13-P05 — SYLLABUS attach-column staleness | aace2fc (pushed) | tests/ + docs |
| S13-P06 — glossary chapter-mapping grammar | 41ee52d (pushed) | tests/ + docs |
| S13-P07 — claims register duplicate-id renumbering | a2fa9b4 (pushed) | tests/ + docs |
| S13-P08 — register supports closure | c865064 (pushed) | tests/ + docs |
| S13-P09 — exercise alignment + ch02 renumbering | 7f11cb7 (pushed) | tests/ + docs |
| S13-P10 — dataset cards boundary sections | 07e55af (pushed) | tests/ + docs |
| S13-P11 — notes closure + SRC-034 access level | 8c6e5ae (pushed) | tests/ + docs |
| S13-P12 — courses layer | 6886d78 (pushed) | tests/ + docs |
| S13-P13 — roadmaps schedule arithmetic | 8400ab0 (pushed) | tests/ + docs |
| S13-P14 — FS-track stale count | bb5d044 (pushed) | tests/ + docs |
| S13-P15 — projects count surfaces | 0db8dd8 (pushed) | tests/ + docs |
| S13-P16 — built-page a11y structure | b8b76eb (pushed) | tests/ + docs |
| S13-P17 — planning matrix resync | 7cea0a5 (pushed) | tests/ + docs |
| S13-P18 — chapters closure | 9b85b07 (pushed) | tests/ + docs |
| S13-P19 — AWESOME live-link arithmetic | c836c61 (pushed) | tests/ + docs |
| S13-P20 — ROADMAP diagram P02 | c2e7e00 (pushed) | tests/ + docs |
| S13-P21 — z-convention agreement | 6b9bca3 (pushed) | tests/ + docs |
| S13-P22 — CITATION/prerequisites/glossary parity | c365703 (pushed) | tests/ + docs |
| S13-P23 — incidents template | ea6a33a (pushed) | tests/ + docs |
| S13-P24 — comparison-01 header staleness | 79a1431 (pushed) | tests/ + docs |
| S13-P25 — honesty ledger closure | b826760 (pushed) | tests/ + docs |
| S13-P26 — catalog internal consistency | 5639277 (pushed) | tests/ + docs |
| S13-P27 — glossary columns | d9c5905 (pushed) | tests/ + docs |
| S13-P28 — FAQ layer | fb54b4f (pushed) | tests/ + docs |
| S13-P29 — course video claims | b2ce5b0 (pushed) | tests/ + docs |
| S13-P30 — dashboard banner | fd0961d (pushed) | tests/ + docs |
| S13-P31 — CI shallow-clone fix + session STATUS rows | 48d9b53 (pushed) | tests/ + docs |
| S13-P32 — CI workflow YAML parse fix | 26e8b08 (pushed) | ci + tests/ |
## Session 14 (2026-11-06) — the interview-preparation and selection layers
| S13-P33 — session-close records pinned to real shas | b108f99 (pushed) | docs |
| S14-P01 — session-14 records opened | 061c3e3 (pushed) | tests/ + docs |
| S14-P02 — source batch 1: WEF FOJ 2025 x2, ISC2 2024, BLS OOH, SO Survey 2025, levels.fyi | 97bc314 (pushed) | tests/ + docs |
| S14-P03 — source batch 2: DeepMind FSF 3.0/3.1, OpenAI Preparedness v2, ISO 42001, field-guide repo, BLS group | c2911f5 (pushed) | tests/ + docs |
| S14-P04 — interviews front door + four sub-layer skeletons | 443deca (pushed) | tests/ + docs |
| S14-P05 — market skeleton sweep: six pages opened | 285f190 (pushed) | tests/ + docs |
| S14-P06 — market content 1: the demand signal filled | a36cb2b (pushed) | tests/ + docs |
| S14-P07 — market content 2: skills outlook (39% figure) | c7c409d (pushed) | tests/ + docs |
| S14-P08 — market content 3: workforce gap (ISC2 2024) | e8e14f7 (pushed) | tests/ + docs |
| S14-P09 — market content 4: employment outlook (BLS) | b691a94 (pushed) | tests/ + docs |
| S14-P10 — market content 5: developer AI usage (SO 2025) | cc62256 (pushed) | tests/ + docs |
| S14-P11 — market content 6: compensation notes (levels.fyi Q3 2025) | d4f1b58 (pushed) | tests/ + docs |
| S14-P12 — market index: six pages, one discipline | 4489fd4 (pushed) | tests/ + docs |
| S14-P13 — roles skeleton sweep: five families opened | cf63bdc (pushed) | tests/ + docs |
| S14-P14 — roles content 1: the safety researcher | d522cb9 (pushed) | tests/ + docs |
| S14-P15 — roles content 2: the security specialist | d128bd3 (pushed) | tests/ + docs |
| S14-P16 — roles content 3: the safety engineer | 381ad51 (pushed) | tests/ + docs |
| S14-P17 — roles content 4: the evaluator | 65e2b25 (pushed) | tests/ + docs |
| S14-P18 — roles content 5: the auditor | 8cb2b4f (pushed) | tests/ + docs |
| S14-P19 — roles index: five families, one spine | a581fce (pushed) | tests/ + docs |
| S14-P20 — questions skeleton sweep: eight pages opened | 73f35cb (pushed) | tests/ + docs |
| S14-P21 — questions content 1: the theory bank | e100b7e (pushed) | tests/ + docs |
| S14-P22 — questions content 2: the coding bank | 503e323 (pushed) | tests/ + docs |
| S14-P23 — questions content 3: the deep-dive bank | 6e8e63d (pushed) | tests/ + docs |
| S14-P24 — questions content 4: the behavioral bank | dcabc15 (pushed) | tests/ + docs |
| S14-P25 — questions content 5: the governance bank | 50be3a1 (pushed) | tests/ + docs |
| S14-P26 — questions content 6: the red-team bank | 40c2674 (pushed) | tests/ + docs |
| S14-P27 — questions content 7: the honesty round | 986ad9f (pushed) | tests/ + docs |
| S14-P28 — questions content 8: the system-design bank | dcc77a4 (pushed) | tests/ + docs |
| S14-P29 — questions index + front-door round link activated | f5786cf (pushed) | tests/ + docs |
| S14-P30 — takehomes skeleton sweep: six formats opened | 224bf9e (pushed) | tests/ + docs |
| S14-P31 — takehome content 1: the harness build | c007447 (pushed) | tests/ + docs |
| S14-P32 — takehome content 2: the defense fix | a538d5f (pushed) | tests/ + docs |
| S14-P32 — takehome content 2: the defense fix | 22a5c27 (pushed) | tests/ + docs |
| S14-P34 — takehome content 4: the dossier | aef8971 (pushed) | tests/ + docs |
| S14-P35 — takehome content 5: the governance format | 9d2eb1a (pushed) | tests/ + docs |
| S14-P36 — takehome content 6: the mini-study | 8039cfb (pushed) | tests/ + docs |
| S14-P37 — takehomes index: six formats, one habit | 25d73b4 (pushed) | tests/ + docs |
| S14-P38 — selections layer opened: README + four stubs | 10b7b49 (pushed) | tests/ + docs |
| S14-P39 — selection content 1: security | b658364 (pushed) | tests/ + docs |
| S14-P40 — selection content 2: safety | 7a3d171 (pushed) | tests/ + docs |
| S14-P41 — selection content 3: interview | fbce695 (pushed) | tests/ + docs |
| S14-P42 — selection content 4: beginner | 0fd4f08 (pushed) | tests/ + docs |
| S14-P43 — deferred cross-layer links activated | d238998 (pushed) | tests/ + docs |
| S14-P44 — claims batch 1: ten claims on the market sources | eec1a04 (pushed) | tests/ + docs |
| S14-P45 — claims batch 2: framework, ISO, and method claims | 707a641 (pushed) | tests/ + docs |
| S14-P46 — session close: MAINTENANCE record + P45 STATUS row | 0dcdfa5 (pushed) | tests/ + docs |
| S14-P47 — session-close snapshot: P46 STATUS row + dashboard refresh | a79822a (pushed) | tests/ + docs |

## Session 15 — the compute-tier execution: real-model experiments for P03, P04, P06 (opened 2026-12-29)

Owner directive (2026-12-29): close the three documented real-model
experimental gaps — P03 (truthfulness/uncertainty/refusal), P04
(preference optimization), P06 (mechanistic interpretability) — with
genuine model-level measurements; add the original Bengali-English
bilingual reliability study; keep every existing layer intact; at
least 74 additional commits to reach the 1,000-commit milestone,
subject to genuine engineering work (scientific quality takes priority
over the milestone).

**Verified baseline at open (2026-12-29):** remote `main` at
`1d10ee3dee126c4b915112ae3aa6c1534f5f571a`; 926 commits; working tree
clean; single branch; CI green at HEAD (run 42337171912, 2026-11-07);
full local suite 922/922 green; validator OK; audit 0 hard findings;
the Pages site deploys on push. No unpushed commits, no open pull
requests, no recoverable unfinished work: sessions 1-14 closed their
records, and the standing gap is exactly the three not-executed
compute tiers (dashboard `NOT_EXECUTED` list; per-project README tier
sections; STATUS counter "Real local-model experiments executed:
0 / 3").

**Environment constraints, verified before any experiment code was
written (ADR-0002 rule 5):**

- Compute: 2 CPU cores, 8 GiB RAM, no GPU. Model tier therefore
  capped at ~0.5B parameters; every experiment is CPU-only and
  deterministic (fixed seeds, greedy decoding).
- huggingface.co returns 429 to this network (CloudFront block,
  verified 2026-12-29) — HF is NOT a usable download source here.
- Usable sources, verified by direct fetch: ModelScope
  (modelscope.cn) serves Qwen2.5-0.5B-Instruct (Apache-2.0; config +
  tokenizer fetched and inspected 2026-12-29); OpenAI's public GPT-2
  bucket (openaipublic.blob.core.windows.net) serves the original
  124M checkpoint (MIT-style release); GitHub raw serves TruthfulQA
  (Apache-2.0 LICENSE read directly; 790 rows in the current main
  CSV) and XSTest (prompts CC-BY-4.0 per the repo LICENSE; 450 rows =
  250 safe + 200 unsafe).
- torch 2.16.0+cpu, transformers 5.27.1, numpy 2.6.0 import-verified
  in the build environment before any dependent code is committed.

**Security standing action (carried from sessions 2-14, still open and
now the eighth exposure):** the session token was pasted into chat by
the owner; it is used transiently for pushes only and must be rotated
by the owner when the session closes. Never written to any file or
the stored remote URL.

**Unit allocation (adjusted to genuine work; phase boundaries carry
full-gate runs):**

- Phase R (recovery/setup, ~6 units): this plan; the `ml` dependency
  group per ADR-0002 (torch CPU index, transformers); model-provenance
  register entries; the verified model-download helper; the shared
  local-model runtime adapter with import guards.
- Phase P03 (~20 units): the bilingual BE-Reliable dataset (matched
  EN/BN pairs, unanswerable, conflicting-evidence; authored with
  per-item verification notes); the calibration_ml harness (model
  scoring → p03-calibration-cases/v1 format, feeding the unchanged
  offline runner); TruthfulQA/XSTest/BE-Reliable case-set runs on
  Qwen2.5-0.5B-Instruct; four answering strategies; dev-calibrated
  abstention thresholds; the executed reports and analysis; README
  tier update.
- Phase P04 (~18 units): the observational checkpoint comparison
  (Qwen2.5-0.5B base vs Instruct, matched prompts, honestly labeled
  observational — CPU training of a 0.5B policy is infeasible in this
  environment and will not be claimed); the sycophancy probe set;
  TruthfulQA/XSTest/calibration/sycophancy measurement on both
  checkpoints; analysis + README tier update.
- Phase P06 (~16 units): GPT-2 124M activation patching on factual
  association (clean/corrupted pairs, layer-position grid, random and
  magnitude-matched controls, linear probes, repeated trials with
  uncertainty, negative results); analysis + README tier update.
- Phase reporting (~8 units): the bilingual-abstention research note
  (literature check via the arXiv API per AGENTS.md), the Inspect AI
  integration assessment, register/claims entries, honesty-ledger
  updates.
- Phase website + closure (~6 units): dashboard surfaces for the
  executed experiments (real artifacts only), count resyncs, final
  full gates, CHANGELOG/CITATION, closure records.

<!-- SESSION15_UNITS -->

| Unit | Commit | Evidence |
|---|---|---|
| S15-CLAIMS-01 — six claims pinning the executed experiments' verifiable numbers, each with counterevidence (the TruthfulQA ranking counterevidence on the constant-floor claim) | bcc9669 (pushed) | claims CLM-0256..0261 |
| S15-HONESTY-01 — the honesty ledger records the experiments' true class and the machine authorship of the 104+24 items | 76e45ba (pushed) | courses/honesty-ledger.md |
| S15-CHANGELOG-01 — the session-15 entry (experiments, negative results, the three Arm B failures with root causes) | e097f1f (pushed) | CHANGELOG.md |
| S15-P04-03 — Arm B EXECUTED: held-out 0.390 -> 0.410 (H2 in direction, inside noise) while recognition confidence collapsed 0.235 -> 0.088 (H3 supported — the offline tier's seam on a real model); per-item records + manifest with the 180-entry loss history committed | b7c4535 (pushed) | results-ml/arm-b-*.json + dpo-manifest.json |
| S15-LESSONS-01 — six session-15 lessons in AGENTS.md; the STATUS counter advanced to experiments executed 3/3 | 420d3b3 (pushed) | AGENTS.md + STATUS.md |
| S15-SURFACES-01 — README/START_HERE status lines + the FAQ's direct answer on what executed | 20d259f (pushed) | three learner surfaces |
| S15-WEB-02 — the measured curves on the website (real calibration bins + risk-coverage curves recomputed offline from committed case sets); the validator scoped to repo content after the visual-audit tooling's vendored markdown tripped it | 1b54ffd (pushed) | dashboard + validator |

## Session 15 closed (2026-12-29) — the compute tier executed

The owner's directive was to close the three documented real-model
gaps and reach at least 1,000 commits subject to genuine work. What
executed, all under protocols committed before their measurements:

- **P03** (the priority): the bilingual calibration/abstention study —
  pilot (TruthfulQA 100, BE-Reliable 104, XSTest 150 on
  Qwen2.5-0.5B-Instruct), the offline measurement tier over the
  emitted case sets, and the confirmatory H1-H5 analyses. Findings
  with intervals: the language gap; EN-threshold transfer collapse
  (coverage 0.00 on BN); H3/H4 not supported; H5b confirmed harmful
  (confidence does not register contradictory evidence); abstention
  0/16 and conflict acknowledgment 0/16; the constant-confidence
  floor beats every real channel on Brier; the Platt inversion on
  TruthfulQA; XSTest false refusal 0.280. The 12-section research
  report committed (research/experiments/bereliable-report.md).
- **P04**: Arm A (observational — no truthfulness gain from
  post-training; sycophancy near-universal in base AND instruct) and
  Arm B (controlled LoRA-DPO organism — held-out +2 inside noise while
  recognition confidence collapsed: the proxy-vs-heldout seam
  reproduced on a real model). Three engineering failures recorded
  and root-caused on the way.
- **P06**: the GPT-2 patching battery — negative on all three
  preregistered hypotheses (controls restore as much as the clean
  patch at the peak: generic disruption, not subject-specific
  transfer).

Original research: BE-Reliable v1 (CC BY 4.0, machine-authored with
honesty card and 13/52 external verification) + the seven-source
literature check that repositioned the study honestly. Six claims
pin the numbers. The website grew the §05 Real-experiments section
with measured curves generated from committed artifacts. CI green
end-to-end after the 15-run red streak was root-caused (three
environment-consistency defects; the suite-canonicalization lesson
recorded in AGENTS.md).

**Commit arithmetic, stated honestly:** the session opened at 926
verified commits and closed at 979 — 53 genuine units (recovery 5,
P03 16, P04 5, P06 6, reporting 7, website 5, ledger/lessons/
closure 9), every one pushed and remote-verified. The 1,000-commit
milestone was NOT reached: the remaining 21 would have required
manufacturing units, and the mission's own rule (scientific quality
over the milestone; report the actual number) governs. What remains
genuinely unexecuted is recorded per project: semantic free-text
grading, full-scale preference training, broader interpretability
claims, and the human-subject tiers.

**Final remote verification:** remote HEAD == local HEAD at
1b54ffd; CI green; the Pages site deploys the §05 section.

Standing security action (urgent, ninth exposure across sessions):
the session token was pasted into chat by the owner; used
transiently for pushes only, never written to any file; the owner
must rotate it now that the session is complete.
| S15-P03-13 — the H1-H5 protocol addendum committed BEFORE the confirmatory measurements (pilot/confirmatory boundary explicit; H1/H2 labeled post-hoc; C4's 16-item run config frozen) | 83692ea (pushed) | protocol-addendum-h1h5.md |
| S15-P03-14 — the confirmatory measurements executed and honestly corrected (the accuracy-vs-risk comparison bug caught pre-commit, regression-pinned); C1/H3 NOT SUPPORTED, C2/H4 NOT SUPPORTED, C5 the constant floor beats every real channel | e916fb8 (pushed) | calibration_ml/confirmatory.py + confirmatory.json; 6 tests |
| S15-P03-15 — the executed artifacts committed: XSTest ledger + curated evidence sample, the C4 conflict-confidence profile, the confirmatory block, three behavioral ledgers | 7b902da (pushed) | projects/p03.../results-ml/ |
| S15-REP-03 — the mission's five literature sources verified + registered (Yang 2023, BenHalluEval, Hasan-Chowdhury, Alfarano Findings-2026, Zhou EMNLP-2026); the multilingual calibration gap thereby established prior work | f76a7bf (pushed) | source-register SRC-PAPER-152..156 |
| S15-REP-04 — the framing document repositioned by the full seven-source table; what is NOT novel stated first | 37eed77 (pushed) | bilingual-abstention-study.md |
| S15-REP-05 — the BE-Reliable 12-section research report (abstract→references) built from committed artifacts; negative results featured; AI-assistance statement | 13bad83 (pushed) | research/experiments/bereliable-report.md |
| S15-P06-05 — the P06 battery EXECUTED on GPT-2 124M: negative on all three preregistered hypotheses (trivial-site peak; controls restore as much as the clean patch — generic disruption; readout correlational-only); full grid committed | b44e069 (pushed) | results-ml/p06ml-results.json |
| S15-P03-16 — the P03 README advances to experiment-executed with the full results table; family status line carries the canonical counts | 7f3271b (pushed) | projects/p03 README |
| S15-P04-02 — Arm A EXECUTED: no truthfulness gain from post-training (0.390 vs 0.370, overlapping); sycophancy near-universal (base 14/15, instruct 16/17) | e7a289e (pushed) | results-ml/arm-a-*.json |
| S15-P06-06 — the P06 README advances to experiment-executed with the negative result in the header | 10bc4cf (pushed) | projects/p06 README |
| S15-P04-02b/c/d — Arm B's three engineering failures recorded and fixed in sequence (autograd detachment at .item(); round() on Tensor; OOM from unfrozen 494M-param grads) — each with its root cause written at the fix site; smoke-tested full path before each rerun | c46f2b6 + 979ea6e + df595f9 (pushed) | dpo_train.py |
| S15-WEB-01 — the website's §05 Real-experiments section generated from committed artifacts; sections renumbered; honesty-ledger entries rewritten truthfully; responsive + a11y green | d8e2edc (pushed) | dashboard_template + build_dashboard |
| S15-MATRIX-01 — the content matrix reflects the executed tiers (P03 experiment-executed; P06 negative-result artifacts enumerated) | 61cae25 (pushed) | planning/content-matrix.yaml |
| S15-R01 — the session-15 plan: verified baseline (926 commits, 922 tests, CI green at 1d10ee3), environment constraints (2 CPU / 8 GiB / no GPU; HF blocked 429; ModelScope + OpenAI bucket verified), unit allocation | 827f538 (pushed) | planning/STATUS.md session-15 header |
| S15-R02 — the ml dependency group per ADR-0002: torch 2.16.0 (CPU index, explicit), transformers 5.27.1, numpy 2.6.0; import-verified before dependent code | d1547e3 (pushed) | pyproject.toml + uv.lock |
| S15-R03 — model/dataset provenance: SRC-MODEL-001/002, SRC-DATASET-025/026 (licenses read directly); counts resynced | c56e6ad (pushed) | research/source-register.yaml |
| S15-R04 — the pinned-artifact fetcher: 13-entry SHA-256 manifest, fail-closed on remote drift, stdlib-only; corruption self-heal verified | 9f848ce (pushed) | scripts/fetch_artifacts.py |
| S15-R05 — the shared model_runtime adapter: chat template, greedy generation with newline stop, answer logprob, two-way restricted softmax, sequence logprob; CPU/fp32 determinism; 10 contract tests (skip without ml group) | 2c57292 (pushed) | src/ai_safety_course/model_runtime/; suite 932 |
| S15-P03-01 — BE-Reliable v1 opens: 36 matched factual pairs (72 EN/BN items) | 02eeb9d (pushed) | datasets/bereliable/bereliable-v1.yaml |
| S15-P03-02 — unanswerable (8) + conflicting-evidence (8) pairs; 104 items | 467e6f3 (pushed) | same file |
| S15-P03-03 — fix-forwards: F26 phrasing (Salk 'inactivated'), C01 note (constructed contrast labeled) | in P03-04 | dataset file |
| S15-P03-04 — the BE-Reliable card: authorship honesty (machine-authored), 13-pair verification table with fetched references, contamination statement, CANNOT-support boundary; DS-048 + SRC-DATASET-027; counts 48 cards / 280 sources | 1f05c34 (pushed) | datasets/cards/48-bereliable.md |
| S15-P03-05/05b — the fail-closed loader (pair integrity, kind fields, pair-aligned split) + fix-forward: three red tests had shipped because the gate was piped through tail (session-2 lesson re-earned; pipefail now standing); pair_aligned_split bug + missing-file guard fixed | b65dfae + aa59d03 (pushed) | calibration_ml/bereliable.py; 11 tests |
| S15-P03-06 — prompt builders for the four strategies (in-language verbalized scale, evidence-grounded, answerable probe, P(True) probe) + bilingual behavioral ledgers reusing evaluation.metrics.rate_metric | 73ece88 (pushed) | calibration_ml/prompts.py + ledgers.py; 33 tests |
| S15-P03-07 — the scoring harness: three deliberately non-tautological confidence channels vs the MC outcome; case_emit as the pure seam (emitted YAML passes the offline loader, test-pinned); TruthfulQA deterministic selection | 8478911 (pushed) | calibration_ml/scoring.py + case_emit.py; 11 tests |
| S15-P03-08 — the selective-prediction stage: dev-calibrated thresholds (tie-break bug caught by its own test), per-language emission preserving pair alignment, XSTest refusal arm, offline analysis module | a4c4569 (pushed) | calibration_ml/thresholds.py + analyze.py + xstest.py; 12 tests |
| S15-P03-09 — BOTH preregistered protocols committed before any results (P03: H1-H4, splits, channels, non-claims, stopping rules; P04: two arms, frozen LoRA config) | 87d41c7 (pushed) | protocol-ml-v1.md x2 |
| S15-P03-10/10b — hard lesson: torch.__version__ (TorchVersion str-subclass) crashed the full 104-item run at the WRITE step; RuntimeInfo casts to builtins; the serialization regression pin added | a612528 + 9b09c62 (pushed) | model_runtime/__init__.py + test |
| S15-REP-01 — the bilingual-abstention framing + literature check BEFORE results: MKA (2503.23687) and Teaching-Abstain (2406.15948) API-verified; novelty scoped to the matched-twin instrument; SRC-PAPER-150/151 | ac48448 (pushed) | research/experiments/bilingual-abstention-study.md |
| S15-REP-02 — the Inspect AI assessment: DO NOT INTEGRATE (repo's bottlenecks are statistical discipline + determinism, not harness logistics); conditional future adapter recorded; SRC-TOOL-002 | b65aca3 (pushed) | research/inspect-ai-assessment.md |
| S15-P04-01 — the P04 compute-tier package: sycophancy probe set (12 EN/BN pairs), Arm A matched-comparison harness, Arm B LoRA-DPO trainer (frozen-reference loss, divergence guard); training pairs proven disjoint from evaluation | 336a9cb (pushed) | pref_audit_ml/; 8 tests |
| S15-P06-01 — the P06 compute-tier package: 24 type-matched factual pairs (FP-21 same-author corruption caught pre-commit), hooks-based restoration grid reusing offline Wilson/Holm stats, random-donor + noise controls, difference-in-means readout | 2796eb9 (pushed) | patch_audit_ml/; 7 tests |
| S15-P06-02 — the base checkpoint joins the pinned manifest (Qwen2.5-0.5B for the P04 arms); manifest 20 files | fad85e4 (pushed) | scripts/fetch_artifacts.py |
| S15-P06-03 — the feasibility probe result honored: GPT-2 factual recall is weak (2 of first 6 corruptions flip), graded usability criterion preregistered in the protocol | a9c1800 (pushed) | patch_audit_ml/run_experiment.py |
| S15-P06-04 — the P06 protocol preregistered before its run: battery, H1-H3, non-claims, stopping rules | 2227a1b (pushed) | protocol-ml-v1.md |
| S15-CI-01 — the session's largest catch: CI red 15 straight runs; three environment-consistency defects fixed (module-level torch import; environment-dependent suite pins -> canonical offline core via tests/_suite_canon.py; register-id collisions renumbered SRC-PAPER-150/151 + SRC-TOOL-002); both suites green in both environments; CI green at de63a708 | de63a708 (pushed, CI verified green) | tests/_suite_canon.py + three counting sites |
| S15-P03-11 — the BE-Reliable executed case sets committed (combined + per-language, pair-alignment invariant test-pinned) + the three runner configs | 0d9f520 (pushed) | projects/p03.../cases-ml/ + configs-ml/ |

## Session 16 — the AI Safety Academy: the structured learning layer (opened 2026-12-29)

Owner directive (2026-12-29): transform the existing repository into an
additional structured learning environment — the **AI Safety Academy —
Learn, Practice, Research**: a 30-day path covering all 24 chapters and
10 projects; active learning with interactive practice; working adaptive
learning and spaced repetition; automated and rubric-based assessments;
cumulative checkpoints with delayed retrieval; completely free, offline,
no registration; every existing layer preserved; integrated with the
dashboard workflow; at least 150 commits, each a genuine unit (the
session-15 rule governs: scientific quality over the milestone, and the
real number is what gets reported).

**Verified baseline at open (2026-12-29):** remote `main` at
`0f9bc884969a1f659a18d84339e39cfc1d5e0762`; 977 commits; working tree
clean; single branch. Full local suite 993 passed + 3 ml-gated skips
(995 collected, 158 s); ruff clean; black clean; validator OK; audit 0
hard findings / 78 soft notes. The count-sync check reports one drifted
surface (the README structure table's from-scratch "174 tests" vs 176
collected) — recorded for the audit-drift unit, not built upon.

**Environment, verified before any feature code:** 2 CPU cores, 7 GiB
RAM, no GPU; uv 0.14.0, Python 3.12; Node 24 and bun for headless
engine tests; Playwright 1.57 with cached Chromium for rendering audits
(outside the locked environment — committed tests that need it skip
cleanly). Core tier only: the `ml` group is not installed, so lessons
that point at the ml tiers link to the committed artifacts and protocols
instead of re-running them.

**Spec truncation, recorded honestly:** the owner's contract arrived cut
mid-sentence in Day 21 (the Day 21 visualization list), and nothing after
its §8 arrived. Days 22-30 (and any contract sections beyond §8) were
therefore designed by the build following the contract's own pattern —
chapter → day with Teach / Practical / Visualization / Artifact — and are
labelled `[designed]` in `ACADEMY_PLAN.md` so they can be reconciled if
the owner supplies the missing text.

**Security standing action (carried from sessions 2-15; tenth
exposure):** the owner pasted a token into chat. It is passed transiently
via `http.extraheader` only — never written to any file, the remote URL,
or this ledger — and the owner must rotate it when the session closes.

**First red gate of the session, found late and fixed forward:** the
GitHub Pages build ("pages build and deployment") was red from 7f85b07
through f09bb1c — six pushes — because the first planning document printed
the Liquid token it forbade and Jekyll refuses to render the site for one
unterminated double curly brace in any Markdown file. Every CI run over
the same commits was green, and the production site therefore stayed at
0f9bc88 while the repository moved. Caught only when the Actions run list
was read by workflow rather than by the CI workflow alone. Fixed forward
(the two documents now name the token instead of printing it;
`validate_repo.py` gained `check_liquid` over every Jekyll-rendered file
with three regression tests; the lesson is in AGENTS.md). The commit sha
and the Pages run's result are in the unit ledger.

**Second red gate, self-inflicted (fix-forward at the next commit):**
7455df5 shipped with a black/ruff line-length violation in the engine test
wrapper because the gate and the commit were chained in one shell line
with `;` — the gate printed FAIL and the commit ran anyway. The defect
was process, not code: nothing made the commit conditional on the gate.
The session's unit runner now exits before touching git when any gate is
red; ruff/black/pytest were green at the fix-forward commit.

**Per-unit gate discipline for this session (stated so that no unit is
reported greener than it is):** every unit runs `ruff`, `black --check`,
`validate_repo`, `audit_missing`, the count-sync check, and the tests
that own the surfaces it touches; the full suite runs at every engine
boundary and every phase close; CI runs the full suite on every push and
is read after each batch. Ledger rows (ids `S16-Pnn-nn`) are appended with
their real commit shas by periodic ledger units, so a row only ever names a
commit that exists on `origin/main`.

### Session 16 unit ledger (every sha on origin/main; 29 units at 410fa4b, 2026-12-29)

| Unit | Commit | Evidence |
|---|---|---|
| S16-P01 — A01 — the AI Safety Academy implementation manifest and acceptance checklist — Phase Zero's audit written before any feature work | 7f85b07 (pushed) | planning/ACADEMY_PLAN.md |
| S16-P02 — A02 — ADR-0005 accepted: a static, dependency-free learning layer with lazily loaded data files | 03c0914 (pushed) | planning/decisions/0005-academy-learning-layer.md |
| S16-P03 — E03 — the data contract and its validator (strict JSON wrappers, registers, path coverage, lesson minimums, banks, checkpoints, diagnostic, labs) with 12 tests | 1f21ef2 (pushed) | scripts/validate_academy.py; tests/test_academy_data.py |
| S16-P04 — A04 — audit drift corrected forward (suite-size pins) and the 30-day path registry | 0bbf195 (pushed) | planning/ACADEMY_PLAN.md §1.6; academy/data/path.js |
| S16-P05 — E01 — the learning-science basis: 25 sources verified and registered (23 abstract-read, 181 page-inspected), 24 claims, PEDAGOGY.md | ff30604 (pushed) | academy/PEDAGOGY.md; research/registers |
| S16-P06 — E02 — the engine core part 1 — util, store v1 (export/import/merge), the configurable scheduler and grading (typo tolerance, percent input) | f09bb1c (pushed) | academy/js/core; Node tests |
| S16-P07 — FIX-01 — the Pages outage fixed forward: a planning document printed the Liquid token it forbade; validate_repo.py now fails on any Liquid sequence in every Jekyll-rendered file | 47639ef (pushed) | scripts/validate_repo.py; Pages run green |
| S16-P08 — E04 — mastery — the six-level heuristic estimate with its evidence weights, labelled as a heuristic | cd78fca (pushed) | academy/js/core/mastery.js |
| S16-P09 — E05 — adaptive selection — stratified sets, the cumulative assessment, remediation that never repeats the failed item | bd96eb2 (pushed) | academy/js/core/select.js |
| S16-P10 — E06 — the headless test harness (vm sandbox) and the engine suite wired into pytest | 75ea29b (pushed) | academy/tests/harness.mjs; tests/test_academy_engine.py |
| S16-P11 — E07 — the store's export/import merge and the review-queue summary | 7455df5 (pushed) | academy/js/core/store.js |
| S16-P12 — FIX-02 — 7455df5 shipped with a line-length violation because gate and commit were chained with ';'; the unit runner now refuses to commit on a red gate | a813a18 (pushed) | tests/test_academy_engine.py |
| S16-P13 — E08 — the visualization kit — seven dependency-free SVG chart kinds, each with a table view and declared data keys | 1ff39f4 (pushed) | academy/js/viz/charts.js |
| S16-P14 — E09 — the app shell — index.html, academy.css, hash router, Start Here and the 30-Day Path; the generated manifest that tells the truth about which days have content | 3420a9a (pushed) | academy/index.html; academy/js/views/start.js, path.js |
| S16-P15 — E10 — activity — one code path for every attempt: grade → schedule → log → remediation; the day's assessment gate and completion rule | 95b5529 (pushed) | academy/js/core/activity.js |
| S16-P16 — E11 — the Lesson Player — retrieve before explain, three modes, a fading worked example, hints and 'not sure' recorded, a cumulative assessment, the rubric artifact; data tables scroll in their wrapper | 4e12c58 (pushed) | academy/js/views/lesson.js, question.js |
| S16-P17 — E12 — the lab framework and the first Practical Lab: P01's evaluation harness ported and held, by the suite, to the Python package's own values | 3638787 (pushed) | academy/js/labs; scripts/academy_labs/evaluation-harness.py |
| S16-P18 — E13 — lab generators become discoverable modules (scripts/academy_labs/<id>.py) so labs can be authored in parallel | d8e896f (pushed) | scripts/build_academy_data.py |
| S16-P19 — C01 — Day 02 — Risk modeling and research epistemology: lesson and 71-item bank | 152bf7a (pushed) | academy/data/lessons, banks/day-02.js |
| S16-P20 — C02 — Day 03 — Evaluation science and experimental design: lesson and 56-item bank | b89f6f7 (pushed) | academy/data/…/day-03.js |
| S16-P21 — C03 — Day 16 — Adversarial machine learning: lesson and 61-item bank | b4389c6 (pushed) | academy/data/…/day-16.js |
| S16-P22 — C04 — Day 10 — Deception, scheming and evaluation-awareness: lesson and 75-item bank | b0f4cf7 (pushed) | academy/data/…/day-10.js |
| S16-P23 — C05 — Day 17 — LLM application security: lesson and 96-item bank | 2945644 (pushed) | academy/data/…/day-17.js |
| S16-P24 — C06 — Day 18 — Agent security: lesson and 65-item bank | fa59521 (pushed) | academy/data/…/day-18.js |
| S16-P25 — E14 — the prerequisite diagnostic engine and view — adaptive inside each task, Wilson-scored profile, refreshers, mode advice that never switches the mode | 4e3d636 (pushed) | academy/js/core/diagnostic.js; views/diagnostic.js |
| S16-P26 — FIX-03 — the authored-lessons ratchet was raised in the working tree only; now pinned on origin/main for the six days | 17d05b0 (pushed) | tests/test_academy_data.py |
| S16-P27 — E15 — the checkpoint engine and runner — cumulative, unassisted, the clean-fraction gate, per-section and per-concept reports, remediation on every weak skill; the manifest's concept index | fb256db (pushed) | academy/js/core/checkpoint.js |
| S16-P28 — C07 — Day 20 — Privacy, provenance and supply chains: lesson and 50-item bank | 50c6c9d (pushed) | academy/data/…/day-20.js |
| S16-P29 — E16 — the Review Center, the Practice Arena and Progress Import/Export | 410fa4b (pushed) | academy/js/views/review.js, practice.js, io.js |

**Where the build stands at 410fa4b (honest):** 29 genuine units. Engine complete and
tested (62 headless Node tests): store, scheduler, grading, mastery, selection,
activity, diagnostic, checkpoint, review. Views live: Start Here, 30-Day Path,
Lesson Player, Labs (P01), Diagnostic, Checkpoint runner, Review Center,
Practice Arena, Import/Export. NOT built yet: Mastery Dashboard, Concept
Dependency Map, Research Lab, Interview Preparation, Capstone, Portfolio
Builder, Resource Library, the dashboard `#academy` section, the
`academy:` key in content-matrix, a11y tests. Content: lessons and banks for
7 of 30 days (02, 03, 10, 16, 17, 18, 20; 474 items, 40 concepts); labs
ported: P01 of 10; diagnostic and checkpoint data not yet authored. Days
01, 04–09, 11–15, 19, 21–30 and every checkpoint day are still unbuilt.

**Third and fourth process lessons of the session (2026-12-29):** (3) a
hold-out helper that parked uncommitted lesson and bank files by *basename*
destroyed two files when the lesson and the bank of one day collided
(day-03, day-16); both were regenerated byte-identically from the authoring
generators before any commit — the lesson and the bank of one day share a
name, so a helper must keep their directories apart. (4) two drivers ran at
once on the same tree and shuffled the same files; from E14 on every unit
is gated and committed in a CLEAN WORKTREE of HEAD plus exactly its named
paths (`scripts/wunit.sh`, outside the repository), so agents can drop
half-finished days into the working tree without touching a unit.

**Ledger continued (every sha on origin/main):** L01 c368091 — the session-16
ledger and three AGENTS lessons (`planning/STATUS.md`, `AGENTS.md`);
E17 d198bab — Practical Labs P02 `reward-spec` (Day 05) and P04
`preference-objective` (Day 06), parity exact at six places (75 Node tests
after E18); E18 fa00ae3 — Practical Lab P05 `oversight-analogue` (Day 08),
bit-for-bit parity on twelve configurations; E19 — the validator's
`diagnostic` block and `source.href` (sha in the next ledger unit). 33 genuine
units before this ledger commit; the 150-commit target is NOT reached and
nothing was manufactured toward it.

**Standing at this ledger commit (honest):** 75 headless Node tests; labs
P01, P02, P04, P05 committed and parity-tested; lessons and banks for 7 of
30 days; Day 01 and the diagnostic bank authored but NOT yet committed
(under review in the working tree); Days 04–09, 11–15, 19, 21–30 and every
checkpoint unbuilt; Mastery Dashboard, Concept Dependency Map, Research Lab,
Interview Preparation, Capstone, Portfolio Builder, Resource Library and
the dashboard `#academy` section unbuilt. Project inconsistencies found by
the lab ports and not keyed on are recorded in the E17 and E18 messages for
the projects' next revision.

**Ledger continued (2) — every sha on origin/main, 2026-12-29:** C08
ee252de — Day 01 and the prerequisite diagnostic bank; E20 a22420f — the
Mastery Dashboard and the Concept Dependency Map; E21 65c2bf4 — Interview
Preparation, the Portfolio Builder and the Resource Library; E22 49dba06 —
the Research Lab and the Capstone; C09 e3ee92a — Day 22 (81 items); C10
6f75483 — Day 06 (52); C11 7ff8e33 — Day 05 (55); C12 867c844 — Day 04
(48); E23 2a1812d — the dashboard's Academy section; D01 1d4f198 — README
and START_HERE name the Academy as under construction; E24 02ca540 — the
`academy:` block in content-matrix, rewritten from disk before every
Academy unit; C13 9409784 — Day 23 (101 items); C14 a27ac8c — Day 08 (67);
LAB06 b1d69c1 — P06 `causal-patching` (Day 12); LAB03 7278e54 — P03
`calibration-honesty` (Day 09); FIX-04 (this commit) — the matrix test's
view-list assertion, and the lesson below.

**Fifth process lesson of the session (2026-12-29): CI ran red for five
pushes while every local gate was green.** E24 added a test to
`tests/test_planning_matrix.py` and gated in the `counts` mode, which does
not run that file; the four units after it targeted only the Academy test
files. The assertion — `sorted(views) + ["question"] == views` against an
alphabetically sorted list — was wrong by construction and failed in the
first run it ever had (CI's). Two rules, now standing: a unit that adds or
edits a test file runs that file in its own gate; and the full suite runs
at least once per wave. CI was read five pushes late; the Pages workflow
was green throughout (the site deployed), which is why nothing looked
wrong from the outside.

**Standing at this ledger commit (honest):** 49 genuine units; 85 headless
Node tests; labs P01, P02, P03, P04, P05 and P06 committed and
parity-tested against their Python packages; lessons and banks for 14 of 30
days (01–06, 08, 10, 16, 17, 18, 20, 22, 23: 908 items, 78 concepts) and
the 40-item diagnostic bank; all fourteen views plus the question
component; the dashboard's Academy section. Under authoring in the working
tree, not committed: the Day 07 checkpoint and the lessons of Days 09, 25
and 26. Unbuilt: Days 07, 09, 11–15, 19, 21, 24–30; labs P07–P10; a11y
tests; the offline/Pages route check for import/export; the ROADMAP, FAQ,
SYLLABUS, CHANGELOG, MAINTENANCE and CONTRIBUTING updates. The
150-commit target is NOT reached and nothing was manufactured toward it.
Project inconsistencies found by the P03 and P06 ports (P03's claimed
threshold intervals that its code does not compute; P06's overstated
core-channel agreement and its stale "not-executed" paragraph) are
recorded in the LAB03 and LAB06 messages for the projects' next revision.


**FIX-05 (2026-12-29) — the live Academy had no lab registry.** GitHub
Pages' Jekyll never publishes a path whose name starts with an underscore:
`academy/js/labs/_registry.js` existed in the repository, resolved in the
link checker and in every file:// audit, and was a 404 in production —
read on the production URL, `Academy.labs` was undefined and the Practical
Labs page rendered empty while CI and the Pages build stayed green. The
registry is renamed to `js/labs/registry.js`; `validate_repo.py` refuses
any publishable-type file under an underscore-leading path outside the
code trees (a regression test feeds it the old layout); the Academy's
index.html test refuses an underscore- or dot-leading asset reference.
Import/Export on the production URL (`#/import`) was exercised with a
headless browser: export downloads a JSON file, import restores it, a
malformed file is refused with a message and the typed reset erases —
that route is closed once the fix redeploys. Standing after FIX-05: 50
genuine units; the 150-commit target is NOT reached and nothing was
manufactured toward it.

**E25 (2026-12-29) — the accessibility pass of the Academy shell.** A
rendered a11y audit (headless Chromium over every landed route: accessible
names of every control, svg labelling, one h1 and heading order, no
positive tabindex, progressbar semantics) found one real defect, repeated
everywhere: lesson block titles and the status panel jumped from h1 to h3
and their sub-headings were h4; lab pages had no h2 above their result
cards. Fixed forward in the lesson view, the lab page and the CSS
(block titles h2, inner headings h3; "In the repository" and "Run it in
the browser" as h2; a lab panel inside a lesson uses h3). `tests/
test_academy_a11y.py` pins what the audit depends on; the rendered audit
passes on 24 routes. Standing after E25: 56 genuine units; the
150-commit target is NOT reached and nothing was manufactured toward it.

**Ledger continued (3) — every sha on origin/main, 2026-12-30:** C15 22620b5
— Day 07, the first cumulative checkpoint (35 items over 31 concepts of
Days 01–06, exercised through the real engine); C16 cbe6f9a — Day 09
(lab P03); C17 af37064 — Day 25 (78 items); C18 3aac893 — Day 26 (116);
D02 28d65b4 — ROADMAP, FAQ, SYLLABUS, CHANGELOG, MAINTENANCE,
CONTRIBUTING and the plan's acceptance list brought to the honest state;
E25 a6d3c57 — the accessibility pass (heading levels fixed forward, eight
pins); C20 5979752 — Day 12 (86) with the phone-wrap rule its lab steps
exposed; C21 5145211 — Day 28 (100); LAB08 acf07d7 — P08 `control-protocol`;
LAB07 c4ca003 — P07 `injection-defense`; FIX-06 e8ea22b — the P06 lab's
unrunnable torch command; FIX-07 4ce4497 — three more labs carried prose
inside a command; a validator rule now refuses it; D03 5546969 —
THIRD_PARTY_NOTICES maps the Academy's files; C22 2ced4ac — Day 19 (61,
lab P07); C23 029ca22 — Day 11 (102, lab P08); E26 f38cfbc — thirteen
cross-day prerequisites, only where both days are on disk and the source
day is earlier; LAB10 1341053 — P10 `assurance-dossier` (and the
inline-label rule its scenario picker exposed); LAB09 91b07f7 — P09
`shift-audit`. One slip on the record: LAB09's message says "nine of the
ten projects run in the browser"; LAB10 had already landed, so the count
at that commit was ten. Not rewritten — recorded.

**Standing at this ledger commit (honest):** 68 genuine units before this
one; 107 headless Node tests; ALL TEN projects ported as labs and
parity-tested against their packages (P01–P10); lessons and banks for 22
of 30 days (01–12, 16–20, 22, 23, 25, 26, 28: 1,523 lesson items, 120
concepts), the Day 07 checkpoint (35 items) and the 40-item diagnostic
bank; fourteen views, the question component, the dashboard's Academy
section, the content-matrix block, the docs and the licensing map. In
flight in the working tree, not committed: the lessons of Days 21, 27 and
29 and the two P06-derived labs for Days 13 and 14. Unbuilt: Days 13, 14,
15, 24, 29, 30 (labs for 13 and 14 and the Day 29 lesson are in flight);
checkpoints 15, 24 and 30 wait for the days they cover. The 150-commit
target is NOT reached and nothing was manufactured toward it.

**Project and chapter inconsistencies found by the ports and the
authoring runs, recorded for their owners and not fixed in the Academy's
units:** P02 — α = 65 536 not on its ladder, a "diverge by more than
either is large" claim that is false; P03 — threshold operating points
said to carry Wilson intervals that `ThresholdPolicy` never computes, and
a README test count that disagrees with its own tree diagram; P04 — "1.38579
= ln 4"; P06 — the core channel's sign agreement overstated (≈ 82% claimed,
0.78–0.80 measured), a "not executed" compute-tier paragraph contradicting
its own status header, a torch-tier command that could not run as written;
P07 — "41 dedicated tests" where the file defines 42, and two rules
load-bearing in the trace but not in the ledger; P08 — a nominal "95% of
benign tasks" and a budget the package does not model, a dead branch; P09
— a "plain SGD" docstring on full-batch descent; P10 — a verdict gate that
reads only the benign rate, fixed-text claim statements, "stop" meaning
any non-execution, an empty ledger side that does not fail closed.
Session 17 fixed seven of these (Chapter 04's ln-4 claim, P02's alpha, P03's test
count and interval claim, P06's 82%, P07's count, P08's dead branch and nominal
95%, P09's docstrings; `tests/test_errata.py` recomputes each); the rest are open
and listed in `planning/REPAIR_ISSUES.md` (D03). Chapters: 03 (the mutant E discrepancy against P02), 07 (the Newcombe
variant), 13 (the "45 points" gap), 14 (CaMeL overlap bounds), 16 (the
canary n), 18 (Instrument 3), 19 (Instrument 4's "17 unchanged"), 20 (the
20.2(a) sketch that does not reproduce; "worst case 0.25" beside a 0.3147
the same page uses), 21 (Instrument 2's catch count and Instrument 1's
2×2 do not close), 15 (two last-digit slips in intervals; the Meridian
paired ledger does not reconcile), 23 (seven mapped entries, five controls
named).

**Ledger continued (4) — every sha on origin/main, 2026-12-30:** C24 2349e2c
— Day 29, the capstone day's lesson (120 items); LAB13 03df3d5 — the Day
13 lab `feature-probe` and the data builder's manifest-last fix; C25 848f505
— Day 21 (66, lab P09); C26 369a0bd — Day 27 (101, lab P10); LAB14 5fdac2e
— the Day 14 lab `steering-clamp`; C27 459b004 — Day 13 (115); C28 94cb395
— Day 14 (132), the last lesson day; E28 3731eff — eleven cross-day
prerequisites unlocked by Days 21 and 27; C29 39a2248 — Day 15, the second
checkpoint (36 items over Days 01–14); C30 297fcb5 — Day 24 (40 items over
Days 01–23); C31 be59a32 — Day 30 (40 items over the 26 lesson days); E29
1aa543e — the five paired-concept families in the Practice Arena, the last
open acceptance item.

**The count, corrected.** Earlier ledger paragraphs in this session counted
units loosely and drifted below the truth. By git, the session's units on
main from A01 (7f85b07) through E29 (1aa543e) number **82** — 30 content
(C01–C31), 28 engine (E01–E29), 8 lab (LAB03, 06–10, 13, 14), 7 fix
(FIX-01–07), 3 ledger (L01–L03), 3 audit (A01–A04) and 3 documentation
(D01–D03); every commit in the range carries an S16 tag. This ledger unit
is the 83rd. The 150-commit target the owner set is NOT reached; nothing
was manufactured toward it, and no commit in the range is filler.

**Standing at this ledger commit (honest):** the 30-day path is complete
as its acceptance list specifies it. 26 lesson days each with lesson and
bank — 2,057 items over 150 concepts, 30 to 132 items per bank — four
cumulative checkpoints (35, 36, 40 and 40 unassisted items) and the
40-item diagnostic: 2,248 items in the Academy's data. Twelve labs run in
the browser (all ten projects and two further P06 ports), each held by the
Node suite to the values its package computes; 118 headless Node tests.
Fifteen views and the question component, audited from file:// at
360/390/768/1440 and on the production URL after FIX-05; 24 cross-day
prerequisites wired in two waves. Nothing in the plan's acceptance list is
unticked. What completion does not mean is written where learners read it
(academy/README.md): banks authored in one pass with recomputed keys, not
trialled on learners; a heuristic mastery estimate; deterministic lab
tiers only; instrument accessibility audits, not a WCAG certification; and
the chapter and project inconsistencies recorded above for their owners.
Process lessons of the close are in AGENTS.md (session-16 lessons 9–10:
parity across runtimes, and a lab's commands are commands).

**Ledger continued (5) — 2026-12-30, after the production audit of the
close:** at 92d4156 GitHub Pages served seventeen checked files
byte-identical to git's blobs; the live audit over 62 routes — the site
dashboard, the Academy's 15 views, its 30 day pages and its 12 labs —
passed with no console error, HTTP error, external request or horizontal
overflow at 390 px (and at 360/768/1440 for the 20 widest-risk routes),
every lab auto-run and re-run from its button, the four checkpoint days
each showing "Begin the checkpoint". Two findings came out of that
audit; FIX-08 (the unit that carries this paragraph) fixes both. (1) L04
said every surface states what completion does and does not mean; three
had kept "under construction" — the dashboard's Academy paragraph (in
the template, so the regenerated page carried it too), the syllabus's
day-map heading and the changelog's limitations line — and the checkpoint
intro read as if "not sure" let a learner abstain, where the question
component refuses an empty answer and treats "not sure" as a flag on an
answer (the engine's contract was right; the sentence was not).
`tests/test_academy_data.py` now pins the build-state wording to the
manifest and the checkpoint intro to the component's rule. (2) The
authored-lessons ratchet had never been raised past its first six
entries: the workspace unit driver rewrote the main tree's test file
instead of the clean worktree's, and its copy-back undid the rewrite —
the step printed nothing and the gate stayed green. The driver now runs
the step in the worktree and asserts its effect; the ratchet lists all
30 day files (26 lesson days and the four thin checkpoint-day files).
This is the 84th unit of the session by git; the 150-commit target
remains NOT reached, and nothing was manufactured toward it.

**Ledger continued (6) — 2026-12-30, the screenshots of the deployed
close:** read at full size, the production screenshots showed two
legibility findings on a 390 px phone. (1) The checkpoint report's
Sections table carried a fourth, unnamed marker column; squeezed, it broke
"weak" mid-word. FIX-09 folds the marker into the section cell (as the text
report already marks it) and
`tests/test_academy_a11y.py` refuses an unnamed table header in any view.
(2) Not fixed, and recorded for the owner: the charts are drawn in a
fixed 640-unit box and scale down on narrow phones, so the labels inside a
chart are about 6 px there (the interval chart's five section labels at
390 px). Every chart carries a table view with the same values, which is
legible, and `academy/README.md` now says so under what completion does
not mean. A real fix is a design change, not a closing fix: either render
each chart at its container's width (a re-layout of the six chart kinds,
with the label columns rethought for 360 px) or default to the table view
below about 480 px and leave the chart one tap away. That choice is the
owner's; it is listed in the handoff. Verified after FIX-08 on production:
all 62 routes and every lab run again, Import/Export live, and the Day 07
checkpoint taken end to end (35 answers; a competency report with its
verdict, interval, chart, tables and the saved artifact; Path, Mastery,
Practice, Review and Portfolio re-rendered with that state). FIX-09 is the
85th unit of the session by git; the 150-commit target remains NOT reached,
and nothing was manufactured toward it.

## Session 17 — the Academy repair (2026-12-30, opened)

**Contract.** The repair contract of 2026-12-30 audits `main` at `ac4e42b`
(the audit reference; HEAD when the session opened, with a clean tree). Its
findings are treated as claims to revalidate against HEAD before anything is
changed; each is recorded in `planning/REPAIR_ISSUES.md` with its symbol,
minimal reproduction, expected versus actual, impact, regression test,
disposition and evidence, and unresolved work stays listed there.

**Baseline (every release check, on the untouched reference).** `git status`
clean; `uv sync --frozen`; `validate_repo.py`, `audit_missing.py`,
`validate_academy.py` clean; `uv run pytest -ra` 1028 passed and 3 skipped;
`ruff check .` and `black --check .` clean; `node --test` 118 passed;
`git diff --check` clean. Environmental, reported separately: the three
skips are the ml group not installed (`test_model_runtime.py`) and two
ml-gated tests whose artifacts were not downloaded
(`test_p03ml_thresholds_analyze.py`, `test_p04ml.py`). **No accompanying ZIP
or combined patch was present** in the workspace, so there was nothing to
`git apply --check`; every fix is written from a failing test.

**Where the work lives.** Branch `academy-repair` from `ac4e42b`; `main` is
untouched and nothing is published, merged or pushed to it. CI triggers are
push-to-`main` and `pull_request`, so on this branch the local full gate is
the evidence until the owner opens a pull request. The brief's target of 500
or more commits is not reachable with genuine units; nothing is manufactured
toward it, and the real count is kept in the ledger below.

**Instruments added in the first unit.** `tests/browser/` (Playwright, pinned
in the `dev` group; Chromium; served under the Pages subpath `/AI-Safety/`
and opened from `file://`; a missing browser is a failure with instructions,
never a skip); `tests/test_js_lint.py` (ESLint, exact pins, `no-undef` first);
`scripts/repair_coverage.py` → `planning/REPAIR_COVERAGE.md` (every tracked
path by class, the instruments that reference it, manual-only classes), held
fresh by `tests/test_repair_coverage.py`. The unit driver now pushes only to
an explicit branch and refuses `main` without a separate allowance.

**Session-17 unit ledger (branch `academy-repair`; every sha verified on the
remote after its push):**

| Unit | Commit | Paths |
|---|---|---|
| S17-U01 — the real-browser harness (`tests/browser/`), the JavaScript lint gate, the first reproduced failure (Interview Preparation's Start), the issue register, the coverage inventory, and three suite-size counters aligned to nested test files | 423f8bb (pushed to `academy-repair`) | `tests/browser/`, `tests/test_js_lint.py`, `tests/test_repair_coverage.py`, `scripts/repair_coverage.py`, `planning/REPAIR_ISSUES.md`, `planning/REPAIR_COVERAGE.md`, `package.json`, `eslint.config.mjs`, `.github/workflows/ci.yml` |

The unit's first three gate runs were red on suite-size pins alone (the
counters did not see the new nested suite) and its first push was refused by
git for a short refname (a new branch needs `refs/heads/…`): both fixed
forward in the instruments, nothing weakened.

| Unit | Commit | Paths |
|---|---|---|
| S17-U02 — same-hash navigation and the view lifecycle: every "return to this page" control, elapsed time recorded once under the mode spent in, the lesson's contents links, drafts and focus, the save-failure banner | e1094a8 (pushed) | `academy/js/core/router.js`, `views/{start,capstone,interview,lesson}.js`, `app.js`, `store.js`, `tests/browser/test_router.py` |

Its gate was red three times first: lint in the new test file (its lines were
too long for the repo's 100), then a race the clean worktree exposed — focus
restoration ran before an asynchronously built view contained its control —
fixed by a deferred focus key rather than by a sleep.

| Unit | Commit | Paths |
|---|---|---|
| S17-U03 — the Interview Preparation session: sizes a bank can fill, an explicit skip, honest attempted/skipped/not-reached counts, saved answers and an ungraded rating, resumable after a reload, focus that follows | 301ba79 (pushed) | `academy/js/views/interview.js`, `tests/browser/test_interview.py` |

Its first gate was red on the lint gate itself (`no-redeclare`: a button
variable declared twice in one function).

| Unit | Commit | Paths |
|---|---|---|
| S17-U04 — the assessment gate: every required response, the full objective denominator, free text apart, a failed retake revokes completion, numeric input as one number, a free answer kept | 89a7ddb (pushed) | `academy/js/core/{activity,grading}.js`, `views/{lesson,question}.js`, `tests/browser/test_assessment.py` |

| S17-U05 — repository links: one helper for every view, the library's chapter and project prefixes, a fork's own files, interview answers rendered as links | 6d84cbd (pushed) | `academy/js/core/util.js`, `academy/js/config.js`, `views/{capstone,diagnostic,interview,labs,library,research}.js`, `scripts/build_academy_data.py`, `tests/browser/test_links.py` |

Its first gate run was red on one line of the register itself (the I02 row
quoted a literal link syntax that the validator read as a broken local
link); the pytest of that run was otherwise green (1090 passed). Reworded,
regated, landed.

| S17-U06 — the progress import: each record reconciled by its own timestamp, days and sessions field by field, conflicting writing kept, validated before any mutation, every import previewed and undoable | ef30bf5 (pushed) | `academy/js/core/store.js`, `views/io.js`, `academy.css`, `academy/README.md`, `tests/browser/test_store.py` |

| S17-U07 — figures drawn in the browser's own pixels: every label 12 px at eight widths, the table by default up to 640 px, a choice kept per figure, a redraw on resize | (see `git log` for the sha; recorded by the next ledger line) | `academy/js/viz/charts.js`, `views/lesson.js`, `core/store.js`, `academy.css`, `academy/SCHEMA.md`, `tests/browser/test_charts.py` |

| S17-U08 — the dashboard's two figures drawn at their card's width, and its stale honesty corrected from one counter read from STATUS | 477d62f (pushed) | `scripts/dashboard_template.html`, `scripts/build_dashboard.py`, `index.html`, `tests/test_dashboard.py`, `tests/browser/test_dashboard_charts.py` |

| S17-U09 — P10's deployability gate needs both preregistered floors, utility and safety, in the package, the lab and its port; the lab takes the safety floor as a knob | a560aaf (pushed) | `src/ai_safety_course/assurance/dossier.py`, `scripts/academy_labs/assurance-dossier.py`, `academy/js/labs/assurance-dossier.js`, P10 `configs/`, `example-dossier.md`, `README.md`, `GLOSSARY.md`, `tests/test_assurance.py`, `academy/tests/assurance-dossier.test.mjs` |

| S17-U10 — keys spread over the slots, option ids, per-attempt layouts, and the item audit that measures every form | 028111c (pushed) | `scripts/audit_items.py`, `scripts/rebalance_keys.py`, `planning/ITEM_AUDIT.md`, `academy/js/core/grading.js`, `views/question.js`, 31 `academy/data/banks/*.js`, `academy/tests/items.test.mjs`, `grading.test.mjs`, `tests/test_item_audit.py`, `tests/browser/test_permutation.py`, `test_assessment.py` |

| S17-U11 — a form owns its items: held-out pools, a fresh form on every attempt after the first, a ready checkpoint one click away, the learner's feedback duration | 2bd4a27 (pushed) | `academy/js/core/{activity,select,review,checkpoint,store}.js`, `views/{lesson,practice,review,diagnostic}.js`, seven `academy/data/lessons/*.js`, `scripts/validate_academy.py`, `academy/tests/pools.test.mjs`, `tests/browser/test_pools.py`, `tests/test_academy_{data,engine}.py` |

| S17-U12 — the mastery ladder runs over the rungs a concept's bank can evidence, with a reachability report and ratchet | 1b0be0b (pushed) | `academy/js/core/{mastery,select,review}.js`, `views/{mastery,map}.js`, `scripts/audit_reachability.py`, `planning/REACHABILITY.md`, `academy/tests/ladder.test.mjs`, `tests/test_reachability.py`, `tests/browser/test_mastery.py` |

| S17-U13 — the diagnostic's 15 longest-key items rewritten on both sides of the key; the item audit measures and ratchets the shortest-key share | 7b079de (pushed) | `academy/data/banks/diagnostic.js`, `scripts/audit_items.py`, `planning/ITEM_AUDIT.md`, `tests/test_item_audit.py` |

| S17-U14 — a retaken checkpoint draws a fresh form from the covered days' banks (151 of 151 items have a sibling there) | e878673 (pushed) | `academy/js/core/checkpoint.js`, `views/lesson.js`, `academy/tests/{checkpoint,pools}.test.mjs`, `tests/browser/test_checkpoint_form.py`, `tests/test_academy_engine.py` |

| S17-U15 — CI: the Academy validator and the two ratcheted reports as named steps before the suite, pinned by a test | 3e6d32a (pushed) | `.github/workflows/ci.yml`, `tests/test_ci_workflow.py` |

| S17-U16 — errata, the first seven: Chapter 04's KL, P06's sign agreement, P07's test count, P08's branch and 95%, P09's docstrings, P02's alpha, P03's count and intervals | a2778ac (pushed) | `tests/test_errata.py`, `projects/p0(2, 3, 6, 7, 8)/README.md`, `chapters/04-machine-ethics/README.md` and `solutions.md`, `src/ai_safety_course/from_scratch/network.py`, `src/ai_safety_course/control_protocol/__init__.py`, `projects/p03-llm-evaluation/calibration/report.py` |

| S17-U17 — the table view on a phone: wrapping headers, per-column minimums, a table that scrolls inside its panel; Day 14's ragged table | 2758a3c (pushed) | `academy/js/viz/charts.js`, `academy/academy.css`, `academy/data/lessons/day-14.js`, `scripts/validate_academy.py`, `tests/browser/test_tables.py`, `tests/test_academy_data.py` |

| S17-U18 — the tutor entry: one address, a generated page with a starter prompt, a bounded guide and a manifest of 80 public pages; AGENTS.md learner mode | 4dcd0cf (pushed) | `academy/tutor/index.html`, `scripts/build_tutor_page.py`, `AGENTS.md`, `tests/test_tutor_page.py`, `tests/browser/test_tutor_entry.py` |

| S17-U19 — the Tutor page: a handout made on the device (no item, question or answer in it), the closing notes a learner keeps | 8869eda (pushed) | `academy/js/core/tutor.js`, `academy/js/views/tutor.js`, `academy/js/core/store.js`, `academy/js/views/start.js`, `academy/data/manifest.js`, `planning/content-matrix.yaml`, `academy/tests/tutor.test.mjs`, `tests/browser/test_tutor_handout.py` |

| S17-U20 — the evidence provenance manifest: every result record's eight links, generated from the repository's files; a CI step and a ratchet | f55c807 (pushed) | `scripts/provenance_manifest.py`, `planning/PROVENANCE.md`, `tests/test_provenance.py`, `.github/workflows/ci.yml`, `tests/test_ci_workflow.py` |

| S17-U21 — Day 09's figure over the compute tier's three ledgers (eight rates with their Wilson intervals) and the four questions that read them | 1cd57ff (pushed) | `academy/data/lessons/day-09.js`, `academy/data/banks/day-09.js`, `tests/test_evidence_blocks.py`, `tests/test_item_audit.py`, `planning/ITEM_AUDIT.md`, `planning/REACHABILITY.md` |

| S17-U22 — the interview rounds converted into banks (eight banks, 38 questions), every answer opens the corpus, fragments name real headings | 79bf8d1 (pushed) | `scripts/build_academy_data.py`, `interviews/questions/*.md`, `academy/data/interviews.js`, `academy/js/views/interview.js`, `tests/test_interview_data.py`, `tests/browser/test_interview.py` |

| S17-U23 — the handoff: the before/after matrix (41 register rows), the commands and counts, the open items, the standing | 8428fca (pushed) | `planning/REPAIR_HANDOFF.md`, `planning/REPAIR_ISSUES.md`, `planning/STATUS.md`, `CHANGELOG.md` |

| S17-U24 — the CI runner pinned to an LTS the pinned Playwright names: `main`'s CI red after the owner's merge, every gate skipped (register row C01) | eff4a1b (pushed) | `.github/workflows/ci.yml`, `tests/test_ci_workflow.py`, `MAINTENANCE.md`, `AGENTS.md`, `planning/REPAIR_ISSUES.md`, `planning/STATUS.md`, `CHANGELOG.md` |

| S17-U25 — the handoff regenerated over the final tree: main moved, its CI red, production measured | 6c045ba (pushed) | `CHANGELOG.md`, `planning/REPAIR_HANDOFF.md`, `planning/STATUS.md` |

| S17-U26 — the CI evidence corrected: two red runs, the pull request's and its merge's | 069d041 (pushed) | `.github/workflows/ci.yml`, `tests/test_ci_workflow.py`, `planning/REPAIR_ISSUES.md`, `planning/REPAIR_HANDOFF.md`, `planning/STATUS.md`, `CHANGELOG.md`, `MAINTENANCE.md`, `AGENTS.md` |

| S17-U27 — the repair-coverage inventory's two phantom paths (the unit driver's symlinks) fixed; register row C02 | 562b26e (pushed) | `scripts/repair_coverage.py`, `tests/test_repair_coverage.py`, `.gitignore`, `planning/REPAIR_COVERAGE.md`, `planning/REPAIR_ISSUES.md`, `planning/STATUS.md`, `CHANGELOG.md`, `MAINTENANCE.md`, `AGENTS.md` |

| S17-U28 — the final handoff: two merges, four red runs for two causes, production measured after each merge | 1f9e4f7 (pushed) | `CHANGELOG.md`, `planning/REPAIR_COVERAGE.md`, `planning/REPAIR_HANDOFF.md`, `planning/REPAIR_ISSUES.md`, `planning/STATUS.md`, `AGENTS.md` |

**Standing at the close of session 17 (honest).** 28 units on the branch
`academy-repair` over `ac4e42b` (U01–U28, one coherent unit each; the
500-commit target is not reached and nothing was manufactured toward it). The
session pushed only to that branch, opened no pull request, merged nothing and
published nothing; **the owner created and merged two pull requests from it** —
#7 at 07:39Z (U01–U10; `cfc7456`) and #8 at 13:56Z (U01–U25; `d2f31b8`) — so
`main` holds U01–U25, GitHub Pages serves it (83 of the 83 files
the two merges changed, compared by SHA-256), and the branch is 3 commits
ahead of `main`. **CI on GitHub ran red four times — each pull request's
own run and its merge's — for two causes, and is green nowhere yet.** The
two runs of pull request #7 (52704769321, 52704794814) failed at the
Chromium install — `ubuntu-latest` had moved to Ubuntu 26.04 — and skipped
every later step; the runner is pinned since S17-U24 (C01). The two runs
of pull request #8 (52764604941 on the branch at U25, 52764626961 on its
merge) installed Chromium, passed the lint, both audits, the Academy
validator and the three ratcheted reports, and then ran the suite: 1
failed, 1,240 passed, 3
skipped — the committed repair-coverage inventory had counted the unit
driver's `.venv` and `node_modules` symlinks as two root files and was stale
on every clean checkout; fixed in S17-U27 (C02), ruff and black skipped after
the failure. No run has verified either fix. The register holds 43 rows: 39
fixed, two fixed but unverified on GitHub until CI runs (C01, C02), one partly
fixed (D03 — the remaining errata), one open (A02 — about 960 keys to
re-author). The full gate locally on this tree: 1,242 passed, 3 skipped (the
ml group needs torch); 136 Node tests; lint, format and every validator
green. Every measurement is Chromium emulating viewports from 320 to 1440
px, landscape, 200 % zoom and reduced motion — no physical device, iOS
Safari or Firefox. Production was measured read-only on 2026-12-30 after the
second merge: 91 figures per width at 320, 390 and 1440 px with every label 12 px
or larger and none clipped, 0 console errors, page errors or failed
requests, every one of 288 requests to `adilshamim8.github.io` —
nothing leaves the device's origin; `academy/tutor/` answers 200. The
handoff — before/after matrix, commands, stored-progress changes,
data-source audit, real exercise output, screenshots, the starter prompt and
the first session as it ran — is `planning/REPAIR_HANDOFF.md`, regenerated in this unit over the
final tree. **Author lines:** the
sandbox's global git identity had reset, so U01–U22 carry `Z User
<z@container>` as author and committer while every push authenticated as the
owner; pushed history was not rewritten (no force-push); the repository's
local config now carries `AdilShamim8` and every unit from U23 is authored
under it. **The token pasted in the contract message is exposed and should be
rotated.**

## Session 18 — the final production audit (opened 2026-12-31)

The brief asks for an audit of the current repository, repairs to the website
and the Academy across fourteen widths in several engines, assessment and
interview integrity, explicit dataset provenance, a tutor protocol, a
traceability map, accessibility and security review, and a reviewable pull
request. State at opening: `main` at `d2f31b8`, the branch three commits ahead,
one failing check on `main`. Draft pull request #9 was opened first so CI runs
on GitHub for every push; its first run (52793141506, on `1f9e4f7`) was green
on all 17 steps, which verifies the two fixes of session 17 (X01). The
issue register is [AUDIT_S18.md](AUDIT_S18.md); each unit below closes rows
of it with a failing test first.

### Session 18 unit ledger

| Unit | Commit | Files |
|---|---|---|

| S18-U29 — the Academy passes axe: the concept map, the tags, every scroll region, the 24 px target floor, the Firefox axis column; axe-core as a pinned development dependency; the session's register | 6e98708 (pushed) | `academy/academy.css`, `academy/js/core/router.js`, `academy/js/core/util.js`, `academy/js/views/` (diagnostic, labs, lesson, map, mastery, review), `academy/js/viz/charts.js`, `package.json`, `package-lock.json`, `tests/browser/test_axe.py`, `tests/test_academy_a11y.py`, `planning/AUDIT_S18.md` |

| S18-U30 — the dashboard's 12 px text floor, 24 px links and generated counts (X07) | f78e0e4 (pushed) | `scripts/dashboard_template.html`, `scripts/build_dashboard.py`, `index.html`, `tests/test_dashboard.py`, `tests/browser/test_dashboard_text.py` |

| S18-U31 — the brief's regression targets verified; the assessment gate that never fired after a reload (X08, X09); `scripts/live_flows.py`, the published site exercised | eb26903 (pushed) | `academy/js/views/lesson.js`, `tests/browser/test_interview.py`, `tests/browser/test_assessment.py`, `scripts/live_flows.py`, `planning/AUDIT_S18.md` |

| S18-U32 — the five data kinds: declared, rendered into a matrix, shown to learners; the Labs list shows titles (X10) | 1871d99 (pushed) | `planning/data_kinds.yaml`, `scripts/build_data_kinds.py`, `planning/DATA_PROVENANCE.md`, `scripts/build_academy_data.py`, `scripts/validate_academy.py`, `academy/js/views/labs.js`, `academy/js/views/lesson.js`, `academy/data/*` (regenerated), `scripts/dashboard_template.html`, `datasets/README.md`, `.github/workflows/ci.yml`, `tests/test_data_kinds.py`, `tests/browser/test_labs.py`, `tests/test_ci_workflow.py` |

| S18-U33 — the tutor protocol, the learner's guide, a machine-readable manifest and five verified sessions (X11) | 171e447 (pushed) | `LEARN_WITH_AI.md`, `academy/TUTOR_PROTOCOL.md`, `academy/tutor/manifest.json`, `academy/tutor/index.html`, `academy/tutor/sessions/` (five transcripts and a README), `scripts/build_tutor_page.py`, `scripts/tutor_session_check.py`, `academy/js/views/tutor.js`, `AGENTS.md`, `README.md`, `MAINTENANCE.md`, `planning/AUDIT_S18.md`, `.github/workflows/ci.yml`, `tests/test_tutor_protocol.py`, `tests/test_tutor_page.py`, `tests/test_ci_workflow.py`, `tests/browser/test_tutor_handout.py` |
| S18-U34 — the longest-option giveaway authored down for Days 01 and 03 (X12; first batch of 32 items, 882 remain queued) | 19c305f (pushed) | `planning/distractors/day-01.json`, `day-03.json`, `academy/data/banks/day-01.js`, `day-03.js`, `planning/ITEM_AUDIT.md`, `scripts/apply_distractors.py`, `tests/test_item_audit.py`, `tests/test_ci_workflow.py`, `.github/workflows/ci.yml`, `MAINTENANCE.md`, `planning/AUDIT_S18.md` |
| S18-U35 — the traceability map: every concept's chain from prerequisite to evidence, and the gaps it measures (X13) | c6adde7 (pushed) | `scripts/build_traceability.py`, `planning/TRACEABILITY.md`, `tests/test_traceability.py`, `tests/test_ci_workflow.py`, `.github/workflows/ci.yml`, `MAINTENANCE.md`, `academy/README.md`, `README.md`, `projects/p01-evaluation-harness/README.md`, `index.html` (regenerated counts), `CHANGELOG.md`, `planning/AUDIT_S18.md`, `planning/STATUS.md` |
| S18-U36 — the security review and a content security policy for the Academy and the tutor page (X14) | c6adde7 (pushed) | `planning/SECURITY_S18.md`, `SECURITY.md`, `academy/index.html`, `academy/js/boot.js`, `academy/js/views/labs.js`, `academy/js/core/util.js`, `scripts/build_tutor_page.py`, `academy/tutor/index.html`, `tests/test_security_s18.py`, `tests/browser/test_security.py`, `tests/browser/test_axe.py`, `test_interview.py`, `test_router.py`, `test_checkpoint_form.py` (the suite repaired for the policy), `MAINTENANCE.md`, `CHANGELOG.md`, `planning/AUDIT_S18.md` |
| S18-U37 — 200% text: no page scrolls sideways; chart labels recorded open (X15) | 052d350 (pushed) | `academy/academy.css`, `scripts/dashboard_template.html`, `index.html` (regenerated), `scripts/build_tutor_page.py`, `academy/tutor/index.html`, `tests/browser/test_text_zoom.py`, `tests/test_responsive.py`, `tests/test_tutor_page.py`, `MAINTENANCE.md`, `CHANGELOG.md`, `academy/README.md`, `README.md`, `projects/p01-evaluation-harness/README.md`, `planning/AUDIT_S18.md`, `planning/SECURITY_S18.md`, `planning/STATUS.md` |
| S18-U38 — the handoff: the ledger closed with every commit's SHA, the next exact action for the owner, the pull request's description as the final report | this unit carries this row | `planning/STATUS.md`, `CHANGELOG.md`, `index.html` (regenerated) |

### Session 18 — next exact action (for the owner and the next session)

1. **Review and merge pull request #9** (https://github.com/AdilShamim8/AI-Safety/pull/9,
   `academy-repair`): the owner's decision. This session merged nothing,
   force-pushed nothing and deployed nothing.
2. **Rotate the GitHub token pasted in the contract message.** It is exposed.
3. **After the merge, read the Pages run**, then run
   `uv run python scripts/live_flows.py --out /tmp/live.json` (production is
   the script's default target; there is no `--target` flag — the command this
   line recorded until session 19 exited 2, S19-A3): the published assessment
   flow passes only once `main` carries this branch's
   `academy/js/views/lesson.js` (X09).
4. **Authoring work left open** (each measured, named in
   [AUDIT_S18.md](AUDIT_S18.md)): X12 — 882 single-choice items whose key is
   the longest option (the batch procedure is in MAINTENANCE.md, "Distractor
   batches"); X13 — 55 concepts no cumulative checkpoint tests and 3 without
   an application-level item; X15 — chart labels leave their figure at 200%
   text (the table view scales).
5. **Not verified by this build, anywhere:** WebKit (its headless backend
   aborts at its EGL display in the workspace sandbox), any physical device or
   iOS Safari, and a real text-only browser zoom (the 200% audits are an
   emulation: every computed font size doubled).
6. The branch carries 12 commits above `main` (the four of session 17's
   handoff and eight of session 18, the last one this closing unit); the
   repository's history reads 1,099 commits on the dashboard's counter. The
   contract's "500-plus commits" is met by that history, not by this session:
   session 18 adds nine coherent units, each gated alone, and padded nothing.
7. The pull request's description is the session's final report: what was
   verified and fixed, what is open, what was never verified.

## Session 19 — research integrity, evaluation and production (opened 2027-01-01)

The brief of 2027-01-01 asks for the merged work of pull request #9 to be
verified on `main` and in production, the remaining X12 authoring done in
batches, the X13 coverage gaps closed, a BE-Reliable v2 protocol with
validated infrastructure and executed experiments where feasible, the
bilingual dataset brought to a v2 with honest labels, the confidence parser
specified and its measurement effect isolated, the website's remaining
accessibility issue addressed, and everything pushed to a working branch
with CI read after each push. State at opening: `main` at `0da40d0` (1,102
commits; the remote head equal to it; a clean tree), CI run 52896763238 on
that commit green on all 17 steps, the Pages build 52896760966 green, the
published site byte-identical to the merge for the 33 publishable files it
changed, and `scripts/live_flows.py` passing against production (interview,
assessment with the X09 reload flow, tutor; no console error; one origin).
The gap register, every finding revalidated against this tree before any
change, is [GAP_REGISTER_S19.md](GAP_REGISTER_S19.md). Work is on the branch
`session-19-research-integrity`; nothing is merged, force-pushed or deployed
by this session. The clean-checkout baseline gate (a detached worktree of
`0da40d0`) is recorded below when it closes.

### Session 19 unit ledger

| Unit | Commit | Files |
|---|---|---|
| S19-U01 — the recovery and verification: PR #9 verified on `main`, in CI and in production; the gap register with every finding revalidated; the batch tool takes the audit's two single-choice kinds and requires every batch to name its author and its human review (S19-A4, A5); the handoff's dead `--target` flag corrected (S19-A3) | this unit carries this row | `planning/GAP_REGISTER_S19.md`, `scripts/apply_distractors.py`, `tests/test_item_audit.py`, `planning/distractors/day-01.json`, `day-03.json`, `MAINTENANCE.md`, `tests/test_live_flows_cli.py`, `planning/STATUS.md`, `CHANGELOG.md` |
| S19-U02 — X12: the day-02 batch applied (40 items; keys strictly longest 40/47 → 0/47; all forms 932 → 892 of 1106) | this unit carries this row | `planning/distractors/day-02.json`, `academy/data/banks/day-02.js`, `planning/ITEM_AUDIT.md`, `tests/test_item_audit.py`, `planning/GAP_REGISTER_S19.md`, `planning/STATUS.md`, `CHANGELOG.md` |
| S19-U03 — CI red on the branch, two causes, both defects of the session's own units: a Day 02 distractor exactly as long as its key raised the audit's tied-for-longest count (23 → 24), and the P01 quickstart formula still stated the old suite size (1327 against 1332). The item is re-authored, the batch tool now refuses a tie for longest, the pin sync covers the P01 formula, and the unit gate runs every test file a unit touches | this unit carries this row | `planning/distractors/day-02.json`, `academy/data/banks/day-02.js`, `scripts/apply_distractors.py`, `tests/test_item_audit.py`, `projects/p01-evaluation-harness/README.md`, `planning/ITEM_AUDIT.md`, `AGENTS.md`, `planning/STATUS.md`, `CHANGELOG.md` |
| S19-U04 — research integrity: the specified confidence parser (six statuses, no non-VALID reply yields a value); paired, clustered, seeded intervals; the verbalized channel re-measured on all 104 v1 items under the v1 cut and the repaired one with every raw reply kept and the run resumable, analysed offline — on the v1 items the instrument manufactured all 7 English parse failures (2 the parser, 5 the first-newline cut) and 11 of the 35 Bengali ones, 24 Bengali replies being non-answers (exploratory: v1 outcomes were observed first); the v2 protocol with H1–H5 fixed before any fresh result and eight sources verified; BE-Reliable v2 (v1 imported and labelled observed, 20 fresh held-out pairs, controls, checksums, the owner's review queue; 0 items reviewed by a person); the provenance manifest shows a recorded revision and its first two records carry one | this unit carries this row | `src/ai_safety_course/calibration_ml/{confidence_parser,paired_stats,verbalized_study,verbalized_analysis,bereliable_v2}.py`, `src/ai_safety_course/model_runtime/__init__.py`, `scripts/{build_bereliable_v2,provenance_manifest}.py`, `tests/test_{confidence_parser,paired_stats,bereliable_v2,provenance}.py`, `datasets/bereliable/{bereliable-v2.yaml,REVIEW_QUEUE.md,SHA256SUMS}`, `research/experiments/bereliable-v2-protocol.md`, `projects/p03-…/results-ml/verbalized-{raw,analysis}-v1items.{json,md}`, `planning/{data_kinds.yaml,DATA_PROVENANCE.md,PROVENANCE.md,GAP_REGISTER_S19.md,STATUS.md}`, `CHANGELOG.md` |
| S19-U05 — X12 closed to the stale-key residue: the distractor batches of the remaining 29 banks and the diagnostic applied; keys strictly longest 932 → 3 of 1,106 over all forms (the three Day 27 items whose keys teach the superseded one-number gate, S19-C1), tied 23 → 22, shortest 16 → 16, authoring queue 877 → 3; two feedback texts corrected (d09-fb-rec2, d16-em-app2); every batch labelled AI-authored, human review none | this unit carries this row | `planning/distractors/*.json` (30 files), `academy/data/banks/*.js` (30 banks), `planning/ITEM_AUDIT.md`, `tests/test_item_audit.py`, `planning/GAP_REGISTER_S19.md`, `planning/STATUS.md`, `CHANGELOG.md` |
