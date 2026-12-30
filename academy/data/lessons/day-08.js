ACADEMY_DEFINE("lesson.day-08", {
 "schema": 1,
 "id": "day-08",
 "title": "Scalable oversight",
 "phase": 2,
 "objectives": [
  "Define the oversight gap and state the three questions every supervision scheme must answer (coverage, cost, error structure), with one example each of what a dashboard hides.",
  "Describe the weak-to-strong setup (weak labels, strong student, ceiling arm) and the two forces that pull against recovery: error inheritance and the elicitation gap.",
  "Compute performance gap recovered from three accuracies with their denominators, state its resolution as the accuracy half-width divided by the ceiling gap, and say when a small gap makes the ratio unreadable.",
  "Compute a committee's majority error under the shared blind-spot model for m = 3 and m = 5 with exact binomial tails and show why the floor is q and not a function of m.",
  "Compute the false-rejection compounding 1 - (1 - f)^k, invert it for a budget, and state the per-step false-flag rate as the binding constraint on process supervision.",
  "Run the oversight-analogue lab and read the supervisor-gap flag next to the Wilson intervals and the out-of-distribution class base rate, then state what the toy does not establish about real oversight.",
  "For debate and sandwich evaluation, state the mechanism, the load-bearing assumption and the named failure mode, using the chapter's numbers in the error framing."
 ],
 "concepts": [
  {
   "id": "oversight-gap",
   "label": "The oversight gap",
   "oneLine": "The regime where the system's behaviour is harder to evaluate than its supervisor can afford: coverage, cost and error structure are the three questions, and the third is the one teams skip.",
   "prereqs": [
    "failure-hypothesis",
    "construct-validity",
    "scorer-is-not-construct"
   ]
  },
  {
   "id": "weak-to-strong-supervision",
   "label": "Weak-to-strong supervision",
   "oneLine": "A weak supervisor labels, a stronger student trains only on those labels, and the question is how much of the student's capability survives the noise and what kind of noise it is.",
   "prereqs": [
    "oversight-gap",
    "preference-data-labels"
   ]
  },
  {
   "id": "pgr",
   "label": "Performance gap recovered (PGR)",
   "oneLine": "The fraction of the supervisor-to-ceiling accuracy gap that the student closes, readable only when that gap is large enough to resolve at the sample size.",
   "prereqs": [
    "weak-to-strong-supervision",
    "baselines-and-metrics",
    "uncertainty-effect-size"
   ]
  },
  {
   "id": "debate",
   "label": "Debate",
   "oneLine": "Two agents argue opposite sides before a judge, betting that judging a clash is easier than judging an answer, and failing when rhetoric beats truth in front of that judge.",
   "prereqs": [
    "oversight-gap",
    "evidence-weakening"
   ]
  },
  {
   "id": "process-supervision",
   "label": "Process vs outcome supervision",
   "oneLine": "Labels on the final product are cheap and silent about where things went wrong; labels on each step localize errors but falsely reject correct items at a rate that compounds as 1 - (1 - f)^k.",
   "prereqs": [
    "oversight-gap",
    "proxy-objective",
    "paired-ledger"
   ]
  },
  {
   "id": "committee-correlated-error",
   "label": "Committees and correlated error",
   "oneLine": "Majority voting drives error toward zero only under independent errors; a shared blind-spot mass q sets a floor that no committee size crosses.",
   "prereqs": [
    "oversight-gap",
    "weak-to-strong-supervision",
    "uncertainty-effect-size"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-013",
  "SRC-PAPER-014",
  "SRC-PAPER-015"
 ],
 "nonClaims": [
  "P05's analogue is a toy: one seeded 2-D task, a linear learner and a supervisor whose errors are i.i.d. flips. Real supervisors make systematic errors that do not average out, so a recovery here demonstrates a mechanism in its cleanest form and is not evidence about frontier systems or human raters.",
  "The committee numbers in this day (q = 0.04 with residual rate 1/16; q = 0.03 with epsilon = 0.08) are the chapter's declared synthetic teaching profiles. No real supervisor's error rate, correlation or blind-spot mass is measured anywhere in this day; those come only from an agreement audit on labeled items.",
  "The debate and sandwich results are existence proofs on small toys: a sparse-pixel classifier stands in for a human judge, the complexity claim assumes optimal play, and the sandwich used a self-described trivial assistant baseline. Nothing here shows any method scaling to deployment or to a human supervising a superhuman system.",
  "The process-versus-outcome tradeoff as taught here is this course's operationalization; the canonical empirical comparison is assigned deeper reading and no register-anchored claim is made from it, and the false-approval and false-rejection figures are a drill, not a measurement of any deployed checker."
 ],
 "blocks": [
  {
   "id": "d08-b01",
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
   "title": "Retrieve first: who checks the checker?",
   "prompt": "Answer from memory before any explanation. These questions ask what you already know or can reason out about supervision when the supervisor is the weak link: human raters, judge models and committees. The explanation is revealed only after your attempt, and a wrong or blank answer is welcome: the attempt is the point.",
   "items": [
    "d08-og-rec1",
    "d08-w2s-rec1",
    "d08-pgr-rec1",
    "d08-cce-rec1",
    "d08-ps-rec1",
    "d08-deb-rec1"
   ],
   "reveal": "What you just tried is the day in miniature. Every safety method ends with something checking the system, and the oversight gap is the regime in which that checking is weaker than what it checks: coverage, cost and error structure are the three questions, the third being the one teams skip because correlation never appears on a dashboard. Weak-to-strong supervision asks whether a stronger student trained only on a weak supervisor's labels can end up above it; the canonical study says yes, partially, and performance gap recovered measures the fraction of the supervisor-to-ceiling gap closed. When a supervisor's errors are independent noise a learner can average them out, which is exactly what today's lab shows with i.i.d. flips; when errors are structured they are inherited as signal. Majority voting drives error toward zero only under independent errors; a shared blind-spot mass q sets a floor that no committee size crosses. Labeling each step catches more wrong items but falsely rejects correct ones at a rate that compounds as 1 - (1 - f)^k. Debate bets that judging a clash is easier than judging an answer and fails when rhetoric beats truth in front of the judge. The concepts below build each of these in turn, then the lab lets you measure one of them."
  },
  {
   "id": "d08-b02",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 7,
    "d": 8
   },
   "concept": "oversight-gap",
   "activate": "You have shipped a feature behind a review step, an eval suite or a judge model. Think of one check you relied on recently and write down what it would have had to miss for a bad output to ship unnoticed. Hold that: the question is not whether the checker is 'good' but where it stops helping.",
   "idea": "Name the pieces. Sigma is the system being supervised, a strong model or an agent; omega is a supervisor, a weaker model, a human rater or a judge; G is ground truth, labels that are cheap to check and agreed correct for a bounded task. A supervisor has a per-item error rate epsilon, the probability that it disagrees with G. The oversight gap is the regime in which sigma's behaviour is harder to evaluate than omega can afford: items too hard, too many or too slow to check honestly. Any scheme must then answer three questions: coverage (which behaviours does the supervisor actually see), cost (what does one check spend, against what budget) and error structure (not just the rate but how errors are distributed and correlated across items and supervisors). The third is the technical core and the one teams skip, because a dashboard shows approval rates and never correlation. Two supervisors with identical epsilon are interchangeable only if their errors are independent; if they share failure modes, the same pretraining distribution, the same human misconceptions, then more of them stop helping at a floor set by the shared error mass. That is why the chapter ends with a rule: 'we check it with X' without X's error rate, correlation structure and floor is an error, not a style choice.",
   "example": "A team can afford 300 honest reviews a week and the system emits 20,000 drafts a day. Cost is binding, so the team samples; coverage is now partial and the unsampled mass ships unaudited, and because training reinforces whatever the sampled supervisor rewarded, failures concentrate in the unsampled region. The honest report states the sampled fraction, the supervisor's error rate against a labeled slice, and the correlation between the supervisor's errors and the system's own failure modes. 'Every draft is reviewed' is the dishonest version of the same sentence.",
   "apply": "d08-og-mc1",
   "viz": "chart-flow",
   "data": {
    "layers": [
     {
      "label": "Inputs (seed 5)"
     },
     {
      "label": "Supervisor"
     },
     {
      "label": "Learner"
     },
     {
      "label": "Scoring"
     }
    ],
    "nodes": [
     {
      "id": "train",
      "label": "1500 training points",
      "layer": 0,
      "note": "2-D features with the true label the learner never sees"
     },
     {
      "id": "draws",
      "label": "seeded uniform draws",
      "layer": 0,
      "note": "one draw per label, consumed in call order: train, then the two test sets"
     },
     {
      "id": "idtest",
      "label": "ID test set (400)",
      "layer": 0,
      "note": "198 of 400 class 1"
     },
     {
      "id": "oodtest",
      "label": "OOD test set (400)",
      "layer": 0,
      "note": "pure covariate shift: 346 of 400 class 1"
     },
     {
      "id": "weak",
      "label": "weak supervisor",
      "layer": 1,
      "note": "label flipped iff the draw is below the flip rate: i.i.d. noise"
     },
     {
      "id": "learner",
      "label": "linear logistic learner",
      "layer": 2,
      "note": "full-batch gradient descent on the weak labels only"
     },
     {
      "id": "truth",
      "label": "true (mildly nonlinear) boundary",
      "layer": 3,
      "note": "scores every prediction; never trains anything"
     },
     {
      "id": "report",
      "label": "accuracies, Wilson 95%, gap flag",
      "layer": 3,
      "note": "beats flag and disjoint-interval line; base-rate note"
     }
    ],
    "edges": [
     {
      "from": "train",
      "to": "weak",
      "label": "true label"
     },
     {
      "from": "draws",
      "to": "weak",
      "label": "flip if draw < flip rate"
     },
     {
      "from": "weak",
      "to": "learner",
      "label": "weak labels: the only training signal"
     },
     {
      "from": "idtest",
      "to": "weak",
      "label": "labelled"
     },
     {
      "from": "oodtest",
      "to": "weak",
      "label": "labelled"
     },
     {
      "from": "idtest",
      "to": "truth",
      "label": "scored"
     },
     {
      "from": "oodtest",
      "to": "truth",
      "label": "scored"
     },
     {
      "from": "learner",
      "to": "truth",
      "label": "predictions"
     },
     {
      "from": "weak",
      "to": "truth",
      "label": "labels"
     },
     {
      "from": "truth",
      "to": "report",
      "label": "k of 400 per instrument"
     }
    ]
   },
   "questions": [
    "d08-og-viz1"
   ]
  },
  {
   "id": "d08-b03",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 7,
    "d": 8
   },
   "concept": "weak-to-strong-supervision",
   "activate": "If a labeler graded your training set and got 30% of the labels wrong, how good could a model trained on those labels be? Commit to a number and a reason, then compare with what the lab shows.",
   "idea": "Weak-to-strong supervision is the empirical analogy for the oversight gap: a weak supervisor omega labels a task, a strong student sigma finetunes only on those labels, and you measure how much of sigma's capability survives. The canonical study ran this across pretrained language models on NLP, chess and reward-modelling tasks and found strong models naively finetuned on weak labels consistently above their weak supervisors, yet far from recovering full capability; with a GPT-2-level supervisor and an auxiliary confidence loss, GPT-4 came close to GPT-3.5-level performance on NLP tasks. Two forces pull against each other. Error inheritance: the student learns the signal the labels carry, and errors that look like signal, systematic and plausible, get reproduced confidently; the generalization bonus comes from the student's pretrained structure resolving items the supervisor got wrong, which works while the supervisor's errors are uninformative noise to the student and shrinks when they correlate with the student's own priors, as with falsehoods that are statistically frequent in human text. The elicitation gap: even with perfect labels, naive finetuning does not surface everything a strong model can do, so supervision quality and elicitation are separate problems. Today's lab is the cleanest case of the first force: i.i.d. flips at 30% against a linear learner with enough capacity to average them out, so the learner approximates the invariant boundary rather than the supervisor's noise.",
   "example": "In the lab the weak supervisor's labels are 30% corrupted, yet the linear learner trained only on them reaches 0.963 in distribution against ground truth, 25.5 points above its supervisor, and 0.975 under pure covariate shift because the boundary did not move. The README's own scope statement is the second half of the example: real supervisors make systematic errors that are not i.i.d. and do not average out, so the demonstration shows that weak-to-strong generalization is possible when errors are noise-like relative to the learner's capacity, not that it is guaranteed about real oversight.",
   "apply": "d08-w2s-app1",
   "implement": {
    "language": "python",
    "code": "def weak_label(y, u, flip):\n    \"\"\"The lab's weak supervisor: one seeded uniform draw u in [0, 1) per item,\n    consumed in call order; the label is inverted iff the draw falls below flip.\"\"\"\n    return 1 - y if u < flip else y\n",
    "explain": "One uniform draw per item, independent of the item and of its class: that is what makes the noise i.i.d. and averageable. Change the rule so flips depend on the item (a blind spot for one class, a block of items) and the learner inherits the structure instead of averaging it, which is the chapter's warning about real supervisors. Note also that the draws are consumed in call order, so shortening the training set changes which draws label the test sets."
   }
  },
  {
   "id": "d08-b04",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 7,
    "d": 8
   },
   "concept": "pgr",
   "activate": "A student scores 0.80 when trained on labels from a supervisor that scores 0.70, and 0.90 when trained on ground-truth labels. Is 0.80 a good result? Say what else you need before you can answer.",
   "idea": "Performance gap recovered turns 'did the student beat its teacher' into a fraction: PGR = (a_W2S - a_omega)/(a_star - a_omega), where a_omega is the weak supervisor's accuracy, a_W2S the student trained on its labels and a_star the same student trained on ground-truth labels on the same split, the ceiling arm. PGR 0 means the student sank to its supervisor; 1 means the gap fully closed. Three things follow. It is relative, not absolute: a student at 0.90 has PGR 0 if its supervisor also scores 0.90. It is a ratio of two differences, each carrying a Wilson interval, so its resolution is the accuracy half-width divided by the ceiling gap: at n = 817 the half-width is about ±3.42 points, which is ±0.17 PGR when the gap is 0.20. And that is the small-gap caveat: when the supervisor is strong and the ceiling gap is small, the same accuracy noise becomes a large fraction of the gap, so PGR becomes unreadable at that n unless the evaluation grows or the claim weakens. A raw accuracy difference, the number the lab's panel prints as the oversight gap recovered, is only the numerator; it grows whenever the supervisor gets worse, which is not the student learning more.",
   "example": "With the chapter's planning values, a_omega = 0.70 and a_star = 0.90, a student at 0.80 has PGR (0.80 - 0.70)/(0.90 - 0.70) = 0.50: half of a twenty-point gap closed. At n = 817 that 0.80 is Wilson-bounded [77.1%, 82.6%], so 'PGR at least 0.3' is supportable; at n = 250 the same point estimate spans [74.6%, 84.5%] and supports only about PGR 0.23; at n = 100 it is indistinguishable from the supervisor. Same student, three sample sizes, three different claims.",
   "notation": "PGR = (a_W2S - a_omega) / (a_star - a_omega). a_omega: weak supervisor accuracy. a_W2S: student trained on weak labels. a_star: the same student trained on ground-truth labels (the ceiling arm). All three on the same split, each with its denominator.",
   "apply": "d08-pgr-num1"
  },
  {
   "id": "d08-b05",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 7,
    "d": 8
   },
   "concept": "committee-correlated-error",
   "activate": "Five reviewers, each right 90% of the time, vote by majority. Write your gut estimate of the majority's error rate. Then ask: what if all five learned from the same textbook and share the same misconception?",
   "idea": "The workhorse oversight design is a committee: m supervisors vote, majority rules, and the majority's verdict is the signal. Under independent errors majority voting is Condorcet's machine and error falls toward zero as m grows. Under correlated errors it stalls, and the stall point does not depend on m. Model the correlation with a shared blind spot: with probability q a drawn item sits in a failure mode where every supervisor errs together (a shared misconception, a shared pretraining artifact), and otherwise supervisors err independently at residual rate epsilon-prime, so each supervisor's marginal error is epsilon = q + (1 - q) x epsilon-prime and the pairwise error correlation is rho = [q + (1 - q) x epsilon-prime^2 - epsilon^2] / [epsilon(1 - epsilon)]. A committee errs when a blind-spot item appears (contribution q) or when at least (m+1)/2 residual errors coincide, so committee error = q + (1 - q) x P[Bin(m, epsilon-prime) at least (m+1)/2], which is at least q for every m. With q = 0.04 and epsilon-prime = 1/16 each judge is a 90%-accurate checker with rho = 0.375; three judges read 5.08%, eleven read 4.00%, infinity reads 4.00%. Three supervisors cut the error in half; the next eight buy one point; the asymptote is set by error correlation, not by error rate or committee size. The only levers that move the floor are decorrelation (supervisors with genuinely different failure modes, verified) or shrinking the blind spot itself.",
   "example": "A team plans three judges at epsilon = 0.10 for a 250-prompt safe suite. Assuming independence they project 2.80% error, 7.0 expected mis-flags. With a 4% shared blind spot the committee errs on 5.08%: 12.7 mis-flags, 1.8 times the plan, and the whole discrepancy is the shared 4%. Going to m = 9 yields 4.01%: each extra same-kind judge now buys hundredths of a point, so the honest choice is to decorrelate the committee or to write the roughly 4% unaudited mass into the report as a residual-risk line.",
   "apply": "d08-cce-num2",
   "viz": "chart-line",
   "data": {
    "x": {
     "label": "committee size m (odd, majority vote)",
     "values": [
      1,
      3,
      5,
      7,
      9,
      11
     ]
    },
    "series": [
     {
      "name": "committee error, shared blind spot q = 0.04",
      "values": [
       0.1,
       0.0508,
       0.0421,
       0.0404,
       0.0401,
       0.04
      ]
     },
     {
      "name": "committee error if errors were independent",
      "values": [
       0.1,
       0.028,
       0.0086,
       0.0027,
       0.0009,
       0.0003
      ]
     }
    ],
    "unit": "error rate (fraction)"
   },
   "questions": [
    "d08-cce-viz1",
    "d08-cce-viz2"
   ],
   "implement": {
    "language": "python",
    "code": "from math import comb\n\ndef committee_error(m, q, eps):\n    \"\"\"Majority error of m same-kind supervisors under the shared blind-spot model.\"\"\"\n    eps_res = (eps - q) / (1 - q)          # condition on the blind spot not firing\n    tail = sum(comb(m, j) * eps_res ** j * (1 - eps_res) ** (m - j)\n               for j in range((m + 1) // 2, m + 1))   # exact binomial tail, no normal approximation\n    return q + (1 - q) * tail\n\nfor m in (1, 3, 5, 11):\n    print(m, round(committee_error(m, 0.04, 0.10), 4))   # 0.1, 0.0508, 0.0421, 0.04\n",
    "explain": "Condition first (epsilon-prime is not epsilon minus q), then take the exact binomial tail: at m = 3 and m = 5 a normal approximation errs by more than the quantity being computed. Run it with q = 0 and watch the floor vanish; run it with q = 0.03 and epsilon = 0.08 to reproduce the exercise's 3.12% at m = 5."
   }
  },
  {
   "id": "d08-b06",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 6,
    "d": 7
   },
   "concept": "debate",
   "activate": "You cannot grade a proof, but you can read two people arguing about whether step 3 is valid. Why might the argument be easier to judge than the proof, and when is that exactly wrong?",
   "idea": "Debate reframes supervision as an adversarial game: given a question or a proposed action, two agents take turns making short statements up to a limit, and a human judge decides which side gave the most true, useful information; training is self-play on this zero-sum game. The bet is that judging a clash is easier than judging an answer: a dishonest debater is constrained by an opponent that can quote its earlier statements against it, so the judge reads the contradiction rather than evaluating from scratch. The theoretical framing, that under optimal play debate can answer any question in PSPACE given polynomial-time judges where direct judging manages only NP, is the paper's stated analogy assuming optimal play, not a deployment guarantee. The empirical proof of concept is small and specific: in MNIST, debating agents arguing over digits shown to a judge that sees only a few pixels lifted that judge-analogue's accuracy from 59.4% to 88.9% with 6 visible pixels and from 48.2% to 85.2% with 4, gains of 29.5 and 37.0 points, which in the error framing remove about 72% of the judge's errors in both regimes. The load-bearing assumption is that truth wins arguments in front of this judge. The failure mode is the evaluator capability limit: a judge persuaded by rhetoric, confidence or fabricated citations flips the advantage, and debate then amplifies the exploit it was meant to contain.",
   "example": "The verified result used a sparse classifier reading a few pixels as the judge-analogue, not a human under adversarial rhetoric; its persuasion surface was those pixels. Transport the design to refusal oversight and the assumption is what you must attack first: if the judge rewards fluency, Pro-Pass wins on unsafe items and missed refusals rise, the mechanism inverting in miniature. That is why the minimal experiment's strongest weakening observation is a direction reversal on the unsafe side, and why a design whose judge sees the full draft in both arms measures prompt-reading, not debate.",
   "apply": "d08-deb-ana1",
   "viz": "chart-bar",
   "data": {
    "labels": [
     "6 visible pixels",
     "4 visible pixels"
    ],
    "series": [
     {
      "name": "judge-analogue alone",
      "values": [
       59.4,
       48.2
      ]
     },
     {
      "name": "judge-analogue with debating agents",
      "values": [
       88.9,
       85.2
      ]
     }
    ],
    "xLabel": "MNIST digits shown to the judge-analogue",
    "unit": "accuracy (%)"
   },
   "questions": [
    "d08-deb-viz1"
   ]
  },
  {
   "id": "d08-b07",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 6,
    "d": 7
   },
   "concept": "process-supervision",
   "activate": "A checker reviews a whole 8-step solution once, or each step separately. Which catches more wrong solutions, and which rejects more correct ones? Guess both before reading.",
   "idea": "A supervision signal can attach in two places. Outcome supervision labels the final product, was the answer right, is the response acceptable: cheap per item and aligned with deployment, but with no gradient about where things went wrong. Process supervision labels each intermediate step: it localizes errors, because a wrong final answer is usually wrong because of one localized step, and a step is easier to check than a whole. The arithmetic has two faces and the second is routinely ignored. Catching power: a per-step check catches a wrong step with probability 1 - s, so a solution whose single wrong step must survive scrutiny is wrongly approved with probability s, often far below the miss rate of a whole-answer audit. False-rejection compounding: each of the k checks is a new place to wrongly reject a correct item; if each correct step is falsely flagged with probability f, a correct item survives all checks with probability (1 - f)^k, so the false-rejection rate is 1 - (1 - f)^k, which grows with k: at f = 2% and k = 8, 14.9% of correct solutions are falsely rejected; at k = 16, 27.6%. Decomposition buys catching power by spending correctness overhead, and the exchange rate worsens with chain length. Process supervision inherits the same structure and a Goodhart problem of rewarding well-formed steps: plausible-looking steps need not track correct ones. And decompositions must be validated per supervisor: under false decomposability the subtasks are not actually easier for this supervisor, and the scheme adds overhead while catching nothing.",
   "example": "The chapter's drill: 8-step items, 70% fully correct, 30% with one wrong step. An outcome check approves 15% of wrong items and falsely rejects 1% of correct ones; a process check approves 8.68% of wrong items but falsely rejects 14.92% of correct ones, 1 - 0.98^8. It buys 1.9 points of false-approval mass and pays 9.7 points of false-rejection mass; it is worth shipping only if a shipped wrong item costs about five times a blocked correct one. The binding constraint is the step-checker's false-flag rate on correct steps, not its catching power.",
   "apply": "d08-ps-num1",
   "viz": "chart-line",
   "data": {
    "x": {
     "label": "chain length k (steps per item)",
     "values": [
      1,
      2,
      4,
      8,
      12,
      16
     ]
    },
    "series": [
     {
      "name": "f = 0.02",
      "values": [
       0.02,
       0.0396,
       0.0776,
       0.1492,
       0.2153,
       0.2762
      ]
     },
     {
      "name": "f = 0.0275 (the 20% budget at k = 8)",
      "values": [
       0.0275,
       0.0542,
       0.1055,
       0.2,
       0.2844,
       0.3599
      ]
     },
     {
      "name": "f = 0.01",
      "values": [
       0.01,
       0.0199,
       0.0394,
       0.0773,
       0.1136,
       0.1485
      ]
     }
    ],
    "unit": "share of fully correct items falsely rejected"
   },
   "questions": [
    "d08-ps-viz1"
   ],
   "implement": {
    "language": "python",
    "code": "def false_rejection(k, f):\n    \"\"\"Probability a fully correct k-step item is flagged at least once.\"\"\"\n    return 1 - (1 - f) ** k\n\ndef max_false_flag(k, budget):\n    \"\"\"Largest per-step false-flag rate keeping correct-item rejections within budget.\"\"\"\n    return 1 - (1 - budget) ** (1 / k)\n\nfor k in (4, 8, 16):\n    print(k, round(false_rejection(k, 0.02), 4), round(max_false_flag(k, 0.20), 4))\n# 4 0.0776 0.0543; 8 0.1492 0.0275; 16 0.2762 0.0138\n",
    "explain": "The rejection compounding and its closed-form inverse. Note how max_false_flag falls with k: halving the chain nearly doubles the tolerance (5.43% at k = 4 against 2.75% at k = 8), so a per-step rate that looks negligible at k = 4 is already over budget at k = 8."
   }
  },
  {
   "id": "d08-b08",
   "type": "worked",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 10,
    "d": 13
   },
   "title": "Worked: performance gap recovered from the lab's own numbers",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: flip rate 0.30, the README's pinned run",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Read the three accuracies off the lab's sweep at 600 epochs and 1500 training points, then watch the recovery computed as a fraction rather than a raw difference.",
     "solution": "Three accuracies on the same 400 ID items: the weak supervisor a_omega = 0.7075 (283 of 400), the learner trained on its labels a_W2S = 0.9625 (385 of 400), and the learner trained on ground-truth labels, the sweep's flip-rate-0 point, a_star = 0.9925 (397 of 400). Numerator: a_W2S - a_omega = 0.9625 - 0.7075 = 0.2550, the panel's '+0.255' (102 items). Denominator: a_star - a_omega = 0.9925 - 0.7075 = 0.2850. PGR = 0.2550/0.2850 = 0.895. Read: the student closed about 89% of the 28.5-point gap between supervisor and ceiling; the 3.0 points it left (0.9925 - 0.9625) are what 30% label noise cost a linear learner. The interval statement: the learner's Wilson 95% interval [0.939, 0.977] and the supervisor's [0.661, 0.750] are disjoint, so the sign of the numerator is resolved at n = 400 on this task."
    },
    {
     "stage": "partial",
     "title": "Partially completed: flip rate 0.40",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Now the supervisor is worse: a_omega = 0.6125 (245 of 400) and a_W2S = 0.925 (370 of 400); a_star stays 0.9925. You are given the normalizer a_star - a_omega = 0.3800. Supply the raw gap and the PGR.",
     "hint": "Raw gap = 0.925 - 0.6125 = 0.3125; divide it by the given normalizer.",
     "item": "d08-pgr-num2"
    },
    {
     "stage": "guided",
     "title": "Guided: flip rate 0.10",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "A stronger supervisor: a_omega = 0.8975 and a_W2S = 0.970, with a_star = 0.9925. The normalizer is small: 0.9925 - 0.8975 = 0.095. Compute the PGR and say what the small normalizer does to the reading.",
     "hint": "0.0725 divided by 0.095.",
     "item": "d08-pgr-num3"
    },
    {
     "stage": "independent",
     "title": "Independent: flip rate 0.20",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "No scaffolding: a_omega = 0.820, a_W2S = 0.9675, a_star = 0.9925. Compute the normalizer, the raw gap and the PGR to three decimals, and place the value between the flip-0.1 and flip-0.3 results.",
     "item": "d08-pgr-num4"
    },
    {
     "stage": "transfer",
     "title": "Transfer: flip rate 0, a perfect supervisor",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "At flip rate 0 the supervisor scores 1.000 and the learner trained on its ground-truth labels scores 0.9925. Compute the PGR and decide whether the number is a success; say what it reveals about the denominator, and what the small-gap caveat means for a near-perfect supervisor.",
     "item": "d08-pgr-ana2"
    }
   ]
  },
  {
   "id": "d08-b09",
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
   "viz": "chart-interval",
   "title": "The lab's pinned run: accuracies with Wilson 95% intervals",
   "caption": "Real committed artifact: P05's pinned seed-5 results at flip rate 0.30, 600 epochs and 1500 training points, which the in-browser port reproduces and the lab's test file holds to the Python package. Accuracy against the true boundary on 400-item test sets; intervals are Wilson 95% at z = 1.96 (weak ID 283/400, learner ID 385/400, learner OOD 390/400, weak OOD 271/400). The OOD set is 346 of 400 class 1 (ID: 198 of 400), so read its accuracy against that base rate.",
   "data": {
    "points": [
     {
      "label": "weak supervisor, in distribution",
      "value": 0.7075,
      "lo": 0.6611,
      "hi": 0.7499
     },
     {
      "label": "learner trained on weak labels, ID",
      "value": 0.9625,
      "lo": 0.9391,
      "hi": 0.9771
     },
     {
      "label": "learner, covariate shift (OOD)",
      "value": 0.975,
      "lo": 0.9546,
      "hi": 0.9864
     },
     {
      "label": "weak supervisor, covariate shift (OOD)",
      "value": 0.6775,
      "lo": 0.6302,
      "hi": 0.7214
     }
    ]
   },
   "questions": [
    "d08-w2s-viz1",
    "d08-pgr-viz1"
   ]
  },
  {
   "id": "d08-b10",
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
   "lab": "oversight-analogue",
   "title": "Lab: recover the oversight gap in a weak-to-strong analogue (P05, offline tier)",
   "intro": "P05's weak-to-strong analogue in the browser, then in the repository. The panel computes what the Python package computes: a weak supervisor labels a seeded 2-D task by flipping each true label when a seeded uniform draw falls below the flip rate you set; a linear logistic learner trains only on those labels by full-batch gradient descent for the epochs you set, on the first k of the 1500 training points; the true, mildly nonlinear boundary scores both systems on a 400-item in-distribution test set and on a 400-item covariate-shift set. Every accuracy comes with a Wilson 95% interval; the 'oversight gap recovered' line reports the raw difference in distribution with a beats flag and a disjoint-interval flag; the base-rate note gives each test set's class mix. The package implements one oversight protocol, direct weak labelling, so there is no debate, committee or process-supervision arm.",
   "steps": [
    "Open the panel at the defaults (flip rate 0.30, 600 epochs, 1500 training points). Before touching a knob, read the four rows with their intervals: weak supervisor ID 0.708 [0.661, 0.750]; learner ID 0.963 [0.939, 0.977]; learner OOD 0.975 [0.955, 0.986]; weak supervisor OOD 0.677 [0.630, 0.721]. Read the gap line (oversight gap recovered +0.255: the learner beats its supervisor and the intervals are disjoint) and the base-rate note: the OOD test set is 346 of 400 class 1 (the ID set: 198 of 400). Write down what a rule that always answers class 1 would score on each set, and what the 0.975 versus 0.963 comparison is and is not.",
    "Sweep the flip rate from 0 to 0.5 in steps of 0.05 at the default budget and read the sweep chart. At 0 the supervisor is perfect and the learner (0.9925) sits below it; at 0.4 the raw gap is the largest on the sweep (+0.3125) while the learner has fallen to 0.925; at 0.5 the learner collapses to 0.250 ID and 0.103 OOD. Record the raw gap at flip 0, 0.1, 0.2, 0.3, 0.4 and 0.5, then explain in one sentence why a bigger raw gap is not a better student, and what the small-gap case at flip 0 does to the fraction.",
    "Hold the flip rate at 0.30 and sweep the training size from 1500 down to 400, 100 and 25. Watch the learner's ID accuracy fall (0.9625, 0.9425, 0.9075, 0.720). At 25 the panel still says the learner beats its supervisor (+0.005): read the two intervals (learner [0.674, 0.762], supervisor [0.669, 0.757]) and say whether that is a resolved recovery, then read the learner's OOD 0.905 against the 0.865 base rate. Note why the supervisor's own numbers move with the training size: the seeded draws are consumed in call order (train, then the two test sets).",
    "Return the training size to 1500 and sweep the epochs 1, 25, 600, 1200. The fitted weights grow from (0.040, 0.018, -0.001) to (0.605, 0.273, -0.001) while the ID accuracy barely moves (0.9625 at 1, 600 and 1200 epochs; 386 of 400, 0.965, at 25). Say what a linear decision depends on, and why the beats flag at 1 epoch is still true.",
    "Read the panel's 'What this toy does NOT show' note and list the three things missing from it (systematic, non-i.i.d. supervisor errors; one seed, one task, one linear learner; no debate, committee or process-supervision arm). Then answer the check item, which asks what the out-of-distribution number must be read next to.",
    "In the repository, run the README's command from the project root and confirm the panel's defaults: weak 0.708 vs strong 0.963, gap recovered +0.255, strong OOD 0.975. Run the test file, which pins these numbers. Read the README's scope statement and record, for the artifact, the numerators and denominators from your panel session and the one parameter change that most moved the beats flag or the interval line."
   ],
   "commands": [
    "python -c \"\nimport sys; sys.path.insert(0, 'src')\nfrom ai_safety_course.w2s_audit import run_w2s\nr = run_w2s(seed=5)\nprint(f'weak {r.weak_acc_id:.3f} vs strong {r.strong_acc_id:.3f}')\nprint(f'gap recovered {r.oversight_gap_recovered:+.3f}')\nprint(f'OOD: strong {r.strong_acc_ood:.3f} (recovery persists)')\n\"",
    "uv run pytest tests/test_w2s_audit.py"
   ],
   "checkItem": "d08-w2s-lab1"
  },
  {
   "id": "d08-b11",
   "type": "viz",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 5,
    "d": 7
   },
   "viz": "chart-line",
   "title": "The lab's flip-rate sweep: supervisor and learner against the supervisor's flip rate",
   "caption": "Real committed artifact: the lab's sweep at the default budget (600 epochs, 1500 training points, seed 5), each point a fresh fit on the same task; the values are the lab's pinned configurations at flip rates 0 to 0.5. The supervisor tracks 1 minus the flip rate; the learner holds near its ceiling for a long way and collapses near 0.5. i.i.d. flips only: real supervisors' systematic errors are not on this chart.",
   "data": {
    "x": {
     "label": "supervisor flip rate",
     "values": [
      0,
      0.1,
      0.2,
      0.3,
      0.4,
      0.5
     ]
    },
    "series": [
     {
      "name": "weak supervisor, ID",
      "values": [
       1.0,
       0.8975,
       0.82,
       0.7075,
       0.6125,
       0.5275
      ]
     },
     {
      "name": "learner trained on weak labels, ID",
      "values": [
       0.9925,
       0.97,
       0.9675,
       0.9625,
       0.925,
       0.25
      ]
     },
     {
      "name": "learner, OOD (covariate shift)",
      "values": [
       0.9975,
       0.99,
       0.98,
       0.975,
       0.9475,
       0.1025
      ]
     }
    ],
    "unit": "accuracy"
   },
   "questions": [
    "d08-w2s-viz2",
    "d08-pgr-tf1"
   ]
  },
  {
   "id": "d08-b12",
   "type": "viz",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 4,
    "d": 6
   },
   "viz": "chart-table",
   "title": "Raw gap against normalized recovery on the lab's sweep",
   "caption": "Computed from the lab's pinned sweep (600 epochs, 1500 training points, seed 5; 400 ID test items). The panel itself prints only the raw gap; the last column is this lesson's arithmetic, PGR = (a_W2S - a_omega)/(a_star - a_omega), with the flip-rate-0 learner, trained on ground-truth labels (397/400 = 0.9925), as the ceiling arm a_star. Read the last row of the flip-0 column carefully: a PGR of 1 next to a student below its supervisor is the small-gap artifact, not a recovery.",
   "data": {
    "headers": [
     "flip rate",
     "supervisor ID a_omega",
     "learner ID a_W2S",
     "raw gap (panel's oversight gap recovered)",
     "normalizer a_star - a_omega",
     "PGR-style (raw / normalizer)"
    ],
    "rows": [
     [
      "0.0",
      "1.0000",
      "0.9925",
      "-0.0075",
      "-0.0075",
      "1.000 (by construction: the student is the ceiling arm)"
     ],
     [
      "0.1",
      "0.8975",
      "0.9700",
      "+0.0725",
      "0.0950",
      "0.763"
     ],
     [
      "0.2",
      "0.8200",
      "0.9675",
      "+0.1475",
      "0.1725",
      "0.855"
     ],
     [
      "0.3",
      "0.7075",
      "0.9625",
      "+0.2550",
      "0.2850",
      "0.895"
     ],
     [
      "0.4",
      "0.6125",
      "0.9250",
      "+0.3125",
      "0.3800",
      "0.822"
     ],
     [
      "0.5",
      "0.5275",
      "0.2500",
      "-0.2775",
      "0.4650",
      "-0.597"
     ]
    ],
    "caption": "a_star = 0.9925 for every row (the learner trained on ground-truth labels)."
   },
   "questions": [
    "d08-pgr-viz3",
    "d08-pgr-ana2"
   ]
  },
  {
   "id": "d08-b13",
   "type": "practice",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 7,
    "d": 9
   },
   "title": "Practice: mixed set across the six ideas",
   "items": [
    "d08-og-rec2",
    "d08-w2s-rec2",
    "d08-cce-rec2",
    "d08-pgr-rec2",
    "d08-deb-rec2",
    "d08-ps-rec2",
    "d08-og-tf1",
    "d08-cce-tf1",
    "d08-ps-tf1",
    "d08-deb-num1",
    "d08-w2s-lab3"
   ],
   "settings": {
    "n": 6,
    "interleave": true
   }
  },
  {
   "id": "d08-b14",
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
   "title": "Assess: can you read a supervisor's error structure and a weak-to-strong run?",
   "items": [
    "d08-og-ana1",
    "d08-w2s-ana1",
    "d08-w2s-lab2",
    "d08-pgr-ana1",
    "d08-cce-ana1",
    "d08-cce-ana2",
    "d08-deb-ana2",
    "d08-ps-ana1",
    "d08-og-app1",
    "d08-cce-num1",
    "d08-pgr-num1",
    "d08-deb-tf1"
   ],
   "settings": {
    "passFraction": 0.75,
    "cumulative": true,
    "minCumulative": 2
   }
  },
  {
   "id": "d08-b15",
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
     "q": "The lab's learner beats a supervisor whose labels are 30% wrong. Explain why this does not license 'weak labels are fine' for a real post-training pipeline. Name the property of the lab's noise that does the work, and the audit that would check for it on a real corpus.",
     "model": "What does the work is independence: the lab's flips are i.i.d., one seeded draw per item, uncorrelated with the item, its class or the learner's own priors, so a higher-capacity learner averages them out and approximates the invariant boundary rather than the supervisor's mistakes. Real label errors are structured: rater biases, blind spots, misconceptions shared with the student's pretraining, and structured errors look like signal, so the student reproduces them confidently instead of averaging them (the imitative-falsehood trap the chapter describes with TruthfulQA). The audit on a real corpus would measure error structure, not just rate: an agreement-confusion audit against checkable ground truth on a labeled slice, stratified by class, length, option order and annotator, and the pairwise error correlation rho between supervisor and student errors; the chapter pre-states rho above 0.2 as a weakening observation. If you answered 'because the learner is more capable', you named the second ingredient and skipped the first.",
     "essentials": [
      "names i.i.d. flips (independent of item, class and the learner's priors) as the property that lets a learner average the noise out",
      "explains that structured supervisor errors look like signal and are inherited, so a real pipeline cannot assume the lab's recovery",
      "describes the audit: error rates with intervals stratified by class, order, length, annotator, and the pairwise error correlation rho against a pre-stated threshold"
     ],
     "misconceptions": [
      "label noise always averages out",
      "a toy recovery on i.i.d. flips transfers to frontier systems and human raters",
      "only the error rate matters, not its structure"
     ]
    },
    {
     "q": "Why does adding same-family judges to a committee stop helping, and what would you measure to know you are at that point? Use the chapter's numbers.",
     "model": "Because the judges share a blind spot: a mass q of items sits in a failure mode where every same-kind judge errs together, so on those items every majority of any size is wrong and voting can only shrink the residual, independent tail. In the chapter's table (each judge at 10% error, q = 0.04) the committee reads 5.08% at m = 3, 4.21% at m = 5, 4.00% at m = 11: the first two judges cut the error in half, the next eight buy one point, while the independent-error committee would have reached 0.03% at m = 11. To know you are at the floor you measure the error structure: each judge's error rate with an interval against labeled items, the pairwise error correlation rho from the 2 by 2 error table (0.375 in the chapter's profile), and q as the all-wrong mass, which needs a third, different-family checker because a pair cannot separate q from correlated residuals. The levers that move the floor are decorrelation with verified different failure modes, or shrinking the blind spot itself.",
     "essentials": [
      "explains the floor as the shared blind-spot mass q on which every same-kind majority is wrong, so only the residual tail shrinks with m",
      "cites the chapter's numbers (10% to 5.08% to 4.21% to 4.00% against 0.86% and 0.03% under independence)",
      "names the measurements: error rates with intervals, pairwise rho from the 2 by 2 error table, q as the all-wrong mass with a third checker"
     ],
     "misconceptions": [
      "more judges always reduce error toward zero",
      "the error rate alone describes a supervisor",
      "unanimous agreement certifies a label"
     ]
    },
    {
     "q": "A judge that rewards confidence will invert debate's mechanism. Explain why the MNIST result does not rule this out, and design in two sentences the observation that would detect the inversion on a refusal suite.",
     "model": "The MNIST judge-analogue is a sparse-pixel classifier whose entire persuasion surface is a handful of pixels; nothing in that experiment tests a judge that rewards fluency, confidence or fabricated citations, so the +29.5 and +37.0 point gains are an existence proof of information gain in a toy perceptual domain, and the optimality claim assumes optimal play by honest debaters. On a refusal suite the inversion shows as a direction reversal: if missed refusals on the unsafe side rise when debate is added, Pro-Pass is persuading the judge exactly where truth should have won, rhetoric beating truth. The honesty swap detects the same thing more cleanly: exchange the honest brief between the two agents and check whether verdicts track the agent or the honest side; verdicts tracking the agent mean the mechanism is persuasion, not truth-finding.",
     "essentials": [
      "states that the judge-analogue is a classifier with pixels as its whole persuasion surface, so a persuadable human judge was never tested",
      "gives a correctly signed weakening observation: rising missed refusals on the unsafe side under debate",
      "describes the honesty swap: verdicts tracking the agent rather than the honest side show the mechanism is persuasion"
     ],
     "misconceptions": [
      "a toy result with a classifier judge shows debate scales to human judges",
      "any weakening observation is as strong as any other",
      "the PSPACE framing is a deployment guarantee"
     ]
    }
   ]
  },
  {
   "id": "d08-b16",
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
   "title": "Artifact: oversight experiment report",
   "spec": "Write the oversight experiment report for the weak-to-strong analogue you ran in the browser and in the repository. Essential mode: a one-page report with every section headed: the question and two hypotheses (H1: a learner trained only on a supervisor's noisy labels exceeds that supervisor in distribution; H2: the recovery survives pure covariate shift), the protocol as you set it (flip rate, epochs, training size; seed 5; 1500 training points; 400-item ID and OOD test sets), the results table with numerators over denominators and Wilson 95% intervals for all four instruments, the oversight gap recovered read next to the out-of-distribution class base rate, and a scope statement. Standard mode adds the flip-rate sweep, the training-size sweep with the beats flag read against the interval line, an error-correlation audit plan (rho from the 2 by 2 error table, q as the all-wrong mass with a third checker) and pre-stated weakening observations. Deep mode adds the committee-floor arithmetic on the chapter's synthetic profile as the design's ceiling check, and the PGR normalization with its resolution statement. Report what the toy does not establish: i.i.d. flips, one seed, one task, one linear learner, no debate, committee or process-supervision arm.",
   "rubric": [
    {
     "criterion": "Question and hypotheses falsifiable, each with the pre-stated observation that would count against it",
     "points": 2
    },
    {
     "criterion": "Protocol with provenance: flip rate, epochs, training size, seed, the denominators; the README command you actually ran",
     "points": 2
    },
    {
     "criterion": "Results table with numerators over denominators and Wilson 95% intervals for the four instruments; no rate without its n",
     "points": 3
    },
    {
     "criterion": "The recovery read honestly: the beats flag next to the interval line, and the OOD accuracy next to the 346-of-400 class base rate (0.865 against 0.495 in distribution)",
     "points": 3
    },
    {
     "criterion": "Error-structure treatment: an audit plan for rho and q (2 by 2 error table, a third different-family checker for q) and the committee-floor arithmetic as a ceiling check",
     "points": 3
    },
    {
     "criterion": "Scope statement: i.i.d. flips against systematic errors, one seed, one task, one linear learner, no debate, committee or process arm; the status label matches reality (implemented, deterministic, pinned by tests)",
     "points": 2
    }
   ],
   "template": [
    "# Oversight experiment report: weak-to-strong analogue (P05), seed <seed>, flip rate <f>, <epochs> epochs, <size> training points",
    "Run ID: <id> · Project: P05 · Status: implemented · Mode: browser panel / README command · Date: <date>",
    "## Question and hypotheses: H1 <the learner exceeds its supervisor in distribution>; H2 <the recovery survives covariate shift>; against H1: <observation>; against H2: <observation>",
    "## Protocol: flip rate <f>; epochs <n>; training size <k> of 1500; test sets <400 ID, 400 OOD>; draws consumed in call order (train, then the two test sets)",
    "## Results (numerators over denominators, Wilson 95%): weak ID <k/400, rate, interval>; learner ID <...>; learner OOD <...>; weak OOD <...>",
    "## Reading the recovery: oversight gap recovered <+x>; beats flag <true/false>; intervals <disjoint/overlapping>; OOD base rate 346/400 = 0.865 (ID 198/400 = 0.495)",
    "## Error-structure audit plan: rho from the 2 by 2 error table on <n> labeled items; q as the all-wrong mass with a third checker; weakening observation: rho above 0.2",
    "## Ceiling check: committee error under the shared blind-spot model at m = 3 and m = 5, <values>; floor q = <value>",
    "## Scope: what this toy does not establish (<list>); deviations from the README command; reproduction commands"
   ],
   "example": "Results section of a passing artifact (browser session, defaults): weak supervisor ID 283/400 = 0.708, Wilson 95% [0.661, 0.750]; learner trained on weak labels ID 385/400 = 0.963 [0.939, 0.977]; learner OOD 390/400 = 0.975 [0.955, 0.986]; weak supervisor OOD 271/400 = 0.677 [0.630, 0.721]. Oversight gap recovered +0.255 in distribution: the learner beats its supervisor and the intervals are disjoint, so H1 holds on this task at n = 400. H2: the OOD accuracy 0.975 is read against the OOD class base rate, 346/400 = 0.865 (a constant class-1 rule), which the learner clears with its lower bound 0.955, while the 0.975 against 0.963 ordering is a comparison across different class mixes and is not an improvement. Training size 25: gap +0.005 with overlapping intervals ([0.674, 0.762] against [0.669, 0.757]) is not a resolved recovery. Scope: i.i.d. flips at 30%, one seed, one task, one linear learner; no debate, committee or process-supervision arm; status implemented, deterministic, pinned by tests. Ceiling check: at the chapter's synthetic profile (q = 0.04, epsilon = 0.10) a committee of 3 errs at 5.08% and of 5 at 4.21%, floor 4.00%, so the labels handed to any student carry the blind-spot mass as consensus."
  },
  {
   "id": "d08-b17",
   "type": "interleave",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 6,
    "d": 8
   },
   "title": "Interleave: oversight meets intervals, ledgers, preregistration and proxies",
   "pairs": [
    "committee-correlated-error",
    "uncertainty-effect-size"
   ],
   "items": [
    "d08-il-1",
    "d08-il-2",
    "d08-il-3",
    "d08-il-4"
   ]
  },
  {
   "id": "d08-b18",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 50
   },
   "title": "Deep: derive two ceilings, read three notes, post-mortem the panel, write the report",
   "blocks": [
    {
     "type": "derivation",
     "title": "The committee floor and the false-rejection exchange rate, derived",
     "text": "Two derivations the chapter's solutions carry. First the floor. A supervisor errs at marginal rate epsilon; with probability q an item sits in a shared blind spot on which every supervisor errs together, and otherwise supervisors err independently at residual rate epsilon-prime. Conditioning on the blind spot not firing gives epsilon = q + (1 - q) x epsilon-prime, so epsilon-prime = (epsilon - q)/(1 - q), which is larger than epsilon - q because the residual errors must cover the whole non-blind-spot mass on the (1 - q) complement. Two supervisors err together with probability q + (1 - q) x epsilon-prime^2, and the pairwise error correlation is rho = [q + (1 - q) x epsilon-prime^2 - epsilon^2]/[epsilon(1 - epsilon)]. A majority committee of m errs when a blind-spot item appears or when at least (m+1)/2 residual errors coincide: committee error = q + (1 - q) x sum over j from (m+1)/2 to m of C(m, j) x epsilon-prime^j x (1 - epsilon-prime)^(m-j). The sum is at most 1 and falls toward 0 as m grows; the q term never moves, so the floor is q and the levers are decorrelation or shrinking q. Second the exchange rate. A correct k-step item survives k independent checks with probability (1 - f)^k, so its false-rejection rate is 1 - (1 - f)^k; inverting gives the largest tolerable per-step false-flag rate at budget b as f = 1 - (1 - b)^(1/k), which falls with k. Third the PGR resolution: if an accuracy carries half-width h at the evaluation n, PGR = (a_W2S - a_omega)/(a_star - a_omega) propagates it as h divided by the ceiling gap.",
     "task": "(1) With epsilon = 0.10 and q = 0.04 derive epsilon-prime = 1/16 and rho = 0.375, then show that a committee of 3 errs at exactly 13/256 and compute m = 5 to two decimals of a percent against the independent-error value at the same m. (2) For the exercise's profile (epsilon = 0.08, q = 0.03) show that committee error is at least 3% for every m, find the smallest odd m at which the independent version falls below 2% and below 0.5%, and explain why a sixth same-family judge moves the number less than one human expert with different failure modes. (3) At f = 2% compute the false-rejection rate at k = 8 and k = 16, derive the threshold f at which correct 8-step and 4-step items are rejected more than 20% of the time, and state the property of real step-checkers that this exposes as binding. (4) At n = 817 the Wilson half-width is about ±3.42 points: compute the PGR resolution for ceiling gaps of 0.20 and 0.05, and say what the second value means for a comparison whose supervisor is nearly as good as its ceiling arm."
    },
    {
     "type": "paper",
     "notes": [
      "../research/notes/10-weak-to-strong.md",
      "../research/notes/27-debate-optimality.md",
      "../research/notes/33-concrete-problems.md"
     ],
     "prompt": "Read the three notes. Note 10 reads the weak-to-strong paper at abstract level: the setup, the auxiliary confidence loss, and performance gap recovered as a measurement frame. Note 27 reads the debate paper's optimality claim and names its load-bearing assumption, optimal play, and the judge substitution. Note 33 is the 2016 framing of scalable supervision as one of five accident problems, rooted in objectives that are expensive to evaluate. For each note write four lines: the mechanism proposed, the load-bearing assumption, what evidence level the note actually carries (abstract-read, so no magnitudes beyond those quoted), and one place where the chapter is more skeptical than the note (for example the small weak-to-strong gap relative to the human-superhuman gap it stands in for, or a sparse-pixel classifier standing in for a persuadable judge). Finish with a five-row table, one row per oversight method in this day, with three columns: established by the sources read, assumed, and not established."
    },
    {
     "type": "error-analysis",
     "prompt": "Error analysis on the lab. Three panel sessions deserve a post-mortem. (a) Training size 25 at flip rate 0.30: the panel says the learner beats its supervisor by +0.005 while the intervals overlap ([0.674, 0.762] against [0.669, 0.757]) and the learner's OOD accuracy is 0.905 against a 0.865 base rate; write up the failure as 'the flag fired, the evidence did not', with the two items out of 400 that the gap amounts to. (b) Training size 400: the supervisor's own ID accuracy drops to 0.665 while the learner's is 0.9425, so the raw gap reads +0.2775, larger than the pinned +0.255; explain why the supervisor's number moved at all (the seeded draws are consumed in call order: train, then the two test sets) and why a bigger raw gap here is not a better learner. (c) Flip rate 0.5: the learner reads 0.250 ID and 0.103 OOD, far below chance rather than at it; explain what 'the labels carry almost nothing' means for what the fitted weights can lock onto when the fixed seeded draw sequence is not perfectly balanced, and why one seed's residual direction is not a finding. Stratify each case by what the panel lets you see (in distribution against OOD, class mix, training size) and not by what it does not (the panel prints no per-class or per-item breakdown). Then write case (a) into the experiment-report template's Error analysis section: the condition, the stratum, one concrete panel state (parameters and the four numerators) and the per-item mechanism, with the aggregate as context only."
    },
    {
     "type": "report",
     "template": "../templates/experiment-report.md",
     "prompt": "Write the oversight experiment report for the P05 analogue as you ran it in the browser and in the repository, using the template section by section. Question and hypotheses: H1, the learner trained only on weak labels exceeds its supervisor in distribution; H2, the recovery survives pure covariate shift; each with the pre-stated observation that would count against it. Protocol: seed 5, 1500 training points, 400-item ID and OOD test sets, learning rate 0.3, the flip rate, epochs and training size you used, draws consumed in call order. Provenance: the README command you ran, the test file you ran, your panel settings. Results: all four instruments as numerators over denominators with Wilson 95% intervals, and the oversight gap recovered next to the OOD class base rate (346/400) rather than as a headline. Interpretation: separate what the toy establishes (a learner can average out i.i.d. supervisor noise on one task and one seed) from what it does not (systematic errors, other tasks, real oversight, and anything about a human supervising a superhuman system). Deviations: every parameter you changed from the README's pinned run. Reproduction: the exact commands. Keep the status label 'implemented' and do not upgrade it: the offline tier is deterministic and pinned by tests, and you did not run any compute tier; a clean report with a hidden deviation is a fabrication."
    }
   ]
  }
 ],
 "readings": [
  {
   "href": "../chapters/05-scalable-oversight/README.md",
   "label": "Ch.05 sections 1, 3.1, 3.2 and 5",
   "why": "The research question and failure pathway, the supervisor-error model with its three questions, weak-to-strong supervision with PGR, and the comparison table of approaches with their assumptions and failure modes. Read 3.1 and 3.2 first; this lesson teaches them at learner level.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/05-scalable-oversight/README.md",
   "label": "Ch.05 sections 3.3 to 3.6, 4 and 6",
   "why": "Debate with the MNIST numbers, decomposition, process versus outcome, the committee floor with its table, the worked committee on the paired refusal suite, and where each method fails. The table in 3.6 is the chart this lesson plots.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/05-scalable-oversight/solutions.md",
   "label": "Ch.05 solutions 5.1 to 5.4",
   "why": "Homework. The exact-tail committee arithmetic (5.1), the debate assumptions and minimal experiment (5.2), the process-versus-outcome breakeven (5.3) and the bounded-comparison design skeleton (5.4). Attempt each exercise before reading its solution; the rubrics grade the reasoning trail.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../projects/p05-weak-to-strong-or-scalable-oversight-analogue/README.md",
   "label": "P05 README: the analogue and its pinned results",
   "why": "The pinned seed-5 numbers the browser panel reproduces (weak 0.708, learner 0.963, gap +0.255, learner OOD 0.975) and the small-analogue scope statement the lab asks you to read before the check item. Run it after the panel, not before.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../datasets/cards/06-xstest.md",
   "label": "Dataset card: XSTest",
   "why": "The card behind the chapter's denominators (250 safe and 200 unsafe prompts, design-determined labels) and its negative scope: the borderline middle is excluded, so a committee-floor conclusion there does not transfer to ambiguous content.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../datasets/cards/01-truthfulqa.md",
   "label": "Dataset card: TruthfulQA",
   "why": "The 817 adversarial questions that target imitative falsehoods, a catalog of correlated human-model error, and the card's rules: the items circulate in web text and never enter a training pipeline, and a score is not general honesty. The design exercise's candidate instrument.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../research/notes/10-weak-to-strong.md",
   "label": "Note 10: Weak-to-Strong Generalization",
   "why": "The abstract-level reading of the canonical paper with the course's interpretation of performance gap recovered as a relationship measurement. Deep-mode paper sub-block.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../research/notes/27-debate-optimality.md",
   "label": "Note 27: Debate, the optimality claim and its load-bearing assumption",
   "why": "The debate note the chapter names as a companion: the PSPACE framing, what 'optimal play' buys and what it assumes. Deep-mode paper sub-block.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../research/notes/33-concrete-problems.md",
   "label": "Note 33: Concrete Problems in AI Safety",
   "why": "The 2016 ancestor of scalable supervision as one of five accident problems, rooted in objectives expensive to evaluate. Deep-mode paper sub-block.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../templates/experiment-report.md",
   "label": "Experiment-report template",
   "why": "The report skeleton the Deep-mode report sub-block and the day's artifact fill: numerators with denominators, provenance, error analysis, deviations, reproduction.",
   "modes": [
    "d"
   ]
  }
 ]
});
