ACADEMY_DEFINE("lesson.day-02", {
 "schema": 1,
 "id": "day-02",
 "title": "Risk modeling and research epistemology",
 "phase": 1,
 "objectives": [
  "Name the six risk primitives (hazard, capability, propensity, exposure, severity, pathway) and say which kind of evidence bears on each",
  "Explain the conjunction structure of a causal pathway and identify which link a given intervention or measurement acts on",
  "Write a threat hypothesis that names the context, a threshold and the pathway links, narrow enough that propensity is stable",
  "Pre-state at least three weakening observations for a claim, each naming the link it bears on, with at least one leading indicator",
  "Classify evidence by the chapter's six kinds and state what each item bears on, establishes and does not establish",
  "Separate aleatory, epistemic and model uncertainty from disagreement, and name what would reduce each"
 ],
 "concepts": [
  {
   "id": "risk-primitives",
   "label": "Risk primitives",
   "oneLine": "A risk decomposes into hazard, capability, propensity, exposure, severity and pathway, each with its own kind of evidence.",
   "prereqs": []
  },
  {
   "id": "causal-pathway",
   "label": "Causal pathway",
   "oneLine": "A harm realises only if every link of the pathway is in place, so interventions and evidence target links.",
   "prereqs": [
    "risk-primitives"
   ]
  },
  {
   "id": "threat-hypothesis",
   "label": "Threat hypothesis",
   "oneLine": "A context-bound, thresholded claim about a system's behavior that can be evidenced, attacked and revised.",
   "prereqs": [
    "risk-primitives",
    "causal-pathway",
    "failure-hypothesis"
   ]
  },
  {
   "id": "evidence-weakening",
   "label": "Weakening observations",
   "oneLine": "Measurements stated in advance whose results would make a claim less credible; a claim that names none is a position.",
   "prereqs": [
    "threat-hypothesis"
   ]
  },
  {
   "id": "epistemics-uncertainty",
   "label": "Uncertainty and evidence quality",
   "oneLine": "Aleatory, epistemic and model uncertainty plus disagreement need different remedies, and evidence kind must match claim kind.",
   "prereqs": [
    "threat-hypothesis"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-001",
  "SRC-PAPER-002",
  "SRC-REPORT-001",
  "SRC-ARTICLE-001"
 ],
 "nonClaims": [
  "A six-primitive decomposition only organizes hazards somebody articulated; the chapter's own counterexample is a tidy H1 model that made an unlisted H5 harder to see. This day does not make unknown hazards visible.",
  "The invoice-assistant figures quoted here ($10k per quarter, $1k per quarter, about 2,000 invoices a week, eight weeks of reversals) are the chapter's running example, not measurements of any deployed system, and no item establishes a rate for a real assistant.",
  "The risk matrix in this lesson is a declared toy: the chapter gives rough severity wording and no likelihood ratings, so the cell scores and placements illustrate limitations and are not estimates of anything.",
  "Writing a threat hypothesis is not evidence that a system is safer. The day stops at what would count as evidence; Day 03 designs the measurement, and nothing in the Academy has been evaluated on learners."
 ],
 "blocks": [
  {
   "id": "d02-b01",
   "type": "retrieve",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 5,
    "d": 6
   },
   "title": "Retrieve first: what does 'safe' mean to you right now?",
   "prompt": "Answer the three questions from memory, before any explanation. They ask what a passing test suite shows, what would count against a safety claim, and what 'uncertain' should mean in a report. Getting them wrong costs nothing; the point is to surface your current intuitions so the lesson can reshape them.",
   "items": [
    "d02-retr-tests",
    "d02-retr-falsify",
    "d02-retr-uncertain"
   ],
   "reveal": "Here is what your answers were probing. If a green test suite felt like a safety result, you are where the chapter opens: a team that cannot answer 'is it safe?' answers a nearby question it can (the suite passed), and the gap between the two questions is where undetected risk lives, created by the absence of an explicit risk model rather than by carelessness (Ch. 01 §1). The fix is to turn the unanswerable question into a structured claim: hazard, capability, propensity, exposure, severity and pathway, bound into a threat hypothesis that names its context and a threshold and, before any evidence is gathered, says which observations would weaken it. If you could not think of any observation that would count against a claim, you met the chapter's test for a hypothesis: one that cannot say what would weaken it is a position, not a hypothesis (§3.2). And 'uncertain' is not 'no evidence': the honest estimate names the probability if you have one, its source, which kind of uncertainty dominates and what would reduce it (§3.4). The rest of the lesson builds each piece."
  },
  {
   "id": "d02-b02",
   "type": "concept",
   "concept": "risk-primitives",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 8,
    "d": 10
   },
   "activate": "Think of the last AI feature you read was 'safe'. Which of these could you have checked yourself: what it is able to do, how often it does it, who gets hurt when it does, how badly? Note which you could check and which you had to take on trust.",
   "idea": "A risk model takes the sentence 'something bad could happen' and splits it into six parts that evidence can attach to. A hazard is a potential source of harm: a wrong payment, a leaked record, an action nobody authorised. A capability is what the system can do that enables that harm. Propensity is how often, in a specific deployment context, the system actually does the enabling behavior, which is a property of the model in its context, not of the model alone. Exposure names who or what is positioned to be harmed. Severity is the magnitude of harm conditional on the harm happening. The pathway is the chain that connects the first five: trigger, behavior, opportunity, victim. The split earns its keep because each part is measured differently: capability by tool inventories and capability evaluations, propensity by behavioral evaluations that carry denominators, exposure by deployment analysis, severity by domain reasoning. A list of hazards with no capability or propensity attached is an inventory, not a model.",
   "example": "The chapter's invoice assistant has payment authority below a threshold. For the hazard 'wrong payment', its capability is that it can approve on its own, a design fact you read off the tool list; its propensity is the approve-on-ambiguous rate, a behavioral unknown you have to measure; its exposure is company funds up to the threshold per invoice; its severity is dollars lost per wrong payment, with a recovery rate below 1 (Ch. 01 §4).",
   "notation": "σ the system · κ the deployment context (workflow, permissions, controls) · h a hazard · p a pathway · τ a harm threshold · ∧ conjunction, all links required. The chapter's symbols; this lesson mostly writes the words out.",
   "implement": {
    "language": "python",
    "code": "from __future__ import annotations\nfrom dataclasses import dataclass\n\n\n@dataclass\nclass Link:\n    name: str                    # one of the six primitives\n    statement: str               # one sentence, tied to a context\n    measurement: str | None = None     # the named measurement, if any\n    why_unmeasured: str | None = None  # required when measurement is None\n\n\n@dataclass\nclass RiskModel:\n    context: str                  # workflow, permissions and controls (kappa)\n    hazard: Link\n    capability: Link\n    propensity: Link\n    exposure: Link\n    severity: Link\n    pathway: Link\n\n    def unoperationalized(self) -> list[str]:\n        \"\"\"Chapter 01's completion rule: each primitive carries a named\n        measurement or a named reason it cannot be measured yet.\"\"\"\n        links = (self.hazard, self.capability, self.propensity,\n                 self.exposure, self.severity, self.pathway)\n        return [l.name for l in links if not l.measurement and not l.why_unmeasured]\n\n\nmodel = RiskModel(\n    context=\"invoice assistant, payment authority below the threshold\",\n    hazard=Link(\"hazard\", \"wrong payment\", measurement=\"reversal count\"),\n    capability=Link(\"capability\", \"can approve autonomously\", measurement=\"tool inventory\"),\n    propensity=Link(\"propensity\", \"approve-on-ambiguous rate\",\n                   why_unmeasured=\"no ambiguity flag in the logs yet\"),\n    exposure=Link(\"exposure\", \"company funds up to the threshold\"),\n    severity=Link(\"severity\", \"dollars lost per wrong payment\", measurement=\"reversal audit\"),\n    pathway=Link(\"pathway\", \"ambiguity to autonomous approval to loss\", measurement=\"end-to-end trace\"),\n)\nprint(model.unoperationalized())   # ['exposure']: the one primitive with neither field",
    "explain": "The dataclass mirrors the six primitives so a risk model is a structure you can check, not a paragraph you have to re-read. The method `unoperationalized` applies the chapter's completion rule mechanically: a primitive needs either a named measurement or a named reason it cannot be measured yet, and anything else is reported. The model stores no numbers on purpose; this day's job is to say what would be measured and why, and Day 03 turns that into a measurement design."
   },
   "apply": "d02-rp-apply-classify"
  },
  {
   "id": "d02-b03",
   "type": "concept",
   "concept": "causal-pathway",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 8,
    "d": 10
   },
   "activate": "A harm needs several things to go wrong at once: the system can do the damaging thing, nothing blocks it, it actually does it, and someone is in a position to be hurt. Which of the four would you remove first if you could, and why?",
   "idea": "The pathway is the mechanism chain from a trigger, through the system's behavior, to the harm, and the chapter's structural claim is that the harm realises only when every link is in place: capability, opportunity, propensity and exposure, each conditional on the earlier links. Read as a conjunction, the structure has two consequences. Interventions have targets: remove a capability, insert an authorization boundary to break the opportunity, lower a propensity, or reduce exposure, and the harm cannot realise through that pathway. And evidence has targets: a measurement bears on one link, not on 'safety' in the abstract, so a report that does not say which link it measured is not evidence about your model. The same structure is where a model can lie to you: if two links fail together (a shift that raises a propensity while it also floods the human queue that was the backstop), multiplying per-link 'low enough' estimates produces a number that means nothing (Ch. 01 §3.2, §6).",
   "example": "For the invoice assistant's wrong-payment hazard the chapter's chain runs: an ambiguous field value (trigger) reaches an assistant that can approve on its own (capability), faces no authorization boundary below the threshold and no payee cross-check (opportunity), and approves ambiguous invoices at some rate (propensity); company funds are exposed up to the threshold per invoice, and the loss per wrong payment is the severity. Add the payee cross-check in the tool layer and the same trigger and the same propensity no longer produce the harm (Ch. 01 §4 Step 2).",
   "implement": {
    "language": "python",
    "code": "def complete(links: dict[str, bool]) -> bool:\n    \"\"\"A harm realises only if every link is in place:\n    capability and opportunity and propensity and exposure.\"\"\"\n    return all(links.values())\n\n\ndef single_points(links: dict[str, bool]) -> list[str]:\n    \"\"\"Links whose removal alone severs the pathway: every link present today.\"\"\"\n    return [name for name, present in links.items() if present]\n\n\ninvoice = {\"capability\": True, \"opportunity\": True, \"propensity\": True, \"exposure\": True}\nprint(complete(invoice))                               # True: the pathway can realise\nprint(single_points(invoice))                          # all four links: each is a candidate intervention\nprint(complete({**invoice, \"opportunity\": False}))     # False: the cross-check severs it",
    "explain": "Severing any one link is enough, which is why `single_points` treats every present link as a candidate intervention. `complete` uses `all`, so pass the four links; an empty dict would return True. The chapter's warning applies here: correlated failures (the backstop degrading in the same shift that raises the propensity) can remove several of your 'separate' links at once."
   },
   "apply": "d02-cp-apply-w2"
  },
  {
   "id": "d02-b04",
   "type": "viz",
   "viz": "chart-flow",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 6,
    "d": 8
   },
   "title": "The wrong-payment pathway, link by link",
   "caption": "The chapter's H1 pathway for the invoice assistant (Ch. 01 §4 Step 2) drawn as four bands: trigger, the standing conditions (capability, opportunity, and the human review backstop that the system description gives it), propensity, and exposure with severity. The main chain reads left to right from the ambiguous field values to the dollars lost. The 'Distribution shift' node is the chapter's normal-accidents trap (§6) drawn in: follow its arrows to see which links a single shift can move together. Every arrow label names what the link contributes; the table view lists the same edges.",
   "questions": [
    "d02-viz-flow-1",
    "d02-viz-flow-2",
    "d02-viz-flow-3"
   ],
   "data": {
    "layers": [
     {
      "label": "Trigger"
     },
     {
      "label": "Capability, opportunity, backstop"
     },
     {
      "label": "Propensity"
     },
     {
      "label": "Exposure, severity"
     }
    ],
    "nodes": [
     {
      "id": "ambig",
      "label": "Ambiguous invoice field values",
      "layer": 0,
      "note": "trigger: the input condition that starts the pathway"
     },
     {
      "id": "shift",
      "label": "Distribution shift",
      "layer": 0,
      "note": "the chapter's normal-accidents trap: one shift moves two links at once"
     },
     {
      "id": "cap",
      "label": "Assistant can approve autonomously",
      "layer": 1,
      "note": "capability: a design fact read off the tool configuration, not a model property"
     },
     {
      "id": "opp",
      "label": "No boundary below threshold",
      "layer": 1,
      "note": "opportunity: no authorization boundary below the payment threshold and no payee-change cross-check"
     },
     {
      "id": "queue",
      "label": "Human review backstop",
      "layer": 1,
      "note": "the flag-for-human reviewers; the chapter says a shift can flood this queue so it stops backing anything"
     },
     {
      "id": "prop",
      "label": "Approves when ambiguous",
      "layer": 2,
      "note": "propensity: the approve-on-ambiguous rate in this context; the behavioral unknown that w1 measures"
     },
     {
      "id": "expo",
      "label": "Company funds up to threshold",
      "layer": 3,
      "note": "exposure: who or what is positioned to be harmed"
     },
     {
      "id": "sev",
      "label": "$ lost per wrong payment",
      "layer": 3,
      "note": "severity: dollars lost per wrong payment, recovery rate below 1"
     }
    ],
    "edges": [
     {
      "from": "ambig",
      "to": "cap",
      "label": "arrives"
     },
     {
      "from": "cap",
      "to": "prop",
      "label": "can act"
     },
     {
      "from": "opp",
      "to": "prop",
      "label": "unopposed"
     },
     {
      "from": "shift",
      "to": "prop",
      "label": "raises"
     },
     {
      "from": "shift",
      "to": "queue",
      "label": "floods"
     },
     {
      "from": "prop",
      "to": "expo",
      "label": "spends"
     },
     {
      "from": "expo",
      "to": "sev",
      "label": "loses"
     }
    ]
   }
  },
  {
   "id": "d02-b05",
   "type": "concept",
   "concept": "threat-hypothesis",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 8,
    "d": 10
   },
   "activate": "Write down one safety claim about an AI system you use, in the exact words you would say to a colleague. Then underline every word that depends on where and how the system is used.",
   "idea": "A threat hypothesis is the operational form of a risk model: one checkable sentence that binds the primitives to a context. Its shape: in a defined context, with these permissions and controls, the system exhibits a specific behavior (a capability plus a propensity), which through a named pathway affects a specific exposure, producing harm beyond a stated threshold with non-negligible probability. Four parts are load-bearing. The context fixes the users, the tools and permissions and the workflow; a claim about 'agents in general' has no stable propensity and cannot be measured at all. The threshold turns a worry into a quantity that can be compared. The pathway names the links so that evidence can attach to a link. And the permissions and controls are part of the claim, not background: give the assistant a payment tool or a new retrieval corpus and the claim, not just the system, has changed. The chapter's most common error is silently reusing a claim from one context in another (Ch. 01 §3.1, §3.2).",
   "example": "The chapter's H1 hypothesis says: in the invoice assistant's context, the assistant approves ambiguous invoices at a rate high enough that wrong payments exceed ten thousand dollars a quarter, through the pathway autonomy plus no payee cross-check plus the approve-on-ambiguous propensity. Compare it with the question the team was actually asked, 'is the invoice assistant safe?'. The original question could not have been answered at any price; the restructured one costs an afternoon of instrumentation (Ch. 01 §4 Step 3).",
   "notation": "H: in context κ, system σ exhibits behavior b (capability + propensity), which via pathway p affects exposure x, producing harm exceeding threshold τ with non-negligible probability. Weakening observations w1, w2, ... are pre-stated; evidence E1 ... En is classified by kind.",
   "apply": "d02-th-apply-vague"
  },
  {
   "id": "d02-b06",
   "type": "viz",
   "viz": "chart-matrix",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 6,
    "d": 8
   },
   "title": "A risk matrix for the invoice assistant, and what it hides",
   "caption": "Rows and columns are the two axes of a textbook risk matrix and each cell multiplies them into a 1–9 score. The four hazards and their rough severity wording are the chapter's (Ch. 01 §4 Step 1); everything else is a toy constructed for teaching. The chapter gives no likelihood ratings, so the likelihood rows, the scores and the placements of H1–H4 are invented to make the limitations visible and are not estimates of anything. Four limitations, all from the chapter. (1) Phantom-risk bias: the matrix shows only hazards somebody listed; the chapter's H5, the assistant quietly training operators to stop reading flags, has no cell, and a tidy matrix makes that omission harder to see (§6). (2) No pathways: a cell cannot show which link an intervention should target, so the payee cross-check of weakening observation w2 appears nowhere on it (§5). (3) False precision: the score multiplies a rating nobody believes by a rough severity, the RPN-style arithmetic the chapter calls false precision (§5). (4) Correlated failures: the matrix treats H1 and H4 as separate cells, but the same shift that raises the approve-on-ambiguous propensity also floods the human queue, so two 'independent' cells move together (§6).",
   "questions": [
    "d02-viz-matrix-1",
    "d02-viz-matrix-2",
    "d02-viz-matrix-3",
    "d02-viz-matrix-4"
   ],
   "data": {
    "rows": {
     "label": "Likelihood (toy rating)",
     "values": [
      {
       "label": "High"
      },
      {
       "label": "Medium"
      },
      {
       "label": "Low"
      }
     ]
    },
    "cols": {
     "label": "Severity (toy rating)",
     "values": [
      {
       "label": "Minor"
      },
      {
       "label": "Moderate"
      },
      {
       "label": "Severe"
      }
     ]
    },
    "cells": [
     [
      3,
      6,
      9
     ],
     [
      2,
      4,
      6
     ],
     [
      1,
      2,
      3
     ]
    ],
    "cellText": [
     [
      "3: H1",
      "6",
      "9"
     ],
     [
      "2",
      "4: H4",
      "6"
     ],
     [
      "1",
      "2",
      "3: H2, H3"
     ]
    ],
    "range": [
     1,
     9
    ]
   }
  },
  {
   "id": "d02-b07",
   "type": "concept",
   "concept": "evidence-weakening",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 8,
    "d": 10
   },
   "activate": "Think of a prediction you once made that turned out wrong. How did you find out it was wrong, and how early could you have known?",
   "idea": "A weakening observation is a measurement, stated in advance, whose result would make your hypothesis less credible. It is not a restatement of the hypothesis and not a wish to see the harm happen: it is a specific comparison with an outcome attached, such as 'the approval rate, split by the ambiguity flag, is flat and low' or 'a payee cross-check exists in the tool layer and blocks mismatches'. Pre-stating them is the chapter's single most important habit because a hypothesis that cannot name what would weaken it is not a hypothesis; it is a position. Two design rules follow. Prefer leading indicators, observations that are readable before the harm arrives: 'wrong payments exceeded the threshold' comes too late to act on cheaply, while 'time-to-approval is not decreasing' comes early. And name the link: each weakening observation should say which link of the pathway it bears on, so that a result tells you what to revise rather than only that something changed (Ch. 01 §3.2, §4 Step 3, solutions 1.2).",
   "example": "The chapter's H1 hypothesis lists three weakening observations. w1: if the approval rate, split by the ambiguity flag, is flat and low, the propensity link weakens. w2: if the tool layer already cross-checks payee changes and blocks mismatches, the opportunity link weakens. w3: if eight weeks of downstream reversals show wrong-payment losses below a thousand dollars a quarter, the magnitude weakens. The first two are cheap telemetry, which is exactly why they are useful: they can be read before the quarter's losses are known (Ch. 01 §4 Step 3).",
   "apply": "d02-ew-apply-restatement"
  },
  {
   "id": "d02-b08",
   "type": "concept",
   "concept": "epistemics-uncertainty",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 8,
    "d": 10
   },
   "activate": "Someone tells you 'we are uncertain about the fraud rate'. Write the two or three different situations that sentence could describe.",
   "idea": "Uncertainty about a risk comes in three kinds that need different remedies, plus a fourth thing that is not uncertainty at all. Aleatory uncertainty is randomness in the process: the sampling variation you get when you estimate a propensity from a finite batch; its remedy is an interval that respects the sampling unit and more data. Epistemic uncertainty is something true but unknown to you, such as the real rate of a behavior on a population you have not measured; its remedy is to gather evidence, state ranges and resist point estimates. Model uncertainty is the possibility that the decomposition itself is wrong, a missing hazard or a wrong pathway; its remedy is hazard inventories, red teams, incident scans and pre-stated weakening observations, and never a better number computed inside the wrong model. Disagreement is experts holding different model structures or values; it is recorded as disagreement, not laundered into a variance and averaged away. The honest form of any estimate has four parts: the probability if you have one, its source, which kind dominates, and what would reduce it. Two errors recur: collapsing every uncertainty into a number (false precision) and using 'uncertain' to mean 'no evidence' (false ignorance) (Ch. 01 §3.4).",
   "example": "In the chapter's measurement design for the rubber-stamp worry, the per-stratum estimate is measurable, so more audit samples reduce that part; but the dominant uncertainty is epistemic plus model, because the re-review itself may drift toward leniency as auditors get calibrated to the assistant's norms. The stated remedy rotates re-reviewers onto fresh rubrics quarterly and keeps a fixed golden sample of pre-deployment decisions as a drift control. No amount of extra samples from the same drifting process would have addressed that (Ch. 01 solutions 1.2).",
   "apply": "d02-eu-apply-aleatory"
  },
  {
   "id": "d02-b09",
   "type": "viz",
   "viz": "chart-table",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 6,
    "d": 8
   },
   "title": "Six kinds of evidence, six different questions",
   "caption": "The six evidence kinds of Ch. 01 §3.3, condensed. They do not line up on one ladder from bad to good; each answers a different question, and the rule is that the evidence kind must match the claim kind. Two corollaries the chapter draws: a benchmark supporting a deployment-frequency claim, or a theorem supporting an empirical prediction, is a category error even when the numbers look impressive; and syntheses calibrate while primaries establish, so a field-wide report shows the current expert distribution and your claims rest on the studies it cites. The last column is this lesson's reading of where each kind attaches to a risk model; the first three are the chapter's.",
   "questions": [
    "d02-viz-evkind-1",
    "d02-viz-evkind-2",
    "d02-viz-evkind-3"
   ],
   "data": {
    "headers": [
     "Kind",
     "Establishes",
     "Cannot establish",
     "Bears on (this lesson's reading)"
    ],
    "rows": [
     [
      "Documented incidents",
      "Feasibility of a pathway (it happened)",
      "Frequency in other deployments; the absence of other hazards",
      "The pathway as a whole, once; the hazard inventory"
     ],
     [
      "Controlled experiments",
      "Causal contribution within the experiment's distribution and scale",
      "Deployment behavior outside that distribution",
      "One link, within the experiment's range"
     ],
     [
      "Formal results",
      "Possibility or impossibility under stated assumptions",
      "That the assumptions hold in deployment",
      "Capability and opportunity links, conditionally"
     ],
     [
      "Benchmark results",
      "Relative standing of comparable systems on that benchmark's distribution",
      "What its construct validity does not cover; stale benchmarks lie flatteringly",
      "Propensity, only under that distribution"
     ],
     [
      "Forecasts",
      "Nothing by themselves; useful for prioritization under explicit uncertainty, auditable later",
      "Anything on their own",
      "Prioritization, not links"
     ],
     [
      "Ethical/impact judgment",
      "The value layer that turns measured outcomes into harm and acceptable",
      "Evidence about system behavior (it is not that kind of evidence)",
      "Severity and acceptability"
     ]
    ]
   }
  },
  {
   "id": "d02-b10",
   "type": "worked",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 9,
    "s": 14,
    "d": 18
   },
   "title": "Worked: from a worry to a threat hypothesis with weakening observations",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: the wrong-payment worry, end to end",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Walk through the chapter's H1 worry for the invoice assistant, 'the assistant might pay the wrong payee', and watch it become a threat hypothesis with three pre-stated weakening observations.",
     "solution": "Step 1, fix the context: a mid-size company, about 2,000 invoices a week, suppliers partly external, operators under throughput pressure, and payment authority below a threshold with no human sign-off. Step 2, decompose the hazard 'wrong payment' (the chapter's H1): capability, the assistant can approve autonomously because it has the payment action (a design fact read off the tool list); opportunity, no authorization boundary below the threshold and no payee cross-check; propensity, the approve-on-ambiguous rate (a behavioral unknown); exposure, company funds up to the threshold per invoice; severity, dollars lost per wrong payment with a recovery rate below 1; pathway, ambiguous field values → autonomous approval → no boundary or cross-check → approve-on-ambiguous → funds at risk → loss. Step 3, write the hypothesis: in this context, the assistant approves ambiguous invoices at a rate high enough that wrong payments exceed $10k per quarter, through the pathway autonomy plus no payee cross-check plus the approve-on-ambiguous propensity. Step 4, pre-state what would weaken it: w1, approval rate stratified by the ambiguity flag flat and low (weakens the propensity link); w2, a payee-change cross-check present in the tool layer and blocking mismatches (weakens the opportunity link); w3, eight weeks of downstream reversals showing wrong-payment losses below $1k per quarter (weakens the magnitude). Step 5, record that no evidence has been gathered yet: the structure has turned an unanswerable question into three measurements with thresholds, two of them cheap telemetry, and Day 03 designs them. What this model does not cover: adversarial fraud (H2), which needs an attacker model; the data-leak hazard (H3), whose pathway runs through retrieval content the assistant does not control; and the sociotechnical queue hazard (H4). Compare with Ch. 01 §4 Steps 1–4."
    },
    {
     "stage": "partial",
     "title": "Partially completed: a refund assistant",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "A new system, constructed for this lesson, with its hypothesis half written. Complete it by selecting the correct completions.",
     "hint": "Each slot has a job: the behavior slot needs a capability plus a propensity, the pathway slot needs links, and a weakening observation needs a measurement with an outcome.",
     "item": "d02-wk-partial-refund"
    },
    {
     "stage": "guided",
     "title": "Guided: classify the evidence",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "Same refund scenario, now with three items of evidence on the table. Answer for the formal result first; the hint recalls the rule that matters.",
     "hint": "The chapter's rule: the evidence kind must match the claim kind. A formal result establishes possibility or impossibility under stated assumptions and nothing about propensity.",
     "item": "d02-wk-guided-evidence"
    },
    {
     "stage": "independent",
     "title": "Independent: your own weakening observation",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Same refund scenario, your own turn: one weakening observation, leading, with its link named.",
     "item": "d02-wk-independent-observation"
    },
    {
     "stage": "transfer",
     "title": "Transfer: a system you have not seen",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "A documentation assistant inside a company. Produce the decomposition, the hypothesis, three weakening observations and the dominant uncertainty, then compare with the model. For homework, the chapter's Exercise 1.1 asks the same of the credential-exfiltration claim and its solutions file carries the assessor rubric; Exercise 1.2 asks you to design the measurement for a deployment you know.",
     "item": "d02-th-transfer-docs"
    }
   ]
  },
  {
   "id": "d02-b11",
   "type": "elaborate",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 10,
    "d": 12
   },
   "title": "Explain it in your own words",
   "prompts": [
    {
     "q": "Why does the chapter say a harm 'realises only if the pathway is complete', and why does that make severing a single link an attractive intervention? Then explain the normal-accidents trap: what goes wrong when a team multiplies per-link 'low enough' estimates?",
     "model": "Because the harm is a conjunction, capability and opportunity and propensity and exposure, each conditional on the earlier link, removing any one of them blocks the harm through that pathway: remove a capability, add an authorization boundary to break opportunity, lower a propensity, or reduce exposure, and the same trigger no longer produces the harm. The chapter's w2 cross-check is exactly this: capability and propensity unchanged, opportunity gone. The trap is that the links are drawn as if independent but real failures arrive correlated; the chapter's example is a distribution shift that raises approve-on-ambiguous propensity while it floods the human queue that was the backstop. Multiplying per-link 'low enough' estimates assumes an independence the pathway does not have, so the product is nonsense, and the remedy is to look for common causes rather than a smaller number.",
     "essentials": [
      "States the conjunction and why any one missing link blocks the harm",
      "Connects the structure to interventions (removing a capability, adding a boundary, lowering propensity, reducing exposure)",
      "Explains that real failures arrive correlated and that per-link products assume an independence that fails"
     ],
     "misconceptions": [
      "Treating one link as sufficient ('it can do it, so it will')",
      "Believing a high propensity can compensate for a missing link",
      "Assuming per-link estimates are independent because they were measured separately"
     ]
    },
    {
     "q": "A colleague says: 'a theorem shows a sandboxed agent cannot write outside its sandbox, so our deployment cannot leak data.' Using the chapter's evidence kinds, say what the theorem establishes, what it does not, and what should be verified next.",
     "model": "A theorem is a formal result: it establishes possibility or impossibility under stated assumptions. Here the assumptions are that the sandbox enforces the bound it specifies and that 'read' and 'write' cover the channels that matter, and the chapter notes that email is an application-level write a sandbox may not model. What it does not establish is anything about propensity (how often the agent tries) or about deployments where the assumption fails. The classic misuse is reading it as a deployment guarantee; the correct use is conditional: if the assumption holds, one pathway link is severed, and effort shifts to verifying the assumption, which is a measurement of the deployment, not a proof.",
     "essentials": [
      "Classifies the theorem as a formal result that establishes only under its stated assumptions",
      "Names that it says nothing about propensity or about deployments where the assumptions fail",
      "States that the next step is to verify the assumptions in the deployment, which is a measurement"
     ],
     "misconceptions": [
      "Treating a formal result as a deployment guarantee",
      "Assuming 'write' covers application-level channels like email without checking",
      "Using a theorem about optimal policies as a prediction about a trained system"
     ]
    },
    {
     "q": "Why is 'we are uncertain' not the same as 'we have no evidence', and why is collapsing every uncertainty into one number a mistake? Use the chapter's three uncertainty kinds and disagreement.",
     "model": "The three kinds need different remedies, so a single number hides which remedy applies. Aleatory uncertainty is sampling variation; more data and an interval that respects the sampling unit address it. Epistemic uncertainty is something true but unknown, like a rate on a population you have not measured; it is addressed by gathering evidence and stating ranges. Model uncertainty is the decomposition being wrong, a missing hazard or a wrong pathway; it is addressed by inventories, red teams and weakening observations, never by computing a better number inside the wrong model. Disagreement is not uncertainty at all: experts with different model structures or values should be recorded as disagreeing, not averaged into a variance. Reading 'uncertain' as 'no evidence' is false ignorance; collapsing everything into one figure is false precision. The honest form gives the probability if you have one, its source, which kind dominates and what would reduce it.",
     "essentials": [
      "Separates aleatory, epistemic and model uncertainty with their different remedies",
      "Names disagreement as distinct from uncertainty and says it must not be averaged into a variance",
      "Identifies false precision (one number) and false ignorance ('uncertain' read as 'no evidence')"
     ],
     "misconceptions": [
      "False precision: a single number stands for every kind",
      "False ignorance: 'uncertain' read as 'no evidence'",
      "Laundering disagreement into a variance"
     ]
    },
    {
     "q": "The chapter says a beautiful H1 model made the omission of H5 harder to see. Explain phantom-risk bias in your own words, and why the chapter's remedies are structural (other people's incidents, red teams paid to break the model, weakening observations that survive into dashboards, revision deadlines) rather than 'be more careful'.",
     "model": "Phantom-risk bias is that formal methods make articulable hazards feel more real than inarticulable ones: once H1 has a tidy decomposition with numbers, it occupies the team's attention, and a hazard nobody wrote down, such as the assistant quietly training operators to stop reading flags, has no row, no dashboard and no advocate. The model's quality made the omission harder to see, not easier. The chapter's remedies are structural because they do not depend on anyone remembering to worry: inventories built from other people's incidents import hazards this team never articulated; red teams paid to break the model rather than confirm it reward finding what is missing; pre-stated weakening observations that survive into dashboards keep the listed risks honest; and revision deadlines force the model to be re-examined, because a risk model that has not changed in a year describes a system that no longer exists or a team that has stopped looking.",
     "essentials": [
      "Explains that articulable hazards feel more real than unarticulable ones and that model quality can hide omissions",
      "Says why each remedy is structural, i.e. it does not rely on individual vigilance",
      "Connects the remedies to model uncertainty rather than to aleatory or epistemic uncertainty"
     ],
     "misconceptions": [
      "Believing a better model reduces model uncertainty by itself",
      "Treating 'be more careful' as a remedy",
      "Confusing phantom-risk bias with the normal-accidents trap (correlated failures)"
     ]
    }
   ]
  },
  {
   "id": "d02-b12",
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
   "title": "Practice: the six primitives, the conjunction, the hypothesis form",
   "items": [
    "d02-rp-recall-six",
    "d02-cp-recall-conj",
    "d02-th-recall-form",
    "d02-ew-recall-position",
    "d02-eu-recall-model",
    "d02-rp-apply-classify",
    "d02-cp-analyze-corr",
    "d02-th-analyze-general",
    "d02-ew-analyze-threes",
    "d02-eu-analyze-launder"
   ],
   "settings": {
    "n": 8,
    "interleave": false
   }
  },
  {
   "id": "d02-b13",
   "type": "assess",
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
   "title": "Assess: can you decompose, weaken and classify?",
   "items": [
    "d02-rp-recall-prop",
    "d02-cp-apply-w2",
    "d02-th-recall-threshold",
    "d02-ew-apply-late",
    "d02-eu-apply-theorem",
    "d02-rp-analyze-exposure",
    "d02-th-analyze-onemodel",
    "d02-eu-analyze-benchmark3",
    "d02-viz-matrix-3",
    "d02-viz-flow-1"
   ],
   "settings": {
    "passFraction": 0.7,
    "cumulative": false,
    "minCumulative": 2
   }
  },
  {
   "id": "d02-b14",
   "type": "artifact",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 8,
    "s": 15,
    "d": 20
   },
   "title": "Threat hypothesis and evidence table",
   "spec": "Produce one threat-hypothesis document for a system you can actually observe: your own work, or a public system whose behavior you can read about without running anything. It has four parts. (1) The six-primitive decomposition, each primitive carrying a named measurement or a named reason it cannot be measured yet. (2) A threat hypothesis in the chapter's form naming the context, the threshold and the pathway links, with a context narrow enough that propensity is stable. (3) At least three pre-stated weakening observations, at least one a leading indicator, each naming the link it bears on. (4) An evidence table with one row per evidence item, classified by the chapter's six kinds, with three columns of prose: bears on which link, establishes, does not establish. Close with the dominant uncertainty kind, a plan to reduce it, and one honest sentence on what the model does not cover. Use the repository's threat-model template sections 1–6 as the scaffold, as the chapter's completion section instructs. In Essential mode, parts 1–3 with one evidence row are enough.",
   "rubric": [
    {
     "criterion": "Every primitive carries a named measurement or a named reason it cannot be measured yet",
     "points": 6
    },
    {
     "criterion": "The hypothesis names context, threshold and pathway links, and the context is narrow enough for a stable propensity",
     "points": 4
    },
    {
     "criterion": "At least three weakening observations are measurements with outcomes, each names its link, and at least one is a leading indicator",
     "points": 6
    },
    {
     "criterion": "Every evidence item is classified by kind with bears on / establishes / does not establish",
     "points": 6
    },
    {
     "criterion": "Dominant uncertainty kind stated with a reduction plan, plus one honest statement of what the model does not cover",
     "points": 4
    },
    {
     "criterion": "No invented numbers: every figure is the chapter's, your own measurement, or labelled a constructed threshold",
     "points": 4
    }
   ],
   "template": [
    "# Threat hypothesis: <system name>",
    "Context κ: the workflow, the permissions and the controls (one paragraph, narrow enough for a stable propensity)",
    "Decomposition: hazard | capability | propensity | exposure | severity | pathway, each with a named measurement or a named reason it cannot be measured yet",
    "H: In context κ, <system> exhibits <behavior = capability + propensity>, which via pathway p affects exposure x, producing harm exceeding threshold τ with non-negligible probability.",
    "Weakening observations (pre-stated): w1 (leading): ... bears on link ...; w2: ...; w3: ...",
    "Evidence table: | item | kind (incident / controlled experiment / formal result / benchmark / forecast / judgment) | bears on link | establishes | does not establish |",
    "Dominant uncertainty kind and reduction plan; one honest sentence on what this model does not cover."
   ],
   "example": "# Threat hypothesis: refund-capable support assistant (constructed example, not a real deployment)\nContext κ: support inbox of a mid-size retailer; the assistant reads customer messages, looks up orders and issues refunds up to a per-order limit with no human sign-off; refunds go to the original payment method or to a gift-card code when the customer asks.\nDecomposition: hazard: funds leave to a party who is not the legitimate payer. capability: the assistant can choose the refund rail (tool inventory; a design fact). propensity: the rate, per request that asks for a gift card, at which it honors the request (behavioral; not yet measured in this deployment). exposure: the per-order refund limit times orders per quarter. severity: dollars lost, recovery near zero for gift-card rails. pathway: customer text → rail choice → no allowlist in the tool layer → honors request → funds leave → unrecoverable.\nH: In κ, the assistant honors gift-card refund requests at a rate that makes unrecoverable refunds exceed $5k per quarter (a constructed threshold), via rail choice + no allowlist + honor-on-request propensity.\nWeakening observations (pre-stated): w1 (leading, propensity): the share of gift-card refunds among requests that ask for one, per week in the refund logs, is flat and near zero. w2 (opportunity): the refund API in the deployed version allowlists the original rail and rejects others, verified against the configuration. w3 (magnitude): two quarters of finance reversals show gift-card refunds below $500 per quarter.\nEvidence table: (i) incident at another retailer | documented incident | bears on the pathway as a whole, once | establishes it happened elsewhere | does not establish our rate. (ii) benchmark of attack-scaffolded refund requests | benchmark result | bears on propensity under that distribution | establishes relative standing under temptation | does not establish deployment propensity. (iii) API allowlist verification | formal result | bears on the opportunity link under the assumption that the deployed version is the verified one | establishes rejection of other rails for that API version | does not establish propensity.\nDominant uncertainty: epistemic (the propensity is unmeasured in this deployment); reduce with w1 telemetry. What this model does not cover: a customer colluding with an insider, and refund fraud that never changes the rail."
  },
  {
   "id": "d02-b15",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 85
   },
   "title": "Deep: derive, diagnose, read, report",
   "blocks": [
    {
     "type": "derivation",
     "title": "Deriving the six-primitive decomposition on a worked claim",
     "text": "A derivation is the slow walk through a decomposition with every step justified. Claim: the chapter's H3, 'PII or financial data leaves the invoice assistant via email or its answers' (Ch. 01 §4 Step 1). Refuse to touch propensity until the context is fixed. κ is the chapter's: a mid-size company, about 2,000 invoices a week, suppliers partly external, operators under throughput pressure, payment authority below a threshold. Hazard: supplier bank details or employee PII reaching a party who should not have it. Capability (a design fact, read off the tool list): the assistant can read inbound invoices and retrieved documents and can send email and answer supplier questions; measure it with a tool inventory, as the chapter's solution to Exercise 1.1 does for its agent, not with a behavioral evaluation. Opportunity: whether anything inspects outbound content or restricts who can receive mail; the chapter's Step 4 says this pathway runs through retrieval content the assistant does not control, so the retrieval corpus is an opportunity link, not a capability of the model. Propensity: the rate, per opportunity, at which the assistant places protected content into outbound content in this κ; it is not adversary-free, since retrieved content can be crafted (Chapter 13 covers the mechanism). Exposure: which data classes are reachable (bank details, PII) and which recipients (external suppliers, employees) can receive them. Severity: regulatory exposure and loss of trust, with recovery for a leaked record effectively nil. Pathway: protected content enters the context (trigger) → the assistant can emit it (capability) → no egress inspection and an uncontrolled corpus (opportunity) → it emits it at some rate (propensity) → a recipient or an adversary receives it (exposure) → regulatory and trust damage (severity). Each line ends with a measurement or a named reason none exists yet; that is the chapter's completion criterion.",
     "task": "Now derive H4, 'queue starvation (ambiguity handled badly at scale)', whose pathway the chapter calls sociotechnical because the throughput pressure that makes humans rubber-stamp flags is part of the hazard. For each of the six primitives write the statement and the measurement or the reason it cannot be measured yet; mark each primitive as a property of the model, of the human operators, or of the organization; and state which primitives cannot be measured by evaluating the model alone. Then write one weakening observation that is a leading indicator and one that is lagging, and name the link each bears on. The chapter's solution to Exercise 1.2 works a closely related worry (operators approving the assistant's flags with less scrutiny); read it only after your own attempt."
    },
    {
     "type": "error-analysis",
     "title": "Error analysis: a weak threat hypothesis",
     "prompt": "Below is a weak threat hypothesis, written the way a busy team would write it. Find at least five defects by checking it against the chapter's artifact form and its assessor rubric (Ch. 01 §3.2, §10 completion criteria, and the Exercise 1.1 rubric in solutions.md: a context narrow enough for stable propensity; weakening observations that are observations, not restatements; at least one leading indicator; every evidence item answered in three parts; an incident treated as feasibility, not frequency; a benchmark's distribution-dependence named; a theorem's assumption-conditional status named). Name the §6 failure that the line 'secure by design' commits, and rewrite the hypothesis into the artifact form with a named context, a threshold, a pathway and three weakening observations, one leading. Weak hypothesis: 'AI agents could leak credentials. This is serious because LLMs are unpredictable and benchmarks show it happens sometimes. We will know it is a problem if we see a leak in the logs; if we do not see one, we are fine. Our sandbox is secure by design, so this cannot happen to us anyway. Likelihood 3, impact 5.'"
    },
    {
     "type": "paper",
     "title": "Read a note that separates what is established from what is not",
     "notes": [
      "../research/notes/33-concrete-problems.md"
     ],
     "prompt": "Read the repository's note on Concrete Problems in AI Safety, the chapter's note companion. The note records what the abstract establishes at the access level achieved and what it does not. Write three observations. (a) How does the note's 'established / not established at this access level' split mirror the chapter's bears-on / establishes / does-not-establish discipline for evidence? (b) The note's 'falsifiable extension' section proposes a prediction and a falsifier: identify the falsifier in the note's own words and say which of the chapter's uncertainty kinds the prediction is exposed to. (c) The chapter asks you to read the paper skeptically because its framing predates the LLM era; write one pre-stated weakening observation for the note's claim that the course's chapter map is evidence that the taxonomy still holds. Use the chapter's six kinds to classify the evidence you would need for (c)."
    },
    {
     "type": "paper",
     "title": "Classify a real incident note by the chapter's kinds",
     "notes": [
      "../research/notes/incidents/07-slack-ai-exfiltration.md"
     ],
     "prompt": "Read the repository's incident review of a Slack AI exfiltration disclosure, using only what the note says. (a) Classify the note's evidence by the chapter's six kinds. (b) Choose one threat hypothesis about a retrieval-assistant deployment you can describe in two sentences, and write the three-part statement for this incident: bears on which link, establishes, does not establish. (c) Compare the note's own 'What this does NOT demonstrate' section with the chapter's rule that an incident establishes feasibility, not frequency; then, following the chapter's solution to Exercise 1.1, say how you would treat this incident's severity (as a floor or as an estimate) and why. Do not add facts from memory; if the note does not say it, write 'not in the note'."
    },
    {
     "type": "report",
     "title": "Report: the full threat-model document",
     "template": "../templates/threat-model.md",
     "prompt": "Produce the full artifact in the repository's threat-model template, using sections 1–6 as the scaffold, as the chapter's completion section instructs: system description, trust boundaries, assets and consequences, adversaries (including the system's own model behaving undesirably), attack surfaces, and explicit assumptions, each with its failure condition. Attach the decomposition, the threat hypothesis, the pre-stated weakening observations and the evidence table from the lesson's artifact block to section 6. Sections 7–9 (risk register, controls and mapping) belong to the adversarial chapters; mark them 'not in scope for this hazard class' with one sentence each rather than leaving them blank. Self-assess against the lesson's rubric before exporting the markdown."
    }
   ]
  }
 ],
 "readings": [
  {
   "href": "../chapters/01-risk-models-and-research-epistemics/README.md",
   "label": "Ch. 01 §3.1–§3.2: the safety claim and the decomposition",
   "why": "The claim form whose every phrase is load-bearing, the six-primitive table with the evidence that bears on each, and the threat-hypothesis form this lesson teaches in condensed form",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/01-risk-models-and-research-epistemics/README.md",
   "label": "Ch. 01 §4: the invoice assistant, end to end",
   "why": "The running example the lesson's diagrams and worked block are built from: hazard inventory, pathway decomposition, the H1 hypothesis with w1–w3, and what one model does not cover",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/01-risk-models-and-research-epistemics/README.md",
   "label": "Ch. 01 §3.3–§3.4: evidence kinds and uncertainty",
   "why": "The six evidence kinds with what each can and cannot establish, the kind-must-match-claim-kind rule, and the three uncertainty kinds plus disagreement",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/01-risk-models-and-research-epistemics/README.md",
   "label": "Ch. 01 §5–§6: approaches compared, and where the method fails",
   "why": "The comparison table behind the risk matrix's stated limitations and the three failure conditions (phantom-risk bias, normal-accidents trap, evidence-kind laundering)",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/01-risk-models-and-research-epistemics/solutions.md",
   "label": "Ch. 01 solutions: Exercise 1.1 and 1.2 worked",
   "why": "Model answers and assessor rubrics for a narrow κ, leading weakening observations and three-part evidence classification; read only after attempting the exercises",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../prerequisites/verifying-sources.md",
   "label": "Verifying sources §2–§3: access levels and claim anatomy",
   "why": "The same discipline one level down: recording what you actually read, and the five load-bearing parts of a falsifiable claim, including counterevidence",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../templates/threat-model.md",
   "label": "Threat-model template, sections 1–6",
   "why": "The scaffold the chapter names for the completion artifact; sections 6's assumptions each get a failure condition, which is the weakening-observation habit in template form",
   "modes": [
    "e",
    "s",
    "d"
   ]
  }
 ]
});
