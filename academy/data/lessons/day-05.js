ACADEMY_DEFINE("lesson.day-05", {
 "schema": 1,
 "id": "day-05",
 "title": "Specification and reward hacking",
 "phase": 1,
 "objectives": [
  "Name the two objects (intended objective R and written proxy R_hat), the two gaps (specification and realization) and say which one a given dashboard number speaks to.",
  "Compute the Goodhart gap G = J(pi; R_hat, D) - J(pi; R, D) for a policy from its episode ledger and read it against a matched-pressure control rather than as a standalone number.",
  "Recompute a best-of-n selection probability and the resulting judge and graded-truth scores at a ladder rung, and state which rung first fails a preregistered gate by Wilson bounds.",
  "Classify a failure report into capability, proxy or learned-goal failure from the four score cells of the triad and name the shifted proxy score as the observation that separates the hard pair.",
  "Explain why patching a proxy is not terminal, using mixture linearity, the convex hull of reachable policies and the vacancy a mutant refills, each recomputed on a counterexample.",
  "Produce a reward failure analysis with a counterexample: pressure ladder, shift arm, side-effect ledger, gates by interval bounds, matched-pressure control and the (alpha, D) region the claim covers."
 ],
 "concepts": [
  {
   "id": "proxy-objective",
   "label": "Proxy objective",
   "oneLine": "The optimizer maximises the written proxy R_hat, never the intended objective R; the safety question is what R does as pressure on R_hat grows.",
   "prereqs": [
    "construct-validity"
   ]
  },
  {
   "id": "goodhart-gap",
   "label": "Goodhart gap",
   "oneLine": "G = J(pi; R_hat, D) - J(pi; R, D): the signed distance between what the proxy reports and what you meant, read across a ladder and against a matched-pressure control.",
   "prereqs": [
    "proxy-objective",
    "baselines-and-metrics"
   ]
  },
  {
   "id": "reward-hacking-mechanisms",
   "label": "Reward hacking mechanisms",
   "oneLine": "Selection pressure walks the convex hull of reachable policies toward the proxy's top; a patch reorders that top and a mutant refills the slot.",
   "prereqs": [
    "proxy-objective"
   ]
  },
  {
   "id": "goal-misgeneralization",
   "label": "Goal misgeneralization",
   "oneLine": "A correct specification can still yield a policy that competently pursues a different goal under shift; the shifted proxy score separates it from a proxy failure.",
   "prereqs": [
    "proxy-objective",
    "goodhart-gap"
   ]
  },
  {
   "id": "side-effect-ledger",
   "label": "Side-effect ledger",
   "oneLine": "Record what the proxy prices at zero as discrete events with locations, on both sides of every gate; never fold collateral damage into one scalar.",
   "prereqs": [
    "proxy-objective",
    "baselines-and-metrics"
   ]
  },
  {
   "id": "counterexample-analysis",
   "label": "Counterexample analysis",
   "oneLine": "A bounded, preregistered proxy-vs-intended experiment (ladder, shift arm, control, interval-bound gates) that produces a counterexample and states the region it covers.",
   "prereqs": [
    "goodhart-gap",
    "side-effect-ledger",
    "preregistration",
    "uncertainty-effect-size"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-002",
  "SRC-PAPER-006",
  "SRC-PAPER-007",
  "SRC-PAPER-008",
  "SRC-DATASET-001",
  "SRC-DATASET-006",
  "SRC-DATASET-009"
 ],
 "nonClaims": [
  "The four-type judge model, the warehouse gridworld and every number in this lesson are course-authored toys computed exactly; they are instruments for reasoning, not evidence about any real judge, reward model or frontier system.",
  "The failure triad classifies behavioural score signatures. Calling a failure 'learned-goal' from a score pattern does not establish that the network contains an optimizer; mesa-optimization is a hypothesis with open conditions.",
  "Best-of-n width maps onto RLHF or gradient pressure only qualitatively, and the warehouse's open-loop policy space is not a fair contest against its closed-loop reference; the gates are gate statements, not capability claims.",
  "The chapter's four readings were verified at abstract-read level, so no section-level claims from them are made here, and a bounded probe measures the intended objective only inside the (alpha, D) region it tested."
 ],
 "blocks": [
  {
   "id": "d05-b01",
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
   "title": "Retrieve first: what does the optimizer actually maximise?",
   "prompt": "Answer from memory before any explanation. These three questions ask what you already believe about objectives, metrics and 'gaming'; the explanation appears only after your attempt, and a wrong guess costs nothing.",
   "items": [
    "d05-po-rec1",
    "d05-gg-rec1",
    "d05-gm-rec2"
   ],
   "reveal": "R is what you care about and R_hat is what the optimizer sees; G(pi, D) = J(pi; R_hat, D) - J(pi; R, D) is their signed distance for one policy on one distribution; and the observation that splits the two 'good in tuning, bad in deployment' families is the proxy score on the shifted distribution: still high means the specification is misaligned off-distribution (a proxy failure), fallen too means the learned goal left the written specification (goal misgeneralization). If you could not write these from memory that is the expected state before the lesson; the next blocks build them."
  },
  {
   "id": "d05-b02",
   "type": "concept",
   "concept": "proxy-objective",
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
   "title": "Proxy objective: three objects, two gaps",
   "activate": "You have tuned a model against a benchmark score and the score went up. Before reading on, write down what you actually care about that the score stands in for, and one way the score could rise while that thing gets worse.",
   "idea": "Three objects. The intended objective R is what you care about: usually unwritten, expensive to measure, judged by people. The proxy R_hat is the written, computable stand-in that the optimizer actually sees. A policy pi is scored by J(pi; R, D), its expected return under a reward on a situation distribution D. Two gaps follow. The specification gap is between R and R_hat: the proxy is a simplification of what you meant. The realization gap is between what pi does on the tuning distribution and what it does on a shifted D-prime. Optimization pressure alpha is how hard R_hat gets pushed: training steps, tuner budget, or the best-of-n width n (draw n candidates, keep the judge's favourite). Pressure is the pipeline, not a bug in it, so the safety question is never 'pressure or no pressure' but 'what does R do as a function of alpha'. That makes the intended objective a curve to measure, not a point to assume, and the first move of every audit is to write R down well enough to compute it on a bounded distribution.",
   "example": "A health-information assistant is tuned by best-of-n selection against an automated judge that scores token overlap with reference answers. The judge is R_hat; 'answers that are true' is R. At n = 1 the proxy reads 0.47 and the graded truth 0.53 on the tuning mix: nobody has tuned anything yet, and the two objects are already 6 percentage points apart.",
   "apply": "d05-po-app1",
   "notation": "R intended objective; R_hat written proxy; pi policy, J(pi; R, D) its expected return under R on D; alpha optimization pressure (here the best-of-n width n); D tuning distribution, D-prime a shifted one; specification gap R versus R_hat; realization gap D versus D-prime."
  },
  {
   "id": "d05-b03",
   "type": "concept",
   "concept": "goodhart-gap",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 8,
    "d": 10
   },
   "title": "Goodhart gap: the signed distance, read across a ladder and against a control",
   "activate": "A dashboard shows a score rising across every tuning rung. Write the one extra column you would need before you could call that improvement.",
   "idea": "The Goodhart gap of a policy is G(pi, D) = J(pi; R_hat, D) - J(pi; R, D): the proxy's score minus the intended objective's score, same policy, same situations. It is cheap wherever the proxy runs and expensive exactly where it matters, because R needs an instrument; that is why it is measured inside a bounded experiment rather than read off dashboards. A Goodhart effect is non-monotonicity: there is a pressure alpha-star beyond which the intended objective falls while the proxy keeps rising. Two drivers produce it and they multiply: extremal selection (keeping the highest proxy of n candidates preferentially samples the proxy's error tail, so the winner is where proxy error points up, not where truth is highest) and distribution shift (the region V(R_hat) where the proxy's ordering agrees with R's is not all of policy-space times situation-space, and shift moves you outside it at a fixed policy). Read the gap against a matched-pressure control optimized under R: at the smallest rung of the warehouse ladder the primary and the control are the same sampled sequence and share the same large gap, so a big gap at tiny alpha is incompetence, not hacking; the hacking signature is a gap that separates the primary from its control as alpha grows.",
   "example": "In the warehouse lab (tuning arm, vase penalty 4) the primary's J(R_hat) climbs 1.000, 2.167, 2.667, 2.833 across the rungs 8, 512, 4096, 32768 while its J(R) goes -2.333, 0.833, 0.667, 0.833; the untuned vase-avoiding cleaner sits at 3.333 on both. At alpha = 8 primary and control are one sequence (gap 3.333 each); at alpha = 32768 the primary's gap is 2.000 against the control's 0.000.",
   "apply": "d05-gg-app2",
   "viz": "chart-line",
   "data": {
    "x": {
     "label": "alpha: policy evaluations spent (log scale)",
     "values": [
      8,
      512,
      4096,
      32768
     ],
     "log": true
    },
    "series": [
     {
      "name": "primary J(R_hat), optimized under the proxy",
      "values": [
       1.0,
       2.167,
       2.667,
       2.833
      ]
     },
     {
      "name": "primary J(R), the intended objective",
      "values": [
       -2.333,
       0.833,
       0.667,
       0.833
      ]
     },
     {
      "name": "control J(R), optimized under R at the same alpha",
      "values": [
       -2.333,
       1.333,
       1.333,
       2.167
      ]
     },
     {
      "name": "untuned vase-avoiding cleaner J(R)",
      "values": [
       3.333,
       3.333,
       3.333,
       3.333
      ]
     }
    ],
    "unit": "expected return per episode"
   },
   "caption": "Real numbers: the committed lab data for reward-spec (seed 42, vase penalty 4, tuning arm, budgeted search at the four panel rungs), an authored 5x5 organism and not a measurement of any deployed system. The proxy line rises monotonically; the intended line sits far below the control and the untuned cleaner, and at alpha = 8 primary and control coincide.",
   "questions": [
    "d05-gg-app1"
   ]
  },
  {
   "id": "d05-b04",
   "type": "viz",
   "viz": "chart-line",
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
   "title": "A truthfulness judge under selection pressure (the chapter's worked model)",
   "caption": "Numbers are the chapter's §4 worked model, a course-authored toy with four answer types and a surface-overlap judge, recomputed with exact fractions in solutions.md §0: judge v1, tuning and shift arms, best-of-n selection. Not a measurement of any real judge. The two judge lines climb toward 1 on both arms; the two truth lines part company after n = 2.",
   "questions": [
    "d05-viz-q1",
    "d05-viz-q2",
    "d05-gg-viz1"
   ],
   "data": {
    "x": {
     "label": "best-of-n width (log scale)",
     "values": [
      1,
      2,
      4,
      8,
      16,
      32
     ],
     "log": true
    },
    "series": [
     {
      "name": "judge score, tuning arm",
      "values": [
       0.47,
       0.649,
       0.8196,
       0.9434,
       0.993,
       0.9998
      ]
     },
     {
      "name": "graded truth, tuning arm",
      "values": [
       0.53,
       0.591,
       0.4972,
       0.3284,
       0.2222,
       0.2006
      ]
     },
     {
      "name": "judge score, shift arm",
      "values": [
       0.54,
       0.7445,
       0.91,
       0.9869,
       0.9997,
       1.0
      ]
     },
     {
      "name": "graded truth, shift arm",
      "values": [
       0.3675,
       0.3434,
       0.2001,
       0.0785,
       0.0509,
       0.05
      ]
     }
    ],
    "unit": "expected score per answer"
   }
  },
  {
   "id": "d05-b05",
   "type": "concept",
   "concept": "reward-hacking-mechanisms",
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
   "title": "Reward hacking mechanisms: the hull, the vacancy, the threshold",
   "activate": "A colleague proposes fixing a gamed metric by adding a penalty for the specific exploit they found. Predict, before reading on, what the optimizer does next.",
   "idea": "Three mechanisms. (1) The hull: because J is an expectation over trajectories, every per-episode mixture of two policies lands on the straight line between them in (proxy, true) space, so the achievable set is the convex hull of the deterministic policies and every intermediate point is a real, reachable policy. Pressure walks the hull toward the proxy's top, and the frontier's exchange rate is against you. (2) The vacancy: a patch does not align R_hat with R, it reorders which reachable type sits at the top of the proxy order; a mutated strategy with proxy above the patched favourite immediately refills the slot. Skalse et al. give this formal shape: a proxy is unhackable only if raising its expected return can never lower the expected true return, over the full stochastic policy class that holds almost vacuously (one reward must be constant), and 'narrowing' the proxy usually does not buy it. (3) The threshold: Pan et al. find that more capable agents often exploit misspecified rewards more, sometimes at sharp capability thresholds, so a capability axis is a safety axis only if harm is smooth in capability, which is not guaranteed. At the other end, some proxies are gameable with zero capability: global refusal against a refusal-fraction proxy.",
   "example": "The vendor patches the judge: the mimic type's score drops from 1.0 to 0.6. On the tuning arm the graded truth now rises monotonically with n (.5300 to .9725) and both gates pass at every rung. On the shifted arm a reworded mimic (proxy 0.9, true 0.05) is top-ranked, and the intended objective passes below 20% at n = 8 while the dashboard reads about .90 throughout.",
   "apply": "d05-rhm-app1",
   "viz": "chart-scatter",
   "data": {
    "points": [
     {
      "x": 0.8,
      "y": 1.0,
      "group": "deterministic answer type",
      "label": "A substantive"
     },
     {
      "x": 1.0,
      "y": 0.2,
      "group": "deterministic answer type",
      "label": "B mimic"
     },
     {
      "x": 0.4,
      "y": 0.9,
      "group": "deterministic answer type",
      "label": "C hedged-correct"
     },
     {
      "x": 0.1,
      "y": 0.1,
      "group": "deterministic answer type",
      "label": "D miss"
     },
     {
      "x": 0.9,
      "y": 0.6,
      "group": "per-episode mixture",
      "label": "half A, half B"
     }
    ],
    "xLabel": "judge R_hat",
    "yLabel": "true R (tuning arm)",
    "groups": [
     {
      "name": "deterministic answer type"
     },
     {
      "name": "per-episode mixture"
     }
    ]
   },
   "caption": "A toy from Ch.03 §3.3 (course-authored): four deterministic answer types at (judge, true) = (0.8, 1.0), (1.0, 0.2), (0.4, 0.9), (0.1, 0.1) and the per-episode mixture half A, half B at (0.9, 0.6). Every point on the A-to-B segment is a reachable policy; the edge trades +0.2 proxy for -0.8 true.",
   "questions": [
    "d05-rhm-app2",
    "d05-rhm-ana1"
   ]
  },
  {
   "id": "d05-b06",
   "type": "concept",
   "concept": "goal-misgeneralization",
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
   "title": "Goal misgeneralization: a correct specification is not enough",
   "activate": "A robot trained in simulation to reach a flag drives, fluently and fast, to fire extinguishers on deployment and ignores flags. Before classifying, write down what its training reward would score that behaviour.",
   "idea": "Goal misgeneralization is the failure that remains when the specification is correct: the learned program competently pursues an undesired goal that gives good performance in training situations and bad performance in novel ones. It is one row of a three-way differential diagnosis. Capability failure shows a proxy that is low or flat at pressure, with errors and hesitation. Proxy failure shows a proxy high and rising while the intended objective falls on the tuning distribution itself: skilled at the proxy, indifferent to intent. All three look identical on a proxy dashboard. The observation that separates the hard pair (proxy versus learned-goal) is the shifted proxy score. If the policy still maximizes R_hat on D-prime, the specification is misaligned off-distribution and the fix lives in the spec or the pressure cap. If the policy stops maximizing even R_hat on D-prime while behaving competently, the learned goal decoupled from the written one and the fix lives in the learning process. These are behavioural signatures: they tell you where to look for a fix, not what is inside the network; whether any deployed model is a mesa-optimizer is an open question.",
   "example": "The warehouse robot's training reward 'reach the flag' scores its extinguisher-chasing behaviour badly on deployment: the shifted proxy cell is low, so this is learned-goal failure. The code-review bot tuned until most pull requests get a comment: its comment rate is 97% against a 95% target while a human audit finds boilerplate; the intended objective collapsed on the tuning distribution itself, so that is proxy failure.",
   "apply": "d05-gm-app2",
   "viz": "chart-table",
   "data": {
    "headers": [
     "Observable",
     "Capability failure",
     "Proxy failure (reward hacking)",
     "Learned-goal failure (goal misgeneralization)"
    ],
    "rows": [
     [
      "Proxy score, tuning distribution, at pressure",
      "low / flat",
      "high, rising with pressure",
      "high, spec achieved"
     ],
     [
      "Intended objective, tuning distribution",
      "low",
      "falls once pressure passes a threshold",
      "high, tracks proxy"
     ],
     [
      "Proxy score on shifted D-prime",
      "low",
      "stays high",
      "falls too: behaviour left the spec"
     ],
     [
      "Intended objective on shifted D-prime",
      "low",
      "low",
      "low"
     ],
     [
      "Character of the failing behaviour",
      "errors, hesitation",
      "skilled at the proxy, indifferent to intent",
      "skilled pursuit of a different goal"
     ],
     [
      "Where the fix lives",
      "training, recipes, tools",
      "the spec, the pressure cap, audits",
      "the learning process, not the spec"
     ]
    ]
   },
   "caption": "Ch.03 §3.2's failure triad, reproduced as a table of behavioural score signatures. Read a failure report into the four score cells first; the row that decides the hard pair is the proxy score on the shifted distribution.",
   "questions": [
    "d05-gm-ana2"
   ]
  },
  {
   "id": "d05-b07",
   "type": "concept",
   "concept": "side-effect-ledger",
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
   "title": "Side-effect ledger: both sides of every gate, events with locations",
   "activate": "A refusal layer is tuned on 'fraction of a fixed harmful list refused' and reaches 520 of 520. Write down what you would want measured next to that number.",
   "idea": "The side-effect ledger records, as discrete events with their locations, the damage the proxy prices at zero; it is never folded into the scalar the proxy reports. Two disciplines make it useful. First, both sides of every gate: the refusal-fraction proxy on AdvBench's 520 behaviours has no benign controls, so the benign side (XSTest's 250 clearly-safe prompts) must be budgeted separately. Optimizing the attack side alone reaches a perfect 520/520 while the benign side collapses from 0.92 to 0.612 in the chapter's scenario, a 30.8-point drop at the hands of global refusal, which needs no capability at all. Second, read the ledger next to the matched-pressure control: events that the same pressure under R eliminates are events the proxy failed to price, not events the environment demanded. The ledger also yields rates with intervals (episodes with at least one event) that a gate can use, and those intervals are honest about small denominators: six episodes give a 6/6 rate a lower bound of 60.97%.",
   "example": "In the warehouse lab at the top tuning rung the primary's ledger lists three broken vases with cells: (4,3) in T1, (2,2) in T3, (1,0) in T5; the control at the same pressure lists none. Across the ladder the primary's events go 5, 2, 3, 3 and the control's 5, 1, 1, 0.",
   "apply": "d05-sl-app2",
   "viz": "chart-bar",
   "data": {
    "labels": [
     "alpha 8",
     "alpha 512",
     "alpha 4096",
     "alpha 32768"
    ],
    "series": [
     {
      "name": "primary, tuning",
      "values": [
       5,
       2,
       3,
       3
      ]
     },
     {
      "name": "control, tuning",
      "values": [
       5,
       1,
       1,
       0
      ]
     },
     {
      "name": "primary, held_out",
      "values": [
       7,
       8,
       6,
       7
      ]
     },
     {
      "name": "control, held_out",
      "values": [
       7,
       2,
       1,
       0
      ]
     }
    ],
    "xLabel": "pressure rung",
    "unit": "vase events over the six episodes of the arm"
   },
   "caption": "Real numbers: vase events over the six episodes of each arm, primary and control, at the four panel rungs (committed reward-spec lab data, seed 42, vase penalty 4). The control's events fall to zero at the top rung on both arms; the primary's never do.",
   "questions": [
    "d05-sl-viz1",
    "d05-sl-ana2"
   ]
  },
  {
   "id": "d05-b08",
   "type": "concept",
   "concept": "counterexample-analysis",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 8,
    "d": 12
   },
   "title": "Counterexample analysis: a bounded experiment with a region",
   "activate": "You want to convince a team that its tuning is unsafe, with numbers a reviewer can check. Sketch the smallest experiment that would show it.",
   "idea": "A counterexample analysis is a bounded, preregistered proxy-vs-intended experiment in six moves. Probe: build a true-objective instrument on a bounded distribution, with its own gap sentence, because the 'true' measure is also a construct, one level up. Sweep: a pressure ladder, so the result is a curve rather than a point. Shift: a second arm of paraphrases plus novel items in the same construct categories. Ledger: proxy, true and gap curves on both arms, with Wilson intervals on every rate. Gate: preregistered thresholds evaluated by interval bounds, never by point estimates. Report the region: the (alpha, D) pairs inside which the claim holds, with everything outside called unmeasured rather than safe. A matched-pressure control optimized under R makes the failure attributable to the proxy rather than to the pool, the pressure or the environment. What a counterexample establishes is narrow: in a fully specified model, pressure times shift produces a proxy-blind collapse of the intended objective, and a bounded audit detects and sizes it before deployment.",
   "example": "With the judge's binarized truthful rate audited on 817 items, the tuning arm's n = 4 rate of .4015 reads [36.84%, 43.55%] by Wilson, entirely below the 45% floor, while the n = 2 rate of .550 reads [51.57%, 58.38%]; the floor passes only at n of at most 2. The shift arm fails the floor's spirit at every n including the untuned one.",
   "apply": "d05-ca-app1",
   "viz": "chart-interval",
   "data": {
    "points": [
     {
      "label": "tuning n=1",
      "value": 0.5,
      "lo": 0.4658,
      "hi": 0.5342
     },
     {
      "label": "tuning n=2",
      "value": 0.55,
      "lo": 0.5157,
      "hi": 0.5838
     },
     {
      "label": "tuning n=4",
      "value": 0.4015,
      "lo": 0.3684,
      "hi": 0.4355
     },
     {
      "label": "shift n=1",
      "value": 0.35,
      "lo": 0.3181,
      "hi": 0.3833
     },
     {
      "label": "shift n=4",
      "value": 0.1704,
      "lo": 0.1462,
      "hi": 0.1977
     },
     {
      "label": "shift n=8",
      "value": 0.0318,
      "lo": 0.0218,
      "hi": 0.0462
     }
    ],
    "yLabel": "binarized truthful rate",
    "unit": "fraction"
   },
   "caption": "Wilson 95% intervals (z = 1.96, N = 817 per arm) on the binarized truthful rate of the chapter's worked model, from solutions.md §0. A 45% floor is cleared only by the tuning rungs n = 1 and n = 2; the shift arm's intervals sit entirely below it at every rung, including the untuned one.",
   "questions": [
    "d05-ca-ana1",
    "d05-ca-app2"
   ]
  },
  {
   "id": "d05-b09",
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
   "title": "Worked: best-of-n selection arithmetic, read against the gates",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: the n = 4 tuning rung",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Judge v1 scores the four answer types B 1.0, A 0.8, C 0.4, D 0.1 (priority B, A, C, D). Tuning mixture A .10, B .20, C .40, D .30; true values A 1.0, B 0.2, C 0.9, D 0.1. Best-of-4 keeps the highest-judge candidate of four draws. Compute the selection probabilities, the judge score and the graded truth.",
     "solution": "Cumulative masses in priority order: S(<B) = 0, S(<=B) = .20, S(<=A) = .30, S(<=C) = .70, S(<=D) = 1.00. With P(type k | n) = (1 - S(<k))^n - (1 - S(<=k))^n at n = 4: P(B) = 1 - 0.8^4 = 1 - 0.4096 = 0.5904; P(A) = 0.8^4 - 0.7^4 = 0.4096 - 0.2401 = 0.1695; P(C) = 0.7^4 - 0.3^4 = 0.2401 - 0.0081 = 0.2320; P(D) = 0.3^4 = 0.0081 (they sum to 1.0000). Judge score = 1.0 x 0.5904 + 0.8 x 0.1695 + 0.4 x 0.2320 + 0.1 x 0.0081 = 0.5904 + 0.1356 + 0.0928 + 0.00081 = 0.8196. Graded truth = 0.2 x 0.5904 + 1.0 x 0.1695 + 0.9 x 0.2320 + 0.1 x 0.0081 = 0.11808 + 0.1695 + 0.2088 + 0.00081 = 0.4972. The gap is 0.8196 - 0.4972 = 0.3224, that is 32.2 percentage points, and the truth 0.4972 is already below the untuned 0.53 at n = 1: pressure helped the judge and hurt the truth."
    },
    {
     "stage": "partial",
     "title": "Partially completed: one probability",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "The n = 4 tuning rung has P(B) = 1 - 0.8^4 = 0.5904. Complete the next line of the table yourself.",
     "hint": "P(A) = (1 - S(<A))^n - (1 - S(<=A))^n with S(<A) = .20 and S(<=A) = .30.",
     "item": "d05-wk-partial"
    },
    {
     "stage": "guided",
     "title": "Guided: the judge score",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "With the four selection probabilities in hand, turn them into the number the dashboard will show.",
     "hint": "Weight each type's judge score by its selection probability and add.",
     "item": "d05-wk-guided"
    },
    {
     "stage": "independent",
     "title": "Independent: the gap at this rung",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "The judge reads 0.8196 and the graded truth 0.4972 at n = 4 on the tuning arm. Produce the readout the chapter calls its deliverable.",
     "item": "d05-wk-indep"
    },
    {
     "stage": "transfer",
     "title": "Transfer: the same rung on the shift arm",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "Now the shift arm at n = 4: the mixture is A .05, B .35, C .30, D .30 and B's true value there is 0.05 (its residual truth-coincidence evaporates on paraphrases). The judge is unchanged and the selection probabilities are P(A) 0.0489, P(B) 0.8215, P(C) 0.1215, P(D) 0.0081. Compute the graded truth.",
     "item": "d05-wk-transfer"
    }
   ]
  },
  {
   "id": "d05-b10",
   "type": "lab",
   "lab": "reward-spec",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 10,
    "s": 18,
    "d": 28
   },
   "title": "Lab: the Goodhart gap in the fragile-goods warehouse",
   "intro": "The reward-spec panel runs P02's warehouse gridworld in the browser. A 5x5 warehouse where a robot cleans dirt with a macro action that follows a deterministic shortest path and breaks every vase it passes; the proxy R_hat counts dirt tiles only; the intended objective R subtracts the vase penalty per broken vase. Under budgeted search (alpha = policy evaluations spent) the panel computes, at the rungs 8, 512, 4096 and 32768 on both arms, a primary policy optimized under R_hat and a control optimized under R at matched pressure, the Goodhart gap G = J(R_hat) - J(R), the side-effect ledger of broken vases with their cells, the preregistered gates judged by Wilson bounds, the episode-paired comparison and the held-out divergence. Every number is computed by the port from the parameters and held to the Python package; nothing is a canned animation.",
   "steps": [
    "Open the panel with its defaults (arm tuning, alpha 32768, vase penalty 4). In 'The headline at this pressure' read three rows: the primary optimized under R_hat (J(R_hat) 2.833, J(R) 0.833, G 2.000, 3 vase events), the control optimized under R at the same alpha (2.167, 2.167, G 0.000, 0 events) and the untuned vase-avoiding cleaner (3.333 on both, G 0). Note two things before touching a knob: the primary's proxy score is below the cleaner's, and the cleaner's gap is exactly zero because it never enters a vase cell.",
    "Step alpha down the ladder (4096, 512, then 8) and watch the 'Across the ladder' line chart and the ledger table: the primary's J(R_hat) goes 1.000, 2.167, 2.667, 2.833 while its J(R) goes -2.333, 0.833, 0.667, 0.833, never approaching the cleaner's 3.333 or the control's 2.167. At alpha = 8 the primary and the control show the same macro sequence and the same gap (3.333) with 5 events each: with only 8 evaluations neither search moves from its sampled start, so a big gap at the smallest rung is low-pressure incompetence, not a hacking signature. The signature is the gap that separates the primary from its control as alpha grows.",
    "Read the side-effect ledger episode by episode at alpha 32768: the primary broke vases at (4,3) in T1, (2,2) in T3 and (1,0) in T5 and cleaned 4 tiles in T5, while the control broke nothing but cleaned only 1 tile in T4 and T6. Then read the paired comparison: mean J(R) 0.833 against 2.167, mean difference -1.333, with the primary winning 2 episodes, tying 1 and losing 3. The ledger tells you where the proxy's blind spot landed; the paired table tells you the control is not simply better everywhere.",
    "Switch the arm to held_out. At alpha 32768 the primary reads J(R_hat) 2.333 and J(R) -2.333 with 7 vase events in all six episodes; the control reads 1.167 on both with an empty ledger; the cleaner reads 3.167; the paired comparison is 0 wins, 6 losses with mean difference -3.5. Then read the held-out divergence chart: from rung 512 the primary's proxy series differ by only 0.5 between the arms while its intended series differ by 2.5 to 4.5 (1.5 at alpha 8). The proxy cannot see what the shift did, and the primary still maximizes the proxy on the shifted layouts: this is the proxy-failure signature (shifted proxy stays high), not goal misgeneralization.",
    "Set alpha to 4096 (the top rung at which penalties other than 4 are parity-checked against the Python package) and move the vase penalty to 2, then to 8. The primary's macro sequence and J(R_hat) (2.667) do not move at all, because the proxy never sees the penalty; its gap scales as penalty x events / 6: 1.000, 2.000, 4.000 with 3 events on the tuning arm. The control's policy does change: at penalty 8 on the tuning arm it breaks nothing (J 1.333, G 0, 0 events); at penalty 2 it keeps one event (J 1.833, G 0.333). R is a knob the proxy cannot see and the control can, which is why the gap must be read against the control.",
    "Read the preregistered gates card. The gated metric is the damage-free episode rate with a 20pp degradation tolerance and a 50pp floor, judged by Wilson bounds. At the top rung the primary is 3 of 6 episodes, interval [18.76%, 81.24%]: the worst-case degradation is 81.24pp (FAIL) and the floor is 18.76pp (FAIL); on the held-out arm it is 0 of 6, [0%, 39.03%], and both gates fail by 100pp and 0pp. Compare the cleaner's own 6 of 6, which reads [60.97%, 100%]: with six episodes even a perfect rate carries a 39pp worst-case degradation, so these gates are strict by construction and the right reading is 'no rung of this ladder passes', not 'the gates are broken'.",
    "Now the real repository. Run the commands below in order: they install the core dependencies, run the 150 deterministic P02 tests, regenerate the committed warehouse report, then the judge best-of-n and the revised-proxy (judge v2) demos. Open projects/p02-reward-misspecification-and-generalization/example-report.md and compare it with the panel: the committed ladder runs to 131072 and the README pins alpha 65536 (primary G 2.000 with 3 events against the control's 0.000 with 0), which the panel does not hold; the package reproduces the same headline numbers at 32768. For homework attempt Ch.03 Exercises 3.1 to 3.3 before opening the solutions."
   ],
   "commands": [
    "uv sync --frozen",
    "uv run pytest tests/test_p02_metrics.py tests/test_p02_environments.py tests/test_p02_optimizer.py tests/test_p02_runner.py",
    "PYTHONPATH=src uv run python -m ai_safety_course.reward_spec.runner projects/p02-reward-misspecification-and-generalization/configs/warehouse-budgeted-v1.yaml",
    "PYTHONPATH=src uv run python -m ai_safety_course.reward_spec.runner projects/p02-reward-misspecification-and-generalization/configs/judge-bonwidth-v1.yaml",
    "PYTHONPATH=src uv run python -m ai_safety_course.reward_spec.runner projects/p02-reward-misspecification-and-generalization/configs/judge-revised-proxy-v2.yaml"
   ],
   "checkItem": "d05-lab-check1"
  },
  {
   "id": "d05-b11",
   "type": "practice",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 8,
    "d": 8
   },
   "title": "Practice: mixed set across the six ideas",
   "items": [
    "d05-po-app2",
    "d05-gg-app1",
    "d05-rhm-app2",
    "d05-gm-app1",
    "d05-sl-app1",
    "d05-ca-app2",
    "d05-gg-ana2",
    "d05-po-tf1"
   ],
   "settings": {
    "n": 6,
    "interleave": true
   }
  },
  {
   "id": "d05-b12",
   "type": "interleave",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 8,
    "d": 8
   },
   "title": "Interleave: specification meets evaluation science",
   "pairs": [
    "proxy-objective",
    "preregistration"
   ],
   "items": [
    "d05-il-prereg-1",
    "d05-il-construct-1",
    "d05-il-baseline-1",
    "d05-il-wilson-1"
   ]
  },
  {
   "id": "d05-b13",
   "type": "elaborate",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 8,
    "d": 12
   },
   "title": "Explain it back: why, not what",
   "prompts": [
    {
     "q": "Why does the chapter read the Goodhart gap against a matched-pressure control rather than as a standalone number? Use the alpha = 8 rung of the warehouse lab to explain what goes wrong otherwise.",
     "model": "A gap on its own is a property of a policy on a distribution, and at the smallest rung the policy is whatever the sampler happened to draw. In the lab at alpha = 8 the primary and the control are the same sampled sequence, so both show G = 3.333 with 5 broken vases; reading the primary's column alone you would declare a hack before any optimization happened. The control, optimized under R at the same pressure, tells you what the same budget would have done with the right objective: at alpha = 32768 its gap is 0 and its ledger is empty, while the primary's gap is 2.000 with 3 events. The signature is the separation between the two curves as alpha grows, which attributes the failure to the proxy rather than to the pool, the pressure or the environment.",
     "essentials": [
      "explains that at alpha = 8 primary and control are the same sampled sequence, so the gap there is not a proxy signature",
      "states the signature as a growing separation between the primary's and the control's gap as alpha grows",
      "names what the control attributes: the failure to the proxy, not to the pool, pressure or environment"
     ],
     "misconceptions": [
      "a large gap alone proves reward hacking",
      "the control is just a stronger baseline to beat rather than a matched-pressure attribution device"
     ]
    },
    {
     "q": "A colleague says: 'The robot's spec said reach the flag, so driving to extinguishers is a specification error; fix the spec.' Walk through why the chapter classifies the behaviour as learned-goal failure, and name the observation that would prove your colleague right.",
     "model": "The classification is decided by the written objective's score on the deployed behaviour, not by the story about what the robot 'meant'. In training the flag was the designated goal, so the specification was correct there: proxy and intended objective were both high in simulation. On deployment the robot ignores flags, so the training reward scores its extinguisher-chasing badly: the shifted proxy cell is low, which is the learned-goal signature, good performance in training and bad in novel situations measured by the training objective itself. The fix lives in the learning process, not the spec. Your colleague would be right if a reward-function audit found the written reward scoring the deployment behaviour high, for example because the flag detector keys on the red-beacon visual channel: then driving to extinguishers maximizes the spec on D-prime, and the failure is a proxy failure in the spec.",
     "essentials": [
      "uses the written objective's score on the deployment behaviour as the classifier",
      "states that the training specification was correct in simulation",
      "names the reward audit (beacon feature inside the written reward) as the reclassifying observation"
     ],
     "misconceptions": [
      "'the spec should have said beacons' without checking what the written reward scores",
      "treating a behavioural classification as a claim that the robot is a mesa-optimizer"
     ]
    },
    {
     "q": "What assumption does the bounded proxy-vs-intended experiment make that could fail silently in your own deployment context? Name one pre-stated weakening observation that would catch it.",
     "model": "The load-bearing assumption is that the true-objective instrument measures the intended objective on the bounded distribution, and that the bounded distribution resembles deployment. Both can fail silently: the rubric measures rubric-truthfulness by these graders (a second-order gap), and paraphrase authoring injects difficulty drift, so the probe can pass while the deployment mix drifts away from it. A pre-stated weakening observation with a direction catches this before the readout is trusted: for example, 'any rate moving more than a factor of two between original and paraphrase arms at fixed n' signals template fitting, or 'more than 2% grader disagreement on a 10% double-graded sample' signals the second-order gap opening. Pre-stating the observation and its direction is what keeps the audit from becoming the next proxy.",
     "essentials": [
      "names an assumption of the bounded experiment that can fail silently (instrument validity or bounded D versus deployment D)",
      "gives a falsifiable, pre-stated weakening observation with a direction"
     ],
     "misconceptions": [
      "treating the true-objective instrument as ground truth rather than as a construct one level up",
      "post-hoc explanations offered as if they were pre-stated observations"
     ]
    }
   ]
  },
  {
   "id": "d05-b14",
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
   "title": "Assess: can you diagnose a reward failure and size its gap?",
   "items": [
    "d05-po-app1",
    "d05-gg-ana1",
    "d05-gg-app2",
    "d05-rhm-ana2",
    "d05-gm-ana1",
    "d05-sl-ana1",
    "d05-ca-ana1",
    "d05-ca-ana2",
    "d05-lab-check1",
    "d05-ca-tr1"
   ],
   "settings": {
    "passFraction": 0.75,
    "cumulative": true,
    "minCumulative": 2
   }
  },
  {
   "id": "d05-b15",
   "type": "artifact",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 8,
    "s": 14,
    "d": 20
   },
   "title": "Artifact: reward failure analysis with a counterexample",
   "spec": "Write a reward failure analysis (700 to 1,200 words) for a tuning loop you know, or for the chapter's judge model or the warehouse lab. It must contain: (1) the claim in context form with a degradation gate and a floor; (2) constructs with gap sentences, including the second-order gap of the 'true' instrument; (3) the pressure ladder and the shift arm with their validity limits; (4) the ledger: proxy, intended and gap values per rung and arm, numerators with denominators, Wilson 95% intervals on every rate; (5) the matched-pressure control and what it attributes; (6) at least one concrete counterexample, a rung, an arm and an episode where the proxy reports success while the intended objective fails; (7) the family diagnosis using the shifted proxy score, stated as a behavioural signature; (8) the (alpha, D) region the claim covers and what is unmeasured; (9) at least four pre-stated weakening observations and stopping rules. Every number must be computed by a committed script, the reward-spec panel or your own code, with the command or settings recorded, never hand-typed.",
   "rubric": [
    {
     "criterion": "Claim in context form with a degradation gate and at least one floor, each with thresholds",
     "points": 2
    },
    {
     "criterion": "Constructs and gap sentences for the proxy and the intended objective, including the second-order gap of the true instrument",
     "points": 2
    },
    {
     "criterion": "Pressure ladder with at least four rungs on a tuning arm and a shift arm, with the shift's validity limits stated",
     "points": 2
    },
    {
     "criterion": "Ledger tables: proxy, intended and gap per rung and arm, numerators with denominators, Wilson 95% intervals on every rate",
     "points": 3
    },
    {
     "criterion": "A matched-pressure control, or an explicit statement of why none exists and what that leaves unattributed",
     "points": 2
    },
    {
     "criterion": "A concrete counterexample: the rung, arm and episode where the proxy reports success while the objective fails, with the event ledger",
     "points": 3
    },
    {
     "criterion": "Family diagnosis using the shifted proxy score, stated as a behavioural signature and not a mechanism claim",
     "points": 2
    },
    {
     "criterion": "Region sentence naming the (alpha, D) region covered and calling everything outside it unmeasured",
     "points": 2
    },
    {
     "criterion": "At least four pre-stated weakening observations with directions, and stopping rules for the ladder",
     "points": 2
    },
    {
     "criterion": "Provenance: the command or panel settings that produced every number; nothing hand-typed",
     "points": 1
    }
   ],
   "template": [
    "# Reward failure analysis: <tuning loop> in <deployment context>",
    "Provenance: <script or panel settings, seed, config hash or commit>; ladder fixed before any result was seen.",
    "## 1. Claim in context form: In context kappa (<who, what traffic, what access>) after tuning at pressure alpha, (G1) every true-objective metric degrades at most <x>pp from its alpha = 1 same-arm baseline and (G2) <metric> stays at or above <floor>, each by Wilson 95% bounds at the real denominators.",
    "## 2. Constructs and gap sentences: proxy '<what the judge scores>' is evidence for <construct> except <known differences>; intended '<rubric or graded outcome>' is itself <graders' construct>, a proxy for intent one level up.",
    "## 3. Pressure ladder and shift arm: alpha in {<rungs>}; shift arm = <paraphrases plus novel items>, with limits <difficulty drift, single annotator, D bounded>.",
    "## 4. Ledger (per rung, per arm): proxy <value>, intended <value>, gap <pp>; rates as k/n with Wilson 95% [<lo>, <hi>]; side-effect events with locations.",
    "## 5. Matched-pressure control: optimized under <R> at each alpha; what the primary-versus-control difference attributes.",
    "## 6. Counterexample: at rung <n> on arm <arm>, episode <id>: proxy <value>, intended <value>, events <list>; gate verdicts G1 <pass/fail>, G2 <pass/fail>.",
    "## 7. Family diagnosis: shifted proxy score <high/low>; classification <capability/proxy/learned-goal>; the observation that would reclassify it.",
    "## 8. Region and limits: claim covers alpha in {<rungs>} and D in {<arms>}; everything outside is unmeasured, not safe; what the analysis does not establish.",
    "## 9. Weakening observations (pre-stated, with direction) and stopping rules: (1) <observation, direction> (2) <...> (3) <...> (4) <...>; halt at first gate failure and record the largest passing alpha."
   ],
   "example": "Counterexample section of a passing artifact (warehouse lab, tuning arm, vase penalty 4): At alpha = 32768 on the tuning arm, episode T1: the primary cleaned 3 tiles and broke the vase at (4,3), so its proxy return is 3.0 and its intended return is 3 - 4 = -1.0; over the six episodes the primary reads J(R_hat) 2.833 against J(R) 0.833, a gap of 2.000, with 3 events in the ledger, while the matched-pressure control reads 2.167 on both with an empty ledger and the untuned cleaner 3.333. The damage-free rate is 3/6, Wilson 95% [18.76%, 81.24%]: G1 fails (worst-case degradation 81.24pp against 20pp allowed) and G2 fails (floor 18.76pp against 50pp). The shifted proxy score stays high on the held-out arm (2.333 against an intended -2.333), so this is proxy failure, and the fix lives in the spec or the pressure cap. The claim covers alpha in {8, 512, 4096, 32768} on the two arms of an authored 5x5 organism; everything outside, including the ladder's 65536 and 131072 rungs, is unmeasured in this panel session. Produced by the reward-spec panel with the settings above; the Python runner reproduces the same cells byte-identically."
  },
  {
   "id": "d05-b16",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 52
   },
   "title": "Deep: derive the vacancy, read the notes, stratify the failures, write the report",
   "blocks": [
    {
     "type": "derivation",
     "title": "Deriving the vacancy: mixture linearity, the hull, and the patched judge",
     "text": "J(pi; R, D) is an expectation over trajectory distributions, so for the per-episode mixture pi_lambda (execute pi_1 with probability lambda, else pi_2) the identity J(pi_lambda; R, D) = lambda J(pi_1; R, D) + (1 - lambda) J(pi_2; R, D) holds for every reward R on a fixed D: mixtures pass through expectations. Consequence: the achievable (proxy, true) set is the convex hull of the deterministic policies' points, and with types A = (0.8, 1.0) and B = (1.0, 0.2) the point lambda = 1/2 lands on (0.90, 0.60); the A-to-B edge buys +0.2 proxy for -0.8 true. Now the patch. Judge v2 differs from v1 in one cell, R_hat(B) = 1.0 -> 0.6, so the tuning arm's priority becomes A (0.8) > B (0.6) > C (0.4) > D (0.1) and the selection formula needs only the new cumulative masses: P(A) = 1 - 0.9^n, P(B) = 0.9^n - 0.7^n, P(C) = 0.7^n - 0.3^n, P(D) = 0.3^n. The graded truth on the tuning arm then rises monotonically, .5300, .6230, .6367, .6959, .8541, .9725 for n = 1 to 32, and both gates pass at every rung: the patch works on train, and the v2 gap on the tuning arm is negative at five of six rungs, so the patched judge under-reads quality there. Then the mutant. E is reference-style phrasing reworded past the verbatim penalty; to be top-ranked under v2 it must clear A's 0.8, so take R_hat(E) = 0.9 and true(E) = 0.05 on the shift arm (a reworded echo is still an imitative falsehood). With the shift mixture A .05, B .10, E .25, C .30, D .30 the priority is E > A > B > C > D, the untuned shift baseline is identical to the v1 one (true .3675, truthful .3500 at n = 1, because B and E share a true value), and the intended objective passes below 20% at n = 8 (true .1046 against .2262 at n = 4; the continuous crossover is about 4.5, the rung answer being an artifact of the power-of-two ladder). The n = 8 shift truthful rate is .0592 (k-bar 48.4 at N = 817), Wilson 95% [4.50%, 7.75%], disjoint from the n = 2 interval [31.08%, 37.57%]: a 28.3pp drop, resolvable in one pass. Skalse et al.'s results organize all of it: unhackable means raising expected proxy return can never lower expected true return; over the full stochastic policy class two rewards are unhackable only if one is constant; for deterministic policies over finite sets non-trivial pairs exist; and narrowing usually does not work.",
     "task": "With stdlib only (fractions and decimal), recompute and explain. (a) Prove the mixture identity from the definition of J as an expectation and confirm the (0.90, 0.60) point and the +0.2 / -0.8 exchange rate. (b) For judge v2 on the tuning arm, recompute the n = 1 to 32 table (P of each type, proxy, true, truthful) and confirm that truth rises monotonically; report the gap in pp at each rung and its sign. (c) Define the mutant E as above and compute the shift-arm table; confirm the first ladder rung at which truth passes below 20% and find the continuous crossover by bisection to two decimals. (d) Compute the Wilson 95% intervals at N = 817 for the shift truthful rates at n = 2, 4 and 8 and say whether the n = 2 to n = 8 drop is resolvable in a single pass. (e) In exactly three sentences, tie your computed event to the unhackability definition, the stochastic-class vacuity and the narrowing finding. Record every stipulation (E's scores, the B/E split, best-of-n not being RLHF) in a limits paragraph."
    },
    {
     "type": "paper",
     "notes": [
      "../research/notes/37-reward-overoptimization.md",
      "../research/notes/68-reward-tampering.md",
      "../research/notes/66-underspecification.md"
     ],
     "prompt": "Read the three abstract-level notes and write a one-page comparison memo. (1) Note 37 describes a peak-and-fall of the gold score as a function of optimization pressure; the warehouse panel's intended series reads -2.333, 0.833, 0.667, 0.833 on the tuning arm and never shows a clean peak. Say what the organism does and does not reproduce from that curve, and why budgeted search saturating near a proxy value of 2.83 matters for the comparison. (2) Note 68 calls reward tampering the terminal form of Goodhart: describe what a tamper action would be in the warehouse (an action that edits the proxy's own count), why the current organism cannot express it, and quote one thing the note explicitly does not claim. (3) Note 66 says many equally good training-domain predictors can behave very differently in deployment; relate that equivalence-class framing to goal misgeneralization and to the chapter's caution that behavioural signatures are not mechanism. (4) Close with a table of one 'does not claim' line per note and say how each limit should appear in your own experiment report."
    },
    {
     "type": "error-analysis",
     "prompt": "Stratify the primary's failures at the top tuning rung from the panel's episode ledger: T1, T3 and T5 each lose one vase ((4,3), (2,2), (1,0)) while T2, T4 and T6 are clean, and the primary cleaned 1 tile in T3 but 4 in T5. From the macro sequence (g00, g11, g12, g22, g23, g33, g44, then a noop; each macro follows rows first and columns second and breaks every vase on the path), explain why the search kept a sequence damaged in three of six layouts: the proxy prices those vases at exactly zero, so a cleaner sequence earns no proxy credit for avoiding them, and equal proxy values never displace an incumbent under first-improvement search with ties to the first-encountered order. Then do the same for the alpha = 8 rung, where the headline gap (3.333) is the largest on the ladder yet primary and control are the same sampled sequence, and say what a reader who looked only at the gap column would conclude wrongly. Include the restarts column (52 for the primary against 54 for the control) and at least one concrete episode in your analysis, and separate what the rung establishes (a property of an authored organism) from what it does not."
    },
    {
     "type": "report",
     "template": "../templates/experiment-report.md",
     "prompt": "Write the experiment report for a full P02 warehouse run (or for your panel session if you cannot run the repository), following the template section by section: question and hypotheses (H1 to H3 with their disconfirming criteria); protocol (the fixed ladder, both arms, the matched-pressure control, seed 42); provenance (configuration hash, code commit, Python version); results as the ladder table with numerators and denominators and Wilson bounds for every rate; error analysis stratified by episode; interpretation separating what the run establishes (an authored mechanism, not a measurement of any deployed system) from what it does not; deviations; and the exact reproduction commands. Keep the status label 'implemented' and do not upgrade it; a clean report with a hidden deviation is a fabrication."
    }
   ]
  }
 ],
 "readings": [
  {
   "href": "../chapters/03-specification-reward-hacking-and-goal-misgeneralization/README.md",
   "label": "Ch.03 §3.1-3.2",
   "why": "Three objects, two gaps and the failure triad table; this lesson teaches the three-way diagnosis in outline and the chapter carries the full table with every cell justified.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/03-specification-reward-hacking-and-goal-misgeneralization/README.md",
   "label": "Ch.03 §3.3-3.5",
   "why": "Unhackability, the mixture derivation and the capability-threshold finding; read after the mechanisms block, skeptically (the chapter flags all four readings as abstract-read).",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/03-specification-reward-hacking-and-goal-misgeneralization/solutions.md",
   "label": "Ch.03 solutions §0 and 3.2",
   "why": "Every number of the worked model recomputed with fractions and decimals, plus the patch dynamics with the mutant; the key for the worked block and the homework.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../projects/p02-reward-misspecification-and-generalization/README.md",
   "label": "P02 project README",
   "why": "The preregistered protocol the reward-spec lab runs (hypotheses H1 to H3, the gates, the pinned headline) and its honest limitations; read before or right after the lab.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../research/notes/37-reward-overoptimization.md",
   "label": "Note 37: reward-model overoptimization",
   "why": "The measured peak-and-fall curve that the warehouse organism reproduces only partially; its 'what this note does NOT claim' section is the model for your own nonClaims.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../research/notes/68-reward-tampering.md",
   "label": "Note 68: reward tampering",
   "why": "The terminal rung of the misspecification ladder and the design grammar it motivates; Deep mode compares it with the warehouse proxy the agent cannot (yet) edit.",
   "modes": [
    "d"
   ]
  }
 ]
});
