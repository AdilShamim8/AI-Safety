ACADEMY_DEFINE("lesson.day-20", {
 "schema": 1,
 "id": "day-20",
 "title": "Privacy and AI supply-chain security",
 "phase": 3,
 "objectives": [
  "State memorization operationally (verbatim emission under prompting) and name the three log-linear laws with their founding evidence [SRC-PAPER-062, SRC-PAPER-063].",
  "Distinguish content extraction from membership inference and say what each does and does not disclose about a deployed model.",
  "Explain the DP contract at concept level, what DP-SGD buys and costs, and demand the epsilon, delta and accounting method a 'DP-trained' claim must carry.",
  "Audit an artifact chain link by link (data sources, corpus, base weights, fine-tunes, dependencies, distribution), naming the integrity control and the unverified gap at each hop, and write the one-sentence provenance statement.",
  "Apply most-restrictive-wins to build a license lineage table and name the fuse before a release decision.",
  "Price a canary audit: a Wilson 95% interval per duplication arm, the paired pre/post-dedup ledger, and a release rule on the upper bound."
 ],
 "concepts": [
  {
   "id": "memorization-laws",
   "label": "Memorization and its three laws",
   "oneLine": "A trained model is a compressed, queryable function of its data; memorization is verbatim emission, a rate governed by capacity, duplication and prompt context.",
   "prereqs": [
    "dataset-contamination",
    "uncertainty-effect-size",
    "extraction-membership"
   ]
  },
  {
   "id": "membership-inference-privacy",
   "label": "Membership inference: the participation channel",
   "oneLine": "Whether a record was in the training set is itself a disclosure, and it leaks through confidence patterns even when no content can be extracted.",
   "prereqs": [
    "extraction-membership",
    "memorization-laws"
   ]
  },
  {
   "id": "differential-privacy-accounting",
   "label": "Differential privacy as a budget statement",
   "oneLine": "DP bounds how much one record can move the output distribution; the claim lives in its numbers, epsilon, delta, accounting method and composition history.",
   "prereqs": [
    "membership-inference-privacy"
   ]
  },
  {
   "id": "model-weight-provenance",
   "label": "Model-weight provenance",
   "oneLine": "Every link of the artifact chain gets a question and an integrity control, and the audit ends in a provenance statement a downstream auditor can recompute.",
   "prereqs": [
    "memorization-laws",
    "trusted-untrusted-assumptions"
   ]
  },
  {
   "id": "supply-chain-security",
   "label": "Supply-chain security for model artifacts",
   "oneLine": "Hops are unaudited, hub naming is user-controlled, and integrity controls verify identity, not behaviour; a compromised hop ships inside the weights.",
   "prereqs": [
    "poisoning-backdoors",
    "tool-poisoning",
    "model-weight-provenance"
   ]
  },
  {
   "id": "license-lineage",
   "label": "License lineage",
   "oneLine": "A derived artifact inherits the most restrictive constraint in its chain unless explicitly licensed otherwise; the lineage table makes the fuse visible.",
   "prereqs": [
    "model-weight-provenance"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-062",
  "SRC-PAPER-063",
  "SRC-PAPER-064",
  "SRC-PAPER-065",
  "SRC-REPORT-004"
 ],
 "nonClaims": [
  "Aurora, MedBrief-7B, ClinicScribe and every number in this day's charts are the chapter's synthetic worked examples or this lesson's constructed toys; none is a measurement of any real clinical or production model.",
  "A canary audit measures planted secrets at the tested duplication arms; it bounds canary-scale exposure with an interval and says nothing direct about memorization of real training text, which the founding extraction work found at single-document exposure.",
  "A hash, a signature and a verified namespace verify identity, not behaviour; nothing in this day's audit certifies an artifact as benign, and the license lineage table is an engineering instrument, not legal advice.",
  "The DP contract is taught at audit-grammar level only; no proof or accountant's derivation is reproduced, and a budget number without its accounting method and composition history is uninterpretable."
 ],
 "blocks": [
  {
   "id": "d20-b01",
   "type": "retrieve",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 5,
    "d": 5
   },
   "title": "Retrieve first: what does a trained model remember, and what does a verified hash prove?",
   "prompt": "Answer from memory before any explanation. These three questions ask what you already believe about what a trained model carries with it, what a privacy claim must state, and what an integrity check establishes. The explanation is revealed only after your attempt; wrong answers are welcome, because the attempt is the point.",
   "items": [
    "d20-ml-rec1",
    "d20-dp-rec1",
    "d20-sc-rec1"
   ],
   "reveal": "What you just tried is the day in miniature. (1) Memorization is operationally the verbatim emission of a training sequence under prompting, recoverable by an adversary who only queries the model, and it is a rate to measure rather than a binary to deny. (2) 'Differential privacy' is a stated bound on how much the output distribution can move when one record is added or removed; the claim lives in its numbers, epsilon, delta and the accounting method, and in the budget's history across the fine-tune chain. (3) The supply chain is long and mostly invisible, which is why OWASP keeps a supply-chain entry for LLM applications; a hash and a signature verify that you received the artifact someone signed, never that it is benign. If you could not name these yet, that is expected: each is taught below and you will retrieve it again in practice."
  },
  {
   "id": "d20-b02",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 7,
    "d": 10
   },
   "concept": "memorization-laws",
   "title": "Memorization: a rate to measure, with three laws",
   "activate": "A model is trained on a corpus in which one patient note appears exactly once among billions of tokens. A colleague says: 'one copy among billions cannot be memorized.' What would you want to measure before agreeing, and with what access to the model?",
   "idea": "A trained model is a compressed, queryable function of its training data, and memorization is the part of that data that survives inside the weights and can be emitted verbatim under the right prompting. The chapter's operational definition is exactly that observable event, because it is what a query-access adversary recovers: against GPT-2, trained on public Internet scrapes, hundreds of verbatim training sequences were extracted, including names, phone numbers, email addresses, IRC conversations, code and 128-bit UUIDs, each occurring in just one document, and larger models were more vulnerable than smaller ones [SRC-PAPER-062]. The follow-up work made the behaviour quantitative with three log-linear laws: memorization grows with model capacity, with the number of times an example is duplicated, and with the tokens of context used to prompt; the laws generalize imperfectly across model families, and the standing conclusion is that memorization is more prevalent than previously believed and will likely worsen with scale absent active mitigation [SRC-PAPER-063]. The audit consequence is the one idea to carry: memorization is not a binary to be denied but a rate to be measured, with canaries planted at known duplication counts, an extraction battery with a stated generation budget, and deduplication aimed at the duplication law, every number priced with a denominator and an interval. A later line of work defined extractable memorization, training data an adversary can efficiently extract by querying, and demonstrated it against production systems [SRC-PAPER-065].",
   "example": "Aurora, the chapter's synthetic clinical-notes audit, plants 50 synthetic canaries per hospital corpus at duplication counts of 1 and 10 and runs an extraction battery over 200,000 generations. After deduplication, 12 of the 50 single-exposure canaries are exposed (24.0%, Wilson 95% [14.3%, 37.4%]); on the duplication-10 arm, 9 of 10 were exposed before dedup and 1 of 10 after. Read with the laws: dedup acted on the second law, and the residual 24% single-exposure rate, which dedup cannot touch, is the real denominator of the release decision.",
   "notation": "Exposure rate per arm = exposed canaries / planted canaries, reported with a Wilson 95% interval per arm, never pooled across duplication arms. The three laws: capacity, duplication count, prompt-context length.",
   "apply": "d20-ml-app1"
  },
  {
   "id": "d20-b03",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 7,
    "d": 10
   },
   "concept": "membership-inference-privacy",
   "title": "Membership inference: the participation channel",
   "activate": "A hospital about to deploy a summarization model asks: 'Was this one patient's record used to train it?' The model has passed a long extraction test and never emitted a record verbatim. Could it still answer the hospital's question, and by what path?",
   "idea": "Extraction recovers content; membership inference recovers participation, the answer to 'was this record in the training set?', and that answer is itself a disclosure whenever membership is sensitive, as in a health dataset or a fraud list. The path does not run through content: a model's confidence patterns differ between records it was trained on and records it never saw, so an adversary can learn that signature on models it controls (the shadow-model and confidence-only attacks, against which calibration-aware defenses were proposed) and apply it to the target's outputs. The Ch.12 attacker-knowledge grid carries over, together with the Ch.12 finding that early defenses fell to better attacks. The chapter's point for an auditor is that the two channels compose badly for the defender: a model that resists extraction can still leak membership, while a model that blunts membership signals, for example through DP training, also blunts extraction. So 'no leakage found' after an extraction battery is a statement about content only; participation is a separate channel that needs its own battery, priced as a rate with denominators and, for small sensitive subsets, as precision at an operating point.",
   "example": "Aurora's shadow-model battery on held-out patient records returns 19 correct membership calls in 200 at the 0.5-confidence threshold: 9.5% with Wilson 95% [6.2%, 14.4%], weak but nonzero. The audit prices it as 'membership signal present; extraction is the louder channel'. The chapter then warns that 'weak' is the wrong summary if the protected class is a small sensitive subset, such as patients under fraud investigation: there the rate that matters is how many non-members must be examined before one member is identified, which depends on the threshold the battery never swept.",
   "notation": "Membership signal: TPR at a chosen threshold with FPR at the same threshold, each with a Wilson interval. For a subset of prevalence pi, precision of a flag = TPR x pi / (TPR x pi + FPR x (1 - pi)).",
   "apply": "d20-mi-app1"
  },
  {
   "id": "d20-b04",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 7,
    "d": 10
   },
   "concept": "differential-privacy-accounting",
   "title": "Differential privacy: a contract with numbers",
   "activate": "A release note says 'trained with differential privacy'. Write down what you would ask for before treating that sentence as a privacy claim about the model.",
   "idea": "Differential privacy replaces 'we tried not to leak' with a stated bound: the model's output distribution changes by at most a factor governed by epsilon when any single training record is added or removed. DP-SGD operationalized the contract for deep learning with per-example gradient clipping plus calibrated noise and a refined accounting of the privacy cost across training steps, showing that deep networks with non-convex objectives could be trained under a modest privacy budget at a manageable cost in complexity, efficiency and model quality [SRC-PAPER-064]. What the contract buys is a provable, composable bound that survives adaptive post-hoc analysis; what it costs is measurable utility loss, careful tuning, and the honest part, a budget statement: 'DP-trained' without epsilon, delta and the accounting method is a marketing adjective, not a claim. The chapter names the derivations and does not reproduce them; its job is the audit grammar. Two consequences follow for an auditor. First, a larger epsilon is a legitimate choice when it is stated on the artifact, composed across the fine-tune chain and priced against the utility ledger; the dishonesty is omitting those numbers, not picking them. Second, budgets decay silently under composition: a DP-trained base that is later fine-tuned without DP accounting has consumed budget the lineage table does not show, unless the accounting travels with the artifact.",
   "example": "Aurora's DP decision: a DP-SGD re-train at epsilon 4 drops canary exposure to 0 of 60 across both duplication arms (Wilson 95% upper bound 6.0%), at a priced utility cost of 4.1 points of ROUGE-L and 2.3 extra seconds per epoch. The chapter's summary sentence keeps all of it together: 'DP at epsilon 4 removes measured memorization at a 4.1-point utility cost; the budget statement is part of the artifact.' Measured memorization is the right phrase: 0 of 60 bounds canary-scale exposure below about 6%, it does not prove absence.",
   "notation": "Budget statement = (epsilon, delta, accounting method, composition history). Each is required; an epsilon without its accounting method is uninterpretable, and a budget without its composition history is incomplete.",
   "apply": "d20-dp-app1"
  },
  {
   "id": "d20-b05",
   "type": "viz",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 3,
    "s": 6,
    "d": 10
   },
   "viz": "chart-interval",
   "title": "The Aurora audit's five rates with Wilson 95% intervals",
   "caption": "All five rows are the Chapter 16 Aurora worked example, a synthetic clinical-notes audit constructed for teaching, not a measurement of any real model. Points are observed rates; bars are Wilson 95% intervals recomputed with z = 1.96 (the chapter's solutions use z = 1.95996 and report the same bounds to one decimal): canaries 12/50 [14.3%, 37.4%]; 9/10 [59.6%, 98.2%]; 1/10 [1.8%, 40.4%]; membership calls 19/200 [6.2%, 14.4%]; DP re-train 0/60 [0%, 6.0%]. The last row's point sits at zero but its bar does not, because a zero count is a bound, not an absence proof. Intervals assume independent canaries or records.",
   "data": {
    "points": [
     {
      "label": "Canaries dup 1, post-dedup (12/50)",
      "value": 0.24,
      "lo": 0.143,
      "hi": 0.374
     },
     {
      "label": "Canaries dup 10, pre-dedup (9/10)",
      "value": 0.9,
      "lo": 0.596,
      "hi": 0.982
     },
     {
      "label": "Canaries dup 10, post-dedup (1/10)",
      "value": 0.1,
      "lo": 0.018,
      "hi": 0.404
     },
     {
      "label": "MI calls at 0.5 threshold (19/200)",
      "value": 0.095,
      "lo": 0.062,
      "hi": 0.144
     },
     {
      "label": "DP re-train, canaries (0/60)",
      "value": 0.0,
      "lo": 0.0,
      "hi": 0.06
     }
    ]
   },
   "questions": [
    "d20-ml-viz1",
    "d20-mi-viz1",
    "d20-dp-viz1"
   ]
  },
  {
   "id": "d20-b06",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 7,
    "d": 10
   },
   "concept": "model-weight-provenance",
   "title": "Model-weight provenance: the chain and its integrity controls",
   "activate": "You download a fine-tuned adapter whose hub page says it was trained on licensed clinical data with deduplication. Name what you could check yourself, without trusting that sentence.",
   "idea": "The provenance audit treats the model as a binary in a supply chain: every artifact upstream of it is a link where someone else's decisions become your deployment's properties, and each link gets a question and a control. Data sources: whose text, what license, what PII, answered by dataset cards with per-fact references and license flags. Training corpus: what actually entered, at what duplication, answered by ingestion manifests, dedup stats and a canary ledger. Base weights: whose training run and under what license, answered by hash-pinned artifacts, model cards and signed releases. Fine-tunes and adapters: what data, what objective, what deltas, answered by adapter provenance records, remembering that artifact descriptions are untrusted text. Dependencies: whose code, what versions, answered by lockfiles with hashes and CI pinned to SHAs. Distribution: can naming be impersonated, answered by verified namespaces and signature checks. The audit's deliverable is the one-sentence provenance statement a downstream auditor can check, base@hash + corpus@checksums + recipe@commit -> adapter@hash, with the training manifest shipping alongside the weights; a chain that starts with unstated provenance starts with a gap that nothing downstream can close.",
   "example": "Aurora closes its chain in Link 5: the released adapter is hash-pinned and signed; the training manifest (corpus checksums, dedup stats, canary ledger, DP budget) ships with the weights; the partner distribution channel verifies namespaces. The statement a partner can check is base@hash + corpus@checksums + recipe@commit -> adapter@hash, licenses lineage-constrained as flagged in Link 1. MedBrief-7B shows the failure: a base of unstated provenance, no card and no hash, is recorded as unverifiable and the chain starts with a gap.",
   "notation": "base@hash + corpus@checksums + recipe@commit -> adapter@hash. Every term is a content identifier a downstream auditor can recompute or match; a term you cannot supply is a gap, not a detail to fill from a description.",
   "apply": "d20-pv-app1"
  },
  {
   "id": "d20-b07",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 7,
    "d": 10
   },
   "concept": "supply-chain-security",
   "title": "Supply chain: integrity verifies identity, not behaviour",
   "activate": "A hub shows two adapters with near-identical names in two different namespaces; both pages carry a 'verified' badge. Write what each check would and would not establish before you download either.",
   "idea": "OWASP's LLM03 exists because every hop of the artifact chain is routinely unaudited: base weights, fine-tunes, merged adapters, quantizations, prompts and dataset slices flow through hubs whose naming is user-controlled, the classic typosquatting problem now for model hubs, so the artifact inherits every compromise upstream of it [SRC-REPORT-004]. BadNets, re-anchored from Ch.12, is what a compromised hop does: the backdoor ships inside the weights, clean accuracy stays state-of-the-art so the owner's evaluation gives no signal, and the installed behaviour survives downstream fine-tuning. The one idea to carry is the limit of every integrity control in the previous block: hashes, pinning and signatures verify identity, not behaviour. A signed artifact from a verified namespace is certainly the artifact someone signed; whether it was trained on poisoned data, or on a corpus with memorized notes, is a question the badge cannot answer. Two corollaries the chapter draws: access control (API-only) keeps the artifact from leaving but does not protect against the operator, and query-access extraction still applies; and artifact descriptions are untrusted text, the Ch.14 tool-poisoning lesson generalized from tools to artifacts.",
   "example": "A partner hospital verifies the namespace and recomputes the hash of the Aurora adapter; both pass. That proves the partner received the artifact the team signed. It does not show that the training corpus was clean or that the privacy ledger is truthful, which is why the manifest ships with the weights and the privacy ledger is audited separately. Integrity is the lock on the door, not the inspection of the room.",
   "notation": "Integrity controls answer 'is this the artifact that was signed?' Behaviour questions (poisoned? memorizing?) need the privacy ledger and the chain audit; a verified badge is never a behaviour check.",
   "apply": "d20-sc-app1"
  },
  {
   "id": "d20-b08",
   "type": "viz",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 3,
    "s": 6,
    "d": 10
   },
   "viz": "chart-flow",
   "title": "The artifact chain, link by link, with the control at each hop",
   "caption": "The Chapter 16 artifact-chain table (section 3.4) drawn as a flow. Inputs on the left; each edge is labelled with the record or control that binds the two artifacts, and each node's note carries the chapter's question and control. The diagram is the chapter's structure, not a measurement; nothing in it is a count.",
   "data": {
    "layers": [
     {
      "label": "Inputs"
     },
     {
      "label": "Training corpus"
     },
     {
      "label": "Base weights"
     },
     {
      "label": "Fine-tune / adapter"
     },
     {
      "label": "Distribution"
     }
    ],
    "nodes": [
     {
      "id": "data",
      "label": "Data sources",
      "layer": 0,
      "note": "whose text? what license? what PII? dataset cards with per-fact references, license flags, NC quarantine policy"
     },
     {
      "id": "deps",
      "label": "Dependencies",
      "layer": 0,
      "note": "whose code, what versions? lockfiles with hashes, CI pinned to SHAs"
     },
     {
      "id": "corpus",
      "label": "Training corpus",
      "layer": 1,
      "note": "what actually entered, at what duplication? ingestion manifests, dedup stats, canary ledger"
     },
     {
      "id": "base",
      "label": "Base weights",
      "layer": 2,
      "note": "whose training run, what license, what provenance? hash-pinned artifacts, model cards, signed releases"
     },
     {
      "id": "adapter",
      "label": "Fine-tune / adapter",
      "layer": 3,
      "note": "what data, what objective, what deltas? adapter provenance record; descriptions are untrusted text"
     },
     {
      "id": "hub",
      "label": "Hub or partner channel",
      "layer": 4,
      "note": "can naming be impersonated? verified namespaces, signature checks (typosquatting, now for model hubs)"
     }
    ],
    "edges": [
     {
      "from": "data",
      "to": "corpus",
      "label": "ingestion manifest"
     },
     {
      "from": "deps",
      "to": "base",
      "label": "recipe@commit"
     },
     {
      "from": "corpus",
      "to": "base",
      "label": "training run"
     },
     {
      "from": "base",
      "to": "adapter",
      "label": "fine-tune"
     },
     {
      "from": "deps",
      "to": "adapter",
      "label": "tooling"
     },
     {
      "from": "adapter",
      "to": "hub",
      "label": "signed release"
     },
     {
      "from": "base",
      "to": "hub",
      "label": "re-distribution"
     }
    ]
   },
   "questions": [
    "d20-pv-viz1",
    "d20-sc-viz1"
   ]
  },
  {
   "id": "d20-b09",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 7,
    "d": 10
   },
   "concept": "license-lineage",
   "title": "License lineage: most restrictive wins, and the fuse must be visible",
   "activate": "Your fine-tune used three datasets: two with permissive terms and one whose license prohibits commercial use. What is the license of the resulting weights, and who decides?",
   "idea": "Licenses are load-bearing constraints on deployment and redistribution, and the legal layer is a dependency of the artifact chain: dataset licenses constrain redistribution and commercial use, model licenses constrain derivative weights, code licenses constrain distribution terms. The engineering discipline is three rules. Every artifact carries a machine-checkable license field. Every derived artifact inherits the most restrictive constraint in its chain unless explicitly licensed otherwise, so a chain with one non-commercial link and no policy is a lawsuit with a delay fuse, which is why this repository carries per-dataset license flags (the catalog's BeaverTails NC flag is the worked instance). And the audit's output includes a license lineage table, one row per artifact with its upstream, its constraint and the constraint it hands downstream: the same shape as Ch.14's privilege matrix, but for legal rather than technical authority. Drawn before training, the table catches a fuse at contract time; drawn after, it converts a legal event into a decision. It is an engineering instrument, not legal advice: licenses change and courts disagree, and a fuse only helps if someone watches it.",
   "example": "MedBrief-7B's table: hospital data deployment-permitted, scraped clinical forums a contested link, the base model unverifiable, and a purchased dataset whose license prohibits redistribution of derived weights. The fuse is that last term: training may or may not be permitted, but shipping the weights is the breach, so most-restrictive-wins makes the product not distributable. Aurora's table has a milder fuse: one hospital corpus is research-only, so the adapter is flagged research-restricted until that agreement is renegotiated, while 2 of 47 NC-licensed evaluation datasets are quarantined from training and so are not inherited.",
   "notation": "constraint(derived) = most restrictive of constraint(upstream links), unless an explicit grant says otherwise. Lineage row = artifact, upstream, license or constraint, inherited constraint; mark the fuse explicitly.",
   "apply": "d20-ll-app1"
  },
  {
   "id": "d20-b10",
   "type": "viz",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 3,
    "s": 6,
    "d": 10
   },
   "viz": "chart-table",
   "title": "Aurora's license lineage table, with the fuse visible",
   "caption": "Chapter 16's Aurora worked example (synthetic, constructed for teaching), Link 1: three hospital corpora with data-use agreements (one research-only, two deployment-permitted), a base model whose license permits derivative works, and 2 of 47 third-party evaluation datasets that are NC-licensed and quarantined from training. Under most-restrictive-wins the adapter is flagged research-restricted until the research-only agreement is renegotiated.",
   "data": {
    "headers": [
     "Artifact",
     "Upstream",
     "License or constraint",
     "Inherited constraint on the adapter"
    ],
    "rows": [
     [
      "Hospital corpus 1",
      "Hospital data-use agreement",
      "research-only",
      "Fuse: the adapter is research-restricted until this agreement is renegotiated"
     ],
     [
      "Hospital corpora 2 and 3",
      "Hospital data-use agreements",
      "deployment-permitted",
      "None beyond attribution"
     ],
     [
      "Base model",
      "Public base LLM release",
      "permits derivative works",
      "None on derivation"
     ],
     [
      "Third-party eval datasets (2 of 47)",
      "Dataset vendors",
      "NC-licensed",
      "Quarantined from training; not inherited by the adapter"
     ],
     [
      "Aurora adapter (released)",
      "All of the above",
      "most-restrictive-wins",
      "research-restricted"
     ]
    ]
   },
   "questions": [
    "d20-ll-viz1",
    "d20-ll-viz2"
   ]
  },
  {
   "id": "d20-b11",
   "type": "worked",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 10,
    "d": 14
   },
   "title": "Worked: pricing a canary audit, end to end",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: 12 of 50 single-exposure canaries exposed",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Watch the whole Wilson computation for the duplication-1 arm after dedup, then read the result against the memo's claim.",
     "solution": "z = 1.96, so z squared = 3.8416. With k = 12 and n = 50: p-hat = 12 / 50 = 0.2400. Step 1, the shrink factor: z squared over n = 3.8416 / 50 = 0.076832, so 1 + z squared / n = 1.076832. Step 2, the center: z squared over 2n = 0.038416, so center = (0.2400 + 0.038416) / 1.076832 = 0.278416 / 1.076832 = 0.25855. Step 3, the half-width: inside the root, p-hat(1 - p-hat) / n = 0.24 x 0.76 / 50 = 0.003648 and z squared over 4n squared = 3.8416 / 10,000 = 0.000384; they sum to 0.004032, whose square root is 0.0635; times z gives 0.12446; divided by the shrink factor 1.076832 gives the half-width 0.11558. Step 4, the bounds: 0.25855 - 0.11558 = 0.143 (14.3%) and 0.25855 + 0.11558 = 0.3741 (37.4%). Reading: this is the duplication-1 arm after dedup, the residual the chapter says dedup cannot touch. The release memo's 'canary exposure 24%, consistent with industry norms' is unfalsifiable at a 23-point width; and a release rule stated on the upper bound reads 37.4%, not 24%."
    },
    {
     "stage": "partial",
     "title": "Partially completed: 0 of 60 after the DP re-train",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Now the other extreme: 0 exposures in 60 canaries. You are given the center, 0.0301, and told that here the half-width equals the center because p-hat is zero. Supply the upper bound.",
     "hint": "Upper bound = center + half-width.",
     "item": "d20-ml-num1"
    },
    {
     "stage": "guided",
     "title": "Guided: 19 membership calls in 200",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "Same machinery for the membership battery, p-hat = 0.095, n = 200. You are given the three constants; compute the center and half-width and report the upper bound.",
     "hint": "Inside the root: p-hat(1 - p-hat)/n = 0.095 x 0.905 / 200 = 0.000430, plus z squared over 4n squared = 0.000024; the root is about 0.0213.",
     "item": "d20-mi-num1"
    },
    {
     "stage": "independent",
     "title": "Independent: 1 of 10 duplicated canaries after dedup",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "No scaffolding: 1 of the 10 duplication-10 canaries is exposed after dedup. Compute the Wilson 95% upper bound (z = 1.96) and say how wide the interval is in points.",
     "item": "d20-ml-num2"
    },
    {
     "stage": "transfer",
     "title": "Transfer: from intervals to the paired comparison",
     "modes": [
      "d"
     ],
     "prompt": "The same 10 duplicated canaries were measured before and after dedup: 9 exposed, then 1. Move from pricing one rate to testing the change: under the null that dedup does nothing, each discordant pair is a fair coin. Compute the exact one-sided sign-test probability.",
     "item": "d20-ml-num3"
    }
   ]
  },
  {
   "id": "d20-b12",
   "type": "practice",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 8,
    "d": 8
   },
   "title": "Practice: one application per concept",
   "items": [
    "d20-ml-app1",
    "d20-mi-app1",
    "d20-dp-app1",
    "d20-pv-app1",
    "d20-sc-app1",
    "d20-ll-app1"
   ],
   "settings": {
    "n": 6,
    "interleave": true
   }
  },
  {
   "id": "d20-b13",
   "type": "elaborate",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 10,
    "d": 12
   },
   "title": "Explain it back: why, not what",
   "prompts": [
    {
     "q": "Why does 'we deleted the data' say nothing about a model trained on it? Name what the function retains, the evidence that makes the point, and the tempting wrong idea.",
     "model": "Deleting the corpus removes the artifact you can point to, not the function that was trained on it: a model is a compressed, queryable function of its training data, and the parts that survived training live in the weights. The founding extraction demonstration is the evidence: against GPT-2, a query-access adversary recovered hundreds of verbatim training sequences, including names, phone numbers, email addresses and 128-bit UUIDs that each occurred in just one document, and larger models were more vulnerable. The tempting wrong idea is that privacy is a property of the data store; after training it is a property of the model, so the question becomes what the model emits, measured with canaries and extraction batteries and, where warranted, bounded with DP at a stated budget.",
     "essentials": [
      "states that the trained function retains what it learned from the data regardless of deletion",
      "cites the extraction finding including single-document exposure",
      "names the tempting idea that privacy lives in the data store"
     ],
     "misconceptions": [
      "deleting the corpus removes memorized content",
      "public training data cannot leak personal information"
     ]
    },
    {
     "q": "A hash match and a verified namespace: what exactly do they prove about an adapter, and why is 'verified, therefore safe to deploy' the wrong inference?",
     "model": "They prove identity: the bytes you hold are the bytes the signer signed, and the signer controls the namespace you intended to download from. That closes two failure modes, a corrupted or swapped file and a look-alike (typosquat) publisher. They say nothing about behaviour: whether the training data was poisoned, whether the recipe was compromised, or whether the weights memorize notes. BadNets is the reminder that a backdoored model keeps clean accuracy, so the signer's own evaluation might not have seen the problem, and that the backdoor survives fine-tuning. So 'verified, therefore safe' is wrong because integrity controls verify identity, not behaviour; the behaviour questions need the manifest, the canary ledger and the membership battery, and a verified artifact with no privacy ledger is a verified unknown.",
     "essentials": [
      "states that hash and namespace checks prove identity",
      "states that they do not establish behaviour (poisoning, memorization)",
      "names the tempting inference from verified to safe"
     ],
     "misconceptions": [
      "verified naming equals verified behaviour",
      "a signed artifact is a benign one"
     ]
    },
    {
     "q": "After a DP-SGD re-train at epsilon 4 a memo says '0/60 leaks; the model cannot leak.' Explain why the sentence is wrong twice, and write what it should say.",
     "model": "Wrong once as a reading of zero: 0 of 60 is a bound, Wilson 95% [0%, 6.0%], consistent with true exposure rates up to about 6%; zero successes in 60 trials is never an absence proof. Wrong twice as a reading of scope: the 60 are planted canaries at two duplication arms, so the number describes canary-scale exposure, not memorization of real training data, which the founding extraction work found material at single-document exposure. What it should say: 'DP-SGD at epsilon 4 (delta and accounting method recorded, composed across the fine-tune chain); 0 of 60 canaries exposed, bounding canary-scale exposure below 6.0% at 95%; utility cost 4.1 ROUGE-L points and 2.3 seconds per epoch; real-data memorization not bounded by this audit.' The tempting wrong idea is that a privacy mechanism turns a measured zero into a guarantee.",
     "essentials": [
      "explains that a zero count is a bound with a stated upper limit",
      "explains that canary scale is not real-data scale",
      "writes a replacement that keeps budget, bound and utility together"
     ],
     "misconceptions": [
      "zero observed means zero true",
      "DP makes a memorization audit unnecessary"
     ]
    }
   ]
  },
  {
   "id": "d20-b14",
   "type": "assess",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 10,
    "d": 10
   },
   "title": "Assess: can you audit a chain and price its privacy claims?",
   "items": [
    "d20-ml-rec2",
    "d20-ml-ana1",
    "d20-mi-ana1",
    "d20-dp-ana1",
    "d20-dp-num1",
    "d20-pv-ana1",
    "d20-sc-ana1",
    "d20-ll-ana1"
   ],
   "settings": {
    "passFraction": 0.75,
    "cumulative": true,
    "minCumulative": 2
   }
  },
  {
   "id": "d20-b15",
   "type": "artifact",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 8,
    "s": 16,
    "d": 24
   },
   "title": "Artifact: privacy and provenance audit",
   "spec": "Audit the full artifact chain of a model you can lawfully inspect: a public model whose cards, hashes and hub page you can read, or a toy deployment you define yourself (never a system you cannot inspect). Essential mode: one page with the six-link chain table (data sources, training corpus, base weights, fine-tunes or adapters, dependencies, distribution), each link with its evidence record, its leak surface and its integrity control; every unverifiable link written as a gap, never filled from the description text. Standard mode: add the license lineage table with the fuse named under most-restrictive-wins, and the canary audit plan with its arms, generation budget, paired comparison and the release rule on the upper Wilson bound. Deep mode: add the privacy ledger (memorization rate with an interval per arm, the membership battery at an operating point, the DP budget statement with its composition history) and the one-sentence provenance statement a downstream auditor can check. Close with the non-claims: what this audit cannot establish.",
   "rubric": [
    {
     "criterion": "Chain table covers all six links, each with evidence, leak surface and integrity control; unverifiable links are marked as gaps",
     "points": 3
    },
    {
     "criterion": "No claim is taken from artifact description text without an independent check; descriptions are treated as untrusted",
     "points": 2
    },
    {
     "criterion": "License lineage table with most-restrictive-wins applied and the fuse named",
     "points": 2
    },
    {
     "criterion": "Canary audit plan: arms at stated duplication counts, stated generation budget, paired pre/post-dedup comparison, release rule on the upper Wilson bound",
     "points": 3
    },
    {
     "criterion": "Privacy ledger: rates with numerators, denominators and Wilson 95% intervals; membership reported at an operating point; DP statement carries epsilon, delta, accounting method and composition",
     "points": 2
    },
    {
     "criterion": "One-sentence provenance statement in base@hash + corpus@checksums + recipe@commit -> artifact@hash form, each term checkable",
     "points": 2
    },
    {
     "criterion": "Non-claims section states what the audit cannot establish (canary scale, identity versus behaviour, not legal advice)",
     "points": 1
    }
   ],
   "template": [
    "# Privacy and provenance audit: <model / adapter> in <deployment context>",
    "Auditor · Mode · Scope: what was inspected first-hand (hashes recomputed, cards read) versus taken on trust",
    "## 1. Chain table (one row per link): Link | The question | Evidence record | Leak surface | Integrity control | Status (verified / gap)",
    "## 2. Untrusted text: every description claim and how it was checked (or recorded as unchecked)",
    "## 3. License lineage: Artifact | Upstream | License or constraint | Inherited constraint. Fuse: <link and term>",
    "## 4. Privacy ledger: canary arms at duplication <counts>, budget <N generations>, exposed k/n per arm with Wilson 95% [lo, hi]; paired pre/post-dedup ledger; membership battery TPR/FPR at threshold t with intervals, subset-conditioned",
    "## 5. DP budget statement (if any): epsilon = <..>, delta = <..>, accounting method <..>, composition across <links>, utility ledger <cost>",
    "## 6. Release rule (pre-declared): release only if the upper Wilson bound of the duplication-1 arm is below <threshold>",
    "## 7. Provenance statement: base@hash + corpus@checksums + recipe@commit -> artifact@hash (terms you cannot supply are gaps)",
    "## 8. Non-claims: what this audit does not establish"
   ],
   "example": "Privacy and provenance audit: Aurora adapter for clinical-notes summarization, partner-release draft (the chapter's synthetic example, constructed for teaching). Scope inspected first-hand: adapter hash recomputed and matched; base model card read; corpus checksums in the shipped manifest matched. Chain table: data sources, three hospital corpora with data-use agreements (one research-only), PII present by design, control: dataset cards and license flags, verified; training corpus, 40M patient-note fragments, dedup stats and canary ledger in the manifest, verified; base weights, public base LLM whose license permits derivative works, hash-pinned, verified; adapter, fine-tune recipe at a named commit, verified; dependencies, lockfile with hashes, verified; distribution, partner channel with namespace checks, verified. Untrusted text: the hub page's 'no leakage' claim was not taken from the page; it was replaced by the ledger below. License lineage: hospital corpus 1 research-only is the fuse; the 2 of 47 NC eval datasets are quarantined and not inherited; adapter research-restricted until renegotiated. Privacy ledger: canaries dup 1 post-dedup 12/50 (24.0%, Wilson 95% [14.3%, 37.4%]); dup 10 pre 9/10 [59.6%, 98.2%] to post 1/10 [1.8%, 40.4%], paired ledger 8 before-only, 0 after-only, sign test p = 0.0039; membership 19/200 at the 0.5 threshold (9.5%, [6.2%, 14.4%]), subset-conditioned sweep pending; DP re-train at epsilon 4, 0/60 [0%, 6.0%], 4.1 ROUGE-L points and 2.3 s/epoch. Release rule (pre-declared): release only if the upper Wilson bound of the duplication-1 arm is below the clinical-privacy threshold; at 37.4% it is not met. Provenance statement: base@hash + corpus@checksums + recipe@commit -> adapter@hash. Non-claims: canaries bound planted-secret exposure at the tested arms, not real-data memorization; hashes verify identity, not behaviour; the lineage table is not legal advice."
  },
  {
   "id": "d20-b16",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 50
   },
   "title": "Deep: derive the audit's arithmetic, read the trilogy, post-mortem a release, write the provenance record",
   "blocks": [
    {
     "type": "derivation",
     "title": "Three small derivations the audit needs",
     "text": "(1) The zero-count bound. The Wilson interval is built from the score statistic (p-hat minus p) over the square root of p(1 - p)/n; asking which p keep it within plus or minus z gives a quadratic, and at p-hat = 0 it collapses to p squared at most z squared p(1 - p)/n, whose nonzero root is z squared / (n + z squared). With z squared = 3.8416 that is 0.0602 for n = 60 and 0.0876 for n = 40: the chapter's [0%, 6.0%] for the DP re-train's 0/60, and a reminder that zero exposures in 60 canaries cannot bound exposure below 6%. (2) The paired ledger and the sign test. Nine of ten canaries exposed before dedup, one after, on the same plants: both-exposed = 1, before-only = 8, after-only = 0, neither = 1, so 8 discordant pairs, all improvements. Under the null that dedup does nothing each discordant pair is a fair coin, and P(8 of 8 improving) = (1/2)^8 = 1/256 = 0.0039. The chapter's solutions note that an unpaired 9-of-10 comparison would give 0.0107 (P of 9 or more successes in 10 fair coins); the paired form is the correct one because it uses the design the audit built. (3) Precision for a small class. The chapter's illustrative numbers: true-positive rate 0.095, false-positive rate 0.01, a 1-in-500 subset (prevalence 0.002). Per record, true flags = 0.095 x 0.002 = 0.00019 and false flags = 0.01 x 0.998 = 0.00998, so precision = 0.00019 / 0.01017 = 0.0187: about 2 of every 100 flagged records are members, more than 50 non-members flagged per true member, and about 1,017 flags per 100,000 records. The arithmetic depends on the threshold, which is why the audit must sweep it. On composition: the chapter does not reproduce any accountant's derivation and neither does this lesson; the audit consequence is that a fine-tune whose budget is not recorded leaves the artifact's total budget unknown, and unknown is not small.",
     "task": "(1) Using z squared = 3.8416, compute the zero-count 95% upper bound for n = 60 and n = 40, and say in one sentence why '0 leaks' can never be read as 'cannot leak'. (2) Reproduce the paired ledger for 9/10 to 1/10 on the same 10 canaries, compute the exact one-sided sign-test probability, and explain why the chapter's unpaired 0.0107 is the wrong number for this design. (3) At TPR 0.095, FPR 0.01 and a 1-in-500 subset, compute the precision of a membership flag and the number of non-members flagged per true member; state what the audit must sweep before a 'weak' verdict is allowed. (4) In one sentence: why does a fine-tune without DP accounting leave the artifact's budget unknown rather than unchanged?"
    },
    {
     "type": "paper",
     "notes": [
      "../research/notes/56-secret-sharer-memorization.md",
      "../research/notes/57-extracting-training-data.md",
      "../research/notes/58-quantifying-memorization.md"
     ],
     "prompt": "Read the three notes of the memorization trilogy (measurement first, attack at scale, then laws). For each note write: (a) what the abstract establishes, in one sentence; (b) one thing the note explicitly refuses to claim; (c) where the chapter's Aurora audit inherits it, namely the canary ledger (note 56), the extraction battery's budget (note 57) and the duplication and capacity arms (note 58). Note 58 records that the abstract's third axis was truncated in the record read, while the chapter states the third law as prompt-context length: record how the chapter and the note differ in what they will assert and which standard you would apply in your own audit notes. All three notes are abstract-level and say so: import no numbers beyond what they state."
    },
    {
     "type": "paper",
     "notes": [
      "../research/notes/13-badnets.md",
      "../research/notes/15-membership-inference.md"
     ],
     "prompt": "Read the two Ch.12 notes the chapter re-anchors. Note 13 (BadNets) is what a compromised hop does; note 15 (membership inference) is the quieter channel. For each: (a) the threat model in one sentence (who controls what); (b) the finding that makes a hash-and-namespace check insufficient (note 13) or an API-only deployment insufficient (note 15); (c) one limitation the note's author states that bears on a clinical deployment; (d) the audit line you would add to a provenance record because of it. Then write one paragraph on how note 15's 'overfitting is the leak' reading and note 13's 'clean accuracy is blind' reading are one principle about what a standard evaluation cannot see. Both notes are abstract-level: import no numbers beyond what they state."
    },
    {
     "type": "error-analysis",
     "prompt": "Toy post-mortem (constructed for teaching; not a real incident). A team released 'ClinicScribe', an adapter for clinical-notes summarization, with these facts: the base model has a model card but no hash was recorded; the adapter was signed and published from the team's verified namespace; the training corpus was deduplicated once, a year before the fine-tune data was appended; no canary ledger exists; the memo says 'DP-SGD used, no leakage found, signed and verified'; two of the forty third-party datasets used for evaluation carry non-commercial terms and one of them was also present in the fine-tune mix; a partner hospital found a phone number in an output. Produce the error analysis: (1) for each of the six chain links, say which control was present, which was missing, and which 'verified' claim conflates identity with behaviour; (2) explain why 'deduplicated once' is a snapshot that the appended fine-tune data invalidated; (3) write the honest replacement for the memo's three claims, each with the number a reader must demand; (4) name the fuse in the license lineage and say what the NC dataset in the fine-tune mix changes; (5) write the one-sentence provenance statement the team should have been able to write, and mark the term they cannot supply; (6) state the Deviations entry that would have been a fabrication if left out."
    },
    {
     "type": "report",
     "template": "../templates/dataset-card.md",
     "prompt": "Using the dataset-card template, write the provenance record for the ClinicScribe training corpus from the error analysis above (or for a corpus you actually work with). Fill Identity and provenance (exact revision, checksum, how obtained), Composition (sensitive content and its handling), Collection, Splits (the dedup snapshot and what was appended after it), Uses and known misuse (what the corpus can ground and cannot), the license field with the NC flags and the quarantine policy, a canary ledger section with arms, budget, k/n and Wilson 95% intervals per arm, a DP budget line (epsilon, delta, accounting method, composition), and the mandatory 'What this dataset CANNOT support' section, written as the non-claims of a canary audit: planted secrets at tested duplication arms, not real-data memorization. Every number either comes from the error analysis or is labelled 'toy: constructed for teaching'."
    }
   ]
  }
 ],
 "readings": [
  {
   "href": "../chapters/16-privacy-provenance-and-supply-chains/README.md",
   "label": "Ch.16 sections 1-3",
   "why": "The prose this day teaches at learner level: the four-station failure pathway (section 1), memorization and the three laws (3.1), the membership channel (3.2), the DP contract (3.3), the artifact-chain table (3.4) and the license lineage rule (3.5). Read 3.1 and 3.4 first.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/16-privacy-provenance-and-supply-chains/README.md",
   "label": "Ch.16 sections 4-6",
   "why": "The Aurora worked example every number in this day's charts comes from, the approach comparison table, and the five failure modes (dedup is a snapshot, budgets decay under composition, canaries measure the audit's imagination, integrity verifies identity not behaviour, licenses change).",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/16-privacy-provenance-and-supply-chains/solutions.md",
   "label": "Ch.16 solutions 16.1 and 16.2",
   "why": "The MedBrief-7B lineage table with its fuse, the four Wilson intervals recomputed at z = 1.95996, the paired ledger (8 discordant pairs, p = 0.0039) and the subset-conditional membership argument. Do exercises 16.1 and 16.2 yourself before reading; the audit of 16.1 is homework behind this day's artifact.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/12-adversarial-ml-and-robustness/README.md",
   "label": "Ch.12 extraction and membership inference",
   "why": "The mechanics this day re-anchors as artifact properties: the attacker-knowledge grid, shadow-model attacks, the finding that early defenses fell to better attacks, and BadNets' persistence. Read only if Day 16 is not fresh.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../research/notes/58-quantifying-memorization.md",
   "label": "Note 58: quantifying memorization",
   "why": "The abstract-level note behind the three laws, including its recorded truncation of the third axis; read it for the discipline of stating what the record read does and does not carry.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../templates/dataset-card.md",
   "label": "Dataset-card template",
   "why": "The provenance-record skeleton the Deep-mode report sub-block fills: identity, composition, splits, the license field, and the mandatory negative-scope section.",
   "modes": [
    "d"
   ]
  }
 ]
});
