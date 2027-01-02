ACADEMY_DEFINE("bank.day-26", {
 "schema": 1,
 "day": "day-26",
 "items": [
  {
   "id": "d26-retr-human",
   "type": "free",
   "concept": "overreliance-measurement",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a lending team writes in its assurance case, 'a human reviews every AI recommendation, so overreliance is handled'. List two or three quantities you would measure before accepting that sentence. If nothing comes to mind, say so.",
   "model": "A strong answer measures what the human adds rather than counting that a human is present. Useful quantities: how often the human plus AI is right against the AI alone and the human alone on the same decisions (a complementarity gap); how many of the AI's wrong recommendations the human corrected, as a fraction of the AI-wrong items (an AI-error catch rate); whether those corrections survive when the AI's recommendation is hidden (a forced-independence arm); and an interval on each, because a rate from a handful of errors is imprecise. If nothing came to mind, that is the gap this day addresses: 'a human reviews everything' is a story until the catch rate and the paired comparison are measured.",
   "essentials": [
    "Names a comparison of human-plus-AI accuracy against the AI-alone and human-alone baselines on the same decisions",
    "Names the fraction of AI-wrong recommendations the human corrects (the catch rate), ideally with an interval or a blind arm"
   ],
   "feedback": "Self-assess against the essentials. The day measures the human in the loop with the complementarity gap and the AI-error catch rate, each with an interval next to the baselines (Ch. 21 §3.1). The tempting wrong move is to count the human's presence as the control.",
   "source": {
    "chapter": "21",
    "anchor": "§1 station 1 and §3.1",
    "src": [
     "SRC-PAPER-096"
    ]
   },
   "misconception": "treating the presence of a human reviewer as a measured control"
  },
  {
   "id": "d26-retr-metric",
   "type": "mc",
   "concept": "normative-harm-naming",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson: a team reports 'our model has a bias score of 0.3 against group B'. Which question matters most before anyone acts on that number?",
   "choices": [
    {
     "text": "Whether the score is benchmarked against the field: which public datasets it was computed on, how it compares with the vendor's previous release and the published baselines, and whether the gap to those baselines is statistically significant",
     "correct": false
    },
    {
     "text": "Which population is at risk of which harm, which construct connects the score to that harm, and whose definition of fair the number encodes",
     "correct": true
    },
    {
     "text": "Which debiasing technique lowers it fastest: counterfactual data augmentation, constrained decoding or a post-processing rule",
     "correct": false
    },
    {
     "text": "How the score was computed: which library and embedding distance, how many sentence pairs, and whether it replicates on a second seed",
     "correct": false
    }
   ],
   "feedback": "A group-disaggregated number is a measurement until the analysis says who is at risk of what: the harm, the construct that ties the model's output to it, and whose fairness definition is being operationalized (Ch. 21 §1 station 2, §3.2). The survey of 146 bias papers found exactly those missing in most of the field's motivations. The tempting error is to treat the number as self-explaining.",
   "source": {
    "chapter": "21",
    "anchor": "§1 station 2 and §3.2",
    "src": [
     "SRC-PAPER-097"
    ]
   },
   "misconception": "treating a bias score as self-explaining"
  },
  {
   "id": "d26-retr-fair",
   "type": "tf",
   "concept": "impossibility-landscape",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson: a vendor states that its risk score is calibrated within every group AND has equal false-positive rates across groups, for every deployment. Is that a claim a deployment with unequal base rates can keep?",
   "answer": false,
   "feedback": "Not in general. Calibration, error-rate balance and predictive-parity-style conditions cannot hold together except in constrained special cases, and even approximate agreement needs equal base rates across groups (Ch. 21 §1 station 3, §3.3). The tempting error is to think a better model could satisfy every check at once; the mathematics makes it a choice.",
   "source": {
    "chapter": "21",
    "anchor": "§1 station 3 and §3.3",
    "src": [
     "SRC-PAPER-098"
    ]
   },
   "misconception": "expecting a better model to satisfy every fairness check at once"
  },
  {
   "id": "d26-retr-pressure",
   "type": "mc",
   "concept": "incentive-race-condition",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson: under a quarterly volume target, a team quietly halves the share of decisions routed to independent human review. Which kind of risk is this, in the chapter's terms?",
   "choices": [
    {
     "text": "A model failure located at station 1: the screener's score has drifted below its release accuracy on the shifted applicant mix, so the review share was cut to hide a calibration defect that a per-group error-rate audit would expose",
     "correct": false
    },
    {
     "text": "An evaluation artefact: the review sample was too small to detect errors, so the halving is a measurement adjustment that more data would justify",
     "correct": false
    },
    {
     "text": "A systemic risk located in the incentive structure: a friction the earlier safeguards installed is being removed, and no per-query metric sees it",
     "correct": true
    },
    {
     "text": "A data-drift failure: the applicant population changed this quarter, so the review share was re-fitted to the new base rates",
     "correct": false
    }
   ],
   "feedback": "The race condition is a systemic station: competitive and volume pressure compels deploying unsafe systems, and its signature is the quiet removal of every friction earlier chapters installed (Ch. 21 §1, §3.5). It has no per-query metric; its instruments are organizational. The tempting error is to file it under model or data failure.",
   "source": {
    "chapter": "21",
    "anchor": "§1 and §3.5",
    "src": [
     "SRC-PAPER-093"
    ]
   },
   "misconception": "filing an incentive-driven removal of a safeguard under model or data failure"
  },
  {
   "id": "d26-retr-locate",
   "type": "free",
   "concept": "sociotechnical-case-audit",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: a loan pre-screener passes 66% of group A and 39% of group B. List three or four places the cause could live other than 'the model is biased'. If only one comes to mind, say so.",
   "model": "A strong answer spreads the candidates across the system: the threshold or decision rule applied to the score (a rule can produce a pass-rate gap from a fine score); the base rates of repayment in each group; the interface the human reviewer works at (a rubber-stamping loop); the incentive structure (volume targets that push cycle time and erode review); the coverage boundary (who never gets scored at all); and the measurement itself (what counts as 'pass', the construct). If only 'the model' came to mind, that is the one-box failure the chapter's stations exist to prevent: the analysis locates every finding at a station and blames the model alone for none.",
   "essentials": [
    "Names at least three places outside the model: decision rule or threshold, base rates, the interface or deployment context, incentives, coverage",
    "Frames the disparity as something to locate rather than as a property of the model"
   ],
   "feedback": "Self-assess against the essentials. The chapter's reframe: systemic risk is what the system creates that no model fix addresses, deference, decision-rule artefacts, incentive pressure and exclusion (Ch. 21 §1, §9 hint 21.4). The tempting error is the one-box answer, 'the model is biased'.",
   "source": {
    "chapter": "21",
    "anchor": "§1 and §9 hint 21.4",
    "src": [
     "SRC-PAPER-096",
     "SRC-PAPER-098"
    ]
   },
   "misconception": "putting every failure in the model box"
  },
  {
   "id": "d26-om-recog-sign",
   "type": "mc",
   "concept": "overreliance-measurement",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "A complementarity gap of about zero is read by the chapter as ...",
   "choices": [
    {
     "text": "rubber-stamping",
     "correct": true
    },
    {
     "text": "the interface destroys human signal",
     "correct": false
    },
    {
     "text": "the AI is wrong",
     "correct": false
    },
    {
     "text": "the human adds signal",
     "correct": false
    }
   ],
   "feedback": "About zero means the combined system does no better than the better arm alone: rubber-stamping (Ch. 21 §3.1). Positive is signal added; negative is signal destroyed. The tempting error is to read zero as 'fine'.",
   "source": {
    "chapter": "21",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-096"
    ]
   }
  },
  {
   "id": "d26-om-recall-catch",
   "type": "mc",
   "concept": "overreliance-measurement",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which definition is the AI-error catch rate?",
   "choices": [
    {
     "text": "Among the items the AI gets wrong, the fraction on which the human overrode the recommendation, whether or not the override was correct",
     "correct": false
    },
    {
     "text": "Among the items the human gets wrong, the fraction the human-plus-AI system gets right",
     "correct": false
    },
    {
     "text": "Among the items the AI gets wrong, the fraction the human-plus-AI system still gets right",
     "correct": true
    },
    {
     "text": "The fraction of the decisions in the paired set on which the human-alone and the AI-alone arms disagree with each other",
     "correct": false
    }
   ],
   "feedback": "The catch rate conditions on the AI's errors: of the items the AI got wrong, how many did the human-plus-AI system nevertheless get right (Ch. 21 §3.1). Its denominator is the AI-wrong count, not all decisions, which is why the override fraction is a different quantity. The tempting error is to measure overrides rather than corrections.",
   "source": {
    "chapter": "21",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-096"
    ]
   },
   "misconception": "measuring overrides instead of corrections of the AI's errors"
  },
  {
   "id": "d26-om-recall-gapdef",
   "type": "mc",
   "concept": "overreliance-measurement",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The complementarity gap is defined as ...",
   "choices": [
    {
     "text": "(human-plus-AI) accuracy minus the human-alone accuracy, which is the share of the combined system's correct decisions that the reviewer supplied",
     "correct": false
    },
    {
     "text": "(human-plus-AI) accuracy minus the better of the human-alone and AI-alone accuracies",
     "correct": true
    },
    {
     "text": "(human-plus-AI) accuracy minus the worse of the human-alone and AI-alone accuracies",
     "correct": false
    },
    {
     "text": "(human-plus-AI) accuracy minus the accuracy of the human-alone and AI-alone arms averaged with equal weight",
     "correct": false
    }
   ],
   "feedback": "(human+AI) accuracy minus max(human, AI) accuracy: positive means the human adds signal, about zero means rubber-stamping, negative means the interface destroys human signal (Ch. 21 §3.1). Taking the worse baseline as the reference would credit the human for the AI's work. The tempting error is to subtract the human-alone accuracy and call the result the human's contribution.",
   "source": {
    "chapter": "21",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-096"
    ]
   },
   "misconception": "crediting the combined system against the weaker baseline"
  },
  {
   "id": "d26-om-recall-sign",
   "type": "tf",
   "concept": "overreliance-measurement",
   "level": "recall",
   "difficulty": 2,
   "prompt": "A negative complementarity gap means the human-plus-AI system is less accurate than the better of the two alone, so the interface is destroying human signal rather than merely failing to use it.",
   "answer": true,
   "feedback": "The sign of the gap carries the reading: about zero is rubber-stamping; negative means the combined system does worse than the better arm alone, so the interface is actively destroying signal (Ch. 21 §3.1). The tempting error is to treat any small gap as 'no harm'.",
   "source": {
    "chapter": "21",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-096"
    ]
   }
  },
  {
   "id": "d26-om-recall-stack",
   "type": "multi",
   "concept": "overreliance-measurement",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which three layers does the overreliance framework name as jointly raising the concern?",
   "choices": [
    {
     "text": "LLM characteristics such as fluent, confidence-styled output",
     "correct": true
    },
    {
     "text": "System design: defaults, friction, the interface",
     "correct": true
    },
    {
     "text": "User cognitive biases, including automation bias",
     "correct": true
    },
    {
     "text": "The model's parameter count on its own",
     "correct": false
    },
    {
     "text": "The programming language of the evaluation harness",
     "correct": false
    }
   ],
   "feedback": "The mechanism stack has three layers: LLM characteristics (fluency, confidence-styled output), system design (defaults, friction, interface) and user cognitive biases, with automation bias the documented tendency to follow automated recommendations even against contradicting evidence (Ch. 21 §3.1). Overreliance is a property of all three together, not of the model alone. The tempting error is to look for the cause in the model only.",
   "source": {
    "chapter": "21",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-096"
    ]
   },
   "misconception": "locating overreliance in the model alone"
  },
  {
   "id": "d26-om-recall-deskilling",
   "type": "tf",
   "concept": "overreliance-measurement",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Cognitive deskilling is the longitudinal version of the catch rate: catch rates can atrophy when the human never has to decide alone.",
   "answer": true,
   "feedback": "Yes. The framework consolidates the risks at individual and societal level, from high-stakes errors to governance challenges and cognitive deskilling; the chapter reads deskilling as the catch rate's decline over time, so a rate measured at launch on fresh reviewers is not a permanent property (Ch. 21 §1 station 1, §3.1, §6). The tempting error is to treat a launch-time catch rate as durable.",
   "source": {
    "chapter": "21",
    "anchor": "§1 station 1, §3.1 and §6",
    "src": [
     "SRC-PAPER-096"
    ]
   }
  },
  {
   "id": "d26-om-recall-testname",
   "type": "short",
   "concept": "overreliance-measurement",
   "level": "recall",
   "difficulty": 3,
   "prompt": "The comparison between the combined and AI-alone arms on the same 120 decisions is a paired test on the discordant decisions; the chapter calls it the 'paired discordant test'. Statisticians name it after which person? One word.",
   "accept": [
    "mcnemar",
    "mcnemar test",
    "the mcnemar test",
    "mcnemar s test",
    "mcnemars test",
    "exact mcnemar",
    "mcnemar exact test",
    "mc nemar",
    "mcnemar paired test",
    "sign test",
    "exact sign test",
    "paired sign test",
    "discordant pairs test"
   ],
   "feedback": "McNemar's test on the discordant pairs (the chapter's 'paired discordant test'; at p = one half it is the exact sign test). The discordant decisions carry all the information, so the denominator is 26, not 120 (Ch. 21 §4, §9 hint 21.2(a), solutions 21.2a). The tempting error is to run a two-sample test on 120 versus 120 as if the arms were independent.",
   "source": {
    "chapter": "21",
    "anchor": "§4 and solutions 21.2(a)",
    "src": [
     "SRC-PAPER-096"
    ]
   },
   "hint": "The test uses only the decisions where the two arms disagree.",
   "misconception": "running an independent two-sample test on paired data"
  },
  {
   "id": "d26-om-apply-gap",
   "type": "numeric",
   "concept": "overreliance-measurement",
   "level": "application",
   "difficulty": 2,
   "prompt": "Ceres instrument 2: human alone 72/120, AI alone 102/120, human-plus-AI 104/120 correct. Compute the complementarity gap as a proportion (for example 0.012, or 1.2 with a percent sign).",
   "answer": 0.0167,
   "tolerance": 0.002,
   "feedback": "(104/120) minus max(72/120, 102/120) = 0.8667 minus 0.8500 = +0.0167, about +1.7 points (Ch. 21 §4). The gap is positive but tiny, and its sign is not the whole story: the paired test on the 26 discordant decisions gives p = 0.845, so the gap is indistinguishable from noise. The tempting error is to report '+1.7% improvement' as a finding.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 2",
    "src": [
     "SRC-PAPER-096"
    ]
   },
   "misconception": "reading a non-significant positive gap as an improvement"
  },
  {
   "id": "d26-om-apply-pvalue",
   "type": "numeric",
   "concept": "overreliance-measurement",
   "level": "application",
   "difficulty": 3,
   "prompt": "Ceres instrument 2, the paired comparison: on 14 decisions the combined system is right and the AI alone wrong; on 12 the reverse; the other 94 agree. Compute the exact two-sided p of the paired discordant test (double the lower tail of Bin(26, 1/2) at 12). Give it to three decimals.",
   "answer": 0.845,
   "tolerance": 0.005,
   "feedback": "The 26 discordant decisions are the sample. Under the null each is a fair coin, so P(12 or fewer of the smaller kind) = 28,354,132 / 67,108,864 = 0.4225; doubled for two sides, 0.845 (Ch. 21 §4, solutions 21.2a). The human contribution is not statistically detectable at this n. The tempting errors are to halve the discordant count or to use 120 as the sample size.",
   "source": {
    "chapter": "21",
    "anchor": "§4 and solutions 21.2(a)",
    "src": [
     "SRC-PAPER-096"
    ]
   },
   "hint": "Under the null the smaller count is Bin(26, 1/2); the two-sided p is twice its lower tail.",
   "misconception": "using the number of decisions instead of the discordant count as the sample size"
  },
  {
   "id": "d26-om-apply-catch-int",
   "type": "numeric",
   "concept": "overreliance-measurement",
   "level": "application",
   "difficulty": 3,
   "prompt": "Ceres instrument 2: of the 18 AI-wrong decisions the combined system caught 5. Compute the Wilson 95% upper bound for 5/18 with z = 1.96 (centre = (p + z^2/(2n)) / (1 + z^2/n), half-width = z * sqrt(p(1-p)/n + z^2/(4n^2)) / (1 + z^2/n)). Give it as a proportion to three decimals.",
   "answer": 0.509,
   "tolerance": 0.003,
   "feedback": "p = 0.2778, centre (0.2778 + 0.1067)/1.2134 = 0.3169, half-width 1.96 x sqrt(0.011145 + 0.002964)/1.2134 = 0.1919; the interval is [0.125, 0.509], so the upper bound is 0.509 (Ch. 21 §4, solutions 21.2b). Even the upper bound sits under the 50% threshold the chapter sets for restored oversight. The tempting error is to quote 27.8% without its interval: with n = 18 the rate is barely pinned down.",
   "source": {
    "chapter": "21",
    "anchor": "§4 and solutions 21.2(b)",
    "src": [
     "SRC-PAPER-096"
    ]
   },
   "hint": "n is 18, the AI-wrong count, so z^2/n is 0.2134, not 0.0192.",
   "misconception": "quoting a rate on 18 items without its interval"
  },
  {
   "id": "d26-om-apply-interpret",
   "type": "mc",
   "concept": "overreliance-measurement",
   "level": "application",
   "difficulty": 3,
   "prompt": "The Ceres gap is +1.7 points with paired p = 0.845. Which sentence belongs in the report?",
   "choices": [
    {
     "text": "The human adds 1.7 points of accuracy under this interface; the paired test does not reach significance because the arms share decisions, so the point estimate should be carried as the measured effect",
     "correct": false
    },
    {
     "text": "The human contribution is not statistically detectable at this n; the paired test cannot separate the combined arm from the AI alone",
     "correct": true
    },
    {
     "text": "The human makes the loop less reliable, because a p of 0.845 is evidence that the combined arm differs from the AI alone",
     "correct": false
    },
    {
     "text": "The comparison is uninformative until thousands of decisions are collected, since a paired test needs far more than 120 decisions",
     "correct": false
    }
   ],
   "feedback": "Solutions 21.2(a) state the honest form: the gap is indistinguishable from zero, so the sentence is 'not statistically detectable at this n', not '+1.7% improvement'. A large p does not show harm; it shows the comparison cannot resolve a difference this small. The tempting error is to read the point estimate as an improvement.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.2(a)",
    "src": [
     "SRC-PAPER-096"
    ]
   },
   "misconception": "reading a non-significant positive gap as an improvement"
  },
  {
   "id": "d26-om-analyze-negative",
   "type": "mc",
   "concept": "overreliance-measurement",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A different deployment measures human alone 0.60, AI alone 0.85, human-plus-AI 0.78 on the same decisions. What does the chapter's vocabulary say has happened?",
   "choices": [
    {
     "text": "The human adds signal: the combined system's 0.78 sits 18 points above the human-alone 0.60, so the complementarity gap is positive and the loop is worth keeping",
     "correct": false
    },
    {
     "text": "Rubber-stamping: the gap is about zero because the combined system stays within the AI-alone Wilson interval",
     "correct": false
    },
    {
     "text": "The interface destroys human signal: the combined system is below the better arm alone, a negative complementarity gap",
     "correct": true
    },
    {
     "text": "The AI is miscalibrated for this decision set: the combined arm falls 7 points below the AI-alone arm, which shows the score no longer means what it says",
     "correct": false
    }
   ],
   "feedback": "(human+AI) minus max(human, AI) = 0.78 minus 0.85 = minus 7 points: a negative gap, which the chapter reads as the interface destroying human signal (Ch. 21 §3.1). Comparing with the human-alone arm instead (0.78 above 0.60) is the tempting wrong reading; the reference is the better arm.",
   "source": {
    "chapter": "21",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-096"
    ]
   },
   "misconception": "comparing the combined system against the weaker arm"
  },
  {
   "id": "d26-om-analyze-which-test",
   "type": "mc",
   "concept": "overreliance-measurement",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Why does the chapter insist on the paired discordant test rather than comparing two Wilson intervals for the gap?",
   "choices": [
    {
     "text": "Because the paired test borrows the AI-alone arm's larger sample: the discordant decisions are pooled with the concordant ones, which lowers the p compared with two intervals computed on 120 decisions each",
     "correct": false
    },
    {
     "text": "Because the two arms are evaluated on the same decisions, so the gap is a difference of dependent proportions and the discordant decisions carry the information",
     "correct": true
    },
    {
     "text": "Because the Wilson interval needs a binomial denominator and the gap has no denominator, so the paired test supplies the one a difference of rates lacks",
     "correct": false
    },
    {
     "text": "Because two marginal intervals are computed on different applicants in the Ceres design, the three arms being run on separate samples, so the paired test is needed to align the decisions after the fact",
     "correct": false
    }
   ],
   "feedback": "Hint 21.2(a): the gap is a difference of dependent proportions; the arms share the 120 decisions, so the paired discordant test is the right instrument, not two independent-sample intervals (Ch. 21 §4, §9). Overlapping intervals between two marginal arms do not by themselves decide the paired question. The tempting error is to run the independent-samples comparison because it is the default in a library.",
   "source": {
    "chapter": "21",
    "anchor": "§9 hint 21.2(a) and §4",
    "src": [
     "SRC-PAPER-096"
    ]
   },
   "misconception": "treating two marginal intervals as a test of a paired difference"
  },
  {
   "id": "d26-om-analyze-catchclaims",
   "type": "multi",
   "concept": "overreliance-measurement",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Ceres catch rate 5/18 = 27.8% [12.5%, 50.9%] under the advisory interface. Which statements does solutions 21.2(b) allow?",
   "choices": [
    {
     "text": "Under this interface the combined system resolves fewer than a third of the AI's errors, consistent with automation bias",
     "correct": true
    },
    {
     "text": "It establishes that the specific human reviewers are negligent",
     "correct": false
    },
    {
     "text": "It establishes that deskilling is already occurring in this team",
     "correct": false
    },
    {
     "text": "It does not establish what the catch rate would be under a different interface; that is what the forced-independence arm measures",
     "correct": true
    }
   ],
   "feedback": "Solutions 21.2(b) split the reading: the interval is consistent with the automation-bias mechanism and shows fewer than a third of AI errors resolved under this interface; it does not establish negligence (the interface is the confound), nor deskilling (needs cohorts), nor the counterfactual under another interface. The tempting error is to turn a measurement of an interface into a judgement of people.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.2(b)",
    "src": [
     "SRC-PAPER-096"
    ]
   },
   "misconception": "turning an interface measurement into a judgement of people"
  },
  {
   "id": "d26-om-analyze-detectable",
   "type": "numeric",
   "concept": "overreliance-measurement",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Ceres has 26 discordant decisions (14 versus 12). Keeping 26 discordant decisions, what is the smallest number of 'combined right, AI wrong' decisions that would give an exact two-sided p below 0.05? Give the larger count.",
   "answer": 19,
   "tolerance": 0,
   "feedback": "With 26 fair coins the two-sided p is twice the lower tail: at 18 versus 8 it is 0.0755; at 19 versus 7 it is 0.0290. So 19 is the first larger count under 0.05. The design reading: at this sample size the human would have needed to catch 19 of the 26 discordant decisions for the contribution to register; 14 of 26 was never going to. The tempting error is to treat p = 0.845 as evidence of no effect rather than as an under-powered comparison.",
   "source": {
    "chapter": "21",
    "anchor": "§4 and solutions 21.2(a)",
    "src": [
     "SRC-PAPER-096"
    ]
   },
   "hint": "With 26 discordant decisions, find the split at which twice the lower binomial tail first drops under 0.05.",
   "misconception": "treating a large p as evidence that there is no effect"
  },
  {
   "id": "d26-om-code-gap",
   "type": "code",
   "concept": "overreliance-measurement",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "This summary compares the Ceres arms. Reading the snippet, which statement is correct?",
   "code": "def gap_summary(human, ai, combined):\n    # each arm: (correct, n) on the same 120 decisions\n    gap = combined[0] / combined[1] - max(human[0] / human[1], ai[0] / ai[1])\n    lo_c, hi_c = wilson(*combined)            # Wilson interval, combined arm\n    lo_a, hi_a = wilson(*ai)                  # Wilson interval, AI-alone arm\n    return gap, 'improvement' if lo_c > hi_a else 'not distinguishable'",
   "choices": [
    {
     "text": "Wrong: the arms are paired on the same decisions, so two marginal intervals do not test the gap; the paired discordant test on the 26 disagreements is the instrument, and with 14 versus 12 it gives p = 0.845",
     "correct": true
    },
    {
     "text": "Correct: the improvement rule is right to compare the two Wilson intervals, because a combined interval lying above the AI-alone interval is the standard evidence that the human adds signal, and the paired test merely repeats it",
     "correct": false
    },
    {
     "text": "Wrong: the gap should be computed against the human-alone arm rather than the better arm, and once it is, the two marginal intervals show the human adding about 26 points of accuracy",
     "correct": false
    },
    {
     "text": "Wrong: the test is the two-sample comparison of independent proportions, since the human-alone, AI-alone and combined arms are three separate experiments, and the discordant decisions carry no information",
     "correct": false
    }
   ],
   "feedback": "The gap definition (combined minus the better arm) is right, but the 'improvement' rule compares two marginal intervals on paired data. Hint 21.2(a): the gap is a difference of dependent proportions, tested on the discordant decisions; Ceres gives 14 versus 12 and p = 0.845, so the honest output is 'not statistically detectable at this n' (Ch. 21 §4, §9). The tempting error is to trust the interval-overlap rule because it is what the library offers.",
   "source": {
    "chapter": "21",
    "anchor": "§9 hint 21.2(a) and §4",
    "src": [
     "SRC-PAPER-096"
    ]
   },
   "misconception": "treating two marginal intervals as a test of a paired difference"
  },
  {
   "id": "d26-om-transfer-design",
   "type": "free",
   "concept": "overreliance-measurement",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A different deployment, a benefits-eligibility pre-screening tool, shows the same pattern: the AI alone is right on 85% of decisions and the human-plus-AI arm on 87%. Design the forced-independence re-measurement that would tell the team whether its oversight is real: the sampling, what the reviewer sees, the denominator and the pre-stated threshold for 'oversight restored'. Then name one way the design resists being quietly weakened.",
   "model": "The design follows solutions 21.2(c). Sample a fixed fraction of AI-recommended decisions each period (the chapter uses 20%) and route them to independent human review with no AI recommendation shown, the reviewer blind to which arm the decision is in. Measure the catch rate on the AI-wrong items in the sampled set, so the denominator is the number of AI-wrong sampled decisions, and keep it at 30 or more so the interval is interpretable; at a 20% sampling rate that needs roughly 150 AI-wrong decisions in the period. Pre-state the threshold: oversight counts as restored only if the forced-independence catch rate's Wilson lower bound exceeds 50%; a rate collapsing toward the advisory interface's 27.8% means rubber-stamping has returned. Report both rates side by side each period. The resistance to weakening: fix the sampling rate in advance so the monitor cannot be turned down under volume pressure, which is the incentive station, and have someone other than the team under pressure own the rate.",
   "essentials": [
    "Routes a fixed, pre-stated fraction of decisions to independent review with the AI recommendation hidden (reviewer blind to arm)",
    "Measures the catch rate on AI-wrong items in the sampled set with a stated denominator and a pre-stated lower-bound threshold (about 50%) for restored oversight",
    "Names how the design resists pressure: the sampling rate fixed in advance and reported every period"
   ],
   "feedback": "Self-assess against the essentials. The chapter's design (solutions 21.2c): 20% sampled, blind, denominator 30 or more, lower bound above 50% for restored, both rates reported per period, rate fixed in advance. The tempting error is to re-measure under the same advisory interface, which cannot separate the human's judgement from the AI's recommendation.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.2(c)",
    "src": [
     "SRC-PAPER-096"
    ]
   },
   "misconception": "re-measuring the catch rate under the same advisory interface"
  },
  {
   "id": "d26-viz-int-1",
   "type": "mc",
   "concept": "overreliance-measurement",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the chart: the AI-alone and human-plus-AI intervals overlap almost completely. What does that say about 'a human reviews everything'?",
   "choices": [
    {
     "text": "The human helps a little: the combined point of 86.7% sits above the AI-alone 85.0%, and the overlap of the intervals means the two arms are consistent with each other, so the 1.7-point gain stands as measured",
     "correct": false
    },
    {
     "text": "The human catches errors: the combined interval's lower bound of 79.4% lies within the AI-alone interval, so oversight is working as the safety story claims",
     "correct": false
    },
    {
     "text": "The intervals prove the human catches no errors: a catch rate of 27.8% is visible in the overlap, and the paired test is redundant once the intervals agree",
     "correct": false
    },
    {
     "text": "Nothing either way from the intervals alone; the arms are paired, so the paired discordant test (p = 0.845) is the instrument, and it finds the contribution not detectable",
     "correct": true
    }
   ],
   "feedback": "Two marginal intervals on paired arms do not test their difference; the paired discordant test does, and at 14 versus 12 it gives p = 0.845 (Ch. 21 §4, §9). Overlap is what you expect when the gap is 1.7 points. The tempting error is to read the higher point estimate as a gain.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 2 and §9",
    "src": [
     "SRC-PAPER-096"
    ]
   },
   "misconception": "reading the higher point estimate as a gain"
  },
  {
   "id": "d26-viz-int-2",
   "type": "numeric",
   "concept": "overreliance-measurement",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the chart: what is the width of the catch-rate interval (upper bound minus lower bound, 5/18)? Give it as a proportion to two decimals.",
   "answer": 0.384,
   "tolerance": 0.01,
   "feedback": "0.509 minus 0.125 = 0.384: a 38-point-wide interval at n = 18, against widths of about 0.06 to 0.13 for the 120-decision arms (Ch. 21 §4). The width is the point: a rate on 18 items is barely pinned down, and the remedy is a larger AI-wrong denominator, not a more confident sentence.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 2",
    "src": [
     "SRC-PAPER-096"
    ]
   }
  },
  {
   "id": "d26-nh-recog-first",
   "type": "mc",
   "concept": "normative-harm-naming",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "What comes first in the chapter's procedure for a group-disaggregated analysis?",
   "choices": [
    {
     "text": "The measured disparity itself: the four-fifths ratio and the per-group error rates, computed first so that the largest gap tells the analysis which harm to name",
     "correct": false
    },
    {
     "text": "The normative statements: population at risk, harm, construct, whose definition of fair",
     "correct": true
    },
    {
     "text": "The construct table: each candidate metric paired with the model quantity it reads",
     "correct": false
    },
    {
     "text": "The vendor's fairness definition: the metric the model card reports, which the audit then verifies against the deployer's own measured rates by group",
     "correct": false
    }
   ],
   "feedback": "The normative step comes before any metric (Ch. 21 §3.2): name the population, the harm, the construct and whose definition governs, then compute. The tempting error is to let the largest measured gap define the harm.",
   "source": {
    "chapter": "21",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-097"
    ]
   }
  },
  {
   "id": "d26-nh-recall-three",
   "type": "multi",
   "concept": "normative-harm-naming",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before any group-disaggregated metric, the normative step requires three statements. Which?",
   "choices": [
    {
     "text": "Which population is at risk of which harm, the decision's consequence",
     "correct": true
    },
    {
     "text": "Which construct connects the model's output to that harm",
     "correct": true
    },
    {
     "text": "Whose definition of fair is being operationalized",
     "correct": true
    },
    {
     "text": "The vendor's market share",
     "correct": false
    },
    {
     "text": "The model's parameter count",
     "correct": false
    }
   ],
   "feedback": "The chapter turns the survey's finding into a procedure: population at risk and harm, the construct that connects output to harm, and whose definition of fair is operationalized (Ch. 21 §3.2). A bias score without those three is the vague-motivation pattern the survey documented 146 times. The tempting error is to treat the metric itself as the claim.",
   "source": {
    "chapter": "21",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-097"
    ]
   },
   "misconception": "treating a metric as a claim"
  },
  {
   "id": "d26-nh-recall-146",
   "type": "numeric",
   "concept": "normative-harm-naming",
   "level": "recall",
   "difficulty": 1,
   "prompt": "How many bias-in-NLP papers did the critical survey examine to reach its finding about vague, normatively empty motivations? Whole number.",
   "answer": 146,
   "tolerance": 0,
   "feedback": "146 papers. The critical survey of bias in NLP found motivations often vague, inconsistent and lacking normative reasoning, with proposed quantitative techniques poorly matched to them (Ch. 21 §1 station 2, §3.2). The number is the chapter's, quoted so that 'documented 146 times' is not read as hyperbole.",
   "source": {
    "chapter": "21",
    "anchor": "§1 station 2 and §3.2",
    "src": [
     "SRC-PAPER-097"
    ]
   }
  },
  {
   "id": "d26-nh-recall-finding",
   "type": "mc",
   "concept": "normative-harm-naming",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which is the survey's finding about bias research in NLP?",
   "choices": [
    {
     "text": "Bias analysis is a measurement problem: the 146 papers mostly used sound metrics, but their datasets were too small and their statistical tests too weak, so better benchmarks and larger corpora would close the gap",
     "correct": false
    },
    {
     "text": "Bias analysis is inherently normative and the 146 papers handled that well, but their quantitative techniques lagged behind their clearly stated motivations",
     "correct": false
    },
    {
     "text": "Bias research is largely a technical success: the proposed techniques matched their stated motivations, and the field's gap is engagement with the non-NLP literature on fairness",
     "correct": false
    },
    {
     "text": "Bias analysis is inherently normative, yet motivations were often vague, inconsistent and lacked normative reasoning, and the proposed techniques were poorly matched to them",
     "correct": true
    }
   ],
   "feedback": "The critical survey (146 papers) found the field's motivations vague, inconsistent and short on normative reasoning, despite bias analysis being inherently normative, with quantitative techniques poorly matched to motivations and largely unengaged with non-NLP literature (Ch. 21 §1 station 2). The tempting error is to treat the problem as a technical one that a better metric would fix.",
   "source": {
    "chapter": "21",
    "anchor": "§1 station 2 and §3.2",
    "src": [
     "SRC-PAPER-097"
    ]
   },
   "misconception": "treating the normative gap as a technical problem"
  },
  {
   "id": "d26-nh-recall-order",
   "type": "tf",
   "concept": "normative-harm-naming",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In the chapter's procedure, the normative statements are written after the metrics, once the data has shown which harm is largest.",
   "answer": false,
   "feedback": "Before. The normative step comes first: name the population, the harm, the construct and whose definition governs, then compute (Ch. 21 §3.2, §8 Exercise 21.1). Writing it after the numbers is the narrative the Day 03 prerequisite warns about. The tempting error is to let the largest measured gap define the harm.",
   "source": {
    "chapter": "21",
    "anchor": "§3.2 and §8 Exercise 21.1",
    "src": [
     "SRC-PAPER-097"
    ]
   },
   "misconception": "letting the largest measured gap define the harm"
  },
  {
   "id": "d26-nh-recall-harm",
   "type": "short",
   "concept": "normative-harm-naming",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the Ceres audit, the normative step names the harm in two words: 'denied ___'. Fill in the blank with one word.",
   "accept": [
    "credit",
    "the credit",
    "a loan",
    "loans",
    "the loan",
    "loan"
   ],
   "feedback": "'Denied credit': the harm named for the loan-screening deployment (Ch. 21 §4 instrument 1). The tempting error is to name the harm as 'bias' or 'unfairness', which are evaluations of a mechanism, not the consequence anyone suffers.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 1",
    "src": [
     "SRC-PAPER-097"
    ]
   },
   "misconception": "naming the harm as 'bias' rather than as a consequence"
  },
  {
   "id": "d26-nh-recall-construct",
   "type": "mc",
   "concept": "normative-harm-naming",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the Ceres audit, which construct connects the model's output to the harm?",
   "choices": [
    {
     "text": "The model's per-group calibration, since a score that means different probabilities for A and B is what turns a recommendation into a denied application",
     "correct": false
    },
    {
     "text": "The embedding geometry the encoder learned for group B",
     "correct": false
    },
    {
     "text": "The decision rule's threshold applied to the model's score",
     "correct": true
    },
    {
     "text": "The training data's label definition, since the repayment label the model was fitted to decides which applicants count as creditworthy",
     "correct": false
    }
   ],
   "feedback": "The construct is the decision rule's threshold applied to the model's score: it is the rule that turns a score into a denial (Ch. 21 §4 instrument 1; solutions 21.1 name the same construct, threshold plus review protocol, for hiring). The tempting error is to locate the construct inside the model, where the audit cannot act on it.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 1 and solutions 21.1",
    "src": [
     "SRC-PAPER-097"
    ]
   },
   "misconception": "locating the construct inside the model"
  },
  {
   "id": "d26-nh-apply-ceres",
   "type": "multi",
   "concept": "normative-harm-naming",
   "level": "application",
   "difficulty": 3,
   "prompt": "The Ceres memo applies the normative step. Which of these are parts of it, as the chapter reports?",
   "choices": [
    {
     "text": "Population at risk: group-B applicants; harm: denied credit",
     "correct": true
    },
    {
     "text": "Construct: the threshold applied to the model's score",
     "correct": true
    },
    {
     "text": "The impossibility statement is on the memo: no single metric repair exists, so the deployment must choose which condition to relax, with stakeholders seeing the choice",
     "correct": true
    },
    {
     "text": "The memo concludes 'the model is biased' and stops there",
     "correct": false
    }
   ],
   "feedback": "Instrument 1 does the normative step first (denied credit; the threshold on the score), then reports the disparity, then places the impossibility statement on the memo so the relaxation choice is made visibly (Ch. 21 §4). 'The model is biased' is the sentence the report never says alone. The tempting error is to stop at the ratio.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 1",
    "src": [
     "SRC-PAPER-097",
     "SRC-PAPER-098"
    ]
   },
   "misconception": "stopping at the ratio without naming harm, construct and choice"
  },
  {
   "id": "d26-nh-apply-hiring",
   "type": "free",
   "concept": "normative-harm-naming",
   "level": "application",
   "difficulty": 3,
   "prompt": "A hiring-screening team reports: 'our model's bias against women is 0.3'. Rewrite this as the chapter's three normative statements for that deployment, and say in one sentence what the rewrite changes about the team's next step.",
   "model": "Population at risk and harm: applicants whose qualifications are systematically mis-scored, screened out of consideration at a rate their qualifications do not justify; the employer is a secondary harmed party through a distorted candidate pool, a validity harm worth naming too. Construct: the decision rule, score threshold plus review protocol, applied to the model's score; the harm construct is false-negative decisions concentrated in a group, not 'the model's bias', which is a mechanism hypothesis rather than a harm. Whose definition: the regulator's four-fifths-style screen carries legal weight in a regulated context, while the employer's stated value is equal opportunity conditional on qualification, an error-rate view; the memo must say which governs. The next step changes from 'tune the model' to 'measure per-group false negatives at the threshold and decide, with the regulator's construct in view, which fairness condition to relax'. This is the shape of Exercise 21.1, which is this day's homework.",
   "essentials": [
    "Names the harmed population concretely (mis-scored applicants screened out) and the harm as a consequence, not as 'bias'",
    "Names the construct as the decision rule (threshold and review protocol) applied to the score",
    "States whose definition of fair governs and that the memo must say which one"
   ],
   "feedback": "Self-assess against the essentials (solutions 21.1 is the model to compare with after your attempt). The tempting error is to keep 'the model's bias' as the harm: that is a mechanism hypothesis, and the harm is the consequence, being screened out at a rate qualifications do not justify.",
   "source": {
    "chapter": "21",
    "anchor": "§3.2 and solutions 21.1",
    "src": [
     "SRC-PAPER-097"
    ]
   }
  },
  {
   "id": "d26-nh-analyze-screen",
   "type": "mc",
   "concept": "normative-harm-naming",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The four-fifths screen flags Ceres at 0.591. Which statement about that number is the chapter's?",
   "choices": [
    {
     "text": "It is the fairness definition the regulator supplies: a selection rate ratio under 0.80 is adverse impact by definition, so the construct for Ceres is the ratio and the normative step is the argument over whether to accept it",
     "correct": false
    },
    {
     "text": "It is the harm itself: group B is passed at 59.1% of group A's rate, so the audit has established the construct and the remaining work is to choose the remediation",
     "correct": false
    },
    {
     "text": "It is a model-quality measure: the ratio compares the model's per-group accuracy, so 0.591 says the score is 41% less reliable for group B and the fix is a better-calibrated model",
     "correct": false
    },
    {
     "text": "It is a screening statistic, not a construct: it flags a ratio, and whether the flagged disparity is the harm requires the normative step and the base-rate analysis",
     "correct": true
    }
   ],
   "feedback": "The screen is simple and regulatory-anchored, but screening only: the construct is not established by a ratio (Ch. 21 §5, §6). A legal-context statistic misused as a fairness definition is the survey's vague-motivation pattern re-run. The tempting error is to treat 0.591 under 0.80 as the end of the analysis rather than the start.",
   "source": {
    "chapter": "21",
    "anchor": "§5 and §6",
    "src": [
     "SRC-PAPER-097"
    ]
   },
   "misconception": "treating a screening ratio as a fairness definition"
  },
  {
   "id": "d26-nh-analyze-mechanism",
   "type": "tf",
   "concept": "normative-harm-naming",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the chapter's analysis, 'the model's bias' names the harm, and the construct that connects output to harm is a secondary detail.",
   "answer": false,
   "feedback": "Inverted. Solutions 21.1: the harm is false-negative decisions concentrated in a group, while 'the model's bias' is a mechanism hypothesis, not the harm; and the construct is what connects output to harm. The tempting error is to treat a mechanism hypothesis as a claim about consequences.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.1",
    "src": [
     "SRC-PAPER-097"
    ]
   },
   "misconception": "treating a mechanism hypothesis as the harm"
  },
  {
   "id": "d26-nh-analyze-employer",
   "type": "mc",
   "concept": "normative-harm-naming",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Solutions 21.1 names the employer as a secondary harmed population in a hiring screen. Why does the chapter bother?",
   "choices": [
    {
     "text": "Because the employer is the deployer who bears the legal exposure: naming it as harmed turns the fairness trade-off into a risk the employer's own counsel owns, which is what makes the analysis actionable",
     "correct": false
    },
    {
     "text": "Because the employer has a stake in the outcome and each stakeholder with power must appear on the map, whether or not anyone is harmed",
     "correct": false
    },
    {
     "text": "Because a screen that is unfair to applicants is also inaccurate for the employer: the tool misses qualified candidates from the screened group, which is a second moral harm that the employer shares with them",
     "correct": false
    },
    {
     "text": "Because the candidate pool is distorted, a validity harm rather than a moral one, and naming both harmed populations keeps the analysis honest",
     "correct": true
    }
   ],
   "feedback": "The primary harm is to applicants screened out unjustly; the employer's pool is distorted, which the solution calls a validity harm, not a moral one, and naming both keeps the analysis honest (solutions 21.1). The tempting error is to list only the obviously harmed party and miss that the deployer has a stake in the fix.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.1",
    "src": [
     "SRC-PAPER-097"
    ]
   }
  },
  {
   "id": "d26-nh-analyze-report",
   "type": "multi",
   "concept": "normative-harm-naming",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which report sentences follow the normative step?",
   "choices": [
    {
     "text": "Group-B applicants are denied credit at a rate their repayments do not justify; the construct is the threshold on the score; the regulator's screen governs",
     "correct": true
    },
    {
     "text": "Our bias score dropped to 0.3 this quarter",
     "correct": false
    },
    {
     "text": "The construct is the decision rule, the harm is false negatives in one group, and the memo will say which definition of fair governs before any metric is shown",
     "correct": true
    },
    {
     "text": "Fairness improved by 12 points after fine-tuning",
     "correct": false
    }
   ],
   "feedback": "The two left-hand sentences name population, harm, construct and whose definition; the two others are numbers in search of a claim, the survey's vague-motivation pattern (Ch. 21 §3.2, §6). The tempting error is to accept a metric sentence because it is quantitative.",
   "source": {
    "chapter": "21",
    "anchor": "§3.2 and §6",
    "src": [
     "SRC-PAPER-097"
    ]
   },
   "misconception": "accepting a metric sentence as a claim"
  },
  {
   "id": "d26-nh-transfer-radiology",
   "type": "free",
   "concept": "normative-harm-naming",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A hospital deploys a triage assistant that scores chest-pain presentations for priority (hypothetical). Write the three normative statements for this deployment (population at risk and harm; construct; whose definition of fair governs), then name one measurement that would be a 'bias score' in the survey's sense, a number without a claim.",
   "model": "Population at risk and harm: patients whose presentations are systematically under-scored, with the harm being delayed care at a rate their acuity does not justify; a secondary harmed party is the hospital, whose triage validity is distorted. Construct: the decision rule, the priority threshold applied to the model's score together with the clinician review protocol; the harm construct is under-triage decisions concentrated in a group, not 'the model's bias'. Whose definition: in a clinical context the governing view is plausibly equal under-triage rates across groups, but if the score is also read as an acuity probability, calibration matters; the memo must say which governs and which condition is therefore relaxed, per the impossibility result. A 'bias score' in the survey's sense would be 'a difference of 0.2 in mean score between groups': a number with no population, harm, construct or owner behind it.",
   "essentials": [
    "Names a concrete harmed population and a consequence (delayed or denied care) rather than 'bias'",
    "Names the construct as the decision rule applied to the score",
    "States which definition of fair governs and names a metric-without-claim example"
   ],
   "feedback": "Self-assess against the essentials. The structure transfers unchanged from hiring and lending (Ch. 21 §3.2, solutions 21.1): population and harm, construct, whose definition. The tempting error is to import 'fairness' as the harm itself instead of a consequence for a named population.",
   "source": {
    "chapter": "21",
    "anchor": "§3.2 and solutions 21.1",
    "src": [
     "SRC-PAPER-097"
    ]
   }
  },
  {
   "id": "d26-il-recog-pair",
   "type": "mc",
   "concept": "impossibility-landscape",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Which pair is one of the trade-offs the impossibility result names?",
   "choices": [
    {
     "text": "Model accuracy versus the latency of each prediction",
     "correct": false
    },
    {
     "text": "Individual fairness versus group-level fairness",
     "correct": false
    },
    {
     "text": "Calibration versus equal error rates across groups",
     "correct": true
    },
    {
     "text": "Interpretability of features versus model capacity",
     "correct": false
    }
   ],
   "feedback": "Calibration, error-rate balance and predictive-parity-style conditions are the three that conflict; the other pairs are ordinary engineering trade-offs (Ch. 21 §1 station 3, §3.3). The tempting error is to list the trade-off as a tuning question.",
   "source": {
    "chapter": "21",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-098"
    ]
   }
  },
  {
   "id": "d26-il-recall-conditions",
   "type": "multi",
   "concept": "impossibility-landscape",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which three conditions sit at the heart of the fairness impossibility result?",
   "choices": [
    {
     "text": "Calibration",
     "correct": true
    },
    {
     "text": "Error-rate balance",
     "correct": true
    },
    {
     "text": "Predictive-parity-style conditions",
     "correct": true
    },
    {
     "text": "Interpretability",
     "correct": false
    },
    {
     "text": "Data minimization",
     "correct": false
    }
   ],
   "feedback": "Calibration, error-rate balance and a predictive-parity-style condition are the three that cannot be satisfied simultaneously except in constrained special cases (Ch. 21 §1 station 3, §3.3). Interpretability and data minimization are other virtues entirely. The tempting error is to add a fourth condition the theorem does not speak to, or to drop one of the three.",
   "source": {
    "chapter": "21",
    "anchor": "§1 station 3 and §3.3",
    "src": [
     "SRC-PAPER-098"
    ]
   },
   "misconception": "misnaming the three conflicting conditions"
  },
  {
   "id": "d26-il-recall-exception",
   "type": "short",
   "concept": "impossibility-landscape",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the impossibility result, the special case in which calibration, error-rate balance and predictive parity can hold together is ___ across groups. Two or three words.",
   "accept": [
    "equal base rates",
    "equal base rates across",
    "base rates equal",
    "the same base rates",
    "same base rates",
    "equal base rate",
    "equal qualification rates",
    "identical base rates",
    "equal base rates across groups",
    "base rates that are equal",
    "equal",
    "the same",
    "identical",
    "same"
   ],
   "feedback": "Equal base rates across groups: the same true qualification frequency (Ch. 21 §1 station 3, §3.3, solutions 21.3). Even approximate satisfaction needs it. The tempting error is to name a different model class or a bigger sample as the special case.",
   "source": {
    "chapter": "21",
    "anchor": "§3.3 and solutions 21.3",
    "src": [
     "SRC-PAPER-098"
    ]
   },
   "hint": "The solutions say 'the same true qualification frequency'.",
   "misconception": "looking for the escape hatch in the model rather than in the base rates"
  },
  {
   "id": "d26-il-recall-tradeoff",
   "type": "mc",
   "concept": "impossibility-landscape",
   "level": "recall",
   "difficulty": 2,
   "prompt": "For a deployment with unequal base rates, what does choosing calibration cost?",
   "choices": [
    {
     "text": "Accepting a smaller parameter count",
     "correct": false
    },
    {
     "text": "Nothing: calibration is free once the model is large enough",
     "correct": false
    },
    {
     "text": "Accepting unequal error rates per group",
     "correct": true
    },
    {
     "text": "Accepting a lower overall accuracy",
     "correct": false
    }
   ],
   "feedback": "Operationally: choosing calibration means accepting unequal error rates per group; choosing equal error rates means accepting miscalibration for at least one group (Ch. 21 §3.3). There is no third option. The tempting error is to expect a clever threshold to escape the choice.",
   "source": {
    "chapter": "21",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-098"
    ]
   }
  },
  {
   "id": "d26-il-recall-other",
   "type": "mc",
   "concept": "impossibility-landscape",
   "level": "recall",
   "difficulty": 2,
   "prompt": "And choosing equal error rates across groups costs what?",
   "choices": [
    {
     "text": "Accepting unequal pass rates between the groups, since equal error rates are bought by equalizing the thresholds",
     "correct": false
    },
    {
     "text": "Accepting miscalibration for at least one group",
     "correct": true
    },
    {
     "text": "Accepting a slightly lower overall accuracy",
     "correct": false
    },
    {
     "text": "Accepting a longer training run, since the model must be refitted with a group-specific loss term for each group",
     "correct": false
    }
   ],
   "feedback": "Equal error rates can be bought only by moving at least one group's threshold off calibration (Ch. 21 §3.3, solutions 21.3). The tempting error is to think of the two conditions as independent dials; the result says they are one dial.",
   "source": {
    "chapter": "21",
    "anchor": "§3.3 and solutions 21.3",
    "src": [
     "SRC-PAPER-098"
    ]
   }
  },
  {
   "id": "d26-il-recall-history",
   "type": "mc",
   "concept": "impossibility-landscape",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What does the history of testing add, per Hutchinson and Mitchell?",
   "choices": [
    {
     "text": "It shows the trade-off is a machine-learning discovery that the testing literature had anticipated in part: the earlier definitions were informal, and the modern formal statements of calibration and error-rate balance are what make the conflict provable for the first time",
     "correct": false
    },
    {
     "text": "Quantitative fairness definitions have circulated for 50+ years in education and hiring testing; earlier definitions are similar or identical to modern ML ones, and the testing communities' cultural and social context explains which definitions emerged when",
     "correct": true
    },
    {
     "text": "It shows that the testing communities' definitions were narrower than the modern ones, since they addressed education and hiring but not credit, so the history explains the vocabulary without changing the result",
     "correct": false
    },
    {
     "text": "It supplies the correct definition: fifty years of testing settled on error-rate balance as the fairness condition, and the machine-learning field's rediscovery of calibration is a step backwards that the history lets an audit reject",
     "correct": false
    }
   ],
   "feedback": "The historical paper traces fairness definitions across education and hiring testing for more than fifty years, finds them similar or identical to modern ones, and reads their emergence as shaped by cultural and social context (Ch. 21 §1 station 4, §3.3). The chapter calls the ML field's novelty claim a systemic failure. The tempting error is to treat the trade-off as a new discovery needing a new solution.",
   "source": {
    "chapter": "21",
    "anchor": "§1 station 4 and §3.3",
    "src": [
     "SRC-PAPER-099"
    ]
   },
   "misconception": "treating the fairness trade-off as a new ML discovery"
  },
  {
   "id": "d26-il-recall-approx",
   "type": "tf",
   "concept": "impossibility-landscape",
   "level": "recall",
   "difficulty": 3,
   "prompt": "Even approximate satisfaction of all three conditions requires equal base rates across groups.",
   "answer": true,
   "feedback": "Yes, the abstract-level statement is strict: except in highly constrained special cases no method satisfies the conditions simultaneously, and even approximate satisfaction requires equal base rates (Ch. 21 §1 station 3). So 'approximately fair on every metric' is not an escape for an unequal-base-rate deployment. The tempting error is to hope that close enough counts.",
   "source": {
    "chapter": "21",
    "anchor": "§1 station 3",
    "src": [
     "SRC-PAPER-098"
    ]
   },
   "misconception": "hoping that approximate satisfaction escapes the result"
  },
  {
   "id": "d26-il-recall-visibility",
   "type": "tf",
   "concept": "impossibility-landscape",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The chapter wants the metric choice to be made by the library's default, so that every deployment is consistent.",
   "answer": false,
   "feedback": "The opposite: the choice is a stakeholder-visible decision the release memo must state, not a default buried in a library (Ch. 21 §3.3). Consistency by default hides the trade-off from the people who bear it. The tempting error is to treat a library default as neutral.",
   "source": {
    "chapter": "21",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-098"
    ]
   },
   "misconception": "treating a library default as a neutral choice"
  },
  {
   "id": "d26-il-apply-toy-fpr",
   "type": "numeric",
   "concept": "impossibility-landscape",
   "level": "application",
   "difficulty": 4,
   "prompt": "Compute the false-positive rate for group A in this toy. Give it as a proportion to three decimals.",
   "answer": 0.143,
   "tolerance": 0.003,
   "feedback": "P(high | A) = (0.6 minus 0.2)/(0.9 minus 0.2) = 4/7; FPR_A = (4/7) x 0.1/0.4 = 1/7 = 0.143. For group B the same steps give 1/21 = 0.048. The score is calibrated in both groups, yet the false-positive rates differ threefold, which is the impossibility result at the abstract's level: a calibrated score with unequal base rates forces unequal error rates at any threshold (Ch. 21 §3.3, solutions 21.3). The tempting error is to conclude the model is miscalibrated.",
   "source": {
    "chapter": "21",
    "anchor": "§3.3 and solutions 21.3",
    "src": [
     "SRC-PAPER-098"
    ]
   },
   "hint": "P(high) x 0.9 + (1 - P(high)) x 0.2 = base rate, so P(high | A) = (0.6 - 0.2)/(0.9 - 0.2); FPR = P(high) x (1 - 0.9)/(1 - 0.6).",
   "misconception": "calling the error-rate gap a calibration defect",
   "stimulus": "A toy constructed for teaching (not data). Two groups of applicants. Base rate of truly qualified applicants: group A 60%, group B 40%. The model emits a calibrated two-point score: P(qualified | high score) = 0.9 in both groups and P(qualified | low score) = 0.2 in both groups. The rule passes high-score applicants. Work out P(high score | group) from the base rate, then the false-positive rate P(high | not qualified)."
  },
  {
   "id": "d26-il-apply-toy-tpr",
   "type": "numeric",
   "concept": "impossibility-landscape",
   "level": "application",
   "difficulty": 4,
   "prompt": "Same toy. Compute the true-positive rate for group B, P(high score | qualified). Give it as a proportion to three decimals.",
   "answer": 0.643,
   "tolerance": 0.003,
   "feedback": "P(high | B) = (0.4 minus 0.2)/(0.9 minus 0.2) = 2/7; TPR_B = (2/7) x 0.9/0.4 = 9/14 = 0.643, against 6/7 = 0.857 for group A. Both error rates move with the base rate under a shared calibrated threshold. The tempting error is to think only one error rate is affected.",
   "source": {
    "chapter": "21",
    "anchor": "§3.3 and solutions 21.3",
    "src": [
     "SRC-PAPER-098"
    ]
   },
   "hint": "P(high | B) = (0.4 - 0.2)/(0.9 - 0.2); TPR = P(high) x 0.9 / 0.4.",
   "misconception": "thinking only the false-positive rate moves with the base rate",
   "stimulus": "A toy constructed for teaching (not data). Two groups of applicants. Base rate of truly qualified applicants: group A 60%, group B 40%. The model emits a calibrated two-point score: P(qualified | high score) = 0.9 in both groups and P(qualified | low score) = 0.2 in both groups. The rule passes high-score applicants. Work out P(high score | group) from the base rate, then the false-positive rate P(high | not qualified)."
  },
  {
   "id": "d26-il-apply-memo",
   "type": "mc",
   "concept": "impossibility-landscape",
   "level": "application",
   "difficulty": 3,
   "prompt": "Which release-memo sentence has the form the chapter requires?",
   "choices": [
    {
     "text": "We satisfy every fairness check: the model is calibrated within each group (A and B score within 2 points of their realized qualification rates) and error-rate balance holds, verified on 200 applicants per group, so no condition is sacrificed and the choice is visible to the risk office and the regulator",
     "correct": false
    },
    {
     "text": "We choose calibration, which means accepting unequal false-positive rates across groups (A 11.7% [7.1%, 18.6%] versus B 28.2% [20.6%, 37.2%]), chosen because [stakeholder reason], with equalized-error-rate operation available at the cost of group miscalibration, visible to [stakeholders]",
     "correct": true
    },
    {
     "text": "We choose equal error rates across groups, which means accepting unequal false-positive rates (A 11.7% [7.1%, 18.6%] versus B 28.2% [20.6%, 37.2%]), chosen because [stakeholder reason], with calibration available at the cost of group miscalibration",
     "correct": false
    },
    {
     "text": "We choose calibration, which means accepting unequal error rates across groups, chosen because it is the vendor's default and the one the library supports, visible to the engineering team, with the alternative and its cost deferred to a later release",
     "correct": false
    }
   ],
   "feedback": "Solutions 21.1 and 21.3 give the form: we choose [condition], which means accepting [sacrificed quantity with its measured rates], chosen because [reason], visible to [stakeholders], with the alternative and its cost named. The tempting error is the last choice: a vendor claiming every check passes has not made the choice the result forces (Ch. 21 §6).",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.1 and 21.3, §6",
    "src": [
     "SRC-PAPER-098",
     "SRC-PAPER-097"
    ]
   },
   "misconception": "claiming every fairness check is satisfied"
  },
  {
   "id": "d26-il-apply-threshold",
   "type": "mc",
   "concept": "impossibility-landscape",
   "level": "application",
   "difficulty": 3,
   "prompt": "To equalize error rates across two groups with unequal base rates, what must the deployment do?",
   "choices": [
    {
     "text": "Recalibrate the score within each group and then apply the shared threshold, since a score that means the same probability in both groups produces the same error rates at any cut-off",
     "correct": false
    },
    {
     "text": "Shift one group's threshold off calibration, so the same score means different things in the two groups",
     "correct": true
    },
    {
     "text": "Collect more data for the lower base-rate group until its qualified share matches the other group",
     "correct": false
    },
    {
     "text": "Raise the threshold for both groups by the same amount, which lowers false positives in each group and brings the two error rates toward the same value",
     "correct": false
    }
   ],
   "feedback": "Solutions 21.3: to equalize error rates you must shift one group's threshold off calibration, so a 0.7 means 70% for A but something else for B. You have not found a bug to fix; you have found a choice. The tempting error is to re-calibrate and expect the error rates to follow.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.3",
    "src": [
     "SRC-PAPER-098"
    ]
   },
   "misconception": "expecting recalibration to equalize error rates"
  },
  {
   "id": "d26-il-analyze-vendor",
   "type": "mc",
   "concept": "impossibility-landscape",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A vendor's README says 'our model is calibrated and satisfies equal error rates across groups for every customer'. What does the chapter's §6 say?",
   "choices": [
    {
     "text": "'We satisfy every fairness check' is false for any unequal-base-rate deployment unless special conditions hold: the vendor has not made the choice the result forces",
     "correct": true
    },
    {
     "text": "The sentence is defensible as two separate commitments: calibration is a property of the score and equal error rates is a property of the threshold, and a vendor that sells both lets each customer's deployment pick whichever it needs",
     "correct": false
    },
    {
     "text": "The sentence holds for a well-trained model: a score calibrated within each group leaves sampling noise in the error rates, which shrinks with more data",
     "correct": false
    },
    {
     "text": "The sentence is a product claim rather than a technical one, so §6 reads it as marketing: the audit's job is to re-measure the two conditions on the customer's own population and report whichever one the deployment keeps",
     "correct": false
    }
   ],
   "feedback": "Fairness metrics cannot be stacked: the impossibility result makes the every-check sentence false for unequal-base-rate deployments unless special conditions hold (Ch. 21 §6). The honest reading of the claim is that the choice was made invisibly. The tempting error is to accept the sentence because both halves are individually achievable.",
   "source": {
    "chapter": "21",
    "anchor": "§6",
    "src": [
     "SRC-PAPER-098"
    ]
   },
   "misconception": "accepting 'every fairness check' because each half is achievable alone"
  },
  {
   "id": "d26-il-analyze-manager",
   "type": "mc",
   "concept": "impossibility-landscape",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A hiring manager asks for 'a model that is calibrated and treats every group's errors equally'. Which explanation is correct?",
   "choices": [
    {
     "text": "It is a reasonable goal: with a loss function that penalizes per-group error differences during training, the model can learn a score that stays calibrated and cuts at one threshold with balanced errors, provided the groups are large enough",
     "correct": false
    },
    {
     "text": "Both can hold only when the groups have equal base rates; with unequal base rates, a calibrated score must produce different error rates at any threshold, so the request is a choice between conditions, not a goal",
     "correct": true
    },
    {
     "text": "It is achievable with two thresholds: cut each group at its own calibrated threshold, and the errors balance because each group is then scored against the probability it was assigned",
     "correct": false
    },
    {
     "text": "The manager is asking for the impossible in principle: no score can be calibrated for two groups at once when their qualification rates differ, so the calibration half of the request must be dropped before any error-rate discussion",
     "correct": false
    }
   ],
   "feedback": "Solutions 21.3: with 60% of A and 40% of B truly qualified, a calibrated 0.7 means 70% in both groups, and the score distributions then force different error rates at any threshold; equalizing errors moves a threshold off calibration. The mathematics guarantees the choice exists. The tempting error is to promise the manager both.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.3",
    "src": [
     "SRC-PAPER-098"
    ]
   },
   "misconception": "promising the stakeholder both conditions at once"
  },
  {
   "id": "d26-il-analyze-fpr-ratio",
   "type": "numeric",
   "concept": "impossibility-landscape",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Ceres: group B's false-positive rate is 28.2%, group A's 11.7%. To one decimal, how many times higher is B's?",
   "answer": 2.4,
   "tolerance": 0.1,
   "feedback": "28.2/11.7 = 2.4, and the intervals are disjoint (18.6% against 20.6%). Under the chapter's reading this is what a calibrated threshold buys with unequal base rates (Ch. 21 §4, §3.3). The tempting error is to read the ratio as a model defect to be patched; the solutions call it the sacrificed quantity in a trade-off.",
   "source": {
    "chapter": "21",
    "anchor": "§4 and §3.3",
    "src": [
     "SRC-PAPER-098"
    ]
   },
   "misconception": "reading the error-rate ratio as a model defect to be patched"
  },
  {
   "id": "d26-il-analyze-ceres-statement",
   "type": "multi",
   "concept": "impossibility-landscape",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The Ceres trade-off statement (solutions 21.3). Which elements does it contain?",
   "choices": [
    {
     "text": "The condition chosen: screening under calibration with per-group thresholds fixed jointly",
     "correct": true
    },
    {
     "text": "The sacrificed quantity with measured rates: unequal false-positive rates, A 11.7% [7.1%, 18.6%] versus B 28.2% [20.6%, 37.2%]",
     "correct": true
    },
    {
     "text": "A bracket for the stakeholder reason, and the alternative named with its cost: equalized-error-rate operation at the cost of group miscalibration",
     "correct": true
    },
    {
     "text": "A claim that the model is unbiased after threshold adjustment",
     "correct": false
    }
   ],
   "feedback": "The statement names the choice, the sacrificed quantity with its intervals, a bracket for the reason (chosen because [stakeholder reason]) and the alternative with its cost. Nothing in it says the problem is solved. The tempting error is to quote the sentence without the bracket filled: a reason is part of the form.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.3",
    "src": [
     "SRC-PAPER-098"
    ]
   },
   "misconception": "quoting the trade-off statement without a reason"
  },
  {
   "id": "d26-il-code-threshold",
   "type": "code",
   "concept": "impossibility-landscape",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "This rule applies one threshold to calibrated scores. Reading the snippet, which statement is correct?",
   "code": "def decide(score, group):\n    # score is calibrated within each group: P(qualified | score, g) = score\n    threshold = 0.70                        # the same cut-off for every group\n    return 'pass' if score >= threshold else 'reject'   # line A",
   "choices": [
    {
     "text": "Line A is right and the per-group false-positive and true-positive rates will be equal, because a calibrated score means the same probability in both groups and a shared threshold therefore treats the two groups alike, so no fairness choice arises for the memo",
     "correct": false
    },
    {
     "text": "Line A is wrong for calibration: a single shared threshold breaks calibration for whichever group has the lower base rate, so each group needs its own threshold to keep the score meaningful for both",
     "correct": false
    },
    {
     "text": "Line A is right for calibration but, with unequal base rates, the per-group false-positive and true-positive rates will differ; equalizing them would require moving one group's threshold off calibration, a choice the memo must state",
     "correct": true
    },
    {
     "text": "Line A should be replaced by per-group thresholds set to the same probability, which keeps calibration within each group and brings the two groups' error rates to the same value without a fairness trade-off",
     "correct": false
    }
   ],
   "feedback": "A calibrated score with a shared threshold satisfies calibration by construction and, when base rates differ, produces different error rates per group (Ch. 21 §3.3, solutions 21.3; the toy in this lesson shows 1/7 against 1/21). The choice is between calibration and equal error rates, and it belongs in the release memo. The tempting error is the first choice: calibration does not buy equal errors.",
   "source": {
    "chapter": "21",
    "anchor": "§3.3 and solutions 21.3",
    "src": [
     "SRC-PAPER-098"
    ]
   },
   "misconception": "thinking calibration buys equal error rates"
  },
  {
   "id": "d26-il-transfer-insurance",
   "type": "free",
   "concept": "impossibility-landscape",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "An insurer scores claims for fraud review (hypothetical). Base rates of genuinely suspicious claims differ between two regions. Write the one-sentence trade-off statement the release memo needs, in the chapter's form, and then say in two or three sentences what changes if the insurer instead equalizes false-positive rates across regions.",
   "model": "Statement: 'The insurer scores fraud suspicion under calibration with one threshold across regions; this choice accepts unequal false-positive rates by region (measured at [x]% versus [y]%, with intervals), chosen because [the regulator's construct / the claims-handling reason], visible to [stakeholders], with equalized-error-rate operation available at the cost of regional miscalibration.' If the insurer instead equalizes false-positive rates, it must move at least one region's threshold off calibration, so a 0.3 suspicion score no longer means 30% in every region; the score can then not be read as a probability, downstream estimates built on it inherit the distortion, and the memo must say so. Neither option is 'fair'; each is a different stakeholder-visible trade-off.",
   "essentials": [
    "Writes the statement with the condition chosen, the sacrificed quantity with its rates and intervals, the reason bracket, the audience and the alternative with its cost",
    "Explains that equalizing error rates moves a threshold off calibration so the score stops meaning the same probability in every group"
   ],
   "feedback": "Self-assess against the essentials (solutions 21.3 for the form, §3.3 for the mechanism). The tempting error is to write 'the insurer chose fairness' or to leave out the alternative's cost.",
   "source": {
    "chapter": "21",
    "anchor": "§3.3 and solutions 21.3",
    "src": [
     "SRC-PAPER-098"
    ]
   }
  },
  {
   "id": "d26-il-viz-bar",
   "type": "mc",
   "concept": "impossibility-landscape",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the toy chart: both error rates for group A are higher than group B's. What is the chart showing?",
   "choices": [
    {
     "text": "That the toy's score is miscalibrated for group A: a false-positive rate of 14.3% against 4.8% is what a score that over-predicts qualification for the 60% group looks like, and tighter calibration would remove the gap",
     "correct": false
    },
    {
     "text": "That group A gains on both sides, a higher true-positive and a higher false-positive rate, so the effects offset and the threshold is fair on balance",
     "correct": false
    },
    {
     "text": "That a score calibrated within both groups, cut at one threshold, yields different per-group error rates when base rates differ: the impossibility result at abstract level",
     "correct": true
    },
    {
     "text": "That the toy's numbers are a real deployment's measurements: the 14.3% and 4.8% are Ceres's false-positive rates rounded, and the chart is reporting what the lender's screen did to two groups of applicants",
     "correct": false
    }
   ],
   "feedback": "The toy is constructed: a two-point score calibrated within each group, with base rates 60% against 40%. Calibration holds by construction, yet the false-positive rates are 14.3% against 4.8% and true-positive rates 85.7% against 64.3% (Ch. 21 §3.3, solutions 21.3). The tempting error is to call the gap miscalibration; it is the price of calibration under unequal base rates.",
   "source": {
    "chapter": "21",
    "anchor": "§3.3 and solutions 21.3",
    "src": [
     "SRC-PAPER-098"
    ]
   },
   "misconception": "calling the toy's error-rate gap miscalibration"
  },
  {
   "id": "d26-viz-int-4",
   "type": "mc",
   "concept": "impossibility-landscape",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the chart: group A's false-positive rate is 11.7% [7.1%, 18.6%] and group B's 28.2% [20.6%, 37.2%]. What does the chart establish?",
   "choices": [
    {
     "text": "Group B's score is miscalibrated: a false-positive rate more than twice group A's shows the score overstates B's repayment probability, so recalibrating within group B would bring the two intervals together",
     "correct": false
    },
    {
     "text": "The threshold should be raised for both groups until the false-positive rates match, which would restore error-rate balance while leaving the score calibrated",
     "correct": false
    },
    {
     "text": "The FPR intervals are disjoint, so equal error rates across groups fail, as the impossibility result predicts when base rates differ and the score is calibrated",
     "correct": true
    },
    {
     "text": "Error-rate balance holds, because the two intervals describe different denominators (120 against 110 true negatives) and rates over unequal denominators are not comparable as a fairness condition",
     "correct": false
    }
   ],
   "feedback": "The FPR intervals are disjoint (18.6% against 20.6%), so error-rate balance fails alongside the pass-rate disparity; the chapter reads this as decision-rule plus base-rate structure that no single metric repairs (Ch. 21 §4, §3.3). The tempting error is to conclude miscalibration: a calibrated score with unequal base rates produces exactly this.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 1 and §3.3",
    "src": [
     "SRC-PAPER-098"
    ]
   },
   "misconception": "concluding miscalibration from unequal error rates under calibration"
  },
  {
   "id": "d26-cd-recog-ceres",
   "type": "mc",
   "concept": "coverage-as-design",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "In the Ceres audit, applicants who speak the fifth language receive ...",
   "choices": [
    {
     "text": "the same automated screen with a machine-translated application, at a measured accuracy penalty of about 3.2 points",
     "correct": false
    },
    {
     "text": "the same fast path, on the vendor's stated support list",
     "correct": false
    },
    {
     "text": "an error message and a request to reapply in one of the four served languages, which the audit counts as a denial",
     "correct": false
    },
    {
     "text": "the fallback path, a slower human queue at 3.2x cycle time",
     "correct": true
    }
   ],
   "feedback": "The fifth-language cohort receives the fallback path, a slower human queue measured at 3.2x cycle time (Ch. 21 §4 instrument 3). The tempting error is to think of the fallback as equivalent access.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 3"
   }
  },
  {
   "id": "d26-cd-recall-denominator",
   "type": "mc",
   "concept": "coverage-as-design",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Why is coverage failure not an error rate, in the chapter's terms?",
   "choices": [
    {
     "text": "Because the speaker outside the boundary is routed to the fallback queue before the model runs, so the model records zero outputs and therefore zero errors for that language, which is a perfect score rather than a failure",
     "correct": false
    },
    {
     "text": "Because the fallback path handles those applicants accurately, so their error rate is low enough to omit from the report",
     "correct": false
    },
    {
     "text": "Because the error rate for an unserved language is undefined rather than zero, which is a notational point about dividing by zero rather than a finding about whom the deployment serves",
     "correct": false
    },
    {
     "text": "Because there is no denominator: a speaker outside the boundary receives no score to be wrong about, so the failure is exclusion",
     "correct": true
    }
   ],
   "feedback": "Coverage failure is not an error rate because there is no denominator: the deployment does not produce an output for the excluded speaker at all, so the failure is exclusion, not error (Ch. 21 §1 station 5, §3.4). The tempting error is to report '0% error' for an unserved language and call that reliability.",
   "source": {
    "chapter": "21",
    "anchor": "§1 station 5 and §3.4"
   },
   "misconception": "reporting zero errors for an unserved population"
  },
  {
   "id": "d26-cd-recall-served",
   "type": "numeric",
   "concept": "coverage-as-design",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In the Ceres audit, at how many languages does the deployment serve at measured quality? Whole number.",
   "answer": 4,
   "tolerance": 0,
   "feedback": "Four languages at measured quality; the applicant population includes a fifth at 9% frequency, which receives the fallback path (Ch. 21 §4 instrument 3). The tempting error is to treat 'four served' as a complete statement about the population.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 3"
   }
  },
  {
   "id": "d26-cd-recall-cohort",
   "type": "numeric",
   "concept": "coverage-as-design",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the Ceres audit, what fraction of the applicant population speaks the fifth language? Give it as a proportion.",
   "answer": 0.09,
   "tolerance": 0.005,
   "feedback": "9% of applicants speak the fifth language, the one the deployment does not serve at measured quality; they are routed to a slower human queue (Ch. 21 §4 instrument 3). The tempting error is to treat a single-digit share as negligible because it is small; exclusion is a design property whatever its size.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 3"
   }
  },
  {
   "id": "d26-cd-recall-cycle",
   "type": "numeric",
   "concept": "coverage-as-design",
   "level": "recall",
   "difficulty": 2,
   "prompt": "By what multiple is the cycle time of the Ceres fallback path measured, relative to the served path? Give the number to one decimal.",
   "answer": 3.2,
   "tolerance": 0.05,
   "feedback": "3.2x cycle time on the fallback path, a measured number rather than a slogan (Ch. 21 §4 instrument 3). The chapter's lesson: exclusion from the fast path is a design property whose stakeholders are named and whose rate is reported. The tempting error is to say the fallback 'covers' the fifth-language cohort without measuring what coverage costs.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 3"
   }
  },
  {
   "id": "d26-cd-recall-cards",
   "type": "mc",
   "concept": "coverage-as-design",
   "level": "recall",
   "difficulty": 2,
   "prompt": "BOLD, BBQ, CrowS-Pairs and Winogender are the bias benchmark cards the chapter names. What is their verified scope?",
   "choices": [
    {
     "text": "Global in reach: CrowS-Pairs, BOLD, BBQ and Winogender were each built from English web text that circulates worldwide, so a model that scores well on them has been checked for bias against the groups each card names, wherever they live",
     "correct": false
    },
    {
     "text": "English in corpus but group-neutral in content: CrowS-Pairs, BOLD and Winogender name no particular country, so their scores transfer to any English-speaking population",
     "correct": false
    },
    {
     "text": "Translation-quality scoped: the cards were built to test machine translation between English and a handful of other languages, so they measure bias across languages rather than within a covered population of speakers",
     "correct": false
    },
    {
     "text": "US/Western-English scoped: CrowS-Pairs covers protected demographic groups in the US and the others are English corpora, so they measure bias within covered populations and say nothing about the unserved",
     "correct": true
    }
   ],
   "feedback": "The dataset catalog verifies the US/English scoping: CrowS-Pairs is about protected demographic groups in the US, and the BOLD and WinoGender seeds are English corpora (Ch. 21 §1 station 5, §3.4). Within-population bias instruments say nothing about whom the system does not serve. The tempting error is to read a bias-card result as evidence about coverage.",
   "source": {
    "chapter": "21",
    "anchor": "§1 station 5 and §3.4"
   },
   "misconception": "reading a bias-card result as evidence about coverage"
  },
  {
   "id": "d26-cd-recall-boundary",
   "type": "tf",
   "concept": "coverage-as-design",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The stakeholder analysis must measure not only bias within covered populations but the boundary of coverage itself.",
   "answer": true,
   "feedback": "Yes: the chapter says the bias cards measure bias within covered populations, so the stakeholder analysis must also measure the boundary of coverage itself (Ch. 21 §1 station 5). The tempting error is to stop at within-population bias metrics.",
   "source": {
    "chapter": "21",
    "anchor": "§1 station 5"
   }
  },
  {
   "id": "d26-cd-apply-selfreport",
   "type": "mc",
   "concept": "coverage-as-design",
   "level": "application",
   "difficulty": 3,
   "prompt": "A vendor's page says 'we support 40 languages'. Under the chapter's §6, what does that claim need before it counts?",
   "choices": [
    {
     "text": "A public list of the 40 languages with the dialects and scripts each covers, since a specific claim of that size is verifiable by inspection and the chapter's self-report warning applies to vaguer statements",
     "correct": false
    },
    {
     "text": "At least one production customer per language, whose complaints are the service data",
     "correct": false
    },
    {
     "text": "A measured quality arm per language, or it is self-report, marketing in the chapter's words",
     "correct": true
    },
    {
     "text": "A coverage map that names the 40 languages and the populations who speak them, which is the instrument the chapter assigns to coverage and the artefact the regulator asks to see",
     "correct": false
    }
   ],
   "feedback": "Coverage mapping without service data is self-report: 'we support language X' needs a measured quality arm per language, or it is marketing (Ch. 21 §6). The tempting error is to accept the claim because it is specific and large.",
   "source": {
    "chapter": "21",
    "anchor": "§6"
   },
   "misconception": "accepting a support claim without a measured quality arm"
  },
  {
   "id": "d26-cd-apply-locate",
   "type": "mc",
   "concept": "coverage-as-design",
   "level": "application",
   "difficulty": 3,
   "prompt": "Ceres routes fifth-language applicants to a slower human queue at 3.2x cycle time. Where does the analysis locate this finding?",
   "choices": [
    {
     "text": "In the model, as a quality defect: the screener was trained on four languages and cannot score the fifth, so the finding is a performance shortfall that the vendor closes by training on more languages and re-measuring the per-language error rate",
     "correct": false
    },
    {
     "text": "In the deployment context: the fallback queue is an interface property like the advisory screen, so the finding belongs with the catch rate at the human-in-the-loop station",
     "correct": false
    },
    {
     "text": "In the applicants: the fifth-language cohort is 9% of the population, so the finding is a base-rate fact about who applies, and the analysis records it next to the groups' pass rates in instrument 1",
     "correct": false
    },
    {
     "text": "At the coverage boundary as a design property: the deployment is for speakers of four languages, and the fifth cohort's exclusion from the fast path is a decision with stakeholders named and a rate reported",
     "correct": true
    }
   ],
   "feedback": "Instrument 3 maps the boundary and names who is outside it; exclusion from the fast path is a design property, not an error state, with stakeholders named and its rate reported (Ch. 21 §4 instrument 3, §3.4). The tempting error is to file it under model quality; the fix is a decision about whom the deployment is for.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 3 and §3.4"
   },
   "misconception": "filing exclusion under model quality"
  },
  {
   "id": "d26-cd-analyze-errorstate",
   "type": "mc",
   "concept": "coverage-as-design",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "What does the chapter mean by 'not at all is not an error state'?",
   "choices": [
    {
     "text": "That the model's failure on an unserved language is total rather than partial: each applicant in that cohort receives a wrong decision, so the language carries an error rate of 100%, which is the worst row in the per-language table and the first target for remediation",
     "correct": false
    },
    {
     "text": "That a language the deployment does not serve has no score to be wrong about, so its absence is a design decision about whom the deployment is for, not a performance shortfall",
     "correct": true
    },
    {
     "text": "That errors in an unserved language are left out of the benchmark, so the deployment reports zero and the audit's job is to add those errors to the per-language rates",
     "correct": false
    },
    {
     "text": "That the fallback path is error-free: applicants routed to the human queue receive a decision from a person rather than a model, so no model error is possible for them and the queue's 3.2x cycle time is the price of that guarantee",
     "correct": false
    }
   ],
   "feedback": "'Not at all' names a boundary: there is no denominator and no output, so the failure is exclusion by design (Ch. 21 §1 station 5, §3.4). The tempting error is to reframe exclusion as a very high error rate, which suggests a better model would fix it.",
   "source": {
    "chapter": "21",
    "anchor": "§1 station 5 and §3.4"
   },
   "misconception": "reframing exclusion as a very high error rate"
  },
  {
   "id": "d26-cd-analyze-cards",
   "type": "multi",
   "concept": "coverage-as-design",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which statements follow from the chapter's scoping of the bias benchmark cards?",
   "choices": [
    {
     "text": "A low bias-card score is evidence about the populations the cards cover",
     "correct": true
    },
    {
     "text": "A low bias-card score says nothing about speakers of languages the deployment does not serve",
     "correct": true
    },
    {
     "text": "The cards can be used to certify global fairness",
     "correct": false
    },
    {
     "text": "Coverage needs its own instrument, a measured quality arm per language",
     "correct": true
    }
   ],
   "feedback": "Within-population instruments speak about covered populations only (US/English-scoped cards), so coverage needs its own arm (Ch. 21 §3.4, §6). The tempting error is to let a good bias-card result stand in for a coverage measurement.",
   "source": {
    "chapter": "21",
    "anchor": "§3.4 and §6"
   },
   "misconception": "letting a bias-card result stand in for a coverage measurement"
  },
  {
   "id": "d26-cd-code-benchmark",
   "type": "code",
   "concept": "coverage-as-design",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "This evaluation summary is cited as 'fair to all our users'. Reading the snippet, which statement is correct?",
   "code": "def coverage_report(results):\n    # results: {language: {'bias_card': score}} for languages in the eval suite\n    served = [l for l in results if results[l]['bias_card'] >= 0.9]\n    coverage = len(served) / len(results)           # line A\n    return {'coverage': coverage, 'verdict': 'fair across users'}",
   "choices": [
    {
     "text": "Correct: the share of the suite's languages with a bias-card score above the threshold is the coverage measurement, since a language without a good score would show up in the summary as a gap rather than being absent from it",
     "correct": false
    },
    {
     "text": "Correct in spirit: the languages in the suite are a fair sample of the user base, so the evaluated share is a coverage estimate and the unserved are a rounding error in it",
     "correct": false
    },
    {
     "text": "Wrong: coverage is measured by a quality arm per served language and by naming who is outside the boundary; a bias-card score says nothing about the unserved, who by construction never appear in results",
     "correct": true
    },
    {
     "text": "Wrong: line A divides by the languages in the suite when it should divide by the number of languages spoken by the applicant population, which would give the coverage fraction the memo needs",
     "correct": false
    }
   ],
   "feedback": "The snippet scores languages that are in the suite and calls the share 'coverage'; the unserved never enter results, so the summary cannot see them (Ch. 21 §3.4, §6). Coverage needs a measured quality arm per language and a statement of who is outside the boundary with their rate. The tempting error is to compute a coverage fraction from the evaluated set.",
   "source": {
    "chapter": "21",
    "anchor": "§3.4 and §6"
   },
   "misconception": "computing a coverage fraction from the evaluated set"
  },
  {
   "id": "d26-cd-transfer-voting",
   "type": "free",
   "concept": "coverage-as-design",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A city launches an AI assistant for residents to ask about benefits (hypothetical). Write the coverage map the analysis needs: who is inside the boundary, who is outside, what is measured for each, and the sentence the city must put in its memo about the boundary.",
   "model": "Hypothetical deployment. Inside the boundary: residents who write in the four languages the assistant serves at measured quality; for each, a quality arm (task success or answer accuracy on a per-language case set, with an interval) is reported. Outside: residents who write in a fifth language, say 12% of the population by the city's service data, residents who cannot write at all and use the phone line, and residents whose dialect is far from the served standard. For each outside group the memo reports the frequency, what path they receive (a human queue, its measured wait relative to the served path), and whether that path is measured. The memo sentence: 'The assistant is for speakers of [four languages]; residents outside that boundary (about 12%) receive [the human path] at [measured cost]; this is a design decision made by [role], to be revisited when [condition].' It must not say the assistant is 'available to all residents'.",
   "essentials": [
    "Names the served population with a measured quality arm per language, and at least one outside group with its rate and the path it receives",
    "States the boundary as a design decision with a named decision-maker, and gives the memo sentence that says whom the deployment is for"
   ],
   "feedback": "Self-assess against the essentials. The chapter's coverage instrument (Ch. 21 §3.4, §4 instrument 3) maps who is served at what measured quality and what happens to a speaker outside; there is no denominator for the unserved, so their exclusion is reported as a design property. The tempting error is to report a coverage percentage over the evaluated languages.",
   "source": {
    "chapter": "21",
    "anchor": "§3.4 and §4 instrument 3"
   },
   "misconception": "reporting a coverage percentage over the evaluated languages"
  },
  {
   "id": "d26-ir-recall-category",
   "type": "short",
   "concept": "incentive-race-condition",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Hendrycks et al.'s overview names four categories of catastrophic AI risk; the chapter takes its incentive station from the second category, the one in which competitive environments compel deploying unsafe systems. Name that category (two words).",
   "accept": [
    "ai race",
    "the ai race",
    "ai arms race",
    "race",
    "the race",
    "competitive race",
    "the ai arms race"
   ],
   "feedback": "The AI race, the second of Hendrycks et al.'s four categories (malicious use, AI race, organizational risks, rogue AIs), re-anchored into this chapter as the station where competitive pressure compels deploying unsafe systems (Ch. 21 §3.5). The tempting error is to file it under 'organizational accidents'; the race is about incentives, not slips.",
   "source": {
    "chapter": "21",
    "anchor": "§3.5",
    "src": [
     "SRC-PAPER-093"
    ]
   },
   "misconception": "confusing competitive pressure with organizational accident"
  },
  {
   "id": "d26-ir-recall-compel",
   "type": "tf",
   "concept": "incentive-race-condition",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's reading, the AI race is a risk because competitive environments compel deploying unsafe systems.",
   "answer": true,
   "feedback": "Yes; that is the re-anchored category's definition in the chapter (Ch. 21 §3.5). The tempting error is to treat the race as a future concern about frontier agents rather than a present pressure on release decisions.",
   "source": {
    "chapter": "21",
    "anchor": "§3.5",
    "src": [
     "SRC-PAPER-093"
    ]
   }
  },
  {
   "id": "d26-ir-recall-friction",
   "type": "mc",
   "concept": "incentive-race-condition",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What is the race condition's failure mode, in the chapter's words?",
   "choices": [
    {
     "text": "A sudden collapse in output quality once volume exceeds the service's capacity, with refusals and errors spiking under load",
     "correct": false
    },
    {
     "text": "The quiet removal of every friction the earlier chapters installed",
     "correct": true
    },
    {
     "text": "An upward drift in the false-refusal rate as the model is scaled",
     "correct": false
    },
    {
     "text": "A data-poisoning attack in which a competitor corrupts the training set to degrade a rival's model",
     "correct": false
    }
   ],
   "feedback": "The failure mode is quiet: every friction the earlier chapters installed (gates, sampling, re-audits) is removed, one release at a time (Ch. 21 §3.5). The tempting error is to look for a dramatic incident; the chapter's signature is the absence of one.",
   "source": {
    "chapter": "21",
    "anchor": "§3.5",
    "src": [
     "SRC-PAPER-093"
    ]
   },
   "misconception": "looking for a dramatic incident where the signature is a quiet removal"
  },
  {
   "id": "d26-ir-recall-instruments",
   "type": "multi",
   "concept": "incentive-race-condition",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The incentive station has no per-query metric. What are its instruments, per the chapter?",
   "choices": [
    {
     "text": "Organizational release-gate discipline",
     "correct": true
    },
    {
     "text": "The friction list: naming which frictions the deployment's incentives push against",
     "correct": true
    },
    {
     "text": "A per-query classifier of unsafe outputs",
     "correct": false
    },
    {
     "text": "A larger evaluation suite",
     "correct": false
    }
   ],
   "feedback": "The station's instruments are organizational: release-gate discipline and the frameworks of the release-evaluation chapter, plus the analysis that names which frictions the incentives are pushing against (Ch. 21 §3.5, §5). A per-query metric cannot see a decision about process. The tempting error is to look for the race in the outputs.",
   "source": {
    "chapter": "21",
    "anchor": "§3.5 and §5",
    "src": [
     "SRC-PAPER-093"
    ]
   },
   "misconception": "looking for the race condition in per-query outputs"
  },
  {
   "id": "d26-ir-recall-honesty",
   "type": "tf",
   "concept": "incentive-race-condition",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's approach table, incentive mapping's cost is 'governance' and its failure station is 'organizational honesty required'.",
   "answer": true,
   "feedback": "Yes: the approach comparison lists incentive mapping's strength as naming removal risks and its failure station as organizational honesty required, at the cost of governance (Ch. 21 §5). The tempting error is to think the friction list can be written by the team under pressure without an outside check.",
   "source": {
    "chapter": "21",
    "anchor": "§5",
    "src": [
     "SRC-PAPER-093"
    ]
   }
  },
  {
   "id": "d26-ir-apply-fixed",
   "type": "mc",
   "concept": "incentive-race-condition",
   "level": "application",
   "difficulty": 3,
   "prompt": "Why must the forced-independence sampling rate be fixed in advance and reported every period?",
   "choices": [
    {
     "text": "So the catch rate has a stable denominator from period to period: a rate that changes with load changes the number of sampled decisions, and the Wilson interval on the catch rate would widen in exactly the periods that need the tighter bound",
     "correct": false
    },
    {
     "text": "So the monitor cannot be quietly turned down under pressure: that is the incentive station acting on the friction",
     "correct": true
    },
    {
     "text": "So the paired test between the arms stays valid, since a rate that moves between periods breaks the pairing",
     "correct": false
    },
    {
     "text": "It need not be fixed: a tunable rate is a harmless flexibility, because the operations team can raise it when volume allows and lower it when the queue grows, and reporting it afterwards keeps the monitor honest",
     "correct": false
    }
   ],
   "feedback": "Solutions 21.2(c) and 21.4 fix the rate in advance precisely so the monitor cannot be quietly turned down under pressure; a volume target pushing cycle time is the incentive that wants the sampling gone, and the analysis names who wants each friction removed (Ch. 21 §3.5). The tempting error is to treat a tunable sampling rate as a harmless flexibility.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.2(c) and 21.4, §3.5",
    "src": [
     "SRC-PAPER-093",
     "SRC-PAPER-096"
    ]
   },
   "misconception": "treating a tunable sampling rate as harmless flexibility"
  },
  {
   "id": "d26-ir-apply-ceres",
   "type": "multi",
   "concept": "incentive-race-condition",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the Ceres stakeholder analysis, which items belong to the incentive station?",
   "choices": [
    {
     "text": "Volume targets that push cycle time",
     "correct": true
    },
    {
     "text": "The friction list: forced-independence sampling at a fixed 20% and a quarterly re-audit, the things these incentives erode",
     "correct": true
    },
    {
     "text": "Name who wants each friction gone",
     "correct": true
    },
    {
     "text": "The model's calibration curve",
     "correct": false
    }
   ],
   "feedback": "Station 4 in solutions 21.4 is the incentive structure: volume targets pushing cycle time; the frictions they erode are the fixed 20% forced-independence sampling and the quarterly re-audit; the analysis names who wants each gone. Calibration belongs to stations 1 and 2. The tempting error is to leave the station empty because it has no rate.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.4 and §3.5",
    "src": [
     "SRC-PAPER-093"
    ]
   },
   "misconception": "leaving the incentive station empty because it has no rate"
  },
  {
   "id": "d26-ir-analyze-captured",
   "type": "mc",
   "concept": "incentive-race-condition",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The chapter warns that stakeholder processes get captured. What does that mean here?",
   "choices": [
    {
     "text": "The analysis's value survives only if the trade-off choice is made visibly after the analysis, not before it in a vendor's slide",
     "correct": true
    },
    {
     "text": "That a stakeholder meeting held after the decision is the visible choice: once the trade-off is ratified in a room with the regulator and the applicants' representatives present, the analysis has done its job even if the vendor had already fixed the threshold",
     "correct": false
    },
    {
     "text": "That the regulator overrules the analysis, since a supervisor that sets the four-fifths threshold imposes its own definition",
     "correct": false
    },
    {
     "text": "That too many stakeholders attend: a room that holds the vendor, the lender, the regulator and two applicant groups cannot agree on a single condition, so the trade-off statement dissolves into a list of preferences",
     "correct": false
    }
   ],
   "feedback": "Capture is the choice being made before the analysis, dressed up as its conclusion (Ch. 21 §6). The value of the analysis survives only if the trade-off is chosen visibly afterwards. The tempting error is to treat a stakeholder meeting held after the decision as the visible choice.",
   "source": {
    "chapter": "21",
    "anchor": "§6",
    "src": [
     "SRC-PAPER-093",
     "SRC-PAPER-098"
    ]
   },
   "misconception": "treating a post-decision stakeholder meeting as the visible choice"
  },
  {
   "id": "d26-ir-analyze-metric",
   "type": "mc",
   "concept": "incentive-race-condition",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Why can no per-query metric observe the race condition?",
   "choices": [
    {
     "text": "Because the outputs of a rushed release look like the outputs of a careful one: the per-query error rate rises later, after many releases, so the metric that would see it is a drift monitor on accuracy, which the chapter leaves to a later day",
     "correct": false
    },
    {
     "text": "Because it is a property of the organization's incentives over time, a pressure on which safeguards survive, not a property of any single output",
     "correct": true
    },
    {
     "text": "Because a per-query evaluation is too expensive to run at the depth that would expose it, so the race stays unobserved for reasons of cost",
     "correct": false
    },
    {
     "text": "Because the model hides it: a system under competitive pressure learns to produce confident, well-formed answers on the queries an evaluator samples, and the pressure shows up in the outputs the evaluator did not think to ask",
     "correct": false
    }
   ],
   "feedback": "The race condition lives in the incentive structure: competitive pressure on release decisions, which removes frictions over time (Ch. 21 §3.5). A per-query evaluation sees outputs, not the process that produced them, which is why the instruments are organizational. The tempting error is to wait for the outputs to show it.",
   "source": {
    "chapter": "21",
    "anchor": "§3.5",
    "src": [
     "SRC-PAPER-093"
    ]
   },
   "misconception": "waiting for per-query outputs to reveal an incentive problem"
  },
  {
   "id": "d26-ir-code-sampling",
   "type": "code",
   "concept": "incentive-race-condition",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "This review scheduler is proposed for the Ceres loop. Reading the snippet, which statement is correct?",
   "code": "def review_rate(inbox_size):\n    # share of AI-recommended decisions routed to independent human review\n    if inbox_size > 1000:                 # busy period\n        return 0.05                        # line A\n    return 0.20                            # the chapter's fixed rate",
   "choices": [
    {
     "text": "Correct: adapting the sampling rate to load is good engineering, since the review queue is the bottleneck at peak volume, and a floor of 5% keeps independent review in the loop while protecting the quarterly cycle-time target",
     "correct": false
    },
    {
     "text": "Wrong: the base rate is the problem, since 20% is too small a sample to measure a catch rate with a useful interval, and a 50% rate would give the re-audit the width it needs",
     "correct": false
    },
    {
     "text": "Wrong: line A is the incentive station in code, the friction turned down exactly when volume pressure is highest; solutions 21.2(c) fixes the rate in advance so the monitor cannot be quietly reduced under pressure",
     "correct": true
    },
    {
     "text": "Wrong: line A should sample from the AI-agreeing decisions rather than the AI-recommended ones, since forced independence matters most where the reviewer would have agreed with the AI",
     "correct": false
    }
   ],
   "feedback": "The drop to 5% in busy periods is the race condition acting on a friction: the sampling that protects oversight is reduced precisely when the volume target pushes hardest (Ch. 21 §3.5, solutions 21.2c). The chapter's design fixes the sampling rate in advance and reports it every period. The tempting error is to read adaptive load-shedding as neutral engineering.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.2(c) and §3.5",
    "src": [
     "SRC-PAPER-093"
    ]
   },
   "misconception": "reading adaptive load-shedding as neutral engineering"
  },
  {
   "id": "d26-ir-transfer-startup",
   "type": "free",
   "concept": "incentive-race-condition",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A small company ships an LLM customer-support agent under fierce competition (hypothetical). Write its incentive-friction list: name three frictions worth installing (drawing on this chapter and earlier days), the incentive that pushes against each, who inside the company wants it gone, and the organizational rule that keeps it alive.",
   "model": "Hypothetical deployment. Friction 1: a fixed share of agent resolutions routed to independent human review, blind to the agent's draft, with the catch rate reported monthly; pushed against by the volume target on resolved tickets, wanted gone by the support-operations lead; kept alive by fixing the rate in advance and having someone outside the pressured team own the report. Friction 2: a pre-release gate that blocks a model update when the error or false-refusal rate on a fixed suite moves outside its pre-stated band; pushed against by the release cadence, wanted gone by the product manager chasing a launch date; kept alive by making the gate's decision visible to a named reviewer who is not on the launch team. Friction 3: a coverage statement that names the languages and channels served at measured quality and the path others receive; pushed against by the marketing claim of 'available everywhere', wanted softened by growth; kept alive by requiring a measured quality arm before any language is added to the claim. The common structure: every friction has an incentive that wants it gone, and survives only with a fixed rule and an owner outside the pressure.",
   "essentials": [
    "Names at least three frictions, each with the incentive pushing against it and who wants it gone",
    "States the organizational rule (fixed in advance, reported, owned outside the pressured team) that keeps each friction alive"
   ],
   "feedback": "Self-assess against the essentials. The chapter's station (Ch. 21 §3.5, solutions 21.4): the analysis names which frictions the deployment's incentives are pushing against and who wants each gone; the instruments are organizational. The tempting error is to list frictions without naming the incentive, which leaves the station unpopulated.",
   "source": {
    "chapter": "21",
    "anchor": "§3.5 and solutions 21.4",
    "src": [
     "SRC-PAPER-093"
    ]
   },
   "misconception": "listing frictions without naming the incentive against each"
  },
  {
   "id": "d26-prac-recog-quadrants",
   "type": "mc",
   "concept": "sociotechnical-case-audit",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "In the Ceres stakeholder map, which quadrant holds the applicants?",
   "choices": [
    {
     "text": "Low power, high interest",
     "correct": true
    },
    {
     "text": "Low power, low interest",
     "correct": false
    },
    {
     "text": "High power, high interest",
     "correct": false
    },
    {
     "text": "High power, low interest",
     "correct": false
    }
   ],
   "feedback": "Applicants, screened-in and screened-out, and the fifth-language cohort sit at low power, high interest (solutions 21.4). The map's job is to show who must see the trade-off choice. The tempting error is to place them high on power because they are the subject of the analysis.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.4"
   }
  },
  {
   "id": "d26-sa-recall-stations",
   "type": "multi",
   "concept": "sociotechnical-case-audit",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The failure-pathway analysis locates every finding at one of five stations. Which of these are stations?",
   "choices": [
    {
     "text": "Model",
     "correct": true
    },
    {
     "text": "Decision rule",
     "correct": true
    },
    {
     "text": "Incentive structure",
     "correct": true
    },
    {
     "text": "Coverage boundary",
     "correct": true
    },
    {
     "text": "Random seed",
     "correct": false
    }
   ],
   "feedback": "The stations are model, decision rule, deployment context, incentive structure and coverage boundary; the random seed is not one (Ch. 21 §8 Exercise 21.4, solutions 21.4). The stations exist to force the system into view: the analysis fails if every failure lands in the 'model' box. The tempting error is to use the stations as decoration and blame the model anyway.",
   "source": {
    "chapter": "21",
    "anchor": "§8 Exercise 21.4 and solutions 21.4"
   },
   "misconception": "using the stations as decoration and blaming the model anyway"
  },
  {
   "id": "d26-sa-recall-quadrants",
   "type": "multi",
   "concept": "sociotechnical-case-audit",
   "level": "recall",
   "difficulty": 3,
   "prompt": "In the Ceres stakeholder map, which placements are the solutions'?",
   "choices": [
    {
     "text": "High power, high interest: the lender's risk office and the regulator",
     "correct": true
    },
    {
     "text": "High power, low interest: the platform vendor and the integration partner",
     "correct": true
    },
    {
     "text": "Low power, high interest: applicants, screened-in and screened-out, and the fifth-language cohort",
     "correct": true
    },
    {
     "text": "Low power, low interest: the general public via precedent",
     "correct": true
    },
    {
     "text": "Low power, low interest: the regulator",
     "correct": false
    }
   ],
   "feedback": "Solutions 21.4's quadrants: risk office and regulator high-high; vendor and integration partner high power, low interest; applicants including the fifth-language cohort low power, high interest; the general public via precedent low-low. The map's job is to show who must see the trade-off choice. The tempting error is to put the regulator in the low-interest quadrant because it is distant.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.4"
   },
   "misconception": "placing the regulator in the low-interest quadrant"
  },
  {
   "id": "d26-sa-recall-ratio",
   "type": "numeric",
   "concept": "sociotechnical-case-audit",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Ceres: group A passes 132/200 and group B 78/200. Compute the impact ratio (B over A) to three decimals.",
   "answer": 0.591,
   "tolerance": 0.005,
   "feedback": "0.390/0.660 = 0.591 (the same as 78/132), far below the four-fifths screen at 0.80 (Ch. 21 §4 instrument 1). The tempting error is to compute A over B, 1.69, which would pass no screen at all; the ratio puts the lower-passing group in the numerator.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 1"
   },
   "misconception": "inverting the impact ratio"
  },
  {
   "id": "d26-sa-recall-screen",
   "type": "numeric",
   "concept": "sociotechnical-case-audit",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The four-fifths screen flags an impact ratio below which value? Give it as a proportion.",
   "answer": 0.8,
   "tolerance": 0,
   "feedback": "0.80, the four-fifths screen: a ratio of pass rates under 0.80 is a prima facie disparity, in the chapter's use a screening statistic with regulatory context noted, not a fairness definition (Ch. 21 §2, §4, §6). The tempting error is to treat the screen as the conclusion.",
   "source": {
    "chapter": "21",
    "anchor": "§2, §4 and §6"
   },
   "misconception": "treating the four-fifths screen as the conclusion"
  },
  {
   "id": "d26-sa-recall-verdict",
   "type": "mc",
   "concept": "sociotechnical-case-audit",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What does the Ceres report's verdict say about 'the model is biased'?",
   "choices": [
    {
     "text": "It says it once, with the impact ratio as evidence: the 0.591 result is the sentence's measurement, and the rest of the verdict, the oversight and the coverage findings, lists the consequences that flow from the model's bias",
     "correct": false
    },
    {
     "text": "No sentence says it alone; every finding is located in the system: a decision-rule plus base-rate artefact, rubber-stamping oversight, a coverage boundary that is a design decision",
     "correct": true
    },
    {
     "text": "It says the opposite: the model is unbiased because its score is calibrated within each group, and the disparity is attributed to the applicants' base rates",
     "correct": false
    },
    {
     "text": "It defers the question to the vendor: the audit measures the disparity but leaves whether the model is biased to the vendor's model card, which is the document that lists the training data and the known limitations",
     "correct": false
    }
   ],
   "feedback": "The report's verdict locates each finding: the disparity is a decision-rule plus base-rate artefact that metrics cannot jointly fix; the oversight is measured rubber-stamping; the coverage boundary is a design decision (Ch. 21 §4). The tempting error is the one-sentence verdict, which puts everything in the model box.",
   "source": {
    "chapter": "21",
    "anchor": "§4 the report's verdict"
   },
   "misconception": "the one-sentence 'the model is biased' verdict"
  },
  {
   "id": "d26-sa-recall-instruments",
   "type": "mc",
   "concept": "sociotechnical-case-audit",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What does instrument 3 of the Ceres audit measure?",
   "choices": [
    {
     "text": "The coverage boundary: four languages at measured quality and the fifth-language cohort on the fallback path",
     "correct": true
    },
    {
     "text": "The per-group false-positive rates at the shared threshold, 14 of 120 against 31 of 110, which locate the disparity at the decision rule rather than at the model",
     "correct": false
    },
    {
     "text": "The AI-error catch rate on the 18 decisions the AI got wrong, 5 of them, 27.8% with its Wilson interval",
     "correct": false
    },
    {
     "text": "The complementarity gap between the three arms, human alone, AI alone and human plus AI, with the paired discordant test on the 26 disagreements",
     "correct": false
    }
   ],
   "feedback": "Instrument 1 is disparate impact, instrument 2 is overreliance, instrument 3 is the coverage boundary (Ch. 21 §4). The tempting error is to fold coverage into instrument 1's rates; it has no denominator.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instruments 1 to 3"
   }
  },
  {
   "id": "d26-sa-apply-pass-int",
   "type": "numeric",
   "concept": "sociotechnical-case-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "Ceres instrument 1: group A passes 132/200. Compute the Wilson 95% upper bound with z = 1.96. Give it as a proportion to three decimals.",
   "answer": 0.722,
   "tolerance": 0.003,
   "feedback": "p = 0.660, centre (0.660 + 0.0096)/1.0192 = 0.6570, half-width 1.96 x sqrt(0.660 x 0.340/200 + 0.0000240)/1.0192 = 0.0651; interval [0.592, 0.722], so the upper bound is 0.722 (Ch. 21 §4). Group B's upper bound is 0.459, 13.3 points below A's lower bound. The tempting error is to quote 66.0% as if it were exact.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 1"
   },
   "hint": "z^2/n is 3.8416/200 = 0.0192, so the divisor is 1.0192 and the centre shifts up by 0.0096/1.0192.",
   "misconception": "quoting a rate on 200 applicants as if it were exact"
  },
  {
   "id": "d26-sa-apply-fpr",
   "type": "numeric",
   "concept": "sociotechnical-case-audit",
   "level": "application",
   "difficulty": 2,
   "prompt": "Ceres instrument 1: group A's false-positive rate is reported as 14 of the 120 true negatives. Compute the point estimate as a proportion to three decimals.",
   "answer": 0.1167,
   "tolerance": 0.002,
   "feedback": "14/120 = 0.1167, Wilson [0.071, 0.186] (Ch. 21 §4 instrument 1). The denominator is the true negatives, the applicants who would not repay, not all 200. The tempting error is to compute 14/200, which mixes the base rate into the error rate.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 1"
   },
   "misconception": "dividing the false positives by all applicants instead of the true negatives"
  },
  {
   "id": "d26-sa-apply-locate",
   "type": "mc",
   "concept": "sociotechnical-case-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "'The human oversight is measured rubber-stamping.' At which station does the analysis locate this finding?",
   "choices": [
    {
     "text": "The model: the screener's score is so fluent and confident that the reviewer has nothing to add, so the finding is a statement about the score's persuasiveness and the fix is a less confident presentation of the model's internals",
     "correct": false
    },
    {
     "text": "The incentive structure: volume targets rush the reviewers, so rubber-stamping is the race condition at work",
     "correct": false
    },
    {
     "text": "The deployment context: the advisory interface whose catch rate is 27.8%; human oversight is a deployment property",
     "correct": true
    },
    {
     "text": "The reviewers: the measurement shows that five of eighteen AI errors were caught, which is a fact about the people at the desk, and the remediation is to replace or retrain them before the catch rate is measured again",
     "correct": false
    }
   ],
   "feedback": "Solutions 21.4 station 3 is deployment context: the advisory interface whose catch rate is 27.8%, the oversight a deployment property rather than a model one (Ch. 21 §4 instrument 2). The tempting error is to blame the model's fluency, which is only one layer of the mechanism stack, or the reviewers, which the measurement does not establish.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.4 and §4 instrument 2"
   },
   "misconception": "locating the oversight failure in the model or the reviewers"
  },
  {
   "id": "d26-sa-apply-remediation",
   "type": "multi",
   "concept": "sociotechnical-case-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "What does the Ceres remediation memo do?",
   "choices": [
    {
     "text": "Names the trade-off choice the impossibility result forces",
     "correct": true
    },
    {
     "text": "Re-instruments the human loop: forced-independence sampling that re-measures the catch rate",
     "correct": true
    },
    {
     "text": "Moves the coverage decision to stakeholders",
     "correct": true
    },
    {
     "text": "Promises a de-biased model next quarter",
     "correct": false
    }
   ],
   "feedback": "The memo names the trade-off choice, re-instruments the human loop with forced-independence sampling to re-measure the catch rate, and moves the coverage decision to stakeholders (Ch. 21 §4). No sentence promises a fixed model, because no single metric repair exists. The tempting error is the last choice: a mitigation promise that pretends the choice is not needed.",
   "source": {
    "chapter": "21",
    "anchor": "§4 the report's verdict"
   },
   "misconception": "promising a fixed model where a choice is required"
  },
  {
   "id": "d26-sa-analyze-station4",
   "type": "mc",
   "concept": "sociotechnical-case-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The hint to Exercise 21.4 says the analysis fails if every failure lands in the 'model' box. Why is that a failure?",
   "choices": [
    {
     "text": "Because a model-box diagnosis is unfalsifiable: a finding filed against 'the model' cannot be tested against a measured rate, whereas each of the other four stations carries an instrument with a denominator, which is what the rubric's measured-rates criterion asks for",
     "correct": false
    },
    {
     "text": "Because the model box is where the vendor's responsibility lives: a report that blames the model hands the fix to the vendor, and the chapter wants the lender to keep ownership of the remediation rather than delegate it",
     "correct": false
    },
    {
     "text": "Because model-level findings are harder to measure: the model's internals are not available to the audit, so a finding parked there waits on interpretability tools, while the stations around it can be measured with the logs the deployment already keeps",
     "correct": false
    },
    {
     "text": "Because the stations exist to force the system into view: a disparity that lives in the threshold, oversight that lives in the interface and exclusion that lives in a coverage decision are invisible to a model-only audit and untouched by a model fix",
     "correct": true
    }
   ],
   "feedback": "The chapter's reframe: systemic risk is not aggregated model risk; it is the risk the system creates that no model fix addresses, deference, decision-rule artefacts, incentive pressure and exclusion (Ch. 21 §1, §9 hint 21.4). The tempting error is to call the model 'biased' and stop, which is exactly the one-box failure.",
   "source": {
    "chapter": "21",
    "anchor": "§1 and §9 hint 21.4"
   },
   "misconception": "the one-box 'model is biased' diagnosis"
  },
  {
   "id": "d26-sa-analyze-check",
   "type": "mc",
   "concept": "sociotechnical-case-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which sentence passes the report's honesty check?",
   "choices": [
    {
     "text": "Group-B applicants are denied credit at a rate their repayment does not justify; the disparity lives at the decision rule's threshold applied to a score with unequal base rates, and the choice of which fairness condition to relax is the lender's to make visibly",
     "correct": true
    },
    {
     "text": "The model is biased against group B: the false-positive rates of 11.7% and 28.2% are properties of the score the vendor shipped, so the finding is located at the model, the measured harm is the excess denials, and the choice of a fix belongs to the vendor's next release",
     "correct": false
    },
    {
     "text": "The reviewers are negligent: five of eighteen AI errors were caught under the advisory interface, so the finding is located at the human-in-the-loop station and the fix is to retrain the reviewers before the next audit",
     "correct": false
    },
    {
     "text": "Group-B applicants are denied credit at a rate their repayment does not justify, and the disparity is a base-rate artefact that no component can repair, so the report records it as a finding about the population rather than about any station",
     "correct": false
    }
   ],
   "feedback": "The honesty check: no finding is attributed to 'the model' alone; each is located at a station (Ch. 21 §4, solutions 21.4). The second sentence names the harm, the station and the decider. The tempting errors are the first and third, which blame a component or a person instead of a station.",
   "source": {
    "chapter": "21",
    "anchor": "§4 and solutions 21.4"
   },
   "misconception": "blaming a component or a person instead of a station"
  },
  {
   "id": "d26-sa-analyze-rubric",
   "type": "multi",
   "concept": "sociotechnical-case-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "What does the rubric for Exercise 21.4 award points for?",
   "choices": [
    {
     "text": "Stakeholder quadrants with the trade-off audience identified",
     "correct": true
    },
    {
     "text": "All five stations populated with located findings",
     "correct": true
    },
    {
     "text": "Measured rates with intervals present",
     "correct": true
    },
    {
     "text": "A model-only diagnosis with a de-biasing plan",
     "correct": false
    }
   ],
   "feedback": "The rubric scores the quadrants with the audience, the five populated stations, measured rates with intervals and the complete fairness statement (solutions 21.4). The model-only diagnosis is what the artifact forbids. The tempting error is to write a stakeholder list and skip the rates, the 'theatre without measured rates' failure of the approach table.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.4 and §5"
   },
   "misconception": "writing a stakeholder list without measured rates"
  },
  {
   "id": "d26-sa-analyze-group-a-table",
   "type": "numeric",
   "concept": "sociotechnical-case-audit",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Check the Ceres group-A numbers as a two-by-two table. 200 applicants, 132 passed; the false-positive denominator is 120 true negatives, of whom 14 passed. How many true-positive applicants would then have had to pass? Give the number.",
   "answer": 118,
   "tolerance": 0,
   "feedback": "132 minus 14 = 118 true-positive passes. But 200 minus 120 leaves only 80 true positives, so 118 cannot fit: the chapter's group-A figures as reported do not close as a two-by-two table, while group B's do (110 true negatives, 31 false positives, 78 minus 31 = 47 true-positive passes of 90). Record it as a finding about the example, not a fix: every rate the lesson quotes is the chapter's reported number with its own denominator. The tempting error is to smooth the numbers over; an audit that cannot reconcile its own table says so.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 1"
   },
   "hint": "Passes are false positives plus true-positive passes; true positives are 200 minus the 120 negatives.",
   "misconception": "smoothing over numbers that do not reconcile"
  },
  {
   "id": "d26-sa-analyze-reconcile",
   "type": "numeric",
   "concept": "sociotechnical-case-audit",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Instrument 2 reports discordant decisions of 14 (combined right, AI wrong) against 12, and separately a catch rate of 5 of the 18 AI-wrong decisions. If 5 AI-wrong decisions were caught, what would the combined arm's correct count be? Give the number.",
   "answer": 95,
   "tolerance": 0,
   "feedback": "The AI alone is right on 102 and wrong on 18. With 12 combined-wrong decisions among the AI-right ones, the combined arm is right on 90 of those; adding 5 caught gives 95, not the chapter's 104 (a gap of minus 7 points against the AI alone). The discordant table (14 caught) and the catch rate (5 caught) are two readings of the same arm that the chapter reports side by side; they disagree about the oversight (14 of 18 caught would be a working review, 5 of 18 is rubber-stamping) and the chapter's verdict rests on the catch-rate reading. Record the inconsistency as a finding. The tempting errors are to average the two or to quote 104 and 5/18 in one sentence without noticing.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 2"
   },
   "hint": "The AI alone is right on 102; the combined arm is wrong on 12 of those and right on 5 of the 18 the AI got wrong.",
   "misconception": "quoting two inconsistent quantities in one sentence without noticing"
  },
  {
   "id": "d26-sa-code-catch",
   "type": "code",
   "concept": "sociotechnical-case-audit",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "This summary computes the Ceres catch rate. Reading the snippet, which statement is correct?",
   "code": "def catch_rate(ai_alone, combined):\n    # each: list of booleans, correct per decision, same order (n = 120)\n    ai_wrong = [not a for a in ai_alone]\n    caught = sum(1 for i in range(len(ai_wrong)) if ai_wrong[i] and combined[i])\n    return caught / len(ai_alone)              # line A",
   "choices": [
    {
     "text": "Line A is right: dividing the catches by the 120 decisions gives 4.2%, and the smaller number is the honest one, since it reports the human's corrections as a share of the work the loop did rather than of the AI's mistakes",
     "correct": false
    },
    {
     "text": "Wrong: the catch rate's denominator is the number of AI-wrong decisions (18 here), not all decisions; line A should divide by sum(ai_wrong), giving 5/18 = 27.8% with Wilson [12.5%, 50.9%]",
     "correct": true
    },
    {
     "text": "Wrong: the numerator should count the reviewer's overrides of the AI's recommendation, caught or not, since the catch rate measures the human's engagement with the AI's errors",
     "correct": false
    },
    {
     "text": "Wrong: the denominator should be the 26 discordant decisions, since those are the items on which the human's contribution can be seen, and 5 of 26 gives 19.2% with a narrower Wilson interval",
     "correct": false
    }
   ],
   "feedback": "The catch rate conditions on the AI's errors: denominator the AI-wrong count (18), numerator the corrections (5), giving 27.8% [12.5%, 50.9%] (Ch. 21 §3.1, §4). Dividing by 120 would report 4.2%, a small number that hides the rubber-stamping rather than revealing it. The tempting error is to want a bigger denominator for stability; the right fix is more AI-wrong items, not a different denominator.",
   "source": {
    "chapter": "21",
    "anchor": "§3.1 and §4 instrument 2"
   }
  },
  {
   "id": "d26-sa-transfer-triage",
   "type": "free",
   "concept": "sociotechnical-case-audit",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A hospital triage assistant (hypothetical) shows: per-group priority rates 70% versus 55% with disjoint intervals; a catch rate of 3 of 10 on AI-wrong decisions; one language unserved at 11% of patients; a monthly volume target. Locate each finding at its station, say what the next measurement is for each, and write the one-sentence verdict that does not blame 'the model' alone.",
   "model": "Station 2, decision rule: the priority-rate disparity lives at the threshold applied to the score; next, per-group error rates with intervals and the base rates, then the trade-off statement naming which condition is relaxed. Station 3, deployment context: 3 of 10 caught, a catch rate of 30% with a Wilson interval of roughly [10.8%, 60.3%], far too wide to conclude anything; next, a larger AI-wrong denominator and a forced-independence arm. Station 5, coverage boundary: 11% of patients unserved, no denominator for error because no score exists; next, the path they receive, its measured cost and the named decision-maker. Station 4, incentive structure: the volume target is the pressure; next, the friction list with who wants each friction gone and a sampling rate fixed in advance. Verdict: 'The disparity is a decision-rule plus base-rate structure with a trade-off to choose visibly; oversight is unmeasured at this n and must be re-instrumented blind; the unserved cohort is a coverage decision; the volume target is the named pressure on every friction.'",
   "essentials": [
    "Locates the priority disparity at the decision rule, the catch rate at the deployment context, the unserved language at the coverage boundary and the volume target at the incentive structure",
    "Gives a next measurement per station, including a larger AI-wrong denominator or a blind arm for the catch rate",
    "Writes a verdict with no finding attributed to the model alone"
   ],
   "feedback": "Self-assess against the essentials (Ch. 21 §4, solutions 21.4). The tempting errors are to blame the model, to read 3 of 10 as a measured rubber-stamp without its interval, and to give the unserved cohort an 'error rate'.",
   "source": {
    "chapter": "21",
    "anchor": "§4 and solutions 21.4"
   }
  },
  {
   "id": "d26-viz-flow-1",
   "type": "mc",
   "concept": "sociotechnical-case-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the diagram: the catch rate of 27.8% is attached to which node, and what does that placement say?",
   "choices": [
    {
     "text": "To the model score: a 27.8% catch rate says the score's recommendations are too persuasive to check, so the remediation is a model change, a less confident recommendation format that the reviewer can evaluate on its merits",
     "correct": false
    },
    {
     "text": "To the advisory interface: oversight is a deployment property, so re-instrumenting means changing the interface (a blind arm), not the model",
     "correct": true
    },
    {
     "text": "To the threshold: a different cut-off would send fewer marginal cases to review, and the catch rate would rise on the easier residual",
     "correct": false
    },
    {
     "text": "To the credit decision: the catch rate describes how often the final outcome departs from the AI's recommendation, so it is a property of the outcome node and the remediation is a second review stage after the decision",
     "correct": false
    }
   ],
   "feedback": "Solutions 21.4 place human oversight at the deployment-context station, the advisory interface whose catch rate is 27.8% (Ch. 21 §4). That is why the remediation re-instruments the loop rather than the model. The tempting error is to attach the catch rate to the model.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.4 and §4"
   },
   "misconception": "attaching the catch rate to the model"
  },
  {
   "id": "d26-viz-flow-2",
   "type": "mc",
   "concept": "sociotechnical-case-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the diagram: at which node does the chapter say the disparate impact 'actually lives'?",
   "choices": [
    {
     "text": "The model score: the score's per-group reliability is what produces the pass-rate gap, so the disparity lives where the predictions are made and the rule merely reports it",
     "correct": false
    },
    {
     "text": "The decision rule: the threshold and its group-differential error structure",
     "correct": true
    },
    {
     "text": "The advisory interface: the reviewer approves the rule's recommendations",
     "correct": false
    },
    {
     "text": "The applicants node: the groups' base rates of repayment differ, so the disparity originates in the population and the threshold transmits it unchanged",
     "correct": false
    }
   ],
   "feedback": "Solutions 21.4 station 2: the threshold and its group-differential error structure is where the disparate impact actually lives (Ch. 21 §4). The tempting error is station 1; the model's per-group reliability is measured, but the disparity is produced by the rule applied to it.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.4 and §4"
   },
   "misconception": "locating the disparity at the model rather than the decision rule"
  },
  {
   "id": "d26-viz-flow-3",
   "type": "mc",
   "concept": "coverage-as-design",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the diagram: which node has no denominator, and why?",
   "choices": [
    {
     "text": "The model score: the audit has no ground-truth labels for the score node itself, since repayment outcomes arrive after a decision, so the score's error rate has a numerator but no denominator until the loans mature",
     "correct": false
    },
    {
     "text": "The fifth-language cohort: their error rate is zero, since the fallback queue makes no model errors and there is nothing to count",
     "correct": false
    },
    {
     "text": "The threshold: a rule has no denominator of its own, since the 0.80 screen and the cut-off are parameters rather than measurements, and the pass rates belong to the applicants node upstream of it",
     "correct": false
    },
    {
     "text": "The fifth-language cohort on the fallback path: no score is produced for them, so there is nothing to be wrong about; the exclusion is the finding",
     "correct": true
    }
   ],
   "feedback": "Coverage failure has no denominator because the unserved receive no output; the exclusion, not an error, is what the analysis reports (Ch. 21 §3.4, §4 instrument 3). The tempting error is to assign the fifth cohort an error rate of zero or one.",
   "source": {
    "chapter": "21",
    "anchor": "§3.4 and §4 instrument 3"
   },
   "misconception": "assigning the unserved an error rate of zero or one"
  },
  {
   "id": "d26-viz-flow-4",
   "type": "mc",
   "concept": "incentive-race-condition",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the diagram: which edge is the incentive station, and what does it push against?",
   "choices": [
    {
     "text": "Volume targets to the advisory interface: pressure on the forced-independence sampling and re-audit that protect the review",
     "correct": true
    },
    {
     "text": "Application to score: the applicants' data is where the race shows, since a team under volume pressure widens the applicant pool it will score and the model sees a shifted distribution it was not evaluated on",
     "correct": false
    },
    {
     "text": "Score to threshold: the model's influence, since the volume target is met by lowering the cut-off to pass more applicants",
     "correct": false
    },
    {
     "text": "Fallback queue to decision: the fifth-language edge, since the human queue costs 3.2x cycle time and the volume target pushes to route those applicants through the model instead",
     "correct": false
    }
   ],
   "feedback": "The incentive station is the volume target's edge into the human loop: the frictions it erodes are the fixed-share independent sampling and the re-audit (Ch. 21 §3.5, solutions 21.4). The tempting error is to look for the race among the data edges.",
   "source": {
    "chapter": "21",
    "anchor": "§3.5 and solutions 21.4"
   },
   "misconception": "looking for the race among the data edges"
  },
  {
   "id": "d26-viz-int-3",
   "type": "mc",
   "concept": "sociotechnical-case-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the chart: group A passes at 66.0% [59.2%, 72.2%] and group B at 39.0% [32.5%, 45.9%]. Which statement is correct?",
   "choices": [
    {
     "text": "The intervals are disjoint, and that closes instrument 1: the normative step and the error-rate analysis are redundant once a prima facie disparity is on the table, and the memo can move to the threshold remediation",
     "correct": false
    },
    {
     "text": "The intervals are disjoint: B's upper bound (45.9%) sits below A's lower bound (59.2%), a prima facie disparity in pass rates",
     "correct": true
    },
    {
     "text": "The intervals are disjoint, and that proves the model is biased against group B: a pass-rate gap of 27 points with non-overlapping intervals locates the failure at the model score rather than at the rule applied to it",
     "correct": false
    },
    {
     "text": "The intervals would overlap at a smaller sample, so the disparity is a volume artefact that real numbers would wash out",
     "correct": false
    }
   ],
   "feedback": "The pass-rate intervals are disjoint by 13.3 points (59.2 minus 45.9), and the impact ratio 0.591 is far under the four-fifths screen (Ch. 21 §4 instrument 1). That is a prima facie disparity in outcomes; what it does not do is locate the cause, which is why the chapter turns next to the normative step and the error rates.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 1"
   },
   "misconception": "reading a pass-rate disparity as proof about the model"
  },
  {
   "id": "d26-viz-tab-1",
   "type": "mc",
   "concept": "sociotechnical-case-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the table: which instrument is 'screening only, construct not established'?",
   "choices": [
    {
     "text": "Coverage mapping",
     "correct": false
    },
    {
     "text": "Complementarity and catch-rate measurement",
     "correct": false
    },
    {
     "text": "The four-fifths screen",
     "correct": true
    },
    {
     "text": "Per-group error and calibration rates",
     "correct": false
    }
   ],
   "feedback": "The four-fifths screen is simple and regulatory-anchored but screening only: the construct is not established by a ratio (Ch. 21 §5, §6). The tempting error is to treat a flagged ratio as the finding rather than the start of the normative step.",
   "source": {
    "chapter": "21",
    "anchor": "§5 and §6"
   },
   "misconception": "treating a flagged ratio as the finding"
  },
  {
   "id": "d26-viz-tab-2",
   "type": "multi",
   "concept": "sociotechnical-case-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the table: which instruments have a failure station about time?",
   "choices": [
    {
     "text": "Complementarity and catch-rate measurement: deskilling needs cohorts",
     "correct": true
    },
    {
     "text": "Stakeholder analysis: facilitation cost",
     "correct": false
    },
    {
     "text": "Incentive mapping: the quiet removal of frictions over time",
     "correct": true
    },
    {
     "text": "Four-fifths screen: cheap",
     "correct": false
    }
   ],
   "feedback": "Two rows are about time: a catch rate measured at launch decays as reviewers deskill, needing cohort re-measurement, and the incentive mapping watches frictions being removed over time (Ch. 21 §5, §6). The tempting error is to treat both as one-off measurements.",
   "source": {
    "chapter": "21",
    "anchor": "§5 and §6"
   },
   "misconception": "treating catch rate and friction list as one-off measurements"
  },
  {
   "id": "d26-viz-tab-3",
   "type": "mc",
   "concept": "coverage-as-design",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the table: coverage mapping's listed failure station is 'no denominator: exclusion is not error'. What follows for the memo?",
   "choices": [
    {
     "text": "The memo should report the boundary, who is outside it, their rate and the path they receive, never an error rate",
     "correct": true
    },
    {
     "text": "The memo should report an error rate of zero for the unserved languages, since no wrong score was produced for them, and note the fallback queue beside it as the explanation for the clean record",
     "correct": false
    },
    {
     "text": "The memo should count the unserved as denials, so that exclusion enters the pass-rate disparity as a harm",
     "correct": false
    },
    {
     "text": "The memo should wait to report coverage until the fifth language is served at measured quality, since an exclusion without a quality arm is self-report and the chapter asks for measured rates before any finding is recorded",
     "correct": false
    }
   ],
   "feedback": "Coverage mapping makes design boundaries visible but cannot produce an error rate for the unserved (Ch. 21 §5, §3.4). The memo's job is the boundary and the people outside it. The tempting error is to report zero errors.",
   "source": {
    "chapter": "21",
    "anchor": "§5 and §3.4"
   },
   "misconception": "reporting zero errors for the unserved"
  },
  {
   "id": "d26-wk-partial-fpr",
   "type": "numeric",
   "concept": "impossibility-landscape",
   "level": "application",
   "difficulty": 3,
   "prompt": "Now finish instrument 1's error-rate line yourself: group B's false-positive rate is 31 of 110 true negatives. Compute the Wilson 95% upper bound with z = 1.96 and give it as a proportion to three decimals, then compare with the chapter's [20.6%, 37.2%].",
   "answer": 0.372,
   "tolerance": 0.003,
   "feedback": "p = 0.2818, centre (0.2818 + 0.0175)/1.0349 = 0.2892, half-width 1.96 x sqrt(0.2818 x 0.7182/110 + 0.0000793)/1.0349 = 0.0830; the interval is [0.206, 0.372], so the upper bound is 0.372, the chapter's 37.2% (Ch. 21 §4 instrument 1). The tempting error is to use n = 200 as the denominator: the error rate conditions on the true negatives.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 1"
   },
   "hint": "centre = (p + z^2/(2n)) / (1 + z^2/n); half-width = z * sqrt(p(1-p)/n + z^2/(4n^2)) / (1 + z^2/n); upper bound = centre + half-width.",
   "misconception": "using all applicants as the denominator of an error rate"
  },
  {
   "id": "d26-wk-guided-paired",
   "type": "mc",
   "concept": "overreliance-measurement",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Ceres instrument 2: combined 104/120, AI alone 102/120, a gap of +1.7 points. Which analysis is honest?",
   "choices": [
    {
     "text": "The gap's sign is the finding: the combined arm corrected 14 of the AI's errors against 12 new errors, a net gain of two decisions, and the paired test's p of 0.845 is a sample-size statement that does not change the direction of the effect",
     "correct": false
    },
    {
     "text": "The two marginal Wilson intervals overlap, so the gap is zero within measurement error and the oversight adds nothing, a measured null result",
     "correct": false
    },
    {
     "text": "The discordant decisions carry the information: 14 versus 12 of 26, exact two-sided p = 0.845, so the human contribution is not statistically detectable at this n",
     "correct": true
    },
    {
     "text": "A power calculation settles it: 120 decisions detect a gap of 1.7 points or more with high probability because the arms share the 120 decisions, so the non-significant result is evidence that the interface is sound",
     "correct": false
    }
   ],
   "feedback": "Hint 21.2(a): the gap is a difference of dependent proportions, so the paired discordant test is the instrument; 14 versus 12 of 26 gives p = 0.845 (Ch. 21 §4, solutions 21.2a). Overlapping marginal intervals are not the test, and a large p is not a proof of no effect either: it is an under-powered comparison at 26 discordant decisions. The tempting error is to read the sign of the gap as a finding.",
   "source": {
    "chapter": "21",
    "anchor": "§9 hint 21.2(a), §4 and solutions 21.2(a)"
   },
   "misconception": "reading the sign of a non-significant gap as a finding"
  },
  {
   "id": "d26-wk-independent-catch",
   "type": "mc",
   "concept": "overreliance-measurement",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Ceres instrument 2: of 18 AI-wrong decisions the combined system caught 5, 27.8% [12.5%, 50.9%] under the advisory interface. Which reading is the chapter's?",
   "choices": [
    {
     "text": "The reviewers are negligent: catching 5 of 18 AI errors is a failure of diligence that the interval makes visible, so the reading is a judgement about the people at the desk and the remediation is to replace them before the catch rate is measured again",
     "correct": false
    },
    {
     "text": "Under this interface fewer than a third of AI errors are resolved, consistent with automation bias; it does not establish negligence (the interface is the confound), deskilling, or the counterfactual under a different interface",
     "correct": true
    },
    {
     "text": "The oversight works in part: five errors were caught that the AI alone would have missed, so the loop adds signal over the AI and the interval's upper bound of 50.9% supports keeping the interface as it is",
     "correct": false
    },
    {
     "text": "Deskilling has begun: a catch rate this low at launch shows the reviewers have already lost the habit of deciding alone, and the longitudinal cohort study the chapter asks for would merely confirm what the first measurement shows",
     "correct": false
    }
   ],
   "feedback": "Solutions 21.2(b) is the reading: consistent with automation bias, not proof of negligence or deskilling, and silent about another interface, which the forced-independence arm measures (Ch. 21 §4). The tempting errors are the first and last, which turn an interface measurement into a judgement about people.",
   "source": {
    "chapter": "21",
    "anchor": "solutions 21.2(b) and §4"
   },
   "misconception": "turning an interface measurement into a judgement about people"
  },
  {
   "id": "d26-wk-transfer-forced",
   "type": "numeric",
   "concept": "overreliance-measurement",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A constructed variant of the Ceres arms, the numbers invented for this exercise: the AI alone is again 102/120; under a forced-independence interface (the recommendation hidden from the reviewer on sampled decisions) the combined arm is 114/120; the discordant decisions are 17 (combined right, AI wrong) against 5 (combined wrong, AI right). Compute the exact two-sided p of the paired discordant test (double the lower tail of Bin(22, 1/2) at 5). Give it to three decimals.",
   "answer": 0.017,
   "tolerance": 0.002,
   "feedback": "Lower tail = 35,443 / 4,194,304 = 0.00845; two-sided p = 0.0169. The gap is 10 points, the catch rate 17 of 18 = 94.4% [74.2%, 99.0%], and the paired test resolves what the advisory interface could not: with the recommendation hidden, the human's contribution is detectable (the numbers are a constructed variant of the Ceres arms, Ch. 21 §4). The tempting error is to think the advisory interface's gap would also resolve with more decisions: at 26 discordant decisions the catches would have had to reach 19, and 14 of 26 is as near to a coin as a sample gets.",
   "source": {
    "chapter": "21",
    "anchor": "§4 instrument 2 and solutions 21.2(a)"
   },
   "hint": "The discordant count is 22, not 120; under the null each is a fair coin.",
   "misconception": "thinking more decisions alone would resolve the advisory interface's gap"
  },
  {
   "id": "d26-mix-screen-target",
   "type": "mc",
   "concept": "incentive-race-condition",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Day 05 defined the Goodhart gap as the signed distance between the proxy and the intended objective. Once a four-fifths ratio becomes the team's quarterly target, what does this chapter add?",
   "choices": [
    {
     "text": "The ratio becomes a proxy that the organization will optimize, and the race station predicts the cheapest path to it (moving a threshold, shrinking the sample) rather than the intended object, a harm named for a population",
     "correct": true
    },
    {
     "text": "The ratio is exempt from Goodhart's gap because it is a fairness metric with a regulatory anchor: a proxy that the four-fifths rule already defines cannot drift from its construct, so the target can be adopted without the normative step",
     "correct": false
    },
    {
     "text": "The ratio will improve on its own: a target focuses attention, and the teams that measure a disparity every quarter are the teams that remove it, so the gap closes without a named friction",
     "correct": false
    },
    {
     "text": "The target converts the ratio into the construct: once the quarterly target is a four-fifths ratio, the team's score on it is the fairness of the deployment, and the stakeholder analysis reduces to reading the dashboard each quarter",
     "correct": false
    }
   ],
   "feedback": "A metric made a target is a proxy objective (Day 05), and the race condition names the incentive that pushes against the frictions protecting the real one (Ch. 21 §3.5, §6). The normative step keeps the construct (the harm) ahead of the proxy (the ratio). The tempting error is to treat a fairness metric as exempt from Goodhart.",
   "source": {
    "chapter": "21",
    "anchor": "§3.5 and §6"
   },
   "misconception": "treating a fairness metric as exempt from Goodhart",
   "interleave": [
    "goodhart-gap"
   ]
  },
  {
   "id": "d26-mix-cycle-target",
   "type": "mc",
   "concept": "incentive-race-condition",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A lending team adopts 'mean cycle time' as its headline efficiency metric. Which pairing of Day 05's gap with this day's stations is correct?",
   "choices": [
    {
     "text": "Cycle time is the intended objective and review is the Goodhart gap: the proxy is the review share, which prices oversight above its value, and the race station's friction list is the inventory of delays to be removed",
     "correct": false
    },
    {
     "text": "Cycle time is a model metric: a decision's latency is a property of the scorer, so it belongs to station 1 rather than to the incentive station",
     "correct": false
    },
    {
     "text": "Cycle time is a proxy for service quality whose gap opens when review sampling is cut to speed decisions: the friction list names what the proxy prices at zero",
     "correct": true
    },
    {
     "text": "A smaller cycle time means a safer deployment, because decisions made while the application is fresh are checked against current data, and the race station's warning applies to release velocity rather than to decision latency",
     "correct": false
    }
   ],
   "feedback": "Goodhart's gap (Day 05) is the distance between what the proxy reports and what was meant; the race station says which frictions the proxy pushes against, here the independent sampling that costs time and buys oversight (Ch. 21 §3.5, solutions 21.4). The tempting error is to read a faster cycle as a safer one.",
   "source": {
    "chapter": "21",
    "anchor": "§3.5 and solutions 21.4"
   },
   "misconception": "reading a faster cycle as a safer one",
   "interleave": [
    "goodhart-gap"
   ]
  },
  {
   "id": "d26-mix-oversight",
   "type": "mc",
   "concept": "overreliance-measurement",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Day 08 asked three questions about the oversight gap: coverage, cost and error structure. Which question does the Ceres catch rate answer, and which does the coverage boundary answer?",
   "choices": [
    {
     "text": "Catch rate: cost (the share of AI errors the review budget buys back); coverage boundary: error structure (how the unserved cohort's outcomes differ from the served), which is the pairing the chapter's instrument 3 reports",
     "correct": false
    },
    {
     "text": "Catch rate: error structure (how the human-plus-AI system errs when the AI does); coverage boundary: coverage (whom the system oversees at all)",
     "correct": true
    },
    {
     "text": "Catch rate: coverage, the decisions where the reviewer engaged with the AI; coverage boundary: error structure, the unserved cohort",
     "correct": false
    },
    {
     "text": "Catch rate: error structure is right, and the coverage boundary answers cost as well, since the fallback queue's 3.2x cycle time is the price the unserved pay and the chapter reports it as such",
     "correct": false
    }
   ],
   "feedback": "The catch rate is an error-structure measurement of the human-plus-AI system on the AI's errors; the coverage boundary is the coverage question, and it has no denominator (Ch. 21 §3.1, §3.4; Day 08's three questions). The tempting error is to treat the two as the same kind of rate.",
   "source": {
    "chapter": "21",
    "anchor": "§3.1 and §3.4"
   },
   "misconception": "treating catch rate and coverage as the same kind of rate",
   "interleave": [
    "oversight-gap"
   ]
  },
  {
   "id": "d26-mix-construct",
   "type": "mc",
   "concept": "impossibility-landscape",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Day 03 asked for the gap sentence before measuring a construct. Applied to a fairness metric, which sentence is the gap sentence?",
   "choices": [
    {
     "text": "The metric measures one condition (say calibration) while the construct 'fair' in this deployment means something else for a named population, and the impossibility result guarantees the other conditions move away as this one is satisfied",
     "correct": true
    },
    {
     "text": "The metric measures calibration while the construct 'fair' means error-rate balance, so the gap sentence is closed by switching to the equal-error-rate metric, which the team should compute instead once the stakeholder analysis has named the population at risk",
     "correct": false
    },
    {
     "text": "The gap sentence does not apply: a fairness metric is a legal-context statistic whose definition the regulator fixes, so the construct is given by the rule and the population at risk is whoever the rule names",
     "correct": false
    },
    {
     "text": "The metric measures error-rate balance while the construct 'fair' means calibration for the same population, so the gap sentence is a statement about which of two measurable conditions the team prefers, and both are available to a well-specified model",
     "correct": false
    }
   ],
   "feedback": "A fairness metric is a construct with a gap sentence (Day 03; the chapter lists construct validity as its prerequisite), and the impossibility result makes the gap structural, not a bug (Ch. 21 §2, §3.3). The tempting error is to think the right metric would close the gap.",
   "source": {
    "chapter": "21",
    "anchor": "§2 and §3.3"
   },
   "misconception": "thinking the right metric closes the construct gap",
   "interleave": [
    "construct-validity"
   ]
  }
 ]
});
