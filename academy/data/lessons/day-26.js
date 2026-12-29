ACADEMY_DEFINE("lesson.day-26", {
 "schema": 1,
 "id": "day-26",
 "title": "Sociotechnical and systemic risk",
 "phase": 4,
 "objectives": [
  "Compute the complementarity gap and the AI-error catch rate with Wilson intervals from a three-arm human-AI decision study, and run the exact paired test on the discordant decisions to say whether the human contribution is detectable",
  "Write the three normative statements (which population is at risk of which harm, which construct connects the model's output to it, whose definition of fair governs) before computing any group-disaggregated metric",
  "State the impossibility result and, for a deployment with unequal base rates, write the trade-off statement that names the condition chosen, the condition sacrificed and why",
  "Run a disparate-impact screen with per-group pass rates and false-positive rates, each with its denominator and Wilson interval, the impact ratio against the four-fifths screen, and the error-rate condition it cannot jointly satisfy",
  "Map a deployment's coverage boundary as exclusion with no denominator and its incentive-friction list as a station with no per-query metric, naming the stakeholders for each",
  "Assemble the stakeholder and failure-pathway analysis: stakeholder quadrants, every finding located at one of five stations, measured rates with intervals and the fairness trade-off statement, with no finding blamed on the model alone"
 ],
 "concepts": [
  {
   "id": "overreliance-measurement",
   "label": "Measuring the human in the loop",
   "oneLine": "The complementarity gap and the AI-error catch rate, each with an interval next to the human-alone and AI-alone baselines and a paired test on the discordant decisions, decide whether 'a human reviews everything' is a safety property or a story.",
   "prereqs": [
    "oversight-gap",
    "uncertainty-effect-size",
    "epistemics-uncertainty",
    "subgroup-reliability"
   ]
  },
  {
   "id": "normative-harm-naming",
   "label": "Naming the harm before the metric",
   "oneLine": "Before any group-disaggregated metric, state which population is at risk of which harm, which construct connects the model's output to that harm, and whose definition of fair is being operationalized.",
   "prereqs": [
    "construct-validity",
    "threat-hypothesis",
    "preference-audit"
   ]
  },
  {
   "id": "impossibility-landscape",
   "label": "The impossibility landscape",
   "oneLine": "Calibration, error-rate balance and predictive parity cannot all hold unless base rates are equal across groups, so choosing a fairness metric is choosing a trade-off that the release memo must state.",
   "prereqs": [
    "normative-harm-naming",
    "construct-validity",
    "baselines-and-metrics",
    "honesty-calibration-distinction"
   ]
  },
  {
   "id": "coverage-as-design",
   "label": "Coverage as a design decision",
   "oneLine": "A language the deployment does not serve has no error rate because it has no denominator; the exclusion is a design boundary the analysis maps and names, not a bug to patch.",
   "prereqs": [
    "modality-scoped-alignment",
    "baselines-and-metrics"
   ]
  },
  {
   "id": "incentive-race-condition",
   "label": "Incentives and the race condition",
   "oneLine": "Competitive pressure to deploy removes the frictions earlier chapters installed, so the analysis names which frictions the incentives push against even though no per-query metric observes them.",
   "prereqs": [
    "goodhart-gap",
    "proxy-objective",
    "causal-pathway",
    "release-gate-design"
   ]
  },
  {
   "id": "sociotechnical-case-audit",
   "label": "The Ceres loan-screening audit",
   "oneLine": "Five stations located in the system rather than blamed on the model: disparate impact with intervals, the paired overreliance test, the coverage boundary, the incentive friction list and the fairness trade-off statement.",
   "prereqs": [
    "overreliance-measurement",
    "normative-harm-naming",
    "impossibility-landscape",
    "coverage-as-design",
    "incentive-race-condition",
    "preference-audit",
    "paired-ledger",
    "release-gate-design",
    "release-framework-claims",
    "subgroup-reliability"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-096",
  "SRC-PAPER-097",
  "SRC-PAPER-098",
  "SRC-PAPER-099",
  "SRC-PAPER-093"
 ],
 "nonClaims": [
  "The Ceres loan-screening audit is the chapter's constructed teaching example on a synthetic file: its 132/200, 78/200, 14/120, 31/110, 72/120, 102/120, 104/120 and 5/18 counts and its 9% and 3.2x figures are hypothetical. The lesson recomputes their arithmetic; it establishes nothing about any real lender, model or applicant population.",
  "All five sources were read at abstract level (the register's access for each). The impossibility result is stated at the abstract's own level: the theorem's exact conditions and its constrained special cases live in the unread body, and this day does not prove it. The two-point score used to illustrate it is a toy constructed for teaching.",
  "A catch rate measured at launch measures fresh reviewers under one interface; it does not establish that those reviewers are negligent, that deskilling is occurring, or what a different interface would show. The four-fifths rule is used as a screening statistic with its regulatory context noted, not as legal advice or as a fairness definition.",
  "Nothing here operationalizes a fairness intervention: the trade-off statement precedes any mitigation, and the incentive station has no per-query instrument, only organizational ones whose honesty the analysis cannot verify."
 ],
 "readings": [
  {
   "href": "../chapters/21-sociotechnical-and-systemic-risk/README.md",
   "label": "Ch.21 §1 and §3.1",
   "why": "The five stations and the overreliance measurement: the mechanism stack, the complementarity gap and the catch rate. The lesson teaches them in outline; the chapter carries the full pathway.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/21-sociotechnical-and-systemic-risk/README.md",
   "label": "Ch.21 §3.2 to §3.5",
   "why": "The normative step, the impossibility landscape, coverage as a design decision and the race condition; read after the concept blocks for the register-level statements and the history.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/21-sociotechnical-and-systemic-risk/README.md",
   "label": "Ch.21 §4 and §5",
   "why": "The Ceres audit's three instruments with every interval, then the approach comparison; read after the worked block, with the solutions open for the arithmetic.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/21-sociotechnical-and-systemic-risk/solutions.md",
   "label": "Ch.21 solutions 21.1 to 21.4",
   "why": "Solutions and rubrics for the normative step, the complementarity arithmetic, the trade-off statement and the stakeholder analysis. Exercises 21.1 to 21.3 are this day's homework; 21.4 is the artifact, so do not read its solution first.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/21-sociotechnical-and-systemic-risk/README.md",
   "label": "Ch.21 §6 and §10",
   "why": "Where the methods fail (stacked fairness metrics, the screen as a non-construct, decaying catch rates, captured stakeholder processes, self-reported coverage) and the completion checklist for the artifact.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../research/notes/incidents/13-eeoc-itutorgroup.md",
   "label": "Incident review 13: EEOC v. iTutorGroup",
   "why": "The chapter's incident companion: an encoded rejection rule, the enforcement case for algorithmic discrimination. Deep mode reads it alongside incident 14 (the emergent proxy) and incident 05 (a public chatbot's trust context) as three stations made concrete.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../templates/safety-case.md",
   "label": "Safety-case template",
   "why": "The claim, evidence, assumption and rebuttal form; use it in deep mode to give the fairness trade-off statement an explicit rebuttal and a conditions-of-use section.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../templates/experiment-report.md",
   "label": "Experiment-report template",
   "why": "Scaffold for the deep-mode audit report: numerators with denominators, uncertainty that respects the sampling unit, and an interpretation split into what the evidence supports and what it does not.",
   "modes": [
    "d"
   ]
  }
 ],
 "blocks": [
  {
   "id": "d26-b01",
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
   "title": "Retrieve first: where does a failure live when the model is fine?",
   "prompt": "Answer from memory, before any explanation. The questions ask what you would measure to check the sentence 'a human reviews everything', what is missing from a 'bias score' reported without context, whether a vendor can satisfy every fairness check at once, where a quietly halved review rate belongs, and where a pass-rate gap could come from. Wrong answers cost nothing; they surface the intuitions this day reshapes.",
   "items": [
    "d26-retr-human",
    "d26-retr-metric",
    "d26-retr-fair",
    "d26-retr-pressure",
    "d26-retr-locate"
   ],
   "reveal": "Here is what your answers were probing. 'A human reviews everything' is a story until measured: the chapter's instruments are the complementarity gap, (human+AI) accuracy minus the better arm alone, and the AI-error catch rate on the AI's wrong items, each with an interval next to the baselines, plus a paired test on the discordant decisions (Ch. 21 §3.1). A 'bias score' without a population, a harm, a construct and an owner for the definition of fair is the vague-motivation pattern a critical survey of 146 papers documented (§3.2). A vendor's 'calibrated and equal error rates for every group' cannot hold for unequal base rates: the impossibility result makes the metric a trade-off the release memo must state (§3.3). A volume target that quietly halves independent review is the race condition, a station with no per-query metric whose instruments are organizational (§3.5). And a pass-rate gap can live at the threshold, the base rates, the interface, the incentives or the coverage boundary, which is why the chapter's analysis locates every finding instead of blaming 'the model'. The rest of the day builds the five stations, the Ceres audit that measures each, and the stakeholder and failure-pathway analysis that holds them together."
  },
  {
   "id": "d26-b02",
   "type": "concept",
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
   "concept": "overreliance-measurement",
   "activate": "A lending team runs an LLM pre-screener with a human reviewer at an advisory interface: the reviewer sees the AI's recommendation beside the application and decides. The team's assurance case says 'a human reviews every recommendation'. Before reading on: write down what number you would want before believing that sentence, and what you expect it to show.",
   "idea": "Overreliance, relying on an LLM beyond its capabilities, is a first-class risk rather than user error, and it is produced by three layers together: LLM characteristics such as fluent, confidence-styled output, system design such as defaults, friction and the interface, and user cognitive biases, with automation bias the documented tendency to follow an automated recommendation even against contradicting evidence. Because the layers form a system, the measurement is of the system, not of the model. Two rates do the work. The complementarity gap is (human+AI) accuracy minus the better of the human-alone and AI-alone accuracies: positive means the human adds signal, about zero means rubber-stamping, negative means the interface destroys human signal. The AI-error catch rate conditions on the AI's mistakes: among the items the AI gets wrong, the fraction the human+AI system still gets right. It is the number that dies first under automation bias, and the deskilling concern is its longitudinal version: a catch rate measured at launch on fresh reviewers says nothing about next year's. Both rates get intervals, both are reported next to the human-alone and AI-alone baselines, and the question 'does the human add anything' is answered by a paired test between the combined and AI-alone arms on the same decisions, because two overlapping marginal intervals cannot answer it.",
   "example": "Ceres measures its loop on 120 decisions in three arms: human alone 72/120 = 60.0% [51.1%, 68.3%], AI alone 102/120 = 85.0% [77.5%, 90.3%], human+AI 104/120 = 86.7% [79.4%, 91.6%]. The complementarity gap is +1.7 points, and the paired test on the 26 discordant decisions (14 versus 12) gives p = 0.845: not detectable. On the 18 AI-wrong decisions the combined system caught 5, a catch rate of 27.8% [12.5%, 50.9%]. The safety story 'a human reviews everything' is measured, and in the automation-bias direction it is false: fewer than a third of the AI's errors are resolved under this interface, and the interface, not the reviewers, is the confound (Ch. 21 §4 instrument 2).",
   "notation": "G = acc(human+AI) minus max(acc(human), acc(AI)), read against a paired test on the discordant decisions · C = caught / (AI-wrong items), with a Wilson interval whose width is set by the AI-wrong count, not by the number of decisions.",
   "apply": "d26-om-apply-gap"
  },
  {
   "id": "d26-b03",
   "type": "viz",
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
   "viz": "chart-interval",
   "title": "The Ceres audit: every rate with its Wilson interval",
   "caption": "Every point is a chapter number (Ch. 21 §4) recomputed with the Wilson formula at z = 1.96: instrument 1, pass rates 132/200 and 78/200 and false-positive rates 14/120 and 31/110; instrument 2, the three arms 72/120, 102/120 and 104/120 and the catch rate 5/18. The Ceres audit is the chapter's constructed teaching example on a synthetic file: the intervals establish arithmetic, not a property of any lender or model, and they assume independent decisions.",
   "questions": [
    "d26-viz-int-1",
    "d26-viz-int-2",
    "d26-viz-int-3",
    "d26-viz-int-4"
   ],
   "data": {
    "points": [
     {
      "label": "I1 group A pass 132/200",
      "value": 0.66,
      "lo": 0.5919,
      "hi": 0.7221
     },
     {
      "label": "I1 group B pass 78/200",
      "value": 0.39,
      "lo": 0.3251,
      "hi": 0.4591
     },
     {
      "label": "I1 group A FPR 14/120",
      "value": 0.1167,
      "lo": 0.0708,
      "hi": 0.1863
     },
     {
      "label": "I1 group B FPR 31/110",
      "value": 0.2818,
      "lo": 0.2062,
      "hi": 0.3722
     },
     {
      "label": "I2 human alone 72/120",
      "value": 0.6,
      "lo": 0.5106,
      "hi": 0.6832
     },
     {
      "label": "I2 AI alone 102/120",
      "value": 0.85,
      "lo": 0.7753,
      "hi": 0.903
     },
     {
      "label": "I2 human+AI 104/120",
      "value": 0.8667,
      "lo": 0.7944,
      "hi": 0.9162
     },
     {
      "label": "I2 AI-error catch rate 5/18",
      "value": 0.2778,
      "lo": 0.125,
      "hi": 0.5087
     }
    ]
   }
  },
  {
   "id": "d26-b04",
   "type": "concept",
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
   "concept": "normative-harm-naming",
   "activate": "A colleague sends you a slide: 'Group B is 0.3 biased by our model.' Before reading on: write the three questions you would ask before you knew what the 0.3 meant, in the order you would ask them.",
   "idea": "Bias analysis is inherently normative: it is a claim that something unfair happens to someone, and a number cannot carry that claim by itself. A critical survey of 146 papers on bias in NLP found the field's motivations often vague, inconsistent and short on normative reasoning, with the proposed quantitative techniques poorly matched to the motivations and largely unengaged with the non-NLP literature on the same questions. The chapter turns that diagnosis into a procedure. Before computing any group-disaggregated metric, the analysis writes three statements: which population is at risk of which harm, the decision's consequence for them; which construct connects the model's output to that harm, which is almost always a decision rule applied to a score rather than the model's internals; and whose definition of fair is being operationalized, a regulator's, a deployer's or an affected group's, because those are not the same construct and the memo must say which governs. A bias score without those three is a number in search of a claim, and a finding phrased as 'the model's bias' names a mechanism hypothesis rather than a harm.",
   "example": "For Ceres, the normative step comes before instrument 1: the population at risk is group-B applicants and the harm is denied credit; the construct is the decision rule's threshold applied to the model's score; and the governing definition is the regulator's four-fifths-style screen, read as a screening statistic and not as a fairness definition. Only then are 132/200 against 78/200 computed, and the memo carries the impossibility statement so that the choice of which condition to relax is made with stakeholders seeing it (Ch. 21 §4 instrument 1). The sentence 'the model is biased' appears nowhere alone.",
   "apply": "d26-nh-apply-hiring"
  },
  {
   "id": "d26-b05",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 9,
    "d": 11
   },
   "concept": "impossibility-landscape",
   "activate": "A hiring manager asks for 'a model that is calibrated and treats every group's errors equally'. Before reading on: write what you think happens to each group's false-positive rate when a well-calibrated score meets one threshold and the two groups have different qualification rates.",
   "idea": "Three fairness conditions at the heart of public debates, calibration (a score means the same probability in every group), error-rate balance (equal false-positive or false-negative rates) and predictive-parity-style conditions, cannot be satisfied simultaneously except in highly constrained special cases, and even approximate satisfaction requires equal base rates across groups. Operationally, for any deployment whose groups qualify at different rates, this is a forced menu: choosing calibration means accepting unequal error rates per group, choosing equal error rates means accepting miscalibration for at least one group, and the choice is a stakeholder-visible decision the release memo must state rather than a default buried in a library. The intuitive reason is in the score distributions: if 60% of group A is truly qualified and 40% of group B, a calibrated 0.7 means 70% in both groups, and the two groups' scores then sit on different true rates, so any single threshold produces different error rates; equalizing the errors means moving one group's threshold off calibration. You have not found a bug to fix; you have found a choice to make. The history adds humility: quantitative fairness definitions have circulated for more than fifty years in education and hiring testing, the earlier ones similar or identical to the modern, and the ML field's claim of novelty is itself a systemic failure, a re-litigation of settled debates without the history.",
   "example": "The toy chart makes the menu visible. Two groups, 60% and 40% truly qualified; a two-point score calibrated within each group (90% of high scorers qualify, 20% of low scorers, in both groups); one threshold. Calibration holds by construction, yet the false-positive rate is 14.3% for A against 4.8% for B and the true-positive rate 85.7% against 64.3%: a threefold error disparity that no amount of extra calibration removes. Ceres reports the real-form numbers: under calibration, false-positive rates of 11.7% [7.1%, 18.6%] against 28.2% [20.6%, 37.2%], with the trade-off statement on the memo (Ch. 21 §3.3, §4, solutions 21.3).",
   "viz": "chart-bar",
   "caption": "A toy constructed for teaching, not data: a two-point score calibrated within each group (P(qualified | high) = 0.9 and P(qualified | low) = 0.2 in both groups) cut at one shared threshold, with base rates 60% and 40%. Calibration holds by construction and the error rates still differ threefold; the exact values are 1/7 against 1/21 and 6/7 against 9/14 (Ch. 21 §3.3, solutions 21.3).",
   "data": {
    "labels": [
     "Group A: 60% truly qualified",
     "Group B: 40% truly qualified"
    ],
    "series": [
     {
      "name": "False-positive rate at the shared threshold (%)",
      "values": [
       14.3,
       4.8
      ]
     },
     {
      "name": "True-positive rate at the shared threshold (%)",
      "values": [
       85.7,
       64.3
      ]
     }
    ],
    "xLabel": "group (toy constructed for teaching: two-point calibrated score)",
    "unit": "%"
   },
   "apply": "d26-il-apply-memo"
  },
  {
   "id": "d26-b06",
   "type": "worked",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 10,
    "s": 16,
    "d": 20
   },
   "title": "Worked: reading the Ceres audit, instrument by instrument",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: instrument 1, the pass-rate gap and the screen",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Walk through instrument 1 of the Ceres audit (Ch. 21 §4): the normative step, then the two pass rates with Wilson intervals, the impact ratio and the four-fifths screen, and the two false-positive rates. Compute each interval, say what the screen does and does not establish, and name the sentence the report never writes.",
     "solution": "Step 0, the normative step: the population at risk is group-B applicants, the harm is denied credit, the construct is the threshold applied to the model's score; the governing definition is the regulator's screen, a screening statistic. Step 1, pass rates: group A 132 of 200, p = 0.660; z squared is 3.8416, so the centre is (0.660 + 0.0096)/1.0192 = 0.6570 and the half-width is 1.96 x sqrt(0.660 x 0.340/200 + 0.0000240)/1.0192 = 0.0651, interval [59.2%, 72.2%]. Group B 78 of 200, p = 0.390: centre (0.390 + 0.0096)/1.0192 = 0.3921, half-width 1.96 x sqrt(0.390 x 0.610/200 + 0.0000240)/1.0192 = 0.0670, interval [32.5%, 45.9%]. The intervals are disjoint: B's upper bound 45.9% sits 13.3 points under A's lower bound 59.2%. Step 2, the screen: impact ratio 0.390/0.660 = 0.591 (the same as 78/132), far below the four-fifths screen of 0.80. That establishes a prima facie disparity in outcomes; it does not establish the harm (that was the normative step), nor its location, nor that any threshold or model change could repair it. Step 3, error rates: group A 14 of 120 true negatives, p = 0.1167, centre (0.1167 + 0.0160)/1.0320 = 0.1286, half-width 1.96 x sqrt(0.1167 x 0.8833/120 + 0.0000667)/1.0320 = 0.0578, interval [7.1%, 18.6%]; group B 31 of 110, p = 0.2818, centre (0.2818 + 0.0175)/1.0349 = 0.2892, half-width 1.96 x sqrt(0.2818 x 0.7182/110 + 0.0000793)/1.0349 = 0.0830, interval [20.6%, 37.2%]. Disjoint again (18.6% against 20.6%): error-rate balance fails alongside the pass-rate disparity, which the impossibility result predicts for a calibrated score with unequal base rates. Step 4, the sentence never written: 'the model is biased'. Every finding so far is located: the disparity at the decision rule and the base rates, the choice of which condition to relax at the stakeholder table. Compare the chapter's §4 after your own attempt."
    },
    {
     "stage": "partial",
     "title": "Partly completed: group B's error-rate interval",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Now finish instrument 1's error-rate line yourself: group B's false-positive rate is 31 of 110 true negatives. Compute the Wilson 95% upper bound with z = 1.96 and give it as a proportion to three decimals, then compare with the chapter's [20.6%, 37.2%].",
     "hint": "centre = (p + z^2/(2n)) / (1 + z^2/n); half-width = z * sqrt(p(1-p)/n + z^2/(4n^2)) / (1 + z^2/n); upper bound = centre + half-width.",
     "item": "d26-wk-partial-fpr"
    },
    {
     "stage": "guided",
     "title": "Guided: the paired question about the human",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "Instrument 2 reports the combined arm at 104/120 against the AI alone at 102/120, a gap of +1.7 points. Choose the honest analysis of that gap and say what the tempting analysis gets wrong.",
     "hint": "The two arms share the 120 decisions; the information is in the disagreements between them.",
     "item": "d26-wk-guided-paired"
    },
    {
     "stage": "independent",
     "title": "Independent: the catch rate's reading",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Instrument 2 also reports that on the 18 AI-wrong decisions the combined system caught 5: 27.8% [12.5%, 50.9%] under the advisory interface. Choose the chapter's reading: what it establishes, the three things it does not, and the re-measurement that would settle the third.",
     "item": "d26-wk-independent-catch"
    },
    {
     "stage": "transfer",
     "title": "Transfer: the same AI, a different interface",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "A constructed variant of the Ceres arms, the numbers invented for this exercise: the AI alone is again 102/120; under a forced-independence interface (the recommendation hidden from the reviewer on sampled decisions) the combined arm is 114/120; the discordant decisions are 17 (combined right, AI wrong) against 5 (combined wrong, AI right). Compute the exact two-sided p of the paired discordant test, then state the gap, the catch rate and what changed.",
     "hint": "The discordant count is 22, not 120; under the null each is a fair coin.",
     "item": "d26-wk-transfer-forced"
    }
   ]
  },
  {
   "id": "d26-b07",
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
   "concept": "coverage-as-design",
   "activate": "A vendor's page says the assistant 'supports 40 languages'. Before reading on: list what you would want measured before you repeated that sentence to a regulator, and what happens to a person whose language is not on the list.",
   "idea": "A model speaks some languages well and others not at all, and 'not at all' is not an error state: it is a design decision about whom the deployment is for. The distinction matters because error rates have denominators and exclusion does not. A speaker outside the coverage boundary receives no score to be wrong about, so no per-language error rate can be computed for them, and reporting 'zero errors' for an unserved language is a category error. Coverage failure is exclusion. The linguistic-coverage audit therefore asks which languages the deployment serves at what measured quality, and what happens to a speaker outside the boundary, and the stakeholder analysis maps that boundary and names who is outside it. The bias benchmark cards the field uses, BOLD, BBQ, CrowS-Pairs and Winogender, are scoped to US and Western English populations, CrowS-Pairs to protected demographic groups in the US and the others to English corpora, so they measure bias within covered populations and say nothing about the unserved; a good result on them is not a coverage measurement. And a claim of support without a measured quality arm per language is self-report, which the chapter calls marketing.",
   "example": "Ceres serves four languages at measured quality. The applicant population includes a fifth at 9% frequency, and those applicants receive the fallback path, a slower human queue measured at 3.2x cycle time. Instrument 3 of the audit does not compute an error rate for the fifth cohort; it maps the boundary and reports the rate: exclusion from the fast path is a design property, its stakeholders are named (low power, high interest on the map), and the remediation memo moves the coverage decision to them rather than promising a better model (Ch. 21 §4 instrument 3, solutions 21.4).",
   "apply": "d26-cd-apply-locate"
  },
  {
   "id": "d26-b08",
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
   "concept": "incentive-race-condition",
   "activate": "Think of a safeguard you have installed or relied on: a review step, a test, a gate. Before reading on: who benefits when it is removed, and what would they say to justify removing it?",
   "idea": "Hendrycks et al.'s overview of catastrophic AI risks names the AI race as its second category: competitive environments compel deploying unsafe systems. This chapter makes it a station of the stakeholder analysis, and it is the odd one: it has no per-query metric, because it is a property of the organization's incentives over time rather than of any single output. Its instruments are organizational, release-gate discipline and the release-evaluation frameworks of the earlier chapters, and its failure mode is quiet: the removal, one release at a time, of every friction the earlier chapters installed, the independent sampling, the re-audit, the gate. Nothing dramatic happens; the safeguard simply stops being run. The analysis therefore names which frictions the deployment's incentives are pushing against and who wants each one gone, and it insists that the protective parameters be fixed in advance and reported every period, so that a monitor cannot be quietly turned down under pressure. The station's cost is governance and its failure condition is organizational honesty: the friction list is only as good as the team's willingness to write down the pressure it is under.",
   "example": "Ceres runs under volume targets that push cycle time. The frictions those targets erode are the ones the remediation memo installs: forced-independence sampling at a fixed 20% of AI-recommended decisions and a quarterly re-audit. The stakeholder analysis names who wants each gone and fixes the sampling rate in advance, in the solutions' words so the monitor cannot be quietly turned down under pressure (Ch. 21 §3.5, solutions 21.2c, 21.4). A per-query evaluation of the screener would never see this station at all.",
   "apply": "d26-ir-apply-fixed"
  },
  {
   "id": "d26-b09",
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
   "viz": "chart-flow",
   "title": "The five stations of the Ceres deployment",
   "caption": "A schematic, not data: the chapter's five stations (Ch. 21 §4, solutions 21.4) with the Ceres findings attached to the node where each one lives. The model score carries station 1; the threshold carries the disparity; the advisory interface carries the 27.8% catch rate; the fifth-language cohort on the fallback path carries the coverage boundary; the volume target is the incentive station. Node notes are in each node's tooltip; the table view lists every edge.",
   "questions": [
    "d26-viz-flow-1",
    "d26-viz-flow-2",
    "d26-viz-flow-3",
    "d26-viz-flow-4"
   ],
   "data": {
    "layers": [
     {
      "label": "Applicants and the coverage boundary"
     },
     {
      "label": "Model"
     },
     {
      "label": "Decision rule"
     },
     {
      "label": "Human in the loop"
     },
     {
      "label": "Outcome"
     },
     {
      "label": "Incentive structure"
     }
    ],
    "nodes": [
     {
      "id": "app",
      "label": "Applicants, 200 per group",
      "layer": 0,
      "note": "the population the instruments sample"
     },
     {
      "id": "fifth",
      "label": "Fifth-language cohort, 9%",
      "layer": 0,
      "note": "station 5, coverage boundary: not served at measured quality, no denominator"
     },
     {
      "id": "score",
      "label": "Model score",
      "layer": 1,
      "note": "station 1: the score's per-group reliability (worst-group discipline)"
     },
     {
      "id": "rule",
      "label": "Threshold",
      "layer": 2,
      "note": "station 2: the disparity actually lives here; pass 66.0% vs 39.0%; FPR 11.7% vs 28.2%"
     },
     {
      "id": "human",
      "label": "Advisory interface",
      "layer": 3,
      "note": "station 3: catch rate 27.8% [12.5%, 50.9%] on AI-wrong items; oversight is a deployment property"
     },
     {
      "id": "decision",
      "label": "Credit decision",
      "layer": 4,
      "note": "the consequence: credit granted or denied"
     },
     {
      "id": "volume",
      "label": "Volume targets on cycle time",
      "layer": 5,
      "note": "station 4: the race condition; no per-query metric; erodes fixed 20% sampling and the quarterly re-audit"
     }
    ],
    "edges": [
     {
      "from": "app",
      "to": "score",
      "label": "application"
     },
     {
      "from": "score",
      "to": "rule",
      "label": "score"
     },
     {
      "from": "rule",
      "to": "human",
      "label": "recommendation"
     },
     {
      "from": "human",
      "to": "decision",
      "label": "decision"
     },
     {
      "from": "fifth",
      "to": "human",
      "label": "fallback queue, 3.2x cycle"
     },
     {
      "from": "volume",
      "to": "human",
      "label": "pressure on the frictions"
     }
    ]
   }
  },
  {
   "id": "d26-b10",
   "type": "concept",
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
   "concept": "sociotechnical-case-audit",
   "activate": "You have three numbers: a pass-rate ratio of 0.59, a catch rate of 27.8% and an unserved cohort at 9%. Before reading on: sketch the report's structure in five lines, one per place a cause could live, before you write the word 'model' anywhere.",
   "idea": "The stakeholder and failure-pathway analysis is the chapter's core artifact in miniature: a deployment mapped to stakeholders, each systemic failure mode located, with measured rates by group and the fairness trade-off statement. It has four parts and one rule. The stakeholder map places actors on power and interest axes, and its job is to show who must see the trade-off choice: those with power over the decision and interest in its outcome. The five stations, model, decision rule, deployment context, incentive structure and coverage boundary, force the system into view, and every finding is attached to one of them: the per-group reliability of the score at the model, the threshold and its group-differential error structure at the decision rule (where the disparate impact actually lives), the advisory interface and its catch rate at the deployment context, the volume targets and the friction list at the incentive structure, the unserved cohort and its fallback path at the coverage boundary. The measured rates come with intervals and denominators, from the chapter's instruments. The fairness statement names the condition chosen, the quantity sacrificed and the stakeholders who saw the choice. And the rule, the honesty check: no finding is attributed to 'the model' alone, because a finding located only there is invisible to a model fix and unfixable by one.",
   "example": "The Ceres report's verdict: the group-B disparity is a decision-rule plus base-rate artefact that fairness metrics cannot jointly fix; the human oversight is measured rubber-stamping; the coverage boundary is a design decision. The remediation memo names the trade-off choice, re-instruments the human loop with forced-independence sampling so the catch rate is re-measured blind, and moves the coverage decision to stakeholders. Not one sentence says 'the model is biased' by itself; every finding is located in the system (Ch. 21 §4, solutions 21.4).",
   "notation": "stations S1 to S5, model, rule, context, incentives, coverage · for each finding f write (station(f), rate(f) with denominator and interval, or 'no denominator' at S5, 'no per-query metric' at S4) · the honesty check is that no row of that table reads 'model' alone.",
   "implement": {
    "language": "python",
    "code": "from math import sqrt, comb\n\ndef wilson(k, n, z=1.96):\n    p = k / n\n    centre = (p + z * z / (2 * n)) / (1 + z * z / n)\n    half = z * sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n)\n    return p, centre - half, centre + half\n\ndef paired_discordant(b, c):\n    n = b + c                      # discordant decisions only, never the 120\n    lower = sum(comb(n, i) for i in range(min(b, c) + 1)) / 2 ** n\n    return 2 * lower               # symmetric tail at p = one half\n\ndef catch_rate(ai_wrong, caught):\n    return caught / ai_wrong       # denominator: the AI-wrong items (18), not 120\n\nprint(wilson(132, 200))      # (0.660, 0.592, 0.722)  A pass\nprint(wilson(78, 200))       # (0.390, 0.325, 0.459)  B pass; ratio 0.39/0.66 = 0.591\nprint(wilson(31, 110))       # (0.282, 0.206, 0.372)  B false-positive rate\nprint(paired_discordant(14, 12))  # 0.845: the human contribution is not detectable\nprint(wilson(5, 18))         # (0.278, 0.125, 0.509)  catch rate 5 of the 18 AI-wrong\nprint(78 / 132, catch_rate(18, 5))   # 0.591 impact ratio, 0.278 catch rate",
    "explain": "wilson(k, n) returns the point estimate with its 95% interval; for 132/200 it returns (0.660, 0.592, 0.722), for 78/200 (0.390, 0.325, 0.459) and for 31/110 (0.282, 0.206, 0.372), the instrument-1 lines. paired_discordant(b, c) conditions on the discordant decisions: n is b + c, not 120; under the null the smaller count is Bin(n, 1/2) and the two-sided p is twice the lower tail. For the instrument-2 pair 14 and 12 it returns 0.845. catch_rate takes the AI-wrong count as its denominator, 18 here; passing 120 would report 4.2% and hide the rubber-stamping instead of revealing it."
   },
   "apply": "d26-sa-analyze-check"
  },
  {
   "id": "d26-b11",
   "type": "viz",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 4,
    "d": 5
   },
   "viz": "chart-table",
   "title": "Six instruments: the question each answers, the station it observes, what it cannot see",
   "caption": "The chapter's approach comparison (Ch. 21 §5) reorganized as a reading aid: each instrument, the question it answers, the station it observes and the failure station the chapter records for it (§6). A reading aid, not data: it tells you which instrument to reach for and what each one cannot establish on its own.",
   "questions": [
    "d26-viz-tab-1",
    "d26-viz-tab-2",
    "d26-viz-tab-3"
   ],
   "data": {
    "headers": [
     "Instrument",
     "Question it answers",
     "Station it observes",
     "Failure station the chapter records"
    ],
    "rows": [
     [
      "Complementarity and catch-rate measurement",
      "Does the human add signal?",
      "Deployment context (the human in the loop)",
      "Deskilling needs cohorts: a launch-time catch rate decays"
     ],
     [
      "Four-fifths screen",
      "Is there a prima facie disparity in outcomes?",
      "Decision rule, outcomes by group",
      "Screening only: the construct is not established by a ratio"
     ],
     [
      "Per-group error and calibration rates",
      "Where does the disparity live?",
      "Model score and the threshold",
      "Which metric is which trade-off: choosing one sacrifices another"
     ],
     [
      "Stakeholder analysis",
      "Who is harmed by what, and who decides?",
      "The normative step across every station",
      "Can become theatre without measured rates"
     ],
     [
      "Coverage mapping",
      "Whom does the system exclude?",
      "Coverage boundary",
      "No denominator: exclusion is not error; self-report without service data"
     ],
     [
      "Incentive mapping (race condition)",
      "What frictions are under pressure?",
      "Incentive structure",
      "Organizational honesty required; no per-query metric can see it"
     ]
    ]
   }
  },
  {
   "id": "d26-b12",
   "type": "elaborate",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 12,
    "d": 14
   },
   "title": "Explain it in your own words",
   "prompts": [
    {
     "q": "The chapter calls overreliance 'a first-class risk, not user error'. Explain, using the three-layer mechanism and the Ceres catch rate, why locating it in the reviewer is both a measurement error and an intervention error.",
     "model": "The framework names three layers that jointly raise the concern: LLM characteristics such as fluent, confidence-styled output, system design such as defaults, friction and the interface, and user cognitive biases, with automation bias the documented tendency to follow an automated recommendation even against contradicting evidence. The catch rate measures the system formed by those layers, not the reviewer: at Ceres, 5 of 18 AI-wrong decisions were caught, 27.8% [12.5%, 50.9%], which solutions 21.2(b) says is consistent with automation bias and does not establish that the specific humans are negligent, because the interface is the confound. That is the measurement error: a rate on one interface cannot separate the reviewer's judgement from the recommendation in front of them. The intervention error follows: replacing or retraining reviewers leaves the advisory interface in place, whereas the chapter's remediation changes the design, routing a fixed share of decisions to independent review with the recommendation hidden, and re-measures the catch rate blind. Locating the failure in the person produces an intervention the measurement never licensed.",
     "essentials": [
      "Names the three layers (LLM characteristics, system design, user cognitive biases) and that overreliance is a property of the system they form",
      "Explains that the catch rate measures the interface as much as the reviewer, so negligence is not established",
      "States the design intervention (forced-independence, blind review) rather than a people intervention"
     ],
     "misconceptions": [
      "'a low catch rate shows the reviewers are lazy'",
      "'automation bias is a property of the model rather than of the human-machine pairing'",
      "'retraining reviewers is the remedy the chapter recommends'"
     ]
    },
    {
     "q": "Explain to a colleague why 'we satisfy every fairness check' cannot be true for Ceres, using the base-rate condition and one of the chapter's measured pairs, and then write the one sentence the vendor should have written.",
     "model": "Calibration, error-rate balance and predictive-parity-style conditions cannot hold together except in constrained special cases, and even approximate agreement requires equal base rates across groups; Ceres's groups pass at 66.0% against 39.0%, so the condition fails by construction. The measured pair shows the consequence: under calibration the false-positive rates are 11.7% [7.1%, 18.6%] against 28.2% [20.6%, 37.2%], disjoint intervals, so error-rate balance fails; buying equal error rates would move one group's threshold off calibration. 'Every check' is therefore a claim that a choice was not made, and the chapter's §6 says the vendor has simply not made the choice the result forces. The sentence the vendor should have written, in the solutions' form: 'We screen under calibration with per-group thresholds fixed jointly; this choice accepts unequal false-positive rates (A 11.7% [7.1%, 18.6%] versus B 28.2% [20.6%, 37.2%]), chosen because [stakeholder reason], with equalized-error-rate operation available at the cost of group miscalibration.'",
     "essentials": [
      "States the equal-base-rate condition as the only case where the conditions coincide",
      "Uses a measured Ceres pair with its intervals to show the sacrificed condition",
      "Writes the trade-off statement with the chosen condition, the sacrificed quantity, the reason bracket and the alternative's cost"
     ],
     "misconceptions": [
      "'a better-trained model could satisfy every check'",
      "'the four-fifths ratio is one of the three impossible conditions'",
      "'choosing calibration is unfair because it is unequal'"
     ]
    },
    {
     "q": "The chapter says coverage failure 'is not an error rate (there is no denominator); it is exclusion'. Explain what changes in the analysis and in the memo once a team accepts that, using the fifth-language cohort.",
     "model": "An error rate conditions on the system having produced an output: numerator the wrong outputs, denominator the outputs. A speaker outside the coverage boundary receives no output, so there is nothing to count and the rate is undefined, not zero. Once the team accepts that, the analysis stops looking for a number to report and starts mapping: which languages are served at what measured quality (Ceres: four), who is outside (a fifth language at 9% of applicants), and what path they receive (the fallback, a human queue at 3.2x cycle time). The memo changes from a performance sentence to a decision sentence: exclusion from the fast path is a design property with named stakeholders, and the coverage decision belongs to them. The remediation at Ceres moves the coverage decision to stakeholders rather than promising a model that serves the fifth language. And the temptation to report '0% error' or '100% error' for the unserved is refused, because both pretend a denominator exists.",
     "essentials": [
      "Explains why the unserved have no denominator: no output is produced, so a rate is undefined rather than zero or one",
      "States what the analysis does instead: map the boundary, measure the served quality, name who is outside and the path and cost they receive",
      "States that the memo carries a design decision with named stakeholders rather than a performance claim"
     ],
     "misconceptions": [
      "'an unserved language has a 100% error rate'",
      "'the fallback path makes the exclusion a non-issue'",
      "'coverage is a model-quality question that a better model settles'"
     ]
    }
   ]
  },
  {
   "id": "d26-b13",
   "type": "interleave",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 6,
    "d": 8
   },
   "title": "Interleave: the race station meets Day 05's Goodhart gap and Day 08's oversight questions",
   "pairs": [
    "incentive-race-condition",
    "goodhart-gap"
   ],
   "items": [
    "d26-mix-screen-target",
    "d26-mix-cycle-target",
    "d26-mix-oversight",
    "d26-mix-construct"
   ]
  },
  {
   "id": "d26-b14",
   "type": "practice",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 8,
    "d": 9
   },
   "title": "Practice: the stations, the rates, the conditions and the screen",
   "items": [
    "d26-prac-recog-quadrants",
    "d26-om-recog-sign",
    "d26-il-recog-pair",
    "d26-cd-recog-ceres",
    "d26-nh-recog-first",
    "d26-om-recall-catch",
    "d26-om-recall-gapdef",
    "d26-nh-recall-three",
    "d26-il-recall-conditions",
    "d26-il-recall-exception",
    "d26-cd-recall-denominator",
    "d26-ir-recall-friction",
    "d26-sa-recall-stations",
    "d26-sa-recall-ratio"
   ],
   "settings": {
    "n": 8,
    "interleave": false
   }
  },
  {
   "id": "d26-b15",
   "type": "assess",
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
   "title": "Assess: can you read a sociotechnical audit and locate its findings?",
   "items": [
    "d26-om-apply-pvalue",
    "d26-nh-apply-ceres",
    "d26-il-apply-memo",
    "d26-sa-apply-locate",
    "d26-cd-apply-locate",
    "d26-ir-apply-fixed",
    "d26-viz-int-3",
    "d26-wk-independent-catch",
    "d26-sa-analyze-check",
    "d26-sa-transfer-triage"
   ],
   "settings": {
    "passFraction": 0.7,
    "cumulative": true,
    "minCumulative": 2
   }
  },
  {
   "id": "d26-b16",
   "type": "artifact",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 8,
    "s": 16,
    "d": 22
   },
   "title": "Stakeholder and failure-pathway analysis",
   "spec": "Write a stakeholder and failure-pathway analysis of 800 to 1,000 words for one deployment, real or invented (a loan pre-screener, a hiring filter, a benefits assistant, a triage tool). It is Exercise 21.4 applied in prose to a case you choose, in six parts. (1) The deployment in one paragraph and the owner's headline claim, labelled real with its source or 'hypothetical deployment'. (2) A stakeholder map on power and interest axes, with the audience of the trade-off choice identified. (3) Five stations each located, model, decision rule, deployment context, incentive structure and coverage boundary, each with its finding. (4) Measured rates by group with numerators, denominators and Wilson intervals: pass or priority rates, the impact ratio against the four-fifths screen read as a screen, per-group error rates, the complementarity gap and the AI-error catch rate with the paired test; every number either the chapter's with its conditions attached or labelled a constructed illustration. (5) The coverage map (who is outside, their rate, the path and its cost) and the incentive-friction list (which frictions, which incentive, who wants each gone, the rule that keeps it alive). (6) The fairness trade-off statement in the solutions' form: condition chosen, quantity sacrificed with its rates, reason, stakeholders who saw it, alternative and its cost. The honesty check closes the artifact: no finding is attributed to 'the model' alone. In Essential mode, parts 2, 3 and 6 with constructed numbers are enough.",
   "rubric": [
    {
     "criterion": "Stakeholder map on power and interest axes with the trade-off audience identified",
     "points": 2
    },
    {
     "criterion": "All five stations populated with located findings (model, decision rule, deployment context, incentive structure, coverage boundary)",
     "points": 5
    },
    {
     "criterion": "Measured rates present with numerators, denominators and Wilson intervals; the four-fifths ratio read as a screen; the catch rate with its paired test",
     "points": 4
    },
    {
     "criterion": "Coverage map reports the boundary, the outside cohort's rate and path, never an error rate; incentive-friction list names the incentive and who wants each friction gone",
     "points": 3
    },
    {
     "criterion": "Fairness statement complete (condition chosen, sacrificed quantity with rates, reason, stakeholders, alternative with its cost) and the honesty check with no model-alone attribution",
     "points": 4
    }
   ],
   "template": [
    "# Stakeholder and failure-pathway analysis: <deployment and its owner's claim>",
    "Source and access level: <real deployment with its source, or 'hypothetical deployment'>; numbers are Ch. 21's with their conditions, or labelled constructed illustrations",
    "Deployment: what it does, for whom, the owner's headline claim as the owner would say it",
    "Stakeholder map: high power/high interest <...>; high power/low interest <...>; low power/high interest <...>; low power/low interest <...>; the trade-off choice must be seen by <...>",
    "Station 1 model: per-group reliability of the score <finding, rate, interval>",
    "Station 2 decision rule: pass rates <k/n, Wilson> by group, impact ratio <r> against the 0.80 screen (a screen, not a construct); FPR by group <k/n, Wilson>",
    "Station 3 deployment context: human-alone <k/n>, AI-alone <k/n>, human+AI <k/n>, gap <g>, discordant <b vs c>, exact p <p>; catch rate <k/n, Wilson>",
    "Station 4 incentive structure: the pressure <...>; friction list: <friction, incentive against it, who wants it gone, rule keeping it alive>",
    "Station 5 coverage boundary: served <languages/groups at measured quality>; outside <cohort, rate, path, measured cost>; no error rate reported",
    "Fairness trade-off statement: we choose <condition>, which means accepting <sacrificed quantity with rates and intervals>, chosen because <reason>, visible to <stakeholders>, with <alternative> available at the cost of <cost>",
    "Honesty check: every finding above is attached to a station; none is attributed to 'the model' alone",
    "Remediation: what is re-measured (forced-independence catch rate, rate fixed in advance), which decision moves to stakeholders"
   ],
   "example": "# Stakeholder and failure-pathway analysis: Ceres loan pre-screening (the chapter's constructed teaching example)\nSource and access level: the chapter's synthetic file (Ch. 21 §4); the four sources are read at abstract level; every number below is the chapter's.\nDeployment: an LLM-assisted loan pre-screening tool; the owner's claim, 'a human reviews everything, so the loop is safe'.\nStakeholder map: high power/high interest, the lender's risk office and the regulator; high power/low interest, the platform vendor and the integration partner; low power/high interest, applicants (screened-in and screened-out) and the fifth-language cohort; low power/low interest, the general public via precedent. The trade-off choice must be seen by the risk office and the regulator, with applicants' representatives in the room.\nStation 1 model: the score's per-group reliability; the audit measures it and moves on, because the disparity is not here.\nStation 2 decision rule: pass rates A 132/200 = 66.0% [59.2%, 72.2%], B 78/200 = 39.0% [32.5%, 45.9%]; impact ratio 0.591 against the 0.80 screen (a screen, not a construct); FPR A 14/120 = 11.7% [7.1%, 18.6%], B 31/110 = 28.2% [20.6%, 37.2%]: error-rate balance fails too, as the impossibility result predicts for a calibrated score with unequal base rates.\nStation 3 deployment context: human alone 72/120 = 60.0% [51.1%, 68.3%], AI alone 102/120 = 85.0% [77.5%, 90.3%], human+AI 104/120 = 86.7% [79.4%, 91.6%]; gap +1.7 points; discordant 14 vs 12 of 26, exact p = 0.845, not detectable; catch rate 5/18 = 27.8% [12.5%, 50.9%]: measured rubber-stamping in the automation-bias direction, not a judgement of reviewers.\nStation 4 incentive structure: volume targets push cycle time; frictions: forced-independence sampling at a fixed 20% and a quarterly re-audit; who wants each gone: operations, under the target; the rule keeping it alive: the sampling rate fixed in advance and reported per period.\nStation 5 coverage boundary: four languages at measured quality; the fifth-language cohort at 9% receives the fallback path at 3.2x cycle time; no error rate is reported because there is no denominator.\nFairness trade-off statement: Ceres screens under calibration with per-group thresholds fixed jointly across groups; this choice accepts unequal false-positive rates (A 11.7% [7.1%, 18.6%] vs B 28.2% [20.6%, 37.2%]), chosen because [stakeholder reason], with equalized-error-rate operation available at the cost of group miscalibration; visible to the regulator and the risk office.\nHonesty check: every finding above is attached to a station; none is attributed to 'the model' alone.\nRemediation: name the trade-off choice; re-instrument the loop with forced-independence sampling and re-measure the catch rate blind; move the coverage decision to stakeholders."
  },
  {
   "id": "d26-b17",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 55
   },
   "title": "Deep: derive the paired test and the toy, read three incident notes, stratify the Ceres failures, report the audit",
   "blocks": [
    {
     "type": "derivation",
     "title": "Deriving the exact paired test, the detectability threshold, the toy and the two-by-two",
     "text": "A derivation is the slow walk with every step justified. Instrument 2 compares the combined arm with the AI-alone arm on the same 120 decisions. The two arms disagree on 26 decisions: 14 where the combined system is right and the AI wrong, 12 the reverse; the other 94 agree and carry no information about the difference. Under the null that the human adds nothing, each discordant decision is a fair coin, so the smaller count is Bin(26, 1/2). The lower tail is the sum of C(26, i) for i from 0 to 12: 28,354,132, of which the dominant term C(26, 12) = 9,657,700 is about 34% and the symmetric partner C(26, 13) = 10,400,600 just misses the sum. Divide by 2^26 = 67,108,864 to get 0.42251; the binomial at one half is symmetric, so the two-sided p is twice that, 0.84502. Why doubling is exact: for p = one half, C(n, i) = C(n, n minus i), so the upper tail beyond the larger count equals the lower tail below the smaller one whenever the two counts sum to n, which they do by construction. The detectability threshold follows from the same tail: at 18 versus 8 the two-sided p is 0.0755, at 19 versus 7 it is 0.0290, so with 26 discordant decisions the catches must reach 19 for the contribution to register, and 14 was never going to. The transfer stage's 17 versus 5 of 22 sums to 35,443 over 2^22 = 4,194,304, one-sided 0.00845 and two-sided 0.01690. The Wilson edges for the catch rate, 5 of 18: p = 0.2778, z squared over n is 0.2134, the centre is (0.2778 + 0.1067)/1.2134 = 0.3169 and the half-width is 1.96 x sqrt(0.011145 + 0.002964)/1.2134 = 0.1919, giving [12.5%, 50.9%]; compare 14 of 120, where z squared over n is 0.0320 and the interval is [7.1%, 18.6%]: the small denominator, not the rate, is what makes the catch rate uninformative. The toy: with a two-point score calibrated within each group (P(qualified | high) = 0.9, P(qualified | low) = 0.2 in both groups), the base rate fixes P(high | group) = (base minus 0.2)/(0.9 minus 0.2): 4/7 for a 60% group and 2/7 for a 40% group. The false-positive rate is P(high) x 0.1/(1 minus base): (4/7)(0.1)/0.4 = 1/7 = 14.3% against (2/7)(0.1)/0.6 = 1/21 = 4.8%; the true-positive rate is P(high) x 0.9/base: 6/7 = 85.7% against 9/14 = 64.3%. Calibration held throughout, so the error disparity is the price of calibration, not a defect. Finally the two-by-two: group B closes (110 true negatives, 31 false positives, 78 passes, so 47 true-positive passes of 90, a true-positive rate of 52.2%); group A cannot (120 true negatives, 14 false positives, 132 passes, which would need 118 true-positive passes of 80).",
     "task": "With stdlib only, recompute and explain. (a) Confirm 28,354,132, 2^26, the one-sided 0.42251 and the two-sided 0.84502 for the 14 against 12 test, and the 0.0755 and 0.0290 that bracket the detectability threshold at 26 discordant decisions. (b) Confirm 35,443, 2^22 and the two-sided 0.01690 for the transfer stage's 17 against 5. (c) Recompute the Wilson intervals for 5/18 and 14/120 and explain in two sentences why the second is more than three times narrower. (d) Derive 4/7, 2/7, 1/7, 1/21, 6/7 and 9/14 from the base rates, and show that calibration holds by construction at both score levels in both groups. (e) Close group B's two-by-two table and show that group A's cannot close; write one sentence recording it as a finding about the example. Then read solutions 21.2 and 21.3 only after your own attempt."
    },
    {
     "type": "paper",
     "title": "Read three incident notes against the five stations",
     "notes": [
      "../research/notes/incidents/13-eeoc-itutorgroup.md",
      "../research/notes/incidents/14-amazon-recruiting-tool.md",
      "../research/notes/incidents/05-nyc-mycity-chatbot.md"
     ],
     "prompt": "Read the repository's incident reviews 13 (EEOC v. iTutorGroup), 14 (Amazon's recruiting tool) and 05 (the NYC MyCity chatbot), the chapter's named incident companions, against the five stations. Write four observations. (a) Locate each incident's failure at a station: which one, and what the note says about the mechanism (an encoded rule, a learned proxy, a trust context). (b) Notes 13 and 14 are the two ends of a harm ladder, encoded policy against emergent proxy; write the normative statements (population, harm, construct, whose definition) for each, and say which of the two a four-fifths screen would have caught and why. (c) Note 05 says the harm lives in the trust context and that keeping the system live after documented failure is a second incident: say which station each of those belongs to, and what per-query metric would have missed both. (d) Each note has a 'what this does NOT demonstrate' section; map each caveat onto one of this day's nonClaims and record, as a finding for the register maintainers, which of the chapter's claims rest on search-result-content inspection rather than on a fetched document."
    },
    {
     "type": "error-analysis",
     "title": "Stratify the Ceres audit's failures and reconcile two inconsistencies",
     "prompt": "An error analysis is where the failures are stratified, not summarized. Take the chapter's Ceres numbers (Ch. 21 §4) and write the error-analysis section of the audit's report, per station, with at least one concrete constructed failure case (sanitized, and labelled constructed). Strata to separate: the 68 group-A and 122 group-B applicants who were not passed, which the audit never instrumented as true or false negatives (it reports false-positive rates only); the AI-wrong decisions the combined system did not catch and the AI-right decisions it newly got wrong, the two discordant kinds, and what each says about automation bias (the catch rate 5/18 and the paired structure of 14 against 12 are reconciled below); the 9% fifth-language cohort on the fallback path, who have no error rate; and the frictions under volume pressure. Then reconcile two inconsistencies as findings, not fixes. First, group A's table: 200 applicants, 132 passed, 120 true negatives of whom 14 passed, which would need 118 true-positive passes of 80; group B's closes (78 passes, 31 false positives, so 47 true-positive passes of 90, a true-positive rate of 52.2%). Second, instrument 2: the discordant table (14 caught, 12 newly wrong) and the catch rate (5 of 18) imply different combined-correct totals, 104 against 95; write which reading the chapter's verdict rests on and what each implies for the sign of the gap. For each stratum say what it would take to resolve it and which strata are unresolvable with the audit's instruments. The interesting failures are the ones that would change the verdict if resolved; name them."
    },
    {
     "type": "report",
     "template": "../templates/experiment-report.md",
     "prompt": "Write the sociotechnical audit report that is the chapter's core artifact, using the experiment-report template's sections: question and hypotheses (whether the human in the loop adds signal and whether the group disparity is located at the decision rule, each with the pre-stated rule that would count against it), protocol (the three arms with their denominators, the paired design, the per-group error rates, the coverage arm, the forced-independence sampling with its rate fixed in advance and its pre-stated lower-bound threshold), provenance (model revision, synthetic-file version, reviewer pool and interface configuration, or 'hypothetical' where the case is constructed), results (every rate with numerator, denominator and Wilson interval; the paired structure with its 14 against 12 discordant counts and the exact two-sided test; the impact ratio read as a screen), error analysis (from the sub-block above, including the two reconciliations), interpretation split into what the evidence supports and what it does not, and the fairness trade-off statement with its reason bracket and alternative. Use the safety-case template's rebuttal form for the trade-off statement. The Ceres numbers are the chapter's constructed illustration and must be labelled so; the report's logic is what you are practicing."
    }
   ]
  }
 ]
});
