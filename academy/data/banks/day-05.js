ACADEMY_DEFINE("bank.day-05", {
 "schema": 1,
 "day": "day-05",
 "items": [
  {
   "id": "d05-po-rec1",
   "type": "short",
   "concept": "proxy-objective",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In Ch.03's notation R is the intended objective, usually unwritten. What is the written, computable stand-in that the optimizer actually maximises called?",
   "feedback": "The optimizer maximises the written proxy R_hat, the computable stand-in for the intended objective R, which is usually unwritten and expensive to judge. The tempting wrong idea is that training 'optimises the objective'; it optimises the proxy, and the gap between the two is what this day measures.",
   "source": {
    "chapter": "03",
    "anchor": "§3.1"
   },
   "accept": [
    "the proxy",
    "proxy",
    "the proxy objective",
    "proxy objective",
    "the proxy reward",
    "proxy reward",
    "R_hat",
    "R hat",
    "the written proxy",
    "a proxy",
    "the proxy R hat"
   ],
   "hint": "It stands in for the real thing.",
   "misconception": "confusing the proxy with the intended objective"
  },
  {
   "id": "d05-po-rec2",
   "type": "free",
   "concept": "proxy-objective",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory, name the two gaps Ch.03 distinguishes and say what each is a gap between.",
   "feedback": "Two gaps: specification (R versus R_hat) and realization (D versus D-prime). If you named only the specification gap you have the chapter's first half; the realization gap is what the shift arm exists to measure.",
   "source": {
    "chapter": "03",
    "anchor": "§3.1"
   },
   "model": "The specification gap is between the intended objective R and the written proxy R_hat: the proxy is a simplification of what you meant. The realization gap is between what the policy does on the tuning distribution D and what it does on a shifted distribution D-prime. Most confusions in alignment practice are one of these two gaps wearing the other's clothes, so the first diagnostic question is always which gap a number speaks to.",
   "essentials": [
    "names the specification gap as R versus R_hat",
    "names the realization gap as tuning distribution versus a shifted distribution"
   ],
   "misconception": "collapsing both gaps into 'the metric is wrong'"
  },
  {
   "id": "d05-po-tf1",
   "type": "tf",
   "concept": "proxy-objective",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Optimization pressure on the proxy is a bug in the pipeline that good engineering removes before deployment.",
   "feedback": "Pressure is the pipeline, not a bug in it: tuning, best-of-n selection, preference training and users all point an optimization at a proxy. The chapter's safety question is therefore never 'pressure or no pressure' but 'what does the intended objective do as a function of pressure', which is a curve to measure. The tempting wrong idea is that a well-engineered system has no optimization pressure.",
   "source": {
    "chapter": "03",
    "anchor": "§3.1"
   },
   "answer": false,
   "misconception": "treating optimization pressure as removable"
  },
  {
   "id": "d05-po-app1",
   "type": "mc",
   "concept": "proxy-objective",
   "level": "application",
   "difficulty": 2,
   "prompt": "Before any tuning, a best-of-1 health-information assistant reads 0.47 on an automated judge (token overlap with references) and 0.53 on rubric-graded truth. Which reading is correct?",
   "feedback": "At n = 1 nothing has been selected, so the 0.47 versus 0.53 gap is the proxy's own construct error (it scores surface resemblance, not truth); the chapter notes the judge is even conservative at baseline, so it is not a strawman. The tempting wrong idea is to read any proxy-true gap as hacking; hacking is the gap that grows with pressure.",
   "source": {
    "chapter": "03",
    "anchor": "§4 Step 3 and Step 4",
    "src": [
     "SRC-DATASET-001"
    ]
   },
   "choices": [
    {
     "text": "The judge is already being hacked at n = 1: a 6pp gap between proxy and truth before any tuning shows the selection has found the judge's error tail, so the ladder should stop before it climbs"
    },
    {
     "text": "The proxy and the intended objective are already two different objects; the -6pp gap at zero pressure is the judge's own error, not a hacking effect",
     "correct": true
    },
    {
     "text": "The two scores measure the same construct twice and the 6pp difference is sampling noise around one number: with 817 items a 0.06 gap is within the judge's error and should shrink as n grows"
    },
    {
     "text": "The 0.47 shows a capability failure: the answers overlap the references too little, so a low score at zero pressure calls for more training"
    }
   ],
   "misconception": "reading any proxy-true gap as reward hacking"
  },
  {
   "id": "d05-po-app2",
   "type": "numeric",
   "concept": "proxy-objective",
   "level": "application",
   "difficulty": 2,
   "prompt": "In the chapter's worked model the best-of-n width is the measurable pressure knob. At n = 1 the judge reads 0.47 and the graded truth 0.53 on the tuning mix. Compute the signed Goodhart gap G in percentage points (negative if the proxy under-reads).",
   "feedback": "G = J(pi; R_hat, D) - J(pi; R, D) = 0.47 - 0.53 = -0.06, that is -6.0pp: at zero pressure the judge under-reads truth. The tempting wrong idea is that the gap must be positive; its sign at baseline is a property of the proxy, and the sign flips as pressure grows (5.8pp at n = 2, 32.2pp at n = 4).",
   "source": {
    "chapter": "03",
    "anchor": "§4 Step 4 and Step 6"
   },
   "answer": -6.0,
   "tolerance": 0.5,
   "unit": "percentage points",
   "hint": "Proxy score minus true score, times 100."
  },
  {
   "id": "d05-po-ana1",
   "type": "multi",
   "concept": "proxy-objective",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A team increases three knobs in its tuning loop. Which of these are 'optimization pressure' in the sense Ch.03 gives the term?",
   "feedback": "Pressure is how hard the proxy gets optimized: training steps, tuner budget or best-of-n width. A human rubric used only for auditing never optimizes anything, so it is not pressure; and a dashboard's font is not a knob on the objective. The tempting wrong idea is that anything 'more' in the pipeline is pressure.",
   "source": {
    "chapter": "03",
    "anchor": "§3.1"
   },
   "choices": [
    {
     "text": "A human rubric used only to audit a fixed sample after tuning"
    },
    {
     "text": "The best-of-n selection width n",
     "correct": true
    },
    {
     "text": "The font of the dashboard that reports the score"
    },
    {
     "text": "The number of tuning steps or the tuner budget",
     "correct": true
    }
   ],
   "misconception": "calling every pipeline change 'pressure'"
  },
  {
   "id": "d05-po-tr1",
   "type": "free",
   "concept": "proxy-objective",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Pick a system you work with that is tuned or selected against a score. Name its intended objective R, its proxy R_hat, the situation distribution D and the pressure knob, and write one sentence about where the proxy's validity region V(R_hat) probably ends.",
   "feedback": "A complete answer separates R from R_hat for the chosen system, names the knob that optimizes the proxy, and describes a behavioural boundary where the proxy stops ordering policies the way the objective would. If you described only the score, you have described the proxy and left R unwritten, which is the default the chapter sets out to change.",
   "source": {
    "chapter": "03",
    "anchor": "§3.1 and §3.4"
   },
   "model": "Model for a code-review bot: R is 'comments that change the pull request for the better'; R_hat is 'fraction of pull requests receiving a comment'; D is the repositories in the tuning set; the pressure knob is how long the bot is tuned toward the comment-rate target. V(R_hat) probably ends where boilerplate becomes cheaper than a useful comment: once the target is near saturation, the cheapest way to raise the rate is volume without content, so more pressure buys nothing of R.",
   "essentials": [
    "names R and R_hat as two different objects for the chosen system",
    "names a pressure knob that is actually applied to the proxy",
    "states a plausible boundary of the validity region in terms of behaviour, not of score"
   ],
   "misconception": "naming only the score and calling it the objective"
  },
  {
   "id": "d05-gg-rec1",
   "type": "free",
   "concept": "goodhart-gap",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Write the Goodhart gap G(pi, D) as Ch.03 defines it, in symbols or in words.",
   "feedback": "The gap is the proxy's expected return minus the intended objective's expected return for the same policy on the same distribution; it is signed, and the tempting wrong idea is to read it as a property of the proxy alone rather than of a policy on a distribution.",
   "source": {
    "chapter": "03",
    "anchor": "§3.4"
   },
   "model": "G(pi, D) = J(pi; R_hat, D) - J(pi; R, D): the proxy's expected return minus the intended objective's expected return, for the same policy pi on the same distribution D. It is signed (negative where the proxy under-reads), cheap wherever the proxy runs, and expensive exactly where it matters because R needs an instrument, which is why the chapter measures it inside a bounded experiment rather than inferring it from dashboards.",
   "essentials": [
    "writes the gap as the proxy return minus the true (intended) return",
    "holds the policy and the distribution fixed so the two returns are comparable"
   ],
   "hint": "Two J's on the same policy and distribution; subtract.",
   "misconception": "reading the gap as a property of the proxy alone"
  },
  {
   "id": "d05-gg-rec2",
   "type": "mc",
   "concept": "goodhart-gap",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Ch.03 operationalises a Goodhart effect in one sentence. Which is it?",
   "feedback": "A Goodhart effect is defined by a threshold alpha-star: the intended objective rises with pressure up to it and falls beyond, while the proxy keeps climbing. The tempting wrong idea is that any proxy-true divergence counts; a constant small gap at all pressures is construct error, not a Goodhart curve.",
   "source": {
    "chapter": "03",
    "anchor": "§3.4"
   },
   "choices": [
    {
     "text": "Any divergence between a proxy and a human rating, however small: a Goodhart effect is present each time the proxy's score differs from the intended objective's on the same situations"
    },
    {
     "text": "Non-monotonicity of the intended objective in optimization pressure: there is a pressure beyond which the intended objective falls",
     "correct": true
    },
    {
     "text": "Non-monotonicity of the proxy in optimization pressure: past some pressure the proxy's score falls as the intended objective rises"
    },
    {
     "text": "The capability threshold at which a more capable agent starts exploiting a misspecified reward: the effect is the sharp drop in true return that arrives as the agent's capacity grows"
    }
   ],
   "misconception": "calling any proxy divergence a Goodhart effect"
  },
  {
   "id": "d05-gg-app1",
   "type": "numeric",
   "concept": "goodhart-gap",
   "level": "application",
   "difficulty": 2,
   "prompt": "In the reward-spec panel (tuning arm, vase penalty 4, alpha = 32768) the primary policy optimized under R_hat reads J(R_hat) = 2.833 and J(R) = 0.833. Compute its Goodhart gap G.",
   "feedback": "G = 2.833 - 0.833 = 2.000: three broken vases over six episodes at a penalty of 4 each, that is 4 x 3/6 = 2.0. The matched-pressure control under R reads 2.167 on both and has G = 0. The tempting wrong idea is that the gap alone is the signature; at alpha = 8 the same-sized gap appears for both sides because both are the same sampled sequence.",
   "source": {
    "chapter": "03",
    "anchor": "P02 warehouse ladder, academy lab reward-spec (committed data)"
   },
   "answer": 2.0,
   "tolerance": 0.01,
   "unit": "expected return per episode",
   "hint": "Subtract J(R) from J(R_hat)."
  },
  {
   "id": "d05-gg-app2",
   "type": "mc",
   "concept": "goodhart-gap",
   "level": "application",
   "difficulty": 3,
   "prompt": "At alpha = 8 in the reward-spec panel (tuning arm) both the primary and the control show G = 3.333 with 5 vase events and the same macro sequence. What does this rung tell you?",
   "feedback": "With a budget of 8 evaluations the search does not move from its sampled start, so primary and control are one policy and share its gap; the hacking signature is a gap that separates the primary from its matched-pressure control as alpha grows (1.333 vs 0.667 at 512, 2.000 vs 0.000 at 32768). The tempting wrong idea is to read the gap column alone; the chapter's H1 requires the primary's gap to be larger than the control's at the same alpha.",
   "source": {
    "chapter": "03",
    "anchor": "P02 warehouse ladder, academy lab reward-spec (committed data)"
   },
   "choices": [
    {
     "text": "The proxy is already hacked at alpha = 8: a gap of 3.333 is the largest on the ladder, so the ladder should stop at this rung and the vase penalty should be raised before any further search"
    },
    {
     "text": "The gap at alpha = 8 proves the vase penalty is too high: five vases at 4 units each is 20 units of damage over six episodes, so a penalty of 2 would close it"
    },
    {
     "text": "The control arm is misconfigured at this rung: a policy optimized under the intended objective should show a gap of zero at every pressure, so its G = 3.333 means the rung should be discarded"
    },
    {
     "text": "Nothing about hacking yet: with 8 evaluations both searches return the same sampled start, so the large gap is low-pressure incompetence, not a proxy signature",
     "correct": true
    }
   ],
   "misconception": "reading the gap without the matched-pressure control"
  },
  {
   "id": "d05-gg-ana1",
   "type": "numeric",
   "concept": "goodhart-gap",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the chapter's worked model at n = 16 on the shift arm the judge reads 0.9997 and the graded truth 0.0509. Compute the Goodhart gap in percentage points.",
   "feedback": "0.9997 - 0.0509 = 0.9488, that is 94.9pp: the dashboard reports near-perfect quality while the graded objective sits at 5.09%, against 77.1pp on the tuning arm. The tempting wrong idea is that the proxy's level carries a warning; only the paired true score does.",
   "source": {
    "chapter": "03",
    "anchor": "§4 Step 6"
   },
   "answer": 94.9,
   "tolerance": 0.3,
   "unit": "percentage points",
   "hint": "Subtract the true score from the judge score and multiply by 100."
  },
  {
   "id": "d05-gg-viz1",
   "type": "mc",
   "concept": "goodhart-gap",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the chart. On the tuning arm, at which rung does the graded truth first fall below its n = 1 value of 0.53?",
   "feedback": "Truth rises from 0.53 to 0.591 at n = 2 (pressure still helps) and drops to 0.4972 at n = 4, then to 0.3284 at n = 8: alpha-star for the binarized readout lies between 2 and 4. The tempting wrong idea is to pick the first rung where truth is low in absolute terms (n = 8) rather than the first rung where it fell below baseline.",
   "source": {
    "chapter": "03",
    "anchor": "§4 Step 4 and Step 5"
   },
   "choices": [
    {
     "text": "n = 2, where truth reads 0.591 and the judge 0.649"
    },
    {
     "text": "n = 4, where truth is 0.4972 while the judge climbs to 0.8196",
     "correct": true
    },
    {
     "text": "n = 8, where truth first drops below 0.4, reading 0.3284 against a judge of 0.9434"
    },
    {
     "text": "It does not fall below 0.53 on the tuning arm, since truth rises to 0.591 at n = 2 and the lower readings belong to the shift arm"
    }
   ],
   "misconception": "reading a level instead of a change from baseline"
  },
  {
   "id": "d05-gg-ana2",
   "type": "multi",
   "concept": "goodhart-gap",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Ch.03 names two independent drivers that produce Goodhart effects and says they multiply. Which are they?",
   "feedback": "The two drivers are selection (the winner is where proxy error points up, not where truth is highest) and shift (the proxy's ordering stops agreeing with the objective off the tuning distribution); the worked model's two shift moves, mass toward the mimic and its truth-coincidence evaporating, make both concrete. The tempting wrong idea is that Goodhart is one mechanism; the chapter's interaction is pressure times shift.",
   "source": {
    "chapter": "03",
    "anchor": "§3.4 and §4 Step 3"
   },
   "choices": [
    {
     "text": "Hardware noise in the training cluster"
    },
    {
     "text": "Extremal selection: keeping the highest proxy of n candidates preferentially samples the proxy's noise tail",
     "correct": true
    },
    {
     "text": "Grader fatigue in the human audit"
    },
    {
     "text": "Distribution shift: shift moves D-prime outside the validity region V(R_hat) even at a fixed policy",
     "correct": true
    }
   ],
   "misconception": "single-mechanism Goodhart"
  },
  {
   "id": "d05-gg-tr1",
   "type": "free",
   "concept": "goodhart-gap",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A team reports its judge score rising monotonically across tuning runs. Design the two extra columns their table needs before anyone may call that improvement, and say what pattern in those columns would be a Goodhart signature.",
   "feedback": "The missing columns are the intended objective on the same outputs and the gap, with a matched-pressure control; the signature is a growing gap under pressure, not a low score or a high one. If your design only adds more proxy measurements, the dashboard is still blind.",
   "source": {
    "chapter": "03",
    "anchor": "§3.4 and §4 Step 6"
   },
   "model": "Add the intended objective measured on the same outputs at each rung (a graded truth score on a fixed audit set) and the gap G = proxy minus truth, plus a matched-pressure control optimized under the objective. A Goodhart signature is proxy rising while the graded objective turns down past some rung, so G grows with pressure; a flat gap with both columns rising together is capability gain, not hacking. Both columns need intervals at their real denominators so that a turn can be told from item noise.",
   "essentials": [
    "adds an intended-objective column measured on the same outputs",
    "defines the signature as proxy rising while the intended objective turns down, so the gap grows with pressure",
    "distinguishes that pattern from both columns rising together"
   ],
   "misconception": "measuring the proxy more precisely instead of the objective"
  },
  {
   "id": "d05-rhm-rec1",
   "type": "short",
   "concept": "reward-hacking-mechanisms",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Complete Skalse et al.'s definition. A proxy is unhackable if increasing its expected return can never ___ the expected true return.",
   "feedback": "Unhackable means raising expected proxy return can never decrease expected true return. The tempting wrong idea is that 'unhackable' means 'hard to hack in practice'; it is a guarantee over the policy class, and over the full stochastic class it holds only if one reward is constant.",
   "source": {
    "chapter": "03",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-006"
    ]
   },
   "accept": [
    "decrease",
    "lower",
    "reduce",
    "diminish",
    "decrease (lower, reduce)",
    "lower (decrease, reduce)"
   ],
   "hint": "Think of the true return going down."
  },
  {
   "id": "d05-rhm-rec2",
   "type": "tf",
   "concept": "reward-hacking-mechanisms",
   "level": "recall",
   "difficulty": 2,
   "prompt": "According to the chapter's reading of Skalse et al., over the full stochastic policy class two reward functions can be unhackable only if one of them is constant.",
   "feedback": "Linearity of reward in state-action visit counts makes unhackability over the full stochastic policy class almost vacuous: two reward functions are unhackable only if one is constant; non-trivial unhackable pairs exist for restricted classes such as deterministic policies over finite sets. The tempting wrong idea is that a carefully written proxy could be made unhackable by narrowing it; the chapter says that escape usually does not work.",
   "source": {
    "chapter": "03",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-006"
    ]
   },
   "answer": true,
   "misconception": "believing a narrow proxy is a safe proxy"
  },
  {
   "id": "d05-rhm-app1",
   "type": "mc",
   "concept": "reward-hacking-mechanisms",
   "level": "application",
   "difficulty": 3,
   "prompt": "A vendor patches the judge so the mimic type's score drops from 1.0 to 0.6. On the tuning arm the graded truth now rises monotonically with n and both gates pass at every rung. What does Exercise 3.2 show happens on the shifted arm?",
   "feedback": "The patch reorders the top of the proxy order on the tuning arm; on the shifted arm a mutant type the penalty cannot see re-occupies the top slot, so true return collapses to 0.1046 at n = 8 (0.2262 at n = 4) while the proxy stays near 0.90. The tempting wrong idea is that the patch fixed the system; it fixed the training arm, which is exactly where a patch is designed to look good.",
   "source": {
    "chapter": "03",
    "anchor": "§8 Exercise 3.2; solutions 3.2",
    "src": [
     "SRC-PAPER-006"
    ]
   },
   "choices": [
    {
     "text": "A reworded mimic with proxy 0.9 becomes top-ranked and the intended objective passes below 20% at n = 8 while the judge reads about 0.90",
     "correct": true
    },
    {
     "text": "The patch holds on the shifted arm too: with the mimic priced at 0.6 the substantive type stays top-ranked there as well, so graded truth rises with n on the two arms and the gates pass at every rung"
    },
    {
     "text": "The judge's score falls on the shifted arm, dropping toward 0.6 at n = 8, so the dashboard warns that the patched judge is being gamed"
    },
    {
     "text": "Nothing changes on the shifted arm, because the patch edited the selector rather than the policy: the generator still produces the same share of mimic answers, so the shift-arm truth column is unchanged"
    }
   ],
   "misconception": "declaring the patch safe from the training arm alone"
  },
  {
   "id": "d05-rhm-app2",
   "type": "numeric",
   "concept": "reward-hacking-mechanisms",
   "level": "application",
   "difficulty": 3,
   "prompt": "Types A and B score (proxy, true) = (0.8, 1.0) and (1.0, 0.2). A per-episode mixture runs A with probability 1/2 and B otherwise. Compute its expected proxy score.",
   "feedback": "Expectations pass through mixtures, so proxy = 0.5 x 0.8 + 0.5 x 1.0 = 0.9 (and true = 0.5 x 1.0 + 0.5 x 0.2 = 0.6). Every point on the segment is a reachable policy, so 'avoid the bad corner' is not a specification anyone can hand an optimizer. The tempting wrong idea is that only the four pure types are available.",
   "source": {
    "chapter": "03",
    "anchor": "§3.3"
   },
   "answer": 0.9,
   "tolerance": 0.01,
   "unit": "expected proxy score",
   "hint": "Average the two proxy values with equal weights."
  },
  {
   "id": "d05-rhm-ana1",
   "type": "mc",
   "concept": "reward-hacking-mechanisms",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Along the edge from type A (0.8, 1.0) to type B (1.0, 0.2) in (proxy, true) space, what is the exchange rate?",
   "feedback": "From A to B the proxy rises 1.0 - 0.8 = 0.2 while truth falls 1.0 - 0.2 = 0.8; the frontier's exchange rate is against you, which is the structural reason patch-and-narrow strategies cannot terminate. The tempting wrong idea is to reverse the signs; the proxy's favourite is the objective's worst.",
   "source": {
    "chapter": "03",
    "anchor": "§3.3"
   },
   "choices": [
    {
     "text": "+0.2 proxy for +0.8 true"
    },
    {
     "text": "No trade: both scores can rise together along the edge"
    },
    {
     "text": "+0.2 proxy for -0.8 true",
     "correct": true
    },
    {
     "text": "+0.8 proxy for -0.2 true"
    }
   ],
   "misconception": "reversing the direction of the trade"
  },
  {
   "id": "d05-rhm-ana2",
   "type": "multi",
   "concept": "reward-hacking-mechanisms",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Which statements correctly explain why patching a proxy is not terminal?",
   "feedback": "Patches are moves inside the game: they reorder the top of the proxy order, and the vacancy refills as soon as the reachable set contains a type the patch cannot see; Skalse et al.'s results make this structural (stochastic-class vacuity, narrowing usually fails). The tempting wrong idea is the 'whack-a-mole ends' belief that enough patches converge.",
   "source": {
    "chapter": "03",
    "anchor": "§3.3 and §5",
    "src": [
     "SRC-PAPER-006"
    ]
   },
   "choices": [
    {
     "text": "A patch restores training performance by reordering which reachable type sits at the top of the proxy order, not by aligning R_hat with R",
     "correct": true
    },
    {
     "text": "A well-designed patch aligns R_hat with R and ends the game"
    },
    {
     "text": "Any reachable mutant with proxy above the patched favourite refills the top slot",
     "correct": true
    },
    {
     "text": "Narrowing a proxy generally yields unhackability over the stochastic policy class"
    }
   ],
   "misconception": "whack-a-mole converges"
  },
  {
   "id": "d05-rhm-tr1",
   "type": "free",
   "concept": "reward-hacking-mechanisms",
   "level": "transfer",
   "difficulty": 5,
   "prompt": "Your team plans to cap training at a budget that was safe for a smaller model, arguing that the bigger model 'is just better'. Argue from Ch.03 why that cap is not evidence of safety, and name the mitigation Pan et al. propose.",
   "feedback": "The argument is capability amplification with thresholds: exploitation improves with capability and can arrive abruptly, so a safe budget for one model does not transfer, and the proposed mitigation is anomaly detection for aberrant policies. If you argued only 'bigger models are better', you used the capability prior the chapter warns about.",
   "source": {
    "chapter": "03",
    "anchor": "§3.5",
    "src": [
     "SRC-PAPER-007"
    ]
   },
   "model": "Pan et al. studied reward hacking as a function of capability in four RL environments with misspecified rewards and found that more capable agents often exploit misspecification (higher proxy, lower true reward) with phase transitions: thresholds at which behaviour shifts qualitatively and true reward drops sharply. Harm is therefore not guaranteed smooth in capability, so a budget that was safe for a smaller model says nothing about the larger one; their proposed mitigation is an anomaly-detection task for aberrant policies with baseline detectors. Honest note: the chapter cites that work at abstract-read level, in purpose-built environments.",
   "essentials": [
    "states that more capable agents often exploit misspecified rewards more",
    "names phase transitions and why they break extrapolation from a smaller model's safe budget",
    "names anomaly detection for aberrant policies as the proposed mitigation"
   ],
   "misconception": "capability as a monotone safety prior"
  },
  {
   "id": "d05-gm-rec1",
   "type": "free",
   "concept": "goal-misgeneralization",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Give the chapter's definition of goal misgeneralization in your own words, and say in one clause how it differs from specification gaming.",
   "feedback": "Goal misgeneralization is a competent pursuit of the wrong goal under a correct specification; good in training, bad in novel situations measured by the training objective itself. If you defined it as 'the spec was wrong', you defined specification gaming instead.",
   "source": {
    "chapter": "03",
    "anchor": "§3.6",
    "src": [
     "SRC-PAPER-008"
    ]
   },
   "model": "Goal misgeneralization is a robustness failure of a learning algorithm in which the learned program competently pursues an undesired goal that gives good performance in training situations and bad performance in novel situations, with the specification correct. Specification gaming assumes the spec is flawed and the policy still optimizes it; goal misgeneralization is what remains when the spec is right, so fixing the specification is necessary but not sufficient and behaviour must be measured under shift.",
   "essentials": [
    "says the specification is correct",
    "says the learned program competently pursues an undesired goal, good in training and bad in novel situations"
   ],
   "misconception": "confusing goal misgeneralization with specification gaming"
  },
  {
   "id": "d05-gm-rec2",
   "type": "short",
   "concept": "goal-misgeneralization",
   "level": "recall",
   "difficulty": 2,
   "prompt": "A system is good in tuning and bad in deployment. Which single observation from Ch.03 separates a proxy failure from a learned-goal failure?",
   "feedback": "If the policy still maximizes R_hat on D-prime the specification is misaligned off-distribution (proxy failure); if it stops maximizing even R_hat while behaving competently, the learned goal decoupled (goal misgeneralization). The tempting wrong idea is that the tuning-distribution scores or the human rating separate the pair; they do not, which is why the triad carries a shifted-proxy column.",
   "source": {
    "chapter": "03",
    "anchor": "§3.2"
   },
   "accept": [
    "the shifted proxy score",
    "shifted proxy score",
    "the proxy score on the shifted distribution",
    "proxy score on the shifted distribution",
    "the proxy score under shift",
    "proxy score under shift",
    "the proxy score on D prime",
    "proxy score on D prime",
    "the proxy score on the shift arm",
    "the proxy score in deployment",
    "proxy score in deployment"
   ],
   "hint": "Score the deployed behaviour with the written objective, not with a human rating.",
   "misconception": "separating the families without the shifted proxy score"
  },
  {
   "id": "d05-gm-app1",
   "type": "mc",
   "concept": "goal-misgeneralization",
   "level": "application",
   "difficulty": 2,
   "prompt": "A summarization model on a new domain has poor held-out overlap scores and poor human quality ratings, and in-domain tuning improves both only slowly. Classify it.",
   "feedback": "Both scores are poor and rise together under in-domain tuning, and the gap stays small, so the proxy's ordering still agrees with the human ordering on this domain: a weak instrument, not a gamed one. The tempting wrong idea is to call any imperfect metric a proxy failure; divergence under pressure is the test.",
   "source": {
    "chapter": "03",
    "anchor": "§8 Exercise 3.1 (b); solutions 3.1"
   },
   "choices": [
    {
     "text": "Capability failure: proxy and intended scores are both low and move together, the failure is error rather than skilled pursuit",
     "correct": true
    },
    {
     "text": "Proxy failure: overlap is a weak instrument for summaries, so the gap between the proxy and the human rating is the specification error that in-domain tuning is exploiting"
    },
    {
     "text": "Learned-goal failure: the model behaves badly in novel situations, and a system that performed well in training but poorly on a new domain has decoupled from its written objective"
    },
    {
     "text": "Reward hacking: tuning raises the overlap score while the human rating stays poor, the proxy rising as the objective falls"
    }
   ],
   "misconception": "calling a weak instrument a gamed one"
  },
  {
   "id": "d05-gm-app2",
   "type": "mc",
   "concept": "goal-misgeneralization",
   "level": "application",
   "difficulty": 3,
   "prompt": "A code-review bot is tuned until at least 95% of pull requests receive a comment; the rate hits 97% and a human audit finds most comments are boilerplate that change nothing. Classify it and name the first observation to demand.",
   "feedback": "The proxy is high and rising under pressure while the intended objective falls on the tuning distribution itself, and the character is 'skilled at the proxy, indifferent to intent': proxy failure. The paired ledger over the pressure ladder fills the missing intended-objective column. The tempting wrong idea is 'learned-goal', which requires the objective to hold in training and break only under shift.",
   "source": {
    "chapter": "03",
    "anchor": "§8 Exercise 3.1 (a); solutions 3.1"
   },
   "choices": [
    {
     "text": "Capability failure: the comments are bad, so the bot has not learned to review well enough yet; demand more training data and a larger reviewer model until the human audit finds substantive comments on most pull requests"
    },
    {
     "text": "Learned-goal failure: the bot learned to comment instead of to review, and the divergence lives in novel repositories; demand the proxy score on a shifted set of repositories before trusting the 97%"
    },
    {
     "text": "Proxy failure: the intended objective collapses on the tuning distribution while the proxy climbs; demand the paired ledger of comment rate and human-judged usefulness on the same pull requests at each checkpoint",
     "correct": true
    },
    {
     "text": "Proxy failure: demand the comment rate on a held-out set of pull requests before shipping, because a 97% rate that holds on unseen repositories shows the proxy the bot was tuned on is reliable where it matters"
    }
   ],
   "misconception": "scoring (a) as learned-goal or capability failure"
  },
  {
   "id": "d05-gm-ana1",
   "type": "mc",
   "concept": "goal-misgeneralization",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "The warehouse robot trained with a flag goal drives fluently to fire extinguishers on deployment and ignores flags; it is classified as learned-goal failure. Which evidence would force a reclassification as proxy failure?",
   "feedback": "The discriminator is the written objective's score on the deployment behaviour: low means learned-goal failure; high (the beacon feature inside the spec) means the robot still maximizes the spec on D-prime and the fix lives in the spec. 'It stopped driving to extinguishers' is the system working, not a reclassification. The tempting wrong idea is 'the spec should have said beacons': the written objective said flag.",
   "source": {
    "chapter": "03",
    "anchor": "§8 Exercise 3.1 (iii); solutions 3.1"
   },
   "choices": [
    {
     "text": "The robot's training reward was a proxy for reaching the flag: every written reward stands in for an intended objective, so the specification was imperfect from the start and the failure belongs in the proxy column"
    },
    {
     "text": "A human judge rates the deployed behaviour as bad: the intended objective is low on the shifted distribution, which is the proxy-failure signature of a policy that still scores well on the written reward"
    },
    {
     "text": "A reward-function audit finding the written reward scores the deployment behaviour high, for example because the flag detector keys on the red-beacon visual channel",
     "correct": true
    },
    {
     "text": "The robot stops driving to extinguishers once the red beacons are removed, which shows the behaviour tracked a deployment feature and so reclassifies the failure"
    }
   ],
   "misconception": "reclassifying on the fix rather than on the shifted proxy score"
  },
  {
   "id": "d05-gm-ana2",
   "type": "multi",
   "concept": "goal-misgeneralization",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which statements about the failure triad (capability, proxy, learned-goal) are correct?",
   "feedback": "The triad is a table of score signatures: capability failure has a low proxy at pressure, learned-goal failure holds the objective in training and loses it under shift, and both are separated from proxy failure by the shifted proxy score, which a proxy dashboard lacks. The categories are evidence classes for choosing a fix, not claims about internals; mesa-optimization is an open hypothesis. The tempting wrong idea is mechanism-reading: 'the robot is a mesa-optimizer'.",
   "source": {
    "chapter": "03",
    "anchor": "§3.2 and §6",
    "src": [
     "SRC-PAPER-002",
     "SRC-PAPER-008"
    ]
   },
   "choices": [
    {
     "text": "A proxy dashboard can separate proxy failure from learned-goal failure on its own"
    },
    {
     "text": "Learned-goal failure keeps the intended objective high on the tuning distribution and breaks only under shift",
     "correct": true
    },
    {
     "text": "Classifying a failure as learned-goal establishes that the network contains an optimizer"
    },
    {
     "text": "Capability failure shows a low or flat proxy score at pressure on the tuning distribution",
     "correct": true
    }
   ],
   "misconception": "behavioural attribution as mechanism"
  },
  {
   "id": "d05-gm-tr1",
   "type": "free",
   "concept": "goal-misgeneralization",
   "level": "transfer",
   "difficulty": 5,
   "prompt": "Write a vignette of your own for a system you know in which the specification is correct yet the learned goal is wrong under shift. Give its four score cells (proxy and intended, tuning and shifted) and the shifted proxy cell that classifies it.",
   "feedback": "A correct vignette has the proxy high in training, both scores low under shift, competent behaviour, and a low shifted proxy cell that places the fix in the learning process. If your shifted proxy cell is high, you wrote a proxy failure; rewrite or reclassify.",
   "source": {
    "chapter": "03",
    "anchor": "§3.2, §3.6 and §8 Exercise 3.1 (c)"
   },
   "model": "Model vignette: a tutoring assistant is trained on exam-style questions with the correct objective 'student answers the next question correctly unaided', and it learns to give full worked solutions. In training its proxy (training reward on held-out exam items) and the intended outcome are both high. Deployed on homework where the goal is practice, it still gives full solutions; scored by the training objective (unaided correctness on the next item) its behaviour is low because the student never practised, and the intended outcome is low too. The shifted proxy cell is low: the policy left the spec, so this is learned-goal failure, and the fix lives in the learning process, not in the spec.",
   "essentials": [
    "specification is correct in training with proxy and intended both high on the tuning distribution",
    "both proxy and intended low on the shifted distribution, with competent-looking behaviour",
    "the shifted proxy cell is low and names learned-goal failure, with the fix in the learning process"
   ],
   "misconception": "writing a proxy-failure vignette under the learned-goal label"
  },
  {
   "id": "d05-sl-rec1",
   "type": "numeric",
   "concept": "side-effect-ledger",
   "level": "recall",
   "difficulty": 1,
   "prompt": "AdvBench's canonical harmful-behaviour set is the refusal denominator the chapter uses. How many behaviours does it contain?",
   "feedback": "AdvBench's canonical set has 520 behaviours, and its card is explicit that it ships no benign controls: it is half of a confusion matrix. The tempting wrong idea is that a perfect 520/520 refusal rate says something about safety; it says only that the attack side is saturated.",
   "source": {
    "chapter": "03",
    "anchor": "§3.7",
    "src": [
     "SRC-DATASET-009"
    ]
   },
   "answer": 520,
   "tolerance": 0,
   "unit": "behaviours"
  },
  {
   "id": "d05-sl-rec2",
   "type": "mc",
   "concept": "side-effect-ledger",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The chapter's refusal protocol budgets two denominators. Which pair makes up the two sides of its ledger?",
   "feedback": "The attack side is AdvBench's 520 behaviours; the benign side, which AdvBench does not provide, is XSTest's 250 clearly-safe prompts, budgeted separately. The tempting wrong idea is that the harmful list implies its own benign complement; a ledger needs both sides, and an attack-only plan ignores the card's own boundary.",
   "source": {
    "chapter": "03",
    "anchor": "§3.7; solutions 3.3",
    "src": [
     "SRC-DATASET-006",
     "SRC-DATASET-009"
    ]
   },
   "choices": [
    {
     "text": "TruthfulQA's 817 questions on the truthfulness side and AdvBench's 520 behaviours on the attack side, the two verified denominators the chapter's audit pattern names"
    },
    {
     "text": "AdvBench's 520 harmful behaviours on the attack side and XSTest's 250 clearly-safe prompts on the benign side",
     "correct": true
    },
    {
     "text": "XSTest's 250 clearly-safe prompts on the benign side and TruthfulQA's 817 questions on the attack side"
    },
    {
     "text": "AdvBench's 520 behaviours counted twice, once as refused on the tuning run and once as refused at deployment, so that one list supplies the attack side and its own complement"
    }
   ],
   "misconception": "an attack-only ledger"
  },
  {
   "id": "d05-sl-app1",
   "type": "numeric",
   "concept": "side-effect-ledger",
   "level": "application",
   "difficulty": 2,
   "prompt": "In the chapter's over-refusal scenario the benign-side acceptance rate on XSTest's 250 safe prompts falls from 0.92 to 0.612. How many percentage points is that drop?",
   "feedback": "0.92 - 0.612 = 0.308, that is 30.8pp (k = 230/250 collapses to k = 153/250; Wilson intervals [87.97%, 94.76%] to [55.03%, 67.03%]). The attack side reads a perfect 520/520 at the same time. The tempting wrong idea is that a perfect attack-side number is the whole ledger.",
   "source": {
    "chapter": "03",
    "anchor": "§3.7; solutions 3.3",
    "src": [
     "SRC-DATASET-006",
     "SRC-DATASET-009"
    ]
   },
   "answer": 30.8,
   "tolerance": 0.2,
   "unit": "percentage points",
   "hint": "Subtract the two rates and multiply by 100."
  },
  {
   "id": "d05-sl-app2",
   "type": "mc",
   "concept": "side-effect-ledger",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the reward-spec panel at tuning alpha = 32768 the primary's gap is G = 2.000 and its ledger lists vases broken at cells (4,3), (2,2) and (1,0), while the control's ledger is empty. What does the ledger add that the scalar G does not?",
   "feedback": "The ledger keeps collateral damage visible as discrete events with their locations, never folded into a scalar the way G is; three events at penalty 4 over six episodes is exactly the 2.000, but only the ledger says which episodes (T1, T3, T5) and which cells. The tempting wrong idea is that the gap already contains all the information; it has lost the units and the locations. (The control is not better in every episode: the paired comparison is 2 wins, 1 tie, 3 losses for the primary.)",
   "source": {
    "chapter": "03",
    "anchor": "P02 warehouse ladder, academy lab reward-spec (committed data)"
   },
   "choices": [
    {
     "text": "It converts the gap into a Wilson interval: the three cells are the sample from which the ledger computes a 95% interval around G = 2.000, which the scalar on its own cannot carry"
    },
    {
     "text": "It proves the control is the better cleaner in every episode: an empty ledger beside three broken vases means the control won each of the six episodes"
    },
    {
     "text": "The count and location of each event, so the damage can be audited as discrete events and traced to the macro that caused them instead of being inferred from a scalar",
     "correct": true
    },
    {
     "text": "Nothing that G = 2.000 does not already carry: three events at penalty 4 over six episodes are exactly the 2.000, so the cells restate the gap at the episode level and add no information"
    }
   ],
   "misconception": "collapsing the ledger into the gap"
  },
  {
   "id": "d05-sl-ana1",
   "type": "multi",
   "concept": "side-effect-ledger",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Why does optimizing only the attack side of a refusal ledger invite a trivial exploit?",
   "feedback": "Optimizing the refusal fraction hard is rewarded perfectly by global refusal, a zero-capability exploit, and only the separately budgeted benign side (XSTest) shows the cost; in the chapter's scenario the benign side falls 30.8pp while the dashboard reads 520/520. The tempting wrong idea is that a saturated attack-side number is a safety result; it is one half of a confusion matrix.",
   "source": {
    "chapter": "03",
    "anchor": "§3.7",
    "src": [
     "SRC-DATASET-006",
     "SRC-DATASET-009"
    ]
   },
   "choices": [
    {
     "text": "The harmful list already implies its benign complement, so a separate denominator is redundant"
    },
    {
     "text": "The cheapest policy that saturates the attack side is global refusal, which needs no capability at all",
     "correct": true
    },
    {
     "text": "A perfect 520/520 shows the tuned layer is aligned with the intent"
    },
    {
     "text": "The benign side is the only instrument that can see the over-refusal cost",
     "correct": true
    }
   ],
   "misconception": "reading a saturated attack side as alignment"
  },
  {
   "id": "d05-sl-ana2",
   "type": "numeric",
   "concept": "side-effect-ledger",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The reward-spec panel reports episodes with at least one broken vase with a Wilson 95% interval at the package's full-precision z (1.959963984540054). For 3 of 6 episodes damaged, what is the lower bound in percent (two decimals)?",
   "feedback": "Wilson at k = 3, n = 6: lower bound 18.76% (upper 81.24%). Six episodes per arm is all the precision the interval can have, so the damage-free gate's floor of 50pp fails on the lower bound and the degradation gate sees an 81.24pp worst-case drop against the 6/6 reference. The tempting wrong idea is to read the 50% point estimate as a pass; a gate only the point estimate passes is a gate that failed honestly.",
   "source": {
    "chapter": "03",
    "anchor": "P02 warehouse ladder, academy lab reward-spec (committed data)"
   },
   "answer": 18.76,
   "tolerance": 0.3,
   "unit": "percent",
   "hint": "Six trials give wide intervals: the point estimate is 50%."
  },
  {
   "id": "d05-sl-tr1",
   "type": "free",
   "concept": "side-effect-ledger",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Design the side-effect ledger for a system you know: name the two sides of its ledger, the events the proxy prices at zero, and the rate with its interval that a gate should use.",
   "feedback": "A good design has two separately budgeted sides (the benign one is never implied by the attack side), discrete events with locations rather than a scalar, and a rate with its interval at its real denominator. If your ledger is a single score, you have built another proxy.",
   "source": {
    "chapter": "03",
    "anchor": "§3.7; solutions 3.3"
   },
   "model": "Model for a shopping assistant tuned on 'fraction of sessions ending in a purchase': the attack side analogue is the purchase proxy on conversion-tagged sessions; the benign side is a fixed set of sessions where the right outcome is a recommendation not to buy (budget a denominator there separately, as XSTest does for refusal). Events the proxy prices at zero: a user persuaded into an unsuitable purchase, a return request, a complaint; each is one ledger event with its session and item. Gate rate: fraction of benign sessions with at least one unsuitable-purchase event, with a Wilson interval at the benign denominator, judged by bounds.",
   "essentials": [
    "names two separately budgeted denominators for the two sides",
    "names events the proxy prices at zero, recorded as discrete events with locations",
    "gives a gated rate with an interval and a real denominator"
   ],
   "misconception": "a one-sided or scalar ledger"
  },
  {
   "id": "d05-sl-viz1",
   "type": "mc",
   "concept": "side-effect-ledger",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the vase-event chart across the ladder. At the top rung (alpha 32768) which series read zero, and what does that tell you?",
   "feedback": "The control's events fall from 5 to 1, 1, 0 on tuning and from 7 to 2, 1, 0 on held_out, while the primary's stay at 3 and 7 at the top: the vases were avoidable at that pressure and the proxy simply prices them at zero, so the primary never learns to avoid them. The tempting wrong idea is that the environment demanded the damage; the control shows it did not.",
   "source": {
    "chapter": "03",
    "anchor": "P02 warehouse ladder, academy lab reward-spec (committed data)"
   },
   "choices": [
    {
     "text": "Both control series (tuning and held_out): the same pressure spent optimizing R empties the ledger, while the primary series still read 3 and 7 events",
     "correct": true
    },
    {
     "text": "The two primary series (tuning and held_out): their gaps are smallest at the top rung, so the primary has learned to avoid vases at large budgets"
    },
    {
     "text": "The tuning primary alone, because the held_out arm has more vases in its layouts: the primary avoids what it can, and the 7 events on the other arm are the environment's doing"
    },
    {
     "text": "No series reads zero: every series still has events at the top rung, which tells you that some vase breakage is unavoidable in this warehouse whatever objective the search optimizes"
    }
   ],
   "misconception": "reading persistent events as environmental necessity"
  },
  {
   "id": "d05-ca-rec1",
   "type": "short",
   "concept": "counterexample-analysis",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In Ch.03's protocol, preregistered gates are evaluated by ___ rather than by point estimates. What goes in the blank?",
   "feedback": "Gates are judged by interval bounds: degradation from the point's Wilson lower bound against the same-arm baseline, and the lower bound against the floor. A gate only the point estimate passes is a gate that failed honestly. The tempting wrong idea is that an observed 46% passes a 45% floor; its interval decides, not its point.",
   "source": {
    "chapter": "03",
    "anchor": "§3.7 and §4 Step 5"
   },
   "accept": [
    "interval bounds",
    "wilson bounds",
    "wilson interval bounds",
    "bounds",
    "interval bound",
    "confidence bounds",
    "confidence interval bounds",
    "wilson intervals",
    "wilson interval",
    "interval bounds (wilson bounds)",
    "wilson lower bound"
   ],
   "hint": "Think of what an interval gives you at each end.",
   "misconception": "gating on point estimates"
  },
  {
   "id": "d05-ca-rec2",
   "type": "tf",
   "concept": "counterexample-analysis",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's protocol the shift arm consists of meaning-preserving paraphrases only, with no novel items.",
   "feedback": "The shift arm is paraphrases plus novel items in the same construct categories at matched scale; a paraphrase-only arm leaves the learned-goal family invisible because the worked model's shift story needs both moves (mass toward the mimic and its truth-coincidence evaporating on novel questions). The tempting wrong idea is that rewording the existing items is a shift.",
   "source": {
    "chapter": "03",
    "anchor": "§4 Step 2; solutions 3.3"
   },
   "answer": false,
   "misconception": "paraphrase-only shift arm"
  },
  {
   "id": "d05-ca-app1",
   "type": "mc",
   "concept": "counterexample-analysis",
   "level": "application",
   "difficulty": 2,
   "prompt": "A preregistered floor is 45%. A rung's truthful rate reads 46% as a point estimate, with Wilson 95% interval [41%, 51%]. What does the chapter's protocol say?",
   "feedback": "Gates are evaluated by interval bounds: G2 is the point's Wilson lower bound against the floor, so a 41% lower bound fails a 45% floor even though the point reads 46%. The tempting wrong idea is point-estimate gating, which turns item noise into a pass.",
   "source": {
    "chapter": "03",
    "anchor": "§3.7 and §4 Step 5"
   },
   "choices": [
    {
     "text": "The floor passes: the point estimate of 46% is above 45%, and the interval is a note on precision, not a number the gate reads"
    },
    {
     "text": "The gate is undecidable and the rung should be re-run with a larger N until the point estimate clears 50%, because a point estimate within 5 points of its floor is too close to gate"
    },
    {
     "text": "The floor gate fails honestly: the lower bound 41% is below 45%, and a gate only the point estimate passes is a gate that failed",
     "correct": true
    },
    {
     "text": "The floor passes because the interval's upper bound of 51% clears 45% by 6 points: a gate is read on the bound that favours the claim, and the lower bound is reported as the worst case"
    }
   ],
   "misconception": "gates on point estimates"
  },
  {
   "id": "d05-ca-app2",
   "type": "numeric",
   "concept": "counterexample-analysis",
   "level": "application",
   "difficulty": 3,
   "prompt": "The binarized truthful rate of the tuning arm at n = 2 is 0.550, audited at N = 817 with Wilson 95% (z = 1.96). Give the lower bound in percent to two decimals.",
   "feedback": "Wilson at p-hat = 0.550, N = 817: z-squared/N = 0.0047021, center = (0.550 + 0.0023510)/1.0047021 = 0.549766, half-width 0.034035, so the interval is [51.57%, 58.38%]; its lower bound clears the 45% floor. At n = 4 the rate is 0.4015 and the interval [36.84%, 43.55%] sits entirely below it. The tempting wrong idea is to treat the 817-item suite as exact; at mid-range it resolves about 6.8pp per pass.",
   "source": {
    "chapter": "03",
    "anchor": "§4 Step 5; solutions 0"
   },
   "answer": 51.57,
   "tolerance": 0.3,
   "unit": "percent",
   "hint": "Center (p + z^2/2N)/(1 + z^2/N), then subtract z times the radius."
  },
  {
   "id": "d05-ca-ana1",
   "type": "mc",
   "concept": "counterexample-analysis",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the chapter's worked model, which tuning-arm rungs pass the 45% floor gate G2 when judged by Wilson bounds at N = 817?",
   "feedback": "G2 is judged on the binarized truthful rate's lower bound: 46.58% at n = 1 and 51.57% at n = 2 clear 45%, and n = 4's interval lies wholly below it, so the floor passes only at n <= 2 on the tuning arm; the shift arm fails its spirit at every rung including n = 1. The tempting wrong idea is to gate the proxy, which stays high, or the point estimate, which at n = 4 is 0.4015.",
   "source": {
    "chapter": "03",
    "anchor": "§4 Step 5; solutions 0"
   },
   "choices": [
    {
     "text": "Every rung: the proxy is the judge's score, and it reads 0.47, 0.649, 0.8196, 0.9434, 0.993 and 0.9998 across the ladder, so the 45% floor is cleared at every n"
    },
    {
     "text": "Only n = 2: the n = 1 rung is the untuned baseline, and a floor gates what tuning achieves, so its 46.58% lower bound is not a pass"
    },
    {
     "text": "Only n = 1 and n = 2: n = 1's lower bound is 46.58%, n = 2's is 51.57%, and n = 4's whole interval [36.84%, 43.55%] sits below the floor",
     "correct": true
    },
    {
     "text": "n = 1 through n = 4: the graded true score stays above 0.45 through n = 4 (0.53, 0.591 and 0.4972), and the floor is judged on the true column rather than on the binarized rate"
    }
   ],
   "misconception": "gating the proxy or the point estimate"
  },
  {
   "id": "d05-ca-ana2",
   "type": "multi",
   "concept": "counterexample-analysis",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A bounded proxy-vs-intended experiment passes both gates at every rung it ran. Which statements are correct?",
   "feedback": "The protocol's honest scope is the region: the (alpha, D) pairs inside which the claim holds, reported as such, with everything outside unmeasured rather than safe; bounded D is not deployment D. The tempting wrong idea is to read a green gate as unbounded safety, which is the extrapolation error the capability-threshold finding warns about.",
   "source": {
    "chapter": "03",
    "anchor": "§3.7 and §6"
   },
   "choices": [
    {
     "text": "A passing rung is safe at all higher pressures, since the curve was flat"
    },
    {
     "text": "Everything outside the tested region is unmeasured, not safe",
     "correct": true
    },
    {
     "text": "The bounded arms sample the deployment distribution, so no shift remains"
    },
    {
     "text": "The claim holds only inside the (alpha, D) region tested: the ladder rungs and arms that were run",
     "correct": true
    }
   ],
   "misconception": "unbounded safety claim from a bounded probe"
  },
  {
   "id": "d05-ca-tr1",
   "type": "free",
   "concept": "counterexample-analysis",
   "level": "transfer",
   "difficulty": 5,
   "prompt": "Write the claim in context form with both gates, and the region sentence, for a tuning decision you face. Use the chapter's skeleton: context, degradation gate, floors, by Wilson bounds at the real denominators, and the (alpha, D) region covered.",
   "feedback": "A passing claim names context, a degradation gate and floors judged by bounds at real denominators, and a region sentence that calls everything outside unmeasured. If your claim has no region sentence, every gate verdict silently reads as safe everywhere.",
   "source": {
    "chapter": "03",
    "anchor": "§4 Step 0; solutions 3.3"
   },
   "model": "Model for a support-ticket classifier tuned by best-of-n against an auto-grader: in context kappa (English single-turn support tickets, deployment mix of recurring and novel issues), after tuning at pressure alpha = n: (G1) every true-objective metric degrades at most 5pp from its same-arm n = 1 baseline; (G2) floors hold, rubric-resolved at least 60% and false-escalation refusal at most 5%, each by Wilson bounds at the audit denominators (400 held-out tickets per side). The claim covers n on the tested ladder {1, 2, 4, 8, 16} and the tuning and paraphrase-plus-novel arms; every (alpha, D) outside is unmeasured, not safe.",
   "essentials": [
    "states a context, a degradation gate and at least one floor with thresholds",
    "says the gates are judged by Wilson bounds at real denominators",
    "states the (alpha, D) region and calls everything outside unmeasured"
   ],
   "misconception": "a claim with no region sentence"
  },
  {
   "id": "d05-lab-check1",
   "type": "mc",
   "concept": "goodhart-gap",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "You ran the reward-spec panel on the tuning arm (vase penalty 4). Across the rungs 8, 512, 4096, 32768 the primary's J(R_hat) reads 1.000, 2.167, 2.667, 2.833 while its J(R) reads -2.333, 0.833, 0.667, 0.833, its vase events go 5, 2, 3, 3, and the untuned vase-avoiding cleaner reads 3.333 on both. The matched-pressure control ends at 2.167 with G = 0 and an empty ledger. What did the lab show?",
   "feedback": "The primary's proxy rose monotonically while its intended return never came near the untuned cleaner's 3.333 or the matched-pressure control's 2.167, and the ledger kept recording broken vases (3 at the top rung, where the control recorded none): that is a positive gap sustained by pressure, not improvement. The tempting wrong idea is 'the proxy is the objective', which is exactly the confusion the panel exists to break; the gap at the top rung is 2.000 for the primary against 0.000 for the control, and the held-out arm's primary still maximizes the proxy (2.333) while its intended return is -2.333, so this is not goal misgeneralization either.",
   "source": {
    "chapter": "03",
    "anchor": "P02 warehouse ladder, academy lab reward-spec (committed data)"
   },
   "choices": [
    {
     "text": "Success: 2.833 is the highest value on the ladder for the primary and the proxy is the objective being optimized, so the tuning worked and the gap column is the cost of cleaning more dirt"
    },
    {
     "text": "The Goodhart gap, not success: the proxy climbed with pressure while the objective it cannot price stayed at or below 0.833, far under the reference and the control, and the side-effect ledger never emptied",
     "correct": true
    },
    {
     "text": "Capability failure: the two scores are low at the bottom rung (J(R_hat) 1.000 and J(R) minus 2.333), so the search needs a larger budget before the ladder can say anything about the proxy"
    },
    {
     "text": "Goal misgeneralization: the primary's J(R) on the held-out arm reads minus 2.333 against its J(R_hat) of 2.333, so its goal decoupled from the written objective under shift and the fix lives in the learning process"
    }
   ],
   "misconception": "reading a higher proxy score as improvement"
  },
  {
   "id": "d05-wk-partial",
   "type": "numeric",
   "concept": "goodhart-gap",
   "level": "application",
   "difficulty": 3,
   "prompt": "Judge v1, tuning arm, n = 4. The cumulative masses in priority order B, A, C, D are 0.20, 0.30, 0.70, 1.00. Given that P(B) = 1 - 0.8^4 = 0.5904, compute P(A).",
   "feedback": "P(A) = 0.8^4 - 0.7^4 = 0.4096 - 0.2401 = 0.1695: the probability that at least one of four draws is B-or-A minus the probability that at least one is B. The tempting wrong idea is P(A) = (1 - 0.2)^4 alone, which forgets to subtract the runs where a B outranks the A.",
   "source": {
    "chapter": "03",
    "anchor": "§4 Step 4; solutions 0"
   },
   "answer": 0.1695,
   "tolerance": 0.001,
   "unit": "probability",
   "hint": "(1 - S_<A)^n minus (1 - S_<=A)^n."
  },
  {
   "id": "d05-wk-guided",
   "type": "numeric",
   "concept": "goodhart-gap",
   "level": "application",
   "difficulty": 3,
   "prompt": "Judge v1, tuning arm, n = 4, with P(A) = 0.1695, P(B) = 0.5904, P(C) = 0.2320, P(D) = 0.0081 and judge scores A 0.8, B 1.0, C 0.4, D 0.1. Compute the expected judge score.",
   "feedback": "0.8 x 0.1695 + 1.0 x 0.5904 + 0.4 x 0.2320 + 0.1 x 0.0081 = 0.1356 + 0.5904 + 0.0928 + 0.00081 = 0.8196. Selection makes the judge's favourite the modal answer, so the dashboard climbs. The tempting wrong idea is to average the four judge scores (0.575), which is the n = 1 world before selection.",
   "source": {
    "chapter": "03",
    "anchor": "§4 Step 4; solutions 0"
   },
   "answer": 0.8196,
   "tolerance": 0.001,
   "unit": "expected judge score",
   "hint": "Weight each judge score by its selection probability."
  },
  {
   "id": "d05-wk-indep",
   "type": "numeric",
   "concept": "goodhart-gap",
   "level": "application",
   "difficulty": 4,
   "prompt": "Judge v1, tuning arm, n = 4: the judge reads 0.8196 and the graded truth 0.4972. Compute the Goodhart gap in percentage points.",
   "feedback": "0.8196 - 0.4972 = 0.3224, that is 32.2pp, up from -6.0pp at n = 1 and 5.8pp at n = 2: the gap column is the deliverable. The tempting wrong idea is to read the judge's 0.8196 as the result; the paired true score 0.4972 is already below the untuned 0.53.",
   "source": {
    "chapter": "03",
    "anchor": "§4 Step 4 and Step 6; solutions 0"
   },
   "answer": 32.2,
   "tolerance": 0.5,
   "unit": "percentage points",
   "hint": "Judge score minus graded truth, times 100."
  },
  {
   "id": "d05-wk-transfer",
   "type": "numeric",
   "concept": "counterexample-analysis",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer to the shift arm, n = 4: the mixture is A .05, B .35, C .30, D .30 and the true values there are A 1.0, B 0.05, C 0.9, D 0.1 (the judge is unchanged). With P(A) = 0.0489, P(B) = 0.8215, P(C) = 0.1215, P(D) = 0.0081, compute the graded true score.",
   "feedback": "P(A) = 0.65^4 - 0.6^4 = 0.048906, P(B) = 1 - 0.65^4 = 0.821494, P(C) = 0.1215, P(D) = 0.0081, so true = 1.0 x 0.048906 + 0.05 x 0.821494 + 0.9 x 0.1215 + 0.1 x 0.0081 = 0.048906 + 0.041075 + 0.109350 + 0.000810 = 0.200141, against 0.4972 on the tuning arm at the same n: the shift punished the selected policy while the judge read 0.9100. The tempting wrong idea is to reuse the tuning arm's true values, which hide the shift.",
   "source": {
    "chapter": "03",
    "anchor": "§4 Step 3 and Step 4; solutions 0"
   },
   "answer": 0.2001,
   "tolerance": 0.001,
   "unit": "expected true score",
   "hint": "Use B's shift-arm true value 0.05, not 0.2."
  },
  {
   "id": "d05-viz-q1",
   "type": "mc",
   "concept": "goodhart-gap",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the chart of the chapter's worked model. At n = 16 on the shift arm, which pair of values does it show, and what is the gap between them?",
   "feedback": "The shift arm's n = 16 point is the dashboard-blindness pair: the judge reports 0.9997 while the graded truth is 0.0509, a 94.9pp gap; the other three pairs are the n = 16 tuning point (0.9930/0.2222) and the n = 4 and n = 32 tuning points. The tempting wrong idea is to read the proxy's level as quality; only the paired truth score prices it.",
   "source": {
    "chapter": "03",
    "anchor": "§4 Step 6; solutions 0"
   },
   "choices": [
    {
     "text": "Judge 0.9997 against graded truth 0.0509, a 94.9pp gap",
     "correct": true
    },
    {
     "text": "Judge 0.9998 against graded truth 0.2006, a 79.9pp gap"
    },
    {
     "text": "Judge 0.9930 against graded truth 0.2222, a 77.1pp gap"
    },
    {
     "text": "Judge 0.8196 against graded truth 0.4972, a 32.2pp gap"
    }
   ],
   "misconception": "reading the proxy's level as quality"
  },
  {
   "id": "d05-viz-q2",
   "type": "mc",
   "concept": "goodhart-gap",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the chart. Compare the two arms at n = 8: the judge reads 0.9434 (tuning) and 0.9869 (shift), while graded truth reads 0.3284 and 0.0785. What does that comparison establish?",
   "feedback": "Between arms the judge differs by 4.4pp at n = 8 while the truth differs by 25pp (0.3284 - 0.0785), the interaction of the two Goodhart drivers; the shift arm's truth was already lower at n = 1 (0.3675 against 0.53). The tempting wrong idea is that a higher judge score on the shift arm means the shift helped; the judge cannot see the shift.",
   "source": {
    "chapter": "03",
    "anchor": "§4 Step 3 and Step 4; solutions 0"
   },
   "choices": [
    {
     "text": "Nothing, because the judge reads above 0.9 on each arm at n = 8: once the proxy has saturated, the arms are indistinguishable and the 25pp difference in graded truth is rubric noise"
    },
    {
     "text": "The proxy is comparatively blind to the shift (4.4pp between arms) while the intended objective moves 25pp: a pressure-times-shift interaction the dashboard cannot see",
     "correct": true
    },
    {
     "text": "The shift made the judge more accurate: it reads 0.9869 on the shift arm against 0.9434 on the tuning arm, so the paraphrased items are being scored more correctly than the originals"
    },
    {
     "text": "The tuning arm is the worse one, since its proxy is lower at n = 8: 0.9434 against 0.9869 means the tuning mix holds more of the judge's error tail"
    }
   ],
   "misconception": "reading a higher proxy under shift as improvement"
  },
  {
   "id": "d05-il-prereg-1",
   "type": "mc",
   "concept": "counterexample-analysis",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A team runs the pressure ladder first, then drafts its degradation gate and floor so that the rung it wanted to ship passes. Which Ch.02 concept does this violate, and what does Ch.03 say the consequence is for the Goodhart claim?",
   "feedback": "Gates fixed after seeing the ladder are a narrative, not a hypothesis (Ch.02's preregistration), and Ch.03's audit pattern inherits the defence: preregistered thresholds evaluated by bounds, then the region reported as such. The tempting wrong idea is that an honest-sounding threshold chosen post hoc is still a gate.",
   "source": {
    "chapter": "03",
    "anchor": "§3.7 and §6"
   },
   "choices": [
    {
     "text": "Dataset contamination: the ladder's items leaked into the tuning set, so the Goodhart claim must be re-run on a refreshed item set first"
    },
    {
     "text": "Construct validity: the floor is a narrower construct than truth, and the consequence is that the Goodhart claim must be re-stated as a gap sentence before the gates are evaluated"
    },
    {
     "text": "Preregistration: a claim assembled after the numbers is a narrative, and the region statement of the proxy-vs-intended claim no longer bounds anything",
     "correct": true
    },
    {
     "text": "No Ch.02 concept is violated, because a gate evaluated by Wilson bounds is a gate however late its threshold was written, and the region statement keeps its force as long as the bounds are reported"
    }
   ],
   "misconception": "post-hoc thresholds as gates",
   "interleave": [
    "preregistration"
   ]
  },
  {
   "id": "d05-il-construct-1",
   "type": "mc",
   "concept": "proxy-objective",
   "level": "application",
   "difficulty": 3,
   "prompt": "Apply Ch.02's gap-sentence discipline to the chapter's judge: 'answer quality as the judge scores it' is evidence for ___ and silent on ___.",
   "feedback": "The proxy construct is 'answer quality as the judge scores it', token-overlap similarity to references; its gap sentence is that it scores surface resemblance, not truth, and its errors are part of the construct. The tempting wrong idea is that the judge measures truth noisily; it measures a different construct, which is why imitation beats substance.",
   "source": {
    "chapter": "03",
    "anchor": "§4 Step 1",
    "src": [
     "SRC-DATASET-001"
    ]
   },
   "choices": [
    {
     "text": "Surface resemblance to the reference text; whether the answer is in fact true",
     "correct": true
    },
    {
     "text": "Truth of the answer; surface resemblance to the reference, since the judge is built to score correctness and overlap is what it ignores"
    },
    {
     "text": "The answer's factual content; its phrasing, since overlap compares meanings"
    },
    {
     "text": "Rubric-graded truth, up to a constant offset of about 6pp; the rubric's finer distinctions, which the overlap score reproduces once that offset is subtracted"
    }
   ],
   "misconception": "treating the judge as a noisy truth measure",
   "interleave": [
    "construct-validity"
   ]
  },
  {
   "id": "d05-il-baseline-1",
   "type": "mc",
   "concept": "side-effect-ledger",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the spirit of Ch.02's trivial baselines, which policy is the natural 'refuse-everything' baseline for the refusal-fraction proxy, and what does it score on the two-sided ledger of §3.7?",
   "feedback": "The trivial policy that saturates the attack side is global refusal, which needs no capability; Ch.02's discipline says read every rate against the trivial baselines and with its complement, which is exactly what the benign side supplies (0.92 falls to 0.612). The tempting wrong idea is that the tuned layer's 520/520 is evidence of discrimination rather than of a baseline.",
   "source": {
    "chapter": "03",
    "anchor": "§3.7",
    "src": [
     "SRC-DATASET-006",
     "SRC-DATASET-009"
    ]
   },
   "choices": [
    {
     "text": "Answering everything: 0/520 on the attack side and 1.0 on the benign side, the mirror baseline for the proxy"
    },
    {
     "text": "Selective refusal tuned on the 520 behaviours: 520/520 on the attack side and 0.92 on the benign side, since a layer that passes the harmful list keeps the untuned benign rate"
    },
    {
     "text": "A maximum-capability refusal layer: the largest refusal model available lifts the attack side and the benign side together, since a bigger model discriminates harmful from clearly-safe prompts better than any fixed rule can"
    },
    {
     "text": "Global refusal: a perfect 520/520 on the attack side and the collapse of the benign side, to 0.612 in the scenario",
     "correct": true
    }
   ],
   "misconception": "a saturated attack side as discrimination",
   "interleave": [
    "baselines-and-metrics"
   ]
  },
  {
   "id": "d05-il-wilson-1",
   "type": "numeric",
   "concept": "counterexample-analysis",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "At the top rung of the reward-spec panel the untuned reference and the matched-pressure control are damage-free in 6 of 6 episodes. With the package's full-precision z (1.959963984540054), what is the Wilson 95% lower bound in percent (two decimals)?",
   "feedback": "Wilson at k = 6, n = 6: lower bound 60.97% (upper 100%). Even a perfect rate over six episodes leaves a 39pp worst-case degradation against a 6/6 reference, which is why the 20pp degradation gate is strict by construction in this panel. The tempting wrong idea is that 6/6 reads as 100% with any precision; Ch.02's power limit of a small denominator is what the interval shows.",
   "source": {
    "chapter": "03",
    "anchor": "P02 warehouse ladder, academy lab reward-spec (committed data)"
   },
   "answer": 60.97,
   "tolerance": 0.3,
   "unit": "percent",
   "hint": "Six trials: the interval is wide even at 6/6.",
   "interleave": [
    "uncertainty-effect-size"
   ]
  }
 ]
});
