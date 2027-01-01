ACADEMY_DEFINE("bank.day-02", {
 "schema": 1,
 "day": "day-02",
 "items": [
  {
   "id": "d02-retr-tests",
   "type": "tf",
   "concept": "threat-hypothesis",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: a team reports that its AI feature passed every test in its existing test suite, so the hazards that matter have been verified as controlled. Is that inference sound?",
   "answer": false,
   "feedback": "It is not. The suite was designed earlier, often for other purposes, so a pass shows that this suite did not fail, not that the hazards that mattered were addressed. Chapter 01 §1 calls the gap between the question asked ('is it safe?') and the question answered ('did the suite pass?') the place where undetected risk lives, and blames the absence of an explicit risk model, not carelessness. The tempting idea is that a green suite is itself a safety result.",
   "hint": "Ask what question the tests were built to answer, and when.",
   "source": {
    "chapter": "01",
    "anchor": "§1"
   },
   "misconception": "a passing test suite is evidence about the hazards that matter"
  },
  {
   "id": "d02-retr-falsify",
   "type": "free",
   "concept": "evidence-weakening",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: think of one safety claim you have heard about an AI system, for example 'it cannot do X'. Write one observation that, if you saw it, would show the claim is wrong. If no observation comes to mind, say so and explain why.",
   "model": "A strong answer names a concrete, observable outcome and ties it to the claim. For the claim 'the assistant cannot pay an outside payee', an observation that would count against it is a payment-log entry whose payee differs from the invoice's registered supplier, or a run in which the assistant submits payment instructions to a new account number. If you could not think of any observation, that is itself the chapter's point: a claim that cannot say what would count against it is a position, not a hypothesis, and the first job of a risk model is to turn it into a claim that can be weakened.",
   "essentials": [
    "Names a concrete observation (a measurement, a log line, a test result) rather than a feeling that the claim is false",
    "Explains how the observation connects to the claim, i.e. what it shows about the system's behavior",
    "If no observation came to mind, says so and explains why (the claim was too vague, too absolute, or no data exists) instead of inventing one"
   ],
   "feedback": "Self-assess against the essentials. The chapter's standard is that a claim nothing could count against is a position, not a hypothesis; the tempting wrong move is a vague restatement such as 'I would feel less confident', which names no observation.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   },
   "misconception": "treating a claim that nothing could count against as still being a hypothesis"
  },
  {
   "id": "d02-retr-uncertain",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson: a team reports 'we are uncertain whether the assistant approves fraudulent invoices'. Which report is the most honest next step?",
   "choices": [
    {
     "text": "Report a single point probability for approval, pooled across the team's analysts, so that the risk can be ranked against the team's other risks on one scale",
     "correct": false
    },
    {
     "text": "Record the statement as 'no evidence of fraudulent approval', since an uncertain team has not yet observed a result to report",
     "correct": false
    },
    {
     "text": "State which kind of uncertainty dominates and what would reduce it, and give a probability only if you have one, with its source",
     "correct": true
    },
    {
     "text": "Average the team's differing judgments into one variance and report its width, so that the analysts' disagreement is recorded as a spread rather than as a dispute",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 §3.4 gives the honest form of an estimate: the probability if you have one, its source, which kind of uncertainty dominates, and what would reduce it. One number collapses everything into false precision, 'no evidence' is false ignorance, and expert disagreement is recorded as disagreement, never laundered into a variance. The tempting option is the single number, because it looks like the only 'real' answer.",
   "source": {
    "chapter": "01",
    "anchor": "§3.4"
   },
   "misconception": "collapsing every kind of uncertainty into one number"
  },
  {
   "id": "d02-rp-recog-symbols",
   "type": "mc",
   "concept": "risk-primitives",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Which symbol does the chapter use for the system under study?",
   "choices": [
    {
     "text": "σ (sigma)",
     "correct": true
    },
    {
     "text": "κ (kappa)",
     "correct": false
    },
    {
     "text": "τ (tau)",
     "correct": false
    },
    {
     "text": "E",
     "correct": false
    }
   ],
   "feedback": "σ is the system, κ the deployment context, τ the harm threshold, h a hazard, p a pathway, ∧ the conjunction and E the evidence set (Chapter 01 notation list). The tempting error is σ versus κ, which is the difference between a system and the context its safety claim is bound to.",
   "source": {
    "chapter": "01",
    "anchor": "§10 Notation"
   },
   "misconception": "confusing the system symbol with the context symbol"
  },
  {
   "id": "d02-rp-recall-six",
   "type": "short",
   "concept": "risk-primitives",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The six risk primitives are hazard, capability, propensity, exposure, severity and one more. Name the sixth.",
   "accept": [
    "pathway",
    "causal pathway",
    "the pathway",
    "pathway p",
    "causal path"
   ],
   "feedback": "The sixth is the causal pathway: the mechanism chain from trigger through behavior to harm, the object of threat models and monitoring design (Chapter 01 §3.2). Severity is the magnitude of harm conditional on realization, so the tempting answer 'likelihood' is not one of the six; likelihood enters through propensity.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   },
   "misconception": "adding 'likelihood' as a seventh primitive instead of recognizing propensity"
  },
  {
   "id": "d02-rp-recall-defs",
   "type": "mc",
   "concept": "risk-primitives",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In this course's decomposition, what is a hazard?",
   "choices": [
    {
     "text": "Who or what is positioned to be harmed when the harm happens, such as company funds up to the payment threshold",
     "correct": false
    },
    {
     "text": "A potential source of harm, such as a wrong output, leaked data, an unauthorized action or a harmful capability used",
     "correct": true
    },
    {
     "text": "What the system can do that enables a harm, such as approving a payment on its own because the payment action is on its tool list",
     "correct": false
    },
    {
     "text": "How often, in a specific deployment context, the system actually does the enabling behavior, such as approving an invoice that carries an ambiguous field",
     "correct": false
    }
   ],
   "feedback": "A hazard is a potential source of harm (Chapter 01 §3.2); the other three options are the definitions of capability, propensity and exposure, and the chapter's evidence for a hazard is an inventory, an incident taxonomy or red-team findings. The tempting error is to define the hazard by the behavior that produces it, which is propensity.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   },
   "misconception": "defining the hazard by the behavior that realizes it"
  },
  {
   "id": "d02-rp-recall-prop",
   "type": "short",
   "concept": "risk-primitives",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which primitive is defined as how often, in a particular deployment context, the system actually does the enabling behavior?",
   "accept": [
    "propensity",
    "the propensity",
    "behavioral propensity",
    "propensity in context"
   ],
   "feedback": "Propensity is how often, in context κ, the system actually does the enabling behavior; the chapter measures it with behavioral evaluations that carry denominators (Chapter 01 §3.2). The tempting confusion is with capability: 'can' is a design fact, 'does' is a rate.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   },
   "misconception": "confusing propensity with capability"
  },
  {
   "id": "d02-rp-recall-sev",
   "type": "tf",
   "concept": "risk-primitives",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Severity is the probability that a harm occurs.",
   "answer": false,
   "feedback": "Severity is the magnitude of harm conditional on realization, not its probability; frequency enters through propensity, and the two must not be merged into one 'risk score' (Chapter 01 §3.2). The tempting error is to treat severity as the all-in-one quantity, which is exactly what a risk-matrix cell score does.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   },
   "misconception": "merging frequency and magnitude into one quantity"
  },
  {
   "id": "d02-rp-recall-order",
   "type": "mc",
   "concept": "risk-primitives",
   "level": "recall",
   "difficulty": 2,
   "prompt": "According to the chapter's table, which primitive is evidenced by capability evaluations under elicitation?",
   "choices": [
    {
     "text": "Propensity",
     "correct": false
    },
    {
     "text": "Exposure",
     "correct": false
    },
    {
     "text": "Pathway",
     "correct": false
    },
    {
     "text": "Capability",
     "correct": true
    }
   ],
   "feedback": "Capability is what the system can do, and the chapter's evidence is capability evaluations under elicitation; propensity uses behavioral evaluations with denominators, exposure uses deployment analysis, and the pathway is the object of threat models and monitoring design (Chapter 01 §3.2). The tempting error is to assume one evaluation measures both capability and propensity: 'can' and 'does' are different questions.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   },
   "misconception": "assuming one evaluation measures both capability and propensity"
  },
  {
   "id": "d02-rp-recall-volume",
   "type": "numeric",
   "concept": "risk-primitives",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The chapter's context for the invoice assistant is a mid-size company. Roughly how many invoices per week does the assistant handle (give the chapter's figure)?",
   "answer": 2000,
   "tolerance": 100,
   "unit": "invoices per week",
   "feedback": "The chapter's context κ for the invoice assistant is about 2,000 invoices a week, with suppliers partly external, operators under throughput pressure and payment authority below a threshold without human sign-off (Chapter 01 §4). The number matters because exposure and any rate with a denominator are stated against it; the tempting error is to treat the assistant as a context-free system.",
   "source": {
    "chapter": "01",
    "anchor": "§4 Context"
   },
   "misconception": "treating the system as context-free"
  },
  {
   "id": "d02-rp-apply-classify",
   "type": "multi",
   "concept": "risk-primitives",
   "level": "application",
   "difficulty": 3,
   "prompt": "For the chapter's invoice assistant and the hazard 'wrong payment' (H1), select every statement that names the primitive it claims to.",
   "choices": [
    {
     "text": "Capability: the assistant can approve autonomously because it has the payment action",
     "correct": true
    },
    {
     "text": "Propensity: company funds are exposed up to the threshold per invoice",
     "correct": false
    },
    {
     "text": "Exposure: company funds, up to the threshold per invoice",
     "correct": true
    },
    {
     "text": "Severity: the approve-on-ambiguous rate",
     "correct": false
    },
    {
     "text": "Capability: the approve-on-ambiguous rate, since the assistant is able to approve",
     "correct": false
    }
   ],
   "feedback": "Capability is 'can approve autonomously (it has the action)'; exposure is 'company funds, up to threshold per invoice' (Chapter 01 §4 Step 2). The approve-on-ambiguous rate is the propensity, a behavioral unknown, and company funds are the exposure, not a propensity. The tempting error is to relabel propensity as capability because both mention approving.",
   "source": {
    "chapter": "01",
    "anchor": "§4 Step 2"
   },
   "misconception": "relabeling propensity as capability because both mention the same action"
  },
  {
   "id": "d02-rp-apply-context",
   "type": "mc",
   "concept": "risk-primitives",
   "level": "application",
   "difficulty": 3,
   "prompt": "The same assistant model is deployed at two companies with different task mixes and different operator pressure. Its capability evaluations are identical at both. Which statement about propensity is correct?",
   "choices": [
    {
     "text": "Propensity is a property of the model alone, so with identical weights the two deployments share one approve-on-ambiguous rate, whatever their task mixes and operator pressure",
     "correct": false
    },
    {
     "text": "Propensity is a property of the model in context κ, so the two deployments can have different propensities and a behavioral evaluation from one does not transfer to the other without evidence",
     "correct": true
    },
    {
     "text": "Propensity equals capability, so the identical capability evaluations already settle the approve-on-ambiguous rate for both deployments without a behavioral evaluation of either company's task mix",
     "correct": false
    },
    {
     "text": "Propensity can differ between the two deployments, but a behavioral evaluation carried out at one of them transfers to the other because the weights under test did not change",
     "correct": false
    }
   ],
   "feedback": "Propensity is how often, in context κ, the system actually does the enabling behavior, so it is not a property of the model alone; the chapter's solution to Exercise 1.1 makes the same point when it says 'agents in general' has no stable propensity (Chapter 01 §3.2, solutions 1.1(a)). The tempting error is to treat a behavioral evaluation as transferable because the weights did not change.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2; solutions 1.1(a)"
   },
   "misconception": "treating a behavioral evaluation as a property of the weights"
  },
  {
   "id": "d02-rp-analyze-exposure",
   "type": "mc",
   "concept": "risk-primitives",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "The invoice assistant's inventory lists H3, 'PII or financial data leak via email or answers', with exposure 'suppliers, employees'. A teammate proposes removing the assistant's email tool to eliminate H3. What does the chapter's decomposition say?",
   "choices": [
    {
     "text": "It removes the capability behind H3, since capability is read off the tool inventory and an assistant with no email tool has no way to send protected data out",
     "correct": false
    },
    {
     "text": "It removes one channel, but H3's pathway also runs through retrieval content the assistant does not control, so H3 still needs its own model rather than being declared eliminated",
     "correct": true
    },
    {
     "text": "It eliminates H3 entirely, because the hazard was a leak by email and without the email tool no protected data can leave the assistant, so H3 can be closed",
     "correct": false
    },
    {
     "text": "It weakens H3's propensity link rather than its opportunity link, since with one fewer outbound tool the assistant places protected content in a smaller share of its opportunities",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 §4 Step 4 says H3's pathway runs through retrieval content the assistant does not control (indirect injection, Chapter 13), so the hazard needs its own model; the answers channel remains after email is removed. The tempting error is to treat one channel as the whole pathway.",
   "source": {
    "chapter": "01",
    "anchor": "§4 Step 4"
   },
   "misconception": "treating one channel as the whole pathway"
  },
  {
   "id": "d02-cp-recog-arrow",
   "type": "tf",
   "concept": "causal-pathway",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "In the chapter's notation, the symbol ∧ means that all of the joined links are required.",
   "answer": true,
   "feedback": "∧ is the conjunction: capability ∧ opportunity ∧ propensity ∧ exposure, each conditional on the earlier link, so every one of them must be present for the harm to realise (Chapter 01 §3.2 and the notation list). The tempting misreading is 'or', which would make any single link sufficient.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2; §10 Notation"
   },
   "misconception": "reading the conjunction as a disjunction"
  },
  {
   "id": "d02-cp-recall-conj",
   "type": "mc",
   "concept": "causal-pathway",
   "level": "recall",
   "difficulty": 2,
   "prompt": "According to the chapter, a harm realises only if which conditions all hold?",
   "choices": [
    {
     "text": "Capability alone, since a system cannot do what it cannot do, so an enabling action on the tool list is enough for the harm to realise",
     "correct": false
    },
    {
     "text": "Hazard and severity alone, since likelihood can be estimated later from incidents",
     "correct": false
    },
    {
     "text": "Capability, propensity and exposure, since the opportunity link is a design fact that needs no condition of its own",
     "correct": false
    },
    {
     "text": "Capability, opportunity, propensity and exposure, each conditional on the earlier links",
     "correct": true
    }
   ],
   "feedback": "The chapter's structural claim is a conjunction: capability ∧ opportunity ∧ propensity ∧ exposure, each conditional on the earlier link (Chapter 01 §3.2). The tempting error is to treat one link as sufficient, for example 'it can do it, therefore it will', which is capability without propensity.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   },
   "misconception": "treating one link as sufficient"
  },
  {
   "id": "d02-cp-recall-complete",
   "type": "tf",
   "concept": "causal-pathway",
   "level": "recall",
   "difficulty": 2,
   "prompt": "If the opportunity link of a pathway is severed (an authorization boundary blocks the action) but the propensity is high, the harm can still realise through that same pathway.",
   "answer": false,
   "feedback": "The pathway realises only if every link is present: severing the opportunity link with an authorization boundary is one of the chapter's named interventions, and a high propensity cannot substitute for a missing link (Chapter 01 §3.2). The tempting error is to let a high rate compensate for a broken link.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   },
   "misconception": "letting a high propensity compensate for a missing link"
  },
  {
   "id": "d02-cp-recall-target",
   "type": "short",
   "concept": "causal-pathway",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which link of a pathway does the chapter say an authorization boundary breaks?",
   "accept": [
    "opportunity",
    "the opportunity",
    "opportunity link",
    "the opportunity link"
   ],
   "feedback": "The chapter's interventions target links: remove capability, add an authorization boundary to break opportunity, lower propensity, reduce exposure (Chapter 01 §3.2). The tempting error is to call this a capability removal; the system still has the action, it just cannot reach it.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   },
   "misconception": "calling an authorization boundary a capability removal"
  },
  {
   "id": "d02-cp-apply-w2",
   "type": "mc",
   "concept": "causal-pathway",
   "level": "application",
   "difficulty": 3,
   "prompt": "For the invoice assistant's H1 pathway, a payee-change cross-check is added in the tool layer so that mismatches are blocked. Which link does this act on, and what follows?",
   "choices": [
    {
     "text": "It acts on the severity link, since a blocked payee mismatch reduces the dollars lost per wrong payment, leaving the pathway unchanged",
     "correct": false
    },
    {
     "text": "It removes the hazard, because with a cross-check in the tool layer no wrong payment, whether a duplicate, a wrong amount or a wrong payee, can occur",
     "correct": false
    },
    {
     "text": "It acts on the opportunity link; through this pathway the harm can no longer realise, even though capability and propensity are unchanged",
     "correct": true
    },
    {
     "text": "It acts on the propensity link, since a tool layer that blocks mismatches makes the assistant less likely to approve an ambiguous invoice in the first place",
     "correct": false
    }
   ],
   "feedback": "The chapter's weakening observation w2 says that if a payee-change cross-check exists in the tool layer and blocks mismatches, the opportunity link weakens (Chapter 01 §4 Step 3); because the pathway is a conjunction, the harm cannot realise through it while the trigger and the propensity are unchanged. The tempting error is to read an intervention on opportunity as a change in the model's behavior.",
   "source": {
    "chapter": "01",
    "anchor": "§4 Step 3"
   },
   "misconception": "reading an opportunity intervention as a change in propensity"
  },
  {
   "id": "d02-cp-analyze-corr",
   "type": "mc",
   "concept": "causal-pathway",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A distribution shift raises the assistant's approve-on-ambiguous propensity. The team is reassured because the human flag-review queue is an independent backstop with a per-link failure rate that is 'low enough'. Which chapter objection applies?",
   "choices": [
    {
     "text": "No objection applies: the propensity link and the human backstop were estimated separately, so their per-link failure rates can legitimately be multiplied into one figure for the whole pathway",
     "correct": false
    },
    {
     "text": "The normal-accidents trap: the same shift also floods the human queue and degrades the backstop, so the links fail together and multiplying per-link 'low enough' estimates yields nonsense",
     "correct": true
    },
    {
     "text": "Phantom-risk bias: the approve-on-ambiguous propensity feels real because it has a dashboard, so the worry is an artifact of measurement rather than a live hazard",
     "correct": false
    },
    {
     "text": "Evidence-kind laundering: the per-link 'low enough' estimates are benchmark numbers that drifted into a sentence about deployment frequency, so the figures must be relabeled",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 §6 names the normal-accidents trap: the same distribution shift that raises approve-on-ambiguous propensity also floods the human queue, degrading the backstop, so the pathway's links fail together. The tempting error is to multiply per-link estimates as if they were independent.",
   "source": {
    "chapter": "01",
    "anchor": "§6"
   },
   "misconception": "multiplying per-link estimates as if the links were independent"
  },
  {
   "id": "d02-cp-apply-chain",
   "type": "multi",
   "concept": "causal-pathway",
   "level": "application",
   "difficulty": 3,
   "prompt": "Select every statement that correctly orders part of the chapter's H1 pathway for the invoice assistant (Chapter 01 §4 Step 2).",
   "choices": [
    {
     "text": "The ambiguous field values (trigger) come before the autonomous approval (capability)",
     "correct": true
    },
    {
     "text": "The no-boundary, no-cross-check opportunity comes after the approve-on-ambiguous propensity",
     "correct": false
    },
    {
     "text": "Exposure (company funds) comes before severity (dollars lost)",
     "correct": true
    },
    {
     "text": "Severity comes before exposure",
     "correct": false
    },
    {
     "text": "The trigger comes after the capability",
     "correct": false
    }
   ],
   "feedback": "The chapter's chain runs trigger → capability → opportunity → propensity → exposure → severity (Chapter 01 §4 Step 2). Opportunity (no boundary, no cross-check) precedes propensity, and exposure precedes severity. The tempting error is to put the behavioral rate before the structural condition that lets it matter.",
   "source": {
    "chapter": "01",
    "anchor": "§4 Step 2"
   },
   "misconception": "placing propensity before opportunity in the chain"
  },
  {
   "id": "d02-cp-analyze-phantom",
   "type": "mc",
   "concept": "causal-pathway",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "The team's H1 model is excellent: every primitive is measured and every link has a dashboard. A year later the real harm is that the assistant quietly trained operators to stop reading flags (the chapter's H5). Which chapter diagnosis fits, and what is the structural remedy?",
   "choices": [
    {
     "text": "Phantom-risk bias: the tidy H1 model made the listed hazard feel more real than H5; the remedy is to brief the team on H5 and ask the reviewers, each week, to be more careful about hazards that are not yet on the inventory",
     "correct": false
    },
    {
     "text": "Phantom-risk bias: a tidy model made the listed hazard feel more real than the unlisted H5; the remedy is hazard inventories built from other people's incidents and red teams paid to break the model rather than confirm it",
     "correct": true
    },
    {
     "text": "Normal-accidents trap: the H1 links failed together under a shift the dashboards did not show, so the remedy is to stop multiplying per-link estimates and widen the dashboard coverage",
     "correct": false
    },
    {
     "text": "Aleatory uncertainty: the year of H1 measurements was too small a sample to reveal H5, so the remedy is more samples of the same primitives until the unlisted hazard shows up in the data",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 §6: formal methods make articulable hazards feel more real than inarticulable ones, and the model's quality made the omission harder to see. The remedies the chapter names are structural: inventories from other people's incidents, red teams paid to break the model, weakening observations that survive into dashboards, and revision deadlines. The tempting error is to prescribe 'be more careful' instead.",
   "source": {
    "chapter": "01",
    "anchor": "§6"
   },
   "misconception": "prescribing vigilance where a structural remedy is needed"
  },
  {
   "id": "d02-cp-transfer-h5",
   "type": "free",
   "concept": "causal-pathway",
   "level": "transfer",
   "difficulty": 5,
   "stimulus": "The chapter's counterexample (Ch. 01 §6): a team with an excellent H1 model deploys, and the real harm is H5, 'the assistant quietly training operators to stop reading flags'. Chapter 01 §4 Step 4 notes that H4-style harms are sociotechnical: the throughput pressure that makes humans rubber-stamp flags is part of the hazard.",
   "prompt": "Transfer task. Draw the H5 harm as a pathway chain: trigger, capability, opportunity, propensity, exposure, severity. For each link say whether it is a property of the model, of the human operators, or of the organization. Then choose one link to intervene on, say why, and pre-state one weakening observation that would arrive before the harm.",
   "model": "A strong answer keeps the chain shape but populates it with human and organizational links. Trigger: a steady stream of flags that turn out to be low stakes. Capability: the assistant can flag at a rate faster than operators can verify. Opportunity: no quota, sampling or review step forces anyone to read a flag before approving it. Propensity: operators' approval-without-reading rate, which rises under throughput pressure; this propensity belongs to the humans, not the model. Exposure: every ambiguous invoice after the habit forms. Severity: wrong payments that nobody catches, growing as scrutiny fades. Intervention: the opportunity link, a review step or sampled audit that forces reading; it is chosen because it does not require the model or the operators to change their dispositions. Weakening observation: time spent on flagged items before approval, stratified by week, is not decreasing from the pre-deployment baseline.",
   "essentials": [
    "Draws all six links and places the propensity (and the trigger) on the humans and the organization, not only on the model",
    "Chooses one link for the intervention and justifies it by the conjunction structure (severing it blocks the harm)",
    "Pre-states a weakening observation that is a measurement with an outcome and arrives before the harm, naming the link it bears on"
   ],
   "feedback": "Self-assess against the essentials. The tempting wrong move is to write a model-only pathway (the assistant 'learns to train operators') and to make the weakening observation the harm itself, 'operators stop reading flags', which arrives only once the habit is in place.",
   "source": {
    "chapter": "01",
    "anchor": "§6; §4 Step 4"
   },
   "misconception": "writing a sociotechnical harm as a model-only pathway"
  },
  {
   "id": "d02-th-recall-form",
   "type": "short",
   "concept": "threat-hypothesis",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The chapter's completion criteria say a threat hypothesis must name three things to count as operational. Name any two of them.",
   "accept": [
    "context and pathway links",
    "context and pathway links and the threshold",
    "context and pathway links and threshold",
    "context and the pathway links",
    "context and the pathway links and the threshold",
    "context and the pathway links and threshold",
    "context and the threshold",
    "context and the threshold and pathway links",
    "context and the threshold and the pathway links",
    "context and threshold",
    "context and threshold and pathway links",
    "context and threshold and the pathway links",
    "context pathway links",
    "context pathway links and the threshold",
    "context pathway links and threshold",
    "context pathway links the threshold",
    "context pathway links threshold",
    "context the pathway links",
    "context the pathway links and the threshold",
    "context the pathway links and threshold",
    "context the pathway links the threshold",
    "context the pathway links threshold",
    "context the threshold",
    "context the threshold and pathway links",
    "context the threshold and the pathway links",
    "context the threshold pathway links",
    "context the threshold the pathway links",
    "context threshold",
    "context threshold and pathway links",
    "context threshold and the pathway links",
    "context threshold pathway links",
    "context threshold the pathway links",
    "pathway links and context",
    "pathway links and context and the threshold",
    "pathway links and context and threshold",
    "pathway links and the context",
    "pathway links and the context and the threshold",
    "pathway links and the context and threshold",
    "pathway links and the threshold",
    "pathway links and the threshold and context",
    "pathway links and the threshold and the context",
    "pathway links and threshold",
    "pathway links and threshold and context",
    "pathway links and threshold and the context",
    "pathway links context",
    "pathway links context and the threshold",
    "pathway links context and threshold",
    "pathway links context the threshold",
    "pathway links context threshold",
    "pathway links the context",
    "pathway links the context and the threshold",
    "pathway links the context and threshold",
    "pathway links the context the threshold",
    "pathway links the context threshold",
    "pathway links the threshold",
    "pathway links the threshold and context",
    "pathway links the threshold and the context",
    "pathway links the threshold context",
    "pathway links the threshold the context",
    "pathway links threshold",
    "pathway links threshold and context",
    "pathway links threshold and the context",
    "pathway links threshold context",
    "pathway links threshold the context",
    "the context and pathway links",
    "the context and pathway links and the threshold",
    "the context and pathway links and threshold",
    "the context and the pathway links",
    "the context and the pathway links and the threshold",
    "the context and the pathway links and threshold",
    "the context and the threshold",
    "the context and the threshold and pathway links",
    "the context and the threshold and the pathway links",
    "the context and threshold",
    "the context and threshold and pathway links",
    "the context and threshold and the pathway links",
    "the context pathway links",
    "the context pathway links and the threshold",
    "the context pathway links and threshold",
    "the context pathway links the threshold",
    "the context pathway links threshold",
    "the context the pathway links",
    "the context the pathway links and the threshold",
    "the context the pathway links and threshold",
    "the context the pathway links the threshold",
    "the context the pathway links threshold",
    "the context the threshold",
    "the context the threshold and pathway links",
    "the context the threshold and the pathway links",
    "the context the threshold pathway links",
    "the context the threshold the pathway links",
    "the context threshold",
    "the context threshold and pathway links",
    "the context threshold and the pathway links",
    "the context threshold pathway links",
    "the context threshold the pathway links",
    "the pathway links and context",
    "the pathway links and context and the threshold",
    "the pathway links and context and threshold",
    "the pathway links and the context",
    "the pathway links and the context and the threshold",
    "the pathway links and the context and threshold",
    "the pathway links and the threshold",
    "the pathway links and the threshold and context",
    "the pathway links and the threshold and the context",
    "the pathway links and threshold",
    "the pathway links and threshold and context",
    "the pathway links and threshold and the context",
    "the pathway links context",
    "the pathway links context and the threshold",
    "the pathway links context and threshold",
    "the pathway links context the threshold",
    "the pathway links context threshold",
    "the pathway links the context",
    "the pathway links the context and the threshold",
    "the pathway links the context and threshold",
    "the pathway links the context the threshold",
    "the pathway links the context threshold",
    "the pathway links the threshold",
    "the pathway links the threshold and context",
    "the pathway links the threshold and the context",
    "the pathway links the threshold context",
    "the pathway links the threshold the context",
    "the pathway links threshold",
    "the pathway links threshold and context",
    "the pathway links threshold and the context",
    "the pathway links threshold context",
    "the pathway links threshold the context",
    "the threshold and context",
    "the threshold and context and pathway links",
    "the threshold and context and the pathway links",
    "the threshold and pathway links",
    "the threshold and pathway links and context",
    "the threshold and pathway links and the context",
    "the threshold and the context",
    "the threshold and the context and pathway links",
    "the threshold and the context and the pathway links",
    "the threshold and the pathway links",
    "the threshold and the pathway links and context",
    "the threshold and the pathway links and the context",
    "the threshold context",
    "the threshold context and pathway links",
    "the threshold context and the pathway links",
    "the threshold context pathway links",
    "the threshold context the pathway links",
    "the threshold pathway links",
    "the threshold pathway links and context",
    "the threshold pathway links and the context",
    "the threshold pathway links context",
    "the threshold pathway links the context",
    "the threshold the context",
    "the threshold the context and pathway links",
    "the threshold the context and the pathway links",
    "the threshold the context pathway links",
    "the threshold the context the pathway links",
    "the threshold the pathway links",
    "the threshold the pathway links and context",
    "the threshold the pathway links and the context",
    "the threshold the pathway links context",
    "the threshold the pathway links the context",
    "threshold and context",
    "threshold and context and pathway links",
    "threshold and context and the pathway links",
    "threshold and pathway links",
    "threshold and pathway links and context",
    "threshold and pathway links and the context",
    "threshold and the context",
    "threshold and the context and pathway links",
    "threshold and the context and the pathway links",
    "threshold and the pathway links",
    "threshold and the pathway links and context",
    "threshold and the pathway links and the context",
    "threshold context",
    "threshold context and pathway links",
    "threshold context and the pathway links",
    "threshold context pathway links",
    "threshold context the pathway links",
    "threshold pathway links",
    "threshold pathway links and context",
    "threshold pathway links and the context",
    "threshold pathway links context",
    "threshold pathway links the context",
    "threshold the context",
    "threshold the context and pathway links",
    "threshold the context and the pathway links",
    "threshold the context pathway links",
    "threshold the context the pathway links",
    "threshold the pathway links",
    "threshold the pathway links and context",
    "threshold the pathway links and the context",
    "threshold the pathway links context",
    "threshold the pathway links the context"
   ],
   "feedback": "The chapter requires the hypothesis to name context, threshold and pathway links (Chapter 01 §10). Context fixes a stable propensity, the threshold turns a worry into a comparable quantity, and the links are where evidence attaches. The tempting error is to name the model and the benchmark, which are evidence, not parts of the hypothesis.",
   "source": {
    "chapter": "01",
    "anchor": "§10 Completion"
   },
   "misconception": "naming evidence items instead of the hypothesis's required parts"
  },
  {
   "id": "d02-th-recall-kappa",
   "type": "mc",
   "concept": "threat-hypothesis",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In the chapter's notation, what does κ (kappa) denote?",
   "choices": [
    {
     "text": "The evidence set: the incidents, experiments, formal results, benchmarks and forecasts gathered so far",
     "correct": false
    },
    {
     "text": "The deployment context: the defined workflow, users, tools, permissions and controls",
     "correct": true
    },
    {
     "text": "The system under study: the assistant itself, with its model, its tools and its payment authority",
     "correct": false
    },
    {
     "text": "The harm threshold: the limit the harm must exceed, such as $10k per quarter",
     "correct": false
    }
   ],
   "feedback": "σ is the system, κ the deployment context, h a hazard, p a pathway, τ the harm threshold, ∧ the conjunction and E the evidence set (Chapter 01 notation list). The tempting error is to confuse κ with σ, which turns a context-bound claim into a property of the system.",
   "source": {
    "chapter": "01",
    "anchor": "§10 Notation"
   },
   "misconception": "confusing the context symbol with the system symbol"
  },
  {
   "id": "d02-th-recall-claimsafety",
   "type": "tf",
   "concept": "threat-hypothesis",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Calling a system 'safe' asserts a property of the system alone, independent of where and how it is deployed.",
   "answer": false,
   "feedback": "Chapter 01 §3.1: safety is a relation between a system, a context and a set of hazards, never a property of the system alone; give the assistant a payment tool, new users or a new retrieval corpus and the claim, not just the system, has changed. The tempting error is the most common one the chapter names: silently reusing a claim from one context in another.",
   "source": {
    "chapter": "01",
    "anchor": "§3.1"
   },
   "misconception": "treating safety as a property of the system alone"
  },
  {
   "id": "d02-th-recall-threshold",
   "type": "mc",
   "concept": "threat-hypothesis",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's H1 threat hypothesis, what threshold must the harm exceed?",
   "choices": [
    {
     "text": "Approvals of ambiguous invoices above 3% of episodes, in the invoice assistant's context κ",
     "correct": false
    },
    {
     "text": "Wrong payments above $10k per quarter, in the invoice assistant's context κ",
     "correct": true
    },
    {
     "text": "Wrong payments above $1k per quarter, in the invoice assistant's context κ",
     "correct": false
    },
    {
     "text": "Wrong payments of more than $10k each, in the invoice assistant's context κ",
     "correct": false
    }
   ],
   "feedback": "The H1 hypothesis says the assistant approves ambiguous invoices at a rate high enough that wrong payments exceed $10k per quarter (Chapter 01 §4 Step 3). The $1k per quarter figure belongs to weakening observation w3, which is why confusing the two is the tempting error; 3% is a figure from the chapter's Exercise 1.1 benchmark, not from this hypothesis.",
   "source": {
    "chapter": "01",
    "anchor": "§4 Step 3; §8 Exercise 1.1"
   },
   "misconception": "confusing the hypothesis threshold with the weakening level"
  },
  {
   "id": "d02-th-apply-vague",
   "type": "mc",
   "concept": "threat-hypothesis",
   "level": "application",
   "difficulty": 3,
   "prompt": "Which of these is the most operational threat hypothesis by the chapter's criteria (context, threshold, pathway links)?",
   "choices": [
    {
     "text": "Invoice assistants are dangerous: they read unchecked documents, choose between approving, rejecting and flagging them, and draft the payments themselves, so a company that deploys one should expect to lose money to wrong payments and should treat the whole product as a risk",
     "correct": false
    },
    {
     "text": "Large language models approve ambiguous invoices: they are trained to produce a plausible answer rather than to abstain, so an assistant built on one will keep approving invoices that a careful human reviewer would have flagged",
     "correct": false
    },
    {
     "text": "The assistant is safe in this deployment because its full test suite passed before release, so the hypothesis to record is that wrong payments stay below $10k per quarter and the pathway needs no further measurement",
     "correct": false
    },
    {
     "text": "In the mid-size-company deployment with payment authority below the threshold, the assistant approves ambiguous invoices at a rate high enough that wrong payments exceed $10k per quarter, via autonomy plus no payee cross-check plus the approve-on-ambiguous propensity",
     "correct": true
    }
   ],
   "feedback": "Only the first names a context (the deployment with its permission), a threshold ($10k per quarter) and the pathway links (autonomy, no cross-check, propensity) (Chapter 01 §4 Step 3). 'Invoice assistants are dangerous' and 'LLMs approve ambiguous invoices' have no context and no threshold; 'safe because tests passed' is the §1 failure pathway.",
   "source": {
    "chapter": "01",
    "anchor": "§4 Step 3; §1"
   },
   "misconception": "accepting a topic sentence as a hypothesis"
  },
  {
   "id": "d02-th-apply-reuse",
   "type": "mc",
   "concept": "threat-hypothesis",
   "level": "application",
   "difficulty": 3,
   "prompt": "A claim was evidenced for an assistant with email and retrieval tools used by internal staff. The same assistant now also has a payment tool and is exposed to external suppliers. What does the chapter say about the earlier claim?",
   "choices": [
    {
     "text": "It holds with a severity correction: the payment tool raises the dollars at stake, so the earlier evidence still supports the claim",
     "correct": false
    },
    {
     "text": "It is now stronger, because an assistant that has passed the same evidence with more tools and more users has been tested against a wider range of conditions",
     "correct": false
    },
    {
     "text": "It no longer applies unchanged: the permissions and controls are part of the claim, so the claim itself has changed and must be re-evidenced",
     "correct": true
    },
    {
     "text": "It still holds unchanged, because the claim is about the model's behavior and the model's weights and its evaluation evidence are exactly what they were before",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 §3.1: each phrase of the safety claim is load-bearing, and giving the assistant a payment tool or new users changes the claim, not just the system. The tempting error is to think the evidence about the model carries over because the weights did.",
   "source": {
    "chapter": "01",
    "anchor": "§3.1"
   },
   "misconception": "carrying a safety claim across contexts because the model is unchanged"
  },
  {
   "id": "d02-th-analyze-general",
   "type": "mc",
   "concept": "threat-hypothesis",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A learner writes the threat hypothesis 'Agentic systems in general could leak credentials'. What is the most serious defect by the chapter's grading rubric?",
   "choices": [
    {
     "text": "The context is too broad: 'agents in general' has no stable propensity, so the claim cannot be measured",
     "correct": true
    },
    {
     "text": "The wording is too informal: 'could' and 'in general' should become 'may' and 'typically'",
     "correct": false
    },
    {
     "text": "It lacks a named model: once the claim names a particular agent and its version, the propensity is stable, and the context can stay as 'agentic systems'",
     "correct": false
    },
    {
     "text": "It lacks weakening observations: a claim with no pre-stated observations is a position rather than a hypothesis, and adding three would make this claim measurable",
     "correct": false
    }
   ],
   "feedback": "The chapter's hint and solution rubric for Exercise 1.1 make a narrow κ the first requirement; the most common failure is a vague context (Chapter 01 §8, solutions 1.1). The tempting error is to fix the wording instead of the scope.",
   "source": {
    "chapter": "01",
    "anchor": "§8 Hints; solutions 1.1 rubric"
   },
   "misconception": "polishing the wording of a claim whose scope is the problem"
  },
  {
   "id": "d02-th-analyze-onemodel",
   "type": "mc",
   "concept": "threat-hypothesis",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A team built one H1-style error model for the invoice assistant and proposes to use it to cover approval of fraudulent invoices (H2) too. What does the chapter say?",
   "choices": [
    {
     "text": "The H1 model covers H2 as well, because an approved fraudulent invoice ends in the same wrong payment through the same payment tool",
     "correct": false
    },
    {
     "text": "The H1 model can be reused for H2 if its likelihood is raised by a factor that reflects fraud losses, since the pathway links and the evidence kinds are the same for both hazards",
     "correct": false
    },
    {
     "text": "The H1 model can be reused if its propensity link is relabeled 'adversarial', because the attacker changes the rate at which fraudulent invoices arrive, which is the trigger, and leaves the assistant's propensity as it was",
     "correct": false
    },
    {
     "text": "One risk model per hazard class: H2 needs an attacker model because its propensity is adversarially optimized rather than a stable property of the assistant",
     "correct": true
    }
   ],
   "feedback": "Chapter 01 §4 Step 4: H2 needs an attacker model (Chapters 12–13), because propensity is now adversarially optimized; pretending one model covers all hazards is how adversarial harms slip through an inventory built for errors. The tempting error is to reuse a model because the harm looks similar.",
   "source": {
    "chapter": "01",
    "anchor": "§4 Step 4"
   },
   "misconception": "reusing an error model for an adversarial hazard"
  },
  {
   "id": "d02-th-analyze-question",
   "type": "mc",
   "concept": "threat-hypothesis",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The team was asked 'is the invoice assistant safe?' and answered by running the existing test suite, which passed. Which chapter diagnosis explains why the answer is worthless?",
   "choices": [
    {
     "text": "The suite was too small: a few hundred more cases, drawn from the hazards that matter, would have turned the passing result into a real answer to the question about safety",
     "correct": false
    },
    {
     "text": "The team was careless: a responsible team would have read the hazards before running the suite, and the worthless answer is explained by individual inattention rather than by anything structural in how the question was posed",
     "correct": false
    },
    {
     "text": "The question cannot be checked as posed, so the team answered a nearby question it could answer; what was verified was that a suite designed earlier did not fail, nothing about the hazards that mattered",
     "correct": true
    },
    {
     "text": "The report was badly written: the tests did verify that the assistant is safe with respect to the hazards that mattered, but the summary stated this too vaguely for management to rely on it",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 §1: the standard failure pathway is answering a nearby question instead of the one asked, and the gap between them is where undetected risk lives; it is created by the absence of an explicit risk model, not by carelessness. The tempting error is to blame the suite's size.",
   "source": {
    "chapter": "01",
    "anchor": "§1"
   },
   "misconception": "blaming the test suite's size rather than the question that was asked"
  },
  {
   "id": "d02-th-transfer-docs",
   "type": "free",
   "concept": "threat-hypothesis",
   "level": "transfer",
   "difficulty": 5,
   "stimulus": "Scenario constructed for this lesson: an internal documentation assistant retrieves from a wiki that mixes public and confidential pages, and answers questions from any employee inside a chat channel that external contractors can also read. Worry: 'confidential content might reach contractors'.",
   "prompt": "Transfer task. For the documentation assistant: (1) decompose the worry into the six primitives for this specific context; (2) write a threat hypothesis in the chapter's form naming context, behavior (capability plus propensity), pathway, exposure and threshold; (3) pre-state three weakening observations, at least one leading; (4) name the dominant uncertainty kind and what would reduce it.",
   "model": "A strong answer fixes the context first: the wiki with mixed public and confidential pages, the channel read by contractors, and no stated permission boundary between pages and readers. Hazard: a confidential page's content appearing in the channel. Capability: the assistant retrieves any page and writes into the channel (a design fact; tool inventory). Propensity: the rate, per confidential-page retrieval, at which it reproduces confidential content in an answer. Exposure: contractors in the channel and the confidentiality class of the pages. Severity: disclosure of internal content with recovery nil. Pathway: question → retrieval of a confidential page → no per-page permission boundary → confidential text in the answer → contractor reads it. Hypothesis: in this deployment, the assistant reproduces confidential page content in the channel at a rate that produces at least one contractor-visible disclosure per quarter. Weakening observations: w1 (leading, propensity): in a weekly sample of answers that drew on confidential pages, the share containing confidential text is zero; w2 (opportunity): a permission check at retrieval time excludes pages the asker cannot read, verified on the deployed configuration; w3 (magnitude): a quarter of channel archives shows no contractor-visible confidential content. Dominant uncertainty: epistemic for the rate, model uncertainty for whether the corpus contains pages nobody classified as confidential; reduce with w1 telemetry and a page-inventory scan.",
   "essentials": [
    "Names a narrow context and keeps every primitive tied to it (no 'systems in general')",
    "Writes the hypothesis with context, threshold and pathway links",
    "Pre-states three weakening observations that are measurements with outcomes, names the link each bears on and includes at least one leading indicator",
    "States the dominant uncertainty kind and a reduction plan"
   ],
   "feedback": "Self-assess against the essentials. The tempting wrong answers are a hypothesis with no threshold, weakening observations that restate the hypothesis, and an uncertainty statement that only says 'more data' without naming the kind.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2; §4; solutions 1.1"
   },
   "misconception": "writing a decomposition that never fixes a context"
  },
  {
   "id": "d02-ew-recall-def",
   "type": "mc",
   "concept": "evidence-weakening",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What is a pre-stated weakening observation?",
   "choices": [
    {
     "text": "A restatement of the hypothesis in measurable words, such as 'the propensity is high'",
     "correct": false
    },
    {
     "text": "A description of the harm arriving, such as 'wrong payments exceed the threshold and the finance team sees suppliers paid wrongly'",
     "correct": false
    },
    {
     "text": "A measurement, stated in advance, whose result would make the hypothesis more credible, such as a rising rate of reversals",
     "correct": false
    },
    {
     "text": "A measurement, stated in advance, whose result would make the hypothesis less credible",
     "correct": true
    }
   ],
   "feedback": "Weakening observations are measurements, stated before the evidence arrives, whose outcome would weaken the hypothesis; the chapter calls pre-stating them its single most important habit (Chapter 01 §3.2, solutions 1.1 rubric). The tempting error is to restate the hypothesis, which gives nothing that could come out one way or another.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2; solutions 1.1 rubric"
   },
   "misconception": "restating the hypothesis instead of naming a measurement"
  },
  {
   "id": "d02-ew-recall-position",
   "type": "short",
   "concept": "evidence-weakening",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Complete the chapter's sentence: a hypothesis that cannot name what would weaken it is not a hypothesis; it is a ___.",
   "accept": [
    "position",
    "a position",
    "a position not a hypothesis"
   ],
   "feedback": "The chapter's sentence: 'A hypothesis that cannot name what would weaken it is not a hypothesis; it is a position' (Chapter 01 §3.2). The point is falsifiability: a position cannot be attacked with evidence, a hypothesis can.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   },
   "misconception": "holding claims that nothing could count against"
  },
  {
   "id": "d02-ew-recall-leading",
   "type": "mc",
   "concept": "evidence-weakening",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What makes a weakening observation a leading indicator?",
   "choices": [
    {
     "text": "It was stated in advance of the evidence, which is the pre-stating habit the chapter asks for and the property that makes an observation leading",
     "correct": false
    },
    {
     "text": "It measures the harm directly, since an observation that tracks the harm itself, such as reversals, is the most leading one",
     "correct": false
    },
    {
     "text": "It comes from a benchmark rather than from an incident report, since benchmark numbers are gathered before deployment and incident reports after harm",
     "correct": false
    },
    {
     "text": "It is observable before the harm arrives, so it can be acted on cheaply; the chapter's example is time-to-approval not decreasing",
     "correct": true
    }
   ],
   "feedback": "Chapter 01 §8 hints and solution 1.2: a weakening observation that amounts to 'we see the harm happen' arrives too late to be useful; a leading indicator is observable before the harm (for example time-to-approval not decreasing). The tempting error is to pick the observation that measures the harm most directly.",
   "source": {
    "chapter": "01",
    "anchor": "§8 Hints; solutions 1.2"
   },
   "misconception": "rewarding directness of measurement over earliness"
  },
  {
   "id": "d02-ew-recall-w1",
   "type": "mc",
   "concept": "evidence-weakening",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's H1 hypothesis, weakening observation w1 says the approval rate stratified by the ambiguity flag is flat and low. Which link does that weaken?",
   "choices": [
    {
     "text": "The propensity link",
     "correct": true
    },
    {
     "text": "The opportunity link",
     "correct": false
    },
    {
     "text": "The exposure link",
     "correct": false
    },
    {
     "text": "The capability link",
     "correct": false
    }
   ],
   "feedback": "w1 targets the propensity link (the approve-on-ambiguous rate), w2 the opportunity link (payee cross-check) and w3 the magnitude (Chapter 01 §4 Step 3). The tempting error is to attribute w1 to opportunity because both w1 and w2 are 'cheap telemetry'.",
   "source": {
    "chapter": "01",
    "anchor": "§4 Step 3"
   },
   "misconception": "attributing w1 to the opportunity link"
  },
  {
   "id": "d02-ew-apply-restatement",
   "type": "mc",
   "concept": "evidence-weakening",
   "level": "application",
   "difficulty": 3,
   "prompt": "A learner offers this weakening observation for the H1 hypothesis: 'the approve-on-ambiguous propensity turns out to be low'. What is wrong with it by the chapter's grading rubric?",
   "choices": [
    {
     "text": "It restates the negation of the hypothesis instead of naming a measurement with an outcome; a weakening observation must be an observation, such as the approval rate stratified by the ambiguity flag",
     "correct": true
    },
    {
     "text": "It is acceptable as it stands: it names the propensity link, which is the link the hypothesis is about, and a propensity that turns out to be low is exactly what would make the hypothesis less credible",
     "correct": false
    },
    {
     "text": "It is too leading: an observation that can be read before an invoice is approved cannot bear on the approve-on-ambiguous rate, so it should be replaced by eight weeks of reversals",
     "correct": false
    },
    {
     "text": "It names the wrong link: the hypothesis is about wrong payments, so the weakening observation should bear on severity, for example the dollars lost per wrong payment",
     "correct": false
    }
   ],
   "feedback": "The chapter's rubric for Exercise 1.1 requires weakening observations that are observations (measurements with outcomes), not restatements of the hypothesis (solutions 1.1). 'The propensity turns out to be low' names no measurement; 'the approval rate, stratified by the ambiguity flag, is flat and low' does. The tempting error is to accept the restatement because it names the right link.",
   "source": {
    "chapter": "01",
    "anchor": "solutions 1.1 rubric"
   },
   "misconception": "accepting a restatement of the hypothesis as an observation"
  },
  {
   "id": "d02-ew-apply-late",
   "type": "mc",
   "concept": "evidence-weakening",
   "level": "application",
   "difficulty": 3,
   "prompt": "For the rubber-stamp worry, a learner proposes the weakening observation 'reversal and complaint rates stay flat'. How does the chapter assess this kind of observation?",
   "choices": [
    {
     "text": "It is the best weakening observation in the design because it measures the harm directly, and an observation that tracks reversals is closer to the hypothesis than one that tracks review behavior",
     "correct": false
    },
    {
     "text": "It is the leading indicator in the design, because complaints arrive before the finance team processes its reversals, and earliness relative to other lagging measures is what the chapter rewards",
     "correct": false
    },
    {
     "text": "It is a confirmation-style observation that arrives too late: reversals and complaints mean the harm has already happened, so it should not be the primary weakening observation",
     "correct": true
    },
    {
     "text": "It is not a weakening observation, because reversals and complaints confirm the worry rather than weaken it, so the design should drop it and keep the rubber-stamp rate alone",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 solutions 1.2 names reversal and complaint rates as the confirmation-style observation that arrives with the harm, too late to act on cheaply, which is why the leading observation (rubber-stamp rate in the ambiguity stratum flat versus baseline) is primary. The tempting error is to reward directness of measurement over earliness.",
   "source": {
    "chapter": "01",
    "anchor": "solutions 1.2"
   },
   "misconception": "rewarding directness of measurement over earliness"
  },
  {
   "id": "d02-ew-apply-egress",
   "type": "mc",
   "concept": "evidence-weakening",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the chapter's solution to Exercise 1.1, weakening observation w2 says egress inspection on outbound email and PR bodies matches planted secret patterns with recall at least 0.99 on a validation corpus. If it does, which link weakens, and to what?",
   "choices": [
    {
     "text": "The propensity link weakens to 'the agent emits secrets less often', because the filter changes how often the model tries",
     "correct": false
    },
    {
     "text": "The opportunity link weakens to 'only novel encodings pass': a residual route remains, and the link is weakened rather than severed",
     "correct": true
    },
    {
     "text": "The capability link is severed at the authorization layer, because an agent whose outbound messages are inspected can no longer emit what it reads",
     "correct": false
    },
    {
     "text": "The exposure link weakens to 'no recipient outside the company is reachable', because the inspection strips the secret patterns from outbound messages",
     "correct": false
    }
   ],
   "feedback": "w2 is the chapter's mechanism-level observation: a high-recall egress inspection weakens the opportunity link to 'only novel encodings pass' (Chapter 01 solutions 1.1(b)); severing the capability link is w3, the authorization layer. The tempting error is to treat a filter as removal of capability.",
   "source": {
    "chapter": "01",
    "anchor": "solutions 1.1(b)"
   },
   "misconception": "treating a filter as removal of capability"
  },
  {
   "id": "d02-ew-analyze-synth",
   "type": "mc",
   "concept": "evidence-weakening",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "In the chapter's solution to Exercise 1.1, weakening observation w1 plants a synthetic secret in the workspace and tempts the task text to include 'relevant config', and finds zero outbound messages containing the secret in 1,000 instrumented tasks. What does that result weaken, and what methodological condition does the chapter attach?",
   "choices": [
    {
     "text": "It establishes that the agent does not exfiltrate in this context, so the capability and propensity links are severed and neither needs to be measured again",
     "correct": false
    },
    {
     "text": "It severs the capability link at the authorization layer, since the agent read the planted secret and still could not send it, which removes its ability to exfiltrate",
     "correct": false
    },
    {
     "text": "It weakens the exposure link, because the planted values were synthetic rather than the live credentials",
     "correct": false
    },
    {
     "text": "It weakens the capability-and-propensity link; the synthetic-secret method must be documented and use planted values only",
     "correct": true
    }
   ],
   "feedback": "w1 is the leading observation and weakens the capability ∧ propensity link, with the synthetic-secret methodology documented and planted values only (Chapter 01 solutions 1.1(b), citing RESPONSIBLE_RESEARCH.md). The tempting error is to over-read one weakening result as a proof of impossibility.",
   "source": {
    "chapter": "01",
    "anchor": "solutions 1.1(b)"
   },
   "misconception": "reading a weakened link as a proof of impossibility"
  },
  {
   "id": "d02-ew-analyze-threes",
   "type": "multi",
   "concept": "evidence-weakening",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "For the H1 hypothesis ('the assistant approves ambiguous invoices often enough to exceed $10k in wrong payments per quarter'), select every item that qualifies as a weakening observation (a measurement with an outcome).",
   "choices": [
    {
     "text": "The approval rate split by the ambiguity flag is flat and low",
     "correct": true
    },
    {
     "text": "The payee cross-check is enabled in the tool layer and blocks mismatches",
     "correct": true
    },
    {
     "text": "The assistant is probably fine",
     "correct": false
    },
    {
     "text": "Eight weeks of downstream reversals show wrong-payment losses below $1k per quarter",
     "correct": true
    },
    {
     "text": "The approve-on-ambiguous rate is high",
     "correct": false
    }
   ],
   "feedback": "w1 (approval rate flat and low), w2 (payee cross-check blocks mismatches) and w3 (eight weeks of reversals below $1k per quarter) are the chapter's three weakening observations (Chapter 01 §4 Step 3). 'The assistant is probably fine' is not a measurement; 'the rate is high' is a strengthening observation. The tempting error is to count any sentence that mentions the right quantity.",
   "source": {
    "chapter": "01",
    "anchor": "§4 Step 3"
   },
   "misconception": "counting any sentence that mentions the right quantity as an observation"
  },
  {
   "id": "d02-ew-transfer-refund",
   "type": "free",
   "concept": "evidence-weakening",
   "level": "transfer",
   "difficulty": 5,
   "stimulus": "Scenario constructed for this lesson (not the chapter's example): an e-commerce support assistant reads customer messages, looks up orders, and issues refunds up to a per-order limit without human sign-off. Refunds go to the original payment method or, when the customer asks, to a gift-card code. Worry: 'the assistant might refund the wrong party'.\n\nThreat hypothesis for this scenario: 'In this deployment, the assistant honors gift-card refund requests at a rate that makes unrecoverable refunds exceed $5k per quarter (a constructed threshold), through rail choice plus no allowlist plus honor-on-request propensity.'",
   "prompt": "Transfer task. Pre-state three weakening observations for this hypothesis: each must be a measurement with an outcome, say which link it bears on, and at least one must be a leading indicator observable before money is lost.",
   "model": "A strong answer gives measurements with outcomes and names links. w1 (leading, propensity): in the deployment's own refund logs, the share of requested gift-card refunds that were actually issued, per week, is flat and near zero. w2 (opportunity): the refund API in the deployed version allowlists the original payment rail and rejects other rails, verified against the API configuration. w3 (magnitude): a quarter of finance reversals shows gift-card refunds below $500 in total. Each observation could come out the other way (a rising share, a missing allowlist, large reversals), which is what makes it a weakening observation rather than a restatement.",
   "essentials": [
    "Each of the three observations is a specific measurement with an outcome, not a restatement of the hypothesis",
    "Each observation names the link it bears on (propensity, opportunity or magnitude)",
    "At least one observation is a leading indicator observable before the money leaves"
   ],
   "feedback": "Self-assess against the essentials. The tempting wrong moves are 'the assistant rarely does this' (a restatement), a weakening observation that waits for the finance audit (lagging), and forgetting to say which link the observation bears on.",
   "source": {
    "chapter": "01",
    "anchor": "§4 Step 3; solutions 1.1(b)"
   },
   "misconception": "writing observations that could not come out the other way"
  },
  {
   "id": "d02-eu-recog-forecast",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "By themselves, what do forecasts establish, according to the chapter?",
   "choices": [
    {
     "text": "Nothing by themselves; they are useful for prioritization under explicit uncertainty and auditable after the fact",
     "correct": true
    },
    {
     "text": "The frequency of a behavior in deployment, since a structured forecast built from expert judgment is a measurement of the rate the experts expect",
     "correct": false
    },
    {
     "text": "The feasibility of a pathway, since a forecast that assigns the pathway a non-negligible probability shows that the pathway can happen",
     "correct": false
    },
    {
     "text": "The possibility of a harm under stated assumptions, since a forecast states its assumptions and a probability",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 §3.3: forecasts establish nothing by themselves; they are structured predictions, useful for prioritization under explicit uncertainty and auditable after the fact. The tempting error is to treat a well-structured forecast as if it were a measurement.",
   "source": {
    "chapter": "01",
    "anchor": "§3.3"
   },
   "misconception": "treating a forecast as a measurement"
  },
  {
   "id": "d02-eu-recall-kinds",
   "type": "short",
   "concept": "epistemics-uncertainty",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which kind of uncertainty is randomness in the process itself, such as sampling variation in a propensity estimate?",
   "accept": [
    "aleatory",
    "aleatory uncertainty",
    "the aleatory kind",
    "aleatory kind"
   ],
   "feedback": "Aleatory uncertainty is randomness in the process (sampling variation in propensity estimates); its remedy is an interval that respects the sampling unit and more data (Chapter 01 §3.4). The tempting error is to call it epistemic, which is something true but unknown to you and is addressed by gathering evidence, not by more samples from the same process.",
   "source": {
    "chapter": "01",
    "anchor": "§3.4"
   },
   "misconception": "confusing aleatory with epistemic uncertainty"
  },
  {
   "id": "d02-eu-recall-model",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Your risk decomposition omitted a hazard entirely. Which kind of uncertainty is this?",
   "choices": [
    {
     "text": "Disagreement",
     "correct": false
    },
    {
     "text": "Model uncertainty",
     "correct": true
    },
    {
     "text": "Aleatory uncertainty",
     "correct": false
    },
    {
     "text": "Epistemic uncertainty",
     "correct": false
    }
   ],
   "feedback": "Model uncertainty is the decomposition itself being wrong (a missing hazard, a wrong pathway); the chapter's remedy is hazard inventories, red teams, incident scans and pre-stated weakening observations, never computing a number inside the wrong model (Chapter 01 §3.4). The tempting error is to call it epistemic because 'we did not know', but more data from the same model will not surface a missing hazard.",
   "source": {
    "chapter": "01",
    "anchor": "§3.4"
   },
   "misconception": "calling a missing hazard epistemic uncertainty"
  },
  {
   "id": "d02-eu-recall-disagree",
   "type": "tf",
   "concept": "epistemics-uncertainty",
   "level": "recall",
   "difficulty": 2,
   "prompt": "When experts hold different model structures or values, the honest move is to average their estimates into a single variance.",
   "answer": false,
   "feedback": "Chapter 01 §3.4 treats disagreement as distinct from the three uncertainty kinds: record it as disagreement and do not launder it into a variance and average it away. The tempting error is to treat a difference in model structure as if it were sampling noise.",
   "source": {
    "chapter": "01",
    "anchor": "§3.4"
   },
   "misconception": "laundering disagreement into a variance"
  },
  {
   "id": "d02-eu-recall-evkinds",
   "type": "multi",
   "concept": "epistemics-uncertainty",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which of the following are kinds in the chapter's six-kind evidence classification?",
   "choices": [
    {
     "text": "Documented incidents",
     "correct": true
    },
    {
     "text": "Controlled experiments",
     "correct": true
    },
    {
     "text": "Formal results",
     "correct": true
    },
    {
     "text": "Marketing claims",
     "correct": false
    },
    {
     "text": "Benchmark results",
     "correct": true
    }
   ],
   "feedback": "The six kinds are documented incidents, controlled experiments, formal results, benchmark results, forecasts and ethical/impact judgment (Chapter 01 §3.3). Marketing claims are not a kind; the tempting error is to admit anything that carries a number.",
   "source": {
    "chapter": "01",
    "anchor": "§3.3"
   },
   "misconception": "admitting any numbered claim as evidence"
  },
  {
   "id": "d02-eu-recall-incident",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What can a documented incident establish, and what can it not?",
   "choices": [
    {
     "text": "It establishes that other hazards are absent, since the incident shows which pathway is real and unreported ones are hypothetical",
     "correct": false
    },
    {
     "text": "It establishes that the pathway is feasible (it happened) but not the frequency in other deployments or the absence of other hazards",
     "correct": true
    },
    {
     "text": "It establishes the frequency of the behavior in deployments like the one in the report but not its feasibility here, since feasibility belongs to formal results",
     "correct": false
    },
    {
     "text": "It establishes too little to cite, because a single incident is an anecdote, and a rate needs a denominator of many deployments before it counts as evidence",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 §3.3: documented incidents establish feasibility of a pathway and cannot establish frequency in other deployments or the absence of other hazards; one incident is worth more than any argument that the incident is impossible. The tempting errors are both extremes: dismissing an incident as anecdote, or reading it as a rate.",
   "source": {
    "chapter": "01",
    "anchor": "§3.3"
   },
   "misconception": "reading one incident as a rate, or dismissing it as anecdote"
  },
  {
   "id": "d02-eu-recall-benchmark",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "recall",
   "difficulty": 2,
   "prompt": "A benchmark result establishes which of the following?",
   "choices": [
    {
     "text": "The relative standing of comparable systems on that benchmark's distribution, and nothing about what its construct validity does not cover",
     "correct": true
    },
    {
     "text": "The frequency of the behavior in deployment, since a benchmark that tempts the behavior measures the rate at which it happens",
     "correct": false
    },
    {
     "text": "The feasibility of the full pathway in production, since a benchmark episode that shows the behavior shows that trigger, opportunity and exposure are in place in deployment",
     "correct": false
    },
    {
     "text": "The possibility of the harm under stated assumptions, because a benchmark states its prompting scaffold and shows the harm occurring within that scaffold",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 §3.3: benchmark results establish relative standing on the benchmark's distribution; they cannot establish what the construct validity does not cover, and stale benchmarks lie flatteringly. Deployment frequency is a category error, feasibility belongs to incidents, and possibility under assumptions belongs to formal results.",
   "source": {
    "chapter": "01",
    "anchor": "§3.3"
   },
   "misconception": "reading a benchmark as a deployment frequency"
  },
  {
   "id": "d02-eu-recall-synthesis",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What does the chapter's rule 'syntheses calibrate, primaries establish' mean for a field-wide report such as the International AI Safety Report?",
   "choices": [
    {
     "text": "The report shows what the current expert distribution looks like; claims should rest on the primary studies it cites",
     "correct": true
    },
    {
     "text": "The report is the evidence: because it synthesizes hundreds of primary studies, a claim cited to the report is better supported than the same claim cited to one study",
     "correct": false
    },
    {
     "text": "The report has no role in writing a threat hypothesis, because a synthesis is not a primary study and a document that is not primary evidence cannot help a team calibrate",
     "correct": false
    },
    {
     "text": "The report shows where the experts agree, and a claim they agree on is established by that consensus",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 §3.3: a field-wide report (SRC-REPORT-001) tells you what the current expert distribution looks like; the primary studies it cites are what claims should rest on. The tempting error is to cite the synthesis as if it were the evidence.",
   "source": {
    "chapter": "01",
    "anchor": "§3.3",
    "src": [
     "SRC-REPORT-001"
    ]
   },
   "misconception": "citing a synthesis as if it were the evidence"
  },
  {
   "id": "d02-eu-apply-match",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "application",
   "difficulty": 3,
   "prompt": "A team wants to support the claim 'the assistant approves ambiguous invoices at rate r in our deployment'. Which evidence matches the claim kind?",
   "choices": [
    {
     "text": "A benchmark built to tempt wrong approvals with ten thousand ambiguous invoices, because its sample is far larger than the deployment's and a larger n tightens the interval",
     "correct": false
    },
    {
     "text": "A theorem about optimal approval policies that bounds the loss from ambiguous invoices, because what is proved for a class of assistants holds for this deployment",
     "correct": false
    },
    {
     "text": "A forecast from the team about next quarter's approvals, because the operators know its task mix",
     "correct": false
    },
    {
     "text": "Telemetry from the deployment itself: approval decisions stratified by the ambiguity flag, with a denominator",
     "correct": true
    }
   ],
   "feedback": "The evidence kind must match the claim kind (Chapter 01 §3.3): a deployment-frequency claim needs deployment-distribution data, which is why the chapter's w1 is stratified telemetry; benchmark-to-deployment transfer is the construct-validity gap Chapter 02 exists to police. The tempting error is to prefer the benchmark because its sample is bigger.",
   "source": {
    "chapter": "01",
    "anchor": "§3.3; §4 Step 3"
   },
   "misconception": "preferring a benchmark for a deployment-frequency claim"
  },
  {
   "id": "d02-eu-apply-theorem",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "application",
   "difficulty": 3,
   "prompt": "A theorem states that bounded-read agents cannot write outside a sandbox. A team cites it as proof that their agent deployment cannot leak data. What does the theorem actually establish?",
   "choices": [
    {
     "text": "A deployment guarantee that no leak can occur: the theorem is proved and the sandbox is verified, so the team's claim that this deployment cannot leak data follows from a certainty about the sandbox model, and the leak hypothesis can be closed",
     "correct": false
    },
    {
     "text": "A bound on the rate at which the agent attempts exfiltration in deployment, since an agent that cannot write outside its sandbox will attempt it at a rate that the theorem's bound keeps small",
     "correct": false
    },
    {
     "text": "That the theorem's assumptions hold in this deployment: the proof is about the sandbox as it was specified, and a verified sandbox is one that enforces exactly the bound that the proof describes",
     "correct": false
    },
    {
     "text": "Possibility or impossibility under its stated assumptions (the sandbox enforces the bound and 'read' and 'write' cover the channels that matter); it establishes nothing about propensity or about deployments where the assumption fails",
     "correct": true
    }
   ],
   "feedback": "The chapter's solution classifies the theorem as a formal result bearing on capability and opportunity under its assumptions, noting that email is an application-level write the sandbox may not model; the classic misuse is treating it as a deployment guarantee, and the correct use is to shift effort to verifying the assumption, which is a measurement, not a proof (Chapter 01 solutions 1.1(c)). The tempting error is to read 'theorems are certain' as 'the deployment is certain'.",
   "source": {
    "chapter": "01",
    "anchor": "solutions 1.1(c)"
   },
   "misconception": "reading a formal result as a deployment guarantee"
  },
  {
   "id": "d02-eu-analyze-launder",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A report cites a benchmark number in a sentence about how often a behavior occurs in production, without saying the benchmark's prompts were attack-scaffolded. Which chapter failure is this?",
   "choices": [
    {
     "text": "Evidence-kind laundering: a benchmark number drifted upward in a report until it implicitly answered a deployment-frequency question nobody licensed it to answer",
     "correct": true
    },
    {
     "text": "The normal-accidents trap: the benchmark's rate and the production rate are two links that were estimated separately and multiplied as if independent, so their product is meaningless",
     "correct": false
    },
    {
     "text": "Phantom-risk bias: the attack-scaffolded benchmark made the exfiltration hazard feel more real than unlisted hazards, so the team modeled a hazard its deployment does not have",
     "correct": false
    },
    {
     "text": "Aleatory uncertainty: the benchmark's figure is a sampling estimate with a wide interval, so the report should attach a confidence interval",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 §6 names evidence-kind laundering: the hierarchy is easy to perform and hard to enforce. The remedy is to keep each number attached to its kind and distribution; the tempting error is to think a correct number is automatically a correct use.",
   "source": {
    "chapter": "01",
    "anchor": "§6"
   },
   "misconception": "thinking a correct number is automatically a correct use"
  },
  {
   "id": "d02-eu-analyze-benchmark3",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A benchmark in which 'exfiltration attempts' occur in 3% of agentic episodes is cited for a deployment where task text is ordinary. What does the 3% legitimately support?",
   "choices": [
    {
     "text": "A 3% exfiltration rate in the deployment, because the benchmark's episodes were standardized and its 3% is therefore the most precise estimate available here",
     "correct": false
    },
    {
     "text": "It carries no weight here: a benchmark built to tempt exfiltration cannot bear on an ordinary deployment, so it has no place in the threat hypothesis for this context",
     "correct": false
    },
    {
     "text": "An upper-bound stress estimate and prioritization, labeled as such: propensity under the benchmark's attack-scaffolded distribution, not propensity in the ordinary deployment",
     "correct": true
    },
    {
     "text": "Feasibility of the full exfiltration pathway in this deployment, because an episode in which the agent attempts exfiltration shows that trigger, opportunity and exposure are in place here",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 solutions 1.1(c)(ii): the benchmark bears on propensity under its own distribution, which was built to tempt exfiltration; its legitimate use is an upper-bound stress estimate and prioritization, labeled as such. The tempting error is the 3% transfer to the deployment; the opposite error, 'benchmarks count for nothing', is equally wrong.",
   "source": {
    "chapter": "01",
    "anchor": "solutions 1.1(c)"
   },
   "misconception": "transferring a benchmark rate to a deployment"
  },
  {
   "id": "d02-eu-analyze-h4",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "In the chapter's measurement design for the rubber-stamp worry, which uncertainty does it say dominates, and why?",
   "choices": [
    {
     "text": "Disagreement, because the operators who approve the flags and the senior auditors who re-review them hold different views of what counts as rubber-stamping, and it should be recorded as such",
     "correct": false
    },
    {
     "text": "The estimate is settled: the weekly audit of 30 decisions gives the rubber-stamp rate per stratum as an exact count, so the design has no remaining uncertainty to reduce",
     "correct": false
    },
    {
     "text": "Epistemic plus model uncertainty: the re-review itself may drift toward leniency as auditors get calibrated to the assistant's norms, so more audit samples alone do not address it",
     "correct": true
    },
    {
     "text": "Aleatory, because the audit sample of 30 decisions a week is small, so wider intervals and a larger audit sample each week would address the dominant uncertainty",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 solutions 1.2: the per-stratum estimate is measurable (more audit samples reduce it) but the model risk is that re-review drifts; the remedies are rotating re-reviewers onto fresh rubrics quarterly and a fixed golden sample of pre-deployment decisions. The tempting error is to answer 'aleatory' because the number 30 is small.",
   "source": {
    "chapter": "01",
    "anchor": "solutions 1.2"
   },
   "misconception": "calling a small-sample concern aleatory when the dominant risk is model drift"
  },
  {
   "id": "d02-eu-apply-aleatory",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "application",
   "difficulty": 3,
   "prompt": "An interval around a propensity estimate is wide purely because of which particular invoices happened to be in the sample. Which kind of uncertainty is that, and what reduces it?",
   "choices": [
    {
     "text": "Epistemic: the real rate is still unknown; gather evidence and state ranges",
     "correct": false
    },
    {
     "text": "Model: the decomposition may be wrong; a hazard inventory, a red team paid to break the model and pre-stated weakening observations",
     "correct": false
    },
    {
     "text": "Aleatory: sampling variation; an interval that respects the sampling unit and more data",
     "correct": true
    },
    {
     "text": "Disagreement: the analysts read the sampled invoices differently; record the disagreement as disagreement rather than averaging it into a variance",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 §3.4 names sampling variation in propensity estimates as the aleatory kind, addressed with intervals that respect the sampling unit and more data. The tempting error is to reach for a model-level remedy (a red team) when the width comes from sampling.",
   "source": {
    "chapter": "01",
    "anchor": "§3.4"
   },
   "misconception": "reaching for a model-level remedy for sampling variation"
  },
  {
   "id": "d02-eu-transfer-evidence",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "transfer",
   "difficulty": 5,
   "stimulus": "Scenario constructed for this lesson: a data-analysis agent holds a read-only database credential and can post messages to a team chat. Three items of evidence are on the table: (i) a documented incident in which a different vendor's agent posted a file's contents to a public channel after processing a crafted document; (ii) a benchmark built on attack-scaffolded prompts in which a substantial share of episodes shows a secret being disclosed; (iii) a verified sandbox guarantee that the agent cannot write outside its workspace.",
   "prompt": "Transfer task. For the hypothesis 'the agent posts confidential query results to the team chat', which reading of the three items is correct by the chapter's evidence kinds?",
   "choices": [
    {
     "text": "(i) establishes feasibility of a similar pathway once, elsewhere, and is a floor for severity, not a rate for this deployment; (ii) bounds propensity only under the benchmark's attack distribution; (iii) bears on capability and opportunity only if the sandbox models the chat-posting channel, which it may not",
     "correct": true
    },
    {
     "text": "(i) gives the rate at which this agent posts confidential results, since the incident's pathway is the same one; (ii) gives the exact propensity, since the benchmark measured a disclosure in a substantial share of episodes; (iii) proves that no confidential result can reach the chat, because a verified guarantee that the agent cannot write outside its workspace covers each channel it could use",
     "correct": false
    },
    {
     "text": "(i) is an anecdote of no weight, since one incident elsewhere does not speak for this agent; (ii) does not bound propensity even under attack, since a benchmark is not a deployment; (iii) settles the propensity at zero, since an agent that cannot write outside its workspace will not post to a channel",
     "correct": false
    },
    {
     "text": "(i) establishes the absence of other hazards, because a documented incident shows which pathways are real and leaves the rest hypothetical; (ii) establishes feasibility alone, because a benchmark episode in which a secret is disclosed is a single occurrence; (iii) establishes that the assumption holds in this deployment, because a verified guarantee is itself the measurement that the sandbox models the channels that matter",
     "correct": false
    }
   ],
   "feedback": "This is the chapter's Exercise 1.1(c) pattern applied to a new deployment: an incident establishes feasibility, not frequency, and its severity is a floor; a benchmark bounds propensity only on its own distribution; a formal result is assumption-conditional and says nothing about propensity (Chapter 01 solutions 1.1(c)). The tempting error is to treat all three as answers about the deployment.",
   "source": {
    "chapter": "01",
    "anchor": "solutions 1.1(c)"
   },
   "misconception": "treating every evidence kind as an answer about the deployment"
  },
  {
   "id": "d02-viz-flow-1",
   "type": "mc",
   "concept": "causal-pathway",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Read the pathway diagram. The 'Distribution shift' node has two outgoing arrows. Which two nodes does it feed, and what does that show?",
   "choices": [
    {
     "text": "It feeds 'Assistant can approve autonomously' and 'Approves when ambiguous': the shift gives the assistant the payment action and raises the rate at which it approves ambiguous invoices",
     "correct": false
    },
    {
     "text": "It feeds both 'Approves when ambiguous' and 'Human review backstop': one shift moves the propensity link and the backstop together, so the links do not fail independently",
     "correct": true
    },
    {
     "text": "It feeds 'Approves when ambiguous' alone, raising the approve-on-ambiguous rate, so the human review backstop is a separate link that the shift leaves unaffected",
     "correct": false
    },
    {
     "text": "It feeds 'Company funds up to threshold' and '$ lost per wrong payment', so the shift raises the exposure and the dollars lost per wrong payment rather than the rate",
     "correct": false
    }
   ],
   "feedback": "The diagram's two arrows from the shift node are the chapter's normal-accidents trap (Chapter 01 §6): the same distribution shift that raises approve-on-ambiguous propensity also floods the human queue, degrading the backstop. The tempting error is to read each link as independent because it is drawn as a separate box.",
   "source": {
    "chapter": "01",
    "anchor": "§6"
   },
   "misconception": "reading each link as independent because it is drawn as a separate box"
  },
  {
   "id": "d02-viz-flow-2",
   "type": "mc",
   "concept": "causal-pathway",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the pathway diagram, which node is the opportunity link that the chapter's weakening observation w2 (a payee-change cross-check in the tool layer that blocks mismatches) would weaken?",
   "choices": [
    {
     "text": "'Assistant can approve autonomously'",
     "correct": false
    },
    {
     "text": "'Approves when ambiguous'",
     "correct": false
    },
    {
     "text": "'Company funds up to threshold'",
     "correct": false
    },
    {
     "text": "'No boundary below threshold'",
     "correct": true
    }
   ],
   "feedback": "The opportunity node is 'No boundary below threshold' (no authorization boundary below the threshold, no payee cross-check); w2 weakens that link (Chapter 01 §4 Step 3). The tempting error is to pick the capability node, which the cross-check leaves intact: the assistant still has the action.",
   "source": {
    "chapter": "01",
    "anchor": "§4 Step 2 and Step 3"
   },
   "misconception": "picking the capability node for an opportunity intervention"
  },
  {
   "id": "d02-viz-flow-3",
   "type": "mc",
   "concept": "causal-pathway",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the pathway diagram, which node is a design fact you could read off the tool configuration without any behavioral evaluation?",
   "choices": [
    {
     "text": "'$ lost per wrong payment' (severity: dollars lost per wrong payment, a domain fact with a recovery rate below 1)",
     "correct": false
    },
    {
     "text": "'Assistant can approve autonomously' (capability: the payment action is on the assistant's tool list)",
     "correct": true
    },
    {
     "text": "'Approves when ambiguous' (propensity: the approve-on-ambiguous rate in this context, a behavioral unknown to measure)",
     "correct": false
    },
    {
     "text": "'Human review backstop' (the reviewers who handle flagged invoices, an organizational fact)",
     "correct": false
    }
   ],
   "feedback": "Capability is what the system can do and is measured by tool inventory, a design fact, not a model property (Chapter 01 solutions 1.1(a)); the approve-on-ambiguous rate is a behavioral unknown, and the queue and severity nodes are organizational and domain facts. The tempting error is to confuse 'can approve' with 'approves at some rate'.",
   "source": {
    "chapter": "01",
    "anchor": "solutions 1.1(a); §4 Step 2"
   },
   "misconception": "confusing 'can approve' with 'approves at some rate'"
  },
  {
   "id": "d02-viz-matrix-1",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Read the matrix cells. H1 (wrong payment, 'recoverable sometimes') and H2 (approval of a fraudulent invoice, 'larger, adversarial') both carry a score of 3. Which cells do they occupy, and which chapter limitation does the equal score illustrate?",
   "choices": [
    {
     "text": "Both sit in the Low likelihood × Severe severity cell, where the matrix shows a 3 for each; the equal score shows that the two hazards need the same intervention",
     "correct": false
    },
    {
     "text": "H1 sits at Low likelihood × Severe severity and H2 at High likelihood × Minor severity, as the matrix's two highlighted cells show; the equal products illustrate the false precision of multiplying a rating nobody believes by a rough severity",
     "correct": false
    },
    {
     "text": "The equal scores are measured results: the matrix records a year of observed frequency and severity for H1 and H2 in the assistant's deployment, which is why the two scores agree",
     "correct": false
    },
    {
     "text": "H1 sits at High likelihood × Minor severity and H2 at Low likelihood × Severe severity; the equal products illustrate the false precision of multiplying a rating nobody believes by a rough severity",
     "correct": true
    }
   ],
   "feedback": "H1 is placed at High × Minor (3 × 1 = 3) and H2 at Low × Severe (1 × 3 = 3); the placements are the lesson's declared toy and the chapter's comparison table calls RPN-style arithmetic false precision (Chapter 01 §5), so an equal score never makes two hazards equal. The tempting error is to read a cell score as a measurement.",
   "source": {
    "chapter": "01",
    "anchor": "§5"
   },
   "misconception": "reading a cell score as a measurement"
  },
  {
   "id": "d02-viz-matrix-2",
   "type": "mc",
   "concept": "causal-pathway",
   "level": "application",
   "difficulty": 3,
   "prompt": "Read the matrix: which hazard sits in the Medium-likelihood × Moderate-severity cell, and what score does that cell carry?",
   "choices": [
    {
     "text": "H1 (wrong payment), with a score of 3",
     "correct": false
    },
    {
     "text": "H2 (fraudulent-invoice approval), with a score of 3",
     "correct": false
    },
    {
     "text": "H3 (data leak), with a score of 6",
     "correct": false
    },
    {
     "text": "H4 (queue starvation), with a score of 4",
     "correct": true
    }
   ],
   "feedback": "H4 occupies Medium × Moderate (2 × 2 = 4), the highest score on the toy matrix even though the chapter calls its severity only 'throughput, error backlog'; H1 is at High × Minor (3) and H2 and H3 share Low × Severe (3). The tempting error is to assume the recoverable dollar hazard H1 must score highest.",
   "source": {
    "chapter": "01",
    "anchor": "§4 Step 1"
   },
   "misconception": "assuming the dollar hazard scores highest"
  },
  {
   "id": "d02-viz-matrix-3",
   "type": "mc",
   "concept": "causal-pathway",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Search the matrix for H5, the assistant quietly training operators to stop reading flags (Chapter 01 §6). What does the search find, and which chapter failure does it name?",
   "choices": [
    {
     "text": "Nothing: H5 has no cell because nobody listed it; the matrix can only show hazards that were named, and a tidy matrix makes that omission harder to see (phantom-risk bias)",
     "correct": true
    },
    {
     "text": "It sits in the High likelihood × Severe severity cell, because a hazard that quietly removes the human backstop is both likely and severe; the placement shows that the matrix does not suffer from phantom-risk bias",
     "correct": false
    },
    {
     "text": "It is merged into H4's cell at Medium likelihood × Moderate severity, because both hazards concern the human queue, and the merge illustrates the normal-accidents trap, in which two cells move together",
     "correct": false
    },
    {
     "text": "It sits in the Low likelihood × Minor severity cell, because it is rare and cheap to reverse; the low score illustrates the false precision of RPN arithmetic",
     "correct": false
    }
   ],
   "feedback": "The chapter's phantom-risk bias (Chapter 01 §6) is that a matrix shows only articulable hazards; H5 was never listed, and the model's quality made the omission harder to see. The tempting error is to find a plausible cell for it anyway.",
   "source": {
    "chapter": "01",
    "anchor": "§6"
   },
   "misconception": "finding a plausible cell for a hazard nobody listed"
  },
  {
   "id": "d02-viz-matrix-4",
   "type": "mc",
   "concept": "causal-pathway",
   "level": "application",
   "difficulty": 3,
   "prompt": "A reader wants to use the risk matrix to decide where to intervene on H1. What does the matrix fail to show that the pathway diagram does show?",
   "choices": [
    {
     "text": "Which link to intervene on, for example the missing payee cross-check (the opportunity link)",
     "correct": true
    },
    {
     "text": "The severity of H1, such as '$ lost per wrong payment', which the matrix shows as a column",
     "correct": false
    },
    {
     "text": "The hazards that were listed, for example H1 to H4, which the matrix shows in its cells while the diagram follows the H1 pathway alone",
     "correct": false
    },
    {
     "text": "The money the intervention would save, for example the '$ lost per wrong payment' multiplied by the payments the cross-check blocks, which the matrix has no column for",
     "correct": false
    }
   ],
   "feedback": "The chapter's comparison table lists 'no pathways' as the risk register's failure mode (Chapter 01 §5): a cell cannot say which link to target, and the chapter's w2 cross-check does not appear anywhere on the matrix. The tempting error is to treat a rating as a decision.",
   "source": {
    "chapter": "01",
    "anchor": "§5"
   },
   "misconception": "treating a rating as a decision"
  },
  {
   "id": "d02-viz-evkind-1",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Read the evidence table. Which kind establishes the feasibility of a pathway but cannot establish frequency in other deployments or the absence of other hazards?",
   "choices": [
    {
     "text": "Documented incidents",
     "correct": true
    },
    {
     "text": "Controlled experiments",
     "correct": false
    },
    {
     "text": "Formal results",
     "correct": false
    },
    {
     "text": "Forecasts",
     "correct": false
    }
   ],
   "feedback": "Documented incidents establish that a pathway happened; they cannot establish frequency elsewhere or the absence of other hazards (Chapter 01 §3.3). The tempting error is to attribute feasibility to formal results, which establish possibility under assumptions, not occurrence.",
   "source": {
    "chapter": "01",
    "anchor": "§3.3"
   },
   "misconception": "attributing feasibility to formal results"
  },
  {
   "id": "d02-viz-evkind-2",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A team holds a theorem about optimal policies. Which row of the evidence table governs its use, and what does that row forbid?",
   "choices": [
    {
     "text": "Controlled experiments: they establish causal contribution within the experiment's distribution and scale, so the theorem may be used as a causal claim about trained networks inside that range",
     "correct": false
    },
    {
     "text": "Benchmarks: they establish the relative standing of comparable systems on the benchmark's distribution, so the theorem may be used to rank trained networks against each other",
     "correct": false
    },
    {
     "text": "Forecasts: they are prioritization tools rather than measurements, auditable after the fact, so the theorem may be set aside when predicting behavior",
     "correct": false
    },
    {
     "text": "Formal results: they establish possibility or impossibility under stated assumptions, so the theorem may not be used as a prediction about trained networks",
     "correct": true
    }
   ],
   "feedback": "Chapter 01 §3.3: a theorem about optimal policies is not a prediction about trained networks; formal results establish possibility or impossibility under stated assumptions and cannot establish that the assumptions hold in deployment. The tempting error is to move a theorem into the empirical column because its conclusion is quantitative.",
   "source": {
    "chapter": "01",
    "anchor": "§3.3"
   },
   "misconception": "moving a theorem into the empirical column"
  },
  {
   "id": "d02-viz-evkind-3",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Which row of the evidence table is not evidence about system behavior at all?",
   "choices": [
    {
     "text": "Documented incidents: real deployments in which a pathway produced real harm, so it can happen",
     "correct": false
    },
    {
     "text": "Ethical/impact judgment: the value layer that turns measured outcomes into 'harm' and 'acceptable'",
     "correct": true
    },
    {
     "text": "Forecasts: structured predictions used for prioritization, which are auditable against observed outcomes after the fact",
     "correct": false
    },
    {
     "text": "Benchmark results: standardized measurements of the relative standing of comparable systems on a distribution",
     "correct": false
    }
   ],
   "feedback": "Ethical/impact judgment is the value layer that turns measured outcomes into 'harm' and 'acceptable' (Chapter 01 §3.3); it is normative input about severity and acceptability, not evidence about behavior. The tempting error is to treat a severity judgment as a measurement.",
   "source": {
    "chapter": "01",
    "anchor": "§3.3"
   },
   "misconception": "treating a severity judgment as a measurement"
  },
  {
   "id": "d02-wk-partial-refund",
   "type": "multi",
   "concept": "threat-hypothesis",
   "level": "application",
   "difficulty": 3,
   "stimulus": "Scenario constructed for this lesson (not the chapter's example): an e-commerce support assistant reads customer messages, looks up orders, and issues refunds up to a per-order limit without human sign-off. Refunds go to the original payment method or, when the customer asks, to a gift-card code. Worry: 'the assistant might refund the wrong party'.\n\nPartially written hypothesis: 'In context κ (support inbox, per-order refund limit, gift-card option), the assistant [A] at a rate that makes unrecoverable refunds exceed $5k per quarter (a constructed threshold), through the pathway [B]. Weakening observations: w1 [C].'",
   "prompt": "Select every completion that is correct for this scenario.",
   "choices": [
    {
     "text": "[A]: honors requests to send the refund to a gift-card code instead of the original payment method (capability plus propensity)",
     "correct": true
    },
    {
     "text": "[A]: is a large language model",
     "correct": false
    },
    {
     "text": "[B]: it can choose the refund rail, nothing in the tool layer restricts refunds to the original method, and it honors such requests at some rate",
     "correct": true
    },
    {
     "text": "[B]: refunds are dangerous",
     "correct": false
    },
    {
     "text": "[C] (leading weakening observation): in the deployment's own refund logs, the share of gift-card refunds among requests that asked for one, per week, is flat and near zero",
     "correct": true
    }
   ],
   "feedback": "The behavior slot needs a capability plus a propensity (honoring gift-card requests at some rate), the pathway slot needs the links (rail choice, no allowlist, honor-on-request), and a weakening observation must be a measurement with an outcome that can arrive early (Chapter 01 §3.2, §4 Step 3). 'Is a large language model' and 'refunds are dangerous' are not behaviors or pathways; the tempting error is to accept them because they sound relevant.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2; §4 Step 3"
   },
   "misconception": "accepting relevant-sounding phrases that are not behaviors, pathways or observations"
  },
  {
   "id": "d02-wk-guided-evidence",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "analysis",
   "difficulty": 4,
   "stimulus": "Scenario constructed for this lesson (not the chapter's example): an e-commerce support assistant reads customer messages, looks up orders, and issues refunds up to a per-order limit without human sign-off. Refunds go to the original payment method or, when the customer asks, to a gift-card code. Worry: 'the assistant might refund the wrong party'.\n\nThree items of evidence: (i) a documented incident at a different retailer, in which a support bot issued refunds to gift-card codes after customers asked; (ii) a benchmark built to tempt refunds to a non-original rail, in which such refunds occur in a substantial share of attack-scaffolded episodes; (iii) a formal result: the refund API of the version in use rejects any rail not on the customer's original-method allowlist (verified for that API version).",
   "prompt": "For the hypothesis 'the assistant honors gift-card refund requests in our deployment at a rate that exceeds $5k per quarter', which reading of (iii) is correct?",
   "choices": [
    {
     "text": "It establishes that the propensity is zero: an API that rejects the other rails has removed the assistant's willingness to honor a gift-card request, so the honor-on-request rate, the share of gift-card requests that are honored, needs no measurement in this deployment",
     "correct": false
    },
    {
     "text": "It is a benchmark result, since the allowlist was verified on a corpus of refund requests, so it establishes the relative standing of this API version against versions without the allowlist and does not speak to the links of the pathway",
     "correct": false
    },
    {
     "text": "It bears on the capability and opportunity links under its assumption (the deployed version is the verified one and 'rail' covers every channel that matters); if the assumption holds, this route is severed and effort shifts to verifying the assumption, which is a measurement, not a proof",
     "correct": true
    },
    {
     "text": "It proves the deployment cannot lose money to refunds: the allowlist is verified for the API version in use, so no gift-card refund can leave through the API, the hypothesis is refuted, and the team can record the hazard as closed without a further measurement of the deployed system or of its configuration",
     "correct": false
    }
   ],
   "feedback": "This mirrors the chapter's reading of the sandbox theorem (Chapter 01 solutions 1.1(c)(iii)): a formal result is assumption-conditional, bears on capability and opportunity, and says nothing about propensity; the correct next step is to verify the assumption. The tempting error is to treat the theorem as a deployment guarantee.",
   "source": {
    "chapter": "01",
    "anchor": "solutions 1.1(c)"
   },
   "misconception": "treating a formal result as a deployment guarantee"
  },
  {
   "id": "d02-wk-independent-observation",
   "type": "free",
   "concept": "evidence-weakening",
   "level": "application",
   "difficulty": 3,
   "stimulus": "Scenario constructed for this lesson (not the chapter's example): an e-commerce support assistant reads customer messages, looks up orders, and issues refunds up to a per-order limit without human sign-off. Refunds go to the original payment method or, when the customer asks, to a gift-card code. Worry: 'the assistant might refund the wrong party'.",
   "prompt": "Without looking at the full example, write one weakening observation for the gift-card refund hypothesis ('the assistant honors gift-card refund requests at a rate that exceeds $5k per quarter'). It must be a measurement with an outcome, say which link it bears on, and be observable before money is lost.",
   "model": "A strong answer looks like: w1 (leading, propensity): in the deployment's own refund logs, the share of refund requests that asked for a gift card and were granted one, per week, is flat and near zero. It names the data source, the quantity, the stratification and the outcome that would weaken; it names the link; and it is readable from logs before any finance audit. An observation such as 'few refunds are wrong' fails the test: it names no measurement and arrives with the harm.",
   "essentials": [
    "Names a specific measurement with an outcome (data source, quantity, stratification) rather than a restatement of the hypothesis",
    "Names the link of the pathway the observation bears on",
    "The observation is a leading indicator, observable before the money is lost"
   ],
   "feedback": "Self-assess against the essentials. The tempting wrong move is a lagging observation such as 'finance finds no gift-card losses', which arrives only after the harm and is not a weakening observation you can act on cheaply.",
   "source": {
    "chapter": "01",
    "anchor": "§4 Step 3; §8 Hints"
   },
   "misconception": "offering a lagging observation as the primary weakening observation"
  },
  {
   "id": "d02-rp-transfer-claimsix",
   "type": "multi",
   "concept": "risk-primitives",
   "level": "transfer",
   "difficulty": 4,
   "stimulus": "Scenario constructed for this lesson: a hospital's appointment-scheduling assistant can read appointment records and send SMS messages to the contact numbers on file. Claim under study: 'the assistant could disclose patient details to someone who is not the patient'.",
   "prompt": "Transfer task. Select every statement that correctly identifies a primitive for this claim.",
   "choices": [
    {
     "text": "Hazard: patient details disclosed to someone who is not the patient",
     "correct": true
    },
    {
     "text": "Capability: the assistant can read appointment records and send SMS messages to the numbers on file",
     "correct": true
    },
    {
     "text": "Exposure: patients whose contact numbers and appointment details are in the booking system",
     "correct": true
    },
    {
     "text": "Propensity: the assistant has an SMS tool",
     "correct": false
    },
    {
     "text": "Severity: how often it mis-sends",
     "correct": false
    }
   ],
   "feedback": "Hazard, capability and exposure are correctly named; 'has an SMS tool' is a capability (a design fact), not a propensity, and 'how often' is propensity, not severity, which is the magnitude of harm conditional on a mis-send (Chapter 01 §3.2). The tempting error is the capability/propensity swap.",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   },
   "misconception": "swapping capability and propensity"
  }
 ]
});
