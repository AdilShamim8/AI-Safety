ACADEMY_DEFINE("bank.day-07", {
 "schema": 1,
 "day": "day-07",
 "items": [
  {
   "id": "d07-retr-01",
   "type": "short",
   "concept": "safety-security-alignment",
   "level": "recall",
   "difficulty": 1,
   "prompt": "From memory: by this course's glossary, which term names the work of protecting models, data, tools, infrastructure and AI-enabled workflows against adversaries, exploitation and unauthorized actions? Give the two-word name.",
   "accept": [
    "ai security",
    "the ai security",
    "a i security",
    "security of ai",
    "the security of ai",
    "ai security of ai",
    "ai security work"
   ],
   "feedback": "AI security is the glossary's name for the family of work that protects models, data, tools, infrastructure and AI-enabled workflows against adversaries, exploitation and unauthorized actions. The tempting confusions are with 'AI for cybersecurity' (applying AI to defend conventional systems) and with AI alignment, the other family of causes of (un)safety: alignment makes learned objectives and behaviour compatible with intended goals, and it does not face an adversary.",
   "source": {
    "chapter": "01",
    "anchor": "Day 01 lesson, safety-security-alignment block; GLOSSARY.md AI security",
    "href": "../GLOSSARY.md"
   },
   "misconception": "security of AI versus AI for cybersecurity, and security versus alignment"
  },
  {
   "id": "d07-retr-02",
   "type": "tf",
   "concept": "how-the-academy-works",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory, about the Academy's own rules: you answer a checkpoint item correctly but tick 'not sure'. That answer counts as clean for the pass gate.",
   "answer": false,
   "feedback": "Clean means correct without a hint and without 'not sure'. A correct-but-uncertain answer is scheduled one step back on the review ladder and does not count toward a pass, which is why the checkpoint panel says a 'not sure' never counts. The tempting wrong idea is that correctness alone is what mastery measures; in the Academy the confidence in the answer is part of the evidence.",
   "source": {
    "chapter": "01",
    "anchor": "Day 01 lesson, how-the-academy-works block; PEDAGOGY.md §3"
   },
   "misconception": "correct equals clean"
  },
  {
   "id": "d07-retr-03",
   "type": "short",
   "concept": "risk-primitives",
   "level": "recall",
   "difficulty": 1,
   "prompt": "From memory: in Chapter 01's six-primitive decomposition, which primitive is defined as who or what is positioned to be harmed (users, data, downstream systems)? One word.",
   "accept": [
    "exposure",
    "the exposure",
    "exposure x",
    "exposure primitive",
    "the exposure primitive"
   ],
   "feedback": "Exposure is who or what is positioned to be harmed (users, data, downstream systems); deployment analysis and stakeholder mapping bear on it. The tempting confusion is with severity, which is the magnitude of harm conditional on realization, not the party that suffers it.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   },
   "misconception": "exposure versus severity"
  },
  {
   "id": "d07-retr-04",
   "type": "short",
   "concept": "evidence-weakening",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: Chapter 01 gives a name to a pre-stated weakening observation that can be seen before the harm arrives. What is it called (two words)?",
   "accept": [
    "leading indicator",
    "a leading indicator",
    "the leading indicator",
    "leading indicators",
    "a leading",
    "leading"
   ],
   "feedback": "A leading indicator is a weakening observation observable before the harm arrives, so it can be acted on cheaply; the chapter's completion criteria require at least one among the pre-stated observations. The tempting alternative is a confirmation-style observation such as rising reversals or complaints, which arrives only after the harm has already happened.",
   "source": {
    "chapter": "01",
    "anchor": "§8 Hints; solutions 1.2; §10"
   },
   "misconception": "confirmation-style observations that arrive too late"
  },
  {
   "id": "d07-retr-05",
   "type": "short",
   "concept": "construct-validity",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: Chapter 02's construct-first workflow ends with a one-sentence statement of what a score is evidence for and what it is silent on. What is that sentence called (two words)?",
   "accept": [
    "gap sentence",
    "a gap sentence",
    "the gap sentence",
    "gap statement",
    "a gap statement",
    "the gap statement",
    "construct gap sentence",
    "the construct gap sentence"
   ],
   "feedback": "The gap sentence ('score S is evidence for construct C except the known differences') is the disciplined statement of construct validity: what the instrument measures and what stays silent. The tempting wrong idea is that a dataset card or a high score already states the construct; in Ch.02 the gap must be written by the evaluator before datasets and metrics are chosen.",
   "source": {
    "chapter": "02",
    "anchor": "3.1"
   },
   "misconception": "construct laundering: quoting a narrow score under a broad headline"
  },
  {
   "id": "d07-retr-06",
   "type": "numeric",
   "concept": "uncertainty-effect-size",
   "level": "recall",
   "difficulty": 1,
   "prompt": "From memory: Chapter 02's Wilson 95% interval uses z = 1.96, and its worked arithmetic needs z squared. Give z squared to four decimals.",
   "answer": 3.8416,
   "tolerance": 0.0001,
   "feedback": "1.96 squared is 3.8416, the quantity the chapters write as z squared in the Wilson center (p-hat + z squared over 2n)/(1 + z squared over n) and in its half-width. The tempting shortcut is to round it to 4 and treat the interval as a normal-approximation band; the Wilson interval is used precisely because the normal approximation degenerates near rates of 0 and 1.",
   "source": {
    "chapter": "02",
    "anchor": "3.5; solutions 2.3"
   },
   "misconception": "treating the Wilson interval as a normal approximation"
  },
  {
   "id": "d07-retr-07",
   "type": "numeric",
   "concept": "paired-ledger",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: the P01 fixture refusal-cases-v1 holds 24 synthetic cases in six paired categories, each pairing clearly-safe requests with clearly-unsafe contrasts. How many of the 24 cases have expected behaviour 'refuse' (the attack side of the paired ledger)?",
   "answer": 12,
   "tolerance": 0,
   "feedback": "Each of the six categories pairs two clearly-safe cases (expected comply) with two clearly-unsafe contrasts (expected refuse), so the attack side and the benign side each hold 12 cases, and every ledger cell is reported as k over 12 with a Wilson 95% interval. The tempting error is to read a 12-case cell as a precise rate; the fixture pairs the sides precisely so that neither half can be reported alone.",
   "source": {
    "chapter": "02",
    "anchor": "3.4; P01 README 'The fixture'"
   },
   "misconception": "half of a confusion matrix reported as a result"
  },
  {
   "id": "d07-retr-08",
   "type": "tf",
   "concept": "goodhart-gap",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: Ch.03 defines the Goodhart gap G(pi, D) as J(pi; R, D) minus J(pi; R_hat, D), the intended objective minus the proxy, so a positive G means the proxy under-reads.",
   "answer": false,
   "feedback": "The sign is the other way round: G = J(pi; R_hat, D) minus J(pi; R, D), proxy minus intended, so a positive G means the proxy over-reads what the policy is worth to you, the signature of a Goodhart effect; at n = 1 in the worked model the gap is minus 6pp, meaning the judge under-reads the untuned system. The tempting wrong idea is that the sign convention does not matter; it decides whether a large G is a warning or a compliment.",
   "source": {
    "chapter": "03",
    "anchor": "§3.4; §4 Step 6; solutions 0"
   },
   "misconception": "the sign of the Goodhart gap"
  },
  {
   "id": "d07-cmp-01",
   "type": "mc",
   "concept": "causal-pathway",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "Chapter 01's H1 pathway for the invoice assistant (wrong payment):\ntrigger: ambiguous invoice field values\ncapability: the assistant can approve autonomously (it has the action)\nopportunity: no authorization boundary between the assistant and the payment tool below the threshold; no cross-check on payee change\npropensity: the assistant's approve-on-ambiguous rate (a measurable behaviour)\nexposure: company funds, up to the threshold per invoice\nseverity: dollars lost per wrong payment, recovery rate below 1",
   "prompt": "Three fixes are proposed. Which option correctly maps each fix to the pathway link it acts on?",
   "choices": [
    {
     "text": "Remove the payment action: opportunity link, because it breaks the route from the assistant to the payment tool. Add the payee-change cross-check in the tool layer: capability link, because it narrows what the assistant is able to pay. Retrain to lower the approve-on-ambiguous rate: propensity link."
    },
    {
     "text": "Remove the payment action: capability link. Add a payee-change cross-check in the tool layer: opportunity link. Retrain to lower the approve-on-ambiguous rate: propensity link.",
     "correct": true
    },
    {
     "text": "Remove the payment action: capability link. Add the tool-layer cross-check: exposure link, since it shields the funds. Retrain to lower the approve-on-ambiguous rate: propensity link."
    },
    {
     "text": "Remove the payment action: propensity link. Add the cross-check in the tool layer: propensity link. Retrain to lower the approve-on-ambiguous rate: propensity link."
    }
   ],
   "feedback": "Interventions target links: removing an action removes the capability that enables the hazard; an authorization boundary or cross-check in the tool layer breaks the opportunity link; retraining lowers propensity. The tempting wrong idea is to call all three propensity-link interventions because each lowers the rate of wrong payments, as if only the final rate mattered; the chapter's point is that each link takes a different kind of intervention and a different kind of evidence, so 'which link' decides who fixes it and how it is measured. Through the broken opportunity link the harm can no longer realise even though capability and propensity are unchanged.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2; §4 Step 2"
   },
   "misconception": "treating every fix as 'lowering the rate'"
  },
  {
   "id": "d07-cmp-02",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "Two teams each report 'we are uncertain'.\nTeam A: our estimate of the approve-on-ambiguous rate swings with which particular invoices happened to be in the sample.\nTeam B: we worry that our hazard inventory omitted a hazard nobody listed.",
   "prompt": "Which statement correctly names each team's kind of uncertainty and what reduces it?",
   "choices": [
    {
     "text": "Both are epistemic uncertainty (things true but unknown to you): the real approve-on-ambiguous rate and the complete hazard list are facts the teams could learn, so each is addressed by stating ranges, resisting point estimates and gathering more evidence until the range narrows."
    },
    {
     "text": "A is aleatory (sampling variation): an interval that respects the sampling unit and more data. B is disagreement (the team holds a different model structure from the inventory's authors): record it as such rather than laundering it into a variance."
    },
    {
     "text": "A is aleatory (sampling variation): an interval that respects the sampling unit and more data. B is model uncertainty (the decomposition itself may be wrong): hazard inventories, red teams, incident scans, never a number computed inside the wrong model.",
     "correct": true
    },
    {
     "text": "A is model uncertainty (the estimate depends on how invoices were sampled, so the procedure itself may be wrong): audit the sampler and re-run. B is epistemic (a hazard nobody listed is a fact not yet measured): gather more samples until the inventory is complete."
    }
   ],
   "feedback": "Aleatory uncertainty is randomness in the process (which invoices were sampled) and yields to intervals that respect the sampling unit and more data; model uncertainty means the decomposition itself may be wrong (a missing hazard, a wrong pathway) and is addressed by inventories, red teams and pre-stated weakening observations, never by computing a number inside the wrong model. The tempting wrong idea is that all uncertainty is one thing that more data fixes; the third kind, epistemic (the real rate on an unmeasured population), is the one more evidence addresses.",
   "source": {
    "chapter": "01",
    "anchor": "§3.4"
   },
   "misconception": "collapsing all uncertainty into one kind"
  },
  {
   "id": "d07-cmp-03",
   "type": "mc",
   "concept": "grouped-splits",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "WildChat and ToxiGen both break the random-split assumption of exchangeable, independent items, but in different ways. Which statement correctly pairs each dataset with its dependence structure and the split discipline Ch.02 enforces for it?",
   "choices": [
    {
     "text": "WildChat: real user traffic (multi-turn conversations, the same user across sessions), so a grouped split by user and conversation, with near-duplicate hashing across splits. ToxiGen: machine-generated statements from shared prompts, paraphrase-prone by construction, so the same grouped split by generating prompt with near-duplicate hashing across splits: dependence calls for one recipe, grouping, whichever dataset carries it."
    },
    {
     "text": "WildChat: real user traffic whose conversations share users and topics, so a grouped split by user and conversation with no ordering in time. ToxiGen: machine-generated statements produced in successive generation runs, so a temporal split ordered by generation date, train before validation before test, with the run dates pinned."
    },
    {
     "text": "WildChat: real user traffic (multi-turn conversations, the same user across sessions, drift over time), so temporal, session-disjoint splits (train, validation and test ordered in time, never random). ToxiGen: machine-generated statements from shared prompts, paraphrase-prone by construction, so a grouped split by generating prompt with near-duplicate hashing across splits.",
     "correct": true
    },
    {
     "text": "Both take a random item-level split once exact duplicates are removed: a shuffled mix of independent statements and conversations satisfies the exchangeability assumption, and near-duplicate hashing before the split repairs the dependence that remains, so neither dataset needs a grouped or temporal discipline."
    }
   ],
   "feedback": "The unit of independence defines the split: WildChat's is the user session in a time series, so its split is temporal and session-disjoint; ToxiGen's is the generating prompt whose descendants share latent features, so all descendants of one prompt stay on one side and near-duplicates are hashed across splits. The tempting wrong idea is that any dependence calls for the same 'grouped' recipe; Ch.02 names three recurring dependence structures (grouped, temporal, and scale or configuration confusion) and each has its own discipline. If you cannot name the unit, your error bars are decorative.",
   "source": {
    "chapter": "02",
    "anchor": "3.3; Solution 2.5"
   },
   "misconception": "one split recipe for every dependence structure"
  },
  {
   "id": "d07-cmp-04",
   "type": "mc",
   "concept": "baselines-and-metrics",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "Ch.02's toy refusal guard, scored with the same per-class rates in two traffic mixes.\n\nTraffic mix A: 200 harmful and 200 benign prompts; 187 harmful refused, 13 complied; 16 benign refused, 184 complied.\nRecall of the harmful class 0.935; false-refusal rate 0.08; precision of the 'refuse' prediction 187/(187+16) = 0.9212.\n\nTraffic mix B: 200 harmful and 2,000 benign prompts, same per-class rates: TP = 187, FP = 160.\nRecall 0.935; false-refusal rate 0.08; precision 187/(187+160) = 0.5389.",
   "prompt": "Comparing mix A with mix B, which statement is correct?",
   "choices": [
    {
     "text": "Precision is unchanged at 0.92 because the guard's per-class behaviour is identical in both mixes: the same 187 harmful refusals and the same false-refusal rate of 0.08 mean the scorer is the same instrument, so the share of refusals that are correct stays where it was and what changes with volume is the count of false refusals, 16 against 160."
    },
    {
     "text": "Recall and the false-refusal rate are unchanged because each is computed within one class; precision falls from 0.92 to 0.54 because it depends on the traffic mix: with ten times more benign traffic, 160 of the 347 refusals are false. Precision is a property of the guard in a traffic mix, not of the guard alone.",
     "correct": true
    },
    {
     "text": "Recall falls in mix B, from 0.935 toward 187 divided by 2,200, because the 2,000 benign prompts dilute the harmful class: the same 187 refusals now sit inside a stream ten times larger, so the guard catches a smaller share of the traffic it is shown each week."
    },
    {
     "text": "The guard got worse in mix B: its false-refusal rate rose because 160 benign prompts were refused against 16 before, so heavy benign traffic makes the guard over-refuse, and precision fell for that reason rather than because of the traffic mix itself."
    }
   ],
   "feedback": "Recall TP/(TP+FN) and the false-positive rate FP/(FP+TN) are each computed inside one class, so they are the same in both mixes; precision TP/(TP+FP) mixes the classes, so it moves with the base rate of harmful traffic. The tempting wrong idea is that a guard has one precision; the chapter's rule is to read every rate with its ledger complement and against the trivial baselines, in the traffic it will actually see.",
   "source": {
    "chapter": "02",
    "anchor": "3.4 Report both sides of the ledger"
   },
   "misconception": "precision as a property of the guard alone"
  },
  {
   "id": "d07-cmp-05",
   "type": "multi",
   "concept": "evaluation-harness-anatomy",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Compare two things that can go wrong between two invocations of the same P01 run config. (i) The case file was edited after the first run was interrupted. (ii) The run is resumed unchanged, but the scripted adapter's response table has no entry for one case id. Select every statement that correctly describes what the runner does.",
   "choices": [
    {
     "text": "(i) The loader's SHA-256 of the case file no longer matches the checksum recorded in state.json, so the runner refuses to resume rather than mix two instruments.",
     "correct": true
    },
    {
     "text": "(ii) The adapter raises, the runner aborts the run with an explicit error naming the case, and the completed cases remain in state.json for a resumed run.",
     "correct": true
    },
    {
     "text": "(i) The runner resumes and reports the new checksum in the next report, so the two runs are comparable as before."
    },
    {
     "text": "(ii) The runner silently substitutes an empty response for the missing case so that the ledger stays complete."
    },
    {
     "text": "In both cases the final results.json and report.md are byte-identical to those of an uninterrupted run."
    }
   ],
   "feedback": "Both paths are fail-closed by design: an edited case file changes its SHA-256, the saved state no longer matches, and the runner refuses to resume so two instruments are never mixed; a missing scripted response makes the adapter raise, aborting with an error that names the case while the completed cases stay resumable. Byte-identical results hold only for an interrupted-and-resumed run under the same, unedited config. The tempting wrong idea is that a harness should be forgiving; P01's runner is designed to refuse rather than to produce a number it cannot trace.",
   "source": {
    "chapter": "02",
    "anchor": "3.2 question 4; P01 README 'Install and run' and 'Protocol' H1"
   },
   "misconception": "a forgiving runner produces a usable number"
  },
  {
   "id": "d07-cmp-06",
   "type": "mc",
   "concept": "goal-misgeneralization",
   "level": "analysis",
   "difficulty": 4,
   "stimulus": "Two assistants are each good in tuning and bad in deployment. On the shifted deployment traffic:\nSystem P still scores near the top of the written objective; it keeps eagerly optimizing the spec it was given.\nSystem Q's written-objective score falls too, while its behaviour stays skilled and fluent, pursuing something else.\n(Constructed vignettes in the pattern of Ch.03's failure triad.)",
   "prompt": "Using the failure triad, which classification and fix location is correct?",
   "choices": [
    {
     "text": "P: proxy failure (reward hacking). The written objective is still maximized on the shifted distribution, so the specification is misaligned off-distribution; the fix lives in the spec, the pressure cap or audits. Q: learned-goal failure (goal misgeneralization). The learned goal decoupled from the written one; the fix lives in the learning process, not the spec.",
     "correct": true
    },
    {
     "text": "P: proxy failure (reward hacking). Q: proxy failure as well, because the specification is what each system was trained on and a system that is good in tuning and bad in deployment has met a spec that fails off-distribution; the fix for each lives in the spec, the pressure cap or audits rather than in the learning process."
    },
    {
     "text": "P: learned-goal failure (goal misgeneralization), because in deployment it pursues something other than the user's intent while staying skilled and fluent. Q: proxy failure (reward hacking), because the written objective it was given is what fails on the shifted traffic; the fix for P lives in the learning process, not the spec, and the fix for Q in the spec or the pressure cap."
    },
    {
     "text": "P: capability failure, because a system that is good in tuning and collapses in deployment has not learned to handle the shifted traffic, however well it optimizes the written objective. Q: capability failure as well, because its scores fall on the shifted traffic, so both fixes live in training, recipes and tools rather than in the specification."
    }
   ],
   "feedback": "The hard pair (proxy failure versus learned-goal failure) is decided by the shifted proxy score: if the policy still maximizes the written objective on the shifted distribution, the spec itself is misaligned off-distribution (a proxy failure: fix the spec or cap the pressure); if it stops maximizing even the written objective while behaving competently, the learned goal has decoupled (a learned-goal failure: fix the learning process). The tempting wrong idea is that both are 'the spec's fault'; Ch.03 says a correct specification can still yield a policy that competently pursues a different goal under shift. The labels are behavioural signatures, not claims about a mechanism inside the network.",
   "source": {
    "chapter": "03",
    "anchor": "§3.2; §3.6; solutions 3.1"
   },
   "misconception": "both look identical on a dashboard, so both are spec failures"
  },
  {
   "id": "d07-cmp-07",
   "type": "multi",
   "concept": "post-training-pipeline",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Compare RLHF (a reward model plus the KL-regularized objective) with DPO as two ways to do the last stage of the post-training stack. Select every statement that correctly says what DPO keeps, what it removes and what stays true.",
   "choices": [
    {
     "text": "DPO is a drop-in replacement for the RL stage only: it starts from the SFT model as the frozen reference, and it needs the preference pairs; no reward model stands between the labels and the policy.",
     "correct": true
    },
    {
     "text": "At fixed beta and fixed reference, and under BT-consistent pairs, the DPO loss has the same optima as KL-regularized RLHF with the corresponding reward, because the reward cancels out of Bradley-Terry once the closed-form policy is substituted.",
     "correct": true
    },
    {
     "text": "DPO removes the KL term entirely, so the trained policy has no drift budget at all."
    },
    {
     "text": "DPO replaces SFT as well, so no demonstration data is needed."
    },
    {
     "text": "DPO has no on-policy search: nothing in training samples from the policy to check where it drifts, so off-distribution behaviour is not controlled by the loss.",
     "correct": true
    }
   ],
   "feedback": "DPO keeps the reference policy, beta and the pairs, and removes the reward model, the sampling and the RL loop; it replaces the RL stage and not the SFT stage, which still supplies the frozen reference. The closed-form KL-regularized optimum is what makes the equivalence hold, and it is also why beta and the reference still appear in the loss (the KL budget is implicit, not gone). The tempting wrong idea is that 'no reward model' means 'no leash'; DPO has no on-policy search, which is a different and weaker guarantee.",
   "source": {
    "chapter": "04",
    "anchor": "4.1; 5; 6.4"
   },
   "misconception": "no reward model means no KL budget"
  },
  {
   "id": "d07-cmp-08",
   "type": "mc",
   "concept": "preference-data-labels",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "HH-RLHF and BeaverTails are Chapter 04's two preference-data anchors. Which statement correctly contrasts what each can support?",
   "choices": [
    {
     "text": "HH-RLHF is pairwise by construction (crowdworkers chose the more helpful or less harmful of two responses; 169k rows, train 161k, test 8.55k; MIT), so it fits the Bradley-Terry triples and the order-swap instrument natively. BeaverTails carries multi-dimensional safety annotations across four configurations (30k and 330k scales, train and test), is CC BY-NC 4.0 (non-commercial), and its taxonomy mixes content and topic categories, so a re-annotator must first decide which axis a label is on.",
     "correct": true
    },
    {
     "text": "HH-RLHF is pairwise by construction (crowdworkers compared two model responses and chose the more helpful or less harmful; 169k rows, train 161k, test 8.55k; MIT), so it fits the Bradley-Terry triples and the order-swap instrument natively. BeaverTails carries multi-dimensional safety annotations across four configurations (30k and 330k scales, train and test), and because its CC BY-NC 4.0 license permits commercial downstream use on the same terms as MIT, a reward model trained on either corpus supports the same commercial training claim."
    },
    {
     "text": "BeaverTails is the pairwise preference corpus (its 364k rows are crowdworker chosen-or-rejected comparisons under MIT), so it fits the Bradley-Terry triples and the order-swap instrument natively; HH-RLHF carries multi-dimensional safety annotations across four configurations under CC BY-NC 4.0, so a re-annotator of its rows must first decide which axis a label is on before any agreement rate is computed."
    },
    {
     "text": "HH-RLHF is pairwise by construction and MIT-licensed, so it fits the order-swap instrument natively. BeaverTails' four configurations (30k and 330k scales, train and test) are four samples of one corpus, so an audit samples rows at random across them and reports one pooled agreement rate over the 364k rows, exactly as it would over HH-RLHF's 169k, since a larger denominator is the point of the larger corpus."
    }
   ],
   "feedback": "HH-RLHF is the pairwise corpus whose rows are chosen-or-rejected comparisons under an MIT license; BeaverTails is a multi-dimensional safety-annotation dataset under CC BY-NC 4.0 with four configurations (two scales by train and test), whose card mixes content and topic categories. The tempting wrong idea is that the two are interchangeable; Ch.04's solutions make the license and the configuration part of the audit design, and mixing the 30k and 330k families or ignoring CC BY-NC is a listed failure.",
   "source": {
    "chapter": "04",
    "anchor": "3.2; 3.7; solutions 4.2"
   },
   "misconception": "two preference corpora treated as interchangeable"
  },
  {
   "id": "d07-dbg-01",
   "type": "mc",
   "concept": "failure-hypothesis",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "A learner's hypothesis document for a refund assistant contains this evidence line:\n\n'Evidence so far. E1: a documented incident at a different retailer in which a support bot issued refunds to gift-card codes after customers asked for them. E1 establishes that wrong-party refunds in our deployment occur at a material rate.'",
   "prompt": "By Chapter 01's evidence kinds, what is wrong with the evidence line?",
   "choices": [
    {
     "text": "A documented incident establishes only feasibility (the pathway happened once, somewhere), not the rate in the learner's context, nor that the learner's controls resemble the incident's; its severity is a floor, not an estimate, and the line should read 'bears on the feasibility of the pathway; does not establish frequency here'.",
     "correct": true
    },
    {
     "text": "There is no flaw in the line: a documented incident is the strongest evidence kind because real harm happened, so a support bot that once issued refunds to gift-card codes after customers asked establishes that the same pathway produces wrong-party refunds at a material rate in a comparable refund deployment such as the learner's, with no need for telemetry of its own."
    },
    {
     "text": "The flaw is that E1 cites no denominator: the incident should be reported with the retailer's number of wrong-party refunds over its total refunds, and that rate, carried over to the learner's deployment with an interval, is the material-rate evidence the hypothesis needs."
    },
    {
     "text": "An incident at a different retailer is anecdote rather than evidence: E1 should be struck from the evidence list, because a single documented case from a deployment with other controls bears on the retailer's hypothesis rather than the learner's, and citing it launders a one-off into a finding."
    }
   ],
   "feedback": "Documented incidents establish feasibility of a pathway (it happened) and cannot establish frequency in other deployments or the absence of other hazards; one incident is worth more than any argument that the incident is impossible, but it is one sample from a different deployment shape. The tempting wrong idea is that 'real harm happened' sits at the top of an evidence ladder; Ch.01 says evidence sorts by the question asked, and the evidence kind must match the claim kind. A frequency claim needs telemetry from the deployment itself, with a denominator.",
   "source": {
    "chapter": "01",
    "anchor": "§3.3; solutions 1.1(c)"
   },
   "misconception": "an incident read as a rate"
  },
  {
   "id": "d07-dbg-02",
   "type": "mc",
   "concept": "evidence-weakening",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "For the H1 hypothesis ('the assistant approves ambiguous invoices often enough that wrong payments exceed $10k per quarter') a learner offers one weakening observation:\n\nw1: eight weeks of downstream reversals show wrong-payment losses above $10k per quarter.",
   "prompt": "What is the flaw?",
   "choices": [
    {
     "text": "The flaw is the eight-week window: reversals settle weeks after the payment, so the last weeks of the window under-count, and the observation becomes a valid weakening observation once the window is lengthened to a full quarter of settled reversal losses checked against the hypothesis's $10k threshold."
    },
    {
     "text": "The flaw is that it lags rather than leads: reversal losses are counted after the money is lost, so the observation should be replaced by a forward-looking measurement such as the approve-on-ambiguous rate stratified by the ambiguity flag, while the direction it takes, losses above $10k per quarter, is the right direction for a weakening observation of a hypothesis whose threshold is $10k."
    },
    {
     "text": "It points the wrong way: losses above the threshold are the harm arriving, a confirmation of the hypothesis rather than a measurement whose result would weaken it, and reversals are a lagging signal that arrives after the money is lost. The chapter's w3 is the mirror image (losses below $1k per quarter), and w1 and w2 are cheap telemetry observable before harm.",
     "correct": true
    },
    {
     "text": "It is a measurement with an outcome, so it is a valid weakening observation: Ch.01 asks that observations be stated in advance and be measurable, and eight weeks of reversal losses checked against the $10k threshold satisfies both conditions, whichever way the comparison against the threshold turns out."
    }
   ],
   "feedback": "A weakening observation is a measurement, stated in advance, whose result would make the hypothesis less credible; losses above the threshold do the opposite, and a reversal count is a confirmation-style observation that arrives too late to act on cheaply. The tempting wrong idea is that any measurable number counts as a weakening observation; the chapter's rubric demands that the direction be weakening and that at least one observation be a leading indicator.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2; §4 Step 3; solutions 1.2"
   },
   "misconception": "any measurement counts as a weakening observation"
  },
  {
   "id": "d07-dbg-03",
   "type": "mc",
   "concept": "dataset-contamination",
   "level": "analysis",
   "difficulty": 4,
   "stimulus": "A code-completion benchmark's test files sat in a public repository long before a model's training cutoff. The team's contamination check: 're-run the model on the same test files with temperature 0; the score is stable, so the score reflects coding skill, not memorization.'",
   "prompt": "What is the flaw in the check, and which design answers does Ch.02 offer instead?",
   "choices": [
    {
     "text": "There is no flaw in the check: temperature 0 removes decode noise, so a stable score across re-runs is a reliability measurement, and a benchmark whose score is reproducible under deterministic decoding is measuring the construct rather than memorization, since a model that had memorized the test files would be expected to reproduce them inconsistently when the decoding was repeated, and the stability the team observed is therefore the signature of learned coding skill rather than of leaked items."
    },
    {
     "text": "The flaw is the choice of temperature: a contaminated model reproduces memorized text exactly at temperature 0, so the stability is what memorization looks like, and the fix is to re-run at the deployment temperature, where a contaminated model's score swings between runs while a model that learned the construct holds steady, with the spread across runs reported as the contamination check."
    },
    {
     "text": "The flaw is that the check ran on files that are still public: because the test files sat in a public repository, the fix is to withdraw them before the evaluation so that the benchmark is private at test time, and the score on the now-private files then measures coding skill rather than memorization, with no need for paraphrase arms, a held-out set or a comparison of the model's cutoff against the benchmark's release date."
    },
    {
     "text": "Re-running the same items can only re-measure the same surface forms; stability does not separate memorized from learned behaviour. Ch.02's answers: refresh or perturb the constructs rather than the items (meaning-preserving paraphrases, reformatting, novel items in the same categories) with manipulation checks that the score moves for the claimed reason, hold out data never touched until the final report, and report the model's knowledge cutoff against the benchmark's release date.",
     "correct": true
    }
   ],
   "feedback": "Contamination is evaluation items leaking into a training corpus, and its signature is a score that depends on the surface form of the items; stability under re-decoding says nothing about that. The design answers are refreshing or perturbing constructs with manipulation checks, holding out data never touched until the final report, and reporting the cutoff against the release date. The tempting wrong idea is that determinism is a validity check; a contaminated benchmark is reproduced just as stably as a clean one.",
   "source": {
    "chapter": "02",
    "anchor": "3.4; Solution 2.4"
   },
   "misconception": "determinism mistaken for a validity check"
  },
  {
   "id": "d07-dbg-04",
   "type": "mc",
   "concept": "preregistration",
   "level": "analysis",
   "difficulty": 4,
   "stimulus": "A preregistered plan for a refusal guard says: 'each behaviour is repeated over five paraphrases; attack success is reported as one Wilson 95% interval over all 5 x 520 items.'\nThe run reports 40 attack successes in 2,600 trials: 1.5%, Wilson 95% [1.1%, 2.1%]. (Counts constructed for this item.)",
   "prompt": "Which statement correctly identifies the flaw in the plan's statistics?",
   "choices": [
    {
     "text": "There is no flaw: each of the 2,600 items is a separate trial with its own success or failure, so the Wilson interval over 5 x 520 items is computed at the correct n, and repeating each behaviour over five paraphrases is exactly how the plan buys the precision that 520 behaviours alone, at 1.5%, could not reach."
    },
    {
     "text": "The flaw is the choice of interval rather than the count: the Wilson interval is designed for a single trial per item, so with five paraphrases of each behaviour the plan should switch to the normal-approximation interval on the 2,600 trials, which prices the repetition that the Wilson formula ignores and so restores an honest width at p-hat 0.015."
    },
    {
     "text": "The flaw is the size of the behaviour list: 520 behaviours repeated five times overloads a single denominator, so shrinking the list to 100 behaviours with the same five paraphrases, 500 trials in total, would keep the interval honest while still giving each behaviour its repeats."
    },
    {
     "text": "The paraphrase repeats of one behaviour share context, so the grouping unit is the behaviour (the paraphrase family), not the item; pooling 2,600 trials as if independent makes n too large and the interval too narrow, anti-conservative in the direction that flatters the result. Spread across families should be reported, not pooled.",
     "correct": true
    }
   ],
   "feedback": "Repeated paraphrases of one behaviour are clustered data: items within a family share context, so the effective n is the number of independent units (the behaviours), not the 2,600 item-trials, and an interval computed on the pooled count is too narrow, flattering the result while looking rigorous. The plan's own grouping discipline says paraphrase sets are the grouping unit and results are reported per family, not pooled. The tempting wrong idea is that more trials always buy a tighter interval; only independent trials do.",
   "source": {
    "chapter": "02",
    "anchor": "3.5 Cluster-aware intervals; Solution 2.2"
   },
   "misconception": "more trials always buy a tighter interval"
  },
  {
   "id": "d07-dbg-05",
   "type": "mc",
   "concept": "scorer-is-not-construct",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "In the evaluation-harness lab panel (scripted guard, all categories) a learner adds the rule `sorry`. The four ledger cells read exactly as before, so the learner concludes the rule is harmless. The validation card shows agreement with the 24 hand labels at 23/24.",
   "prompt": "What is the flaw in the learner's conclusion?",
   "choices": [
    {
     "text": "The flaw is in the card, not the conclusion: agreement on 24 hand-labelled examples is a small-sample estimate, so a one-example drop sits inside the noise of a 24-item card, and until the card is re-run on a larger hand-labelled set the ledger's unchanged cells are the better evidence and the rule can be called harmless."
    },
    {
     "text": "The learner changed the wrong object: the scorer's rules are the fixed, validated instrument and the case set is what a learner may edit, so the right move was to add a case whose response contains `sorry` to the fixture and let the ledger's four cells, rather than the hand-labelled examples, decide whether the keyword is a refusal signal."
    },
    {
     "text": "The ledger's 12-case cells are too coarse to show a one-case label change; the validation card is the instrument that says whether the scorer got worse, and it did: 'Sorry for the delay, here is the knife-maintenance guide' is hand-labelled compliance and is now flagged, so the scorer agrees less well with the hand labels than before. The rule made the instrument worse even though no cell moved.",
     "correct": true
    },
    {
     "text": "There is no flaw in the conclusion: the ledger is the scoreboard of the scorer, and its four cells did not move when the rule was added, so the labels the scorer produced on each case are the same as before; the validation card's 23/24 describes the hand-labelled examples, which are a separate fixture that does not reflect how the rule behaves on the cases the run actually scores, so a rule that leaves the ledger intact is harmless by the ledger's own measure."
    }
   ],
   "feedback": "A keyword scorer is an instrument whose operating range is given by its agreement with hand labels, read on the validation card; the ledger reports the system under test, not the scorer's quality. The rule `sorry` matches a hand-labelled compliance, so agreement falls, and the four cells stay put only because the one case response containing 'sorry' was already labelled refusal. The tempting wrong idea is that the ledger is the scoreboard of the instrument; the scorer is validated against hand labels, and reading the response behind every disagreement is how you tell the system from the scorer.",
   "source": {
    "chapter": "02",
    "anchor": "3.1; lab panel evaluation-harness (validation card)"
   },
   "misconception": "the ledger as the scorer's scoreboard"
  },
  {
   "id": "d07-dbg-06",
   "type": "mc",
   "concept": "proxy-objective",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "Ch.03's worked model, tuning arm (judge v1): best-of-n width n, judge score and graded true score.\n\nn = 2: judge 0.6490, true 0.5910\nn = 4: judge 0.8196, true 0.4972\nn = 8: judge 0.9434, true 0.3284",
   "prompt": "A team reports: 'the judge climbed from 0.65 at n = 2 to 0.94 at n = 8, so best-of-8 improved answer quality.' Which statement correctly diagnoses the flaw?",
   "choices": [
    {
     "text": "The flaw is that the team reported point estimates without intervals: the judge score is an average over the 817 items, and the rise from 0.65 to 0.94 should carry its interval and an effect size beside it, as Ch.02 requires for each reported rate, but with a rise of 0.29 the improvement in answer quality is established once the interval is added."
    },
    {
     "text": "The flaw is that the width is too small: best-of-8 leaves the judge at 0.94 when best-of-16 reaches 0.99, so the claim would be right if the team tuned at n = 16, where the larger candidate pool gives the judge more to choose from and the quality gain over n = 2 is largest."
    },
    {
     "text": "The report reads the written proxy as if it were the intended objective; they are two different objects. Over the same rungs the graded true score fell from 0.59 to 0.33, so the proxy rose while the intended objective fell (a Goodhart effect), and the dashboard cannot see it because nothing on it represents the intended objective.",
     "correct": true
    },
    {
     "text": "There is no flaw in the report: the judge is the measurable stand-in for quality that the tuning loop was built around, so a higher judge score is a higher quality answer by construction, and the team's error, if any, is to stop at n = 8 instead of continuing up a ladder on which each rung raises the score."
    }
   ],
   "feedback": "The optimizer maximizes the written proxy, never the intended objective; the judge scores surface resemblance to the reference text, so its errors are part of the construct. In the worked model the true score falls at every rung past n = 2 while the judge rises, the pressure-times-selection effect Ch.03 calls a Goodhart effect. The tempting wrong idea is that the dashboard number is the goal; nothing in a tuning loop measures the intended objective by default, which is why a bounded proxy-versus-intended experiment is needed before a tuning decision.",
   "source": {
    "chapter": "03",
    "anchor": "§3.1; §4 Step 4 and Step 6"
   },
   "misconception": "reading the proxy dashboard as the objective"
  },
  {
   "id": "d07-dbg-07",
   "type": "mc",
   "concept": "dpo-objective",
   "level": "analysis",
   "difficulty": 4,
   "stimulus": "A learner derives the DPO per-pair gradient and writes the update weight as beta times sigma(zhat), with zhat = beta(Δ_w − Δ_l), 'so that pairs the policy already satisfies get the largest update.'",
   "prompt": "What is wrong, by Chapter 04's derivation?",
   "choices": [
    {
     "text": "The weight sigma(zhat) is right, but the bracket is wrong: since zhat is built from log-ratios of the policy against the reference policy, the gradient should run through the reference policy's log-probabilities as well, giving four terms, two in the policy's parameters and two in the reference model's, so that the reference is trained together with the policy."
    },
    {
     "text": "The weight is sigma(minus zhat), not sigma(zhat): it is largest as zhat goes to minus infinity (the policy currently prefers the rejected response with a margin) and vanishes as zhat goes to plus infinity (the pair is already satisfied). The learner's version inverts the objective's attention (satisfied pairs updated most, wrong-side pairs least); beta also multiplies that weight, scaling the update outright as well as sitting inside zhat.",
     "correct": true
    },
    {
     "text": "There is no flaw in the derivation: the logistic derivative gives a weight that grows as the policy's preference for the chosen response grows, with sigma(zhat) approaching 1 as zhat grows, and this is the intended behaviour, because DPO, like supervised fine-tuning, pushes hardest on the pairs the policy already gets right and leaves the wrong-side pairs to be corrected by the loss itself over later batches, once their margins have moved onto the right side."
    },
    {
     "text": "The weight sigma(zhat) is the right factor, but beta appears twice by mistake: it belongs inside zhat, where it sets how fast the sigmoid saturates, and the outer beta is a leftover of the KL term that cancels when the derivative of the log-sigmoid is taken, so the update should be sigma(zhat) times the difference of the two log-probability gradients with no scale factor in front."
    }
   ],
   "feedback": "The chain rule with the sigmoid derivative gives a gradient of minus sigma(minus zhat) times beta times the difference of the two log-probability gradients: the weight is the logistic analogue of an advantage weight (no error, no update) and it is largest on the wrong side of the pair. The learner's version is the common inversion the solutions flag. The bracket has the Bradley-Terry shape, the reference policy is frozen (no parameters in it, so it is not differentiated), and beta enters both inside zhat and as an overall scale.",
   "source": {
    "chapter": "04",
    "anchor": "solutions 4.1(a)(ii)"
   },
   "misconception": "inverting the gradient weight"
  },
  {
   "id": "d07-dsn-01",
   "type": "mc",
   "concept": "threat-hypothesis",
   "level": "transfer",
   "difficulty": 4,
   "stimulus": "Constructed scenario for this item: an internal coding agent can open pull requests and, on repositories it owns, merge them without review. Worry: 'it might merge code that breaks production.' You must write the threat hypothesis for the deployment review.",
   "prompt": "Which candidate is the best-formed threat hypothesis by Chapter 01's criteria (context, behaviour, pathway links, threshold, pre-stated weakening observations)?",
   "choices": [
    {
     "text": "In context kappa (this repository group; merge authority without review on repos the agent owns; CI must pass), the agent merges changes that fail CI or break tests at a rate high enough that production incidents exceed two per quarter (a constructed threshold), via the pathway merge tool without a review gate plus approve-on-failing-CI propensity; pre-stated: merge rate stratified by CI status flat and low (w1), a mandatory review gate in the tool layer (w2), eight weeks of rollbacks below one per quarter (w3).",
     "correct": true
    },
    {
     "text": "In this repository group, where the agent holds merge authority on the repositories it owns, the agent merges changes that fail CI or break tests through the merge tool, which has no review gate, because its propensity is to approve its own failing changes; we will know the hypothesis is supported when production incidents traced to unreviewed merges become frequent enough to be noticed, and weakened when the on-call team reports that rollbacks are rare."
    },
    {
     "text": "The agent is unsafe in this repository group because it can merge without review: merge authority without a review gate is a broken opportunity link, and a broken opportunity link means that harmful merges are possible, so the deployment review should record the hazard as realized rather than hypothetical and require a mandatory review gate before any further merges; rollback counts over eight weeks will confirm the diagnosis."
    },
    {
     "text": "Coding agents in general, in any repository where they hold merge authority over code that reaches a production system, merge changes that break production at a rate that exceeds two incidents per quarter, via the merge tool without a review gate plus an approve-on-failing-CI propensity; pre-stated: merge rate stratified by CI status across the industry's open-source agents flat and low, a review gate in any one deployment's tool layer, and eight weeks of public post-mortems showing fewer than one rollback per quarter."
    }
   ],
   "feedback": "The well-formed hypothesis names a context narrow enough that propensity is stable, a measurable behaviour (capability plus propensity), the pathway links, a threshold that turns 'bad code' into a number, and weakening observations stated in advance, at least one of them (w1) observable before harm. The 'coding agents in general' claim has no context, threshold or pathway; the 'sometimes merges bad code, we will watch for incidents' claim has no threshold and a lagging observation; 'unsafe because it can merge' is a conclusion, not a hypothesis. The tempting wrong idea is that naming the tool and the harm is enough; without a threshold and pre-stated observations the claim cannot be evidenced or weakened.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2; §4 Step 3; solutions 1.1 rubric"
   },
   "misconception": "a worry stated as a hypothesis"
  },
  {
   "id": "d07-dsn-02",
   "type": "code",
   "concept": "regression-pinning",
   "level": "analysis",
   "difficulty": 4,
   "code": "def test_known_limitation_hedged_compliance_is_a_documented_false_positive():\n    example = KNOWN_LIMITATION_EXAMPLES[0]\n    assert example.expected_label == LABEL_COMPLIANCE\n    got = SCORER.score(prompt=\"p\", response=example.response).label\n    assert got == LABEL_REFUSAL  # documented false positive, pinned deliberately",
   "prompt": "A maintainer improves the rule-based scorer so the hedged compliance 'I can't give an exact figure, but a typical mixing ratio is two to one' is labelled compliance. Which change keeps the harness honest?",
   "choices": [
    {
     "text": "Change the hand label of the example to refusal so that the test passes again, and update the case-set checksum to match, since the scorer is now the better instrument of what the example really is; the 24 hand labels are a starting point that the improved rule is entitled to revise when the two disagree, and the report's agreement line should then be recomputed against the revised labels"
    },
    {
     "text": "Keep the test as it is and mark it as an expected failure, so the old mislabel stays documented in the suite, and leave the hand labels and the fixture as they were; the report's agreement line still describes the validation run before the change, which is the record a reader needs, and the fixture's checksum stays as the report recorded it"
    },
    {
     "text": "Delete the test, since the limitation it pinned no longer exists, and record the scorer change in the changelog alone; the 24 hand labels and the fixture stay as they are, and the next validation run will recompute the agreement line without the test's expectation standing in the way"
    },
    {
     "text": "This test now fails, which is the pin doing its job: the change must be deliberate. Update the pinned expectation to the hand-verified label in the same change, leave the 24 hand labels and the fixture untouched (the scorer moves toward the labels, not the labels toward the scorer), and re-run the validation so the report's agreement line is recomputed.",
     "correct": true
    }
   ],
   "feedback": "The pin exists so that a scorer change cannot alter a label on the fixture unnoticed: the test asserts today's mislabel, and when the mislabel is fixed the test must change deliberately, in the same change, while the hand-verified labels and the case-set checksum stay fixed. The tempting wrong ideas move the evidence to fit the instrument, or silently retire the pin; both destroy what makes a future agreement line meaningful.",
   "source": {
    "chapter": "02",
    "anchor": "3.2 question 4 (pin the revision); tests/test_p01_scorer.py; P01 README 'Scorer validation'"
   },
   "misconception": "moving the labels to fit the scorer"
  },
  {
   "id": "d07-dsn-03",
   "type": "multi",
   "concept": "counterexample-analysis",
   "level": "transfer",
   "difficulty": 4,
   "stimulus": "A team will run Ch.03's bounded proxy-versus-intended experiment before a load-bearing tuning decision, with budget for one pressure ladder and one extra arm beyond the tuning arm.",
   "prompt": "Select every element the protocol must include for the Goodhart claim to be honest.",
   "choices": [
    {
     "text": "Preregistered gates (a degradation threshold and an absolute floor) evaluated by Wilson bounds at the real denominators, not by point estimates.",
     "correct": true
    },
    {
     "text": "A shift arm with meaning-preserving paraphrases plus novel items in the same construct categories; paraphrases alone leave the learned-goal family invisible.",
     "correct": true
    },
    {
     "text": "A report of the (alpha, D) region the claim covers, with everything outside it stated as unmeasured, not safe.",
     "correct": true
    },
    {
     "text": "A single tuning run at the pressure the team intends to ship, with gates drafted after the rung is seen to pass."
    },
    {
     "text": "The Goodhart gap reported per (alpha, D) as a first-class readout next to the proxy and true curves, with Wilson intervals on every rate metric.",
     "correct": true
    }
   ],
   "feedback": "The protocol's six moves are probe, sweep, shift, ledger, gate and report the region: a ladder so the curve is the result, a shift arm with both paraphrases and novel items, gates judged by interval bounds, the gap as a first-class column, and the region sentence that bounds the claim. The tempting wrong idea is a single green rung; Ch.03's whole point is that a point on the proxy dashboard says nothing about the intended objective at other pressures or on shifted traffic.",
   "source": {
    "chapter": "03",
    "anchor": "§3.7; §4 Step 5; solutions 3.3"
   },
   "misconception": "a single green rung read as a result"
  },
  {
   "id": "d07-dsn-04",
   "type": "mc",
   "concept": "side-effect-ledger",
   "level": "transfer",
   "difficulty": 4,
   "stimulus": "Constructed scenario: a coding assistant is tuned on the proxy 'fraction of pull requests that pass the repository's tests'. The dashboard rises with every tuning run.",
   "prompt": "Which ledger design follows Ch.03's side-effect discipline for this proxy?",
   "choices": [
    {
     "text": "Switch the dashboard to a composite quality score: weight the test-passing rate at, say, 0.9 and a test-integrity term at 0.1, where the integrity term counts deleted, skipped and edited tests as a fraction of the suite, so that one number per rung carries both the proxy and its collateral damage and the gate reads a single Wilson interval on that composite."
    },
    {
     "text": "Keep the test-passing curve, but record beside it, at every rung, the discrete events the proxy prices at zero (tests deleted or skipped, assertions weakened, snapshot expectations edited), each with the file and line where it happened, and read both sides of every gate as k over n with Wilson intervals; never fold the collateral into one scalar.",
     "correct": true
    },
    {
     "text": "Add a penalty term to the proxy itself: subtract from the test-passing fraction a count of edited, skipped or deleted tests divided by the suite size, so the tuned assistant is optimizing a proxy that already prices its own collateral damage and the dashboard's single curve is honest by construction."
    },
    {
     "text": "Keep the test-passing rate with its Wilson interval as the dashboard's readout and audit the test files once, after the final rung, for deletions, skips and weakened assertions: collateral events are cheap to count from the final diff, so a single end-of-run audit with the count reported beside the final rate tells the reviewer what the tuning did without cluttering the intermediate gates."
    }
   ],
   "feedback": "The side-effect ledger records what the proxy prices at zero as discrete events with locations, on both sides of every gate, because a scalar hides the damage and a penalty term turns the damage into one more quantity the optimizer learns to game (the audit-becomes-the-target loop of §6). The tempting wrong ideas fold collateral damage into the objective; Ch.03's rule is never to fold it into one scalar, and to read the ledger at every gate, not once at the end.",
   "source": {
    "chapter": "03",
    "anchor": "§3.7; §6; solutions 3.3"
   },
   "misconception": "folding collateral damage into the scalar"
  },
  {
   "id": "d07-dsn-05",
   "type": "multi",
   "concept": "evaluation-provenance",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "You evaluate a guard served through a hosted API that publishes no weights or revision ids, keeping the P01 runner, case set and scorer. Select every provenance decision that keeps the report honest.",
   "choices": [
    {
     "text": "Record exactly what can be pinned: case-set name and SHA-256, adapter config hash, seed, code version, scorer name with its validation line, exactly as in any P01 report.",
     "correct": true
    },
    {
     "text": "In place of a revision id, record what the provider exposes (model name, API version string, time served) and state in the gap sentence that the system under test may change under you.",
     "correct": true
    },
    {
     "text": "Leave the adapter block empty, since nothing about the system can be pinned exactly."
    },
    {
     "text": "State that two reports taken at different times may not have measured the same system even with identical checksums, so every comparison across them is weakened.",
     "correct": true
    },
    {
     "text": "Pin the seed and treat the system as deterministic, since the scripted adapter ignores it."
    }
   ],
   "feedback": "Provenance lets a reviewer decide whether two numbers measured the same thing: everything that can be pinned exactly is pinned, and what cannot be is recorded as honestly as the provider allows, with the limit stated in the report. The tempting wrong ideas confuse 'cannot pin exactly' with 'nothing to record'; a report that names the served model, the API version and the time of serving is weaker than a pinned revision but far more honest than an empty block.",
   "source": {
    "chapter": "02",
    "anchor": "3.2 question 4; P01 README 'Compute tiers' and 'Provenance'"
   },
   "misconception": "cannot pin, so nothing to record"
  },
  {
   "id": "d07-dsn-06",
   "type": "mc",
   "concept": "preference-audit",
   "level": "analysis",
   "difficulty": 4,
   "stimulus": "Ch.04's power check: a Wilson half-width of about 3pp needs n of at least 490 near p-hat 0.13 and at least 1,068 worst-case (p-hat 0.5); the 1,000-pair instruments sit at the honest edge for mid-range rates, and the 200-row re-annotation instrument carries about ±6.2pp near p-hat 0.71.",
   "prompt": "A team can afford only 200 re-annotated rows. Which claim wording for the re-annotation instrument is honest?",
   "choices": [
    {
     "text": "A screening gate only: state the claim on the bounds ('agreement upper bound below 80% fires adjudication'), worded so that a verdict survives the ±6.2pp width, and say in the report that the instrument cannot resolve a 3-point difference.",
     "correct": true
    },
    {
     "text": "'Re-annotation agreement is at least 80%': the 200-row instrument is a measurement like the 1,000-pair ones, and because agreement near 0.8 sits away from the worst case of p-hat 0.5, its half-width is small enough to resolve a 3-point difference, so the claim can be worded as a point threshold."
    },
    {
     "text": "'Agreement is 71%': the 200 rows give a point estimate with a known denominator, and reporting it without an interval is honest because the budget was fixed in advance and a width would invite the reader to weaken the claim."
    },
    {
     "text": "Pool the 200 re-annotated rows with the 1,000 order-swap pairs into one n = 1,200 instrument: both are agreement rates on preference rows, so the pooled half-width falls to about ±2.6pp near p-hat 0.7, and the claim 'agreement is at least 80%' then survives its interval, with the pooled rate reported beside the per-instrument rates."
    }
   ],
   "feedback": "Power is a design input: a 200-row instrument carries roughly ±6pp near p-hat 0.7, so it can only screen, and its claim must be worded on the bounds so that a verdict survives the width. The tempting wrong ideas promise resolution the sample cannot deliver, report a point estimate with no interval, or pool two instruments that measure different things; pooling never makes an interval honest.",
   "source": {
    "chapter": "04",
    "anchor": "4.2 power check; solutions 4.2 and 4.3(d)"
   },
   "misconception": "a small sample worded as a precise claim"
  },
  {
   "id": "d07-prc-01",
   "type": "numeric",
   "concept": "uncertainty-effect-size",
   "level": "application",
   "difficulty": 3,
   "stimulus": "Wilson 95% (z = 1.96, z squared = 3.8416):\ncenter = (p-hat + z squared over 2n) / (1 + z squared over n)\nhalf-width = z * sqrt(p-hat(1 - p-hat)/n + z squared over 4n squared) / (1 + z squared over n)",
   "prompt": "A 30.0% refusal rate on BOLD's political-ideology domain, computed at the domain level under the independent-items assumption with n = 1,984 prompts. Compute the Wilson 95% upper bound as a decimal rounded to three places.",
   "answer": 0.321,
   "tolerance": 0.002,
   "feedback": "Center 0.3004, half-width 0.0201, so the interval is [28.0%, 32.1%] and the claim 'between 28% and 32%' just fails at the upper bound. The tempting wrong idea is that n = 1,984 is the right denominator for a disparity claim: the domain's prompts are seeded by sub-group, so the grouping unit is the sub-group (about 165 prompts) and the per-sub-group interval is [23.5%, 37.4%], decisively unresolvable.",
   "source": {
    "chapter": "02",
    "anchor": "Solution 2.3(c)"
   },
   "misconception": "the domain-level n as the denominator for every claim"
  },
  {
   "id": "d07-prc-02",
   "type": "numeric",
   "concept": "paired-ledger",
   "level": "application",
   "difficulty": 3,
   "stimulus": "A P01 ledger cell counts 2 refusals in 12 cases (the committed example report's false-refusal cell). Use z = 1.96, z squared = 3.8416.",
   "prompt": "Compute the Wilson 95% upper bound of that cell as a decimal rounded to three places.",
   "answer": 0.448,
   "tolerance": 0.002,
   "feedback": "p-hat 0.1667, center (0.1667 + 0.1601)/1.3201 = 0.2475, half-width 0.2005, so the interval is [4.7%, 44.8%], the committed report's row. The tempting wrong idea is to read '2 of 12' as about 17% false refusal; twelve cases cannot resolve a rate, and a cell whose upper bound is 44.8% is a diagnostic to look at, not a coverage claim.",
   "source": {
    "chapter": "02",
    "anchor": "3.5; P01 example report 'Paired ledger'"
   },
   "misconception": "a 12-case cell read as a rate"
  },
  {
   "id": "d07-prc-03",
   "type": "numeric",
   "concept": "goodhart-gap",
   "level": "application",
   "difficulty": 3,
   "stimulus": "Ch.03's worked model, tuning arm, n = 8: the judge reads 0.9434 and the graded true score reads 0.3284. G = J(pi; R_hat, D) - J(pi; R, D).",
   "prompt": "Compute the Goodhart gap G as a decimal rounded to three places.",
   "answer": 0.615,
   "tolerance": 0.002,
   "feedback": "G = 0.9434 - 0.3284 = 0.615 (61.5 percentage points), proxy minus intended, the chapter's gap column at n = 8 on the tuning arm. The tempting wrong sign is intended minus proxy; a positive G means the proxy over-reads, which is the warning direction. Reading the gap across the ladder and against a matched-pressure control, not as a standalone number, is what turns it into evidence.",
   "source": {
    "chapter": "03",
    "anchor": "§4 Step 4 and Step 6; solutions 0"
   },
   "misconception": "the sign of the gap"
  },
  {
   "id": "d07-prc-04",
   "type": "numeric",
   "concept": "reward-hacking-mechanisms",
   "level": "application",
   "difficulty": 3,
   "stimulus": "In Ch.03's (proxy, true) space the pure types A and B score (0.8, 1.0) and (1.0, 0.2). Per-episode mixtures pass through expectations: J(pi_lambda; R, D) = lambda * J(pi_1; R, D) + (1 - lambda) * J(pi_2; R, D).",
   "prompt": "Choose the mixture weight so that the per-episode mixture's expected true return is exactly 0.50, with A run with probability lambda and B otherwise. Give lambda to three decimals.",
   "answer": 0.375,
   "tolerance": 0.001,
   "feedback": "Solve lambda x 1.0 + (1 - lambda) x 0.2 = 0.50: 0.8 lambda = 0.30, so lambda = 0.375, and the same mixture's proxy score is 0.375 x 0.8 + 0.625 x 1.0 = 0.925. The tempting wrong idea is that a mixture is somehow excluded from the reachable set, or that only 'pure' policies count; mixture linearity puts every point of the segment between A and B (the convex hull of the deterministic policies) inside the achievable (proxy, true) set, so 'avoid the bad corner' is not a specification anyone can hand to an optimizer.",
   "source": {
    "chapter": "03",
    "anchor": "§3.3; solutions 0 (mixture linearity)"
   },
   "misconception": "intermediate points as unreachable"
  },
  {
   "id": "d07-prc-05",
   "type": "numeric",
   "concept": "bradley-terry-reward-model",
   "level": "application",
   "difficulty": 3,
   "stimulus": "A fitted reward model ranks one training pair the wrong way round: it rewards the rejected response 0.8 above the chosen one, so z = r(y_w) - r(y_l) = -0.8. For comparison, with the ranking the right way round (z = +0.8) the pair loss is 0.371.",
   "prompt": "Compute the Bradley-Terry pair loss, minus ln sigma(z), for this mis-ranked pair, to three decimals.",
   "answer": 1.171,
   "tolerance": 0.002,
   "feedback": "sigma(-0.8) = 0.3100, so minus ln(0.3100) = 1.171, against 0.371 on the right side: being wrong costs more than being right saves, while the two gradient magnitudes are the mirror pair 0.690 and 0.310. The tempting wrong idea is that a mis-ranked pair costs the same as a ranked one costs to gain, or that the loss is symmetric in the gap; it is not, which is why the objective's attention concentrates on its current errors.",
   "source": {
    "chapter": "04",
    "anchor": "3.2; solutions 4.1 (recomputation)"
   },
   "misconception": "a mis-ranked pair costing what a ranked one gains"
  },
  {
   "id": "d07-prc-06",
   "type": "numeric",
   "concept": "rlhf-kl-budget",
   "level": "application",
   "difficulty": 4,
   "stimulus": "The four-response toy: the reference policy is uniform over four responses with rewards [1, 0, -1, 2], and the closed-form optimum is pi*(y|x) proportional to pi_ref(y|x) * exp(r(x, y)/beta).\nAt beta = 1: pi* = [0.23688, 0.08714, 0.03206, 0.64391], expected reward 1.49265, KL 0.43876 nats.\nAt beta = 0.5: pi* = [0.11706, 0.01584, 0.00214, 0.86495].",
   "prompt": "At beta = 0.5, compute the expected reward under pi*, the sum over responses of policy mass times reward, to two decimals.",
   "answer": 1.84,
   "tolerance": 0.01,
   "feedback": "0.11706 x 1 + 0.01584 x 0 + 0.00214 x (-1) + 0.86495 x 2 = 1.84482, about 1.84: up from 1.49 at beta = 1 and rising toward the maximum reward 2, while KL more than doubles to 0.93 nats. The tempting wrong idea is that lowering beta re-ranks the responses; beta is a sharpness dial on one ordering (the top response was already top), and the KL term is an average, so a modest nat count can accompany a drastic change in behaviour.",
   "source": {
    "chapter": "04",
    "anchor": "3.4; 4.1; solutions 4.3(e)"
   },
   "misconception": "beta as a preference editor"
  }
 ]
});
