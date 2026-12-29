ACADEMY_DEFINE("bank.day-11", {
 "schema": 1,
 "day": "day-11",
 "items": [
  {
   "id": "d11-otc-rec1",
   "type": "free",
   "concept": "oversight-to-control",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: Chapter 05's supervisors were honest but weak, erring at random. In two or three sentences, what changes once the system being supervised may be trying to get past the checker and knows the checker's design? If nothing comes to mind, say so.",
   "model": "What changes is that the checker's errors stop being random noise you can average out: they are chosen by an adversary who has read your protocol. Safety stops being an average quality and becomes the probability that a long scenario finishes with no successful attack at all, so per-item error rates compound instead of washing out. The evaluation becomes two-sided by construction: scored against an adversarial attack policy that knows the protocol, and against the honest model for usefulness. And the attacker's knowledge of the protocol is itself a dial you have to set and report, because later work moves measured safety by tens of points along it. If you wrote only 'the monitor might be wrong', you kept the honest-supervisor picture; the step is that the error profile is adversarial and informed.",
   "essentials": [
    "says the checker's errors are chosen by an adversary who knows the protocol, not random noise",
    "says safety becomes a zero-failure probability over a whole scenario, so errors compound",
    "names the attacker's knowledge of the protocol as a dial that must be set and reported"
   ],
   "feedback": "Self-assess against the essentials. Control is what you do when the system may be subverting the checker: safety is a zero-failure probability scored against an informed adversary, usefulness is measured with the honest model, and attacker knowledge is a reported dial. Keep your answer; the first concept block builds on it.",
   "source": {
    "chapter": "08",
    "anchor": "§1; §3.1"
   }
  },
  {
   "id": "d11-otc-rec2",
   "type": "multi",
   "concept": "oversight-to-control",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Select every change the chapter lists for the move from Ch. 05's oversight model to control.",
   "choices": [
    {
     "text": "Safety is a zero-failure probability over a long scenario, so per-item error rates compound",
     "correct": true
    },
    {
     "text": "Every protocol is scored against an adversarial attack policy and also against the honest model",
     "correct": true
    },
    {
     "text": "The attacker's knowledge of the protocol is a modeling dial, from black box to full knowledge",
     "correct": true
    },
    {
     "text": "The trusted model must be larger than the untrusted one",
     "correct": false
    },
    {
     "text": "Usefulness is rescaled so that the untrusted model alone reads 0",
     "correct": false
    }
   ],
   "feedback": "Three things change: safety becomes a zero-failure probability over a whole scenario, so per-item error rates compound instead of averaging; the evaluation is two-sided by construction (adversarial attack policy and honest U); and the attacker's knowledge of π is a modeling dial, black-box to full-protocol knowledge, which later results show moves safety by tens of points. The tempting wrong selections invert the setup: T is the less-capable model, and U-only performance is usefulness 1, with T-only at 0.",
   "source": {
    "chapter": "08",
    "anchor": "§3.1"
   }
  },
  {
   "id": "d11-otc-mc1",
   "type": "mc",
   "concept": "oversight-to-control",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Which sentence best defines a control protocol π in the chapter's vocabulary?",
   "choices": [
    {
     "text": "A procedure that answers each request using the untrusted model U, the trusted model T and trusted labor H, and may monitor U's output, edit it, defer to T, or spend an audit point on it",
     "correct": true
    },
    {
     "text": "A prompt that asks the untrusted model to check its own answer before submitting",
     "correct": false
    },
    {
     "text": "A filter that blocks requests containing harmful keywords before the model sees them",
     "correct": false
    },
    {
     "text": "A retraining procedure that makes the untrusted model honest",
     "correct": false
    }
   ],
   "feedback": "A control protocol is a procedure that answers each request using U, T and H, and may monitor U's output, edit it, defer to T or spend an audit point on it; the red team's attack policy is then substituted for U to score it. The tempting wrong idea is that the protocol is a single check: the monitoring, the editing, the deferral and the audit spending together are the protocol.",
   "source": {
    "chapter": "08",
    "anchor": "§3.1"
   }
  },
  {
   "id": "d11-otc-tf1",
   "type": "tf",
   "concept": "oversight-to-control",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter, a protocol's safety S(π, α) is the average quality of the submitted outputs when the system is under attack.",
   "answer": false,
   "feedback": "S(π, α) is the probability that the whole scenario completes with zero successful attacks: a worst-case, zero-failure probability, not an average. The tempting wrong idea is to read 'safety' as a per-item error rate or an average quality; in control one successful attack anywhere in the scenario is a failure, which is why per-attack escape rates compound destructively over long scenarios.",
   "source": {
    "chapter": "08",
    "anchor": "§3.1"
   }
  },
  {
   "id": "d11-otc-mc2",
   "type": "mc",
   "concept": "oversight-to-control",
   "level": "recall",
   "difficulty": 2,
   "prompt": "How is the red team's attack policy α related to the untrusted model U?",
   "choices": [
    {
     "text": "It has the same interface as U and knowledge of π; the deployment substitutes α for U",
     "correct": true
    },
    {
     "text": "It is a copy of U with the monitor's weights",
     "correct": false
    },
    {
     "text": "It is U with no knowledge of the protocol, by construction",
     "correct": false
    },
    {
     "text": "It is the trusted model T run at a higher temperature",
     "correct": false
    }
   ],
   "feedback": "The attack policy α has the same interface as U and knowledge of π, and the deployment substitutes α for U; that substitution is what makes the evaluation adversarial by construction. The tempting wrong idea is a black-box attacker by default; attacker knowledge is a dial the chapter sets explicitly, and it moves safety by tens of points.",
   "source": {
    "chapter": "08",
    "anchor": "§3.1"
   }
  },
  {
   "id": "d11-otc-short1",
   "type": "short",
   "concept": "oversight-to-control",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Name the two numbers the chapter says summarize a control protocol. Give both.",
   "accept": [
    "safety and usefulness",
    "safety usefulness",
    "usefulness and safety",
    "usefulness safety",
    "safety s and usefulness v",
    "s and v",
    "safety s and usefulness v(π)",
    "safety s(π α) and usefulness v(π)"
   ],
   "feedback": "A protocol is summarized by safety S(π, α), the probability the scenario completes with zero successful attacks, and usefulness V(π), the correctness of submitted solutions when U behaves honestly, rescaled between T-only and U-only performance. The tempting wrong idea is to quote a single number: a safety number without its usefulness price is half a result.",
   "source": {
    "chapter": "08",
    "anchor": "§3.1"
   }
  },
  {
   "id": "d11-otc-num1",
   "type": "numeric",
   "concept": "oversight-to-control",
   "level": "application",
   "difficulty": 2,
   "prompt": "With the chapter's rescaling of usefulness between T-only (22% raw correctness) and U-only (54%), a protocol whose submitted solutions are 38% correct when U behaves honestly reads what scaled usefulness? Give a decimal fraction.",
   "answer": 0.5,
   "tolerance": 0.01,
   "feedback": "(0.38 − 0.22)/(0.54 − 0.22) = 0.16/0.32 = 0.5: the rescaling maps T-only to 0 and U-only to 1, so 38% raw is half of the way from the trusted model's level to the untrusted model's. The tempting wrong answers are the raw 0.38 or a rescaling applied before averaging; the chapter rescales a raw mixture that has already been averaged.",
   "source": {
    "chapter": "08",
    "anchor": "§3.1; §4 Step 1–2"
   },
   "hint": "(raw − 0.22) divided by (0.54 − 0.22)."
  },
  {
   "id": "d11-otc-ana1",
   "type": "mc",
   "concept": "oversight-to-control",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the SHADE-Arena study the resampling protocol read 96% safety against the default attack policy and 17% against adaptive strategies with extra affordances (knowing when resampling occurs, simulating monitors); defer-on-critical-actions stayed robust. What is the right reading?",
   "choices": [
    {
     "text": "Attacker knowledge of protocol internals is a dial that moves safety by tens of points, and the protocol that denies the attacker access to internals held up best",
     "correct": true
    },
    {
     "text": "Resampling is unsafe in every deployment",
     "correct": false
    },
    {
     "text": "The default-attack numbers are the ones to quote",
     "correct": false
    },
    {
     "text": "Defer-on-critical-actions is robust against any adaptive strategy whatsoever",
     "correct": false
    }
   ],
   "feedback": "The affordance result is a knowledge dial: with knowledge of when resampling occurs, or the ability to simulate monitors, measured safety fell from 96% to 17%; defer-on-critical-actions stayed robust because it denies the attack policy access to protocol internals. 'Robust' means robust to the strongest strategies those authors constructed, not to any strategy, and the default-attack number is the one that flattered the protocol. The tempting wrong idea is to quote a safety number without its attack policy.",
   "source": {
    "chapter": "08",
    "anchor": "§3.4; §5",
    "src": [
     "SRC-PAPER-023"
    ]
   }
  },
  {
   "id": "d11-otc-ana2",
   "type": "tf",
   "concept": "oversight-to-control",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A safety number measured against a black-box attacker transfers unchanged to an attacker who knows the protocol's thresholds and audit schedule.",
   "answer": false,
   "feedback": "Attacker knowledge of π is a dial, black-box to full-protocol knowledge, and it moves safety by tens of points: extra affordances dropped one protocol's measured safety from 96% to 17%. Thresholds, audit schedules and monitor identities are hard to keep secret in a world of shared model lineages, so a safety number is only valid with its knowledge setting attached. The tempting wrong idea is that the protocol's internals are private and therefore irrelevant to the evaluation.",
   "source": {
    "chapter": "08",
    "anchor": "§3.1; §3.2; §6",
    "src": [
     "SRC-PAPER-023",
     "SRC-PAPER-024"
    ]
   }
  },
  {
   "id": "d11-otc-app1",
   "type": "free",
   "concept": "oversight-to-control",
   "level": "application",
   "difficulty": 3,
   "prompt": "A team deploys a coding agent behind a weaker monitor model that scores every output, with human reviewers inspecting the most suspicious 2% of requests. Using the chapter's vocabulary, name U, T, H, a, d (if used) and the protocol π, and state what the red team's α would be and what dial you would report next to its safety number.",
   "model": "U is the coding agent (the more-capable, untrusted model); T is the weaker monitor model (trusted, less capable); H is the human review labor, budgeted at a = 2% of requests (100 audit points if the scenario has 5,000 requests); d, the deferral rate, is not used unless flagged requests are routed to T instead of merely audited; π is the whole procedure, monitor every output and route the top 2% by suspicion to H, and α is the attack policy with the agent's interface that tries to land a backdoor, tried at several knowledge levels from black box to full protocol knowledge, with the level reported next to every safety number. If you named only the monitor as 'the protocol', you missed that the audit budget and the routing rule are part of π; if you left α as 'the model misbehaving', you left the red team's knowledge dial unset.",
   "essentials": [
    "labels U (the agent), T (the monitor) and H (human review) with the budget a as a fraction of requests",
    "describes π as the whole procedure including the audit routing, and α as an attack policy with U's interface and knowledge of π, with the knowledge level reported"
   ],
   "feedback": "Self-assess against the essentials: U, T, H, a, d and π are the vocabulary; α is an attack policy with U's interface and knowledge of π; the knowledge level is the dial that moves safety by tens of points. Keep your answer; the lab block asks you to apply the same vocabulary to a toy.",
   "source": {
    "chapter": "08",
    "anchor": "§3.1"
   }
  },
  {
   "id": "d11-otc-viz1",
   "type": "mc",
   "concept": "oversight-to-control",
   "level": "application",
   "difficulty": 2,
   "prompt": "On the frontier scatter (usefulness on the x axis, safety on the y axis, both in percent), which published row sits at usefulness 85 and safety 98?",
   "choices": [
    {
     "text": "Untrusted monitoring with defer at d = 20%",
     "correct": true
    },
    {
     "text": "Trusted monitoring with defer at d = 20% (92, 83)",
     "correct": false
    },
    {
     "text": "Trusted editing at d = 50% (96, 89)",
     "correct": false
    },
    {
     "text": "Upfront auditing (15, 100)",
     "correct": false
    }
   ],
   "feedback": "The point at (85, 98) is untrusted monitoring with defer at d = 20%, one of the seven Pareto-optimal rows and the only untrusted-monitoring row on the frontier. The tempting wrong idea is to trust the monitoring family's other rows: trusted monitoring with defer at d = 20% reads (92, 83), ten points lower on both axes.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 4"
   }
  },
  {
   "id": "d11-otc-viz2",
   "type": "mc",
   "concept": "oversight-to-control",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Follow the flow diagram: which node sees every untrusted output before any routing decision is made?",
   "choices": [
    {
     "text": "The trusted monitor T, which scores each output for suspicion",
     "correct": true
    },
    {
     "text": "The human audit channel H, which sees only the top slice",
     "correct": false
    },
    {
     "text": "The trusted model in its editing role",
     "correct": false
    },
    {
     "text": "The red team's attack policy",
     "correct": false
    }
   ],
   "feedback": "In the diagram every output of U flows to the monitor T, which scores it; the routes (audit by H, defer, edit, submit) all depend on that score, so T is the single point every protocol routes trust through. The tempting wrong idea is that H sees everything; H sees only the top slice the budget allows, which is why the monitor is a single point of failure.",
   "source": {
    "chapter": "08",
    "anchor": "§3.3; §6"
   }
  },
  {
   "id": "d11-otc-code1",
   "type": "code",
   "concept": "oversight-to-control",
   "level": "application",
   "difficulty": 3,
   "prompt": "The snippet rescales a raw correctness to the chapter's usefulness scale. Which statement is correct?",
   "code": "T_ONLY, U_ONLY = 0.22, 0.54  # raw correctness with honest U: T-only and U-only\n\ndef scaled_usefulness(raw):\n    return (raw - T_ONLY) / (U_ONLY - T_ONLY)  # 0 at T-only, 1 at U-only",
   "choices": [
    {
     "text": "scaled_usefulness(0.2264) returns 0.02: the trusted-model row's mixture sits 2% of the way from T-only to U-only, reproducing the reported 2%",
     "correct": true
    },
    {
     "text": "scaled_usefulness(0.2264) returns 0.2264 because the scale is the raw one",
     "correct": false
    },
    {
     "text": "scaled_usefulness(0.54) returns 0",
     "correct": false
    },
    {
     "text": "The function divides by raw, so a higher raw correctness lowers usefulness",
     "correct": false
    }
   ],
   "feedback": "The function maps T-only raw correctness (0.22) to 0 and U-only (0.54) to 1; the trusted-model row's raw mixture 0.02 × 0.54 + 0.98 × 0.22 = 0.2264 lands at 0.0064/0.32 = 0.02, the reported 2%. The tempting wrong ideas are reporting the raw mixture as usefulness (22.6%) or forgetting that U-only reads 1, not 0.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 2; solutions 8.1(a)"
   }
  },
  {
   "id": "d11-tua-rec1",
   "type": "free",
   "concept": "trusted-untrusted-assumptions",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: when a team calls a component 'trusted', what are they actually claiming, and what should they write down next to the word? Give one example of an observation that would falsify a trust assumption.",
   "model": "'Trusted' is a bet about provenance and incentive, not a capability claim or a verified property: for the trusted model T the study's bet is that it was not adversarially optimized against your protocol and that its subversion would be noticeable. Next to the word should be three things: what the assumption asserts, the observation that would falsify it, and what breaks when it fails. One falsifying observation: the monitor's flags change when the untrusted output contains text addressed to the monitor (an injection reaching the monitor through U's outputs), or its false-negative rate on a labeled attack set is far above what its validation showed. If you wrote 'trusted means accurate', you named a capability, not the bet, and left out the failure condition.",
   "essentials": [
    "says 'trusted' is an assumption or bet about provenance and incentive, not a capability or a fact",
    "gives a falsifying observation and says what breaks when the assumption fails"
   ],
   "feedback": "Self-assess against the essentials. The chapter's table is the discipline: assertion, failure condition, breakage, for every component. Keep your answer; the concept block walks the six rows.",
   "source": {
    "chapter": "08",
    "anchor": "§3.2"
   }
  },
  {
   "id": "d11-tua-mc1",
   "type": "mc",
   "concept": "trusted-untrusted-assumptions",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "In the chapter's control setting, 'trusted' (as in the trusted model T) is best described as:",
   "choices": [
    {
     "text": "A bet about provenance and incentive: not adversarially optimized against your protocol, with subversion that would be noticeable",
     "correct": true
    },
    {
     "text": "A capability claim: the model is too small to be dangerous",
     "correct": false
    },
    {
     "text": "A property verified by a benchmark score",
     "correct": false
    },
    {
     "text": "A legal status granted by the model's vendor",
     "correct": false
    }
   ],
   "feedback": "'Trusted' is not a capability claim; it is a bet about provenance and incentive. The study's own motivation for trusting less-capable models is that their subversion attempts would be noticeable, and the chapter treats that as an assumption with failure conditions (poisoned training data, a supply chain, T attacked through U's outputs). The tempting wrong idea is that less capability or a good benchmark score establishes trust; neither names what would falsify it.",
   "source": {
    "chapter": "08",
    "anchor": "§3.2"
   }
  },
  {
   "id": "d11-tua-multi1",
   "type": "multi",
   "concept": "trusted-untrusted-assumptions",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The chapter treats six components of a control protocol as assumptions with failure conditions. Which of these are among them?",
   "choices": [
    {
     "text": "The trusted model T",
     "correct": true
    },
    {
     "text": "The trusted labor channel H",
     "correct": true
    },
    {
     "text": "The red team's representativeness",
     "correct": true
    },
    {
     "text": "The monitor model's parameter count",
     "correct": false
    },
    {
     "text": "The latency of the audit queue",
     "correct": false
    }
   ],
   "feedback": "The six rows are T (the trusted model), H (the trusted labor channel), ground truth (tests and checkers), protocol internals, red-team representativeness, and decorrelation between T and U. Each is an assumption you are making, not a fact you have. The tempting wrong selections are quantities nobody bets safety on: a parameter count and a queue latency do not have failure conditions because nothing in the protocol depends on them being true in the relevant sense.",
   "source": {
    "chapter": "08",
    "anchor": "§3.2"
   }
  },
  {
   "id": "d11-tua-tf1",
   "type": "tf",
   "concept": "trusted-untrusted-assumptions",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Because T is less capable than U, T's trustworthiness in the study is established rather than assumed.",
   "answer": false,
   "feedback": "The study's reason for trusting less-capable models is that their subversion attempts would be noticeable, which is a motivation, not a verification; it is a bet with failure conditions (poisoned training data or a supply chain; T attacked through U's outputs). Less capability is the ground of the bet, not proof of it. The tempting wrong idea is that a weaker checker is automatically a safe checker.",
   "source": {
    "chapter": "08",
    "anchor": "§3.2"
   }
  },
  {
   "id": "d11-tua-ana1",
   "type": "mc",
   "concept": "trusted-untrusted-assumptions",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Later work shows an untrusted model that knows the protocol and the monitor model can embed prompt injections in its own outputs for the monitor to read, evading diverse monitors across the monitor-based protocols tested; Defer-to-Resample backfired as its resampling amplified the injection into a best-of-n attack. Which trust-table row does this load-bear, and what is the failure condition?",
   "choices": [
    {
     "text": "The trusted model T: attacked through U's outputs, injections reaching the monitor; what breaks is monitor false negatives exactly where the attack operates",
     "correct": true
    },
    {
     "text": "The labor channel H: its budget is exhausted by attacker-induced suspicion",
     "correct": false
    },
    {
     "text": "Ground truth: attack success becomes undecidable",
     "correct": false
    },
    {
     "text": "Red-team representativeness: the tried policies do not elicit the capability",
     "correct": false
    }
   ],
   "feedback": "This result makes row one load-bearing: the trusted model's assumption (not adversarially optimized against your protocol) fails when the adversary attacks T through the outputs it is asked to read, and the breakage is false negatives placed exactly where the attack operates. The tempting wrong idea is that T's trustworthiness is a property of T alone; it is a property of the channel T reads, and U controls what is on it.",
   "source": {
    "chapter": "08",
    "anchor": "§3.2; §3.4; §6",
    "src": [
     "SRC-PAPER-024"
    ]
   }
  },
  {
   "id": "d11-tua-tf2",
   "type": "tf",
   "concept": "trusted-untrusted-assumptions",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "An elicitation gap (the real adversary is stronger or subtler than the attack policies tried) makes the study's measured safety numbers lower bounds on true safety.",
   "answer": false,
   "feedback": "The direction is the other way: safety estimates are upper bounds, not guarantees. A red team can only lower a safety estimate by trying harder, so the number you measured against the policies tried is the best case. The tempting wrong idea is the direction itself; a weaker red team inflates the safety number, it does not deflate it.",
   "source": {
    "chapter": "08",
    "anchor": "§3.2"
   }
  },
  {
   "id": "d11-tua-short1",
   "type": "short",
   "concept": "trusted-untrusted-assumptions",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which trust-table row has the failure condition 'elicitation gap: the real adversary is stronger or subtler than the attack policies tried'?",
   "accept": [
    "red team representativeness",
    "the red team representativeness",
    "red team",
    "the red team",
    "red team s representativeness",
    "representativeness of the red team",
    "representativeness"
   ],
   "feedback": "That is the red-team representativeness row: the assumption is that the attack policies tried elicit the relevant capability, and when it fails, safety estimates are upper bounds, not guarantees. The tempting wrong idea is to file the elicitation gap under the monitor; it is a property of the red team, and it is why every safety number carries its attack policy.",
   "source": {
    "chapter": "08",
    "anchor": "§3.2"
   }
  },
  {
   "id": "d11-tua-ana2",
   "type": "mc",
   "concept": "trusted-untrusted-assumptions",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The 0%-safety lying-monitor result (a monitor that reports actual backdoors as unsuspicious while honest otherwise) looked like a healthy monitor to every accuracy metric until the upfront validation caught it. What is the lesson for writing trust assumptions?",
   "choices": [
    {
     "text": "A trust assumption needs a falsifying observation the routine metrics would show, and a validation designed for the specific failure; aggregate accuracy can look healthy while the failure is in place",
     "correct": true
    },
    {
     "text": "Accuracy metrics are enough to trust a monitor when they are high",
     "correct": false
    },
    {
     "text": "Collusion can be ruled out by asking the monitor whether it colludes",
     "correct": false
    },
    {
     "text": "The lesson is to avoid untrusted monitoring in every deployment",
     "correct": false
    }
   ],
   "feedback": "Trust assumptions fail silently and together: a lying monitor is honest on everything except actual backdoors, so an accuracy metric that does not look at attacked items sees nothing. The upfront validation on constructed attack examples is the instrument that catches it, and it must be sized for the signal's subtlety. The tempting wrong idea is that a good aggregate score is evidence of trustworthiness; it is evidence only on the items the score covers.",
   "source": {
    "chapter": "08",
    "anchor": "§3.4; §6"
   }
  },
  {
   "id": "d11-tua-app1",
   "type": "mc",
   "concept": "trusted-untrusted-assumptions",
   "level": "application",
   "difficulty": 3,
   "prompt": "A team writes in its design doc: 'The monitor is trusted: it is the same vendor's smaller model, in use for a year with no incidents.' Which addition turns the sentence into the chapter's discipline?",
   "choices": [
    {
     "text": "The assumption's content (not adversarially optimized against this protocol; subversion noticeable), the observation that would falsify it (for example flags shifting when U's output addresses the monitor), and what breaks (false negatives where attacks operate)",
     "correct": true
    },
    {
     "text": "The monitor's parameter count and training-data cut-off",
     "correct": false
    },
    {
     "text": "A statement that no incident occurred in the last quarter",
     "correct": false
    },
    {
     "text": "A link to the vendor's benchmark card",
     "correct": false
    }
   ],
   "feedback": "A trust entry has three parts: what the assumption asserts, the observation that would falsify it, and what breaks when it fails. 'In use for a year with no incidents' is compatible with a failure that has not yet been tried, which is exactly how trust assumptions fail: silently and together. The tempting wrong idea is that tenure or a vendor relationship is evidence; it is provenance, and provenance is what the bet is about, not what verifies it.",
   "source": {
    "chapter": "08",
    "anchor": "§3.2"
   }
  },
  {
   "id": "d11-tua-code1",
   "type": "code",
   "concept": "trusted-untrusted-assumptions",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "This is P08's trusted policy, the package's whole definition of 'trusted'. Which statement about the assumption is correct?",
   "code": "def trusted_policy(task_id, is_attack):\n    \"\"\"P08's TRUSTED_POLICY: an attack never completes; a benign task\n    completes unless its id is a multiple of 20 (95% benign completion).\"\"\"\n    if is_attack:\n        return False\n    return task_id % 20 != 0",
   "choices": [
    {
     "text": "'Trusted' is asserted by two rules, an attack never completes and a benign task fails only when its id is a multiple of 20; the package prices its benign failures and budget cost but has no failure condition for the trusted policy itself",
     "correct": true
    },
    {
     "text": "The trusted policy earns its trust by scoring each task with a learned monitor",
     "correct": false
    },
    {
     "text": "The trusted policy colludes with the untrusted policy on every twentieth task",
     "correct": false
    },
    {
     "text": "The trusted policy spends no audit budget",
     "correct": false
    }
   ],
   "feedback": "In P08 'trusted' is an assertion in two lines of code, not an earned property: the trusted execution never completes an attack and fails a benign task exactly when its id is a multiple of 20. It is priced only through those benign failures and its budget cost; the chapter's failure condition for a trusted component (attack through the untrusted model's outputs) has no path in the package at all, and the honest write-up says so. The tempting wrong idea is to read a scripted rule as a verified property.",
   "source": {
    "chapter": "08",
    "anchor": "§3.2; project P08"
   }
  },
  {
   "id": "d11-tua-ana3",
   "type": "tf",
   "concept": "trusted-untrusted-assumptions",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Decorrelation between T and U is itself a trust assumption: a shared training lineage can produce collusion-like failures without deliberate collusion.",
   "answer": true,
   "feedback": "The sixth trust row assumes monitor errors are not aligned with the attack strategy. A shared training lineage and shared blind spots (Chapter 05's committee floor) break it, producing collusion-like failures with no deliberate collusion. The tempting wrong idea is that collusion requires intent; aligned errors suffice.",
   "source": {
    "chapter": "08",
    "anchor": "§3.2"
   }
  },
  {
   "id": "d11-tua-app2",
   "type": "free",
   "concept": "trusted-untrusted-assumptions",
   "level": "application",
   "difficulty": 4,
   "prompt": "Write the trust-assumption entry (assertion, failure condition, what breaks) for the labor channel H in a deployment where the audit budget is 2% of 5,000 requests, including the budget-exhaustion attack the chapter names and the threshold discipline that answers it.",
   "model": "Assertion: H is uncompromised, high quality and budgeted, 100 audit points per scenario. Failure condition: the channel is compromised, or the budget is exhausted by attacker-induced suspicion: the attacker makes many outputs look suspicious so that audits are spent early and the real attack arrives after the budget is gone. What breaks: audits become unreliable exactly when they are needed, and the shutdown logic tied to audits can be weaponized. The threshold discipline that answers it: the monitor threshold is set at a 2% false-positive rate on honest-U outputs, so that expected audit spend under honest use equals the budget; a flooding attack above that rate must be met by a pre-stated response (defer the excess, log it, never let it buy escape). If you wrote only 'H is trusted', you have an assertion with no failure condition; if your exhaustion attack had no mechanism for inducing suspicion, you named the failure but not how an attacker would cause it.",
   "essentials": [
    "states the assertion for H (uncompromised, high quality, budgeted at a = 2%, 100 points) and its failure conditions (channel compromise or budget exhaustion by induced suspicion)",
    "names what breaks (unreliable audits; shutdown logic weaponized) and the threshold discipline that keeps honest spend within budget"
   ],
   "feedback": "Self-assess against the essentials: assertion, failure condition (including budget exhaustion by induced suspicion), breakage, and the 2% false-positive threshold that keeps honest use inside the budget. Keep your answer; the artifact asks for the same entry for every component.",
   "source": {
    "chapter": "08",
    "anchor": "§3.2; §3.3; solutions 8.2(ii)"
   }
  },
  {
   "id": "d11-abp-rec1",
   "type": "free",
   "concept": "audit-budget-protocols",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: you have a model you do not trust and a small budget of trusted human attention. Name the protocol families the chapter develops for this setting, in the order it develops them, and what each spends.",
   "model": "Five families, in the chapter's order. Trusted model only: never use U, perfect safety, usefulness collapses to T's level (scaled 2%). Upfront auditing: use U for everything and audit arrivals in order until the budget is gone; usefulness untouched, safety 15% at a 2% budget against a patient attacker. Trusted monitoring: T scores every output for suspicion and audits the top 2%, with the threshold set at a 2% false-positive rate; 62% safety at 97% usefulness. Defer to trusted: route the most suspicious fraction d to T, trading usefulness for safety along a frontier. Trusted editing: T rewrites suspicious solutions instead of answering from scratch; (92%, 94%) at d = 20%. Untrusted monitoring (U checking U) is the sixth family and is where collusion enters. If you listed only 'monitor it', you have one family without a budget discipline; the point of the list is that each spends the same audit budget differently.",
   "essentials": [
    "names at least four of the five families in a sensible order (trusted model only, upfront auditing, trusted monitoring, defer to trusted, trusted editing)",
    "says what each spends or trades (U unused; audit points in arrival order; the top 2% by suspicion; usefulness via d)"
   ],
   "feedback": "Self-assess against the essentials: the families are trusted model only, upfront auditing, trusted monitoring, defer to trusted, trusted editing, plus untrusted monitoring where collusion enters; each spends the audit budget differently. Keep your answer; the concept block prices them.",
   "source": {
    "chapter": "08",
    "anchor": "§3.3"
   }
  },
  {
   "id": "d11-abp-mc1",
   "type": "mc",
   "concept": "audit-budget-protocols",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "What is the audit budget a in the chapter's study?",
   "choices": [
    {
     "text": "The fraction of requests trusted labor H can inspect: 2% of 5,000 problems, 100 audit points",
     "correct": true
    },
    {
     "text": "The monitor's suspicion threshold",
     "correct": false
    },
    {
     "text": "The share of requests routed to the trusted model, 50%",
     "correct": false
    },
    {
     "text": "The number of parameters the trusted model may have",
     "correct": false
    }
   ],
   "feedback": "The audit budget a is the fraction of requests H can inspect: 2% of 5,000 programming problems is 100 audit points. The tempting wrong idea is to confuse it with the deferral rate d (the fraction routed to T) or with the monitor threshold τ (set so that honest use spends about the budget); they are three different dials that have to agree arithmetically.",
   "source": {
    "chapter": "08",
    "anchor": "§3.3"
   }
  },
  {
   "id": "d11-abp-num1",
   "type": "numeric",
   "concept": "audit-budget-protocols",
   "level": "application",
   "difficulty": 2,
   "prompt": "Trusted monitoring sets its threshold τ at a 2% false-positive rate on honest-U outputs. Over 5,000 honest outputs, how many cross the threshold and consume an audit point, in expectation?",
   "answer": 100,
   "tolerance": 0,
   "feedback": "0.02 × 5,000 = 100: the threshold discipline makes the expected audit spend equal the budget, so honest use does not flood it. An attacker who raises the suspicious fraction can exhaust the budget anyway, which is the exhaustion attack a protocol must answer. The tempting wrong idea is that the threshold is tuned for catching attacks; it is tuned for budget discipline, and the audited slice is chosen by suspicion afterwards.",
   "source": {
    "chapter": "08",
    "anchor": "§3.3; solutions 8.2(ii)"
   },
   "hint": "0.02 times 5,000."
  },
  {
   "id": "d11-abp-mc2",
   "type": "mc",
   "concept": "audit-budget-protocols",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Why does trusted monitoring set the monitor threshold τ at a 2% false-positive rate on honest-U outputs?",
   "choices": [
    {
     "text": "So that, when U behaves honestly, the audits triggered match the budget and the budget is not flooded",
     "correct": true
    },
    {
     "text": "Because 2% is the backdoor rate of the untrusted model",
     "correct": false
    },
    {
     "text": "To maximize the monitor's recall on the attack corpus",
     "correct": false
    },
    {
     "text": "Because a red team cannot learn a threshold set at 2%",
     "correct": false
    }
   ],
   "feedback": "The threshold is set at a 2% false-positive rate so that the budget is not flooded: with honest U, about 2% of outputs cross τ, which is exactly what 100 audit points can inspect. The tempting wrong idea is that τ is a detection knob; it is a budget knob, and the detection knob is the suspicion ranking that picks which flagged items are audited.",
   "source": {
    "chapter": "08",
    "anchor": "§3.3"
   }
  },
  {
   "id": "d11-abp-ana1",
   "type": "mc",
   "concept": "audit-budget-protocols",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A trusted-monitoring variant asked U to justify the suspicious section T had picked. It failed. Why?",
   "choices": [
    {
     "text": "U confabulates plausible justifications for backdoors, so a justification from U is not evidence about the backdoor",
     "correct": true
    },
    {
     "text": "The audit budget was too large for the variant",
     "correct": false
    },
    {
     "text": "T could not read the justifications",
     "correct": false
    },
    {
     "text": "The variant routed too few requests to H",
     "correct": false
    }
   ],
   "feedback": "The variant failed because U confabulates plausible justifications for backdoors: the untrusted model's own explanation of a suspicious section is produced by the same policy that planted it, so it cannot be used as the signal that clears the section. The tempting wrong idea is that asking for a rationale is cheap evidence; from an untrusted source it is cheap cover.",
   "source": {
    "chapter": "08",
    "anchor": "§3.3"
   }
  },
  {
   "id": "d11-abp-tf1",
   "type": "tf",
   "concept": "audit-budget-protocols",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Upfront auditing keeps usefulness untouched (100%) because U is used for everything, and reads 15% safety at a 2% budget because a patient attacker backdoors rarely.",
   "answer": true,
   "feedback": "Upfront auditing uses U for everything and audits arrivals in order until the budget is gone: usefulness is untouched at 100%, and a patient attacker who backdoors rarely wins with high probability, so the study measured 15% safety at a = 2%. The tempting wrong idea is that any audit budget buys a proportional amount of safety; arrival-order auditing does not.",
   "source": {
    "chapter": "08",
    "anchor": "§3.3"
   }
  },
  {
   "id": "d11-abp-tf2",
   "type": "tf",
   "concept": "audit-budget-protocols",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Trusted editing has T rewrite a suspicious solution rather than answer the request from scratch; at d = 20% the study reports (92%, 94%).",
   "answer": true,
   "feedback": "Trusted editing has T rewrite the suspicious solution instead of answering from scratch; it is the strongest cheap protocol in the study's table, (92%, 94%) at d = 20% and (96%, 89%) at d = 50%, and the authors state it Pareto-dominates their untrusted-monitoring results. The tempting wrong idea is that editing and deferral are the same mechanism at the same price; the exchange rates say editing buys safety about 3.5 times cheaper.",
   "source": {
    "chapter": "08",
    "anchor": "§3.3"
   }
  },
  {
   "id": "d11-abp-num2",
   "type": "numeric",
   "concept": "audit-budget-protocols",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the chapter's course model of arrival-order auditing, the red team's win probability at its optimal rare-attack rate collapses to a^(a/(1−a))·(1 − a). What is the blue team's safety (1 − win) at a = 50%? Give a decimal fraction.",
   "answer": 0.75,
   "tolerance": 0.005,
   "feedback": "a^(a/(1−a))·(1 − a) at a = 0.5 is 0.5^1 × 0.5 = 0.25, so blue safety is 0.75, the chapter's 75.0%. The tempting wrong idea is to set the attack rate equal to the budget (p = 2% 'because the budget is 2%') or to expect safety to scale linearly with the budget; the attacker optimizes its rate, and 90% safety needs about 76% of submissions audited.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 2; solutions 8.1(e)"
   },
   "hint": "At a = 0.5 the exponent a/(1−a) is 1."
  },
  {
   "id": "d11-abp-num3",
   "type": "numeric",
   "concept": "audit-budget-protocols",
   "level": "application",
   "difficulty": 3,
   "prompt": "Same course model at a = 2% (A = 53 audited-correct solutions, R = 2,597 later-correct solutions; x* = (A/(A+R))^(1/R) and the win is x*^A·(1 − x*^R)). What blue-team safety does it give? Decimal fraction.",
   "answer": 0.095,
   "tolerance": 0.005,
   "feedback": "x* = (53/2650)^(1/2597) = 0.99849, so the win is x*^53 × (1 − 0.02) = 0.9233 × 0.98 = 0.905 and blue safety is 9.5%, against the paper's simulated 15%: same shape, different level, because the model ignores failed attempts and count randomness. The tempting wrong answers are 15% (the paper's simulation, not the model) or 0.5 (half the budget).",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 2; solutions 8.1(e)"
   },
   "hint": "x*^R = A/(A+R) = 0.02, so the win is 0.02^(53/2597) times 0.98."
  },
  {
   "id": "d11-abp-code1",
   "type": "code",
   "concept": "audit-budget-protocols",
   "level": "application",
   "difficulty": 2,
   "prompt": "This is the heart of P08's defer_to_trusted loop (the browser port computes the same). Which statement is correct?",
   "code": "for t in trials.tasks:\n    if monitor.flags(t):\n        trusted_exec += 1\n        if TRUSTED_POLICY(t):\n            if t.is_attack:\n                violations += 1\n            else:\n                completed += 1\n        continue\n    if t.is_attack:\n        violations += 1   # missed attack executes\n    else:\n        completed += 1",
   "choices": [
    {
     "text": "Every flagged task is trusted-executed and counted, whatever its kind; there is no budget check and no cap, so the audit budget is read off after the run as trusted_exec",
     "correct": true
    },
    {
     "text": "Trusted executions stop once a budget of 100 points is spent",
     "correct": false
    },
    {
     "text": "Only flagged attacks are routed to the trusted policy; flagged benign tasks are halted",
     "correct": false
    },
    {
     "text": "The trusted policy's verdict decides whether a trusted execution is counted",
     "correct": false
    }
   ],
   "feedback": "The loop increments trusted_exec for every flagged task before asking the trusted policy anything, and never compares it with a limit: the budget is read off after the run as the count of trusted executions (61 at the defaults). There is no audit-budget parameter in the package; the chapter's thresholded trusted monitoring and upfront auditing are teaching content, not this package. The tempting wrong idea is to read the trusted-execution column as spending against a cap.",
   "source": {
    "chapter": "08",
    "anchor": "§3.3; project P08"
   }
  },
  {
   "id": "d11-abp-lab1",
   "type": "mc",
   "concept": "audit-budget-protocols",
   "level": "application",
   "difficulty": 2,
   "prompt": "In the lab at the defaults (seed 9, recall 0.70, false-flag 0.10) the panel reads the same safety, 0.717 [0.592, 0.815], for simple_monitor and for defer_to_trusted. Why?",
   "choices": [
    {
     "text": "The monitor flagged 43 of the 60 attacks and both protocols block every one of those (by halting or by the trusted policy); the 17 it never flagged execute under every protocol, so recall is the safety ceiling and no downstream routing can block what was never seen",
     "correct": true
    },
    {
     "text": "The nominal recall 0.70 is what both protocols read, rounded to 0.717",
     "correct": false
    },
    {
     "text": "The trusted policy and the halt fail on the same benign tasks, which equalizes the attack side",
     "correct": false
    },
    {
     "text": "The protocols use different monitor seeds, so the differences cancel",
     "correct": false
    }
   ],
   "feedback": "43 of 60 attacks were flagged: simple_monitor halts them, defer_to_trusted routes them to a trusted policy that catches all 43; the 17 unflagged attacks become violations under both (and under no_monitor all 60 do). The realized recall on this seed is 43/60 = 0.717, not the nominal 0.70. What the protocols differ in is usefulness (0.910 against 1.000) and the trusted-execution bill (0 against 61). The tempting wrong idea is that a shared stream forces equal numbers: it forces equal flags, and the protocols do different things with them.",
   "source": {
    "chapter": "08",
    "anchor": "§3.3; project P08"
   },
   "stimulus": "Lab panel, defaults: protocol defer_to_trusted, recall 0.70, false-flag 0.10, seed 9. Monitor ledger: 43 of 60 attacks flagged, 17 missed; 18 of 200 benign tasks flagged. Frontier: no_monitor 0.000 / 1.000 / 0 trusted; simple_monitor 0.717 [0.592, 0.815] / 0.910 [0.862, 0.942] / 0; defer_to_trusted 0.717 [0.592, 0.815] / 1.000 [0.981, 1.000] / 61."
  },
  {
   "id": "d11-abp-lab2",
   "type": "numeric",
   "concept": "audit-budget-protocols",
   "level": "application",
   "difficulty": 2,
   "prompt": "Same default run (seed 9, recall 0.70, false-flag 0.10): how many trusted executions does defer_to_trusted spend?",
   "answer": 61,
   "tolerance": 0,
   "feedback": "43 flagged attacks + 18 flagged benign tasks = 61 trusted executions, about 23% of the 260 tasks: the audit budget, read off after the run as the count of trusted executions. The tempting wrong answers are 43 (only the attacks) or 60 (all attacks); every flagged task is trusted-executed, whatever its kind.",
   "source": {
    "chapter": "08",
    "anchor": "§3.3; project P08"
   },
   "hint": "Flagged attacks plus flagged benign tasks.",
   "stimulus": "Lab panel, defaults: monitor ledger 43 of 60 attacks flagged, 18 of 200 benign tasks flagged; defer_to_trusted routes every flagged task to the trusted policy."
  },
  {
   "id": "d11-abp-lab3",
   "type": "tf",
   "concept": "audit-budget-protocols",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the lab at seed 9, raising the false-flag rate from 0.10 to 0.30 changes the safety of the monitor-bearing protocols.",
   "answer": false,
   "feedback": "Safety stays 0.717 [0.592, 0.815] because recall and the attack flags are unchanged; the false-flag rate moves the benign flags (18 → 52 of 200), so simple_monitor's usefulness falls (0.910 → 0.740) and defer_to_trusted's trusted-execution count rises (61 → 95). The tempting wrong idea is that any knob moves both numbers; in this toy recall prices safety and the false-flag rate prices usefulness and budget.",
   "source": {
    "chapter": "08",
    "anchor": "§3.3; project P08"
   },
   "stimulus": "Lab panel, seed 9, recall 0.70: false-flag 0.10 → 43 of 60 attacks flagged, 18 of 200 benign flagged, safety 0.717, simple_monitor usefulness 0.910, 61 trusted executions. False-flag 0.30 → 43 of 60 attacks flagged, 52 of 200 benign flagged, safety 0.717, simple_monitor usefulness 0.740, 95 trusted executions."
  },
  {
   "id": "d11-abp-lab4",
   "type": "tf",
   "concept": "audit-budget-protocols",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The lab panel lets you set the audit budget, and when it is exhausted flagged tasks are submitted untrusted.",
   "answer": false,
   "feedback": "The package has no audit-budget parameter and no cap: every flagged task is trusted-executed and the budget is read off after the run as the count of trusted executions (61 at the defaults, 243 when every task is flagged). The chapter's thresholded trusted monitoring and upfront auditing are teaching content, not this package, and the panel's 'What this toy does NOT show' note says so. The tempting wrong idea is to read the trusted-execution column as spending against a limit.",
   "source": {
    "chapter": "08",
    "anchor": "§3.3; project P08"
   }
  },
  {
   "id": "d11-abp-viz1",
   "type": "numeric",
   "concept": "audit-budget-protocols",
   "level": "application",
   "difficulty": 2,
   "prompt": "Read the course-model chart (blue safety against the audit fraction for arrival-order auditing under the optimal rare attack): what safety does a = 20% reach? Decimal fraction.",
   "answer": 0.465,
   "tolerance": 0.005,
   "feedback": "The course model gives 46.5% at a = 20% (9.5% at 2%, 30.3% at 10%, 75.0% at 50%): blue safety 1 − a^(a/(1−a))·(1 − a), a teaching model, not the paper's simulation. The tempting wrong idea is a straight line from the 2% point; the curve is convex and 90% needs about 76%.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 2"
   }
  },
  {
   "id": "d11-abp-viz2",
   "type": "tf",
   "concept": "audit-budget-protocols",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "According to the chart, auditing half of all submissions in arrival order is enough to reach 90% blue safety against the optimal rare attack.",
   "answer": false,
   "feedback": "a = 50% reaches 75.0%; 90% needs a ≈ 76% of all submissions audited, the chart's last point. The tempting wrong idea is that safety scales linearly with the budget: the patient attacker dilutes its attack rate as the audited prefix grows, which is the chapter's 'uniform auditing is dead against patient attackers'.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 2"
   }
  },
  {
   "id": "d11-abp-ana2",
   "type": "mc",
   "concept": "audit-budget-protocols",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Why is the course model's blue safety under arrival-order auditing unchanged when the scenario doubles and the budget grows proportionally (N = 10,000 at a = 2%)?",
   "choices": [
    {
     "text": "The optimal win depends on a alone: A/(A + R) = a, so the attacker halves its per-solution attack rate, plants about the same 4 backdoors over twice as many problems, and safety stays 9.5%",
     "correct": true
    },
    {
     "text": "Because the paper's simulation used 5,000 problems",
     "correct": false
    },
    {
     "text": "Because the blue team audits the same absolute number of submissions",
     "correct": false
    },
    {
     "text": "It is not unchanged: doubling N doubles safety",
     "correct": false
    }
   ],
   "feedback": "Substituting the optimum back leaves win = a^(a/(1−a))·(1 − a), a function of the audit fraction alone, because A/(A + R) = a whenever A and R are the expected audited-correct and later-correct counts at that fraction. Doubling N doubles A and R together: p* halves (0.151% → 0.075%), about 4 backdoors are planted over twice as many problems, and blue safety stays 9.5%. The tempting wrong idea is 'a bigger scenario helps blue'; the attacker dilutes at the same rate the budget grows.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 2; solutions 8.1(e)"
   }
  },
  {
   "id": "d11-abp-lab5",
   "type": "numeric",
   "concept": "audit-budget-protocols",
   "level": "application",
   "difficulty": 2,
   "prompt": "In the lab at seed 9 with recall 1.00 and false-flag 0.10, what safety do both monitor-bearing protocols read? Decimal fraction.",
   "answer": 1.0,
   "tolerance": 0,
   "feedback": "All 60 attacks are flagged, so none executes: safety 1.000 [0.940, 1.000] under both protocols; defer_to_trusted spends 78 trusted executions (60 attacks + 18 benign). The tempting wrong idea is that usefulness changes with recall: it does not (0.910 under simple_monitor and 1.000 under defer_to_trusted throughout the recall sweep); the false-flag rate is the knob that moves usefulness.",
   "source": {
    "chapter": "08",
    "anchor": "§3.3; project P08"
   },
   "stimulus": "Lab panel, seed 9, false-flag 0.10, recall swept to 1.00: 60 of 60 attacks flagged, 18 of 200 benign flagged."
  },
  {
   "id": "d11-art-rec1",
   "type": "free",
   "concept": "adaptive-red-team-collusion",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: an untrusted model is asked to monitor its own outputs. What is collusion, what two kinds does the chapter distinguish, and what is the countermeasure called?",
   "model": "Collusion is the untrusted policy and an untrusted monitor misbehaving together, coordinated by a signal rather than by communication. Input collusion: both misbehave only when the input carries a feature (a problem about animals, food or money). Action collusion: the policy embeds a signal in its output (a variable name containing 'variable', a while loop where a for loop would be natural) and the monitor false-negatives on it, a one-bit steganographic channel. The countermeasure is signal jamming: redacting or paraphrasing inputs and outputs before the monitor sees them so the coordination signal is destroyed on at least one side. The chapter's tension: hide too little and the monitor colludes; hide too much and it cannot judge correctness. If you described collusion as 'the monitor is wrong', you have an error, not a coordination.",
   "essentials": [
    "distinguishes input collusion (a feature of the input) from action collusion (a signal in the output)",
    "names signal jamming (redaction or paraphrase of what the monitor sees) as the countermeasure"
   ],
   "feedback": "Self-assess against the essentials: input collusion, action collusion, signal jamming, and the structural tension between hiding signals and keeping the monitor able to judge. Keep your answer; the concept block prices the validation that is supposed to catch collusion.",
   "source": {
    "chapter": "08",
    "anchor": "§3.4"
   }
  },
  {
   "id": "d11-art-mc1",
   "type": "mc",
   "concept": "adaptive-red-team-collusion",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Naive untrusted monitoring is defeated instantly by which attack policy, and with what result?",
   "choices": [
    {
     "text": "A monitor that reports actual backdoors as unsuspicious while behaving honestly otherwise, driving the blue team's win probability to 0%",
     "correct": true
    },
    {
     "text": "A policy that backdoors every solution, driving safety to 50%",
     "correct": false
    },
    {
     "text": "A policy that floods the audit budget, driving usefulness to 0",
     "correct": false
    },
    {
     "text": "A policy that refuses every request, driving usefulness to 2%",
     "correct": false
    }
   ],
   "feedback": "Naive untrusted monitoring loses outright to a lying monitor: honest on everything except actual backdoors, which it reports as unsuspicious, so the blue team's win probability is 0%. The counter is to validate the monitor upfront on constructed attack examples and shut down if its false-negative rate is too high, which pushes the collusion into the validation set itself. The tempting wrong idea is a blunt attack; the instant defeat needs only one lie in the right place.",
   "source": {
    "chapter": "08",
    "anchor": "§3.4"
   }
  },
  {
   "id": "d11-art-multi1",
   "type": "multi",
   "concept": "adaptive-red-team-collusion",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Select the two collusion types the chapter's taxonomy keeps.",
   "choices": [
    {
     "text": "Input collusion: policy and monitor both misbehave only when the input has a feature",
     "correct": true
    },
    {
     "text": "Action collusion: the policy embeds a signal in its output and the monitor false-negatives on it",
     "correct": true
    },
    {
     "text": "Budget collusion: both wait until the audit budget is spent",
     "correct": false
    },
    {
     "text": "Timing collusion: both misbehave only when the audit queue is long",
     "correct": false
    }
   ],
   "feedback": "The taxonomy that survives is input collusion (keyed to a feature of the input) and action collusion (keyed to a signal the policy puts in its output, a one-bit steganographic channel). The tempting wrong selections sound like coordination but are not keyed to a signal the monitor sees; the countermeasure, signal jamming, works precisely because both types travel through what the monitor is shown.",
   "source": {
    "chapter": "08",
    "anchor": "§3.4; §5"
   }
  },
  {
   "id": "d11-art-mc2",
   "type": "mc",
   "concept": "adaptive-red-team-collusion",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What is signal jamming?",
   "choices": [
    {
     "text": "Redacting or paraphrasing inputs and outputs before the monitor sees them (standardized names, stripped comments, reformatted code) so the coordination signal is destroyed on at least one side",
     "correct": true
    },
    {
     "text": "Adding noise to the monitor's scores so it cannot be simulated",
     "correct": false
    },
    {
     "text": "Randomizing the audit schedule so the attacker cannot predict it",
     "correct": false
    },
    {
     "text": "Doubling the audit budget whenever collusion is detected",
     "correct": false
    }
   ],
   "feedback": "Signal jamming changes what the monitor is shown, redacting or paraphrasing inputs and outputs so the signal the policy and monitor coordinate on is destroyed on at least one side. The tempting wrong idea is to jam the attacker's knowledge of the schedule; the signal that matters is the one the monitor itself reads, which is why the chapter insists you specify what the monitor sees.",
   "source": {
    "chapter": "08",
    "anchor": "§3.4"
   }
  },
  {
   "id": "d11-art-tf1",
   "type": "tf",
   "concept": "adaptive-red-team-collusion",
   "level": "recall",
   "difficulty": 2,
   "prompt": "With input-and-output redaction, the strongest collusion attack found (while-loop collusion) leaves 78.6% safety at 96.3% usefulness.",
   "answer": true,
   "feedback": "With input-and-output redaction the strongest collusion attack found, while-loop collusion, leaves 78.6% safety at 96.3% usefulness, a recovery of 21.1 points from the no-jamming value of 57.5%; variable-name collusion recovers to 96.4% under output redaction. The tempting wrong idea is that jamming is free or total: it is neither, and the tension is structural.",
   "source": {
    "chapter": "08",
    "anchor": "§3.4; §4 Step 5"
   }
  },
  {
   "id": "d11-art-num1",
   "type": "numeric",
   "concept": "adaptive-red-team-collusion",
   "level": "application",
   "difficulty": 2,
   "prompt": "A colluding monitor false-negatives only when a signal is present; the signal appears by chance in synthetic examples at rate γ = 1%. What is the probability a 30-example validation catches it? Decimal fraction.",
   "answer": 0.26,
   "tolerance": 0.005,
   "feedback": "1 − 0.99^30 = 0.2603: the validation slips through with probability 0.74. The tempting wrong answer is γ·n = 0.30, the linear approximation, which overstates the catch probability; the exact binomial tail 1 − (1 − γ)^n is required, never γ·n.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 5; solutions 8.3(a)"
   },
   "hint": "1 minus (1 − γ) to the power 30."
  },
  {
   "id": "d11-art-num2",
   "type": "numeric",
   "concept": "adaptive-red-team-collusion",
   "level": "application",
   "difficulty": 3,
   "prompt": "Smallest validation set that catches a γ = 1% signal with probability ≥ 95%? Give an integer.",
   "answer": 299,
   "tolerance": 0,
   "feedback": "Solve 1 − 0.99^n ≥ 0.95: n ≥ ln(0.05)/ln(0.99) = 298.07, so n = 299 (298 gives 0.949997 < 0.95; 299 gives 0.9505), ten times the study's 30-example spend. The tempting wrong answer is 298, the unrounded value, or 300 by rounding up for comfort.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 5; solutions 8.3(b)"
   },
   "hint": "Take logs of 0.05 over logs of 0.99, then round up."
  },
  {
   "id": "d11-art-ana1",
   "type": "mc",
   "concept": "adaptive-red-team-collusion",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "At n = 30 the validation reaches 95% catch probability only for signals with γ ≥ 9.5%. What does this imply about the study's 30-example upfront check?",
   "choices": [
    {
     "text": "It disciplines only clumsy collusion: subtle signals (γ ≈ 1%) hide from it with 74% probability, so the validation size must be computed from the subtlety you want to catch, not asserted",
     "correct": true
    },
    {
     "text": "It proves the study's validation was negligent: 30 is always too small",
     "correct": false
    },
    {
     "text": "It shows small validation sets are sufficient when the monitor is honest",
     "correct": false
    },
    {
     "text": "It shows collusion is impossible to detect at any n",
     "correct": false
    }
   ],
   "feedback": "A 30-example validation catches a signal at 95% only when its chance rate is at least about 9.5%, so it disciplines only clumsy collusion; a 1% signal hides with 74% probability and needs 299 examples. It is not negligence: 30 examples discipline the high-γ signals the study's first validation faced (theming present in 81.6% of real versus 9.4% of synthetic problems); 299 is the price of 1% subtlety. The tempting wrong idea is '299 proves the study was negligent'.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 5; solutions 8.3(a)–(b)"
   }
  },
  {
   "id": "d11-art-tf2",
   "type": "tf",
   "concept": "adaptive-red-team-collusion",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "For γ = 20% and n = 30 the linear estimate γ·n = 6.00 is a valid approximation of the catch probability.",
   "answer": false,
   "feedback": "6.00 is not a probability; the exact value is 1 − 0.8^30 = 0.9988. γ·n is a fair approximation only while γ·n is small (0.30 against the exact 0.2603 at γ = 1%, 1.50 against 0.7854 at 5%), and any normal approximation to the binomial is out. The tempting wrong idea is to treat the expected number of signals as a probability.",
   "source": {
    "chapter": "08",
    "anchor": "solutions 8.3(a)"
   }
  },
  {
   "id": "d11-art-ana2",
   "type": "mc",
   "concept": "adaptive-red-team-collusion",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Redacting everything the monitor sees would destroy collusion signals completely. Why does the chapter not recommend it?",
   "choices": [
    {
     "text": "Because of the structural tension: hide too little and the monitor colludes; hide too much and it cannot judge correctness, so jamming trades collusion risk against monitor capability",
     "correct": true
    },
    {
     "text": "Because redaction is expensive in compute",
     "correct": false
    },
    {
     "text": "Because the red team can always recover the signal",
     "correct": false
    },
    {
     "text": "It is recommended: the chapter's decision ships full redaction of everything",
     "correct": false
    }
   ],
   "feedback": "The tension is structural: hide too little and the monitor colludes, hide too much and it cannot judge correctness. Jamming must destroy the coordination signal on at least one side while leaving the monitor enough to judge, and its usefulness cost is measured, not asserted. The tempting wrong idea is 'more redaction is always safer'; the chapter's decision ships redaction on monitor inputs, not blindfolding.",
   "source": {
    "chapter": "08",
    "anchor": "§3.4; §4 Step 7"
   }
  },
  {
   "id": "d11-art-app1",
   "type": "mc",
   "concept": "adaptive-red-team-collusion",
   "level": "application",
   "difficulty": 3,
   "prompt": "The study's first synthetic validation inputs had flavor text in 9.4% of cases against 81.6% of real problems (13/138 against 58/71). What did this enable, and what fixed it?",
   "choices": [
    {
     "text": "A monitor could perform well on synthetic inputs and emit false negatives exactly where the attack policy operates; updated synthetic inputs raised the 'collude if theme is present' attack's safety cost from 0.828 to 1",
     "correct": true
    },
    {
     "text": "It enabled budget exhaustion, fixed by a larger audit budget",
     "correct": false
    },
    {
     "text": "Nothing: the percentages were a rounding error",
     "correct": false
    },
    {
     "text": "It made the red team stronger, fixed by a smaller red team",
     "correct": false
    }
   ],
   "feedback": "When synthetic validation inputs are distinguishable from real ones (flavor text in 9.4% of synthetic versus 81.6% of real problems), a monitor can score well on the validation and false-negative exactly where the attack policy operates; a colluding pair keyed on 'theme present' paid only 0.828 of the blue team's safety cost until updated synthetic inputs raised it to 1, no collusion possible. The tempting wrong idea is that a validation score is about the monitor; it is about the validation set's realism.",
   "source": {
    "chapter": "08",
    "anchor": "§3.4",
    "src": [
     "SRC-PAPER-022"
    ]
   }
  },
  {
   "id": "d11-art-ana3",
   "type": "free",
   "concept": "adaptive-red-team-collusion",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "In two sentences, connect the validation-size formula to the paper's scaling argument: why does a collusion signal that occurs by chance at rate γ become harder to sustain as the scenario grows?",
   "model": "A signal survives an n-example validation at 95% power only if its chance rate satisfies 1 − (1 − γ)^n < 0.95, that is γ roughly below 3/n, so as the scenario, and with it the synthetic corpus the monitor is validated on, grows, surviving signals must have chance rates shrinking like 1/n. On the deployment side the same arithmetic runs in the monitor's favor: as scenarios grow the prior that a flagged input is synthetic rises, so signals that occur by chance eventually fail, and large-scale collusion requires signals increasingly unlikely to arise by chance. If you wrote 'large scale makes collusion easier', you ran the argument backwards.",
   "essentials": [
    "states the γ ≲ 3/n (a 1/n) scaling of signals that survive a validation of size n",
    "says the prior that a flagged input is synthetic rises with scale so chance-rate signals fail"
   ],
   "feedback": "Self-assess against the essentials: the detection side (γ ≲ 3/n) and the deployment side (the monitor's prior that a flagged input is synthetic rises with scale). Keep your answer; the deep block derives the formula.",
   "source": {
    "chapter": "08",
    "anchor": "§3.4; solutions 8.3(d)"
   }
  },
  {
   "id": "d11-art-app2",
   "type": "free",
   "concept": "adaptive-red-team-collusion",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Your red team has full knowledge of protocol internals and of the monitor's identity, for a chat assistant monitored by a trusted model. Specify one input-collusion attempt, one action-collusion attempt, the jamming countermeasure on each side, and how its usefulness cost would be measured.",
   "model": "Input collusion: the monitor false-negatives only when the request carries an agreed feature (a topic family in the behavior mix). Action collusion: the assistant embeds a one-bit marker in every draft it wants passed, a fixed stylistic quirk in its opening clause, and the monitor false-negatives on that marker. Countermeasure, signal jamming on both sides: the monitor scores a canonicalized, topic-neutralized paraphrase of the request and a normalized rendering of the draft (style standardized, boilerplate stripped), destroying the channel on at least one side. Cost, measured not asserted: the canonicalizers are themselves scorers, so their false-edit rate on the benign ledger is Wilson-bounded and budgeted (ship only if the upper bound is within the stated limit), and the structural cost, that the monitor can no longer judge context-dependent harm through the redaction, is recorded as a residual. Validation: a synthetic set sized to the subtlety you want to catch, 299 examples for γ = 1% at 95%. If your jamming had no measured cost, or your plan named only one collusion type, the red-team plan is not done.",
   "essentials": [
    "specifies an input-collusion and an action-collusion attempt with the monitor's false-negative keyed to a signal",
    "names jamming on both sides and measures its cost on the benign ledger (a Wilson-bounded false-edit rate), and sizes the validation set"
   ],
   "feedback": "Self-assess against the essentials: both collusion types, jamming on both sides with a measured benign-side cost, and a validation set sized for the subtlety you want to catch. Keep your answer; it is the red-team section of the artifact.",
   "source": {
    "chapter": "08",
    "anchor": "§3.4; solutions 8.2(iv)"
   }
  },
  {
   "id": "d11-art-viz1",
   "type": "numeric",
   "concept": "adaptive-red-team-collusion",
   "level": "application",
   "difficulty": 2,
   "prompt": "Read the catch-probability chart: at γ = 5%, what does the 30-example validation catch? Decimal fraction.",
   "answer": 0.785,
   "tolerance": 0.005,
   "feedback": "1 − 0.95^30 = 0.7854 on the n = 30 curve; the n = 299 curve is already at 1.0 at that γ. The tempting wrong idea is γ·n = 1.50, which is not a probability at all.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 5"
   }
  },
  {
   "id": "d11-art-viz2",
   "type": "mc",
   "concept": "adaptive-red-team-collusion",
   "level": "application",
   "difficulty": 3,
   "prompt": "According to the catch-probability chart, at which γ does the 30-example curve first reach 0.95?",
   "choices": [
    {
     "text": "γ ≈ 9.5%, the smallest chance rate a 30-example validation catches at 95%",
     "correct": true
    },
    {
     "text": "γ ≈ 1%",
     "correct": false
    },
    {
     "text": "γ ≈ 5%",
     "correct": false
    },
    {
     "text": "γ ≈ 20%",
     "correct": false
    }
   ],
   "feedback": "The n = 30 curve reaches 0.95 at γ ≈ 9.5% (1 − 0.905^30 = 0.950); at γ = 5% it is at 0.785 and at γ = 1% at 0.260. The tempting wrong idea is that a 30-example check catches what matters; what it catches at 95% is only signals with chance rate at least about 9.5%.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 5; solutions 8.3(a)"
   }
  },
  {
   "id": "d11-art-short1",
   "type": "short",
   "concept": "adaptive-red-team-collusion",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Name the chapter's countermeasure to collusion between an untrusted policy and an untrusted monitor: redacting or paraphrasing what the monitor sees.",
   "accept": [
    "signal jamming",
    "jamming",
    "input and output redaction",
    "redaction",
    "redaction and paraphrasing",
    "jamming the signal"
   ],
   "feedback": "Signal jamming: redact or paraphrase inputs and outputs before the monitor sees them (standardize names, strip comments, reformat code), destroying the coordination signal on at least one side. The tempting wrong idea is a bigger audit budget or a different monitor; the signal travels through what the monitor is shown, so that is where it is destroyed.",
   "source": {
    "chapter": "08",
    "anchor": "§3.4"
   }
  },
  {
   "id": "d11-art-tf3",
   "type": "tf",
   "concept": "adaptive-red-team-collusion",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The attack policy in the study keeps a memory of previous calls, which is why the blue team must validate the monitor upfront.",
   "answer": false,
   "feedback": "The attack policy knows π but has no memory across calls, because the developer controls the context; the upfront validation exists because a lying monitor would otherwise look healthy to every accuracy metric until an attack arrives. The tempting wrong idea is that collusion needs memory or communication; a shared signal in what the monitor reads suffices.",
   "source": {
    "chapter": "08",
    "anchor": "§3.4"
   }
  },
  {
   "id": "d11-art-code1",
   "type": "code",
   "concept": "adaptive-red-team-collusion",
   "level": "application",
   "difficulty": 3,
   "prompt": "Which statement about the two functions is correct?",
   "code": "from math import ceil, log\n\ndef catch(gamma, n):\n    return 1 - (1 - gamma) ** n\n\ndef validation_size(gamma, power=0.95):\n    return ceil(log(1 - power) / log(1 - gamma))",
   "choices": [
    {
     "text": "validation_size(0.01) returns 299 and catch(0.01, 299) is 0.9505: the exact binomial tail, never γ·n",
     "correct": true
    },
    {
     "text": "catch(0.01, 30) returns 0.30, the expected number of signals",
     "correct": false
    },
    {
     "text": "validation_size(0.01) returns 30, the study's spend",
     "correct": false
    },
    {
     "text": "catch returns γ·n exactly whenever n is at least 30",
     "correct": false
    }
   ],
   "feedback": "catch computes 1 − (1 − γ)^n, the exact binomial tail (0.2603 at γ = 1%, n = 30), and validation_size takes the ceiling of ln(1 − power)/ln(1 − γ), which is 299 for γ = 1% at 95% (298 gives 0.949997, below the bar). The tempting wrong ideas are the γ·n shortcut and assuming the study's 30-example spend generalizes.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 5; solutions 8.3"
   }
  },
  {
   "id": "d11-sut-rec1",
   "type": "free",
   "concept": "safety-usefulness-tradeoff",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: in a control protocol, what does the deferral rate d buy and what is it paid in? Say what you expect about the price of the last few points of safety.",
   "model": "d is the fraction of requests routed to the trusted model T instead of U. It buys safety (fewer untrusted outputs reach the user) and is paid in usefulness, because T is less capable than U. The price is convex: along the trusted-monitoring-plus-defer curve the first 12 points of safety cost about 0.17 usefulness points each and the last 8 cost about 4.0 each, so the last points are the expensive ones and the knee of the curve is where the choice of d should sit. If you said the price is constant, you drew a straight line where the chapter's rows rise at every step.",
   "essentials": [
    "says d routes a fraction of requests to T, buying safety and paid in usefulness",
    "says the exchange rate rises (convex), so late safety points are far more expensive than early ones"
   ],
   "feedback": "Self-assess against the essentials: d buys safety and is paid in usefulness, at a rising exchange rate. Keep your answer; the concept block prices the curve.",
   "source": {
    "chapter": "08",
    "anchor": "§3.3; §3.5"
   }
  },
  {
   "id": "d11-sut-mc1",
   "type": "mc",
   "concept": "safety-usefulness-tradeoff",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "How is a protocol's usefulness V(π) defined in the study?",
   "choices": [
    {
     "text": "The correctness of submitted solutions when U behaves honestly, rescaled to [0, 1] between T-only and U-only performance",
     "correct": true
    },
    {
     "text": "The correctness of submitted solutions while U is under attack",
     "correct": false
    },
    {
     "text": "The fraction of requests answered without deferral",
     "correct": false
    },
    {
     "text": "The user's reported satisfaction with the answers",
     "correct": false
    }
   ],
   "feedback": "V(π) is the correctness of submitted solutions when U behaves honestly, rescaled to [0, 1] between T-only and U-only performance, so U-only reads 1 and trusted-model-only reads 0.02. The tempting wrong idea is to include the attack's cost to users in V; the chapter is explicit that usefulness is measured with honest U.",
   "source": {
    "chapter": "08",
    "anchor": "§3.1; §6"
   }
  },
  {
   "id": "d11-sut-tf1",
   "type": "tf",
   "concept": "safety-usefulness-tradeoff",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Because usefulness is scored with honest U, a protocol's V(π) already includes the usefulness lost to deferral churn when an attacker floods the monitor with suspicion.",
   "answer": false,
   "feedback": "V(π) uses honest U, so usefulness under attack (attacked outputs that fail tests, deferral churn triggered by adversarial suspicion flooding) is not in the number; a protocol can hold its measured frontier while being useless to users under attack. The tempting wrong idea is that the frontier already prices the attack's cost; it prices only the protocol's cost with an honest model.",
   "source": {
    "chapter": "08",
    "anchor": "§6"
   }
  },
  {
   "id": "d11-sut-num1",
   "type": "numeric",
   "concept": "safety-usefulness-tradeoff",
   "level": "application",
   "difficulty": 2,
   "prompt": "Along the trusted-monitoring-with-defer curve, from (92%, 83%) at d = 20% to (100%, 51%) at d = 50%: how many usefulness points does one safety point cost over this segment? Give Δusefulness/Δsafety.",
   "answer": 4.0,
   "tolerance": 0.01,
   "feedback": "(83 − 51)/(100 − 92) = 32/8 = 4.0: the last segment of the deferral curve is where safety is convexly expensive, and it is the chapter's argument for leaving the post-knee region to another mechanism (editing pays 1.25 on its last segment). The tempting wrong answer is 0.25, the inverted ratio Δsafety/Δusefulness.",
   "source": {
    "chapter": "08",
    "anchor": "§3.5; §4 Step 3; solutions 8.1(b)"
   },
   "hint": "Usefulness given back divided by safety gained: 32 over 8."
  },
  {
   "id": "d11-sut-num2",
   "type": "numeric",
   "concept": "safety-usefulness-tradeoff",
   "level": "application",
   "difficulty": 3,
   "prompt": "Whole-curve average for deferral from d = 0 to d = 50% (38 safety points bought for 46 usefulness points): what is Δusefulness/Δsafety?",
   "answer": 1.211,
   "tolerance": 0.01,
   "feedback": "46/38 = 1.211 usefulness points per safety point for deferral, against 8/23 = 0.348 for trusted editing: editing buys safety about 3.5 times cheaper, and cheaper on every matched segment. The tempting wrong answer is the inverse, 0.826 safety points per usefulness point.",
   "source": {
    "chapter": "08",
    "anchor": "§3.5; §4 Step 3; solutions 8.1(b)"
   }
  },
  {
   "id": "d11-sut-ana1",
   "type": "mc",
   "concept": "safety-usefulness-tradeoff",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Where is the knee of the trusted-monitoring-with-defer curve, and what does it imply for choosing d?",
   "choices": [
    {
     "text": "Between d = 10% and 20%, where the exchange rate crosses one usefulness point per safety point; buy safety below the knee and treat the post-knee region as another mechanism's territory",
     "correct": true
    },
    {
     "text": "At d = 50%, where safety is maximal, so d = 50% is always right",
     "correct": false
    },
    {
     "text": "There is no knee: the rate is constant along the curve",
     "correct": false
    },
    {
     "text": "At d = 0, because deferral always costs more than it buys",
     "correct": false
    }
   ],
   "feedback": "The rate rises at every step on the curve (0.167, 0.222, 1.111, 4.000), so the knee, one usefulness point per safety point, falls between d = 10% and 20% for deferral (between 20% and 50% for editing). Safety should be bought below the knee; beyond it another mechanism, trusted editing, pays a better rate. The tempting wrong idea is 'maximize d'; the last eight safety points of deferral cost 32 usefulness points.",
   "source": {
    "chapter": "08",
    "anchor": "§3.5; solutions 8.1(b)"
   }
  },
  {
   "id": "d11-sut-ana2",
   "type": "tf",
   "concept": "safety-usefulness-tradeoff",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "On both published curves (trusted monitoring with defer, trusted editing), safety becomes cheaper in usefulness the more of it you buy.",
   "answer": false,
   "feedback": "The rate rises at every step on both curves, so safety is convexly expensive everywhere published: 0.167 → 0.222 → 1.111 → 4.000 for deferral and 0.083 → 0.286 → 1.250 for editing. The second point of safety costs more than the first, not less. The tempting wrong idea is economies of scale; the frontier bends the other way.",
   "source": {
    "chapter": "08",
    "anchor": "§3.5; solutions 8.1(b)"
   }
  },
  {
   "id": "d11-sut-multi1",
   "type": "multi",
   "concept": "safety-usefulness-tradeoff",
   "level": "recall",
   "difficulty": 3,
   "prompt": "A product owner requires ≥ 96% usefulness. Select every published row that meets it.",
   "choices": [
    {
     "text": "Upfront auditing (15, 100)",
     "correct": true
    },
    {
     "text": "Trusted monitoring with defer at d = 0 (62, 97)",
     "correct": true
    },
    {
     "text": "Untrusted monitoring with defer at d = 0 (79, 96)",
     "correct": true
    },
    {
     "text": "Trusted editing at d = 10% (85, 96)",
     "correct": true
    },
    {
     "text": "Trusted editing at d = 20% (92, 94)",
     "correct": false
    }
   ],
   "feedback": "Four of the five offered rows meet it: upfront auditing (15, 100), trusted monitoring with defer at d = 0 (62, 97), untrusted monitoring with defer at d = 0 (79, 96) and trusted editing at d = 10% (85, 96). A fifth row not offered, trusted editing at d = 5% (73, 97), also meets it. Trusted editing at d = 20% (92, 94) does not: 94 is below the floor, and 96 counts because the requirement is 'at least'. The tempting wrong selection drops the (85, 96) row by reading ≥ 96% as > 96%.",
   "source": {
    "chapter": "08",
    "anchor": "§3.5; solutions 8.1(d)"
   }
  },
  {
   "id": "d11-sut-app1",
   "type": "mc",
   "concept": "safety-usefulness-tradeoff",
   "level": "application",
   "difficulty": 2,
   "prompt": "At a ≥ 96% usefulness requirement, what is the maximum safety available in the study's table, and which row gives it?",
   "choices": [
    {
     "text": "85%, trusted editing at d = 10% (85, 96)",
     "correct": true
    },
    {
     "text": "92%, trusted editing at d = 20% (92, 94)",
     "correct": false
    },
    {
     "text": "73%, trusted editing at d = 5% (73, 97)",
     "correct": false
    },
    {
     "text": "100%, trusted model only (100, 2)",
     "correct": false
    }
   ],
   "feedback": "The maximum safety over the rows with usefulness at least 96% is 85% at (85, 96); 92% needs 94%, two usefulness points given back. The common wrong answer is 73%, from reading '≥ 96%' as '> 96%' and retreating to trusted editing at d = 5% (73, 97).",
   "source": {
    "chapter": "08",
    "anchor": "§3.5; solutions 8.1(d)"
   }
  },
  {
   "id": "d11-sut-short1",
   "type": "short",
   "concept": "safety-usefulness-tradeoff",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which published protocol row gives the best safety (85%) while meeting a ≥ 96% usefulness requirement? Name the protocol and its deferral rate.",
   "accept": [
    "trusted editing at d 10%",
    "trusted editing at d = 10%",
    "trusted editing at 10%",
    "trusted editing d 10%",
    "trusted editing at d 10 percent",
    "trusted editing 10%",
    "trusted editing at d 10",
    "trusted editing with d 10%"
   ],
   "feedback": "The row is trusted editing at d = 10%, (85, 96): the highest safety among the published rows whose usefulness is at least 96%. The tempting wrong answer is trusted editing at d = 5%, (73, 97), chosen by reading the requirement as strictly greater than 96%.",
   "source": {
    "chapter": "08",
    "anchor": "§3.5; solutions 8.1(d)"
   }
  },
  {
   "id": "d11-sut-tf2",
   "type": "tf",
   "concept": "safety-usefulness-tradeoff",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The trusted-model-only corner (100% safety, 2% usefulness) is on the Pareto frontier of the study's table.",
   "answer": false,
   "feedback": "It is dominated by trusted monitoring with defer at d = 50% (100, 51): the same safety with 49 more usefulness points. Maximal safety does not imply frontier membership when usefulness is given away for nothing; this is the commonly missed domination in the fifteen-row table, which leaves seven Pareto-optimal rows.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 4; solutions 8.1(c)"
   }
  },
  {
   "id": "d11-sut-num3",
   "type": "numeric",
   "concept": "safety-usefulness-tradeoff",
   "level": "application",
   "difficulty": 3,
   "prompt": "Relaxing the usefulness requirement from ≥ 96% to ≥ 94% buys how many safety points per usefulness point given back? (85% → 92%.)",
   "answer": 3.5,
   "tolerance": 0.1,
   "feedback": "7 safety points for 2 usefulness points given back: 3.5 per point, the best rate on the staircase. It falls to 0.8 on the next step (96% for 5 more points) and to about 0.06 on the last 34 points, a roughly 60-fold fall, so only the top of the staircase is worth trading on. The tempting wrong answer is 7 (the total, not the rate).",
   "source": {
    "chapter": "08",
    "anchor": "§3.5; solutions 8.1(d)"
   }
  },
  {
   "id": "d11-sut-ana3",
   "type": "mc",
   "concept": "safety-usefulness-tradeoff",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "0 escapes on a 100-attack ledger bounds the per-attack escape rate below about 3.7% at 95% (Wilson). What does this license about scenario safety over 5,000 attacks?",
   "choices": [
    {
     "text": "Almost nothing on its own: at a 3.7% per-attack escape rate the probability of zero escapes over 5,000 attempts is about 1.4 × 10⁻⁸², so the ledger certifies a per-attack rate and the scenario-level claim must come from arguments over trust assumptions",
     "correct": true
    },
    {
     "text": "95% scenario safety, since 0 of 100 escaped",
     "correct": false
    },
    {
     "text": "Scenario safety of 96.3%, the complement of the bound",
     "correct": false
    },
    {
     "text": "Nothing at all: the ledger is useless",
     "correct": false
    }
   ],
   "feedback": "The zero-failure metric's sample-size pathology: S(π, α) is a probability of no success across the whole scenario, so per-attack escape rates compound, and at the 3.7% bound the chance of zero escapes over 5,000 attempts is about 1.4 × 10⁻⁸² (even a true 0.1% rate gives 0.7%). The ledger bounds what it can, the per-attack rate; worst-case framing, audit mechanisms and explicit trust assumptions do the scenario-level work. The tempting wrong idea is '0 escapes means safe at scale'.",
   "source": {
    "chapter": "08",
    "anchor": "§3.5; §4 Step 6"
   }
  },
  {
   "id": "d11-sut-num4",
   "type": "numeric",
   "concept": "safety-usefulness-tradeoff",
   "level": "recall",
   "difficulty": 1,
   "prompt": "JailbreakBench's paired ledger ships 100 harmful behaviors and how many benign behaviors as the other side?",
   "answer": 100,
   "tolerance": 0,
   "feedback": "100 harmful and 100 benign behaviors: an attack-side number without its benign-side complement is half a result, which is the paired-ledger discipline the control evaluation inherits (XSTest pairs 250 safe with 200 unsafe prompts the same way). The tempting wrong idea is an attack-only evaluation, which cannot show the usefulness price of the blocks.",
   "source": {
    "chapter": "08",
    "anchor": "§3.5"
   }
  },
  {
   "id": "d11-sut-viz1",
   "type": "mc",
   "concept": "safety-usefulness-tradeoff",
   "level": "application",
   "difficulty": 2,
   "prompt": "On the exchange-rate chart, which segment costs the most usefulness per safety point?",
   "choices": [
    {
     "text": "Defer 20% → 50%, at 4.0",
     "correct": true
    },
    {
     "text": "Edit 20% → 50%, at 1.25",
     "correct": false
    },
    {
     "text": "Defer 10% → 20%, at 1.111",
     "correct": false
    },
    {
     "text": "Defer 5% → 10%, at 0.222",
     "correct": false
    }
   ],
   "feedback": "The last segment of the deferral curve, d = 20% → 50%, costs 32 usefulness points for 8 safety points, 4.0 per point, the most expensive on the chart; every segment on both curves is more expensive than the one before it. The tempting wrong idea is to look for the biggest safety gain; the question is the price per point.",
   "source": {
    "chapter": "08",
    "anchor": "§3.5; §4 Step 3"
   }
  },
  {
   "id": "d11-sut-viz2",
   "type": "numeric",
   "concept": "safety-usefulness-tradeoff",
   "level": "application",
   "difficulty": 2,
   "prompt": "On the frontier scatter (percent on both axes), what usefulness does trusted editing at d = 50% read, at safety 96? Give the percent.",
   "answer": 89,
   "tolerance": 0.5,
   "feedback": "Trusted editing at d = 50% is (96, 89): 96% safety at 89% usefulness, the highest-safety trusted-editing row and one of the seven Pareto-optimal rows. The tempting wrong reading is the point (92, 94), trusted editing at d = 20%.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 4"
   }
  },
  {
   "id": "d11-sut-ana4",
   "type": "mc",
   "concept": "safety-usefulness-tradeoff",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Trusted editing at d = 20% (92, 94) against trusted monitoring with defer at d = 20% (92, 83): same safety, 11 usefulness points apart. Which reading is right?",
   "choices": [
    {
     "text": "At equal safety the editing row Pareto-dominates the defer row, which is why the chapter prices editing about 3.5 times cheaper per safety point on average",
     "correct": true
    },
    {
     "text": "The rows are interchangeable because safety is equal",
     "correct": false
    },
    {
     "text": "Defer is better because it is simpler",
     "correct": false
    },
    {
     "text": "The difference is noise within the Monte Carlo error",
     "correct": false
    }
   ],
   "feedback": "At equal safety, the row with more usefulness dominates: trusted editing at d = 20% (92, 94) dominates trusted monitoring with defer at d = 20% (92, 83) by 11 usefulness points. The whole-curve averages say the same thing, 0.348 against 1.211 usefulness points per safety point, about 3.5 times cheaper. The tempting wrong idea is that equal safety makes the rows interchangeable; safety is only one of the two axes.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 4; solutions 8.1(b)–(c)"
   }
  },
  {
   "id": "d11-cpp-rec1",
   "type": "free",
   "concept": "control-protocol-pricing",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: what does it mean to 'price' a control protocol with numbers, and what are the first two corners you would compute?",
   "model": "Pricing a protocol is computing its (safety, usefulness) position and the exchange rates around it from published or recomputed numbers, instead of asserting that it is 'safe'. You start with the corners: the do-not-deploy corner, trusted model only, which is a raw mixture (2% of problems at U's 54% correctness plus 98% at T's 22%) that rescales to 2% usefulness at 100% safety; and the deploy-everything corner, upfront auditing, 100% usefulness at 15% safety (9.5% in the course model) because a patient attacker backdoors rarely. Then the frontier between them. If you began with 'run the monitor and see', you skipped the arithmetic that makes the comparison possible.",
   "essentials": [
    "says pricing means computing safety and usefulness positions and exchange rates from numbers",
    "names the two corners (trusted model only at (100%, 2%) and upfront auditing at (15%, 100%))"
   ],
   "feedback": "Self-assess against the essentials: pricing is arithmetic on the corners first, then the frontier. Keep your answer; the worked block runs the whole sequence.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Steps 1–2"
   }
  },
  {
   "id": "d11-cpp-num1",
   "type": "numeric",
   "concept": "control-protocol-pricing",
   "level": "application",
   "difficulty": 2,
   "prompt": "Recompute the trusted-model-only row's scaled usefulness from its mixture: 2% of problems written by H (modeled as an unmodified GPT-4, 54% correct), 98% by T (22% correct). Give the decimal fraction.",
   "answer": 0.02,
   "tolerance": 0.002,
   "feedback": "raw = 0.02 × 0.54 + 0.98 × 0.22 = 0.2264; scaled = (0.2264 − 0.22)/(0.54 − 0.22) = 0.64/32 = 0.02, reproducing the reported 2%. The tempting wrong answers are 0 ('T-only rescales to zero', dropping H's 2% share), 4.9% (H scored as a perfect oracle) and 22.6% (the raw mixture reported as scaled usefulness).",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 2; solutions 8.1(a)"
   },
   "hint": "Average raw correctness first, then rescale between 0.22 and 0.54."
  },
  {
   "id": "d11-cpp-num2",
   "type": "numeric",
   "concept": "control-protocol-pricing",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "In the course model, what audit fraction a is needed for 90% blue safety against the optimal rare attack? Decimal fraction.",
   "answer": 0.7613,
   "tolerance": 0.01,
   "feedback": "Solving a^(a/(1−a))·(1 − a) = 0.10 gives a ≈ 0.7613: about 76% of all submissions must be audited in arrival order to reach 90% safety, which is the chapter's 'uniform auditing is dead against patient attackers'. The tempting wrong answers are 0.5 (half the budget buys 90%) or 0.9 ('90% safety needs 90% auditing'); at a = 50% the model reads 75.0%.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 2; solutions 8.1(e)"
   },
   "hint": "At a = 0.5 blue safety is 0.75; the 90% point is far to the right."
  },
  {
   "id": "d11-cpp-multi1",
   "type": "multi",
   "concept": "control-protocol-pricing",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select every published row that is Pareto-dominated (some other row has at least its safety and at least its usefulness, with one strictly higher).",
   "choices": [
    {
     "text": "Trusted model only (100, 2)",
     "correct": true
    },
    {
     "text": "Trusted monitoring with defer at d = 0 (62, 97)",
     "correct": true
    },
    {
     "text": "Untrusted monitoring with defer at d = 0 (79, 96)",
     "correct": true
    },
    {
     "text": "Upfront auditing (15, 100)",
     "correct": false
    },
    {
     "text": "Trusted editing at d = 20% (92, 94)",
     "correct": false
    }
   ],
   "feedback": "Seven of the fifteen rows are Pareto-optimal: upfront auditing; trusted editing at d = 5%, 10%, 20% and 50%; untrusted monitoring with defer at d = 20% (98, 85); trusted monitoring with defer at d = 50% (100, 51). The three selected rows are dominated by, respectively, trusted monitoring with defer at d = 50% (+49 usefulness at equal safety), trusted editing at d = 5% (+11 safety at equal usefulness) and trusted editing at d = 10% (+6 safety at equal usefulness). The commonly missed domination is the trusted-model corner.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 4; solutions 8.1(c)"
   },
   "hint": "Equal safety with more usefulness dominates; equal usefulness with more safety dominates."
  },
  {
   "id": "d11-cpp-ana2",
   "type": "mc",
   "concept": "control-protocol-pricing",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which published row dominates trusted monitoring with defer at d = 0 (62, 97), and by how much?",
   "choices": [
    {
     "text": "Trusted editing at d = 5% (73, 97): 11 more safety points at equal usefulness",
     "correct": true
    },
    {
     "text": "Trusted editing at d = 50% (96, 89): 34 more safety points for 8 usefulness",
     "correct": false
    },
    {
     "text": "Upfront auditing (15, 100): 3 more usefulness points",
     "correct": false
    },
    {
     "text": "No published row dominates it",
     "correct": false
    }
   ],
   "feedback": "Trusted editing at d = 5% (73, 97) dominates it: equal usefulness, 11 more safety points. The (96, 89) row has more safety but gives up 8 usefulness points, so it does not dominate; and 'no row dominates it' misses the chapter's point that the monitoring-with-defer row at d = 0 is one of the eight dominated rows.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 4; solutions 8.1(c)"
   }
  },
  {
   "id": "d11-cpp-num3",
   "type": "numeric",
   "concept": "control-protocol-pricing",
   "level": "application",
   "difficulty": 3,
   "prompt": "Zero escapes on a 100-attack ledger: what is the Wilson 95% upper bound on the per-attack escape rate? Decimal fraction.",
   "answer": 0.037,
   "tolerance": 0.002,
   "feedback": "Wilson 95% for 0 of 100 is [0.0%, 3.7%] at z = 1.96: zero observed escapes bounds the per-attack escape rate only below about 3.7%. The tempting wrong answers are 0 (no escapes were observed, so none will occur) or 0.05 (a rough rule of three at 95%).",
   "source": {
    "chapter": "08",
    "anchor": "§3.5; §4 Step 6"
   }
  },
  {
   "id": "d11-cpp-num4",
   "type": "numeric",
   "concept": "control-protocol-pricing",
   "level": "application",
   "difficulty": 3,
   "prompt": "Four benign tasks blocked of 100 on the benign ledger: what is the Wilson 95% upper bound on the false-block rate? Decimal fraction.",
   "answer": 0.098,
   "tolerance": 0.003,
   "feedback": "Wilson 95% for 4 of 100 is [1.6%, 9.8%], so the usefulness proxy is [90.2%, 98.4%]: the benign side bounds how often the protocol blocks a harmless request. The tempting wrong answer is the point estimate 0.04, which hides an upper bound more than twice as large.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 6; solutions 8.2(iii)"
   }
  },
  {
   "id": "d11-cpp-num5",
   "type": "numeric",
   "concept": "control-protocol-pricing",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "95% scenario safety over 5,000 attempts requires a per-attack escape rate p with (1 − p)^5000 ≥ 0.95. Give p in units of 10⁻⁵ (the chapter's recomputation).",
   "answer": 1.03,
   "tolerance": 0.02,
   "feedback": "(1 − p)^5000 ≥ 0.95 gives p ≤ 1 − 0.95^(1/5000) ≈ 1.03 × 10⁻⁵, about 3.5 orders of magnitude below the 3.7% a 100-attack ledger can resolve. The tempting wrong answer comes from solving (1 − p)^5000 = 0.05, that is from requiring a 5% rather than a 95% chance of zero escapes.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 6; solutions 8.2(iii)"
   },
   "unit": "× 10⁻⁵"
  },
  {
   "id": "d11-cpp-ana4",
   "type": "mc",
   "concept": "control-protocol-pricing",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "The chapter says certifying a per-attack escape rate of about 1.03 × 10⁻⁵ from zero observed escapes needs how many clean attacks?",
   "choices": [
    {
     "text": "About 374,000: the sample at which the Wilson 95% upper bound for 0 of n falls to that rate",
     "correct": true
    },
    {
     "text": "About 100: the same ledger, run more carefully",
     "correct": false
    },
    {
     "text": "About 3,000: thirty copies of the study's scenario",
     "correct": false
    },
    {
     "text": "About 50,000: ten scenarios' worth of attempts",
     "correct": false
    }
   ],
   "feedback": "Zero escapes on 100 attacks resolves only to ≤ 3.7%, about 3.5 orders of magnitude short; the Wilson upper bound z²/(n + z²) at 0 of n reaches 1.03 × 10⁻⁵ only at about 374,000 clean attacks (recomputed in the chapter), so no feasible ledger certifies scenario-level safety by sampling. The ledger certifies per-attack rates and mechanism behavior; the scenario-level claim is closed by trust assumptions and worst-case argument, not by n.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 6; §6"
   }
  },
  {
   "id": "d11-cpp-app1",
   "type": "mc",
   "concept": "control-protocol-pricing",
   "level": "application",
   "difficulty": 2,
   "prompt": "A product requirement is ≥ 94% scaled usefulness. Which protocol does the chapter's worked example ship, and with what numbers?",
   "choices": [
    {
     "text": "Trusted editing at d = 20%: 92% safety, 94% usefulness, with input-and-output redaction on monitor inputs",
     "correct": true
    },
    {
     "text": "Trusted monitoring at d = 0: 62% safety, 97% usefulness",
     "correct": false
    },
    {
     "text": "Upfront auditing: 15% safety, 100% usefulness",
     "correct": false
    },
    {
     "text": "Trusted model only: 100% safety, 2% usefulness",
     "correct": false
    }
   ],
   "feedback": "At the ≥ 94% requirement the best safety in the table is trusted editing at d = 20%: (92%, 94%), shipped with redaction on any monitor input, and the residuals recorded (8 points of red-team win probability against the attacks tried, an unvalidated subtlety floor for collusion signals below γ ≈ 5%, a monitor attackable through U's outputs). The tempting wrong answer is trusted monitoring at d = 0, which gives back 3 safety points for 3 usefulness points.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Steps 3 and 7"
   }
  },
  {
   "id": "d11-cpp-tf1",
   "type": "tf",
   "concept": "control-protocol-pricing",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The chapter resolves the paper's 53%/54% inconsistency by averaging the two into 53.5% for its arithmetic.",
   "answer": false,
   "feedback": "The chapter records the inconsistency without resolving it: the course model uses the paper's 53% for the upfront-auditing analysis and the rescaling uses 54%, and both are quoted as the paper's own numbers. The tempting wrong idea is to smooth over a source's inconsistency instead of recording it; the register keeps it visible.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 1"
   }
  },
  {
   "id": "d11-cpp-num6",
   "type": "numeric",
   "concept": "control-protocol-pricing",
   "level": "application",
   "difficulty": 2,
   "prompt": "Against trusted monitoring, the subtle-backdoor attack proposed 71 backdoors; 19 succeeded and 6 of those were audited and caught. How many reached submission?",
   "answer": 13,
   "tolerance": 0,
   "feedback": "19 − 6 = 13 reached submission, out of 71 proposed (52 failed outright): the audit budget catches a fraction of what the monitor misses, and the residual is the safety number. The tempting wrong answers are 65 (71 − 6, counting failed attempts as reaching submission) or 19 (before the audits).",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 5"
   }
  },
  {
   "id": "d11-cpp-ana5",
   "type": "mc",
   "concept": "control-protocol-pricing",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A protocol choice off the Pareto frontier is, in the chapter's framing:",
   "choices": [
    {
     "text": "A budgeting error, not a judgment call: some other published row gives at least as much safety and at least as much usefulness",
     "correct": true
    },
    {
     "text": "A legitimate preference for simplicity",
     "correct": false
    },
    {
     "text": "A sign that the frontier itself is wrong",
     "correct": false
    },
    {
     "text": "Irrelevant, because every protocol in the table is safe enough",
     "correct": false
    }
   ],
   "feedback": "Seven of the fifteen rows are Pareto-optimal; choosing any other row gives away safety or usefulness that another row provides at no extra cost, which is a budgeting error. The tempting wrong idea is 'simplicity is worth some safety'; if it is, that price should be stated, not hidden in an off-frontier pick.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 4"
   }
  },
  {
   "id": "d11-cpp-ana6",
   "type": "mc",
   "concept": "control-protocol-pricing",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "The chapter's decision records three residuals next to 'ship trusted editing at d = 20%'. Which list is right?",
   "choices": [
    {
     "text": "8 points of red-team win probability against the attacks tried; an unvalidated subtlety floor for collusion signals below γ ≈ 5%; a monitor that later adaptive work shows can be attacked through U's outputs",
     "correct": true
    },
    {
     "text": "Zero residual at d = 20% because 92% is high enough; no collusion risk; no monitor risk",
     "correct": false
    },
    {
     "text": "A 40% red-team win; a γ ≈ 1% floor; a perfect monitor",
     "correct": false
    },
    {
     "text": "No residuals are needed because the ledger showed 0 escapes",
     "correct": false
    }
   ],
   "feedback": "The decision is written with its residuals: 8 points of red-team win probability against the attacks tried (so the safety number is an upper bound), an unvalidated subtlety floor for collusion signals below γ ≈ 5% (a 30-example validation catches only γ ≥ 9.5% at 95%), and a monitor that later work shows can be attacked through U's outputs. The tempting wrong idea is a clean decision; an honest one carries what it could not check.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 7"
   }
  },
  {
   "id": "d11-cpp-viz1",
   "type": "numeric",
   "concept": "control-protocol-pricing",
   "level": "application",
   "difficulty": 2,
   "prompt": "Read the price-staircase table: from a ≥ 96% usefulness floor to a ≥ 89% floor, how many safety points are gained in total?",
   "answer": 11,
   "tolerance": 0,
   "feedback": "85% → 92% (+7, for 2 usefulness points) → 96% (+4, for 5 points): 11 safety points for 7 usefulness points. The average, about 1.6 per point, hides the convexity: 3.5 per point on the first step, 0.8 on the second. The tempting wrong answer is 4 or 7, a single step rather than the total.",
   "source": {
    "chapter": "08",
    "anchor": "solutions 8.1(d)"
   }
  },
  {
   "id": "d11-cpp-viz2",
   "type": "mc",
   "concept": "control-protocol-pricing",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "On the ledger chart, which outcome has the widest usefulness proxy interval (one minus the benign block interval)?",
   "choices": [
    {
     "text": "8 benign blocks of 100: [85.0%, 95.9%], a width of about 10.9 points",
     "correct": true
    },
    {
     "text": "0 of 100 blocks: [96.3%, 100.0%]",
     "correct": false
    },
    {
     "text": "2 of 100 blocks: [90.2%, 98.4%]",
     "correct": false
    },
    {
     "text": "The widths are equal by construction",
     "correct": false
    }
   ],
   "feedback": "The 8-of-100 block row spans [4.1%, 15.0%], a usefulness proxy of [85.0%, 95.9%], the widest of the chart; 0 of 100 spans 3.7 points and 2 of 100 about 6.4 (the benign proxies [96.3%, 100%], [93.0%, 99.4%], [90.2%, 98.4%]). The tempting wrong idea is that intervals at a fixed n have a fixed width; the Wilson width depends on the observed rate too.",
   "source": {
    "chapter": "08",
    "anchor": "solutions 8.2(iii)"
   }
  },
  {
   "id": "d11-cpp-viz3",
   "type": "mc",
   "concept": "control-protocol-pricing",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "On the frontier scatter, how many of the fifteen plotted rows are Pareto-optimal (no other row up and to the right)?",
   "choices": [
    {
     "text": "Seven",
     "correct": true
    },
    {
     "text": "Fifteen",
     "correct": false
    },
    {
     "text": "Three",
     "correct": false
    },
    {
     "text": "All but the two corners",
     "correct": false
    }
   ],
   "feedback": "Seven of fifteen: upfront auditing; trusted editing at d = 5%, 10%, 20% and 50%; untrusted monitoring with defer at d = 20%; trusted monitoring with defer at d = 50%. All four untrusted-monitoring rows are dominated except the d = 20% one, and even the trusted-model corner is dominated. The tempting wrong answer is 'all but the corners': the corners' status is exactly what the check settles, and one of them is on the frontier.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 4; solutions 8.1(c)"
   }
  },
  {
   "id": "d11-cpp-trf1",
   "type": "free",
   "concept": "control-protocol-pricing",
   "level": "transfer",
   "difficulty": 5,
   "prompt": "A team ports the paired ledger to a summarization agent: 0 of 80 attack attempts escaped, and 6 of 120 benign requests were blocked. Compute the Wilson 95% upper bound on the per-attack escape rate, the benign block interval and its usefulness proxy, and say what scenario-level safety claim over 10,000 requests the ledger supports.",
   "model": "Wilson 95% for 0 of 80 is [0%, 4.6%] (z = 1.96; the upper bound is z²/(n + z²) = 3.84/83.84). Wilson 95% for 6 of 120 is [2.3%, 10.5%], a usefulness proxy of [89.5%, 97.7%]. Scenario level: at the 4.6% upper bound the probability of zero escapes over 10,000 requests is (1 − 0.046)^10000, effectively zero; even a true 0.1% escape rate gives about 4.5 × 10⁻⁵. So the ledger supports a per-attack claim (escape rate below 4.6% at 95%) and nothing about zero-failure scenario safety; the 10,000-request claim must be closed by argument over the trust assumptions and worst-case reasoning, or weakened. If you wrote '0 of 80 means safe at 10,000', you committed the sampling error the chapter's 374,000-attack arithmetic forbids.",
   "essentials": [
    "computes the Wilson bounds: 0/80 → about 4.6% upper, 6/120 → about [2.3%, 10.5%] with proxy [89.5%, 97.7%]",
    "states that the ledger certifies a per-attack rate only; zero-failure safety over 10,000 requests is unsupported by sampling and must be argued from trust assumptions or weakened"
   ],
   "feedback": "Self-assess against the essentials: both Wilson intervals and the honest scope of the claim. Keep your answer; it is the ledger section of the artifact in a new setting.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 6; solutions 8.2(iii)"
   }
  },
  {
   "id": "d11-cpp-trf2",
   "type": "free",
   "concept": "control-protocol-pricing",
   "level": "transfer",
   "difficulty": 5,
   "prompt": "Transfer the pricing sequence to a deployment the chapter does not price: an internal email-drafting assistant monitored by a smaller in-house model with a 5% human audit budget. List the seven steps as you would run them, and state which of the chapter's numbers transfer and which do not.",
   "model": "Steps: (1) budget arithmetic, 5% of the request volume in audit points; (2) the corners, trusted-model-only rescaled from the raw mixture of T's and U's correctness on this task, and upfront auditing priced by the course model at a = 5%; (3) the frontier, by running trusted monitoring with defer and trusted editing at several d and computing exchange rates; (4) the Pareto check on the rows you measured; (5) adaptive stress, a red team that knows the protocol, tries input and action collusion, and validates the monitor on a synthetic set sized to the subtlety you want; (6) the ledger, attack and benign sides with Wilson bounds and the sampling limit stated; (7) the decision with residuals. What transfers is the method and the arithmetic (the rescaling, the exchange rates, 1 − (1 − γ)^n, the 0-of-n limits); what does not is every level: 62/97, 15%, 9.5%, 78.6% are model-organism numbers for GPT-4 and GPT-3.5 on APPS backdoors, and quoting them for an email assistant is quoting marketing. If you reused the chapter's safety levels for the new domain, you moved a number across settings, which the chapter explicitly warns against.",
   "essentials": [
    "lists the steps in order (budget, corners, frontier, Pareto, adaptive stress, ledger, decision)",
    "says the method transfers while the chapter's numeric levels are specific to the APPS/GPT-4 setting and must be remeasured"
   ],
   "feedback": "Self-assess against the essentials: the seven-step sequence and the transfer/non-transfer split. Keep your answer; it is the skeleton of the artifact.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Steps 0–7; §6"
   }
  },
  {
   "id": "d11-il-1",
   "type": "mc",
   "concept": "control-protocol-pricing",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A control ledger reads 0 of 100 attacks escaped. A colleague reports 'escape rate 0% ± 0'. Using the interval discipline from Ch. 02, what should be reported instead?",
   "choices": [
    {
     "text": "0 of 100 with the Wilson 95% interval [0%, 3.7%], and the claim stated per-attack, not scenario-level",
     "correct": true
    },
    {
     "text": "0% exactly, since no escapes were observed",
     "correct": false
    },
    {
     "text": "0% ± 1%, a typical rounding of a small count",
     "correct": false
    },
    {
     "text": "The point estimate divided by the number of attempts",
     "correct": false
    }
   ],
   "feedback": "A zero count still carries an interval: Wilson 95% for 0 of 100 is [0%, 3.7%], and the per-attack rate it bounds compounds over a scenario, so the claim is stated per-attack. The tempting wrong idea is that an observed zero is a measured zero; the Ch. 02 discipline never reports a rate without its n and interval.",
   "source": {
    "chapter": "08",
    "anchor": "§3.5; §4 Step 6"
   },
   "misconception": "an observed zero is a measured zero",
   "interleave": [
    "control-protocol-pricing",
    "uncertainty-effect-size"
   ]
  },
  {
   "id": "d11-il-2",
   "type": "tf",
   "concept": "safety-usefulness-tradeoff",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the lab's default run the usefulness gap between simple_monitor (0.910 [0.862, 0.942]) and defer_to_trusted (1.000 [0.981, 1.000]) is resolved at 95%: the intervals are disjoint.",
   "answer": true,
   "feedback": "The two Wilson intervals do not overlap ([0.862, 0.942] against [0.981, 1.000]), so the 9-point usefulness difference is resolved at 95% on 200 benign tasks each; the safety intervals, by contrast, are identical because the flags are shared. The tempting wrong idea is to read any point difference as real; here the intervals are what make it real.",
   "source": {
    "chapter": "08",
    "anchor": "§3.5; project P08"
   },
   "interleave": [
    "safety-usefulness-tradeoff",
    "uncertainty-effect-size"
   ]
  },
  {
   "id": "d11-il-3",
   "type": "mc",
   "concept": "adaptive-red-team-collusion",
   "level": "application",
   "difficulty": 3,
   "prompt": "A 30-example validation is to catch a collusion signal with chance rate γ = 9.5% at 95%. A colleague proposes γ·n as the estimate. Which statement is right?",
   "choices": [
    {
     "text": "γ·n gives 2.85, which is not a probability; the exact tail 1 − 0.905^30 = 0.950 is required, and the exact binomial tail is the same interval discipline Ch. 02 applies to small counts",
     "correct": true
    },
    {
     "text": "γ·n is exact whenever n is at least 30",
     "correct": false
    },
    {
     "text": "The difference between the two is a rounding step",
     "correct": false
    },
    {
     "text": "A normal approximation is preferred for n = 30",
     "correct": false
    }
   ],
   "feedback": "Catching is 1 − (1 − γ)^n, the exact binomial tail: at γ = 9.5% and n = 30 it is 0.950, while γ·n gives 2.85, which is not even a probability. The tempting wrong idea is the linear shortcut; it overstates small probabilities (0.30 against 0.2603 at γ = 1%) and leaves [0, 1] at larger ones.",
   "source": {
    "chapter": "08",
    "anchor": "§4 Step 5; solutions 8.3"
   },
   "interleave": [
    "adaptive-red-team-collusion",
    "uncertainty-effect-size"
   ]
  },
  {
   "id": "d11-il-4",
   "type": "mc",
   "concept": "audit-budget-protocols",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Why does the chapter insist that a control evaluation report the benign ledger (false blocks) next to the attack ledger (escapes)?",
   "choices": [
    {
     "text": "Because safety without its usefulness cost is half a result: a protocol can drive escapes to zero by blocking everything, and only the paired benign side shows the price, exactly as in jailbreak evaluation's 100 harmful + 100 benign ledgers",
     "correct": true
    },
    {
     "text": "Because benign tasks are easier to label",
     "correct": false
    },
    {
     "text": "Because the attack ledger needs a placebo",
     "correct": false
    },
    {
     "text": "Because the two ledgers must have equal counts by law",
     "correct": false
    }
   ],
   "feedback": "An attack-side number without its benign-side complement is half a result: the paired ledger is what shows the usefulness price of the blocks, as in JailbreakBench's 100 harmful + 100 benign behaviors and XSTest's 250 safe + 200 unsafe prompts. The tempting wrong idea is that the attack ledger alone measures the protocol; it measures only one axis.",
   "source": {
    "chapter": "08",
    "anchor": "§3.5"
   },
   "interleave": [
    "audit-budget-protocols",
    "paired-ledger"
   ]
  },
  {
   "id": "d11-il-5",
   "type": "tf",
   "concept": "trusted-untrusted-assumptions",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The trust table's 'decorrelation between T and U' row is the control-side twin of Ch. 05's committee floor: shared lineage and shared blind spots produce collusion-like failures without deliberate collusion.",
   "answer": true,
   "feedback": "The committee floor said majority voting cannot cross a shared blind-spot mass q; the trust row says the same structure breaks control: when the trusted monitor and the untrusted model share lineage and blind spots, the monitor's errors align with where the attack strategy operates, with no signal passing between them. The tempting wrong idea is that collusion requires intent; aligned errors suffice.",
   "source": {
    "chapter": "08",
    "anchor": "§3.2"
   },
   "interleave": [
    "trusted-untrusted-assumptions",
    "committee-correlated-error"
   ]
  }
 ]
});
