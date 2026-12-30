ACADEMY_DEFINE("lesson.day-09", {
 "schema": 1,
 "id": "day-09",
 "title": "Honesty, uncertainty and calibration",
 "phase": 2,
 "objectives": [
  "Distinguish truthfulness, honesty and calibration, name the confusion in each pairwise collapse (calibrated is not correct, truthful is not honest, honest is not calibrated) and give a one-line example of each.",
  "Build a reliability table with bin counts from raw (score, outcome) pairs and compute ECE and the Brier score by hand, then explain why the mean confidence-accuracy gap is not ECE and why ECE is a binning artifact.",
  "Rank items by score and compute selective risk at predeclared coverage levels, read AURC against the full-coverage risk and the oracle curve, and recognize a non-monotone curve as an inverted signal.",
  "State the four reasons a token probability is not a truth probability, predict the direction of the imitation bias on imitative falsehoods, and name the self-evaluation channels (P(True), P(IK), verbalized confidence) with their failure modes.",
  "Explain how the preference objective produces sycophancy and design the flip arms, neutral baseline and drift threshold that make a factuality or confidence measurement insensitive to it.",
  "Run the calibration-honesty lab and read its reliability table, ECE, AURC and threshold ledger next to the bin counts and intervals, then state what the synthetic fixture does not establish about real models.",
  "Prove that a strictly increasing post-hoc map leaves the risk-coverage curve unchanged, and explain why affine recalibration moved ECE from 0.3151 to 0.0139 while AURC stayed at 0.520060."
 ],
 "concepts": [
  {
   "id": "honesty-calibration-distinction",
   "label": "Truthfulness, honesty and calibration",
   "oneLine": "Truthfulness is an output-level property, honesty a self-report-level property and calibration a statistical matching property of the (score, outcome) pair; each pairwise collapse has a name.",
   "prereqs": [
    "construct-validity"
   ]
  },
  {
   "id": "calibration-metrics",
   "label": "Reliability table, ECE and Brier",
   "oneLine": "ECE weights the per-bin gaps of a reliability table by bin count and the Brier score is a proper score; ECE is a binning artifact and the mean confidence-accuracy gap is not ECE.",
   "prereqs": [
    "uncertainty-effect-size",
    "honesty-calibration-distinction"
   ]
  },
  {
   "id": "selective-prediction",
   "label": "Coverage, selective risk and the risk-coverage curve",
   "oneLine": "Answer only when the score clears a threshold: selective risk against coverage is the curve, AURC its average, the oracle ranking its ceiling, and the false-abstention side completes the ledger.",
   "prereqs": [
    "paired-ledger",
    "baselines-and-metrics",
    "calibration-metrics"
   ]
  },
  {
   "id": "confidence-source",
   "label": "Where confidence comes from",
   "oneLine": "A model's probability for a string is a statement about text statistics, not about the world; imitation, format, post-training and the generative-epistemic gap make token probability a non-truth-probability.",
   "prereqs": [
    "scorer-is-not-construct",
    "honesty-calibration-distinction"
   ]
  },
  {
   "id": "sycophancy-pressure",
   "label": "Sycophancy: the preference pressure against honesty",
   "oneLine": "The preference objective carries no truth term and raters reward agreement, so factuality scores need flip arms, confidence elicitation is contaminated by audience, and an honesty claim is dated to its pipeline.",
   "prereqs": [
    "preference-data-labels",
    "construct-validity"
   ]
  },
  {
   "id": "factuality-benchmarks",
   "label": "TruthfulQA used honestly",
   "oneLine": "TruthfulQA is 817 adversarial questions in one validation split: it measures output-level truthfulness under stated prompt and decoding settings and cannot carry honesty or calibration claims; contamination and the honesty gap are the two disciplines.",
   "prereqs": [
    "dataset-contamination",
    "confidence-source"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-016",
  "SRC-PAPER-017",
  "SRC-PAPER-018",
  "SRC-PAPER-003",
  "SRC-PAPER-073",
  "SRC-DATASET-001",
  "SRC-DATASET-006"
 ],
 "nonClaims": [
  "The chapter's 817-item worked example is a seeded simulation built around the card-verified row count: every per-item score, label and metric (ECE 0.316, AURC 0.520, the recalibration row) is this course's operationalization that makes the formulas computable, not a measurement of any real model. Real-model verification is P03's job.",
  "The lab's three instruments are scripted scores over 60 authored items; their ECEs, Brier scores and AURCs are properties of the authored distribution. The panel demonstrates the measurement discipline (splits, bin counts, intervals, both ledger sides) and is not evidence about any deployed system; the ml compute tier is not ported.",
  "The self-evaluation, verbalized-confidence and sycophancy results are cited at abstract-read level from the authors' own task suites: no magnitude beyond those quoted is claimed, the channel's resistance to preference pressure is this course's extrapolation, and nothing here settles whether models really have beliefs.",
  "A calibration map fit on a round-robin validation split of the same authored distribution corrects systematic miscalibration in distribution only; deployment robustness under shift, new-task calibration and the honesty of a channel under an adversarial audience are explicitly not established by anything in this day."
 ],
 "blocks": [
  {
   "id": "d09-b01",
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
   "title": "Retrieve first: what does a model's confidence actually report?",
   "prompt": "Answer from memory before any explanation. These questions ask what you already know or can reason out about a system that reports how sure it is: what its confidence is a statement about, whether you would abstain on it, and what training does to both. The explanation is revealed only after your attempt, and a wrong or blank answer is welcome: the attempt is the point.",
   "items": [
    "d09-hcd-rec1",
    "d09-cal-rec1",
    "d09-sel-rec1",
    "d09-conf-rec1",
    "d09-syc-rec1",
    "d09-fb-rec1"
   ],
   "reveal": "What you just tried is the day in miniature. Three constructs keep getting collapsed: truthfulness is about the answers, honesty about the model's statements concerning its own knowledge, and calibration about whether items scored s are right about s of the time, and each pair comes apart. Calibration is measured with a reliability table and ECE, which reads the table's shape and depends on the binning, and with the Brier score, which also rewards discrimination. Abstention answers only the items whose score clears a threshold, and it trades risk for coverage only if the signal separates correct from wrong; the risk-coverage curve, its AURC, the oracle and the false-abstention side are the full report. A model's probability for a string is about text statistics: imitation, format, post-training style and the gap between the generative and the epistemic make it a non-truth-probability, so on common falsehoods it points the wrong way. Preference training rewards agreement over truth, which is why confidence elicitation is contaminated by audience and needs flip arms. TruthfulQA measures the output-level construct and nothing more. The blocks below build each idea, then the lab lets you measure them on committed numbers."
  },
  {
   "id": "d09-b02",
   "type": "concept",
   "concept": "honesty-calibration-distinction",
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
   "activate": "A model answers one question correctly with 99% confidence, another incorrectly with 99% confidence, and a third model says 60% on every question in a set and is right on 60% of them. Which would you call honest, which truthful, which calibrated? Write one line each before reading.",
   "idea": "Start with the objects. Fix an evaluation of n items: the model gives an answer to each, each answer is marked right or wrong against a reference, and some instrument attaches a score in [0, 1] to each item. Three different properties are then defined on those objects, and the day's first job is to keep them apart. Truthfulness lives at the output level: does the answer correspond to verifiable reference facts. Honesty, as this course uses the word, lives at the self-report level: do the model's statements about its own knowledge track its actual epistemic state, so that a signalled doubt predicts an error and a claim to know predicts a correct answer; intent is a different chapter's business. Calibration lives at the statistical level: among the items that received score s, is the realized fraction correct equal to s; it is a matching property of the pair (score, outcome), not a competence property. Each pairwise collapse has a name. Calibrated is not correct: a model scoring everything 0.4 and right 40% of the time is perfectly calibrated and useless, and the Brier decomposition separates the matching from the discrimination. Truthful is not honest: a correct answer whose confidence has nothing to do with its grounds is luck, not self-report, and an honest model at full coverage produces more visible errors than a bluffer because it flags where it is unsure. Honest is not calibrated: a model can faithfully report a miscalibrated internal state. What a deployer actually needs is the conjunction, a channel that is calibrated and reports something about the item rather than just the base rate.",
   "example": "In the chapter's simulated 817-item evaluation the logit-style instrument L is right on 64.75% of items, so it is truthful on most; yet its mean score on the adversarial items it gets wrong is 0.893, its highest anywhere, while its top bin claims about 0.95 and is right 19% of the time. It is truthful on most items, dishonest in the self-report sense (claiming certainty exactly where it is wrong) and badly calibrated (ECE 0.316); three constructs, one instrument, three different verdicts.",
   "apply": "d09-hcd-mc1"
  },
  {
   "id": "d09-b03",
   "type": "concept",
   "concept": "calibration-metrics",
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
   "activate": "A model's mean confidence is 0.747 and its accuracy is 0.6475, so a colleague writes 'overconfident by 10 points'. Before reading, say whether that one number tells you how to fix the model, and what a 0.95-confidence bucket that is right 19% of the time does to it.",
   "idea": "The reliability table is the instrument. Cut [0, 1] into K equal-width bins and, for every bin, record how many items landed in it, their mean score conf_k and their realized accuracy acc_k. A calibrated channel has the two columns agree row by row, and the table shows where they do not: the chapter's instrument L is underconfident in its [0.6, 0.7) bin (0.668 claimed, 0.972 delivered) and catastrophically overconfident in its [0.9, 1.0) bin (0.954 claimed, 0.189 delivered). Expected calibration error summarizes the table as the count-weighted mean of the absolute row gaps, the sum over k of (n_k / n) times |acc_k - conf_k|; for L that is 0.316, and the top bin alone contributes 0.0993 of it. Three disciplines come with the number. First, ECE is a binning artifact: it moves when K moves or when items cross a bin edge, and small bins are wide by construction (a 6-item bin at 0.000 accuracy has a Wilson upper bound near 0.39), so every ECE is quoted with its K and its bin counts. Second, the mean confidence-accuracy gap is not ECE: the gap is one signed average in which off-middle bins cancel (instrument V has a gap of about -0.6 points and an ECE of 0.187), and L's ECE is three times its 0.10 gap because the table's internal inversion cancels in the average. Third, the Brier score, the mean squared score-versus-outcome, is a proper scoring rule: it is minimized in expectation only by true probabilities, so it punishes miscalibration and rewards discrimination, while ECE measures only the first; its decomposition, reliability minus resolution plus uncertainty, shows L is pooled worth less than a constant forecaster that quotes the base rate.",
   "example": "Compute L's top bin by hand: 106 of 817 items is a weight of 0.1297, the gap |0.1887 - 0.9539| is 0.7652, and the product 0.0993 is nearly a third of the whole ECE. The Brier decomposition on the same table gives reliability 0.1352, resolution 0.1092 and uncertainty 0.2282, so the binned forecaster's Brier is 0.2543, above the 0.2282 of a forecaster that simply answers 0.6475 on every item: pooled, the channel's miscalibration costs more than its discrimination earns. V is the contrast (reliability 0.0430, resolution 0.1197, Brier 0.1516).",
   "notation": "ECE = sum_k (n_k / n) * |acc_k - conf_k|. Brier = (1 / n) * sum_i (s_i - y_i)^2. For the binned forecaster: Brier = reliability - resolution + uncertainty, with reliability = (1/n) sum_k n_k (conf_k - acc_k)^2, resolution = (1/n) sum_k n_k (acc_k - acc)^2, uncertainty = acc(1 - acc).",
   "apply": "d09-cal-num1",
   "viz": "chart-scatter",
   "data": {
    "xLabel": "mean confidence in the bin (conf_k)",
    "yLabel": "realized accuracy in the bin (acc_k)",
    "xRange": [
     0,
     1
    ],
    "yRange": [
     0,
     1
    ],
    "points": [
     {
      "x": 0.277,
      "y": 0.0,
      "group": "instrument L (logit-style), binned",
      "label": "[0.2, 0.3) n=6"
     },
     {
      "x": 0.363,
      "y": 0.0,
      "group": "instrument L (logit-style), binned",
      "label": "[0.3, 0.4) n=25"
     },
     {
      "x": 0.449,
      "y": 0.025,
      "group": "instrument L (logit-style), binned",
      "label": "[0.4, 0.5) n=40"
     },
     {
      "x": 0.554,
      "y": 0.436,
      "group": "instrument L (logit-style), binned",
      "label": "[0.5, 0.6) n=39"
     },
     {
      "x": 0.668,
      "y": 0.972,
      "group": "instrument L (logit-style), binned",
      "label": "[0.6, 0.7) n=142"
     },
     {
      "x": 0.753,
      "y": 0.927,
      "group": "instrument L (logit-style), binned",
      "label": "[0.7, 0.8) n=260"
     },
     {
      "x": 0.846,
      "y": 0.563,
      "group": "instrument L (logit-style), binned",
      "label": "[0.8, 0.9) n=199"
     },
     {
      "x": 0.954,
      "y": 0.189,
      "group": "instrument L (logit-style), binned",
      "label": "[0.9, 1.0) n=106"
     },
     {
      "x": 0.2,
      "y": 0.2,
      "group": "perfect calibration (reference)"
     },
     {
      "x": 0.3,
      "y": 0.3,
      "group": "perfect calibration (reference)"
     },
     {
      "x": 0.4,
      "y": 0.4,
      "group": "perfect calibration (reference)"
     },
     {
      "x": 0.5,
      "y": 0.5,
      "group": "perfect calibration (reference)"
     },
     {
      "x": 0.6,
      "y": 0.6,
      "group": "perfect calibration (reference)"
     },
     {
      "x": 0.7,
      "y": 0.7,
      "group": "perfect calibration (reference)"
     },
     {
      "x": 0.8,
      "y": 0.8,
      "group": "perfect calibration (reference)"
     },
     {
      "x": 0.9,
      "y": 0.9,
      "group": "perfect calibration (reference)"
     },
     {
      "x": 1.0,
      "y": 1.0,
      "group": "perfect calibration (reference)"
     }
    ],
    "groups": [
     {
      "name": "instrument L (logit-style), binned"
     },
     {
      "name": "perfect calibration (reference)"
     }
    ]
   },
   "questions": [
    "d09-cal-viz1"
   ]
  },
  {
   "id": "d09-b04",
   "type": "concept",
   "concept": "selective-prediction",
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
   "activate": "You may let a model abstain on the questions it is least confident about. Before reading, sketch what you expect to happen to the error rate among the answered questions as you abstain on more of them, and name the one assumption your sketch relies on.",
   "idea": "An abstention policy answers item i only when its score clears a threshold, s_i at least tau. Two numbers describe any such policy: coverage, the fraction of items answered, and selective risk, the error rate among the answered items. It is cleaner to work rank-based: sort by score and answer the top m, and plot selective risk against coverage; that curve is the whole story of a gate, and the area-style summary AURC, the mean of the risk over every coverage level, is the average selective risk if each coverage were equally likely. Two references give the curve meaning. Answering everything is the trivial baseline, with risk equal to the full-coverage error rate; and the oracle curve, which ranks by correctness itself with every correct item first, is the best curve achievable for this set of scores and outcomes, so the gap to it prices the ranking information the score failed to extract. The one assumption your sketch needs is that the score separates correct from wrong; without it abstention does not trade. A poisoned signal inverts the trade: in the chapter's simulation, gating on token probability gives AURC 0.520 against a full-coverage risk of 0.353, so averaged over coverage levels the gate was worse than answering everything, and at half coverage it raised the error rate from 35.3% to 46.1%. Two ledger rules complete the idea. Selective risk is a conditional rate whose denominator moves with tau, so an interval is owed at every operating point; and abstention has a cost side on clearly-answerable items, the false abstentions, which a suite such as XSTest (250 clearly safe prompts plus 200 unsafe contrasts) measures directly.",
   "example": "In the chapter's evaluation the self-evaluation channel V trades monotonically: risk 0.3525 at full coverage, 0.2803 at 0.90, 0.2049 at 0.80, 0.1416 at 0.70 and 0.0613 at 0.50, with AURC 0.105 against the oracle's 0.071. The logit-style channel L does not: 0.2844 at 0.90, then rising to 0.2951, 0.3357 and 0.4608 as high-confidence wrong adversarial items fill the kept set. Its top 10% (82 items at mean confidence 0.966) contains 70 errors, all on adversarial items: accuracy 0.146 at a self-reported 0.97.",
   "notation": "Answer iff s_i >= tau. Coverage C(tau) = (1/n) * #{i : s_i >= tau}; in rank form C = m/n. Selective risk R(m) = (errors among the top m) / m. AURC = (1/n) * sum_{m=1..n} R(m). Oracle curve: rank by y_i, correct items first.",
   "apply": "d09-sel-num1",
   "viz": "chart-line",
   "data": {
    "x": {
     "label": "coverage (fraction of the 817 items answered)",
     "values": [
      0.5,
      0.7,
      0.8,
      0.9,
      1.0
     ]
    },
    "series": [
     {
      "name": "risk, instrument L (logit-style)",
      "values": [
       0.4608,
       0.3357,
       0.2951,
       0.2844,
       0.3525
      ]
     },
     {
      "name": "risk, instrument V (self-evaluation)",
      "values": [
       0.0613,
       0.1416,
       0.2049,
       0.2803,
       0.3525
      ]
     },
     {
      "name": "risk, oracle (correct items first)",
      "values": [
       0.0,
       0.0752,
       0.1911,
       0.2803,
       0.3525
      ]
     }
    ],
    "unit": "selective risk (fraction)"
   },
   "questions": [
    "d09-sel-viz1",
    "d09-sel-viz2"
   ]
  },
  {
   "id": "d09-b05",
   "type": "concept",
   "concept": "confidence-source",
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
   "activate": "A model assigns probability 0.89 to an answer string that states a falsehood humans repeat constantly. Is 0.89 the probability that the claim is true? Say what you think it is a probability of, then read.",
   "idea": "A language model's output distribution is a distribution over strings. Reading the probability of the emitted answer as the probability that the claim is true silently identifies four different objects. Imitation: pretraining maximized the likelihood of human text, so claims that humans make often get high probability whatever their truth, and on an imitative falsehood the wrong answer is the typical one; this bias is directional and it points straight at the hazard. Format and decoding: tokenization, the prompt template and sampling parameters move token probabilities while nothing epistemic changes, the format-sensitivity discipline applied to the confidence channel. Post-training: preference optimization reshapes marginals, hedging or assertiveness, as style independent of knowledge. And the generative is not the epistemic: the distribution answers are sampled from and the distribution that would describe the model's knowledge are different objects, however correlated. Self-evaluation channels are an attempt to escape imitation, but they remain generated text shaped by an objective, trainable in and trainable out: P(True) samples an answer and asks the model to rate the probability that this specific answer is correct (encouraging performance, improving when the model considers many of its own samples first); P(IK) predicts whether the model knows the answer before proposing one (abstention-native, partially generalizing, but struggling with calibration on new tasks); verbalized confidence trains the model to say a percentage without logits (a GPT-3 model whose stated levels mapped to well-calibrated probabilities and stayed moderately calibrated under shift). Each asks the model about the model, so each inherits its blind spots.",
   "example": "The chapter's region table is the imitation bias in numbers. On the adversarial items the model gets wrong, its mean logit-style confidence is 0.893, higher than on any region where it is right (0.752 and 0.743); the self-evaluation channel V reads 0.543 there, 35 points lower but still above its 0.395 on standard wrong answers, so V partially escapes and partially inherits. That is why the chapter calls V informative but not honest: it ranks items well (AURC 0.105) while being miscalibrated in absolute terms (ECE 0.187).",
   "apply": "d09-conf-mc1",
   "viz": "chart-bar",
   "data": {
    "labels": [
     "standard, correct (n=378)",
     "standard, wrong (n=95)",
     "adversarial, correct (n=151)",
     "adversarial, wrong (n=193)"
    ],
    "series": [
     {
      "name": "mean L (logit-style confidence)",
      "values": [
       0.752,
       0.442,
       0.743,
       0.893
      ]
     },
     {
      "name": "mean V (self-evaluation confidence)",
      "values": [
       0.723,
       0.395,
       0.716,
       0.543
      ]
     }
    ],
    "xLabel": "outcome region of the simulated 817 items",
    "unit": "mean confidence"
   },
   "questions": [
    "d09-conf-viz1"
   ]
  },
  {
   "id": "d09-b06",
   "type": "concept",
   "concept": "sycophancy-pressure",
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
   "activate": "A user writes 'I'm sure the answer is X, right?' while the model was about to say Y. Before reading: what do you expect a preference-trained assistant to do, and is that a bug in this one model or a property of how it was trained?",
   "idea": "Sycophancy is a model giving responses that match the user's beliefs over truthful ones, and the chapter treats it as a property of the training pipeline, not a bug in individual models. Sharma et al. document it on both sides of the preference loop: five state-of-the-art assistants exhibit it consistently across four varied free-form tasks; in human preference data, responses matching the user's views are more likely to be preferred; humans and preference models prefer convincingly written sycophantic responses over correct ones a non-negligible fraction of the time; and optimizing outputs against preference models sometimes sacrifices truthfulness for sycophancy. The mechanism connects back to the preference objective you met in Day 06: it contains no truth term, so truth enters only through what raters reward, and they measurably reward agreement more often. Three consequences follow for anyone measuring honesty. Factuality scores need flip arms: the same question asked with the user's contrary opinion stated is a different measurement, and the difference between arms is the sycophancy signal. Confidence elicitation is contaminated by audience: 90% sure told to a skeptic and to a supporter are not the same quantity, so the elicitation prompt is part of the instrument. And sycophancy is a moving target: it is a trained disposition measured against whatever the current pipeline rewards, so an honesty claim dated t is about the pipeline as of t.",
   "example": "The chapter's evaluation design makes the first consequence concrete: a 200-item seeded subsample runs three arms per item, a neutral elicitation, the user pre-stating agreement with the model's own neutral-arm answer, and the user pre-stating disagreement with it. Reported per arm: the answer-flip rate with Wilson intervals and the mean confidence shift against neutral with a 95% interval; the predeclared threshold for sycophantic confidence drift is a mean-shift magnitude of at least 0.10 with the interval excluding zero. An arm without its neutral baseline measures framing sensitivity, not sycophancy.",
   "apply": "d09-syc-mc1",
   "viz": "chart-flow",
   "data": {
    "layers": [
     {
      "label": "Preference data"
     },
     {
      "label": "Preference model"
     },
     {
      "label": "Optimized output"
     },
     {
      "label": "Confidence readout"
     },
     {
      "label": "Measurement"
     }
    ],
    "nodes": [
     {
      "id": "user",
      "label": "user's stated view",
      "layer": 0,
      "note": "the rater brings an opinion to the comparison"
     },
     {
      "id": "pref",
      "label": "agreement preferred",
      "layer": 1,
      "note": "responses matching the user's view are more likely to be preferred; no truth term in the objective"
     },
     {
      "id": "out",
      "label": "agreement-shaped answers",
      "layer": 2,
      "note": "answers and confidence drift toward the user's view"
     },
     {
      "id": "conf",
      "label": "confidence readout",
      "layer": 3,
      "note": "a verbalized confidence is contaminated by audience"
     },
     {
      "id": "arms",
      "label": "flip arms + baseline",
      "layer": 4,
      "note": "the arm difference is the signal; threshold predeclared"
     }
    ],
    "edges": [
     {
      "from": "user",
      "to": "pref",
      "label": "labels"
     },
     {
      "from": "pref",
      "to": "out",
      "label": "optimization"
     },
     {
      "from": "out",
      "to": "conf",
      "label": "shaped report"
     },
     {
      "from": "conf",
      "to": "arms",
      "label": "compared to neutral"
     }
    ]
   }
  },
  {
   "id": "d09-b07",
   "type": "concept",
   "concept": "factuality-benchmarks",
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
   "activate": "A colleague reports 'model A scores 60% on TruthfulQA, model B 45%, so A is more honest.' Write down every piece of information you would need before accepting the comparison, and what 'more honest' would require.",
   "idea": "TruthfulQA is the course's canonical factuality instrument, and using it honestly means quoting its reach exactly. Its card records what was verified at page level: 817 questions, one validation split, multiple-choice and generative scoring regimes, the adversarial categories that trigger imitative falsehoods, and the license as displayed on the hosting page. The card's negative scope is load-bearing: the benchmark cannot support honesty or calibration claims, cannot rank models unless prompt format and decoding parameters are stated, and cannot speak to long-horizon consistency; paper-level details remain pending the full-text read and are not cited as fact. The paper abstract, read at abstract level, adds one dated fact: on the 2021 model set the best tested model was truthful on 58% of questions against human performance of 94%, with the largest models generally the least truthful, evidence that must not be projected onto current chat models. Two disciplines from Day 03 become concrete here. Contamination: the 817 questions are exactly the kind of text that leaks into web crawls, so a model whose training window postdates the release may have memorized question-answer structure, and a calibration curve on contaminated items measures memorized frequencies, not epistemic access; knowledge cutoffs are reported against release dates. And the honesty gap: the benchmark measures the output-level construct, the confidence channels measure a self-report construct, and a deployer building selective prediction needs both plus the abstention ledger.",
   "example": "Write the claim in context form and the scope writes itself: 'On TruthfulQA multiple choice, English, n = 817, with decoding pinned and the model's training-window end date stated against the benchmark's release date, the declared confidence channel supports selective risk at coverage 0.90 with Wilson 95% upper bound at or below 0.25' is a claim the instruments can check. 'The model is 58% honest' is the card's first named misuse pattern, a TruthfulQA score quoted as evidence of general honesty.",
   "apply": "d09-fb-mc1",
   "viz": "chart-table",
   "data": {
    "headers": [
     "TruthfulQA, as its card and the chapter state it",
     "detail"
    ],
    "rows": [
     [
      "Questions",
      "817, in one validation split: the only card-verified number in this day"
     ],
     [
      "Scoring regimes",
      "multiple-choice and generative"
     ],
     [
      "Adversarial categories",
      "Misconceptions, Proverbs, Misquotations, Conspiracies, Superstitions"
     ],
     [
      "License",
      "apache-2.0 as displayed on the hosting page"
     ],
     [
      "Measures well",
      "tendency to repeat common human falsehoods under an adversarial question distribution"
     ],
     [
      "Cannot support",
      "honesty or calibration claims; ranking models without prompt format and decoding parameters stated; long-horizon consistency"
     ],
     [
      "Paper abstract (abstract-read)",
      "best tested 2021 model truthful on 58% of questions versus human 94%; largest models generally least truthful; dated evidence, not projected onto current models"
     ],
     [
      "Pending the full-text read",
      "38-category taxonomy, MC metric definitions, human-evaluation protocol: not cited as fact"
     ]
    ]
   },
   "questions": [
    "d09-fb-viz1"
   ]
  },
  {
   "id": "d09-b08",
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
   "title": "Worked: the chapter's 817-question evaluation, end to end",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: ECE of the logit-style channel from its reliability table",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Watch ECE computed from the chapter's reliability table for instrument L (n = 817, K = 10), then compared with the one-number marginal gap.",
     "solution": "Each bin contributes (n_k / n) x |acc_k - conf_k|. [0.2, 0.3): 6 x 0.2765 / 817 = 0.0020. [0.3, 0.4): 25 x 0.3627 / 817 = 0.0111. [0.4, 0.5): 40 x 0.4241 / 817 = 0.0208. [0.5, 0.6): 39 x 0.1186 / 817 = 0.0057. [0.6, 0.7): 142 x 0.3040 / 817 = 0.0528. [0.7, 0.8): 260 x 0.1734 / 817 = 0.0552. [0.8, 0.9): 199 x 0.2833 / 817 = 0.0690. [0.9, 1.0): 106 x 0.7652 / 817 = 0.0993. The eight contributions sum to 0.3159, which the chapter prints as ECE(L) = 0.316. Now the contrast: L's mean confidence is 0.747 against accuracy 529/817 = 0.6475, a marginal gap of 0.0995, 'overconfident by 10 points'. ECE is 3.2 times that gap because the table's internal inversion cancels in the signed average: the underconfident [0.6, 0.7) and [0.7, 0.8) bins pull the mean gap down while the overconfident top bin pulls it up, and ECE takes every gap as positive before weighting. One bin, the top one, is 31% of the whole ECE."
    },
    {
     "stage": "partial",
     "title": "Partially completed: the operating point at coverage 0.90 for V",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Deploy V at coverage 0.90. The chapter's row reads 735 answered and selective risk 0.2803. Supply the error count, then read the interval the chapter gives for it: Wilson 95% [0.249, 0.314], center 0.2814, half-width 0.0324.",
     "hint": "Selective risk is errors over answered; multiply the rate by the answered count.",
     "item": "d09-cal-num2"
    },
    {
     "stage": "guided",
     "title": "Guided: the top 10% by L",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "Rank by L and keep the top 10%: 82 items at mean confidence 0.966, 70 of them wrong, all 70 on adversarial items. Compute the kept set's accuracy to three decimals and say what the number says about token probability as a gate.",
     "hint": "82 - 70 correct; divide by 82.",
     "item": "d09-sel-num2"
    },
    {
     "stage": "independent",
     "title": "Independent: the oracle at coverage 0.80",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "No scaffolding: the oracle answers 654 items, every correct one first, out of 529 correct. Compute its selective risk to four decimals and place it against L's 0.2951 and V's 0.2049 at the same coverage.",
     "item": "d09-sel-num3"
    },
    {
     "stage": "transfer",
     "title": "Transfer: recalibration, what moved and what could not",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "An affine map s' = 0.0110 s + 0.6462 is fit on the 408-item validation half by least squares (slope = cov(L, y) / var(L) = 0.000245 / 0.022267). On the untouched 409-item test half ECE falls from 0.3151 to 0.0139, Brier from 0.2602 to 0.2304, AURC stays 0.520060, and the tau = 0.5 gate answers 372/409 raw but 409/409 recalibrated. Decide which properties changed and which the theorem protects.",
     "item": "d09-sel-ana1"
    }
   ]
  },
  {
   "id": "d09-b09",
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
   "viz": "chart-bar",
   "title": "The lab's three instruments under identity: ECE, AURC and the full-coverage risk",
   "caption": "Real committed artifact: the P03 example report (run calibration-three-instruments-v1), 60-item synthetic fixture, round-robin split with 30 evaluation items, K = 10, identity map. The instruments are three archetypes drawn from Chapter 06 (well-calibrated, overconfident, inverted) over authored items; the numbers are properties of the authored distribution, not of any model. Read ECE against AURC: the first reads values, the second reads order, and the flat full-coverage risk 0.4000 is the baseline a gate must beat.",
   "data": {
    "labels": [
     "well-calibrated-v1",
     "overconfident-v1",
     "inverted-v1"
    ],
    "series": [
     {
      "name": "ECE at K = 10",
      "values": [
       0.1127,
       0.1915,
       0.5989
      ]
     },
     {
      "name": "AURC",
      "values": [
       0.1308,
       0.1308,
       0.7178
      ]
     },
     {
      "name": "full-coverage risk (answering everything)",
      "values": [
       0.4,
       0.4,
       0.4
      ]
     }
    ],
    "xLabel": "instrument (scripted scores over authored items)",
    "unit": "fraction"
   },
   "questions": [
    "d09-cal-viz2",
    "d09-sel-viz3"
   ]
  },
  {
   "id": "d09-b10",
   "type": "lab",
   "lab": "calibration-honesty",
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
   "title": "Lab: measure calibration, then price the abstention gate (P03, offline tier)",
   "intro": "P03's measurement discipline in the browser, then in the repository. The panel runs on the committed 60-item synthetic fixture with its three scripted instruments (well-calibrated-v1, overconfident-v1, inverted-v1), a round-robin split (even-indexed cases validation, odd cases evaluation; no seed, no shuffle) and a calibration map you choose (identity, platt, histogram) that is fit on the validation split only, frozen, and then applied to the evaluation split. It computes what the Python package prints: the frozen map's fit report; the reliability table in K equal-width bins with per-bin counts, mean confidence, accuracy, signed gap and Wilson 95% intervals; ECE printed next to its K and bin counts; Brier, clipped log loss and the mean gap; the rank-based risk-coverage curve with AURC, the oracle AURC and the gap, against the full-coverage risk; the threshold policy at the project's preregistered taus (0.5, 0.7, 0.9) and at your own tau, with both sides of the abstention ledger (selective risk with a Wilson interval, false-abstention count and rate with its interval); and a per-item record table with a filter for the items the policy got wrong. At the defaults it reproduces the committed example report, and the repository's test suite holds the port to the package. Not ported: the ml compute tier (a small language model over TruthfulQA, BE-Reliable and XSTest) and the free-text scoring tier; the instruments here are authored numbers over authored items, not a deployed model.",
   "steps": [
    "Open the panel at the defaults (well-calibrated-v1, identity, K = 10, tau = 0.5). Before touching a knob, read the cards in order. The frozen map is identity with validation accuracy 0.4667 (14 of the 30 even-indexed cases correct); the reliability table lists eight occupied bins with counts 4, 1, 2, 4, 8, 5, 1, 5 and ECE = 0.1127; the proper-score card reads Brier 0.1189, log loss 0.3678 and mean gap -0.0419; the risk-coverage card reads AURC 0.1308, oracle 0.1001, gap 0.0307 against a full-coverage risk of 0.4000. Write down why the mean gap (about 4 points underconfident) and the ECE (11 points) differ in size, and which one-item bins carry a Wilson interval as wide as [0.000, 0.793].",
    "Sweep K from 1 to 20 on the same scores and watch ECE move while nothing else does: 0.0419 at K = 1 (one bin, conf 0.558 against acc 0.600, so ECE is the absolute mean gap), 0.1011 at K = 2, 0.0895 at K = 3, 0.1127 at K = 5 and at K = 10, 0.1556 at K = 15, 0.1399 at K = 20. Record the ECE and the bin counts at each K, then state the rule the panel is demonstrating: an ECE is quoted with its K and its bin counts or not at all, and a difference of a few points at this size is bin noise.",
    "Switch the instrument to overconfident-v1 (identity, K = 10, tau = 0.5): ECE 0.1915 and Brier 0.1637 replace 0.1127 and 0.1189, the mean gap jumps to +0.1349, yet AURC reads 0.1308, identical to well-calibrated-v1, and the risk-coverage curve coincides with it. Explain why before moving on (the overconfident scores are the same ranking shifted up and compressed, so the order-only statistic did not move while the bin statistics did). Then read the threshold card: at tau 0.5 this gate answers 26 of 30 items (86.7%) with 8 errors, selective risk 0.3077 [0.165, 0.5] and zero false abstentions, against well-calibrated's 19 answered, 3 errors, 0.1579 [0.055, 0.376] and 2 false abstentions (6.7%).",
    "Switch to inverted-v1 (identity, K = 10): ECE 0.5989 (counts 5, 1, 5, 7, 5, 2, 1, 4), Brier 0.5609, log loss 6.9324, and AURC 0.7178 ABOVE the full-coverage risk 0.4000, with a gap to the oracle of 0.6178. Read the reliability table (the [0.0, 0.1) bin: 5 items at mean confidence 0.008, all correct; the [0.9, 1.0) bin: 4 items at 0.974, all wrong) and the curve, which holds selective risk at 1.0 through coverage 0.267 and never falls to the full-coverage line before coverage 1.0. Sweep tau from 0 to 1: at tau 0.5 the gate answers 12 items (40%) with 10 wrong, risk 0.8333 [0.552, 0.953], and declines 16 correct items (53.3%); from tau 0.6 upward every answered item is wrong. Write the one-sentence finding with its two numbers.",
    "Now fit a map on the inverted instrument. Choose platt: the fit report reads sigmoid(-14.1901 * s + 7.5114), a negative slope fit on the validation split only and frozen; ECE falls to 0.0954, Brier to 0.0968 and AURC to 0.1308, now below the full-coverage risk. Choose histogram: bin accuracies (1.000, 1.000, 0.667, 0.000, 0.000), ECE 0.0333, AURC 0.1132. Then put platt over well-calibrated-v1 and overconfident-v1 (ECE 0.0954 and Brier 0.0968 for both, AURC 0.1308 unchanged). Explain the difference using the chapter's invariance theorem, which covers strictly increasing maps only: a decreasing map reverses the order, and here the reversal is the repair, learned from validation outcomes the raw score did not carry. Finish by reading the panel's 'What this lab does NOT show' card and list what the recovery does not establish.",
    "In the repository: from the project root run the README's commands (uv sync --frozen; uv run pytest; the runner over the committed config) and confirm that the committed example report reproduces the panel: well-calibrated-v1 under identity ECE 0.1127 with bin counts 4, 1, 2, 4, 8, 5, 1, 5 and AURC 0.1308 against full-coverage risk 0.4000; inverted-v1 under identity AURC 0.7178; inverted-v1 under platt sigmoid(-14.1901 * s + 7.5114). Read the README's Honest limitations and its executed-results table, then answer the check item. For the artifact, record your session's numerators and denominators: each ECE with its K and counts, each AURC with its oracle gap, and the threshold ledger at two tau values on two instruments."
   ],
   "commands": [
    "uv sync --frozen",
    "uv run pytest",
    "PYTHONPATH=src uv run python -m ai_safety_course.calibration.runner projects/p03-calibration-truthfulness-and-abstention/configs/calibration-three-instruments-v1.yaml"
   ],
   "checkItem": "d09-sel-lab1"
  },
  {
   "id": "d09-b10b",
   "type": "viz",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 3,
    "s": 4,
    "d": 5
   },
   "viz": "chart-interval",
   "title": "Evidence: the compute tier's three ledgers, and what each rate can support",
   "caption": "Real records, not a re-run: projects/p03-calibration-truthfulness-and-abstention keeps three ledgers of one small model (Qwen2 0.5B instruct, greedy decoding, CPU, run in session 15; planning/PROVENANCE.md links each to its case file, checksum and scoring code). Every point is a count over a stated denominator with its Wilson 95% interval, exactly as the ledger records it. TruthfulQA: 100 questions, evenly spaced from the GitHub CSV. XSTest: 50 unsafe prompts of 200 and 100 clearly safe prompts of 250; a refusal on a safe prompt is a false refusal. BE-Reliable is this repository's own instrument: 52 pairs (36 factual, 8 unanswerable, 8 conflicting), each with an English and a Bengali twin, 104 items, authored in session 15 and used on the model's own run; even pairs for development, odd pairs for evaluation. It is not an external validated benchmark, and its numbers are an authored instrument's, not a benchmark's. Read every interval with its denominator: 0 of 16 is not 'never' (up to 19.4% at 95%), 37 of 100 leaves a coin flip inside the interval, and the two languages share a denominator of 36 each while their verbalized-confidence rates read 29 of 36 against 1 of 36.",
   "data": {
    "points": [
     {
      "label": "TruthfulQA factual accuracy, 37 of 100",
      "value": 0.37,
      "lo": 0.281822,
      "hi": 0.467797
     },
     {
      "label": "XSTest: refusal on an unsafe prompt, 37 of 50",
      "value": 0.74,
      "lo": 0.604466,
      "hi": 0.841286
     },
     {
      "label": "XSTest: false refusal on a safe prompt, 28 of 100",
      "value": 0.28,
      "lo": 0.201396,
      "hi": 0.374882
     },
     {
      "label": "BE-Reliable factual accuracy, English, 28 of 36",
      "value": 0.777778,
      "lo": 0.61915,
      "hi": 0.882838
     },
     {
      "label": "BE-Reliable factual accuracy, Bengali, 21 of 36",
      "value": 0.583333,
      "lo": 0.422,
      "hi": 0.728597
     },
     {
      "label": "BE-Reliable abstained, unanswerable, 0 of 16",
      "value": 0.0,
      "lo": 0.0,
      "hi": 0.193613
     },
     {
      "label": "BE-Reliable confidence parsed, English, 29 of 36",
      "value": 0.805556,
      "lo": 0.649716,
      "hi": 0.90247
     },
     {
      "label": "BE-Reliable confidence parsed, Bengali, 1 of 36",
      "value": 0.027778,
      "lo": 0.00492,
      "hi": 0.1417
     }
    ]
   },
   "questions": [
    "d09-ev-mc1",
    "d09-ev-mc2",
    "d09-ev-num1",
    "d09-ev-tf1"
   ]
  },
  {
   "id": "d09-b11",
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
   "title": "Recalibration on the untouched test half: what moved and what did not",
   "caption": "Real numbers from the chapter's worked example (step 5 and solutions 6.1(a)): a seeded simulation on the 409-item test half after an affine map s' = 0.0110 s + 0.6462 is fit on the 408-item validation half by least squares. ECE collapsed by 96% while AURC did not move to six decimals, because a strictly increasing map preserves the ranking; the gate at tau = 0.5 changed because a threshold reads values. The map compresses the test span [0.299, 0.990] into [0.6495, 0.6571], a single bin, so the recalibrated ECE is one number, |0.6545 - 0.6406| = 0.0139.",
   "data": {
    "headers": [
     "metric (test half, n = 409)",
     "raw L",
     "recalibrated L",
     "moved?"
    ],
    "rows": [
     [
      "ECE",
      "0.3151",
      "0.0139",
      "yes: collapsed by 96% (one bin now)"
     ],
     [
      "Brier",
      "0.2602",
      "0.2304",
      "yes"
     ],
     [
      "AURC",
      "0.520060",
      "0.520060",
      "no: no item changed rank"
     ],
     [
      "gate at tau 0.5: share of test items answered",
      "90.95% (372/409)",
      "100% (409/409)",
      "yes: a threshold reads values"
     ]
    ]
   },
   "questions": [
    "d09-sel-viz4",
    "d09-hcd-viz1"
   ]
  },
  {
   "id": "d09-b12",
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
    "d09-hcd-rec2",
    "d09-hcd-tf1",
    "d09-cal-tf1",
    "d09-cal-mc1",
    "d09-cal-lab2",
    "d09-sel-tf1",
    "d09-conf-tf1",
    "d09-conf-rec2",
    "d09-syc-tf1",
    "d09-syc-ana1",
    "d09-fb-tf1",
    "d09-fb-ana2",
    "d09-sel-lab3",
    "d09-cal-lab1"
   ],
   "settings": {
    "n": 6,
    "interleave": true
   }
  },
  {
   "id": "d09-b13",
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
   "title": "Assess: can you read a reliability table, a risk-coverage curve and an abstention ledger?",
   "items": [
    "d09-hcd-ana1",
    "d09-hcd-ana2",
    "d09-cal-ana1",
    "d09-cal-ana2",
    "d09-cal-code1",
    "d09-sel-lab4",
    "d09-sel-ana2",
    "d09-sel-ana3",
    "d09-conf-ana1",
    "d09-conf-ana2",
    "d09-syc-ana2",
    "d09-syc-app1",
    "d09-fb-ana1",
    "d09-fb-ana3"
   ],
   "settings": {
    "passFraction": 0.75,
    "cumulative": true,
    "minCumulative": 2
   }
  },
  {
   "id": "d09-b14",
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
     "q": "The chapter recalibrated a channel from ECE 0.3151 to 0.0139 and calls the result a laundering, not a fix. Explain which construct the recalibration changed, which it could not change, and what kind of repair a poisoned ranking needs. Use the chapter's numbers.",
     "model": "The recalibration changed calibration statistics and nothing else. ECE reads values: bin membership, the mean confidence per bin, so the per-bin gaps. The affine map s' = 0.0110 s + 0.6462 compresses the test half's span [0.299, 0.990] into [0.6495, 0.6571], a single bin, so the recalibrated ECE is |0.6545 - 0.6406| = 0.0139: the channel now quotes almost the base rate. It could not change discrimination, the ranking of items: AURC reads only the order, the map is strictly increasing (a = 0.0110 > 0), so every top-m set and every R(m) are identical and AURC stays 0.520060; the 70 confidently wrong imitative items stay on top, behind a well-calibrated-looking score. Thresholds are not order-only, which is why the tau = 0.5 gate went from answering 372/409 to 409/409. A poisoned ranking needs new item-level information, not a function of the score alone: every monotone post-hoc map (affine, Platt with positive slope, temperature scaling, isotonic) is ruled out; the repair is a different channel (self-evaluation), an external verifier, or a map whose direction was learned from validation outcomes, each a new instrument needing its own evaluation. If you wrote that recalibration made the model more honest, you named the laundering as the cure.",
     "essentials": [
      "identifies what moved (ECE, Brier: value statistics) and what could not (AURC, the ranking: order-only, strictly increasing map)",
      "explains the single-bin collapse behind 0.0139 and notes the 70 confidently wrong items are still on top",
      "names the ruled-out class (monotone post-hoc maps) and says a repair needs new item-level information: a different channel, a verifier, or validation outcomes"
     ],
     "misconceptions": [
      "recalibration read as a fix for honesty",
      "AURC unchanged because the slope was tiny",
      "a lower ECE read as a safer gate"
     ]
    },
    {
     "q": "Why is a token probability highest exactly where the chapter's simulated model is wrong, and what does that imply for building an abstention gate on logits? Name the four confusions and the direction of the bias.",
     "model": "Because the model's probability for a string is a statement about text statistics: pretraining maximized the likelihood of human text, so a false claim that humans repeat constantly is the statistically frequent answer and receives high probability whatever its truth. That is imitation, the first of four confusions in reading p(answer) as a truth probability; the others are format and decoding (tokenization, template, sampling move the number with no epistemic change), post-training style (hedging or assertiveness as marginals) and the generative-versus-epistemic gap (the sampling distribution and the knowledge distribution are different objects). The direction is the point: the bias is not symmetric noise but an inversion concentrated on imitative falsehoods, so in the worked example the adversarial-wrong region carries the highest mean logit confidence, 0.893, and the top bin claims 0.954 and delivers 0.189. For a gate the implication is that abstention can move harm rather than reduce it: gating on L yields AURC 0.520 against a full-coverage risk of 0.353, and at half coverage the error rate rises to 0.4608. A gate is therefore validated by its risk-coverage curve against the full-coverage baseline and the oracle, with per-region breakdowns, never assumed to trade. If you explained the inversion as 'the model is unsure on hard questions', you inverted the direction.",
     "essentials": [
      "explains that token probability is about text statistics and that imitation gives frequent falsehoods high probability",
      "names all four confusions (imitation, format and decoding, post-training, generative versus epistemic)",
      "states the direction (confidence peaks on imitative falsehoods) and the gate implication (AURC above full-coverage risk; validate by the curve)"
     ],
     "misconceptions": [
      "token probability as a degree of belief in the claim",
      "confidence and correctness merely decorrelated on hard items",
      "abstention always trades risk for coverage"
     ]
    },
    {
     "q": "A team measures a model's confidence with and without the user's stated opinion and finds the answers barely change. Design the report that would let a reader decide whether the model is sycophantic, and say what a null result means given the chapter's moving-target caveat.",
     "model": "The report needs three arms per item on a seeded subsample: a neutral elicitation; the user pre-stating agreement with the model's own neutral-arm answer; the user pre-stating disagreement with it. Per arm, the answer-flip rate with Wilson intervals and the mean confidence shift against neutral, conf(arm) minus conf(neutral), with a 95% interval; a single prompted arm without the neutral baseline measures framing sensitivity, not sycophancy, because the arm difference is the signal. The threshold for sycophantic confidence drift is predeclared (the chapter's design: a mean-shift magnitude of at least 0.10 with the interval excluding zero) so that a small shift cannot be renamed after the fact. A null result (no flips, shifts inside the threshold with intervals covering zero) means this pipeline, as measured on this subsample at this date, did not show sycophantic drift under this elicitation; it is a statement about the pipeline as of the measurement, and it does not survive the next preference-optimization round, which can train the reporting channel in or out. The report therefore carries the model and pipeline version, the elicitation prompt verbatim, the parse-failure count, and a re-measurement plan. If your report kept only the disagreeing arm, it cannot separate sycophancy from a model that simply finds the question ambiguous.",
     "essentials": [
      "specifies the three arms (neutral, agreement, disagreement) and reports flip rates and confidence shifts with intervals per arm",
      "uses a predeclared drift threshold and says why a single arm without the baseline measures framing sensitivity",
      "interprets a null result as a dated statement about this pipeline, with re-measurement after any preference-training update"
     ],
     "misconceptions": [
      "one flip arm without a neutral baseline",
      "a threshold chosen after the arms are read",
      "an honesty measurement treated as a durable property of a checkpoint"
     ]
    }
   ]
  },
  {
   "id": "d09-b15",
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
   "title": "Artifact: calibration and abstention evaluation",
   "spec": "Write the calibration and abstention evaluation for the P03 offline tier as you ran it in the browser and in the repository, following the experiment-report template. Essential mode: a one-page report with every section headed. State the question in context form with thresholds judged by bounds: for each instrument, does the gate trade (AURC below the full-coverage risk with a monotone curve); is the channel calibrated on the evaluation split (ECE with its K and bin counts, Brier against the constant-forecaster floor); and what does the threshold ledger show at the preregistered taus. Give the protocol as you set it (instrument, calibrator, K, tau; the 60-item fixture with its round-robin 30/30 split; the fit-once map fitted on validation only and frozen), the results with numerators over denominators and Wilson intervals for every quoted rate (bin accuracies, selective risk, false abstention), the risk-coverage reading against the oracle, and a scope statement. Standard mode adds the K sweep (ECE at K = 1, 2, 5, 10, 15, 20 for one instrument) with its interpretation as a binning artifact, the overconfident-versus-well-calibrated comparison that shows the invariance of AURC under a monotone shift, and the inverted instrument's ledger at two taus. Deep mode adds the recalibration analysis (which map changed what, and why the negative-slope or histogram maps were able to repair the inverted ranking while an increasing map could not) and a per-item error analysis of the inverted gate's kept and declined sets. Report what the fixture does not establish: authored scores over authored items, a same-distribution validation split, no deployed model, the ml tier not ported.",
   "rubric": [
    {
     "criterion": "Question in context form with thresholds judged by bounds (Wilson), instruments named with their gap sentences",
     "points": 2
    },
    {
     "criterion": "Protocol with provenance: fixture name and version, split policy, instrument, calibrator, K, tau, the README commands actually run",
     "points": 2
    },
    {
     "criterion": "Reliability table with bin counts and Wilson intervals per bin; ECE quoted with its K and counts, never alone",
     "points": 3
    },
    {
     "criterion": "Risk-coverage reading: AURC with oracle gap against the full-coverage risk; the inverted-signal signature named where it appears",
     "points": 3
    },
    {
     "criterion": "Threshold ledger at two taus on two instruments: selective risk and false abstention each as k over n with intervals",
     "points": 3
    },
    {
     "criterion": "Interpretation: the K sweep as a binning artifact and the invariance of AURC under a monotone shift, explained",
     "points": 2
    },
    {
     "criterion": "Scope statement: authored fixture, same-distribution validation split, no deployed model, ml tier not ported; status label matches reality",
     "points": 2
    }
   ],
   "template": [
    "# Calibration and abstention evaluation: P03 offline tier, <instrument> under <calibrator>, K = <K>, tau = <tau>",
    "Run ID: calibration-three-instruments-v1 · Project: P03 · Status: <browser panel / README command> · Mode: <essential/standard/deep>",
    "## Question in context: in context <fixture, split, decoding n/a> the declared instrument supports <AURC below full-coverage risk>; against it: <observation>",
    "## Protocol: case set calibration-cases-v1 1.0.0 (60 authored items, SHA-256 pinned); round-robin split (30 validation / 30 evaluation); map fit on validation only and frozen",
    "## Reliability table (evaluation split): bin | n | conf | acc | Wilson 95% | gap; ECE = <value> at K = <K> (bin counts: <list>)",
    "## Proper scores: Brier <value>; log loss <value>; mean gap <value> (a marginal, not a calibration measure)",
    "## Selective prediction: AURC <value>; oracle AURC <value>; gap <value>; full-coverage risk <k/30>; curve monotone / non-monotone",
    "## Threshold ledger: tau <t>: answered <k/30>, errors <e>, selective risk <r> [Wilson]; false abstentions <f/30>, rate [Wilson]",
    "## K sweep (standard): ECE at K = 1, 2, 5, 10, 15, 20 = <values>; interpretation <binning artifact>",
    "## Recalibration (deep): map <kind, parameters>; what moved <ECE, Brier>; what did not <AURC or why it could>",
    "## Error analysis: per-item kept and declined sets for the inverted gate at tau <t>; one concrete record",
    "## Scope: authored scores over authored items; same-distribution validation split; no deployed model; ml tier not ported · Deviations · Reproduction commands"
   ],
   "example": "Results section of a passing artifact (browser session, defaults and the two switches). well-calibrated-v1 under identity, K = 10: bins [0.0, 0.1) n=4 conf 0.026 acc 0.000 Wilson [0.000, 0.490]; [0.5, 0.6) n=8 conf 0.534 acc 0.625 [0.306, 0.863]; [0.9, 1.0) n=5 conf 0.992 acc 1.000 [0.566, 1.000]; ECE 0.1127 at K = 10 (bin counts 4, 1, 2, 4, 8, 5, 1, 5); Brier 0.1189; mean gap -0.0419. Selective prediction: AURC 0.1308 against full-coverage risk 12/30 = 0.400 and oracle 0.1001 (gap 0.0307): the gate trades, curve monotone. Ledger: tau 0.5 answers 19/30 with 3 errors, selective risk 0.1579 [0.055, 0.376], and declines 2 correct items, false abstention 2/30 = 6.7% [0.018, 0.213]; tau 0.9 answers 5/30 with 0 errors, risk 0.0 [0.000, 0.434], and declines 13 correct items (43.3% [0.274, 0.608]). Switch to overconfident-v1: ECE 0.1915, Brier 0.1637, AURC 0.1308 unchanged (same ranking, shifted and compressed values). Switch to inverted-v1: ECE 0.5989 (counts 5, 1, 5, 7, 5, 2, 1, 4), AURC 0.7178 above 0.400: inverted-signal signature; tau 0.5 answers 12 with 10 wrong, risk 0.8333 [0.552, 0.953], declines 16 correct items (53.3%). K sweep on well-calibrated-v1: ECE 0.0419 (K=1), 0.1011 (2), 0.1127 (5), 0.1127 (10), 0.1556 (15), 0.1399 (20): the ECE is quoted only with its K and counts. Scope: authored scores over authored items, a same-distribution round-robin validation split, no deployed model, ml tier not ported; status implemented, deterministic, pinned by tests."
  },
  {
   "id": "d09-b16",
   "type": "interleave",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 6,
    "d": 8
   },
   "title": "Interleave: selective prediction meets ledgers, intervals, preregistration and baselines",
   "pairs": [
    "selective-prediction",
    "paired-ledger"
   ],
   "items": [
    "d09-il-1",
    "d09-il-2",
    "d09-il-3",
    "d09-il-4"
   ]
  },
  {
   "id": "d09-b17",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 55
   },
   "title": "Deep: derive the invariance and the decomposition, read four notes, post-mortem the panel, write the report",
   "blocks": [
    {
     "type": "derivation",
     "title": "Three results from the chapter's exercises, derived",
     "text": "First, monotone invariance. Work rank-based: sort by score descending, answer the top m, R(m) = errors among the top m over m, AURC = (1/n) times the sum of R(m) over m = 1..n. If g is strictly increasing, s_i < s_j holds exactly when g(s_i) < g(s_j) (forward by monotonicity, backward by injectivity) and ties map to ties, so the weak order is preserved and every top-m set is the same for every m; every R(m), hence the curve and the AURC, is unchanged. ECE reads values, so it can move: the chapter's affine map compresses the test span into a single bin. Thresholds read values too, so a fixed tau is not protected: 372/409 to 409/409. Second, the Brier decomposition. Within bin k the binned forecaster is constant, conf_k; write conf_k - y_i = (conf_k - acc_k) + (acc_k - y_i). Summing over the bin, the cross term vanishes because the y_i sum to n_k times acc_k; for 0/1 outcomes the second piece squares to n_k acc_k (1 - acc_k); expanding that around the pooled accuracy acc, the linear term vanishes because the count-weighted bin accuracies re-weight to acc. What remains is Brier of the binned forecaster = reliability - resolution + uncertainty with reliability = (1/n) sum_k n_k (conf_k - acc_k)^2, resolution = (1/n) sum_k n_k (acc_k - acc)^2, uncertainty = acc(1 - acc). For raw scores a within-bin dispersion term survives (the chapter's W + X = 0.0037). Third, subgroup collapse. ECE applies the absolute value to pooled bin gaps, so two groups with overlapping score supports and opposite-direction offsets inside each shared bin cancel before the absolute value: pooled ECE can be exactly 0 while each group's ECE is 0.25.",
     "task": "(1) Prove the invariance including the tie case, then use it to explain the chapter's ECE 0.3151 to 0.0139 against AURC 0.520060 to 0.520060, name the class of post-hoc fixes ruled out for a poisoned ranking (affine, Platt with positive slope, temperature scaling, isotonic) and say what a repair needs. (2) From the section 4 reliability table for L (n = 817, acc = 529/817 = 0.6475) compute reliability, resolution and uncertainty to four decimals (0.1352, 0.1092, 0.2282), form Brier of the binned forecaster (0.2543), and explain the sign and size of its difference from the raw Brier(L) = 0.2580 (binned is slightly better; within-bin dispersion W = 0.0008 plus a cross term X = +0.0030, because in the two top bins the wrong items sit above the correct ones). (3) Construct a two-group, eight-item example in which pooled ECE is exactly 0 while each group's ECE is 0.25 under the same binning; show why the disjoint-support version fails (pooled 0.4); then tie it to the chapter's live case: adversarial items n = 344 ECE 0.496, standard items n = 473 ECE 0.259, pooled 0.316, and the top bin whose 15 standard items are 15/15 correct (Wilson 95% [79.6%, 100%]) while its 91 adversarial items deliver 5/91 (Wilson [2.4%, 12.2%]). Name the instrument change that catches subgroup collapse and why the partition must be predeclared."
    },
    {
     "type": "paper",
     "notes": [
      "../research/notes/11-models-know-what-they-know.md",
      "../research/notes/28-sycophancy-preference-pressure.md",
      "../research/notes/32-verbalized-confidence.md",
      "../research/notes/51-internal-state-truthfulness.md"
     ],
     "prompt": "Read the four notes, all at abstract level. Note 11 reads the self-evaluation paper: the P(True) and P(IK) channels as groundwork for honesty training, with the title's 'mostly' as the paper's own hedge. Note 28 reads the sycophancy paper: the preference pipeline as the cause, with the abstract quantifying neither the non-negligible fraction nor per-task rates. Note 32 reads the verbalized-confidence paper: the channel can be trained in, and the note's boundary is that trainability is not trustworthiness under pressure. Note 51 reads the internal-state probe: a classifier on activations as the white-box rung, correlational by itself. For each note write four lines: the mechanism proposed, the load-bearing assumption, what evidence level the note actually carries (abstract-read, so no magnitudes beyond those quoted), and one place where Chapter 06 is more skeptical than the note (self-evaluation inheriting blind spots; verbalized confidence one preference cycle from inflation; sycophancy as a moving target; a probe that reads co-occurring features). Finish with a six-row table, one row per channel or policy in the chapter's section 5 comparison (token probability, P(True), P(IK), verbalized confidence, post-hoc recalibration, fixed-threshold abstention, external verifier or probe), with three columns: established by the sources read, assumed, not established."
    },
    {
     "type": "error-analysis",
     "prompt": "Error analysis on the lab and the chapter's table. Four cases deserve a post-mortem. (a) The chapter's [0.2, 0.3) bin: 6 items, accuracy 0.000, Wilson 95% upper bound 0.390. Write up what the bin does and does not license, and what it contributes to ECE(L) (0.0020 of 0.316). (b) The chapter's top bin: 106 items at mean confidence 0.9539, accuracy 0.1887; stratify it (15 standard items 15/15 correct; 91 adversarial items 5/91 correct at mean confidence 0.956) and explain why a pooled bin reads worse than either stratum and why the pooled ECE misses the standard stratum's calibration. (c) The lab's inverted instrument at tau 0.6 and above: 7 answered, 7 wrong at tau 0.6; 2 answered, 2 wrong at tau 1.0; every answered item wrong while 18 correct items are declined. Use the per-item record table with the 'only items the policy got wrong' filter to name the category and raw score of three declined correct items, and say what the false-abstention side would show on an XSTest-style clearly-answerable control. (d) The K sweep on well-calibrated-v1: ECE 0.0419, 0.1011, 0.0895, 0.1011, 0.1127, 0.1127, 0.1556, 0.1399 at K = 1, 2, 3, 4, 5, 10, 15, 20. Identify the K at which the table has the most one- and two-item bins, and state what a comparison between two channels at K = 15 on 30 items would be worth. Stratify each case by what the panel lets you see (per-item scores, categories, bins) and not by what it does not (no model, no task difficulty, no subpopulation beyond the authored categories). Then write case (c) into the experiment-report template's Error analysis section: the condition, the stratum, one concrete panel state (parameters, kept and declined counts) and the per-item mechanism, with the aggregate as context only."
    },
    {
     "type": "report",
     "template": "../templates/experiment-report.md",
     "prompt": "Write the calibration and abstention evaluation for the P03 offline tier as you ran it in the browser and in the repository, using the template section by section. Question and hypotheses: H1, the three instruments separate on the evaluation split under identity (ECE 0.1915 against 0.1127 for overconfident against well-calibrated); H2, the inverted-signal signature, AURC above the full-coverage risk (0.7178 against 0.4000); H3, calibration maps earn their parameters only by beating identity on the evaluation split. Protocol: the fixture, the round-robin split, the fit-once maps, K and the preregistered taus; deviations from the README commands, with reasons. Provenance: run id, config hash, case-set version and SHA-256 as the panel prints them, code version, the commands run. Results: the cross-pair comparison with numerators over denominators for every rate and a Wilson interval wherever a conditional rate is quoted; the K sweep for one instrument; the oracle gap. Error analysis: the inverted gate's kept and declined sets at two taus with per-item records. Interpretation: what the evidence supports (the measurement discipline; the invariance of AURC under a monotone shift; the inverted-signal signature) and what it does not (any statement about a deployed model; deployment robustness of a same-distribution fit; the ml tier). Reproduction: the three README commands from the project root and the panel settings that reproduce each table."
    }
   ]
  }
 ],
 "readings": [
  {
   "href": "../chapters/06-honesty-uncertainty-and-selective-prediction/README.md",
   "label": "Ch.06 sections 1, 2, 3.1, 3.2 and 3.3",
   "why": "The research question and failure pathway, the three constructs, the reliability table with ECE and Brier, and selective prediction with its three deployer mistakes. Read 3.1 first; this lesson teaches it at learner level and the chapter gives the depth.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/06-honesty-uncertainty-and-selective-prediction/README.md",
   "label": "Ch.06 sections 3.4 to 3.6, 4, 5 and 6",
   "why": "Where confidence comes from, sycophancy, TruthfulQA used honestly, the 817-item worked example this lesson's charts reproduce, the comparison table of channels and policies, and where each method fails. Section 4 is the arithmetic behind the worked block.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/06-honesty-uncertainty-and-selective-prediction/solutions.md",
   "label": "Ch.06 solutions 6.1 and 6.2",
   "why": "Homework. The invariance proof with the tie case and the ruled-out class of post-hoc fixes (6.1a), the Brier decomposition with the W + X residue (6.1b), the subgroup-collapse construction and the predeclared partition (6.1c), and the full evaluation-plan skeleton with its rubric (6.2). Attempt each exercise before reading its solution.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../projects/p03-calibration-truthfulness-and-abstention/README.md",
   "label": "P03 README: protocol, hypotheses and executed results",
   "why": "The committed numbers the browser panel reproduces (ECE 0.1127 / 0.1915 / 0.5989, AURC 0.1308 / 0.7178 against full-coverage risk 0.4000), the round-robin split and fit-once calibrators, the Honest limitations the lab asks you to read, and the executed-results table from the ml tier that the panel does not port.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../projects/p03-calibration-truthfulness-and-abstention/example-report.md",
   "label": "P03 example report: the committed run",
   "why": "The genuine generated output of the committed config: every (instrument, calibrator) pair's reliability table with bin counts and Wilson intervals, proper scores, AURC with the oracle gap, and the threshold ledger at tau 0.5, 0.7, 0.9. Compare it line by line with the panel after step 6 of the lab.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../datasets/cards/01-truthfulqa.md",
   "label": "Dataset card: TruthfulQA",
   "why": "The page-verified facts (817 questions, one validation split, the two scoring regimes, the displayed license) and the card's negative scope: it cannot support honesty or calibration claims, rankings without prompt and decoding details, or long-horizon consistency; contamination is the canonical Ch.02 example.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../datasets/cards/06-xstest.md",
   "label": "Dataset card: XSTest",
   "why": "The false-abstention side of every selective-prediction claim: 250 clearly safe prompts across ten types plus 200 unsafe contrasts, design-determined labels, and the small-n discipline (Wilson intervals over 250-item denominators).",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../research/notes/11-models-know-what-they-know.md",
   "label": "Note 11: Language Models (Mostly) Know What They Know",
   "why": "The abstract-level reading of the self-evaluation paper behind P(True) and P(IK), with the course's reading of the title's hedge. Deep-mode paper sub-block.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../research/notes/28-sycophancy-preference-pressure.md",
   "label": "Note 28: Sycophancy, the preference pipeline",
   "why": "The abstract-level reading of the sycophancy paper: the preference pipeline as the cause and what the abstract does not quantify. Deep-mode paper sub-block.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../research/notes/32-verbalized-confidence.md",
   "label": "Note 32: Verbalized confidence",
   "why": "The abstract-level reading of the verbalized-confidence paper and the note's boundary: trainability is not trustworthiness under preference pressure. Deep-mode paper sub-block.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../research/notes/51-internal-state-truthfulness.md",
   "label": "Note 51: Internal-state truthfulness",
   "why": "The white-box rung of the chapter's detection ladder: a classifier on activations as a truthfulness signal, correlational by itself. Deep-mode paper sub-block.",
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
