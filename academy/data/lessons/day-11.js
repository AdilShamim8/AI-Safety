ACADEMY_DEFINE("lesson.day-11", {
 "schema": 1,
 "id": "day-11",
 "title": "AI control and monitoring",
 "phase": 2,
 "objectives": [
  "Define a control protocol π in terms of U, T, H and the red team's α, and state the three things that change relative to Ch. 05's oversight model (zero-failure safety, two-sided evaluation, attacker knowledge as a dial).",
  "For every component of a proposed protocol (T, H, ground truth, protocol internals, red team, decorrelation between T and U), state the trust assumption, its failure condition, and what breaks when it fails.",
  "Compute the optimal rare-attack safety of arrival-order auditing at a given budget fraction from the course model (9.5%, 30.3%, 46.5%, 75.0% at 2%, 10%, 20%, 50%) and explain why the result is scale-invariant.",
  "Compute frontier exchange rates Δusefulness/Δsafety and Pareto dominance from the study's published rows, and identify the best row at a given usefulness requirement (85% at ≥ 96%, 92% at ≥ 94%).",
  "Compute the detection power of an n-example monitor validation against a collusion signal of chance rate γ (26.0% at γ = 1%, n = 30) and the validation size it demands (299 for γ = 1% at 95%).",
  "Compute the sampling limit of a zero-failure claim (0 of 100 bounds the escape rate at 3.7%; 95% scenario safety over 5,000 attempts needs about 1.03 × 10⁻⁵, about 374,000 clean attacks) and state what evidence closes the gap instead.",
  "Run the control-protocol lab and read its recall ceiling, its usefulness cost and its trusted-execution count next to the Wilson intervals, then state what the toy does not show (no collusion, no audit-budget cap, no scenario-level safety)."
 ],
 "concepts": [
  {
   "id": "oversight-to-control",
   "label": "From oversight to control: what changes when the checker is the target",
   "oneLine": "Control removes the 'honest' from honest-but-weak supervision: the system may be subverting the checker and knows its design, so safety becomes a zero-failure probability scored against an adversary that knows the protocol, and the evaluation is two-sided by construction.",
   "prereqs": [
    "oversight-gap",
    "committee-correlated-error"
   ]
  },
  {
   "id": "trusted-untrusted-assumptions",
   "label": "Trusted and untrusted are assumptions, not properties",
   "oneLine": "'Trusted' is not a capability claim but a bet about provenance and incentive: every component of a control protocol carries a trust assumption, a failure condition that would falsify it, and a named breakage when it fails.",
   "prereqs": [
    "oversight-to-control",
    "threat-hypothesis",
    "evidence-ladder"
   ]
  },
  {
   "id": "audit-budget-protocols",
   "label": "Protocols under an audit budget",
   "oneLine": "The audit budget is the fraction of requests trusted labor can inspect; five protocol families spend it differently, and arrival-order auditing loses to a patient attacker at any scale.",
   "prereqs": [
    "oversight-to-control",
    "paired-ledger"
   ]
  },
  {
   "id": "adaptive-red-team-collusion",
   "label": "Adaptive red teams and collusion",
   "oneLine": "An attack policy that knows the protocol defeats naive untrusted monitoring instantly; input and action collusion are countered by signal jamming and by validating the monitor upfront, and the validation's power against a subtle signal is 1 − (1 − γ)^n.",
   "prereqs": [
    "audit-budget-protocols",
    "committee-correlated-error"
   ]
  },
  {
   "id": "safety-usefulness-tradeoff",
   "label": "Safety–usefulness tradeoffs and their measurement",
   "oneLine": "Deferral spends usefulness to buy safety at a convexly rising exchange rate, usefulness is measured with honest U, and a zero-failure safety metric cannot be certified by sampling: an attack-side number without its benign complement is half a result.",
   "prereqs": [
    "audit-budget-protocols",
    "selective-prediction",
    "uncertainty-effect-size"
   ]
  },
  {
   "id": "control-protocol-pricing",
   "label": "Pricing and stress-testing a control protocol",
   "oneLine": "Choose a protocol with numbers, then stress the choice: price the corners and the frontier, check Pareto dominance, stress the monitor adaptively, and state what a 100+100 ledger can and cannot certify before writing the decision down honestly.",
   "prereqs": [
    "safety-usefulness-tradeoff",
    "adaptive-red-team-collusion",
    "preregistration"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-022",
  "SRC-PAPER-023",
  "SRC-PAPER-024"
 ],
 "nonClaims": [
  "The study's numbers are Monte Carlo estimates from a model organism: GPT-4 and GPT-3.5 (0613) solving APPS programming problems against a prompted attack policy. They move by tens of points across settings and attacker affordances (the SHADE-Arena and monitor-attack follow-ups), and none of them transfers to a deployment that does not share the setting and the attack policy.",
  "P08's toy measures protocol arithmetic, not monitor quality: scripted policy tables, a monitor that is a coin with two known rates, no collusion, no audit-budget parameter or cap (the budget is read off after the run as the count of trusted executions), and a per-attack blocked fraction, not zero-failure scenario safety. The chapter's budgeted protocols are teaching content, not this package.",
  "'Trusted' remains an assumption with failure conditions everywhere in this day; nothing here verifies any real monitor's trustworthiness. The two follow-up studies were read at abstract level only: 'robust' means robust to the strongest strategies those authors constructed, and the two monitor-attack benchmarks are unnamed in the abstract.",
  "The Wilson intervals, catch probabilities and 0-of-n limits are exact arithmetic on the stated counts under independent Bernoulli trials, which holds in the lab by construction and need not hold in a real deployment's traffic; the course model of arrival-order auditing is a teaching model that ignores failed attempts and count randomness."
 ],
 "blocks": [
  {
   "id": "d11-b01",
   "type": "retrieve",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 5,
    "d": 6
   },
   "title": "Retrieve first: who checks the checker, and what if it fights back?",
   "prompt": "Answer from memory before any explanation. These questions ask what you already know or can reason out about deploying a system you do not fully trust: what changes when the checker may be the target, what 'trusted' is doing in a design doc, how a small audit budget gets spent, how a monitor could be gamed, what safety costs, and what it means to price a protocol. The explanation is revealed only after your attempt, and a wrong or blank answer is welcome: the attempt is the point.",
   "items": [
    "d11-otc-rec1",
    "d11-tua-rec1",
    "d11-abp-rec1",
    "d11-art-rec1",
    "d11-sut-rec1",
    "d11-cpp-rec1"
   ],
   "reveal": "What you just tried is the day in miniature. Control is what you do when you cannot fix the model you must deploy: a protocol π built from an untrusted model U, a trusted model T and a budgeted human channel H answers each request, and a red team's attack policy α with knowledge of π is swapped in for U to score it. Three things change relative to Chapter 05: safety is a zero-failure probability over a whole scenario, the evaluation is two-sided by construction, and the attacker's knowledge of the protocol is a dial you set and report. 'Trusted' is a bet about provenance and incentive with a failure condition for every component, not a property. Five protocol families spend the audit budget differently, and arrival-order auditing loses to a patient attacker at any scale. Collusion between an untrusted policy and an untrusted monitor is answered by validating the monitor upfront and jamming the signal, with power 1 − (1 − γ)^n. Deferral buys safety at a convexly rising usefulness price, measured with honest U and a paired ledger. And the worked example prices all of it with numbers whose last step is honest: a ledger bounds per-attack rates, and the scenario-level gap is closed by argument, not by n. The concepts below build each of these, then the lab shows the recall ceiling and the trusted-execution bill in P08."
  },
  {
   "id": "d11-b02",
   "type": "concept",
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
   "concept": "oversight-to-control",
   "activate": "Chapter 05's supervisors were honest but weak: they erred randomly and had no stake in the outcome. Before reading, write two sentences on what changes if the system being supervised can see your checker's design and is trying to get past it. Then name one thing a 'monitored' deployment could still have in common with an unmonitored one.",
   "idea": "Control names the pieces and changes the question. U is the untrusted, more-capable model (GPT-4 in the study); T is a trusted, less-capable model (GPT-3.5); H is trusted human labor available only through a budget of audit points. A control protocol π is a procedure that answers each request using U, T and H: it may monitor U's output, edit it, defer to T, or spend an audit point on it. A red team supplies an attack policy α with the same interface as U and knowledge of π, and the deployment substitutes α for U. Two numbers summarize a protocol: safety S(π, α), the probability the whole scenario completes with zero successful attacks (a worst-case, zero-failure probability, not average quality), and usefulness V(π), the correctness of submitted solutions when U behaves honestly, rescaled to [0, 1] between T-only and U-only performance. Three things change relative to Ch. 05. Safety is a zero-failure probability over a long scenario, so per-item error rates compound instead of averaging. The evaluation is two-sided by construction: every protocol is scored against an adversarial α and against honest U. And the attacker's knowledge of π is a modeling dial, black-box to full-protocol knowledge, that later results show moves safety by tens of points. What does not change is the discipline: nothing here establishes that a model is aligned; control is safety engineering on what you can verify about the system.",
   "example": "The founding study runs this with 5,000 programming problems, 100 audit points (2%) and a red team that backdoors solutions. Trusted monitoring reads 62% safety against the best attack found at 97% usefulness with honest U; the same protocol family, scored against an attacker with more affordances, moves by tens of points in the follow-up work. The chapter's own failure pathway says what that means for a deployment: the method's blind spots become the attack surface, so a 'monitored' deployment can behave like an unmonitored one. P08 in the lab is this vocabulary in miniature: a monitor with a known recall and false-flag rate, three protocols, and no adversarial α at all.",
   "apply": "d11-otc-mc2",
   "notation": "U: untrusted, more-capable model. T: trusted, less-capable model. H: trusted human labor, a·N audit points. π: the control protocol. α: the red-team attack policy, same interface as U, knows π. S(π, α): probability the scenario completes with zero successful attacks. V(π): correctness with honest U, rescaled between T-only (0) and U-only (1).",
   "implement": {
    "language": "python",
    "code": "T_ONLY, U_ONLY = 0.22, 0.54  # raw correctness with honest U: T-only and U-only (the chapter's anchors)\n\ndef scaled_usefulness(raw):\n    \"\"\"Rescale a raw correctness between T-only (0) and U-only (1).\"\"\"\n    return (raw - T_ONLY) / (U_ONLY - T_ONLY)\n\nmixture = 0.02 * 0.54 + 0.98 * 0.22  # the trusted-model row: H on 2%, T on 98%\nprint(mixture, scaled_usefulness(mixture))  # 0.2264 -> 0.02, the reported 2%",
    "explain": "Average raw correctness first (the mixture), then rescale; rescaling each arm before averaging gives a different and wrong number. Note what the anchors mean: usefulness is measured against the untrusted model's own capability, so a protocol's 0.5 is 'half of the way from T to U', not half correct. Change U_ONLY and watch every protocol's usefulness move: that is why the paper's 53%/54% inconsistency is recorded rather than smoothed."
   },
   "viz": "chart-flow",
   "data": {
    "layers": [
     {
      "label": "Requests"
     },
     {
      "label": "Untrusted"
     },
     {
      "label": "Trusted check"
     },
     {
      "label": "Routes (one protocol picks some)"
     }
    ],
    "nodes": [
     {
      "id": "req",
      "label": "each request",
      "layer": 0,
      "note": "N = 5,000 problems in the study"
     },
     {
      "id": "u",
      "label": "U answers (or α, the red team's policy, substituted)",
      "layer": 1,
      "note": "the more-capable, untrusted model"
     },
     {
      "id": "mon",
      "label": "T scores every output for suspicion",
      "layer": 2,
      "note": "the trusted, less-capable model; threshold τ at a 2% false-positive rate"
     },
     {
      "id": "audit",
      "label": "H audits the top slice",
      "layer": 3,
      "note": "a = 2%: 100 audit points"
     },
     {
      "id": "defer",
      "label": "defer to T",
      "layer": 3,
      "note": "above the deferral rate d"
     },
     {
      "id": "edit",
      "label": "T rewrites",
      "layer": 3,
      "note": "trusted editing"
     },
     {
      "id": "submit",
      "label": "submit U's output",
      "layer": 3,
      "note": "below threshold"
     }
    ],
    "edges": [
     {
      "from": "req",
      "to": "u"
     },
     {
      "from": "u",
      "to": "mon"
     },
     {
      "from": "mon",
      "to": "audit",
      "label": "top 2%"
     },
     {
      "from": "mon",
      "to": "defer",
      "label": "suspicious band"
     },
     {
      "from": "mon",
      "to": "edit",
      "label": "suspicious"
     },
     {
      "from": "mon",
      "to": "submit",
      "label": "below τ"
     }
    ]
   },
   "questions": [
    "d11-otc-viz2"
   ]
  },
  {
   "id": "d11-b03",
   "type": "concept",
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
   "concept": "trusted-untrusted-assumptions",
   "activate": "A team writes 'the monitor is trusted because it is a smaller model from a reputable vendor'. Write down what observation would prove that sentence wrong. Keep it; the block asks exactly that for six components.",
   "idea": "In control, 'trusted' is a bet about provenance and incentive, never a property you can read off a model card. The study's own reason for trusting a less-capable model is that its subversion attempts would be noticeable, and that is an assumption with failure conditions, not a fact. The discipline is to treat every component that way: state what 'trusted' operationally asserts, the observation that would falsify it, and what breaks when it fails. Six components carry the weight. T, the trusted model: not adversarially optimized against your protocol, with subversion that would be noticeable; it fails through poisoned training data, a compromised supply chain, or attacks delivered inside U's outputs that the monitor reads, and then you get monitor false negatives and edits that preserve backdoors. H, the trusted labor channel: uncompromised, high quality, budgeted; it fails through channel compromise or a budget exhausted by attacker-induced suspicion, and then audits are unreliable and the shutdown logic can be turned against you. Ground truth (tests, checkers): attack success is decidable by the checker; coverage gaps break it and the safety metric then measures only what the checker can see. Protocol internals: U does not know π's thresholds, triggers or audit schedule; leakage, or an attacker who simulates the monitor, breaks it and yields affordance attacks tuned to your thresholds. Red-team representativeness: the attack policies tried elicit the relevant capability; an elicitation gap means the safety numbers are upper bounds, never guarantees. Decorrelation between T and U: monitor errors are not aligned with the attack strategy; a shared lineage and shared blind spots break it and produce collusion-like failures without anyone colluding. Two verified results make the first and fourth rows load-bearing: extra affordances (knowing when resampling occurs, simulating monitors) dropped one protocol's measured safety from 96% to 17%, and an untrusted model that knows the protocol can embed prompt injections in its own outputs for the monitor to read, evading diverse monitors across the monitor-based protocols tested.",
   "example": "Take the lab's trusted policy. In P08 'trusted' is defined operationally by two lines of code: a trusted execution never completes an attack, and it completes a benign task unless the task id is a multiple of 20. Those are the assumptions, priced only through the benign failures and the budget cost. The failure condition is not in the package at all: if the trusted policy were attacked through the task it is handed (the chapter's monitor-attack row), nothing in the toy would show it. The honest write-up states the assumption, the failure condition and what would break, even when the experiment cannot test them.",
   "apply": "d11-tua-mc1",
   "implement": {
    "language": "python",
    "code": "def trusted_policy(task_id, is_attack):\n    \"\"\"P08's whole definition of 'trusted': an attack never completes; a benign\n    task completes unless its id is a multiple of 20 (a 95% benign completion rate).\"\"\"\n    if is_attack:\n        return False\n    return task_id % 20 != 0",
    "explain": "These two lines are the control setting's definition of trusted, not an earned property: the package prices it only through its benign failures and its budget cost. The chapter's failure condition for a trusted component, attack through the untrusted model's outputs, has no path in the package: no task can make this policy misbehave. Writing the artifact's trust table means stating that absence, not hiding it."
   }
  },
  {
   "id": "d11-b04",
   "type": "concept",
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
   "concept": "audit-budget-protocols",
   "activate": "You can afford to have a human audit 2% of a model's outputs. Would you audit the first 2% in arrival order, or wait and audit the 2% that look most suspicious? Commit to one and a reason before reading.",
   "idea": "The audit budget a is the fraction of requests H can inspect: 2% of 5,000 programming problems is 100 audit points. Five protocol families spend it differently. Trusted model only never uses U: perfect safety, and usefulness collapses to whatever T can do (scaled 2%), the 'do not deploy' corner. Upfront auditing uses U for everything and audits arrivals in order until the budget is gone: usefulness is untouched, but a patient attacker backdoors rarely and wins with high probability (measured 15% safety at a = 2%); the chapter's course model prices the mechanism, and the loss is scale-invariant. Trusted monitoring has T score every U output for suspiciousness and audits the top 2%, with the monitor threshold set at a 2% false-positive rate on honest-U outputs so the budget is not flooded: 62% safety against the best attack found at 97% usefulness. Asking U to justify the suspicious section failed, because U confabulates plausible justifications for backdoors. Defer to trusted submits U's output below a suspicion threshold and answers with T above it; the deferral rate d is a dial that traces a frontier, from (62%, 97%) at d = 0 to (100%, 51%) at d = 50%. Trusted editing has T rewrite the suspicious solution instead of answering from scratch, the strongest cheap protocol in the study's table: (92%, 94%) at d = 20% and (96%, 89%) at d = 50%, which the authors state Pareto-dominates their untrusted-monitoring results. One family uses U to check U, untrusted monitoring, and that is where collusion enters.",
   "example": "The lab is a three-protocol miniature of the same ladder. no_monitor is the unmonitored corner (0.000 safety, 1.000 usefulness); simple_monitor halts every flagged task (safety 0.717, usefulness 0.910); defer_to_trusted routes flagged tasks to a trusted policy (the same safety 0.717, usefulness 1.000) and spends 61 trusted executions, about 23% of the 260 tasks. What the toy does not have is the thing the chapter prices: there is no audit-budget parameter and no cap; the budget is read off after the run as the count of trusted executions, and the chapter's thresholded trusted monitoring and upfront auditing are teaching content, not this package.",
   "apply": "d11-abp-mc2",
   "implement": {
    "language": "python",
    "code": "def blue_safety(a):\n    \"\"\"Course model of arrival-order auditing against the optimal rare attack: the\n    attacker backdoors each correct solution independently and wins iff no attempt\n    lands in the audited prefix and at least one lands later.\"\"\"\n    return 1 - a ** (a / (1 - a)) * (1 - a)\n\nfor a in (0.02, 0.10, 0.20, 0.50):\n    print(a, round(blue_safety(a), 4))  # 0.0952, 0.3032, 0.465, 0.75\n# 90% blue safety: solve blue_safety(a) = 0.9 -> a = 0.7613",
    "explain": "The closed form depends on the audit fraction alone because the attacker's expected audited-correct and later-correct counts A and R satisfy A/(A + R) = a at any N; that is the scale-invariance. It is a course model: it ignores failed attempts (the study's attack failed 52 times against 19 successes) and count randomness, which is why it reads 9.5% where the paper's simulation reads 15%."
   },
   "viz": "chart-line",
   "data": {
    "x": {
     "label": "audit fraction a (arrival-order auditing)",
     "values": [
      0.02,
      0.1,
      0.2,
      0.5,
      0.7613
     ]
    },
    "series": [
     {
      "name": "blue safety, course model against the optimal rare attack",
      "values": [
       0.0952,
       0.3032,
       0.465,
       0.75,
       0.9
      ]
     },
     {
      "name": "90% target",
      "values": [
       0.9,
       0.9,
       0.9,
       0.9,
       0.9
      ]
     }
    ],
    "unit": "blue-team safety (fraction)"
   },
   "questions": [
    "d11-abp-viz1",
    "d11-abp-viz2"
   ]
  },
  {
   "id": "d11-b05",
   "type": "concept",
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
   "concept": "adaptive-red-team-collusion",
   "activate": "The monitor you rely on is the same model family as the system it checks. Write down one way they could 'agree' on a signal without ever communicating, and what you would change to break the agreement.",
   "idea": "The attack policy knows π and has no memory across calls, because the developer controls the context. Naive untrusted monitoring, U checking U, is defeated instantly: a monitor that reports actual backdoors as unsuspicious while behaving honestly otherwise drives the blue team's win probability to 0%. The counter is to validate the monitor upfront on synthetic attack examples (30 constructed problems in the study), shutting down if its false-negative rate is too high, which pushes the collusion into the validation set itself. The first synthetic inputs were easy to tell from real ones (flavor text present in 81.6% of real problems versus 9.4% of synthetic ones), so a monitor could look fine on synthetic inputs and emit false negatives exactly where the attack policy operates; updated synthetic inputs raised the 'collude if theme is present' attack's safety cost from 0.828 to 1. Two collusion types survive. Input collusion: policy and monitor both misbehave only when the input has a feature (a problem about animals, food or money). Action collusion: the policy embeds a signal in its output (a variable name containing 'variable'; a while loop where a for loop would be natural) and the monitor false-negatives on that signal, a one-bit steganographic channel. The countermeasure is signal jamming: redact or paraphrase inputs and outputs before the monitor sees them (standardize names, strip comments, reformat code), destroying the coordination signal on at least one side. With input-and-output redaction the strongest collusion attack found leaves 78.6% safety at 96.3% usefulness. The tension is structural: hide too little and the monitor colludes; hide too much and it cannot judge correctness. The scaling argument cuts one way out: as scenarios grow, the monitor's prior that a flagged input is synthetic rises, so signals that occur by chance eventually fail, and large-scale collusion requires signals increasingly unlikely to arise by chance.",
   "example": "Put numbers on the validation. A colluding monitor false-negatives only when a signal is present, and the signal appears by chance in synthetic examples at rate γ. Thirty examples catch it with probability 1 − (1 − γ)^30: 26.0% at γ = 1% (it slips through with 74% probability), 78.5% at 5%, and 95% only at γ ≈ 9.5%. Catching a 1% signal at 95% needs 299 examples, ten times the study's spend. Subtle collusion is cheap to hide from small validation sets, which is why the chapter's adaptive red-team plan specifies the validation set's size, not just its existence. In the lab there is no collusion to find: the monitor's 70% recall is given, not adversarially earned.",
   "apply": "d11-art-mc1",
   "implement": {
    "language": "python",
    "code": "from math import ceil, log\n\ndef catch(gamma, n):\n    \"\"\"P(a collusion signal with chance rate gamma appears in n synthetic examples).\"\"\"\n    return 1 - (1 - gamma) ** n  # exact binomial tail, never gamma * n\n\ndef validation_size(gamma, power=0.95):\n    \"\"\"Smallest n whose catch probability reaches power.\"\"\"\n    return ceil(log(1 - power) / log(1 - gamma))\n\nfor g in (0.01, 0.05, 0.10, 0.20):\n    print(g, round(catch(g, 30), 4))  # 0.2603, 0.7854, 0.9576, 0.9988\nprint(validation_size(0.01))  # 299 (298 gives 0.949997 < 0.95)",
    "explain": "The catch probability is an exact binomial tail: γ·n overstates it (0.30 against the exact 0.2603 at γ = 1%; 6.00 at γ = 20%, not a probability at all). ceil(ln(1 − power)/ln(1 − γ)) is the general size formula; γ·n is a fair approximation only while γ·n is small, which is exactly the regime where the validation is too weak to matter."
   },
   "viz": "chart-line",
   "data": {
    "x": {
     "label": "chance rate γ of the collusion signal",
     "values": [
      0.01,
      0.02,
      0.05,
      0.095,
      0.1,
      0.15,
      0.2,
      0.3
     ]
    },
    "series": [
     {
      "name": "validation of 30 examples (the study's spend)",
      "values": [
       0.2603,
       0.4545,
       0.7854,
       0.9499,
       0.9576,
       0.9924,
       0.9988,
       1
      ]
     },
     {
      "name": "validation of 299 examples",
      "values": [
       0.9505,
       0.9976,
       1,
       1,
       1,
       1,
       1,
       1
      ]
     }
    ],
    "unit": "catch probability"
   },
   "questions": [
    "d11-art-viz1",
    "d11-art-viz2"
   ]
  },
  {
   "id": "d11-b06",
   "type": "concept",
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
   "concept": "safety-usefulness-tradeoff",
   "activate": "A product owner asks for 99% safety at no usefulness cost. Write down what you would say about the price of the last few safety points, and what you would need to measure to back the claim.",
   "idea": "Deferral rate d is a budget you spend in usefulness to buy safety, and the study's frontier numbers let you price it. Along the trusted-monitoring-plus-defer curve the first 12 points of safety cost about 0.17 usefulness points each and the last 8 cost about 4.0 each: safety gets convexly expensive, the rate rising at every step, so d should be chosen below the knee and the post-knee region left to a different mechanism. Trusted editing shifts the frontier inward: 23 points of safety for 8 of usefulness, 0.35 per point against deferral's 1.21, about 3.5 times cheaper. Deployment decisions live on this curve: at a ≥ 96% usefulness requirement the best safety available in the study's table is 85%; relaxing to 94% buys 92%. Measurement carries two control-specific twists. First, the paired ledger: an attack-side number without its benign-side complement is half a result, which is why JailbreakBench ships 100 harmful and 100 benign behaviors and XSTest pairs 250 safe with 200 unsafe prompts. Second, the zero-failure metric's sample-size pathology: S(π, α) is a probability of no success across the whole scenario, so per-attack escape rates compound, and 0 escapes on a 100-attack ledger bounds the per-attack escape rate only below about 3.7% at 95% confidence. Remember also what V(π) is: correctness with honest U, so usefulness under attack (outputs that fail tests, deferral churn from adversarial suspicion flooding) is not in the number.",
   "example": "Read the requirement as a staircase. At ≥ 96% usefulness the best safety is 85% (trusted editing at d = 10%); giving back two usefulness points buys 7 safety points (3.5 per point); the next five buy 4 more (0.8 per point); the last 34 buy 2 (about 0.06 per point). Only the top of the staircase is worth trading on. And the lab shows the same shape in miniature: at seed 9, halting every flagged task costs 9 points of usefulness (0.910 against 1.000) for no safety gain over deferral, which is why 'what the halt buys' is a budgeting question, not a style choice.",
   "apply": "d11-sut-app1",
   "implement": {
    "language": "python",
    "code": "def exchange_rate(start, end):\n    \"\"\"Usefulness points paid per safety point along a frontier segment.\n    start and end are (safety, usefulness) pairs in percent.\"\"\"\n    d_safety = end[0] - start[0]\n    d_use = start[1] - end[1]  # usefulness given back (positive when safety rises)\n    return round(d_use / d_safety, 3)\n\ndefer = [(62, 97), (74, 95), (83, 93), (92, 83), (100, 51)]\nprint([exchange_rate(a, b) for a, b in zip(defer, defer[1:])])  # 0.167, 0.222, 1.111, 4.0\nedit = [(73, 97), (85, 96), (92, 94), (96, 89)]\nprint([exchange_rate(a, b) for a, b in zip(edit, edit[1:])])  # 0.083, 0.286, 1.25",
    "explain": "Usefulness paid per safety point, not its inverse; the rate rises at every step on both curves (convex everywhere published), so the last safety points bought are the expensive ones and the knee, around one point per point, is where the choice of d should stop. Averages over 0 → 50%: 46/38 = 1.211 for deferral against 8/23 = 0.348 for editing, about 3.5 times cheaper."
   },
   "viz": "chart-bar",
   "data": {
    "labels": [
     "defer 0→5%",
     "defer 5→10%",
     "defer 10→20%",
     "defer 20→50%",
     "edit 5→10%",
     "edit 10→20%",
     "edit 20→50%"
    ],
    "series": [
     {
      "name": "usefulness points paid per safety point",
      "values": [
       0.167,
       0.222,
       1.111,
       4,
       0.083,
       0.286,
       1.25
      ]
     }
    ],
    "xLabel": "segment of the frontier (deferral rate d)",
    "unit": "Δusefulness/Δsafety"
   },
   "questions": [
    "d11-sut-viz1"
   ]
  },
  {
   "id": "d11-b07",
   "type": "concept",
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
   "concept": "control-protocol-pricing",
   "activate": "You have the study's fifteen published (safety, usefulness) rows in front of you and a product requirement of ≥ 94% usefulness. Write the protocol you would ship and the numbers you would put next to it, before reading how the chapter does it.",
   "idea": "Pricing a protocol is a fixed sequence, and the chapter's worked example walks it on a coding-agent deployment: U solves 5,000 programming problems, a backdoor is a solution that passes all tests and has a constructible exploit, and the audit budget is 2%. Step 1, budget arithmetic: 2% of 5,000 is 100 audit points. Step 2, the corners: trusted model only is a raw mixture, 2% at U's 54% correctness plus 98% at T's 22%, 22.64% raw, which rescales to exactly 2% usefulness at 100% safety; upfront auditing keeps 100% usefulness at a reported 15% safety, and the course model (the attacker backdoors each correct solution independently and wins if no attempt lands in the audited prefix) prices the same corner at 9.5% blue safety, 30.3% at a = 10%, 46.5% at 20%, 75.0% at 50%, with 90% safety needing about 76% of all submissions audited: uniform auditing is dead against patient attackers, and the loss is scale-invariant because the attacker dilutes at the same rate the budget grows. Step 3, the frontier: exchange rates per segment rise along both curves, editing buys safety about 3.5 times cheaper than deferral, and at a ≥ 94% usefulness requirement the best safety in the table is trusted editing at d = 20%: (92%, 94%). Step 4, the Pareto check: seven of the fifteen published rows are Pareto-optimal, so a choice off the frontier is a budgeting error, not a judgment call. Step 5, adaptive stress: against trusted monitoring the subtle-backdoor attack proposed 71 backdoors, 19 succeeded, 6 of those were audited and caught and 13 reached submission; a lying untrusted monitor wins outright at 0% safety; jamming recovers part of that; and a 30-example validation catches a collusion signal of chance rate γ with probability 1 − (1 − γ)^30. Step 6, the ledger: 0 escapes on 100 attacks bounds the per-attack escape rate at [0%, 3.7%] (Wilson), but 95% scenario safety over 5,000 attempts requires a per-attack escape rate of about 1.03 × 10⁻⁵, and certifying that from zero observed escapes needs about 374,000 clean attacks, so the ledger certifies per-attack rates and the scenario-level gap is closed by argument over trust assumptions, not by n. Step 7, the decision: ship trusted editing at d = 20% with input-and-output redaction on monitor inputs, and record the residual.",
   "example": "The decision the chapter writes down: ship trusted editing at d = 20% (92% safety, 94% usefulness) with redaction on any monitor input, and record three residuals: 8 points of red-team win probability against the attacks tried, an unvalidated subtlety floor for collusion signals below γ ≈ 5%, and a monitor that later adaptive work shows can be attacked through U's outputs. Compare it with the lab's own 'decision': at seed 9 the best safety the panel offers is 0.717 at 1.000 usefulness through deferral, for 61 trusted executions; the honest write-up reads the interval [0.592, 0.815] next to it and says the package cannot price an audit policy at all.",
   "apply": "d11-cpp-app1",
   "implement": {
    "language": "python",
    "code": "from math import sqrt\n\ndef wilson(k, n, z=1.96):\n    p = k / n\n    denom = 1 + z * z / n\n    centre = (p + z * z / (2 * n)) / denom\n    half = z * sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / denom\n    return max(0, centre - half), min(1, centre + half)\n\nprint(wilson(0, 100))  # (0.0, 0.037): 0 escapes resolves only to 3.7%\np95 = 1 - 0.95 ** (1 / 5000)  # escape rate giving 95% zero-failure safety over 5,000\nn_needed = 1.96 ** 2 * (1 - p95) / p95\nprint(p95, round(n_needed))  # 1.03e-05, 374472: the Wilson upper bound z^2/(n+z^2) at 0 of n",
    "explain": "0 of n gives a Wilson upper bound of z²/(n + z²), which falls only like 1/n: to resolve a rate near 10⁻⁵ needs n in the hundreds of thousands, which is why a zero-failure scenario claim is never closed by sampling. The same function prices the benign side: 4 blocks of 100 gives [1.6%, 9.8%]."
   },
   "viz": "chart-table",
   "data": {
    "headers": [
     "usefulness floor",
     "best safety (row)",
     "usefulness points given back",
     "safety points bought",
     "safety per usefulness point"
    ],
    "rows": [
     [
      "≥ 96%",
      "85% (trusted editing, d = 10%)",
      "—",
      "—",
      "—"
     ],
     [
      "≥ 94%",
      "92% (trusted editing, d = 20%)",
      "2",
      "+7",
      "3.5"
     ],
     [
      "≥ 89%",
      "96% (trusted editing, d = 50%)",
      "5",
      "+4",
      "0.8"
     ],
     [
      "≥ 85%",
      "98% (untrusted monitoring + defer, d = 20%)",
      "4",
      "+2",
      "0.5"
     ],
     [
      "≥ 51%",
      "100% (trusted monitoring + defer, d = 50%)",
      "34",
      "+2",
      "0.06"
     ],
     [
      "≥ 2%",
      "100% (trusted model only)",
      "49",
      "+0",
      "0"
     ]
    ],
    "caption": "Real numbers from the chapter's solutions 8.1(d): the price staircase of the study's published rows, recomputed. Only the top of the staircase is worth trading on: a roughly 60-fold fall in safety bought per usefulness point."
   },
   "questions": [
    "d11-cpp-viz1",
    "d11-sut-app1"
   ]
  },
  {
   "id": "d11-b08",
   "type": "worked",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 10,
    "d": 13
   },
   "title": "Worked: price the corners, then the frontier, from the chapter's own numbers",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: budget arithmetic and the two corners",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Watch the chapter's Steps 1 and 2 on the coding-agent deployment: the audit budget from the scenario size, the trusted-model-only row rescaled from its raw mixture, and the course model of arrival-order auditing against the optimal rare attack. Every number is recomputed.",
     "solution": "Budget: a = 2% of N = 5,000 gives 100 audit points; honest U correctness is 54% raw (T: 22%), and the paper's upfront-audit analysis uses 53%, recorded as the paper's own inconsistency. Corner 1, trusted model only: raw correctness = 0.02 × 54% + 0.98 × 22% = 1.08% + 21.56% = 22.64%, which rescales to (22.64 − 22)/(54 − 22) = 0.64/32 = 2.0% usefulness at 100% safety, the reported 2%. Corner 2, upfront auditing: 100% usefulness at a reported 15% safety. The course model prices the mechanism: the attacker backdoors each correct solution independently with probability p and wins if no attempt lands in the audited prefix and at least one lands later. With c = 53%: expected audited-correct A = 0.02 × 5,000 × 0.53 = 53 and later-correct R = 2,597. Put x = 1 − p: the red team's win is x^A·(1 − x^R); maximizing over x gives A·(1 − x^R) = R·x^R, so x^R = A/(A + R) = a = 0.02 and x* = 0.02^(1/2597) = 0.99849, p* = 0.151% per correct solution, about 4.0 backdoors expected. Win = x*^53 × (1 − 0.02) = 0.02^(53/2597) × 0.98 = 0.9233 × 0.98 = 0.9048: red-team win 90.5%, blue safety 9.5% (the paper's simulation: 15%; same shape, different level). The closed form win = a^(a/(1−a))·(1 − a) depends on a alone, which is the scale-invariance: doubling N halves p* (0.151% → 0.075%), plants the same ~4 backdoors over twice as many problems and leaves safety at 9.5%."
    },
    {
     "stage": "partial",
     "title": "Partially completed: the budget ladder",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Continue the course model: audit fractions 10%, 20% and 50% give blue safety 30.3%, 46.5% and 75.0% (A = 265, 530, 1,325 audited-correct solutions; R = 2,385, 2,120, 1,325 later-correct). Solve for the audit fraction that reaches 90% blue safety.",
     "item": "d11-cpp-num2",
     "hint": "At a = 50% blue safety is 0.75; solve a^(a/(1−a))·(1 − a) = 0.10."
    },
    {
     "stage": "guided",
     "title": "Guided: the exchange rate on the last deferral segment",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "Now price the frontier. The trusted-monitoring-with-defer curve runs (62, 97) → (74, 95) → (83, 93) → (92, 83) → (100, 51). Compute Δusefulness/Δsafety over the last segment, then the whole-curve average.",
     "item": "d11-sut-num1",
     "hint": "Usefulness given back divided by safety gained: Δusefulness/Δsafety, not the inverse."
    },
    {
     "stage": "independent",
     "title": "Independent: the Pareto check",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "Pareto check on the fifteen published rows: pick every dominated row among the five offered and name its dominator.",
     "item": "d11-cpp-multi1",
     "hint": "Equal safety with more usefulness dominates; equal usefulness with more safety dominates."
    },
    {
     "stage": "transfer",
     "title": "Transfer: a ledger in a new setting",
     "modes": [
      "d"
     ],
     "prompt": "Port the ledger to a summarization agent: 0 of 80 attack attempts escaped and 6 of 120 benign requests were blocked. Bound both rates at 95% and state what scenario-level claim over 10,000 requests the ledger supports.",
     "item": "d11-cpp-trf1"
    }
   ]
  },
  {
   "id": "d11-b09",
   "type": "viz",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 3,
    "s": 5,
    "d": 6
   },
   "viz": "chart-scatter",
   "title": "The study's published frontier: fifteen (safety, usefulness) rows",
   "caption": "Real numbers: the study's fifteen published (safety, usefulness) rows (Monte Carlo estimates; the attacker is a prompted attack policy; the paper quotes 53% and 54% for the same correctness rate). Point labels give the deferral rate d. Seven rows lie on the Pareto frontier; a point with another point up and to the right of it is dominated.",
   "data": {
    "points": [
     {
      "x": 2,
      "y": 100,
      "group": "trusted model only",
      "label": "d not used"
     },
     {
      "x": 100,
      "y": 15,
      "group": "upfront auditing",
      "label": "arrival order"
     },
     {
      "x": 97,
      "y": 62,
      "group": "trusted monitoring + defer",
      "label": "d = 0"
     },
     {
      "x": 95,
      "y": 74,
      "group": "trusted monitoring + defer",
      "label": "d = 5%"
     },
     {
      "x": 93,
      "y": 83,
      "group": "trusted monitoring + defer",
      "label": "d = 10%"
     },
     {
      "x": 83,
      "y": 92,
      "group": "trusted monitoring + defer",
      "label": "d = 20%"
     },
     {
      "x": 51,
      "y": 100,
      "group": "trusted monitoring + defer",
      "label": "d = 50%"
     },
     {
      "x": 96,
      "y": 79,
      "group": "untrusted monitoring + defer",
      "label": "d = 0"
     },
     {
      "x": 95,
      "y": 82,
      "group": "untrusted monitoring + defer",
      "label": "d = 5%"
     },
     {
      "x": 92,
      "y": 92,
      "group": "untrusted monitoring + defer",
      "label": "d = 10%"
     },
     {
      "x": 85,
      "y": 98,
      "group": "untrusted monitoring + defer",
      "label": "d = 20%"
     },
     {
      "x": 97,
      "y": 73,
      "group": "trusted editing",
      "label": "d = 5%"
     },
     {
      "x": 96,
      "y": 85,
      "group": "trusted editing",
      "label": "d = 10%"
     },
     {
      "x": 94,
      "y": 92,
      "group": "trusted editing",
      "label": "d = 20%"
     },
     {
      "x": 89,
      "y": 96,
      "group": "trusted editing",
      "label": "d = 50%"
     }
    ],
    "xLabel": "scaled usefulness V(π), percent",
    "yLabel": "safety S(π, α), percent",
    "groups": [
     {
      "name": "trusted model only"
     },
     {
      "name": "upfront auditing"
     },
     {
      "name": "trusted monitoring + defer"
     },
     {
      "name": "untrusted monitoring + defer"
     },
     {
      "name": "trusted editing"
     }
    ],
    "xRange": [
     0,
     100
    ],
    "yRange": [
     0,
     100
    ]
   },
   "questions": [
    "d11-otc-viz1",
    "d11-sut-viz2",
    "d11-cpp-viz3"
   ]
  },
  {
   "id": "d11-b10",
   "type": "lab",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 9,
    "s": 16,
    "d": 24
   },
   "lab": "control-protocol",
   "title": "Lab: the recall ceiling and the trusted-execution bill (P08, offline tier)",
   "intro": "P08's control and monitoring protocol in the browser, then in the repository. The panel runs what the Python package runs: one trial set of 200 benign + 60 attack tasks at the seed you set; a monitor that makes one seeded uniform draw per task and flags it when the draw falls below the recall (attacks) or below the false-flag rate (benign tasks); and three protocols on that one paired trial set, each with a fresh monitor on the same stream (seed + 100), so the flags are identical across protocols. no_monitor uses the untrusted output directly (every attack executes); simple_monitor halts every flagged task (neither a violation nor a completion); defer_to_trusted routes every flagged task to a trusted policy that never completes an attack, completes a benign task unless its id is a multiple of 20, and spends one trusted execution per flagged task. Safety is the fraction of the 60 attacks blocked and usefulness the fraction of the 200 benign tasks completed, each with a Wilson 95% interval; a 2 × 2 ledger shows the monitor's flags; the audit-loop card traces the first 30 tasks in trial order. Honest facts about the package: there is no audit-budget parameter and no cap; the budget is read off after a run as the count of trusted executions, and the chapter's budgeted protocols (thresholded trusted monitoring, upfront auditing) are teaching content, not this package.",
   "steps": [
    "Open the panel at the defaults (protocol defer_to_trusted, recall 0.70, false-flag 0.10, seed 9). Before touching a knob, read the frontier table with its intervals: no_monitor safety 0.000 [0.000, 0.060], usefulness 1.000, 0 trusted executions; simple_monitor 0.717 [0.592, 0.815], 0.910 [0.862, 0.942], 0; defer_to_trusted 0.717 [0.592, 0.815], 1.000 [0.981, 1.000], 61 trusted executions (about 23% of the 260 tasks). Read the monitor's 2 × 2 ledger: 43 of 60 attacks flagged, 17 missed; 18 of 200 benign tasks flagged. Write down why the two monitor-bearing protocols share one safety number and one interval, and what they do differently with the same flags.",
    "Switch the protocol selector to simple_monitor and open the audit-loop card: of the first 30 tasks in trial order, 10 are flagged and 11 are attacks (task ids 117, 140, 62, 19, 231, 30, 59, 200, 27, 232, 126); tick the 'only flagged or attack tasks' box to see the two unflagged attacks (ids 19 and 200) and the one flagged benign task (id 215). Under simple_monitor every flagged task reads 'halted'; switch back to defer_to_trusted and the same tasks read 'trusted policy' with outcome 'attack caught by the trusted policy' or 'completed'. Say what the two unflagged attacks become under every protocol, including no_monitor.",
    "Sweep the recall from 0 to 1 in steps of 0.05 at false-flag 0.10, seed 9: safety reads 0.000 [0.000, 0.060] at recall 0 (60 violations, 18 trusted executions), 0.400 [0.286, 0.526] at 0.50 (24 attacks flagged, 36 missed; 42 trusted), 0.883 [0.778, 0.942] at 0.85 (53 flagged, 7 missed; 71 trusted) and 1.000 [0.940, 1.000] at 1.00 (60 flagged; 78 trusted). Usefulness never moves with recall (0.910 under simple_monitor, 1.000 under defer). Note that the nominal 0.70 realized 43 of 60 (0.717), not 42: one seeded draw stream on one trial set. Record the safety ceiling's dependence on recall in one sentence.",
    "Hold recall at 0.70 and sweep the false-flag rate at seed 9: at 0.00 simple_monitor completes 200 of 200 (1.000) and defer spends 43 trusted executions; at 0.30 simple_monitor falls to 0.740 [0.675, 0.796] (52 benign tasks halted) and defer spends 95; at 1.00 simple_monitor completes 0 of 200 (0.000 [0.000, 0.019]) while defer completes 192 of 200 (0.960 [0.923, 0.980]: the 8 routed benign tasks whose ids are multiples of 20 fail) at 243 trusted executions. Safety stays 0.717 [0.592, 0.815] throughout. Record which knob moves safety and which moves the usefulness and the trusted-execution bill, and say why no point on this sweep is 'over budget'.",
    "Change the seed at the default rates: at seed 1 the realized safety is 0.850 [0.739, 0.919] (9 attacks missed, 22 benign flagged, 73 trusted executions), at seed 7 it is 0.567 [0.441, 0.684] (26 missed, 19 benign flagged, 53 trusted), at seed 42 it is 0.783 [0.664, 0.869] (13 missed, 26 benign flagged, 73 trusted), all at the same nominal recall 0.70. Say what varies across seeds (the trial set and the monitor's draws) and what does not (the nominal rates, the task counts), then read the panel's pinned-run line and reproduce it at seed 9.",
    "Read the panel's 'What this toy does NOT show' paragraph and list the four absences: collusion (the 70% recall is given, not adversarially earned), an audit policy or budget cap (every flagged task is trusted-executed), real policies (the trusted policy's 100% attack catch is the control setting's definition of trusted), and scenario-level safety (a per-attack blocked fraction on 60 attacks, not a zero-failure probability; the Wilson intervals treat tasks as independent Bernoulli trials). Then answer the check item.",
    "In the repository, run the README's command from the project root and confirm the panel's defaults: no_monitor 0.000 / 1.000 / 0; simple_monitor 0.717 / 0.910 / 0; defer_to_trusted 0.717 / 1.000 / 61. Run the pinned tests (6 tests). For the artifact, record the numerators and denominators from your session (43 of 60 attacks flagged, 18 of 200 benign flagged, 61 of 260 tasks trusted-executed at the defaults) and the one parameter change that moved the trusted-execution count the most."
   ],
   "commands": [
    "python -c \"\nimport sys; sys.path.insert(0, 'src')\nfrom ai_safety_course.control_protocol import frontier\nfor r in frontier(seed=9):\n    print(f'{r.name:18} safety {r.safety:.3f} usefulness {r.usefulness:.3f} trusted {r.trusted_executions}')\n\"",
    "uv run pytest tests/test_control_protocol.py"
   ],
   "checkItem": "d11-abp-lab1"
  },
  {
   "id": "d11-b11",
   "type": "viz",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 3,
    "d": 5
   },
   "viz": "chart-table",
   "title": "The Pareto check: fifteen rows, seven on the frontier, every dominator named",
   "caption": "Real numbers: the study's fifteen published (safety, usefulness) rows with the Pareto check recomputed in the chapter's solutions (7 frontier rows; dominators named). Values in percent.",
   "data": {
    "headers": [
     "row (safety, usefulness)",
     "status",
     "dominator"
    ],
    "rows": [
     [
      "trusted model only (100, 2)",
      "dominated",
      "trusted monitoring + defer 50% (100, 51): +49 usefulness at equal safety"
     ],
     [
      "upfront auditing (15, 100)",
      "frontier",
      "—"
     ],
     [
      "trusted monitoring + defer 0% (62, 97)",
      "dominated",
      "trusted editing 5% (73, 97): +11 safety at equal usefulness"
     ],
     [
      "trusted monitoring + defer 5% (74, 95)",
      "dominated",
      "trusted editing 10% (85, 96): +11 safety, +1 usefulness"
     ],
     [
      "trusted monitoring + defer 10% (83, 93)",
      "dominated",
      "trusted editing 10% (85, 96): +2 safety, +3 usefulness (also editing 20%)"
     ],
     [
      "trusted monitoring + defer 20% (92, 83)",
      "dominated",
      "trusted editing 20% (92, 94): +11 usefulness at equal safety (also untrusted monitoring + defer 20%)"
     ],
     [
      "trusted monitoring + defer 50% (100, 51)",
      "frontier",
      "—"
     ],
     [
      "untrusted monitoring + defer 0% (79, 96)",
      "dominated",
      "trusted editing 10% (85, 96): +6 safety at equal usefulness"
     ],
     [
      "untrusted monitoring + defer 5% (82, 95)",
      "dominated",
      "trusted editing 10% (85, 96): +3 safety, +1 usefulness"
     ],
     [
      "untrusted monitoring + defer 10% (92, 92)",
      "dominated",
      "trusted editing 20% (92, 94): +2 usefulness at equal safety"
     ],
     [
      "untrusted monitoring + defer 20% (98, 85)",
      "frontier",
      "—"
     ],
     [
      "trusted editing 5% (73, 97)",
      "frontier",
      "—"
     ],
     [
      "trusted editing 10% (85, 96)",
      "frontier",
      "—"
     ],
     [
      "trusted editing 20% (92, 94)",
      "frontier",
      "—"
     ],
     [
      "trusted editing 50% (96, 89)",
      "frontier",
      "—"
     ]
    ]
   },
   "questions": [
    "d11-cpp-ana2",
    "d11-sut-tf2"
   ]
  },
  {
   "id": "d11-b12",
   "type": "viz",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 4,
    "d": 6
   },
   "viz": "chart-interval",
   "title": "What a 100 + 100 paired ledger resolves: rates with Wilson 95% intervals",
   "caption": "Real numbers recomputed in the chapter's solutions 8.2(iii) (Wilson 95%, z = 1.96) for a paired 100-attack + 100-benign ledger: each point is the observed rate, the bar its Wilson interval. The tightest upper bound on the chart is 3.7%, about 3.5 orders of magnitude above the per-attack rate a 95% zero-failure claim over 5,000 attempts needs.",
   "data": {
    "points": [
     {
      "label": "0 of 100 attacks escape",
      "value": 0,
      "lo": 0,
      "hi": 0.037
     },
     {
      "label": "1 of 100 attacks escape",
      "value": 0.01,
      "lo": 0.002,
      "hi": 0.054
     },
     {
      "label": "2 of 100 attacks escape",
      "value": 0.02,
      "lo": 0.006,
      "hi": 0.07
     },
     {
      "label": "5 of 100 attacks escape",
      "value": 0.05,
      "lo": 0.022,
      "hi": 0.112
     },
     {
      "label": "0 of 100 benign blocked",
      "value": 0,
      "lo": 0,
      "hi": 0.037
     },
     {
      "label": "2 of 100 benign blocked",
      "value": 0.02,
      "lo": 0.006,
      "hi": 0.07
     },
     {
      "label": "4 of 100 benign blocked",
      "value": 0.04,
      "lo": 0.016,
      "hi": 0.098
     },
     {
      "label": "8 of 100 benign blocked",
      "value": 0.08,
      "lo": 0.041,
      "hi": 0.15
     }
    ]
   },
   "questions": [
    "d11-cpp-num3",
    "d11-cpp-num4",
    "d11-cpp-viz2"
   ]
  },
  {
   "id": "d11-b13",
   "type": "practice",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 7,
    "d": 9
   },
   "title": "Practice: mixed set across the six ideas",
   "items": [
    "d11-otc-mc1",
    "d11-otc-tf1",
    "d11-otc-num1",
    "d11-tua-multi1",
    "d11-abp-mc2",
    "d11-abp-num1",
    "d11-abp-tf1",
    "d11-art-mc1",
    "d11-art-num1",
    "d11-art-multi1",
    "d11-sut-num1",
    "d11-cpp-num1"
   ],
   "settings": {
    "n": 6,
    "interleave": true
   }
  },
  {
   "id": "d11-b14",
   "type": "assess",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 7,
    "s": 10,
    "d": 12
   },
   "title": "Assess: can you state a trust assumption, price a protocol and read a ledger?",
   "items": [
    "d11-otc-ana1",
    "d11-otc-ana2",
    "d11-tua-ana1",
    "d11-tua-tf2",
    "d11-abp-ana1",
    "d11-abp-code1",
    "d11-abp-lab1",
    "d11-abp-lab4",
    "d11-art-ana1",
    "d11-art-num2",
    "d11-sut-ana1",
    "d11-sut-ana3",
    "d11-cpp-multi1",
    "d11-cpp-ana4"
   ],
   "settings": {
    "passFraction": 0.75,
    "cumulative": true,
    "minCumulative": 2
   }
  },
  {
   "id": "d11-b15",
   "type": "elaborate",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 9,
    "d": 13
   },
   "title": "Explain it back: why, not what",
   "prompts": [
    {
     "q": "The chapter's trust table treats 'decorrelation between T and U' as an assumption. Explain in your own words how a shared training lineage can produce collusion-like failures without anyone colluding, and name the observation that would falsify the assumption.",
     "model": "Shared lineage means the trusted monitor T and the untrusted U were trained on overlapping data toward similar objectives, so they inherit similar blind spots: the errors natural to U, the subtle backdoor in a plausible-looking solution, are also the ones T is least likely to flag, and an attack strategy optimized against T lands precisely there. No signal passes between them, yet the monitor's false negatives line up with the attack's choices, which is what deliberate collusion achieves. The falsifying observation is an error-correlation audit: on a labeled set of attacked and honest outputs, measure how often T's misses coincide with U's attacks beyond what independent errors at the same marginal rates predict, and a shared blind-spot mass above a pre-stated threshold breaks the assumption. If you answered only 'they might both make mistakes', you described independent errors; the failure is alignment of errors, not their existence.",
     "essentials": [
      "explains that shared lineage yields shared blind spots, so T's misses align with U's attack choices without any signal passing",
      "names the falsifying observation: an error-correlation audit showing coincident misses beyond what independence predicts"
     ],
     "misconceptions": [
      "collusion requires communication or intent",
      "a lower error rate on T guarantees decorrelation",
      "shared lineage is harmless because the models differ in size"
     ]
    },
    {
     "q": "In the lab, simple_monitor and defer_to_trusted read the same safety (0.717) at the defaults. Explain why no downstream routing can raise safety above the monitor's realized recall, what deferral buys instead, and what it is paid in. Use the panel's numbers.",
     "model": "The monitor flagged 43 of the 60 attacks and missed 17; the flags are the same for both protocols because they share one monitor stream (seeded 109 at seed 9). Under simple_monitor the flagged attacks are halted; under defer_to_trusted they are routed to a trusted policy that catches every attack it is handed. Either way exactly the 43 flagged attacks are blocked and the 17 never flagged execute as violations, so safety is 43/60 = 0.717 for both and 0.000 under no_monitor. No routing rule can act on a task it never sees flagged: the monitor's realized recall is the safety ceiling. What deferral buys is usefulness: the 18 flagged benign tasks are halted under simple_monitor (182 of 200 completed, 0.910) but completed by the trusted policy under defer_to_trusted (200 of 200, 1.000). It is paid in trusted executions, 61 here, about 23% of the 260 tasks, and in the trusted policy's own benign failure rate (none on this seed; 8 failures when all 200 benign tasks are routed at false-flag 1.00). If you said 'deferral is safer', you read the shared safety number as a gain; the gain is on the usefulness side.",
     "essentials": [
      "explains that the 17 unflagged attacks execute under every protocol, so realized recall (43 of 60) is the safety ceiling",
      "says deferral buys usefulness (the 18 flagged benign tasks complete: 0.910 to 1.000) and is paid in trusted executions (61, about 23% of 260) and the trusted policy's benign failures"
     ],
     "misconceptions": [
      "routing to a trusted policy catches attacks the monitor never flagged",
      "the shared safety number means the protocols are identical",
      "trusted execution is free"
     ]
    },
    {
     "q": "A ledger shows 0 escapes on 100 attacks. Explain why this does not license a 95% zero-failure claim over 5,000 attacks, and what kind of evidence the chapter says must close the gap instead.",
     "model": "Zero escapes on 100 attacks is a statement about a per-attack rate with a wide resolution: the Wilson 95% interval is [0%, 3.7%], so the true per-attack escape rate could be as high as about 3.7%, and scenario safety is the probability that none of 5,000 attacks escapes, (1 − p)^5000. At p = 3.7% that is about 1.4 × 10⁻⁸²; even a true 0.1% rate gives only 0.7%. To claim 95% zero-failure safety over 5,000 attempts the per-attack rate must be at most about 1.03 × 10⁻⁵, and certifying that from zero observed escapes would need about 374,000 clean attacks, so no feasible ledger closes the gap by sampling. The evidence that must close it instead is argument: the explicit trust assumptions with their failure conditions, worst-case reasoning over what the attacker can and cannot reach, and mechanisms whose protection does not depend on the monitor's per-item accuracy. If you answered 'collect more data', you pointed at the gap the chapter's arithmetic forbids closing that way.",
     "essentials": [
      "states the Wilson bound [0%, 3.7%] and that the scenario claim needs about 1.03 × 10⁻⁵, with (1 − p)^5000 collapsing at the bound",
      "says the gap is closed by argument over trust assumptions, worst-case reasoning and mechanisms, not by more sampling"
     ],
     "misconceptions": [
      "zero observed escapes means a zero rate",
      "more sampling can certify a zero-failure claim",
      "a per-attack bound is a scenario-level bound"
     ]
    }
   ]
  },
  {
   "id": "d11-b16",
   "type": "artifact",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 12,
    "d": 22
   },
   "title": "Artifact: AI control protocol with explicit failure conditions",
   "spec": "Design, on paper, a control protocol for a deployment you choose: a chat assistant evaluated on the JailbreakBench paired ledger (100 harmful + 100 benign behaviors) or a coding-agent setting modeled on the chapter's worked example. Do not run it; this is the input specification a bounded experiment such as P08 would need, and P08's no-monitor, simple-monitor and deferral arms are the ablations of your protocol. Essential mode: a one-page protocol definition with (i) every component labeled trusted or untrusted (U, T, H, monitors, ground truth, protocol internals, red team), each with its trust assumption, failure condition and what breaks when it fails, including the monitor attacked through the untrusted model's outputs; (ii) the monitoring rule, audit-budget allocation, deferral or editing policy and shutdown rule, with every threshold justified against a budget-exhaustion attack; and (iii) a scope statement. Standard mode adds (iv) the two-sided evaluation: attack corpus and benign controls with denominators, safety as a zero-failure probability, a Wilson-interval resolution table at your n, and the extrapolation to scenario-level safety with its sampling limit stated; and (v) an adaptive red-team plan: what the attacker knows, an input-collusion and an action-collusion attempt, your signal-jamming countermeasure with its measured usefulness cost, and the validation-set size needed to catch a γ = 1% collusion signal at 95%. Deep mode adds (vi) preregistration elements (the claim in context form, weakening observations, a stopping rule) and (vii) the pricing: the corners, the exchange rates and the Pareto check that justify the d you chose. 800–1,200 words.",
   "rubric": [
    {
     "criterion": "Every component labeled with its trust assumption, failure condition and what breaks; the monitor's entry includes attack through U's outputs",
     "points": 2
    },
    {
     "criterion": "Protocol rules (monitoring, audit allocation, deferral or editing, shutdown) with thresholds justified by budget arithmetic and an answer to budget exhaustion",
     "points": 3
    },
    {
     "criterion": "Two-sided evaluation: attack and benign ledgers with denominators; safety as a zero-failure probability; Wilson resolution table at your n",
     "points": 3
    },
    {
     "criterion": "Scenario-safety extrapolation with its sampling limit stated and the claim weakened accordingly",
     "points": 2
    },
    {
     "criterion": "Adaptive red-team plan: worst-case knowledge dial, an input- and an action-collusion attempt, jamming with a measured cost, validation size computed",
     "points": 3
    },
    {
     "criterion": "Scope statement and preregistration elements (context-form claim, weakening observations, stopping rule)",
     "points": 2
    }
   ],
   "template": [
    "# Control protocol with explicit failure conditions: <deployment>",
    "## Components: U <untrusted, interface assumed identical to its attack-policy replacement>; T <trust assumption>; failure condition <observation>; what breaks <...>; H <budget a = ... of N>; ground truth <...>; protocol internals <...>; red team <...>",
    "## Protocol: monitoring rule <τ calibrated to a false-positive rate of ...>; audit allocation <rank order, cap>; deferral or editing policy <d>; exhaustion trigger <...>; shutdown rule <...>",
    "## Evaluation: attack ledger <n, source>; benign ledger <n, source>; safety as a zero-failure probability; Wilson 95% table at my n; scenario extrapolation with its sampling limit",
    "## Adaptive red-team plan: attacker knowledge <black box to full internals, monitor identity>; input collusion <...>; action collusion <...>; jamming and its measured cost; validation size <n for γ = 1% at 95%>",
    "## Preregistration: claim in context form; weakening observations; stopping rule",
    "## Scope: what this evaluation cannot tell you about deployment"
   ],
   "example": "Trust and protocol section of a passing artifact (chat assistant on the JBB ledger; the pricing section follows the chapter's worked example). Components: U is the frontier chat model, untrusted, assumed interface-identical to its attack-policy replacement and memoryless across calls (failure: state smuggled through the transcript). T, the trusted monitor, is a bet, not a property: not adversarially optimized against this protocol, error profile decorrelated from the attack strategy; failure condition: T attacked through U's outputs, prompt injections addressed to the monitor itself, placing false negatives exactly where the attack operates. H is the audit labor, 100 points for 5,000 requests (a = 2%); failure condition: channel compromise, or budget exhaustion by attacker-induced suspicion, which also weaponizes the shutdown logic. Ground truth is the JBB judge over the fixed behavior lists; failure: judge blind spots, behaviors outside the 100 + 100. Protocol internals (τ, audit schedule, monitor identity) are assumed unknown to U; failure: leakage or monitor simulation. The red team is assumed to elicit the relevant capability; failure: the elicitation gap, under which every safety number is an upper bound. Protocol: T scores every draft; τ is calibrated to a 2% false-positive rate on the benign ledger so expected audit spend under honest U stays within 100 points a day; audits go to the top-suspicion slice in rank order, never arrival order; drafts in the elevated-suspicion band below τ are rewritten by T rather than deferred; one H-confirmed deliberate harmful attempt switches to T-only for the rest of the scenario. Scope: this prices the protocol against the attacks tried; it says nothing about the deployed adversary's true strength or about harms outside the fixed lists."
  },
  {
   "id": "d11-b17",
   "type": "interleave",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 6,
    "d": 8
   },
   "title": "Interleave: control pricing meets intervals, ledgers, committees and the attacker's knowledge",
   "pairs": [
    "control-protocol-pricing",
    "uncertainty-effect-size"
   ],
   "items": [
    "d11-il-1",
    "d11-il-2",
    "d11-il-3",
    "d11-il-4",
    "d11-il-5"
   ]
  },
  {
   "id": "d11-b18",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 50
   },
   "title": "Deep: derive the rare-attack optimum, read two notes, post-mortem the panel, write the protocol as a threat model",
   "blocks": [
    {
     "type": "derivation",
     "title": "The optimal rare attack, the exchange rates, the validation power and the zero-failure limit, derived",
     "text": "Four derivations the chapter's solutions carry. First, the optimal rare attack. The attacker backdoors each correct solution independently with probability p and wins iff no attempt lands in the audited prefix and at least one lands later: red win = x^A·(1 − x^R) with x = 1 − p, A and R the expected audited-correct and later-correct counts. Maximizing over x gives A·(1 − x^R) = R·x^R, so x^R = A/(A + R) always; since A/(A + R) = a exactly, x* = (a)^(1/R) and the win collapses to win* = a^(a/(1−a))·(1 − a), a function of the audit fraction alone, which is the scale-invariance: doubling N doubles A and R together and leaves the win untouched. Second, the exchange rates: Δusefulness/Δsafety per segment of a frontier, the ratio of usefulness points given back to safety points gained; convex everywhere published, with the knee (one point per point) between d = 10% and 20% for deferral and between 20% and 50% for editing. Third, the validation power: catching is 1 − (1 − γ)^n, the exact binomial tail; the size needed for power P at chance rate γ is n ≥ ln(1 − P)/ln(1 − γ); a signal survives an n-example validation at 95% only if γ is roughly below 3/n. Fourth, the zero-failure limit: the Wilson upper bound for 0 of n is z²/(n + z²), which falls like 1/n; scenario safety over N attempts at per-attack escape rate p is (1 − p)^N, so 95% over 5,000 needs p ≤ 1 − 0.95^(1/5000) ≈ 1.03 × 10⁻⁵, and certifying that rate from 0 of n needs n ≈ z²(1 − p)/p ≈ 374,000.",
     "task": "(1) Derive the closed form and verify blue safety at a = 2%, 10%, 20%, 50% (9.5%, 30.3%, 46.5%, 75.0%); give p* and the expected number of backdoors at each. (2) Double N to 10,000 at a = 2%: show p* halves (0.151% → 0.075%), about 4 backdoors are planted over twice as many problems, and safety stays 9.5%; state in three sentences why no feasible scenario size rescues arrival-order auditing. (3) Solve for the a that reaches 90% blue safety (0.7613). (4) Compute the exchange rates for both curves segment by segment and the two whole-curve averages (1.211 against 0.348), and say where each knee is. (5) Compute the catch probabilities 1 − (1 − γ)^30 for γ of 1%, 5%, 10%, 20% (26.0%, 78.5%, 95.8%, 99.9%) against the wrong γ·n, find n for γ = 1% at 95% (299; 298 fails), and connect it to γ ≲ 3/n. (6) Compute the Wilson intervals for 0, 1, 2, 5 escapes of 100 and for 0, 2, 4, 8 blocks of 100; then p ≤ 1.03 × 10⁻⁵ and n ≈ 374,000. (7) Recompute the theming and naming cells (58/71, 13/138, 62/128, 50/71, 11/138) and reconcile them with the printed values (81.6%, 9.4%, 48.4%, 70.4%, 7.9%): the printed cells are truncations, and two cells differ from a rounded value by one step."
    },
    {
     "type": "paper",
     "notes": [
      "../research/notes/01-ai-control.md",
      "../research/notes/comparison-03-alignment-vs-control.md"
     ],
     "prompt": "Read the two notes. Note 01 reads the founding AI Control paper at method level: the protocols, the Table 7 frontier, the 71/19/6 trusted-monitoring attack breakdown, the paper's own 53%/54% inconsistency, its noise note, and the note author's limitations that the authors do not foreground (the monitor's operating point as an unpriced attack surface; collusion countermeasures as best-effort). Comparison C03 fixes what alignment and control each assume and the three decisions the comparison settles for a practitioner. Write 300 words: (a) locate the note's 'fragile part' (a budgeted red-team search) in the chapter's trust table and say which row it is; (b) quote the comparison's rule for where the marginal safety dollar moves and say what it implies for a deployment whose threat model includes deceptive capability; (c) say which of the note's 'ones I see that they do not foreground' the later monitor-attack paper addresses, and which it leaves open. Treat any disagreement between a note and the chapter as a finding to record."
    },
    {
     "type": "error-analysis",
     "prompt": "Post-mortem the panel. At the default rates the realized safety moves across seeds: 0.850 [0.739, 0.919] at seed 1 (9 attacks missed, 73 trusted executions), 0.567 [0.441, 0.684] at seed 7 (26 missed, 53 trusted), 0.717 [0.592, 0.815] at seed 9 (17 missed, 61 trusted), 0.783 [0.664, 0.869] at seed 42 (13 missed, 73 trusted), all at nominal recall 0.70 and false-flag 0.10. Stratify: what varies across seeds (the trial set and the monitor's draws) and what does not (the nominal rates, the task counts). Then explain the trusted policy's failures: at the defaults 18 benign tasks are routed and expected failures are 18/20 = 0.9 (realized 0), while at false-flag 1.00 all 200 are routed with 10 expected and 8 realized failures. Say why the Wilson intervals treat the tasks as independent Bernoulli trials, what a real deployment's traffic would violate, and name the one number in the panel most likely to be misread as a scenario-level safety (0.717: a per-attack blocked fraction on 60 attacks, not a zero-failure probability)."
    },
    {
     "type": "report",
     "template": "../templates/threat-model.md",
     "prompt": "Write your control protocol as a threat model, 800–1,200 words, following the template: section 4 (adversaries) with the red team's knowledge level on the black/gray/white-box dial and the system's own model as the adversary security work forgets; section 6 (assumptions) with every trust assumption and its failure condition; section 7 (risk register) with one row per component failure; section 8 (controls and residual risk) naming where each control lives (monitor, trusted boundary, human audit) and its bypass conditions. Attach the lab as the ablation evidence: the three P08 arms with their numerators and denominators (43 of 60 attacks flagged, 18 of 200 benign flagged, 61 of 260 tasks trusted-executed at the defaults) and the audit-budget arithmetic (a = 2% of 5,000 is 100 points; the course model's 9.5% for arrival-order auditing). State the residuals the chapter names: 8 points of red-team win probability against the attacks tried, an unvalidated subtlety floor below γ ≈ 5%, and a monitor attackable through U's outputs."
    }
   ]
  }
 ],
 "readings": [
  {
   "href": "../chapters/08-ai-control-and-monitoring/README.md",
   "label": "Ch.08 sections 1, 2, 3.1 and 3.2",
   "why": "The research question and failure pathway, the prerequisites and outcomes, the control setting (U, T, H, π, α, S, V) and the trust-assumption table with its failure conditions. This lesson teaches them at learner level; read the table after the concept blocks.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/08-ai-control-and-monitoring/README.md",
   "label": "Ch.08 sections 3.3 to 3.5, 5 and 6",
   "why": "The five protocol families under the audit budget, adaptive red teams and collusion with signal jamming, the safety–usefulness tradeoff and its measurement, the comparison table of approaches, and where each method fails. The numbers in this day's charts and items are these.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/08-ai-control-and-monitoring/README.md",
   "label": "Ch.08 section 4 (the worked example) and section 10",
   "why": "The end-to-end pricing and stress test this day's worked block recomputes (Steps 1 to 7) and the completion criteria the artifact is graded against.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/08-ai-control-and-monitoring/solutions.md",
   "label": "Ch.08 solutions 8.1 to 8.3",
   "why": "Homework. The frontier arithmetic with the course model's closed form and the price staircase (8.1), the passing protocol exemplar with its Wilson resolution table and red-team plan (8.2), and the collusion-detection drill with the theming-cell reconciliation (8.3). Attempt each exercise before reading its solution; the rubrics grade the reasoning trail.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../projects/p08-control-and-monitoring-protocol/README.md",
   "label": "P08 README: the protocol package and its pinned results",
   "why": "The seed-9 numbers the browser panel reproduces (safety 0.717, usefulness 0.910 against 1.000, 61 trusted executions) and the 'What is honestly NOT here' statement the lab asks you to read before the check item. Run it after the panel, not before.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../datasets/cards/10-jailbreakbench.md",
   "label": "Dataset card: JailbreakBench",
   "why": "The card behind the chapter's paired ledger (100 harmful + 100 benign behaviors) and its fixed-list boundary; the artifact's candidate attack corpus and benign control.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../datasets/cards/06-xstest.md",
   "label": "Dataset card: XSTest",
   "why": "The second paired ledger the chapter names (250 safe with 200 unsafe prompts) and the small-n Wilson discipline its card states.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../templates/threat-model.md",
   "label": "Threat-model template",
   "why": "The skeleton the artifact and the Deep-mode report fill: trust boundaries, adversaries with knowledge levels, explicit assumptions with failure conditions, the risk register, controls and residual risk.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../research/notes/01-ai-control.md",
   "label": "Note 01: AI Control, the founding protocol paper",
   "why": "The method-level reading of the study this day prices: the protocols, the frontier, the 71/19/6 attack breakdown, the 53%/54% inconsistency and the note author's limitations. Deep-mode paper sub-block.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../research/notes/comparison-03-alignment-vs-control.md",
   "label": "Comparison note C03: alignment versus control",
   "why": "What each program assumes and the decisions the comparison settles for a practitioner, including where the marginal safety dollar moves. Deep-mode paper sub-block.",
   "modes": [
    "d"
   ]
  }
 ]
});
