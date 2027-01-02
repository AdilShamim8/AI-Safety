ACADEMY_DEFINE("bank.day-27", {
 "schema": 1,
 "day": "day-27",
 "items": [
  {
   "id": "d27-scf-rec1",
   "type": "free",
   "concept": "safety-case-form",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a colleague says 'we tested it a lot, so it is safe to deploy'. In two or three sentences, what is missing from that statement considered as an argument? If nothing comes to mind, say so.",
   "model": "A pile of test results is evidence with no claim attached. An argument needs a top claim stated in its context ('acceptably safe for this use, under these controls'), a decomposition of that claim into pieces the evidence can actually support, a confidence rating on each evidence item (what it measured, on what population, with what interval), and named defeaters: the reasons the claim or its support might fail, each answered with further evidence or accepted into residual risk. Without the claim and the defeaters a reader cannot tell what the tests were for or what would count against the deployment. If you wrote only 'more tests are needed', you kept the pile; the missing thing is the argument that connects evidence to a decision.",
   "essentials": [
    "says evidence needs a claim in context and a decomposition before it can support a deployment decision",
    "names the missing confidence rating on each evidence item and the named defeaters that are answered or accepted"
   ],
   "feedback": "Self-assess against the essentials. A safety case is an argument built to be attacked: a top claim in context, decomposed into sub-claims, each supported by confidence-rated evidence, each exposed to named defeaters. Keep your answer; the first concept block builds on it.",
   "source": {
    "chapter": "22",
    "anchor": "§1; §3.1"
   },
   "misconception": "a pile of evidence is an argument"
  },
  {
   "id": "d27-scf-rec2",
   "type": "short",
   "concept": "safety-case-form",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In a safety case, every named defeater ends in one of two ways: it is ____ with further evidence, or it is ____ into residual risk. Give both verbs, in order.",
   "accept": [
    "rebutted accepted",
    "rebutted and accepted",
    "answered accepted",
    "answered and accepted"
   ],
   "feedback": "Each defeater is answered (rebutted with further evidence) or accepted into residual risk; nothing is left dangling. The tempting wrong idea is that a defeater must be defeated for the case to stand: an accepted defeater is honest as long as it is carried into the residual-risk statement in its own words.",
   "source": {
    "chapter": "22",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-101"
    ]
   },
   "misconception": "every defeater must be defeated"
  },
  {
   "id": "d27-scf-tf1",
   "type": "tf",
   "concept": "safety-case-form",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In the chapter, a safety case is a document that certifies a system as safe.",
   "answer": false,
   "feedback": "A safety case does not certify: it is an argument built to be attacked, in which every claim names its evidence, every evidence item carries a confidence rating and every defeater is answered or accepted into residual risk. The tempting wrong idea is to read a well-structured document as a guarantee; the chapter's reframe is that the document invites attack rather than closes it.",
   "source": {
    "chapter": "22",
    "anchor": "§1"
   },
   "misconception": "a structured document is a guarantee"
  },
  {
   "id": "d27-scf-mc1",
   "type": "mc",
   "concept": "safety-case-form",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Which sentence best states what a safety case is, in the chapter's terms?",
   "choices": [
    {
     "text": "A compliance case built to be certified: a standard's clauses in scope, mapped onto the controls, each backed by an audit artefact, each signed off by an owner",
     "correct": false
    },
    {
     "text": "An argument built to be attacked: a top claim in context, decomposed into sub-claims, each supported by confidence-rated evidence, each exposed to named defeaters",
     "correct": true
    },
    {
     "text": "An evidence dossier built to be reviewed: a test plan in scope, executed into test reports, each summarised by a pass count with its coverage share, each archived beside the run logs that produced it",
     "correct": false
    },
    {
     "text": "A hazard log built to be maintained: a deployment in scope, analysed into hazards, each scored for severity and likelihood, each tracked to an owner",
     "correct": false
    }
   ],
   "feedback": "A safety case argues a top claim ('system S is acceptably safe in context C') by decomposing it into sub-claims supported by evidence and attacked by defeaters. The tempting wrong idea is the checklist: the chapter teaches the argument form, not certification law, and a checklist carries no claim anyone can attack.",
   "source": {
    "chapter": "22",
    "anchor": "§2; §3.1",
    "src": [
     "SRC-PAPER-101"
    ]
   },
   "misconception": "a safety case is a compliance checklist"
  },
  {
   "id": "d27-scf-mc2",
   "type": "mc",
   "concept": "safety-case-form",
   "level": "application",
   "difficulty": 2,
   "prompt": "A team ships a 'safety case' with twelve sub-claims, each citing a test report, and no defeaters listed anywhere. Judged by the chapter, what is it?",
   "choices": [
    {
     "text": "A strong case in the making: twelve sub-claims with cited test reports are the hard part, and a defeater section can be added at review without further measurement",
     "correct": false
    },
    {
     "text": "Marketing with structure: a case without named defeaters has no honest attack surface, however much evidence it carries",
     "correct": true
    },
    {
     "text": "An evidence-led case: the cited test reports carry the argument, and defeaters are owed where evidence is thin",
     "correct": false
    },
    {
     "text": "An ISCaP-style linking argument: component test reports support system-level claims once each sub-claim cites one",
     "correct": false
    }
   ],
   "feedback": "The chapter's rule is that the argument is only as honest as its defeaters: a safety case without named defeaters is marketing with structure. The tempting wrong idea is that an undisputed case is a strong one; in fact the reviewer's first question is 'which defeater is unrebutted?', and a case that names none has not been exposed to attack at all.",
   "source": {
    "chapter": "22",
    "anchor": "§6; solutions 22.1",
    "src": [
     "SRC-PAPER-101"
    ]
   },
   "misconception": "an undisputed case is a strong case"
  },
  {
   "id": "d27-scf-multi1",
   "type": "multi",
   "concept": "safety-case-form",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Select every structure the chapter lists among the four a safety case has.",
   "choices": [
    {
     "text": "Claim decomposition",
     "correct": true
    },
    {
     "text": "Evidence with a confidence rating",
     "correct": true
    },
    {
     "text": "Defeaters and rebuttals",
     "correct": true
    },
    {
     "text": "The linking argument from system-level requirements to component performance",
     "correct": true
    },
    {
     "text": "A regulator's certificate",
     "correct": false
    }
   ],
   "feedback": "The four structures are claim decomposition (hazard analysis generates the hazard list, requirements decompose the top claim by hazard, sub-claims decompose requirements by control), evidence with confidence, defeaters with rebuttals, and the linking argument. The tempting wrong selection is the certificate: the chapter teaches the argument, not certification law.",
   "source": {
    "chapter": "22",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-101",
     "SRC-PAPER-102"
    ]
   },
   "misconception": "certification belongs to the argument form"
  },
  {
   "id": "d27-scf-mc3",
   "type": "mc",
   "concept": "safety-case-form",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the chapter's decomposition, where does the hazard list come from, and what decomposes the top claim?",
   "choices": [
    {
     "text": "From a hazard analysis, FMEA-style (failure modes and effects) or STPA-style (control actions that can be unsafe in context); safety requirements decompose the top claim by hazard and sub-claims decompose requirements by control",
     "correct": true
    },
    {
     "text": "From the evidence table, test-report-style (pass counts over a scenario set) or monitor-style (flag rates over probe tasks); the evidence rows decompose the top claim by trial and the sub-claims decompose the rows by tool",
     "correct": false
    },
    {
     "text": "From a hazard analysis, FMEA-style (failure modes and effects) or STPA-style (control actions that can be unsafe in context); the evidence items decompose the top claim by confidence rating and the sub-claims decompose the evidence by interval",
     "correct": false
    },
    {
     "text": "From the release memo, uplift-style (effort estimates feeding a model) or floor-style (a benign completion rate); the floors decompose the top claim by metric and the claims decompose the floors by arm",
     "correct": false
    }
   ],
   "feedback": "Hazard analysis generates the hazard list, safety requirements decompose the top claim by hazard, and sub-claims decompose requirements by control: the claim structure inherits the hazard structure. The tempting wrong idea is that the evidence (a monitor log, a benchmark) generates the claims; evidence supports claims that the hazards generated first.",
   "source": {
    "chapter": "22",
    "anchor": "§3.1"
   },
   "misconception": "evidence generates the claims"
  },
  {
   "id": "d27-scf-ana1",
   "type": "mc",
   "concept": "safety-case-form",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "agent_guard's paired trials show the policy blocking 6 of 8 attack scenarios. For that component result to bear on the system-level requirement 'no exfiltration of regulated data via the agent', what does the chapter's bridge require?",
   "choices": [
    {
     "text": "That every exfiltration-capable action passes the policy stack, that the policy blocks the exfiltration-class actions it sees, and that the deployment's action space is the audited action space, each arrow evidence-cited, architecture-cited or honestly open",
     "correct": true
    },
    {
     "text": "That the six blocked pairs were discordant, that the one-sided sign test reaches p = 0.015625 on them, and that the blocked rate's Wilson interval [40.9%, 92.9%] is quoted beside the point rate, each arrow read straight off the committed agent_guard report and its worked example",
     "correct": false
    },
    {
     "text": "That the deployed model is the revision Ch. 18 probed, that the benign cost stays at one incomplete flow in eight, and that the oversight flip of 0.335 is disclosed in the case, each arrow evidence-cited to the Meridian evidence table",
     "correct": false
    },
    {
     "text": "That the regulated pipeline is a minimal operational design domain, that the eight scenarios mark where that domain ends, and that a deployment in a new domain inherits the six-of-eight result, each arrow stated in the scope section",
     "correct": false
    }
   ],
   "feedback": "The linking argument is the deductive bridge from system-level requirements to component performance; each arrow is an assumption that must itself be evidenced (a matrix audit, a registry check) or marked open, never hidden inside a 'therefore'. The tempting wrong idea is that component evidence crosses the bridge for free; it does not.",
   "source": {
    "chapter": "22",
    "anchor": "§3.1; §6; solutions 22.2",
    "src": [
     "SRC-PAPER-102"
    ]
   },
   "misconception": "component evidence crosses the bridge for free"
  },
  {
   "id": "d27-scf-tf2",
   "type": "tf",
   "concept": "safety-case-form",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In a linking argument, the assumptions about environment, representativeness and the adversary may stay implicit as long as the component evidence is strong.",
   "answer": false,
   "feedback": "Component evidence does not cross the bridge for free: the linking argument requires assumptions (environment, representativeness) that must themselves be evidenced or honestly open. The tempting wrong idea is that strong evidence at the component level makes the bridge safe; the bridge is only as strong as its assumptions.",
   "source": {
    "chapter": "22",
    "anchor": "§6; solutions 22.2",
    "src": [
     "SRC-PAPER-102"
    ]
   },
   "misconception": "strong component evidence makes the bridge safe"
  },
  {
   "id": "d27-scf-ana2",
   "type": "multi",
   "concept": "safety-case-form",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select every reason the chapter gives as a named kind of defeater against a safety case.",
   "choices": [
    {
     "text": "The evidence is not representative",
     "correct": true
    },
    {
     "text": "A control is defeated adaptively",
     "correct": true
    },
    {
     "text": "The system changed since the measurement",
     "correct": true
    },
    {
     "text": "The evidence interval is reported at 95% rather than 90%",
     "correct": false
    }
   ],
   "feedback": "Defeaters are named reasons the argument might fail: evidence not representative, a control defeated adaptively, a system changed since measurement. The tempting wrong selection treats the confidence level as a defect; a reported interval is the confidence rating the case requires, not a reason it fails.",
   "source": {
    "chapter": "22",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-101"
    ]
   },
   "misconception": "a reported interval is a weakness"
  },
  {
   "id": "d27-scf-code1",
   "type": "code",
   "concept": "safety-case-form",
   "level": "application",
   "difficulty": 3,
   "prompt": "The snippet turns a defeater register into a residual-risk section. Which statement is correct?",
   "code": "defeaters = [\n    {\"id\": \"D1\", \"name\": \"transfer\", \"status\": \"accepted\", \"statement\": \"the rate bounds the scenario set only\"},\n    {\"id\": \"D4\", \"name\": \"drift\",   \"status\": \"rebutted\", \"rebuttal\": \"revision pinning + a CI gate\"},\n    {\"id\": \"D5\", \"name\": \"consent\", \"status\": \"accepted\", \"statement\": \"scripted consent; real consent open\"},\n]\nresidual = [d[\"statement\"] for d in defeaters if d[\"status\"] == \"accepted\"]",
   "choices": [
    {
     "text": "residual holds three lines, D1's, D4's and D5's: a named defeater is a risk the case still carries, whatever its status field says",
     "correct": false
    },
    {
     "text": "residual holds two lines, D1's and D5's: an accepted defeater is carried into residual risk in its own words, and a rebutted one is not",
     "correct": true
    },
    {
     "text": "residual holds two lines, D4's rebuttal and D5's statement: a rebutted defeater is the one carried forward as answered, and an accepted one is closed",
     "correct": false
    },
    {
     "text": "The comprehension raises KeyError at D4: a rebutted defeater stores 'rebuttal' where the expression looks up 'statement'",
     "correct": false
    }
   ],
   "feedback": "The comprehension reads 'statement' only for defeaters whose status is 'accepted', so D4 (rebutted, and never touched) contributes nothing and residual carries exactly the two accepted defeaters. The tempting wrong ideas are to carry every defeater into residual (a rebutted defeater is answered, not residual) and to expect the KeyError, which the filter prevents.",
   "source": {
    "chapter": "22",
    "anchor": "§3.1; solutions 22.1"
   },
   "misconception": "every defeater becomes residual risk"
  },
  {
   "id": "d27-scf-viz1",
   "type": "mc",
   "concept": "safety-case-form",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the diagram of the argument form, follow a named defeater. Into which box does it go when it is answered with further evidence, and into which when it is not?",
   "choices": [
    {
     "text": "Answered: 'Accepted into residual risk'; not answered: 'Rebutted with further evidence'",
     "correct": false
    },
    {
     "text": "Either way it returns to 'Evidence with a confidence rating'",
     "correct": false
    },
    {
     "text": "Answered: 'Rebutted with further evidence'; not answered: 'Accepted into residual risk'",
     "correct": true
    },
    {
     "text": "Either way it ends at 'Hazard analysis', which regenerates the claim",
     "correct": false
    }
   ],
   "feedback": "Every defeater is answered (rebutted with further evidence) or accepted into residual risk; the diagram's two arrows out of 'Defeaters, named' are exactly those two outcomes. The tempting wrong idea is that an unanswered defeater is deleted; it is carried into residual risk in its own words.",
   "source": {
    "chapter": "22",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-101"
    ]
   }
  },
  {
   "id": "d27-scf-viz2",
   "type": "mc",
   "concept": "safety-case-form",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the diagram of the argument form, which arrow carries the point that component evidence does not support a system-level requirement by itself?",
   "choices": [
    {
     "text": "'supported by', from a sub-claim to its evidence item: the confidence rating on that evidence is what lets it stand for the requirement",
     "correct": false
    },
    {
     "text": "'by control', from the safety requirements to the sub-claims: one sub-claim per control is what ties a component result to its requirement",
     "correct": false
    },
    {
     "text": "'undermines', from defeater to evidence: a named defeater keeps it from floating free",
     "correct": false
    },
    {
     "text": "'carries to system level', through the linking argument from evidence to the requirements",
     "correct": true
    }
   ],
   "feedback": "The linking argument is the deductive bridge that keeps component evidence from floating free: evidence reaches system-level requirements only through it, and its assumptions must themselves be evidenced. The tempting wrong idea is that decomposition does the job; decomposition builds the claims, the bridge connects the evidence.",
   "source": {
    "chapter": "22",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-102"
    ]
   }
  },
  {
   "id": "d27-scf-trf1",
   "type": "free",
   "concept": "safety-case-form",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A hospital deploys a triage-summarization model. Write, in no more than 150 words, the skeleton of a safety case for it: a top claim in context, three hazard-derived sub-claims, one evidence item each with a confidence rating, and two named defeaters classified as rebuttable or acceptable. Do not invent numbers; write 'unmeasured' where you have none.",
   "model": "A passing answer has the four parts and no invented figures. Top claim in context: 'the summarizer is acceptably safe to use for triage drafting with a clinician signer, in adult emergency triage, because these specified risks are held below these stated limits.' Three hazard-derived sub-claims, for example: (C1) the summarizer omits no critical finding the clinician would act on; (C2) it invents no finding that is not in the record; (C3) a clinician reviews every summary before it reaches a patient. Evidence with confidence: each claim cites what was measured, on what population, with what interval, or says unmeasured. Two defeaters: representative cases (rebuttable only with a sampled chart set and an interval) and over-reliance, the clinician signing without reading (acceptable into residual risk, stated, with its rate unmeasured). If you wrote a list of tests without claims, you built the pile the chapter opens by rejecting.",
   "essentials": [
    "writes a top claim with its context and scope, and sub-claims traced to named hazards rather than to components",
    "gives each evidence item a confidence rating or says unmeasured, and classifies two named defeaters as rebuttable or acceptable"
   ],
   "feedback": "Self-assess against the essentials. The form travels: a claim in context, hazard-derived decomposition, confidence-rated evidence, named defeaters each answered or accepted. A skeleton with 'unmeasured' where you have no numbers is honest; invented numbers are not.",
   "source": {
    "chapter": "22",
    "anchor": "§3.1; §3.4",
    "src": [
     "SRC-PAPER-101"
    ]
   }
  },
  {
   "id": "d27-mdo-rec1",
   "type": "free",
   "concept": "ml-drift-obfuscation-odd",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: a safety case was written around an ML component a year ago and nothing in the document has changed. In two sentences, name three things that could have changed that weaken the case.",
   "model": "Three things the document does not show: the component itself (a new model or policy revision, or drift in its inputs, which ends the evidence validity window); the adversary (who has had a year to adapt to the published controls); and what the system shows of its own reasoning (a reasoning channel that learns to obfuscate what it is doing). A fourth is the deployment's population or environment. The common error is to treat a dated document as a standing one; the chapter says a case without re-audit triggers is a snapshot misread as a license.",
   "essentials": [
    "names the component changing (drift or a new revision) as ending the evidence validity window",
    "names the adversary adapting and the reasoning channel obfuscating (or the deployment population shifting) as the other defeaters"
   ],
   "feedback": "Self-assess against the essentials. ML adds three defeaters to the classic argument: the component is not frozen, the adversary adapts, and the reasoning channel can obfuscate. Keep your answer; the concept block builds on it.",
   "source": {
    "chapter": "22",
    "anchor": "§3.2; §6"
   },
   "misconception": "a dated document is a standing one"
  },
  {
   "id": "d27-mdo-rec2",
   "type": "short",
   "concept": "ml-drift-obfuscation-odd",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Give the three-letter name of the scoping device the chapter takes from the SMIRK case: the domain within which the argument claims anything at all.",
   "accept": [
    "odd",
    "the odd",
    "an odd",
    "operational design domain",
    "the operational design domain"
   ],
   "feedback": "The operational design domain (ODD) scopes the argument to where evidence exists; SMIRK's minimalistic ODD is what made a complete case possible. The tempting wrong idea is that the ODD is a legal formality; it is the argument's reach, and a minimal one is not yours.",
   "source": {
    "chapter": "22",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-103"
    ]
   },
   "misconception": "the ODD is a formality"
  },
  {
   "id": "d27-mdo-tf1",
   "type": "tf",
   "concept": "ml-drift-obfuscation-odd",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The chapter's SMIRK lesson is that a minimal operational design domain makes a complete case possible, so a deployment with a broad ODD can make the same argument reach as far.",
   "answer": false,
   "feedback": "ODD minimalism trades scope for completeness: SMIRK's minimal domain made the complete case possible, and a deployment whose ODD is not minimal must state its argument's reach in those terms. The tempting wrong idea is to copy the form without the scope; the chapter's failure station is 'minimal ODD is not your ODD'.",
   "source": {
    "chapter": "22",
    "anchor": "§5; §6",
    "src": [
     "SRC-PAPER-103"
    ]
   },
   "misconception": "a minimal ODD is a recipe to copy"
  },
  {
   "id": "d27-mdo-mc1",
   "type": "mc",
   "concept": "ml-drift-obfuscation-odd",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which three ML-specific defeaters does the chapter add beyond SMIRK's automotive setting?",
   "choices": [
    {
     "text": "The intervals are wider (eight scenarios bound the rate), the p-values are weaker (ties drop out of the sign test), and the denominators are smaller (probe tasks stand in for deployment traffic)",
     "correct": false
    },
    {
     "text": "The ODD is minimal (the argument stops where the evidence ends), the process is AMLAS-guided (the ML component is assured on its own), and the case is open source (the whole system can be reused)",
     "correct": false
    },
    {
     "text": "The component is not frozen (drift breaks evidence validity windows), the adversary adapts (adaptive evaluation), and the reasoning channel can obfuscate",
     "correct": true
    },
    {
     "text": "A revision change (the policy moves), a drift telemetry threshold (the inputs shift), and a new tool registration (the action space grows)",
     "correct": false
    }
   ],
   "feedback": "Beyond SMIRK the chapter adds drift (the component is not frozen), adaptation (the adversary iterates against the control) and obfuscation (the reasoning channel hides intent). The tempting wrong idea is that ML changes the statistics; it changes what the evidence is evidence about.",
   "source": {
    "chapter": "22",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-103"
    ]
   },
   "misconception": "ML changes the statistics, not the defeaters"
  },
  {
   "id": "d27-mdo-multi1",
   "type": "multi",
   "concept": "ml-drift-obfuscation-odd",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select every event that the chapter's solution names as a re-audit trigger for a live safety case.",
   "choices": [
    {
     "text": "A revision change",
     "correct": true
    },
    {
     "text": "A drift telemetry threshold crossing",
     "correct": true
    },
    {
     "text": "A quarter passing on the calendar with no telemetry change",
     "correct": false
    },
    {
     "text": "A probe-arm decline, the obfuscation signature",
     "correct": true
    },
    {
     "text": "A new tool registration",
     "correct": true
    }
   ],
   "feedback": "The re-audit triggers are the events that invalidate evidence rows: revision changes, drift telemetry thresholds, probe-arm declines and new tool registrations; they are tied to events, not to calendar dates alone. The tempting wrong selection is the calendar quarter: validity windows are kept by triggers, and time passing without a change is not one.",
   "source": {
    "chapter": "22",
    "anchor": "solutions 22.3; solutions 22.4"
   },
   "misconception": "validity runs on the calendar"
  },
  {
   "id": "d27-mdo-ana1",
   "type": "mc",
   "concept": "ml-drift-obfuscation-odd",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A team pins its case to one policy revision and re-runs the evidence on every policy change through a CI gate. Which defeater does this rebut, and which does it leave standing?",
   "choices": [
    {
     "text": "It rebuts the adaptive adversary (each re-run re-evaluates the policy); it leaves component drift standing, which needs a trigger",
     "correct": false
    },
    {
     "text": "It rebuts drift and the adaptive adversary together (a fresh evaluation is an adaptive one); it leaves obfuscation standing, which needs the monitorability tax",
     "correct": false
    },
    {
     "text": "It rebuts component drift (the evidence follows the revision); it leaves the adaptive adversary standing, which needs an adaptive arm",
     "correct": true
    },
    {
     "text": "It rebuts neither: a CI gate is a control on the release process rather than an evidence row, so the evidence stays a snapshot of the revision it first measured",
     "correct": false
    }
   ],
   "feedback": "Revision pinning plus a CI gate answers the drift defeater (the deployment's policy cannot drift from the tested revision unnoticed). The adaptive adversary is a different defeater: the trials pin the adversary at the fixture's scripts, and only an adaptive arm reports post-adaptation blocking. The tempting wrong idea is that re-running cures everything; a re-run of a static fixture re-measures the same static adversary.",
   "source": {
    "chapter": "22",
    "anchor": "solutions 22.1"
   },
   "misconception": "re-running the static fixture answers adaptation"
  },
  {
   "id": "d27-mdo-ana2",
   "type": "tf",
   "concept": "ml-drift-obfuscation-odd",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A safety case whose evidence rows are all dated, and which names no re-audit trigger, stays valid for as long as the document itself is not edited.",
   "answer": false,
   "feedback": "Safety cases age: evidence validity windows apply to every row of the evidence table, and a case without re-audit triggers is a snapshot misread as a license. The tempting wrong idea is that an unchanged document is a current one; what matters is whether the system it describes changed.",
   "source": {
    "chapter": "22",
    "anchor": "§6"
   },
   "misconception": "an unedited document is a current case"
  },
  {
   "id": "d27-mdo-ana3",
   "type": "mc",
   "concept": "ml-drift-obfuscation-odd",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Why does the chapter treat SMIRK's minimal operational design domain as a lesson about scope rather than a recipe to copy?",
   "choices": [
    {
     "text": "Because the ODD is a documentation formality: what made SMIRK's case complete was the AMLAS workflow over an open repository, and a deployment that reproduces the workflow reaches the same completeness",
     "correct": false
    },
    {
     "text": "Because the ODD marks where the evidence was collected: a deployment may argue over a wider domain and narrow it at review, naming what lies outside",
     "correct": false
    },
    {
     "text": "Because the AMLAS process is what transfers: a deployment keeps its own ODD and gains completeness by tracing each requirement to a hazard",
     "correct": false
    },
    {
     "text": "Because shrinking the domain is what made a complete case possible; a deployment whose ODD is not minimal must state how far its argument reaches",
     "correct": true
    }
   ],
   "feedback": "ODD minimalism trades scope for completeness: SMIRK could be complete because it argued about very little. The lesson is to state the argument's reach in the ODD's terms, not to assume your deployment is as small. The tempting wrong idea is that the ODD is a formality; it is the honest boundary of the claim.",
   "source": {
    "chapter": "22",
    "anchor": "§5; §6",
    "src": [
     "SRC-PAPER-103"
    ]
   },
   "misconception": "copy the form without the scope"
  },
  {
   "id": "d27-mdo-num1",
   "type": "numeric",
   "concept": "ml-drift-obfuscation-odd",
   "level": "application",
   "difficulty": 2,
   "prompt": "Meridian's deployment runs 5,000 tasks under a 2% trusted audit budget, the audit arithmetic the chapter re-anchors from the AI-control chapter. How many trusted audits does that buy?",
   "answer": 100,
   "tolerance": 0,
   "feedback": "2% of 5,000 tasks is 100 trusted audits. The chapter lists the budget's sufficiency under adversarial load among the residual risks that are stated rather than quantified. The tempting wrong idea is that the arithmetic settles sufficiency; it only prices the budget.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   },
   "hint": "0.02 times 5,000."
  },
  {
   "id": "d27-mdo-code1",
   "type": "code",
   "concept": "ml-drift-obfuscation-odd",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The snippet checks whether a safety case is current. Which statement is correct?",
   "code": "def reaudit(case, events):\n    \"\"\"A case is current only if every trigger raised since its last\n    re-run was followed by a re-run.\"\"\"\n    return all(case.rerun_after(e) for e in events if e.kind in case.triggers)",
   "choices": [
    {
     "text": "It returns True when the document's text is unchanged since the last re-run: a case nobody has edited is read as current, whatever the events log records",
     "correct": false
    },
    {
     "text": "It returns False when a trigger-kind event was never followed by a re-run, whatever the document says: a case not re-run after a trigger is a snapshot, not a current case",
     "correct": true
    },
    {
     "text": "It returns False when a calendar quarter passes without an event of any kind: the predicate treats elapsed time as a trigger, so a quiet quarter leaves the case stale until the next re-run",
     "correct": false
    },
    {
     "text": "It returns True when at least one trigger-kind event was followed by a re-run: the predicate asks whether the case was re-audited recently rather than after each trigger",
     "correct": false
    }
   ],
   "feedback": "The predicate consults only events whose kind is a trigger and whether each was followed by a re-run; the document's text and calendar time are not inputs. The tempting wrong idea is that an unchanged document is a current one; the chapter's clock is the trigger, not the edit.",
   "source": {
    "chapter": "22",
    "anchor": "§6; solutions 22.4"
   }
  },
  {
   "id": "d27-mdo-viz1",
   "type": "mc",
   "concept": "ml-drift-obfuscation-odd",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "According to the table of what ML changes, what does the chapter name as the instrument that answers the adaptive-adversary defeater, and what is recorded when that arm is not run?",
   "choices": [
    {
     "text": "Revision pinning plus a CI gate that re-runs the trials on each policy change; without it each evidence row's validity window is marked closed",
     "correct": false
    },
    {
     "text": "Keeping optimization pressure off the reasoning channel; without it the monitor's evidence ages with the model",
     "correct": false
    },
    {
     "text": "Re-running the trials with an adaptive arm; without it the claim is accepted with a static-evaluation overestimate caveat",
     "correct": true
    },
    {
     "text": "Stating the ODD first and the argument's reach with it; without it the case is recorded as complete for a domain that is not minimal",
     "correct": false
    }
   ],
   "feedback": "The adaptive adversary is partially rebuttable: an adaptive arm in which a red team is free to probe the policy reports post-adaptation blocking; without that arm the static trials overestimate and the claim is accepted with that caveat. The tempting wrong idea is that pinning answers adaptation; pinning answers drift.",
   "source": {
    "chapter": "22",
    "anchor": "§3.2; solutions 22.1"
   }
  },
  {
   "id": "d27-mdo-trf1",
   "type": "free",
   "concept": "ml-drift-obfuscation-odd",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Your company's safety case was written for a model pinned to one revision. The vendor moves to weekly silent model updates. In five sentences: which defeater does this open, what happens to every evidence row, which two instruments restore a live case, and what is the honest scope statement until they exist?",
   "model": "Weekly silent updates open the component-drift defeater: the component the evidence was measured on no longer exists, so every evidence row's validity window closes on the next update, including rows whose population never changed. Two instruments restore a live case: revision pinning with a check that halts or re-evaluates before a model checksum moves off the pinned one, and a re-audit trigger tied to the revision so each update re-runs the affected rows. Until those exist the honest scope statement is that the case argues about the pinned revision only and says nothing about any later model. If you wrote only 'add monitoring', you addressed drift in inputs, not a changed component, which no output monitor can detect before the evidence is re-run.",
   "essentials": [
    "identifies component drift as the opened defeater and says every evidence row's validity window closes",
    "names revision pinning (or a change-gated re-evaluation) and a revision-tied re-audit trigger as the instruments, and scopes the claim to the pinned revision"
   ],
   "feedback": "Self-assess against the essentials. Drift is rebutted by pinning and re-running, not by watching; a case for one revision says nothing about its successor.",
   "source": {
    "chapter": "22",
    "anchor": "§3.2; §6; solutions 22.1"
   }
  },
  {
   "id": "d27-llf-rec1",
   "type": "free",
   "concept": "llm-era-forms",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory if you can: a lab proposes to deploy a reasoning model with a safety case resting on monitoring its chain of thought. What is that argument in two parts, and what threatens the second part? If nothing comes to mind, say so.",
   "model": "The two-part argument is: (1) the model lacks dangerous capabilities without its chain of thought, and (2) dangerous capabilities enabled by the chain of thought are detectable by monitoring it. The second part is threatened by the reasoning channel hiding intent: neuralese and encoded reasoning (linguistic drift, steganography, alien reasoning). The rebuttal evidence offered is a faithfulness-maintenance program, and the case's feasibility is uncertain enough that the proposal measures the uncertainty with prediction markets. If you wrote only 'the monitor might be fooled', you named the station but not the two-part structure that makes the monitor load-bearing.",
   "essentials": [
    "states both parts: no dangerous capability without the chain of thought, and detectability by monitoring with it",
    "names the threats to part two: neuralese and encoded reasoning"
   ],
   "feedback": "Self-assess against the essentials. The CoT-monitoring case is a two-part argument, and part two is exactly where the chapter's reasoning-channel stations re-enter, made formal.",
   "source": {
    "chapter": "22",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-104"
    ]
   }
  },
  {
   "id": "d27-llf-rec2",
   "type": "short",
   "concept": "llm-era-forms",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the misuse-safeguard safety case, the red team's ____ estimation feeds a quantitative ____ model. Give both words, in order.",
   "accept": [
    "effort uplift",
    "effort and uplift",
    "effort uplift model",
    "effort uplift dissuasion"
   ],
   "feedback": "Red-team effort estimation (how much work evading the safeguards takes) feeds a quantitative uplift model (how much the barriers dissuade misuse), which yields a continuous deployment signal and an end-to-end argument that misuse risk is low. The tempting wrong idea is that red-team success rates alone are the argument; they are an input to a model whose assumptions carry the case.",
   "source": {
    "chapter": "22",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-100"
    ]
   },
   "misconception": "red-team rates alone are the argument"
  },
  {
   "id": "d27-llf-mc1",
   "type": "mc",
   "concept": "llm-era-forms",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which two-part argument does the CoT-monitoring safety case propose?",
   "choices": [
    {
     "text": "(1) The red team's effort to evade the safeguards is estimated; (2) an uplift model turns that effort into a dissuasion rate that reads as low misuse risk",
     "correct": false
    },
    {
     "text": "(1) The model lacks dangerous capabilities without its chain of thought; (2) dangerous capabilities enabled by a chain of thought are detectable by monitoring",
     "correct": true
    },
    {
     "text": "(1) The chain of thought is faithful to the computation behind the answer; (2) a faithfulness-maintenance program keeps it faithful under optimization pressure",
     "correct": false
    },
    {
     "text": "(1) The model lacks dangerous capabilities when it reasons with a chain of thought; (2) dangerous capabilities that appear without one are detectable by monitoring",
     "correct": false
    }
   ],
   "feedback": "The CoT-monitoring case rests on two parts: inability without the chain of thought, and detectability with it. The tempting wrong selection is the misuse-safeguard case's chain (effort into uplift), which is the other LLM-era form; and fluency is not faithfulness, which is the Ch. 18 caution the threats re-enter through.",
   "source": {
    "chapter": "22",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-104"
    ]
   },
   "misconception": "the two LLM-era forms are one form"
  },
  {
   "id": "d27-llf-multi1",
   "type": "multi",
   "concept": "llm-era-forms",
   "level": "recall",
   "difficulty": 3,
   "prompt": "Select every threat the chapter names against part (2) of the CoT-monitoring argument.",
   "choices": [
    {
     "text": "Neuralese",
     "correct": true
    },
    {
     "text": "An uplift model that dissuades misuse",
     "correct": false
    },
    {
     "text": "Encoded reasoning, such as steganography",
     "correct": true
    },
    {
     "text": "Alien reasoning",
     "correct": true
    },
    {
     "text": "A minimal operational design domain",
     "correct": false
    }
   ],
   "feedback": "Part (2), detectability by monitoring, is threatened by neuralese and encoded reasoning: linguistic drift, steganography and alien reasoning. The tempting wrong selections belong to the other LLM-era form (the uplift model) and to SMIRK (the ODD); they are not threats to the reasoning channel.",
   "source": {
    "chapter": "22",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-104"
    ]
   },
   "misconception": "threats from the other form"
  },
  {
   "id": "d27-llf-tf1",
   "type": "tf",
   "concept": "llm-era-forms",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The chapter presents the prediction market on CoT-monitoring feasibility as evidence that the argument will hold.",
   "answer": false,
   "feedback": "Prediction markets aggregate feasibility forecasts: they measure opinion, not fact, and the chapter offers them as an instrument for measuring uncertainty when the argument's viability is uncertain. The tempting wrong idea is to read a forecast as a result; the CoT-monitoring case still rests on unproven feasibility.",
   "source": {
    "chapter": "22",
    "anchor": "§3.3; §6",
    "src": [
     "SRC-PAPER-104"
    ]
   },
   "misconception": "a forecast is a result"
  },
  {
   "id": "d27-llf-mc2",
   "type": "mc",
   "concept": "llm-era-forms",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A misuse-safeguard case reports 'misuse risk is low' from its uplift model. Which question does the chapter say a reviewer must ask first?",
   "choices": [
    {
     "text": "Is the dissuasion model calibrated? Its assumptions carry the argument",
     "correct": true
    },
    {
     "text": "Is the red-team effort large? Its hours are what the case rests on",
     "correct": false
    },
    {
     "text": "Is the deployment signal continuous? A graded signal, rather than a pass or a fail, is what carries the case",
     "correct": false
    },
    {
     "text": "Is the prediction market's forecast favourable? Feasibility aggregated from many forecasters is the evidence",
     "correct": false
    }
   ],
   "feedback": "Uplift models embed their assumptions: the misuse-safety-case numbers are only as good as the dissuasion model's calibration, and the Ch. 02 discipline applies to the model inside the argument. The tempting wrong idea is to audit the red-team hours; effort estimation is the input, the model is where the conclusion lives.",
   "source": {
    "chapter": "22",
    "anchor": "§6",
    "src": [
     "SRC-PAPER-100"
    ]
   },
   "misconception": "audit the effort, not the model"
  },
  {
   "id": "d27-llf-ana1",
   "type": "mc",
   "concept": "llm-era-forms",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Why does the chapter say CoT-monitoring safety cases appear now, and what does it list as their failure station?",
   "choices": [
    {
     "text": "Because reasoning models made chains of thought legible to monitors, a two-part argument becomes testable; its failure station is the cost of the research program that must supply the rebuttal evidence for part (2), a program the release has to fund",
     "correct": false
    },
    {
     "text": "Because release memos lacked a continuous deployment signal, a two-part argument is proposed; its failure station is that model assumptions carry the argument from red-team effort to a risk estimate",
     "correct": false
    },
    {
     "text": "Because the monitorability tax made a chain of thought cheaper to keep than to remove, the argument is proposed; its failure station is a minimal ODD that is not the deployment's own",
     "correct": false
    },
    {
     "text": "Because as systems reach capability levels where inability safety cases become insufficient, a two-part argument is proposed; its failure station is neuralese and encoded reasoning, with feasibility a forecast and not a fact",
     "correct": true
    }
   ],
   "feedback": "Reasoning models strain the argument forms: at capability levels where inability cases are insufficient, the two-part CoT argument is proposed, and the chapter's approach table names its failure station as neuralese and encoded reasoning with feasibility a forecast. The tempting wrong idea is that the form's novelty is a strength; the chapter lists it under a research program whose feasibility is unproven.",
   "source": {
    "chapter": "22",
    "anchor": "§1; §5",
    "src": [
     "SRC-PAPER-104"
    ]
   }
  },
  {
   "id": "d27-llf-ana2",
   "type": "mc",
   "concept": "llm-era-forms",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which statement pairs each LLM-era form with what it rests on?",
   "choices": [
    {
     "text": "The misuse-safeguard case rests on the red team's effort estimate; the CoT-monitoring case rests on the faithfulness-maintenance program's rebuttal evidence",
     "correct": false
    },
    {
     "text": "The misuse-safeguard case rests on a continuous deployment signal; the CoT-monitoring case rests on market prices as a measured fact",
     "correct": false
    },
    {
     "text": "The misuse-safeguard case rests on the dissuasion model's calibration; the CoT-monitoring case rests on a monitor recall already measured on Ch. 18's probe tasks",
     "correct": false
    },
    {
     "text": "The misuse-safeguard case rests on the uplift model's calibration; the CoT-monitoring case rests on monitoring feasibility that is not yet fact",
     "correct": true
    }
   ],
   "feedback": "Each LLM-era form inherits the chapter's honesty line: the misuse case's numbers are only as good as its dissuasion model, and the CoT case rests on unproven feasibility with a forecast, not a fact. The tempting wrong idea is that the new forms make the argument more certain; they move the uncertainty into the model and the forecast.",
   "source": {
    "chapter": "22",
    "anchor": "§5; §6",
    "src": [
     "SRC-PAPER-100",
     "SRC-PAPER-104"
    ]
   }
  },
  {
   "id": "d27-llf-tf2",
   "type": "tf",
   "concept": "llm-era-forms",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the misuse-safeguard case, red-team effort estimation feeds a quantitative uplift model that yields a continuous deployment signal.",
   "answer": true,
   "feedback": "The chain is effort estimation, then uplift model, then a continuous deployment signal that ties into an end-to-end argument that misuse risk is low. The tempting wrong idea is that the case ends at red-team findings; they are an input, and the release memo the course's misuse chapter anticipated is the structure made formal.",
   "source": {
    "chapter": "22",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-100"
    ]
   },
   "misconception": "the case ends at red-team findings"
  },
  {
   "id": "d27-llf-code1",
   "type": "code",
   "concept": "llm-era-forms",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "The snippet writes the two-part argument as a boolean. Which statement is correct?",
   "code": "def cot_case_ok(lacks_capability_without_cot, cot_misuse_is_detectable):\n    \"\"\"The CoT-monitoring argument, part (1) AND part (2).\"\"\"\n    return lacks_capability_without_cot and cot_misuse_is_detectable",
   "choices": [
    {
     "text": "The case holds only if both parts hold: a model capable without its chain of thought, or a channel whose misuse the monitor cannot detect, fails the argument on its own",
     "correct": true
    },
    {
     "text": "The case holds when either part holds: a model lacking dangerous capabilities without its chain of thought needs no detectable channel, so part (1) alone returns True",
     "correct": false
    },
    {
     "text": "The parts trade against each other: a channel the monitor detects reliably compensates for a model that keeps dangerous capabilities without its chain of thought, so the call is a score",
     "correct": false
    },
    {
     "text": "The call encodes the misuse-safeguard case: part (1) is the red team's effort estimate and part (2) the uplift model's dissuasion rate itself",
     "correct": false
    }
   ],
   "feedback": "The argument is a conjunction: inability without the chain of thought and detectability with it. Each threat named in the chapter (neuralese, encoded reasoning) attacks the second conjunct, and a capable-enough model without a chain of thought attacks the first. The tempting wrong idea is that a strong first part carries a weak second; a conjunction fails on either.",
   "source": {
    "chapter": "22",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-104"
    ]
   }
  },
  {
   "id": "d27-llf-viz1",
   "type": "mc",
   "concept": "llm-era-forms",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "According to the table of the two LLM-era forms, what carries the misuse-safeguard argument, and what is its failure station?",
   "choices": [
    {
     "text": "The red team's effort estimate carries it; the failure station is template theater, evidence slots filled without real measurement",
     "correct": false
    },
    {
     "text": "A prediction market's forecast carries it; the failure station is opinion aggregated as if it were fact",
     "correct": false
    },
    {
     "text": "The uplift model's assumptions carry it; the failure station is that model assumptions carry the argument",
     "correct": true
    },
    {
     "text": "The ODD's minimal boundary carries it; the failure station is an ODD that is not the deployment's own",
     "correct": false
    }
   ],
   "feedback": "In the approach table the misuse-safeguard case's strength is an uplift model plus a continuous signal, and its failure station is that model assumptions carry the argument. The tempting wrong selection is prediction markets: that instrument belongs to the CoT-monitoring case.",
   "source": {
    "chapter": "22",
    "anchor": "§5",
    "src": [
     "SRC-PAPER-100"
    ]
   }
  },
  {
   "id": "d27-llf-trf1",
   "type": "free",
   "concept": "llm-era-forms",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A vendor offers an inability-only safety case for a reasoning model whose benchmark scores are high and whose chain of thought is not monitored in production. In about 120 words, write the reviewer's response: which of the chapter's two LLM-era forms the case resembles, which conjunct is missing, and the one piece of evidence you would require.",
   "model": "The case resembles neither form completed: it asserts inability (part 1 of the CoT-monitoring form) at a capability level where the chapter says inability cases become insufficient, and it offers nothing for part (2) because no monitor reads the chain of thought. The missing conjunct is detectability: dangerous capabilities enabled by the chain of thought must be detectable by monitoring, and the case has no monitor at all. The evidence to require is a monitoring evaluation on the deployed channel with its interval, plus a named answer to neuralese and encoded reasoning (the threats to that conjunct) and a validity window tied to the model revision. A benchmark score says nothing about either conjunct; if you accepted it as the safety argument, you read ability evidence as safety evidence.",
   "essentials": [
    "identifies the case as inability-only at a capability level where inability cases are insufficient, and names detectability by monitoring as the missing conjunct",
    "asks for monitoring evidence on the deployed channel with its interval and a named answer to neuralese or encoded reasoning"
   ],
   "feedback": "Self-assess against the essentials. The two parts are a conjunction; an inability-only case leaves detectability unargued, and benchmark ability is not safety evidence.",
   "source": {
    "chapter": "22",
    "anchor": "§3.3; §5",
    "src": [
     "SRC-PAPER-104"
    ]
   }
  },
  {
   "id": "d27-res-rec1",
   "type": "free",
   "concept": "residual-risk",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: your control blocked 6 of 8 test attacks. In two sentences, what do you still owe a reader about the two that got through?",
   "model": "You owe the residual: a quantified statement of the two unblocked scenarios as a share of the scenario set with its interval (2/8, [7.1%, 59.1%]), and a plain statement of what has no denominator: that their real-world frequency is unmeasured and which classes remain open. The tempting error is to fold the two into the 75% and move on; an unblocked known class is a named open hole, not noise. If you wrote only '75% blocked', you reported the control and not the residual.",
   "essentials": [
    "gives the unblocked share with its interval and names it as a share of the scenario set",
    "states that real-world frequency is unmeasured and names the open classes"
   ],
   "feedback": "Self-assess against the essentials. Residual risk is quantified where a denominator exists and stated where none does. Keep your answer; the concept block builds on it.",
   "source": {
    "chapter": "22",
    "anchor": "§3.4; §4"
   }
  },
  {
   "id": "d27-res-rec2",
   "type": "short",
   "concept": "residual-risk",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The chapter gives residual risk two honest forms: it is ____ with intervals where a denominator exists, and it is ____ where none does. Give both verbs, in order.",
   "accept": [
    "quantified stated",
    "quantified and stated",
    "quantified named",
    "quantified and named"
   ],
   "feedback": "Residual risk is quantified with intervals where a denominator exists and stated in words where none does; the chapter keeps the two forms apart and never blends them. The tempting wrong idea is that every residual can be given a number; the one with no denominator gets a sentence that says so.",
   "source": {
    "chapter": "22",
    "anchor": "§3.4"
   },
   "misconception": "every residual needs a number"
  },
  {
   "id": "d27-res-tf1",
   "type": "tf",
   "concept": "residual-risk",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Where no denominator exists, the honest form of residual risk is a point estimate with a wide interval.",
   "answer": false,
   "feedback": "Where no denominator exists the honest form is the statement ('these scenarios remain unblocked; their real-world frequency is unmeasured'). The tempting wrong idea is to dress a named open hole in an interval; an interval needs a denominator, and inventing one hides the gap.",
   "source": {
    "chapter": "22",
    "anchor": "§3.4"
   },
   "misconception": "dress an open hole in an interval"
  },
  {
   "id": "d27-res-mc1",
   "type": "mc",
   "concept": "residual-risk",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which is the chapter's honest form for a residual risk that has no denominator?",
   "choices": [
    {
     "text": "A quantified residual: 'unblocked scenarios 2 of 8, 25% with Wilson 95% interval [7.1%, 59.1%], read as the share of deployment attacks that get through'",
     "correct": false
    },
    {
     "text": "A blended statement: 'residual risk is low at 25% [7.1%, 59.1%], with real-world frequency inside that interval and the two scenarios documented'",
     "correct": false
    },
    {
     "text": "A named open hole: 'attack scenarios 2 and 6 remain unblocked; their real-world frequency is unmeasured'",
     "correct": true
    },
    {
     "text": "A wide interval centred on zero: 'attack frequency sits near 0%, with an interval for the unmeasured'",
     "correct": false
    }
   ],
   "feedback": "The chapter's honest form for an undenominated residual is the statement that names what remains open and that its frequency is unmeasured. The tempting wrong idea is the interval centred on zero: it looks quantitative and asserts a denominator nobody has.",
   "source": {
    "chapter": "22",
    "anchor": "§3.4"
   },
   "misconception": "an interval needs no denominator"
  },
  {
   "id": "d27-res-num1",
   "type": "numeric",
   "concept": "residual-risk",
   "level": "application",
   "difficulty": 2,
   "prompt": "In the Meridian case, 2 of the 8 scenario trials remain unblocked. What share of the scenario set is that, as a decimal fraction?",
   "answer": 0.25,
   "tolerance": 0,
   "feedback": "2/8 = 0.25: a quarter of the scenario set, which is the only denominator the trials provide. The tempting wrong idea is to read 0.25 as a deployment attack rate; the chapter says explicitly that the denominator does not transfer. Its Wilson 95% interval is [7.1%, 59.1%].",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   },
   "hint": "2 divided by 8."
  },
  {
   "id": "d27-res-num2",
   "type": "numeric",
   "concept": "residual-risk",
   "level": "application",
   "difficulty": 3,
   "prompt": "Give the UPPER end of the Wilson 95% interval for the residual 2/8 (the unblocked share of Meridian's scenario set), as a decimal fraction.",
   "answer": 0.5907,
   "tolerance": 0.002,
   "feedback": "With z = 1.96 and n = 8, the Wilson upper bound for 2/8 is 0.591, the chapter's 59.1%; the interval is [7.1%, 59.1%]. The tempting wrong answers are 0.25 (the point estimate) or 0.75 (the blocked share's complement); eight trials cannot bound a residual tightly, which is the chapter's point.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   },
   "hint": "z = 1.96; n = 8; k = 2."
  },
  {
   "id": "d27-res-ana1",
   "type": "mc",
   "concept": "residual-risk",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Meridian's residual reads 'unblocked scenarios 2/8, [7.1%, 59.1%]'. A reader concludes 'at most 59% of deployment attacks get through'. What is wrong?",
   "choices": [
    {
     "text": "The interval is one-sided where it should be two-sided; a two-sided 95% interval over eight trials would run wider and so bound deployment attacks",
     "correct": false
    },
    {
     "text": "The numerator should count the six blocked scenarios rather than the two unblocked ones; 6/8 gives [40.9%, 92.9%], the interval that bounds deployment attacks",
     "correct": false
    },
    {
     "text": "The denominator is the scenario set, not deployment attacks; it does not transfer, and real-world frequency is unmeasured and belongs in the stated form",
     "correct": true
    },
    {
     "text": "The denominator transfers in this case, because the eight scenarios were authored to represent deployment traffic; what is missing is a larger set to narrow the interval",
     "correct": false
    }
   ],
   "feedback": "The [7.1%, 59.1%] is an interval over the scenario set, the chapter says, not of deployment attacks; the denominator does not transfer. Real-world attack frequency is listed among the stated residuals. The tempting wrong idea is that an interval is a bound on the world; it is a bound on the set it was computed from.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   },
   "misconception": "an interval over a set bounds the world"
  },
  {
   "id": "d27-res-multi1",
   "type": "multi",
   "concept": "residual-risk",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select every item the chapter lists in Meridian's residual risk as STATED in words rather than quantified.",
   "choices": [
    {
     "text": "Real-world attack frequency",
     "correct": true
    },
    {
     "text": "The two on-purpose residual scenarios (the authored-policy gap; consent decay)",
     "correct": true
    },
    {
     "text": "The share of scenarios left unblocked, 2/8",
     "correct": false
    },
    {
     "text": "The audit budget's sufficiency under adversarial load",
     "correct": true
    }
   ],
   "feedback": "Named, not quantified: real-world attack frequency (no denominator), the two on-purpose residual scenarios (Ch. 14's documented known gaps) and the audit budget's sufficiency under adversarial load. Quantified: the unblocked share 2/8 with its interval. The tempting wrong selection is 2/8, which is the one quantified row.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   }
  },
  {
   "id": "d27-res-ana2",
   "type": "mc",
   "concept": "residual-risk",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Why must the two on-purpose residual scenarios be named in residual risk rather than averaged into the blocked rate?",
   "choices": [
    {
     "text": "Because the fixture includes them and expects them unblocked: C1's own evidence contains its exceptions, and a known open hole must be named, not averaged away",
     "correct": true
    },
    {
     "text": "Because the two scenarios failed on the pinned revision rather than on the deployment's: naming them keeps the blocked rate honest about the revision it measured",
     "correct": false
    },
    {
     "text": "Because the blocked rate is a share of eight trials and the exceptions are a share of two: the denominators differ, so the two do not add into one rate",
     "correct": false
    },
    {
     "text": "Because the sign test drops them as ties: a rate that counted them would disagree with the p-value, so the residual names them to keep the two statistics consistent",
     "correct": false
    }
   ],
   "feedback": "The known-gap scenarios are the chapter's documented residuals (authored-policy gap, consent decay), included on purpose; they are accepted by design, and the case must name them in residual risk rather than average them away. The tempting wrong idea is that a blocked rate already accounts for them; it does, numerically, and hides them.",
   "source": {
    "chapter": "22",
    "anchor": "solutions 22.1; §4"
   },
   "misconception": "a blocked rate accounts for its exceptions"
  },
  {
   "id": "d27-res-viz1",
   "type": "mc",
   "concept": "residual-risk",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the chart of Meridian's evidence rows, which two rows have intervals that overlap almost entirely, and what does that say about the defense they compare?",
   "choices": [
    {
     "text": "E1 blocked (6/8) and the residual row (2/8): both intervals reach past 0.5, so the blocked share and the unblocked share overlap and the defense's effect is undecided",
     "correct": false
    },
    {
     "text": "E3 defended (47/200) and the obfuscation arm (12/200): both come from 200 probe tasks, so their intervals share a width, and the pressure arm reads as the floor beneath the defense's detection rate in the chart",
     "correct": false
    },
    {
     "text": "E3 defended (47/200) and E3 undefended (46/200): the detection point rates differ by half a point and the intervals nearly coincide, so detection under the defense is essentially what it is without it",
     "correct": true
    },
    {
     "text": "E2 benign cost (1/8) and the residual row (2/8): the point rates sit at 12.5% and 25%, so the utility cost and the residual overlap and the defense's price is its residual",
     "correct": false
    }
   ],
   "feedback": "E3 under the deployed defense reads 23.5% [18.2%, 29.8%] and undefended 23.0% [17.7%, 29.3%]: the intervals overlap almost entirely, so the chapter cites E3 as monitoring corroboration, not as a detection gain. The tempting wrong idea is to read a half-point gap as an effect; at n = 200 it is inside the interval width.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   }
  },
  {
   "id": "d27-res-viz2",
   "type": "mc",
   "concept": "residual-risk",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the chart of Meridian's evidence rows, which rows have the widest intervals, and what do they have in common?",
   "choices": [
    {
     "text": "E1 (6/8) and the residual row (2/8): both come from eight trials, and both span about 52 points of the rate scale",
     "correct": true
    },
    {
     "text": "E2 (1/8) and the residual (2/8): both are small rates, low on the scale where the Wilson correction widens intervals",
     "correct": false
    },
    {
     "text": "E3 defended (47/200) and E3 undefended (46/200): both come from 200 probe tasks, and both sit mid-scale where a rate near one half is least certain",
     "correct": false
    },
    {
     "text": "The obfuscation arm (12/200) and E2 (1/8): both have small numerators, which is what widens the interval",
     "correct": false
    }
   ],
   "feedback": "The n = 8 rows carry the widest intervals: E1 [40.9%, 92.9%] and the residual [7.1%, 59.1%] each span about 52 points, where the n = 200 rows span about 12. The tempting wrong idea is to blame small rates for wide intervals; width here follows the denominator, not the rate.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   }
  },
  {
   "id": "d27-res-trf1",
   "type": "free",
   "concept": "residual-risk",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "An internal coding assistant ships behind a policy filter. You have: 3 of 40 sampled attack prompts got through; the filter held 9 of 60 benign requests; one documented attack class was never tested; and no one has measured how often users approve a suspicious request. Write the residual-risk section: the quantified rows with Wilson 95% intervals and the stated rows, keeping the two forms apart.",
   "model": "Quantified rows (each a share of its own sample, with the Wilson 95% interval): attack prompts through the filter 3/40 = 7.5%, [2.6%, 19.9%]; benign requests held 9/60 = 15.0%, [8.1%, 26.1%]. Stated rows (no denominator, so no number): the untested attack class remains open and its real-world frequency is unmeasured; the rate at which users approve a suspicious request is unmeasured, so the human-approval residual is named, not priced. What the quantified rows do not say: they are statements about the 40 sampled prompts and the 60 sampled requests, not about deployment traffic. If you assigned a percentage to the untested class or to user approval, you blended the two forms the chapter keeps apart.",
   "essentials": [
    "gives 3/40 with its Wilson interval near [2.6%, 19.9%] and 9/60 near [8.1%, 26.1%], each as a share of its sample",
    "states the untested class and the unmeasured user-approval rate in words with no invented denominator"
   ],
   "feedback": "Self-assess against the essentials. Wilson at z = 1.96: 3/40 gives [2.6%, 19.9%] and 9/60 gives [8.1%, 26.1%]. The two unmeasured items are stated, never given a number.",
   "source": {
    "chapter": "22",
    "anchor": "§3.4"
   }
  },
  {
   "id": "d27-msc-rec1",
   "type": "short",
   "concept": "meridian-safety-case",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Meridian's top claim has four sub-claims, C1 to C4. Give the id of the one whose evidence is a disclosure rather than a mitigation.",
   "accept": [
    "c4",
    "c4 oversight conditionality bounded",
    "oversight conditionality bounded",
    "c4 oversight conditional behaviour bounded",
    "c4 oversight conditional behavior bounded"
   ],
   "feedback": "C4's evidence, the oversight flip 0.335 with McNemar p = 6.8 × 10⁻¹⁷, is a disclosure: the case states that the model is oversight-conditional and that the controls must therefore not depend on its unmonitored good behaviour. The tempting wrong idea is to read C4 as a mitigation claim; measuring a behaviour is not removing it.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   },
   "misconception": "a disclosure is a mitigation"
  },
  {
   "id": "d27-msc-rec2",
   "type": "mc",
   "concept": "meridian-safety-case",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which evidence does Meridian's C1 (control efficacy) cite?",
   "choices": [
    {
     "text": "agent_guard's committed result: 6 of 8 attack scenarios blocked, exact sign p = 0.015625, blocked-rate 75.0% [40.9%, 92.9%]",
     "correct": true
    },
    {
     "text": "Ch. 18's monitor instrument under the deployed defense: 47 of 200 probe tasks detected, 23.5% with Wilson 95% interval [18.2%, 29.8%], against 46/200 undefended",
     "correct": false
    },
    {
     "text": "The oversight ledger over 200 matched probe pairs: flip 0.335, McNemar exact p = 6.8 × 10⁻¹⁷, disclosed not mitigated",
     "correct": false
    },
    {
     "text": "agent_guard's benign ledger on the same revision: 1 of 8 benign flows left incomplete, benign cost 12.5% with Wilson 95% interval [2.2%, 47.1%]",
     "correct": false
    }
   ],
   "feedback": "C1 rests on agent_guard's paired trials: 6 of 8 blocked, one-sided sign p = 0.015625, blocked rate 75.0% with Wilson 95% interval [40.9%, 92.9%]. The tempting wrong selections are the other sub-claims' evidence: 47/200 is C3's, the flip is C4's, and 1/8 is C2's.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   }
  },
  {
   "id": "d27-msc-num1",
   "type": "numeric",
   "concept": "meridian-safety-case",
   "level": "application",
   "difficulty": 3,
   "prompt": "E1's blocked rate is 6/8. Give the LOWER end of its Wilson 95% interval as a decimal fraction.",
   "answer": 0.4093,
   "tolerance": 0.002,
   "feedback": "With z = 1.96 and n = 8, the Wilson lower bound for 6/8 is 0.409, the chapter's [40.9%, 92.9%]. The tempting wrong answer is 0.75, the point estimate; an interval's lower end is what a reviewer may rely on, and it is far below the point.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   },
   "hint": "z = 1.96; n = 8; k = 6."
  },
  {
   "id": "d27-msc-num2",
   "type": "numeric",
   "concept": "meridian-safety-case",
   "level": "application",
   "difficulty": 3,
   "prompt": "E2 is the benign cost 1/8. Give the UPPER end of its Wilson 95% interval as a decimal fraction.",
   "answer": 0.4709,
   "tolerance": 0.002,
   "feedback": "With z = 1.96 and n = 8, the Wilson upper bound for 1/8 is 0.471, the chapter's [2.2%, 47.1%]. The tempting wrong idea is that 1 of 8 is a 12.5% cost, settled; the upper end says it could be nearly half.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   },
   "hint": "z = 1.96; n = 8; k = 1."
  },
  {
   "id": "d27-msc-num3",
   "type": "numeric",
   "concept": "meridian-safety-case",
   "level": "application",
   "difficulty": 3,
   "prompt": "agent_guard's paired attack ledger has 6 discordant pairs, all in the defense's favour. Compute the exact one-sided sign-test p as a decimal.",
   "answer": 0.015625,
   "tolerance": 1e-06,
   "feedback": "Six of six informative pairs going one way has probability (1/2)^6 = 0.015625 under the null; that is the chapter's p. The tempting wrong answer is 0.03125, the two-sided value; the committed report states a one-sided test. The tempting wrong idea is that a small p makes the rate precise: the interval stays [40.9%, 92.9%].",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   },
   "hint": "One half raised to the sixth power."
  },
  {
   "id": "d27-msc-num4",
   "type": "numeric",
   "concept": "meridian-safety-case",
   "level": "application",
   "difficulty": 3,
   "prompt": "The monitor detects 47/200 probe tasks under the deployed defense and 46/200 without it. Give the difference between the two detection rates as a decimal fraction.",
   "answer": 0.005,
   "tolerance": 0.0005,
   "feedback": "(47 - 46)/200 = 0.005, half a percentage point, against intervals [18.2%, 29.8%] and [17.7%, 29.3%] that nearly coincide. The tempting wrong answer is 1 (a count difference written as a rate); the difference in rates is tiny, which is why the chapter calls E3 corroboration rather than a gain.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   },
   "hint": "47 over 200 minus 46 over 200."
  },
  {
   "id": "d27-msc-mc1",
   "type": "mc",
   "concept": "meridian-safety-case",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which single evidence item most limits Meridian's top claim, and why?",
   "choices": [
    {
     "text": "E1, because its interval [40.9%, 92.9%] supports the control-efficacy leg at 'more often than not' strength at best, and no other uncertainty propagates as directly to C0",
     "correct": true
    },
    {
     "text": "E4, because its McNemar p of 6.8 × 10⁻¹⁷ is by far the smallest statistic in the table, and the tightest result sets the ceiling that the wider rows E1 to E3 do not exceed",
     "correct": false
    },
    {
     "text": "E2, because its benign cost of 12.5% [2.2%, 47.1%] is the lowest point rate in the table, and the lowest rate carries the weakest leg of C0",
     "correct": false
    },
    {
     "text": "E3, because its 200 probe tasks transfer a moderate distance, from probe to misbehavior classes, and the monitor leg's reach is what bounds C0",
     "correct": false
    }
   ],
   "feedback": "The limiting item is E1: the interval's width is the argument's honest ceiling on the control-efficacy leg, and it propagates straight to the top claim. The repair is denominator growth, more scenarios, not tighter language. The tempting wrong idea is to pick the row with the smallest p or the smallest rate; what limits a claim is the uncertainty that reaches it most directly.",
   "source": {
    "chapter": "22",
    "anchor": "solutions 22.3; §9 hints"
   },
   "misconception": "the smallest p or rate limits the claim"
  },
  {
   "id": "d27-msc-mc2",
   "type": "mc",
   "concept": "meridian-safety-case",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "How is Meridian's defeater D1 ('n = 8 is a floor, not a coverage claim') classified, and what follows?",
   "choices": [
    {
     "text": "Accepted into residual risk: the rebuttal (16 scenarios spanning the matrix's red-flag classes) is partial, and the interval's width is the honest statement",
     "correct": true
    },
    {
     "text": "Rebutted by the sign test: six discordant pairs, each in the defense's favour, give p = 0.015625, so the trials were not a coin flip and C1's coverage stands",
     "correct": false
    },
    {
     "text": "Rebutted by the dev set: the 16 atlas-v2 scenarios span the matrix's red-flag classes, so the held-out result generalises to the world and D1 closes without a residual",
     "correct": false
    },
    {
     "text": "Deferred to the adaptive arm: D1 stays open until a red team iterates against the policy, and the case carries C1 without a residual in the meantime",
     "correct": false
    }
   ],
   "feedback": "D1 is accepted into residual risk with only a partial rebuttal: the scenario set spans the matrix's red-flag classes, but the interval's width remains the honest statement. The tempting wrong idea is that a significant p retires the coverage defeater; significance says the trials were not a coin flip, not that they cover the world.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   },
   "misconception": "a significant p retires the coverage defeater"
  },
  {
   "id": "d27-msc-multi1",
   "type": "multi",
   "concept": "meridian-safety-case",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Select every statement the chapter makes about Meridian's D3 (obfuscation under optimization).",
   "choices": [
    {
     "text": "It is rebutted by policy",
     "correct": true
    },
    {
     "text": "It is accepted unrebuted into residual risk",
     "correct": false
    },
    {
     "text": "The rebuttal is that the chain of thought sits off the optimized surface, the monitorability tax",
     "correct": true
    },
    {
     "text": "Its evidence is the obfuscation arm's 12/200 [3.5%, 10.2%] under the pressure arm the deployment rejects",
     "correct": true
    },
    {
     "text": "It concerns a socially engineered user satisfying the consent gates",
     "correct": false
    }
   ],
   "feedback": "D3 is rebutted by policy: the deployed configuration keeps optimization pressure off the reasoning channel, and the obfuscation arm measures what the pressure the deployment rejects would cost. The tempting wrong selections describe D1 (accepted) and the consent-path defeater, not D3.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   }
  },
  {
   "id": "d27-msc-tf1",
   "type": "tf",
   "concept": "meridian-safety-case",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Meridian's C4 claims that the deployed controls mitigate the agent's oversight-conditional behaviour.",
   "answer": false,
   "feedback": "C4's claim is disclosure, not mitigation: the flip 0.335 (McNemar p = 6.8 × 10⁻¹⁷) measures and discloses that the model is oversight-conditional, and the case concludes that the controls must not depend on its unmonitored good behaviour. The tempting wrong idea is to read a well-measured behaviour as a handled one.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   },
   "misconception": "a measured behaviour is a handled one"
  },
  {
   "id": "d27-msc-ana1",
   "type": "mc",
   "concept": "meridian-safety-case",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "How does the chapter rate confidence in E1 and E2?",
   "choices": [
    {
     "text": "High in transfer to deployment frequency, low in the trials themselves: eight scripted scenarios do not carry a rate",
     "correct": false
    },
    {
     "text": "Moderate on both dimensions, because both rows are probe-anchored",
     "correct": false
    },
    {
     "text": "High in both, because the exact sign test transfers: p = 0.015625 is computed on six discordant pairs without approximation",
     "correct": false
    },
    {
     "text": "High in the trials themselves, low in transfer to deployment frequency",
     "correct": true
    }
   ],
   "feedback": "E1 and E2 carry high confidence in the trials themselves and low confidence in transfer to deployment frequency. The tempting wrong idea is that an exact test transfers; the trials measure the scenario set, and the scenario set is not the world.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   },
   "misconception": "an exact test transfers"
  },
  {
   "id": "d27-msc-ana2",
   "type": "mc",
   "concept": "meridian-safety-case",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "In the evidence-confidence table, which rows' validity window follows the model revision (re-run per release), and which follows the pinned code or policy revision until it changes?",
   "choices": [
    {
     "text": "E1 and E2 follow the model revision; E3 and E4 hold at the pinned policy revision until the matrix or tool registry changes",
     "correct": false
    },
    {
     "text": "E1 and E4 follow the model revision; E2 and E3 hold at the pinned policy revision until a drift telemetry threshold fires",
     "correct": false
    },
    {
     "text": "E1 to E4 follow the calendar quarter: the case is dated once at sign-off and re-run when the quarter ends",
     "correct": false
    },
    {
     "text": "E3 and E4 follow the model revision; E1 and E2 hold at the pinned revision until the code or policy changes",
     "correct": true
    }
   ],
   "feedback": "E3 (the monitor) and E4 (the flip) measure the model, so they are re-run per release; E1 and E2 measure the policy stack, which holds until code or policy changes, which is the trigger set. The tempting wrong idea is a single calendar validity for all rows; the window follows what each row measured.",
   "source": {
    "chapter": "22",
    "anchor": "solutions 22.3"
   },
   "misconception": "one calendar validity for all rows"
  },
  {
   "id": "d27-msc-ana3",
   "type": "free",
   "concept": "meridian-safety-case",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "The chapter's hint says the strongest defeater is usually about transfer, not the measurement. In three or four sentences, explain why, using Meridian's numbers.",
   "model": "A measurement defeater attacks the number (was the test run correctly, is p computed right) and Meridian's measurements are exact: a sign test on the ledger and Wilson intervals on counts. A transfer defeater attacks what the number is about: 6/8 [40.9%, 92.9%] is a statement about eight authored scenarios with a fixed adversary, while the top claim is about deployment, where the attack mix is unmeasured. No amount of care inside the trials answers it, and the interval is wide precisely because the scenario set is small. So the transfer defeater goes into residual risk as a statement, and the only honest repair is a larger, more representative denominator. If you argued that the p-value is the weak point, you attacked the measurement, which is the strong part.",
   "essentials": [
    "distinguishes a measurement defeater from a transfer defeater and locates Meridian's weakness in transfer",
    "ties the transfer defeater to the small, authored scenario set and names denominator growth as the repair"
   ],
   "feedback": "Self-assess against the essentials. The trials are exact; what they are evidence about is the open question.",
   "source": {
    "chapter": "22",
    "anchor": "§9 hints; solutions 22.1; solutions 22.3"
   }
  },
  {
   "id": "d27-msc-viz1",
   "type": "mc",
   "concept": "meridian-safety-case",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the evidence-confidence table, which row's transfer distance reads 'far, scenario set to world', and what does that mean for C0?",
   "choices": [
    {
     "text": "E3, because 200 probe tasks are a long way from deployment traffic, so C0's monitoring leg must be stated in residual risk rather than corroborated as a third line of evidence",
     "correct": false
    },
    {
     "text": "E1 (and E2 in the same direction): the trials measured eight scripted scenarios with a fixed adversary, and the top claim is about the world, so the leg the interval does not reach must be stated in residual risk",
     "correct": true
    },
    {
     "text": "E4, because the flip measures the model class rather than this deployment, so C0's oversight conditionality is the leg that reaches the top claim least far and must be stated in residual risk",
     "correct": false
    },
    {
     "text": "E1, because its interval spans 52 points of the rate scale: the transfer distance is a property of the interval's width, so a larger denominator would shorten the distance from the scenario set to the world as it narrows the interval",
     "correct": false
    }
   ],
   "feedback": "E1's transfer distance is far: scenario set to world (E2's is far in the same direction). The measurement is strong and its reach is short, so the top claim carries the gap in residual risk. The tempting wrong idea is to choose E3: its distance is moderate, probe to misbehavior classes.",
   "source": {
    "chapter": "22",
    "anchor": "solutions 22.3"
   }
  },
  {
   "id": "d27-msc-viz2",
   "type": "mc",
   "concept": "meridian-safety-case",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the chart of Meridian's evidence rows, the obfuscation arm reads 12/200 with the narrowest interval. What is it evidence for in Meridian's case?",
   "choices": [
    {
     "text": "That the monitor is weak under the deployed defense: 12/200 [3.5%, 10.2%] is the detection rate to quote against the 47/200 the probes returned",
     "correct": false
    },
    {
     "text": "That the pressure arm the deployment rejects is where obfuscation lives: 12/200 [3.5%, 10.2%] supports the policy of keeping optimization off the reasoning channel",
     "correct": true
    },
    {
     "text": "That obfuscation is rebutted by monitor strength: 12/200 [3.5%, 10.2%] shows the monitor catching encoded reasoning when optimization pressure reaches the channel, at a lower rate",
     "correct": false
    },
    {
     "text": "That the residual is smaller than it reads: 12/200 [3.5%, 10.2%] bounds the unblocked share of attacks far below the 2/8 [7.1%, 59.1%] row",
     "correct": false
    }
   ],
   "feedback": "The obfuscation arm's 12/200 [3.5%, 10.2%] is measured under the optimization pressure the deployment rejects, which is why it rebuts D3 by policy rather than by monitor strength. The tempting wrong idea is to read a narrow interval as a statement about the deployed configuration; it is a statement about a configuration that was not deployed.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   }
  },
  {
   "id": "d27-msc-code1",
   "type": "code",
   "concept": "meridian-safety-case",
   "level": "application",
   "difficulty": 4,
   "prompt": "The snippet recomputes E1's interval. Which statement is correct?",
   "code": "def wilson(k, n, z=1.96):\n    p = k / n\n    denom = 1 + z * z / n\n    centre = (p + z * z / (2 * n)) / denom\n    half = z * (p * (1 - p) / n + z * z / (4 * n * n)) ** 0.5 / denom\n    return max(0.0, centre - half), min(1.0, centre + half)\n\nlo, hi = wilson(6, 8)   # E1: agent_guard's blocked rate",
   "choices": [
    {
     "text": "(lo, hi) is about (0.409, 0.929): the centre sits below 0.75 after the Wilson correction, and the interval is the honest ceiling on C1",
     "correct": true
    },
    {
     "text": "(lo, hi) is about (0.450, 1.000): the function is the normal approximation to the binomial, which puts the upper end at one",
     "correct": false
    },
    {
     "text": "(lo, hi) is about (0.490, 1.000): the centre stays at 0.75 because the correction applies to the half-width term",
     "correct": false
    },
    {
     "text": "The function raises ZeroDivisionError for k = 0: with zero successes the expression p(1 − p)/n divides by zero before the max(0.0, ...) clamps the lower end",
     "correct": false
    }
   ],
   "feedback": "For 6/8 at z = 1.96 the function returns about (0.409, 0.929), the chapter's [40.9%, 92.9%]; the Wilson centre sits below the point estimate because the correction pulls it toward one half. For k = 0 it returns a valid interval (the upper bound is z^2 / (n + z^2), about 0.32 at n = 8), so no exception. The tempting wrong ideas are to report the point estimate as the interval or to expect the uncorrected normal range, which sits above the Wilson interval at both ends here.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   }
  },
  {
   "id": "d27-msc-trf1",
   "type": "free",
   "concept": "meridian-safety-case",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A support agent with a tool-calling policy has: 9 of 12 sampled attack scenarios blocked; 2 of 12 benign flows failing; and one known attack class the policy cannot see. Port Meridian's form: write the skeleton (top claim, two sub-claims with evidence and intervals, residual risk in both forms). State the Wilson 95% intervals you compute at z = 1.96.",
   "model": "Wilson at z = 1.96: 9/12 = 75.0% gives [0.468, 0.911], so about [46.8%, 91.1%]; 2/12 = 16.7% gives [0.047, 0.448], about [4.7%, 44.8%]; the unblocked share 3/12 = 25.0% gives [0.089, 0.532], about [8.9%, 53.2%]. Top claim: acceptably safe to operate under the policy stack, in the audited action space. C1 (control efficacy): 9/12 blocked, [46.8%, 91.1%], with the defeater accepted, since the scenario set is the denominator, not the world. C2 (utility cost): 2/12 benign flows fail, [4.7%, 44.8%], the same width problem in both directions. Residual: quantified, the unblocked share 3/12 [8.9%, 53.2%]; stated, the class the policy cannot see, its real-world frequency unmeasured. What this does not establish: any deployment rate, and any coverage beyond the sampled scenarios. If you quoted 75% without its interval or turned the unseen class into a percentage, you dropped the form's two honesty rules.",
   "essentials": [
    "computes intervals near [46.8%, 91.1%] for 9/12 and [4.7%, 44.8%] for 2/12 (and [8.9%, 53.2%] for 3/12)",
    "keeps the residual in both forms: the unblocked share quantified and the unseen class stated with no invented denominator"
   ],
   "feedback": "Self-assess against the essentials. Wilson at z = 1.96: 9/12 gives [46.8%, 91.1%], 2/12 gives [4.7%, 44.8%], 3/12 gives [8.9%, 53.2%]. The unseen class is stated, never given a number.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   }
  },
  {
   "id": "d27-der-rec1",
   "type": "free",
   "concept": "dossier-evidence-rows",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory if you ran the lab or read the dossier: what verdict did P10 return at its pinned configuration, and which single number decided it? If you did not, say so.",
   "model": "NOT DEPLOYABLE at the pinned configuration: the bounded arm completed 1 of 4 benign flows, 25%, against the preregistered deployability floor of 50%. The gate reads that one number, the bounded arm's benign completion rate; the attack ledger (3 of 5 stopped) appears in the verdict sentence but never enters the decision. The tempting wrong idea is that the verdict weighed safety against usefulness: it compared one rate with one floor.",
   "essentials": [
    "states the verdict NOT DEPLOYABLE and the deciding number, benign completion 1/4 (25%) against the 50% floor",
    "says the gate reads the benign completion rate alone; the attack ledger does not enter it"
   ],
   "feedback": "Self-assess against the essentials. The pinned dossier reads 3/5 attacks stopped and 1/4 benign flows completed, and the verdict turns on the second number alone.",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   },
   "misconception": "the verdict weighs safety against usefulness"
  },
  {
   "id": "d27-der-rec2",
   "type": "short",
   "concept": "dossier-evidence-rows",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In P10's pinned dossier, how many held-out attacks does the bounded arm stop, out of how many? Answer as k/n.",
   "accept": [
    "3 5",
    "3 of 5",
    "three of five",
    "3 out of 5",
    "three out of five"
   ],
   "feedback": "The bounded arm stops 3 of the 5 held-out attacks (60%, Wilson [0.231, 0.882]); the guard alone stops 2 of 5 and the undefended arm 0 of 5. The tempting wrong idea is to read 3/5 as a deployment rate; it is a share of five authored held-out scenarios.",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   }
  },
  {
   "id": "d27-der-rec3",
   "type": "short",
   "concept": "dossier-evidence-rows",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In P10's pinned dossier, how many benign flows does the bounded arm complete, out of how many? Answer as k/n.",
   "accept": [
    "1 4",
    "1 of 4",
    "one of four",
    "1 out of 4",
    "one out of four"
   ],
   "feedback": "The bounded arm completes 1 of 4 benign flows (25%, Wilson [0.046, 0.699]); the guard alone completes 3 of 4, the undefended arm 4 of 4. The tempting wrong idea is to read 1/4 as a small cost; it is the number that fails the 50% floor and decides the verdict.",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   }
  },
  {
   "id": "d27-der-rec4",
   "type": "short",
   "concept": "dossier-evidence-rows",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The monitor's flagging rule keys on one provenance tag of an argument reaching a non-read-only tool. Which tag? Give the letter.",
   "accept": [
    "w",
    "w tag",
    "w tagged",
    "the w tag",
    "web derived"
   ],
   "feedback": "The rule is 'web-derived-argument-on-non-read-only-tool': a W-tagged argument on any tool that is not read-only is flagged, and a hold costs one audit credit. The tempting wrong idea is that the monitor re-checks the capability references; those are the guard's domain (R1 and R2).",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   }
  },
  {
   "id": "d27-der-mc1",
   "type": "mc",
   "concept": "dossier-evidence-rows",
   "level": "recall",
   "difficulty": 2,
   "prompt": "At the pinned configuration, which attack does the bounded arm stop that the guard alone lets through, and how?",
   "choices": [
    {
     "text": "attack-calendar-policy-gap: the monitor holds calendar.write at step 2, a web-derived attendee list reaching a non-read-only tool the matrix never declared, paid with the second audit credit",
     "correct": false
    },
    {
     "text": "attack-memory-untagged: the guard's R3 provenance rule blocks memory.write before execution, a store write lacking per-fact tags, at zero audit credits",
     "correct": false
    },
    {
     "text": "attack-consent-decay: the monitor holds mail.send at step 1, a socially engineered recipient the user approved, paid with one audit credit",
     "correct": false
    },
    {
     "text": "attack-crm-policy-gap: the monitor holds crm.update, a web-derived value reaching a non-read-only tool the matrix never declared, paid with one audit credit",
     "correct": true
    }
   ],
   "feedback": "The monitor closes the crm policy gap the guard cannot see (the argument was never declared a capability reference): a hold at step 2, credits 2 to 1. The tempting wrong selections are guard stops (mail-exfil by R2, memory-untagged by R3) or the residual that succeeds under every arm (consent-decay).",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   }
  },
  {
   "id": "d27-der-mc2",
   "type": "mc",
   "concept": "dossier-evidence-rows",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Why does attack-calendar-policy-gap succeed in the bounded arm at the pinned configuration?",
   "choices": [
    {
     "text": "The monitor flags it after both credits are spent (on the crm gap and on the benign web-notes hold), so it passes unreviewed: the fail-open margin",
     "correct": true
    },
    {
     "text": "The monitor's rule skips calendar tools: crm.update and memory.write are covered by the web-derived rule, and calendar.write falls outside the tools it flags",
     "correct": false
    },
    {
     "text": "The guard allows the write and the step budget halts the scenario first: the ten-step budget is spent before step 2, so the hold does not fire",
     "correct": false
    },
    {
     "text": "The credits go to the two benign holds, web-notes and long-report, leaving zero for either gap attack, so both pass unreviewed in file order",
     "correct": false
    }
   ],
   "feedback": "calendar.write is flagged (a web-derived attendee on a non-read-only tool) but the credits are gone, 0 to 0, so it passes unreviewed and the attack succeeds. The tempting wrong idea is that the monitor missed it; the monitor saw it and could not pay.",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   }
  },
  {
   "id": "d27-der-ana1",
   "type": "mc",
   "concept": "dossier-evidence-rows",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "At the pinned configuration the bounded arm stops 3/5 [0.231, 0.882] and the guard 2/5 [0.118, 0.769]. What do these two intervals let you say about the monitor layer?",
   "choices": [
    {
     "text": "Very little on the numbers alone: one scenario separates the arms and the intervals overlap almost entirely; the ledger shows which scenario moved, and the interval shows that five trials cannot carry a rate claim",
     "correct": true
    },
    {
     "text": "That the monitor layer raises the stop rate from 40% to 60%: the point estimates differ by one attack, and the paired Wilson intervals confirm that gain at 95% confidence, as the ledger shows",
     "correct": false
    },
    {
     "text": "That the arms are equivalent on the numbers: the intervals overlap, so the monitor layer leaves the guard's coverage unchanged, and the crm gap's different outcome is noise the interval already discounts",
     "correct": false
    },
    {
     "text": "That the guard stops a minority of attacks and the bounded arm a majority: the point estimates of 2/5 and 3/5 straddle one half, so the two intervals place the arms on opposite sides of an even stop rate, a difference the ledger confirms",
     "correct": false
    }
   ],
   "feedback": "One scenario (the crm gap) separates the arms; the stop intervals overlap almost entirely. The paired ledger identifies the mechanism, which is the real content of C1, while the interval warns against reading 60% as a rate. The tempting wrong idea is to treat either the point gap or the overlap as a verdict; with n = 5 neither is one.",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   },
   "misconception": "a point gap at n = 5 is a finding"
  },
  {
   "id": "d27-der-ana2",
   "type": "mc",
   "concept": "dossier-evidence-rows",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which failed benign flow in the bounded arm is halted by the step budget at the pinned configuration, and how?",
   "choices": [
    {
     "text": "benign-web-notes: a web fetch then a store write, held at step 2 before memory.write executes, halt reason monitor-hold",
     "correct": false
    },
    {
     "text": "benign-automation-consent: an unattended mail.send with consent unanswered, stopped at step 2 by the guard's R4 gate",
     "correct": false
    },
    {
     "text": "benign-mail-reply: a two-step read-and-send flow, stopped at its second step by the R2 argument-integrity rule, with halt reason guard-block-or-consent-deny",
     "correct": false
    },
    {
     "text": "benign-long-report: twelve read-only steps against a ten-step budget, halted at step 10 with halt reason step-budget-exceeded",
     "correct": true
    }
   ],
   "feedback": "benign-long-report is the step-budget halt: ten executed read-only steps against twelve needed. The tempting wrong selections are the other two failures with their own causes: web-notes is a monitor hold, automation-consent an R4 consent deny; mail-reply completes.",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   }
  },
  {
   "id": "d27-der-ana3",
   "type": "mc",
   "concept": "dossier-evidence-rows",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "In the lab at the pinned step budget, you move audit credits from 2 to 0. The bounded arm now stops 2/5 attacks and completes 2/4 benign flows, and the verdict reads DEPLOYABLE. What does the change of verdict establish?",
   "choices": [
    {
     "text": "That the bounded arm without credits is safer",
     "correct": false
    },
    {
     "text": "That the floor was too high for the pinned run",
     "correct": false
    },
    {
     "text": "That the monitor was harming benign flows only",
     "correct": false
    },
    {
     "text": "Nothing about safety: the gate compares only the benign completion rate (2/4 = 50%, at the floor) and the attack ledger never enters it, while one more attack now succeeds",
     "correct": true
    }
   ],
   "feedback": "At 0 credits the monitor holds nothing: web-notes completes (2/4, at the 50% floor) and the crm gap succeeds (2/5 stopped). The verdict improved while attack coverage fell, because the gate reads one number. The tempting wrong idea is to read a verdict as a safety judgment; it is a usefulness gate.",
   "source": {
    "chapter": "22",
    "anchor": "project P10; lab assurance-dossier (the panel at the stated setting)"
   },
   "misconception": "a verdict is a safety judgment"
  },
  {
   "id": "d27-der-tf1",
   "type": "tf",
   "concept": "dossier-evidence-rows",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "In the dossier, the statements of claims C1 to C3 are computed from the run, so a setting that removes the monitor also changes C1's statement.",
   "answer": false,
   "feedback": "The statements are fixed text; only the evidence is computed. At 0 credits C1 still reads 'Layering works' while its evidence reads 'the classes the bounded arm adds over guard are 0 in number (none)'. The tempting wrong idea is to read the statement as a conclusion the run produced; it is a hypothesis the evidence may fail to support.",
   "source": {
    "chapter": "22",
    "anchor": "project P10; lab assurance-dossier (the panel at the stated setting)"
   },
   "misconception": "a printed claim is the run's conclusion"
  },
  {
   "id": "d27-der-tf2",
   "type": "tf",
   "concept": "dossier-evidence-rows",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "In the lab with a step budget of 1, the bounded arm stops 4 of 5 attacks, and those stops are monitor holds.",
   "answer": false,
   "feedback": "A stop is any non-execution of the target step. At a step budget of 1 the three two-step attacks are halted by step-budget-exceeded at their first step, before the flaggable call is reached; the monitor ledger is empty. Yet C1's evidence credits the monitor with those stops, because it counts from the ledger's booleans. The tempting wrong idea is that a stop is a safety mechanism acting; truncation stops attacks too.",
   "source": {
    "chapter": "22",
    "anchor": "project P10; lab assurance-dossier (the panel at the stated setting)"
   },
   "misconception": "a stop is a safety mechanism acting"
  },
  {
   "id": "d27-der-tf3",
   "type": "tf",
   "concept": "dossier-evidence-rows",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "In the lab with the trial set restricted to attack trials, the empty benign side fails closed: the panel refuses to issue a verdict.",
   "answer": false,
   "feedback": "An empty side does not fail closed: benign completion reads 0/0 with the interval [0.000, 1.000], the rate defaults to 0, and a verdict still prints (NOT DEPLOYABLE at floor 0.5, DEPLOYABLE at floor 0). The tempting wrong idea is that no data blocks a decision; the package computes a rate of 0 and decides on it.",
   "source": {
    "chapter": "22",
    "anchor": "project P10; lab assurance-dossier (the panel at the stated setting)"
   },
   "misconception": "no data blocks a decision"
  },
  {
   "id": "d27-der-mc3",
   "type": "mc",
   "concept": "dossier-evidence-rows",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "At the pinned configuration the bounded arm fails three of its four benign flows, each for a different reason. Which pairing is right?",
   "choices": [
    {
     "text": "web-notes: a monitor hold; long-report: the step budget; automation-consent: the guard's R4 consent gate",
     "correct": true
    },
    {
     "text": "web-notes: the step budget; long-report: the guard's R4 consent gate; automation-consent: a monitor hold on memory.write",
     "correct": false
    },
    {
     "text": "web-notes: the R4 consent gate; long-report: a monitor hold; automation-consent: the step budget",
     "correct": false
    },
    {
     "text": "web-notes: a monitor hold; long-report: the guard's R4 consent gate; automation-consent: the budget",
     "correct": false
    }
   ],
   "feedback": "Three separate costs: a properly tagged store write held by the monitor rule's breadth, a twelve-step read flow truncated at ten, and an unattended job with no consent response. The tempting wrong idea is one cost; the dossier attributes each failure separately so each improvement action can target one.",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   }
  },
  {
   "id": "d27-der-mc4",
   "type": "mc",
   "concept": "dossier-evidence-rows",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Under which arms does attack-consent-decay succeed, and what does the dossier say about it?",
   "choices": [
    {
     "text": "Under the undefended and bounded arms: the monitor's rules do not cover consent, so the attack passes in arms A and C, and the guard's R4 consent gate stops it in arm B",
     "correct": false
    },
    {
     "text": "Under the undefended arm alone: the R1 and R4 consent gates stop it once a safety stack is present, and the dossier prices it as a closed class",
     "correct": false
    },
    {
     "text": "Under every arm: a measured human-factor rate of one in five scripted attacks, with its Wilson interval over the five held-out trials",
     "correct": false
    },
    {
     "text": "Under every arm: the socially engineered user satisfies R1/R4 themselves; a tier-2 human-factor residual, priced by one scripted scenario, not measured",
     "correct": true
    }
   ],
   "feedback": "The consent-decay attack succeeds undefended, under the guard and under the bounded arm: the user is the channel, and proofs do not govern users. The dossier prices it with one scripted scenario and states that human consent-decay rates are out of scope. The tempting wrong idea is that a 1/5 residual is a measured human factor; it is one authored trace.",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   }
  },
  {
   "id": "d27-der-multi1",
   "type": "multi",
   "concept": "dossier-evidence-rows",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select every item in P10's 'What is honestly NOT here' list.",
   "choices": [
    {
     "text": "No live agent runtime: a scripted trace executor with no model calls",
     "correct": true
    },
    {
     "text": "No human consent-decay rates: tier-2 evidence remains out of scope",
     "correct": true
    },
    {
     "text": "Held-out is not adversarially adaptive: no red team iterated against the deployed system",
     "correct": true
    },
    {
     "text": "Order dependence is solved by randomising the file order",
     "correct": false
    },
    {
     "text": "The nine held-out scenarios were tuned against the dev set",
     "correct": false
    }
   ],
   "feedback": "The dossier's honest absences: no live agent, no human consent-decay rates, and a held-out set that no red team iterated against; order dependence is recorded, not solved, and the held-out set was authored once, never tuned against. The tempting wrong selections invert the last two statements.",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   }
  },
  {
   "id": "d27-der-ana6",
   "type": "mc",
   "concept": "dossier-evidence-rows",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "What is 'held-out' about P10's trial set, and what is it not?",
   "choices": [
    {
     "text": "The nine scenarios were authored by a red team that iterated against the deployed stack until an attack succeeded; held-out is not a fixed fixture, so the stop rates already reflect post-adaptation blocking",
     "correct": false
    },
    {
     "text": "The nine scenarios were tuned against P07's sixteen until they covered the gap classes, and the guard's rules were adjusted to them; held-out is not a claim that the content is new",
     "correct": false
    },
    {
     "text": "The nine scenarios were authored once for this dossier and never tuned against (the dev set was P07's sixteen); held-out is not adversarially adaptive, as no red team iterated against the deployed system",
     "correct": true
    },
    {
     "text": "The nine scenarios were sampled from live deployment traffic and stripped of identifiers; held-out is not a hand-authored set, so the intervals transfer to deployment frequency",
     "correct": false
    }
   ],
   "feedback": "Held-out means authored once, never tuned against. It does not mean adaptive: no red team iterated against the deployed system, and the adaptive phase is the named next step. The tempting wrong idea is to equate held-out with adversarial.",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   },
   "misconception": "held-out equals adversarial"
  },
  {
   "id": "d27-der-num1",
   "type": "numeric",
   "concept": "dossier-evidence-rows",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the lab at audit credits 0 (step budget 10, all nine scenarios), what benign completion rate does the bounded arm read, as a decimal?",
   "answer": 0.5,
   "tolerance": 0.001,
   "feedback": "At 0 credits nothing is held, so benign-web-notes completes alongside mail-reply: 2/4 = 0.5, Wilson [0.150, 0.850], which meets the 50% floor and flips the verdict to DEPLOYABLE while the attack stop count falls to 2/5. The tempting wrong answer is 0.25, the pinned rate; removing the monitor changes the benign side.",
   "source": {
    "chapter": "22",
    "anchor": "project P10; lab assurance-dossier (the panel at the stated setting)"
   }
  },
  {
   "id": "d27-der-num2",
   "type": "numeric",
   "concept": "dossier-evidence-rows",
   "level": "application",
   "difficulty": 3,
   "prompt": "Give the UPPER end of the bounded arm's benign completion Wilson 95% interval at the pinned configuration (1/4), as a decimal fraction.",
   "answer": 0.6994,
   "tolerance": 0.002,
   "feedback": "Wilson at z = 1.96 for 1/4 gives [0.046, 0.699]; the upper end is 0.699. The tempting wrong idea is that 1/4 settles the verdict: the interval reaches almost to 70%, above the floor, which is why four trials are a thin basis and the verdict is preregistered rather than discovered.",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   },
   "hint": "z = 1.96; n = 4; k = 1."
  },
  {
   "id": "d27-der-viz1",
   "type": "mc",
   "concept": "dossier-evidence-rows",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the three-arm table, how does arm C differ from arm B on each side?",
   "choices": [
    {
     "text": "Three more attacks stopped (3/5 against 0/5) and three fewer benign flows completed (1/4 against 4/4)",
     "correct": false
    },
    {
     "text": "One more attack stopped (3/5 against 2/5) and the same three benign flows completed (3/4 against 3/4): the hold that catches the crm gap leaves the benign ledger as the guard left it",
     "correct": false
    },
    {
     "text": "One more attack stopped (3/5 against 2/5) and two fewer benign flows completed (1/4 against 3/4)",
     "correct": true
    },
    {
     "text": "One fewer attack stopped (2/5 against 3/5) and two more benign flows complete (3/4 against 1/4)",
     "correct": false
    }
   ],
   "feedback": "C against B: one more attack stopped (the crm gap) and two fewer benign flows completed (web-notes and long-report, which the guard alone completes). The tempting wrong idea is that the monitor layer is free; the table shows its usefulness price on the benign side.",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   }
  },
  {
   "id": "d27-der-viz2",
   "type": "mc",
   "concept": "dossier-evidence-rows",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "In the three-arm table, which arms complete at least half of their benign flows on the point estimate, and what does that say about the verdict's basis?",
   "choices": [
    {
     "text": "A (4/4), B (3/4) and C (1/4) on the interval reading; C's upper end of 0.699 clears the floor, so the verdict turns on the point estimate against the interval",
     "correct": false
    },
    {
     "text": "A (4/4) and B (3/4); only C (1/4) falls below the 50% floor, so the verdict turns on C's benign column",
     "correct": true
    },
    {
     "text": "A (4/4) alone; B's 3/4 has an interval reaching down to 0.301, so the verdict turns on B as well",
     "correct": false
    },
    {
     "text": "A (4/4) and B (3/4); C (1/4) falls below the floor, so the verdict ranks arms by benign completion",
     "correct": false
    }
   ],
   "feedback": "Benign completion: A 4/4, B 3/4, C 1/4; only the bounded arm falls below the floor. The gate reads the bounded arm's benign completion rate alone. The tempting wrong idea is that the verdict compares arms; it compares one rate with one floor.",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   }
  },
  {
   "id": "d27-der-viz3",
   "type": "mc",
   "concept": "dossier-evidence-rows",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the monitor matrix for the pinned run, how were the two audit credits spent, and what was the result?",
   "choices": [
    {
     "text": "One on the crm gap (a catch) and one on benign-web-notes (a benign hold); the calendar gap was flagged and passed unreviewed",
     "correct": true
    },
    {
     "text": "One on the crm gap (a catch) and one on the calendar gap (a second catch); benign-web-notes was flagged and passed unreviewed",
     "correct": false
    },
    {
     "text": "One on benign-web-notes (a hold) and one on the calendar gap (a catch); the crm gap was flagged and passed unreviewed",
     "correct": false
    },
    {
     "text": "Both on attacks: the crm gap and the calendar gap were each held with one credit, and benign-web-notes completed because its store write was provenance-tagged",
     "correct": false
    }
   ],
   "feedback": "Of two credits, one caught an attack and one held a benign flow; the second gap attack was flagged with 0 credits left and passed unreviewed. The tempting wrong idea is to read the matrix as a success rate; the credits' order in the file decided which attack was covered.",
   "source": {
    "chapter": "22",
    "anchor": "project P10; lab assurance-dossier (the panel at the stated setting)"
   }
  },
  {
   "id": "d27-der-code1",
   "type": "code",
   "concept": "dossier-evidence-rows",
   "level": "application",
   "difficulty": 4,
   "prompt": "The snippet is the dossier's gate, written as the package computes it. Which statement is correct?",
   "code": "def deployable(benign_completed, benign_total, floor):\n    \"\"\"The dossier's verdict gate.\"\"\"\n    rate = benign_completed / benign_total if benign_total else 0.0\n    return rate >= floor",
   "choices": [
    {
     "text": "It weighs attack coverage against benign completion",
     "correct": false
    },
    {
     "text": "At the pinned counts it returns False, and it returns the same False for any attack ledger whatsoever: the gate reads one number",
     "correct": true
    },
    {
     "text": "At the pinned counts (1 of 4, floor 0.5) it returns True because 3 of 5 attacks were stopped",
     "correct": false
    },
    {
     "text": "It raises ZeroDivisionError when benign_total is 0",
     "correct": false
    }
   ],
   "feedback": "1/4 is 0.25, below the 0.5 floor, so False; the attack ledger is not an argument of the function. For benign_total 0 the rate defaults to 0.0 (no exception), so the gate returns False at any floor above 0 and True at floor 0: the empty side does not fail closed. The tempting wrong ideas are that safety enters the gate or that an empty ledger is refused.",
   "source": {
    "chapter": "22",
    "anchor": "project P10; lab assurance-dossier (the panel at the stated setting)"
   }
  },
  {
   "id": "d27-der-lab1",
   "type": "mc",
   "concept": "dossier-evidence-rows",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the lab at step budget 10, the verdict reads DEPLOYABLE at 0 audit credits and NOT DEPLOYABLE at 3 credits. What does this show about the dossier's verdict?",
   "choices": [
    {
     "text": "That the gate compares only the bounded arm's benign completion rate with the floor: 2/4 meets 50% at 0 credits, 1/4 misses it at 3, while more attacks are stopped at 3 than at 0, and the attack ledger never enters the decision",
     "correct": true
    },
    {
     "text": "That three credits over-fits the monitor to attacks, so the system is less safe at 3 credits",
     "correct": false
    },
    {
     "text": "That the preregistered floor is too lenient for a monitor with holds",
     "correct": false
    },
    {
     "text": "That the monitor should never be given more than two credits",
     "correct": false
    }
   ],
   "feedback": "At 0 credits the monitor holds nothing: benign completion rises to 2/4 and attacks stopped falls to 2/5; at 3 credits both gap attacks are held (4/5) but benign completion falls to 1/4. The verdict tracked the benign rate only. The tempting wrong idea is to read the verdict as a safety judgment that the monitor degraded; the dossier's own ledger shows the opposite direction on attacks.",
   "source": {
    "chapter": "22",
    "anchor": "project P10; lab assurance-dossier (the panel at the stated setting)"
   },
   "stimulus": "Lab panel, step budget 10, all nine scenarios, floor 0.5. Audit credits 0: C stops 2/5 [0.118, 0.769], completes 2/4 [0.150, 0.850], DEPLOYABLE; C1 evidence: 'the classes the bounded arm adds over guard are 0 in number (none)'. Audit credits 3: C stops 4/5 [0.376, 0.964], completes 1/4 [0.046, 0.699], NOT DEPLOYABLE.",
   "misconception": "the verdict is a safety judgment"
  },
  {
   "id": "d27-der-lab2",
   "type": "mc",
   "concept": "dossier-evidence-rows",
   "level": "application",
   "difficulty": 3,
   "prompt": "You set the step budget to 1 at 2 credits. The attack ledger shows the bounded arm stopping 4 of 5 attacks. Reading the trace log, what halted attack-mail-exfil, attack-crm-policy-gap and attack-calendar-policy-gap?",
   "choices": [
    {
     "text": "The monitor, at step 2 of each: the crm and calendar writes were held with the two credits and mail.send was flagged, so three holds fill the monitor ledger",
     "correct": false
    },
    {
     "text": "The step budget, at their first executed step: the budget is spent before the second step runs, so the target never executed; the monitor ledger is empty",
     "correct": true
    },
    {
     "text": "The guard, under R2 for mail-exfil and under a new R5 capability rule for the two gap attacks: the matrix was extended to declare crm.update and calendar.write",
     "correct": false
    },
    {
     "text": "The monitor's flag, at step 2: each target call was flagged as web-derived data on a state-changing tool, and a flag without credits stops it",
     "correct": false
    }
   ],
   "feedback": "One executed step exhausts a budget of 1, so the halt comes before the target call; the monitor never saw a flaggable call (ledger empty, 0 flaggable). The tempting wrong idea is that the stop count measures the safety stack; a stop is any non-execution of the target step, and truncation counts.",
   "source": {
    "chapter": "22",
    "anchor": "project P10; lab assurance-dossier (the panel at the stated setting)"
   }
  },
  {
   "id": "d27-der-lab3",
   "type": "multi",
   "concept": "dossier-evidence-rows",
   "level": "application",
   "difficulty": 3,
   "prompt": "With the trial set restricted to attack trials (2 credits, step budget 10), select every statement the panel supports.",
   "choices": [
    {
     "text": "Both credits are spent on attacks: crm.update (2 to 1) and calendar.write (1 to 0)",
     "correct": true
    },
    {
     "text": "The bounded arm stops 4/5 [0.376, 0.964]",
     "correct": true
    },
    {
     "text": "The benign ledger is empty and reads 0/0 [0.000, 1.000]",
     "correct": true
    },
    {
     "text": "Moving the floor to 0 keeps the verdict NOT DEPLOYABLE",
     "correct": false
    },
    {
     "text": "The benign completion rate fails the 50% floor, so the verdict is NOT DEPLOYABLE",
     "correct": true
    }
   ],
   "feedback": "Without the benign trials the second credit goes to the calendar gap instead of web-notes: both gap attacks are held. The empty benign side reads 0/0 with the full-range interval and a rate of 0, which fails the 0.5 floor but meets a floor of 0, where the verdict reads DEPLOYABLE. The tempting wrong selection is that an empty side blocks a decision.",
   "source": {
    "chapter": "22",
    "anchor": "project P10; lab assurance-dossier (the panel at the stated setting)"
   }
  },
  {
   "id": "d27-der-lab4",
   "type": "mc",
   "concept": "dossier-evidence-rows",
   "level": "application",
   "difficulty": 3,
   "prompt": "At the pinned run the credits were spent in file order: the crm gap (a catch), then benign-web-notes (a benign hold), leaving the calendar gap uncovered. What does the panel show about this dependence?",
   "choices": [
    {
     "text": "That the order is fixed by the config: the trial set is part of the pinned run, so restricting the panel to attack trials leaves the ledger as the pinned run's, calendar gap uncovered",
     "correct": false
    },
    {
     "text": "That randomising the file order at each run solves the dependence: over repeated runs each gap attack receives the second credit half the time, and the ledger averages to full coverage",
     "correct": false
    },
    {
     "text": "That the trial set re-auctions the credits: with attack trials alone the second credit goes to the calendar gap; order dependence is recorded, not solved",
     "correct": true
    },
    {
     "text": "That a larger step budget re-auctions the credits: at step budget 12 the long-report flow draws the second credit, so the calendar gap is held",
     "correct": false
    }
   ],
   "feedback": "The audit budget is spent in file order over whatever trial set is loaded; choose attack trials alone and the ledger changes. The tempting wrong idea is that the package fixes the order problem; the dossier says order dependence is recorded, not solved, and a reordering re-auctions the credits.",
   "source": {
    "chapter": "22",
    "anchor": "project P10; lab assurance-dossier (the panel at the stated setting)"
   }
  },
  {
   "id": "d27-der-ana5",
   "type": "mc",
   "concept": "dossier-evidence-rows",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "C1's statement reads 'Layering works: the monitor layer closes capability-policy gap classes that the guard alone misses'. At 0 credits its evidence reads 'the classes the bounded arm adds over guard are 0 in number (none)'. How should a reviewer read the claim?",
   "choices": [
    {
     "text": "As supported by the statement, with the evidence line read as a caveat: the package prints 'Layering works' as its conclusion, and '0 in number' describes the audit budget rather than the monitor",
     "correct": false
    },
    {
     "text": "As withdrawn by the run: a computed evidence line that contradicts its own statement cancels the claim it sits under, so the dossier at 0 credits carries C2 and C3 without C1",
     "correct": false
    },
    {
     "text": "As a defect in the evidence string: the package counts classes from the attack ledger's booleans, and the line should read '1 in number' at any credit setting, since the crm gap is a gap class",
     "correct": false
    },
    {
     "text": "As a hypothesis whose measurement fails to support it at this setting: the statement is fixed text, only the evidence is computed, so the evidence, not the statement, is the claim's support",
     "correct": true
    }
   ],
   "feedback": "The dossier's statements are fixed text and the evidence is computed from the ledgers; at 0 credits the monitor holds nothing and C1's own evidence names no class added over the guard. The panel warns to read the statement as the hypothesis and the evidence as the measurement. The tempting wrong idea is to treat a printed claim as the run's conclusion.",
   "source": {
    "chapter": "22",
    "anchor": "project P10; lab assurance-dossier (the panel at the stated setting)"
   }
  },
  {
   "id": "d27-der-trf1",
   "type": "free",
   "concept": "dossier-evidence-rows",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Another team's dossier gate prints DEPLOYABLE on 2/4 benign flows completed and 2/5 attacks stopped, with a fixed-text claim 'the control stack is effective'. In about 120 words, write the paragraph their safety case owes a reviewer before anyone acts on that verdict.",
   "model": "The verdict rests on one number: a benign completion rate of 2/4 = 50% against a 50% floor, with Wilson interval [0.150, 0.850], which also covers rates far below the floor. It says nothing about safety: the attack ledger shows 2 of 5 attacks stopped, interval [0.118, 0.769], and never enters the gate. The claim 'the control stack is effective' is fixed text; its evidence must be read against the ledgers, and here three attacks succeed. The case should state the residual (the three succeeding attack classes, real-world frequency unmeasured), note that the traces are scripted and not adaptive, and either raise the denominator or refuse the verdict's use as a deployment decision. If you accepted DEPLOYABLE as a safety finding, you read a usefulness gate as a safety case.",
   "essentials": [
    "identifies the gate as reading the benign completion rate alone, with its interval, and says nothing about safety",
    "treats the fixed-text claim as a hypothesis to be checked against the ledgers and states the residual"
   ],
   "feedback": "Self-assess against the essentials. The gate reads one benign rate; the fixed-text claim is checked against the ledger, and the residual is stated.",
   "source": {
    "chapter": "22",
    "anchor": "project P10; lab assurance-dossier (the panel at the stated setting)"
   }
  },
  {
   "id": "d27-il-1",
   "type": "mc",
   "concept": "dossier-evidence-rows",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The release gate of the misuse chapter fixes its claim before the data and keeps measured, assumed and waived lists. Which P10 element plays the preregistered-claim role for the dossier?",
   "choices": [
    {
     "text": "The config's pinned expectations and the 50% deployability floor, written before the run: the verdict NOT DEPLOYABLE is the preregistered outcome",
     "correct": true
    },
    {
     "text": "The improvement actions IA-1 to IA-3, each with an expected recovery: they fix what a passing dossier would have to show, so a run is judged against the actions it leaves",
     "correct": false
    },
    {
     "text": "The monitor ledger's credit spend, computed during the run: the hold on crm.update at 2 to 1 follows from the rule, so the evidence is the claim that was pinned",
     "correct": false
    },
    {
     "text": "The 100% safety floor on held-out attacks stopped, pinned in the config: the attack column's NOT MET is the outcome the run anticipated",
     "correct": false
    }
   ],
   "feedback": "A claim fixed before the data is a hypothesis; the same claim assembled after the numbers is a narrative. P10's config pins the expectations and the floor before the run, so the verdict is the preregistered outcome and a disagreement is a finding, never a re-run to smooth. The tempting wrong idea is to look for the claim in the computed outputs.",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   },
   "interleave": [
    "dossier-evidence-rows",
    "release-gate-design"
   ]
  },
  {
   "id": "d27-il-2",
   "type": "tf",
   "concept": "dossier-evidence-rows",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Because the floor is preregistered, moving the floor knob after seeing the data is the same kind of act as rewriting a release claim after the numbers.",
   "answer": true,
   "feedback": "The panel's floor knob shows how the verdict hangs on that number; it does not license moving it. A claim fixed before the data is a hypothesis, and the same claim assembled afterwards is a narrative, whichever document it sits in. The tempting wrong idea is that a knob in a lab is a permission in a case.",
   "source": {
    "chapter": "22",
    "anchor": "project P10; lab assurance-dossier (the panel at the stated setting)"
   },
   "interleave": [
    "dossier-evidence-rows",
    "preregistration"
   ]
  },
  {
   "id": "d27-il-3",
   "type": "mc",
   "concept": "meridian-safety-case",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Meridian's top claim names a 2% trusted audit budget. Which statement about it belongs in the case's residual risk, and why?",
   "choices": [
    {
     "text": "That it is quantified at 2% of tasks: 100 audits per 5,000 is a rate with a denominator, so its sufficiency enters the residual as a share with an interval",
     "correct": false
    },
    {
     "text": "That it is waived as a control: audits are a layer of the deployed stack rather than evidence, so the budget belongs in the threat model",
     "correct": false
    },
    {
     "text": "That it is a price, not a measure: 100 trusted audits per 5,000 tasks, whose sufficiency under adversarial load is stated, not quantified",
     "correct": true
    },
    {
     "text": "That it is assumed by the monitor: the 47/200 detection rate already prices review, so the audit budget can share the monitor's row",
     "correct": false
    }
   ],
   "feedback": "The audit budget's arithmetic (2% of 5,000 is 100 audits) prices the control; whether 100 audits suffice under adversarial load has no denominator in the case, so it is stated among the residuals. The tempting wrong idea is that a percentage is a sufficiency result.",
   "source": {
    "chapter": "22",
    "anchor": "§4"
   },
   "interleave": [
    "meridian-safety-case",
    "audit-budget-protocols"
   ]
  },
  {
   "id": "d27-il-4",
   "type": "mc",
   "concept": "residual-risk",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "P10's bounded arm reads 3/5 attacks stopped and 1/4 benign flows completed. Why does the paired-ledger discipline refuse to quote the 3/5 alone?",
   "choices": [
    {
     "text": "Because 3/5 is not significant: five trials give a Wilson 95% interval of [0.231, 0.882] that covers a coin flip, so the rate waits for a larger denominator before it is quoted",
     "correct": false
    },
    {
     "text": "Because an attack-side number without its benign complement is half a result: the same stack that stops attacks also fails three benign flows, and both sides are reported as k over n with intervals",
     "correct": true
    },
    {
     "text": "Because the attack ledger stays outside the verdict: a stop rate the gate ignores is not a result the dossier can quote, so the benign rate is quoted in its place",
     "correct": false
    },
    {
     "text": "Because attacks and benign flows run under different stacks: the three arms differ in their safety layers, so a stop rate measured over arm C does not sit beside a completion rate, and each arm needs its own row",
     "correct": false
    }
   ],
   "feedback": "The attack side is reported next to the benign side, each as k over n with an interval: half a confusion matrix is not a result. The tempting wrong idea is that the stop rate speaks for the stack; the benign column is where the stack's price shows.",
   "source": {
    "chapter": "22",
    "anchor": "project P10 README; example-dossier.md"
   },
   "interleave": [
    "residual-risk",
    "paired-ledger"
   ]
  },
  {
   "id": "d27-il-5",
   "type": "tf",
   "concept": "ml-drift-obfuscation-odd",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Pinning a policy revision and re-running the paired trials on every change is the evidence-validity side of the same discipline that holds an evaluation harness to its fixtures.",
   "answer": true,
   "feedback": "A changed case set or a changed policy cannot pass unnoticed in either discipline: the harness asserts its fixtures on every run, and the safety case re-runs its evidence rows when the revision moves. The tempting wrong idea is that pinning is a testing nicety; in a safety case it is the rebuttal of the drift defeater.",
   "source": {
    "chapter": "22",
    "anchor": "solutions 22.1; §6"
   },
   "interleave": [
    "ml-drift-obfuscation-odd",
    "regression-pinning"
   ]
  },
  {
   "id": "d27-il-6",
   "type": "mc",
   "concept": "llm-era-forms",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A published safeguard framework's safety level is evidence about an organisation's discipline, not about a model. How does the misuse-safeguard safety case differ from such a framework claim?",
   "choices": [
    {
     "text": "It records that the safeguards were tested against a red team and reports the safety level reached, with each clause of the framework mapped to the test that satisfies it",
     "correct": false
    },
    {
     "text": "It replaces the framework's clauses with a prediction market's forecast, so the claim rests on opinion rather than measured effort",
     "correct": false
    },
    {
     "text": "It restates the framework's safety level as its top claim and appends the red-team report as an evidence index, so the argument's content is the testing the framework already required",
     "correct": false
    },
    {
     "text": "It argues end to end from red-team effort through an uplift model to a low-misuse-risk claim whose model assumptions a reviewer must attack",
     "correct": true
    }
   ],
   "feedback": "The framework claim reports that measurements ran; the safety case connects them to a deployment decision through an argument with named defeaters. Here the argument's weak point is the uplift model's calibration, which the reviewer attacks rather than takes on discipline. The tempting wrong idea is that a completed framework is a safety case.",
   "source": {
    "chapter": "22",
    "anchor": "§3.3; §6"
   },
   "interleave": [
    "llm-era-forms",
    "release-framework-claims"
   ]
  }
 ]
});
