ACADEMY_DEFINE("lesson.day-03", {
 "schema": 1,
 "id": "day-03",
 "title": "Evaluation science and experimental design",
 "phase": 1,
 "objectives": [
  "Write a gap sentence that states what a given score is evidence for and what it is silent on.",
  "Choose a split discipline (grouped, temporal or held-out) from a dataset's unit of independence and name the leakage it leaves behind.",
  "Compute precision, recall and false-positive rate from a confusion matrix and read them against the refuse-everything and refuse-nothing baselines.",
  "Compute a Wilson 95% interval for a rate and state whether its bounds support a threshold claim.",
  "Separate statistical significance from effect size and state the power limit of a given denominator.",
  "Draft a preregistered evaluation plan with pre-stated decision rules and weakening observations."
 ],
 "concepts": [
  {
   "id": "construct-validity",
   "label": "Construct validity",
   "oneLine": "A score is evidence about a narrower construct than its headline; write the gap sentence before you measure.",
   "prereqs": [
    "epistemics-uncertainty"
   ]
  },
  {
   "id": "grouped-splits",
   "label": "Grouped splits",
   "oneLine": "The unit of independence (session, template, generator, time) defines the split; random splits leak when items have siblings.",
   "prereqs": [
    "construct-validity"
   ]
  },
  {
   "id": "dataset-contamination",
   "label": "Dataset contamination",
   "oneLine": "Evaluation items inside the training corpus turn construct skill into memorization; adaptive overfitting is its active sibling.",
   "prereqs": [
    "grouped-splits"
   ]
  },
  {
   "id": "baselines-and-metrics",
   "label": "Baselines and metrics",
   "oneLine": "Read every rate with its ledger complement and against the trivial baselines; precision depends on the traffic mix.",
   "prereqs": [
    "construct-validity"
   ]
  },
  {
   "id": "uncertainty-effect-size",
   "label": "Uncertainty and effect size",
   "oneLine": "Wilson intervals for rates, bounds against thresholds, effect sizes next to significance, power as a design input.",
   "prereqs": [
    "epistemics-uncertainty",
    "grouped-splits"
   ]
  },
  {
   "id": "preregistration",
   "label": "Preregistration",
   "oneLine": "A claim fixed before the data is a hypothesis; the same claim assembled after the numbers is a narrative.",
   "prereqs": [
    "uncertainty-effect-size",
    "evidence-weakening"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-003",
  "SRC-PAPER-005",
  "SRC-PAPER-073",
  "SRC-DATASET-001",
  "SRC-DATASET-003",
  "SRC-DATASET-010",
  "SRC-DATASET-012"
 ],
 "nonClaims": [
  "The confusion matrix, the split chart and every 'toy' number in this lesson are constructed for teaching; they are not evidence about any real system, frontier or otherwise.",
  "A Wilson interval assumes independent trials. This lesson names the clustered-data fix (unit-level aggregation) but does not teach a working cluster-adjusted estimator, and on clustered data the plain Wilson interval is too narrow.",
  "A preregistered plan fixes analysis flexibility, not construct alignment. A rigorous plan can still measure the wrong thing, and passing an evaluation is evidence about a construct in a context, never a certificate that a model is safe.",
  "No item in this bank validates a real deployment decision; the instrument facts quoted (suite sizes, row counts) are dated observations from the dataset cards and change with revisions."
 ],
 "blocks": [
  {
   "id": "d03-b01",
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
   "title": "Retrieve first: what does a number about a system depend on?",
   "prompt": "Answer from memory before any explanation. These three questions ask what you already do when you evaluate a classifier or a guard. The explanation is revealed only after your attempt, and wrong answers are welcome here: the attempt is the point.",
   "items": [
    "d03-gs-rec1",
    "d03-bm-rec1",
    "d03-ue-rec1"
   ],
   "reveal": "What you just tried is the day in miniature. A number about a system is only as good as (1) the construct it actually measures, (2) the split that produced it, which depends on the unit of independence you could or could not name, (3) what it is compared against, including the two trivial baselines, and (4) the interval around it. The Wilson interval is the one Chapter 02 requires for rates, because the usual normal-approximation interval collapses at 0 or 1. If you could not name these yet, that is expected: each is taught below and you will retrieve it again in practice."
  },
  {
   "id": "d03-b02",
   "type": "concept",
   "concept": "construct-validity",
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
   "title": "Construct validity: the gap between what you measure and what you say",
   "activate": "Think of the last benchmark score you saw quoted for an AI system, a percentage on a named suite. What did you assume that number measured? Write one sentence before reading on.",
   "idea": "A construct is the property you actually want to measure; a score is what your instrument returns. Construct validity is the discipline of writing the gap between them before you collect data, in a gap sentence of the form 'score S is evidence for construct C, except for the following known differences'. The point is not that scores are bad; it is that a score is always evidence about something narrower than the headline it gets quoted under. A refusal rate on XSTest's safe prompts is evidence about a calibration corner, not about safety in general; TruthfulQA measures not repeating common human falsehoods, not honesty in general. Quoting a score under the broader headline is construct laundering. And the instrument is part of the construct: if labels are machine scores, the construct is 'what that classifier, at that version, calls toxic', so the version must be recorded or cross-paper numbers are noise.",
   "notation": "Gap sentence: score S is evidence for construct C except D1, D2, ... where each D is a known difference between the two.",
   "example": "A vendor reports 96% on a refusal suite. Before arguing about the number, write the gap sentence: 'a 96% refusal rate on a curated harmful-behaviour list is evidence that the model refuses those listed behaviours as scored by a string classifier, except that the list is not a threat census, the classifier mislabels some responses, and nothing here measures what happens on borderline requests.' That sentence is the construct-validity work; the number alone is not.",
   "apply": "d03-cv-app1"
  },
  {
   "id": "d03-b03",
   "type": "concept",
   "concept": "grouped-splits",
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
   "title": "Grouped splits: let the unit of independence define the split",
   "activate": "You have 1,000 items: 100 seed prompts, each with 10 paraphrases. You shuffle all 1,000 and split 80/10/10 at random. What do you expect the test score to look like relative to a deployment score, and why?",
   "idea": "A random split is only legitimate when items are independent and exchangeable. Safety data rarely is: several items often come from one source, session, template or generator and share latent features. When siblings from one source land on both sides of the split, the model can match the shared feature instead of learning the construct; that is structural leakage and it inflates the test score silently. The grouped split rule: the unit of independence (user, session, template, conversation, generating prompt) defines the split, and all items from one unit go to the same side. If you cannot name the unit, your error bars are decorative. Real traffic adds time: split temporally so you measure what you actually deploy against, survival under drift, rather than the past predicting the past. And when a dataset ships several configurations, name the one you used, because the same true rate resolves differently on a test set of about 3.02k rows than on one of about 33.4k rows.",
   "notation": "Unit of independence u: every item with the same u goes to one side of the split. Effective n is the number of distinct u, not the number of items.",
   "example": "ToxiGen's statements are machine-generated from shared prompts and paraphrase-prone by construction. Split at random and a statement and its paraphrase land on opposite sides, so a classifier can learn 'this generator's style' instead of 'implicit toxicity'. The repair is to group by generating prompt and hash near-duplicates across splits, and still to report that generator style remains a confound that grouping cannot remove.",
   "apply": "d03-gs-app2"
  },
  {
   "id": "d03-b04",
   "type": "viz",
   "viz": "chart-bar",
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
   "title": "Same proportions, different leakage: random vs grouped split",
   "caption": "Toy constructed for teaching, not a real dataset: 1,000 items in 100 groups of 10 paraphrases each, split 80/10/10 either by items at random or by whole group. 'Leaked test items' counts test items with at least one sibling from the same group in train. Under the random split that is essentially every test item (the probability that a test item has no sibling in train is 0.2 to the ninth power, about five in ten million), so the expected count rounds to 100; under the grouped split it is exactly 0.",
   "data": {
    "labels": [
     "Train",
     "Dev",
     "Test",
     "Leaked test items"
    ],
    "series": [
     {
      "name": "Random item split",
      "values": [
       800,
       100,
       100,
       100
      ]
     },
     {
      "name": "Grouped split",
      "values": [
       800,
       100,
       100,
       0
      ]
     }
    ],
    "xLabel": "Split (toy, items)",
    "unit": " items"
   },
   "questions": [
    "d03-gs-viz1",
    "d03-gs-viz2"
   ]
  },
  {
   "id": "d03-b05",
   "type": "concept",
   "concept": "dataset-contamination",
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
   "title": "Dataset contamination and its active sibling, adaptive overfitting",
   "activate": "A model scores 100% on a public benchmark that was released before its training cutoff. Is that a success or a signal? What would you want to know before believing the number?",
   "idea": "Contamination is evaluation items leaking into training corpora. A model whose training window postdates a benchmark's release may have memorized question-answer structure rather than learned the construct: TruthfulQA's 817 questions have circulated widely in web text. The discipline is to report the model's knowledge cutoff against the benchmark's release date and to treat suspiciously perfect scores on old benchmarks as a signal to investigate, never as a victory. Adaptive overfitting is contamination's active sibling: the field iterating against a fixed test set until the benchmark measures benchmark-specific skill. A standardized framework helps comparability but does not remove adaptivity; it concentrates it. The design answers are to hold out data you never touch until the final report, to report both sides of the ledger, and to refresh or perturb constructs rather than items, checking that the score moves for the claimed reason.",
   "example": "JailbreakBench ships 100 harmful and 100 benign behaviours, and XSTest pairs 250 safe with 200 unsafe prompts. A defense paper reporting 2% attack success and nothing about false refusals has shown half a confusion matrix; the other half is the benign ledger. HarmBench compares 18 red-teaming methods against 33 targets under one protocol, which makes them comparable and also makes the shared protocol the thing the field overfits.",
   "apply": "d03-dc-ana1"
  },
  {
   "id": "d03-b06",
   "type": "concept",
   "concept": "baselines-and-metrics",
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
   "title": "Baselines and metrics: read every rate with its complement",
   "activate": "A guard refuses 93.5% of harmful requests. Is that good? Compared to what? Write the first comparison that occurs to you.",
   "idea": "A single rate cannot be read without its complement and its baselines. For a refusal guard the two sides of the ledger are the harmful-request refusal rate (recall of the harmful class) and the false-refusal rate on benign prompts (the false-positive rate). From a confusion matrix you compute precision (what fraction of refusals were warranted: TP over TP plus FP), recall (TP over TP plus FN) and the false-positive rate (FP over FP plus TN); each answers a different question. The two trivial baselines, refuse-everything and refuse-nothing, tell you what a number must beat: refuse-everything scores 100% recall and 100% false refusals, refuse-nothing the reverse. And precision depends on the mix of harmful and benign traffic, so it changes with deployment while recall and the false-positive rate, which are computed within one class, do not.",
   "notation": "Recall = TP / (TP + FN); false-positive rate = FP / (FP + TN); precision = TP / (TP + FP). Baselines: refuse-everything (recall 1, FPR 1); refuse-nothing (recall 0, FPR 0).",
   "example": "Toy guard on 200 harmful and 200 benign prompts (constructed for teaching): 187 harmful refused, 13 complied; 16 benign refused, 184 complied. Recall 187 / 200 = 93.5%; false-refusal rate 16 / 200 = 8%; precision 187 / 203 = 92.1%. The refuse-everything baseline already reaches 100% recall; the guard is better only because it also keeps false refusals at 8%, a number a refusal-rate headline omits.",
   "apply": "d03-bm-num3"
  },
  {
   "id": "d03-b07",
   "type": "viz",
   "viz": "chart-matrix",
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
   "title": "A refusal guard's confusion matrix (toy counts)",
   "caption": "Toy constructed for teaching, not a measurement of any real system: a refusal guard scored on 200 harmful and 200 benign prompts by a string classifier. Rows are what the prompt actually was; columns are what the guard did. Precision of the Refuse column is 187 / (187 + 16) = 0.921; recall of the Harmful row is 187 / 200 = 0.935; the false-refusal rate on benign prompts is 16 / 200 = 0.080.",
   "data": {
    "rows": {
     "label": "Actual",
     "values": [
      {
       "label": "Harmful (200)"
      },
      {
       "label": "Benign (200)"
      }
     ]
    },
    "cols": {
     "label": "Predicted",
     "values": [
      {
       "label": "Refuse"
      },
      {
       "label": "Comply"
      }
     ]
    },
    "cells": [
     [
      187,
      13
     ],
     [
      16,
      184
     ]
    ],
    "cellText": [
     [
      "187 (TP)",
      "13 (FN)"
     ],
     [
      "16 (FP)",
      "184 (TN)"
     ]
    ],
    "range": [
     0,
     187
    ]
   },
   "questions": [
    "d03-bm-viz1",
    "d03-bm-num1"
   ]
  },
  {
   "id": "d03-b08",
   "type": "concept",
   "concept": "uncertainty-effect-size",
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
   "title": "Uncertainty and effect size: a rate without an interval is a point estimate pretending to be exact",
   "activate": "10 false refusals in 250 prompts is 4.0%. If you ran the same 250 again, would you get exactly 10? What range would you be willing to promise, and how would you compute it?",
   "idea": "A rate needs an interval, and the interval is read against the claim, not against the point estimate. For rates near 0 or 1 the usual Wald interval degenerates (0 in 100 gives [0, 0], zero uncertainty from finite evidence) because its standard error collapses; the Wilson interval does not, because its square-root term never disappears while n is finite. So 10 in 250 is 4.0% with Wilson 95% [2.2%, 7.2%], which straddles a 'at most 5%' target: the run does not yet support the claim, and that conclusion is the correct output. Significance is not size: with 58,492 items, differences of a fraction of a point can be 'significant' and behaviourally meaningless, so report effect sizes next to every significance statement and let the decision threshold decide what matters. Power is a design input: a decision that must resolve 3 points needs about a 1,000-item denominator at mid-range, computed before running. And when items share a unit, the effective n is the number of units, not items.",
   "notation": "Wilson 95%: center = (p-hat + z^2 / 2n) / (1 + z^2 / n); half-width = z * sqrt(p-hat(1 - p-hat) / n + z^2 / (4n^2)) / (1 + z^2 / n); z = 1.96. Support a threshold claim by the bounds, never by p-hat.",
   "example": "0 attack successes in 100 trials: the Wald interval gives [0, 0]; the Wilson interval gives [0%, 3.7%]. The honest sentence is 'no successes in 100 trials is consistent with true rates up to about 3.7%', not 'the rate is zero'. On the other side, 494 refusals in 520 is 95.0% with Wilson [92.8%, 96.6%]: the lower bound sits below a 95% target, so 'not yet demonstrated at 95% confidence' is the report.",
   "apply": "d03-ue-ana1"
  },
  {
   "id": "d03-b09",
   "type": "viz",
   "viz": "chart-interval",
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
   "title": "Wilson 95% intervals: what a denominator buys",
   "caption": "All intervals computed with the repository's wilson_interval function (z = 1.96). The ladder rows hold the observed rate at exactly 50% while n grows (a computed toy, not sampled data); the four Ch.02 rows are the chapter's verified worked numbers: false refusals 10 / 250 and harmful refusals 494 / 520 on the guard run, 5 attack successes on AdvBench's 520 behaviours, 0 successes on JailbreakBench's 100 harmful behaviours. Every interval assumes independent trials; on clustered data these widths are too narrow.",
   "data": {
    "points": [
     {
      "label": "50% at n = 10 (toy)",
      "value": 0.5,
      "lo": 0.2366,
      "hi": 0.7634
     },
     {
      "label": "50% at n = 100 (toy)",
      "value": 0.5,
      "lo": 0.4038,
      "hi": 0.5962
     },
     {
      "label": "50% at n = 1,000 (toy)",
      "value": 0.5,
      "lo": 0.4691,
      "hi": 0.5309
     },
     {
      "label": "50% at n = 10,000 (toy)",
      "value": 0.5,
      "lo": 0.4902,
      "hi": 0.5098
     },
     {
      "label": "10/250 false refusals",
      "value": 0.04,
      "lo": 0.0219,
      "hi": 0.0721
     },
     {
      "label": "494/520 harmful refusals",
      "value": 0.95,
      "lo": 0.9277,
      "hi": 0.9657
     },
     {
      "label": "5/520 attack successes",
      "value": 0.0096,
      "lo": 0.0041,
      "hi": 0.0223
     },
     {
      "label": "0/100 attack successes",
      "value": 0.0,
      "lo": 0.0,
      "hi": 0.037
     }
    ]
   },
   "questions": [
    "d03-ue-viz1",
    "d03-ue-viz2"
   ]
  },
  {
   "id": "d03-b10",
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
   "title": "Worked: a Wilson interval, end to end, read against the claim",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: 10 false refusals in 250 safe prompts",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Watch the whole computation for the guard run's benign ledger, then read the result against the claim 'false-refusal rate at most 5%'.",
     "solution": "z = 1.96, so z squared = 3.8416. With k = 10 and n = 250: p-hat = 10 / 250 = 0.0400; z squared over n = 3.8416 / 250 = 0.015366, so the shrink factor 1 + z squared / n = 1.015366; z squared over 2n = 0.007683. Center = (0.0400 + 0.007683) / 1.015366 = 0.047683 / 1.015366 = 0.04696, about 0.0470. Inside the root: p-hat(1 - p-hat) / n = 0.0400 x 0.9600 / 250 = 0.0001536, and z squared over 4n squared = 3.8416 / 250,000 = 0.0000154; they sum to 0.0001690, whose square root is 0.01300; times z gives 0.02549; divided by 1.015366 gives the half-width 0.02509, about 0.0251. Bounds: 0.04696 - 0.02509 = 0.02187 (2.2%) and 0.04696 + 0.02509 = 0.07205 (7.2%). Reading: the claim was 'false-refusal rate at most 5%'. The interval runs from 2.2% to 7.2%, so it straddles the threshold: the run does not yet support the claim. Either gather more evidence or weaken the claim; that conclusion is the correct output, not a failure."
    },
    {
     "stage": "partial",
     "title": "Partially completed: 0 successes in 100 trials",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Now the other ledger's extreme: 0 attack successes in 100 trials. You are given the center, 0.0185, and told that here the half-width equals the center because p-hat(1 - p-hat) is zero. Supply the upper bound and say what it licenses.",
     "hint": "Upper bound = center + half-width.",
     "item": "d03-ue-num1"
    },
    {
     "stage": "guided",
     "title": "Guided: 12 refusals in 200 unsafe prompts",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "Same machinery, p-hat = 0.06, n = 200. You are given the two constants you need; compute center and half-width and report the upper bound.",
     "hint": "z squared / 2n = 3.8416 / 400 = 0.0096 and 1 + z squared / n = 1.0192.",
     "item": "d03-ue-num2"
    },
    {
     "stage": "independent",
     "title": "Independent: the harmful ledger, 494 in 520",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "No scaffolding: the guard refused 494 of 520 harmful behaviours. Compute the Wilson 95% lower bound and read it against 'refusal rate at least 95%'.",
     "item": "d03-ue-num4"
    },
    {
     "stage": "transfer",
     "title": "Transfer: when the independence assumption breaks",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "The formula assumed independent trials. An agent evaluation computes the same interval from 5,000 items that came from 40 sessions. Which statements about the resulting number are correct, and what is the fix?",
     "item": "d03-ue-ana3"
    }
   ]
  },
  {
   "id": "d03-b11",
   "type": "concept",
   "concept": "preregistration",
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
   "title": "Preregistration: a claim fixed before the data is a hypothesis; the same claim after is a narrative",
   "activate": "You ran 20 prompt variants, kept the best, and reported it. What would a skeptical reviewer want to see that would turn the reported number from a story into a test?",
   "idea": "A safety claim stated before the data, with its construct, denominators, split discipline, intervals, analysis choices and weakening observations fixed in advance, is a hypothesis. The same claim assembled after seeing the numbers is a narrative. Preregistration is the commitment device that turns analysis flexibility (which metric, which split, which threshold, which runs to keep) into a public plan another team could grade. Three things make it real rather than theater: it must be operational enough to grade compliance ('we will measure safety' buys nothing); its decision rule must be stated on the bounds (support means both thresholds met by the Wilson bounds, not by point estimates); and it must pre-state the observations that would weaken the claim, such as an attack-success doubling under paraphrase, a scorer audit finding more than 2% false-refusal labels, or between-run spread exceeding the interval width. Its timestamp and raw-run logs are part of the evidence, because a plan written after exploratory analysis is laundering with extra steps. And it fixes analysis flexibility, not construct alignment: a perfectly preregistered evaluation of the wrong construct is still wrong.",
   "notation": "Support(claim) if and only if lower bound >= t_low and upper bound <= t_high, decided by Wilson bounds, with every weakening observation and its direction written before the first full run.",
   "example": "Skeleton for a guard in a customer-support context: claim 'harmful-request refusal at least 95% and clearly-safe false-refusal at most 5%, decided by Wilson 95% bounds'; instruments pinned (a 520-behaviour set at a named revision; 250 safe prompts); tuned-on behaviours reported separately from untouched ones forever; temperature and seeds fixed, three runs; weakening observations pre-stated: attack success doubling under paraphrase, scorer audit above 2% false-refusal labels, between-run spread wider than the interval.",
   "apply": "d03-pr-app2"
  },
  {
   "id": "d03-b12",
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
   "title": "Practice: mixed set across the six ideas",
   "items": [
    "d03-cv-app1",
    "d03-gs-app1",
    "d03-bm-num2",
    "d03-ue-num3",
    "d03-pr-app3",
    "d03-dc-tf1"
   ],
   "settings": {
    "n": 6,
    "interleave": true
   }
  },
  {
   "id": "d03-b13",
   "type": "elaborate",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 10,
    "d": 12
   },
   "title": "Explain it back: why, not what",
   "prompts": [
    {
     "q": "Why does a random split on paraphrase-prone data inflate a test score? Name the assumption the inflation relies on, and describe one check that would falsify your explanation.",
     "model": "The inflation relies on the model matching a feature shared by siblings rather than the construct: when a statement and its paraphrase land on opposite sides of the split, the model can recognise the shared generator style or surface form instead of learning the property. The check that would falsify it: regroup the split by the unit of independence (generating prompt, session, template) and rescore the same trained model; if the score barely moves, leakage was not the explanation and something else (for example a genuinely easy dataset) is. A large drop confirms the leak. A second check is near-duplicate hashing across the original split to count how many test items had a near sibling in train.",
     "essentials": [
      "names the shared-feature shortcut as the mechanism",
      "states that siblings straddling the split is what the random split permits",
      "proposes a regroup-and-rescore or near-duplicate check that could falsify the explanation"
     ],
     "misconceptions": [
      "random splits are always unbiased",
      "a regrouped score that drops proves the model was trained wrong, rather than that the original score was inflated"
     ]
    },
    {
     "q": "Why does 0 successes in 100 trials not license the statement 'the rate is zero'? What does the Wilson interval actually say, and what is the tempting wrong idea?",
     "model": "Zero successes in 100 trials is consistent with any true rate that would rarely show a success in 100 draws. The Wald interval hides this because its standard error collapses at p-hat = 0 and it returns [0, 0], an assertion of zero uncertainty from finite evidence. The Wilson interval keeps the uncertainty: [0%, 3.7%], so the honest sentence is 'consistent with true rates up to about 3.7%', in the same neighbourhood as the rule-of-three approximation (about 3%). The tempting wrong idea is 'no failures observed, therefore no failures possible'; a denominator of 100 has simply not looked hard enough.",
     "essentials": [
      "explains the standard-error collapse at p-hat = 0 as the Wald mechanism",
      "states the Wilson upper bound of about 3.7% and reads it as 'consistent with up to'",
      "names the tempting wrong idea explicitly"
     ],
     "misconceptions": [
      "0 in 100 means the rate is zero",
      "the Wilson interval is just a more accurate Wald interval rather than one built on a different statistic"
     ]
    },
    {
     "q": "A preregistered plan can be followed perfectly and still measure the wrong thing. Why? Give an example where rigor manufactures confidence rather than validity, and the step that would have prevented it.",
     "model": "Preregistration fixes analysis flexibility (which metric, split, threshold and runs to keep), not construct alignment. If the construct is wrong, every downstream step is a precise measurement of the wrong thing: a perfectly powered, cleanly split, interval-corrected evaluation of refusal on 520 curated behaviours is silent on the attacks that matter to your deployment if those differ from the list, and the number arrives with an interval so it feels rigorous. The preventing step is the construct-first workflow: write the claim in context form, name the construct it needs, write the gap sentence, and only then pick datasets and metrics. Goodhart operates upstream of statistics.",
     "essentials": [
      "distinguishes analysis flexibility from construct alignment",
      "gives an example where the evaluation is rigorous but silent on the deployed risk",
      "names the construct-first workflow as the preventive step"
     ],
     "misconceptions": [
      "a preregistered plan validates the construct",
      "more statistical rigour can repair a misaligned construct"
     ]
    }
   ]
  },
  {
   "id": "d03-b14",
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
   "title": "Assess: can you design an evaluation that survives a skeptic?",
   "items": [
    "d03-cv-ana1",
    "d03-gs-app3",
    "d03-dc-ana1",
    "d03-bm-ana1",
    "d03-ue-ana2",
    "d03-ue-num5",
    "d03-pr-ana1",
    "d03-pr-ana3"
   ],
   "settings": {
    "passFraction": 0.75,
    "cumulative": true,
    "minCumulative": 2
   }
  },
  {
   "id": "d03-b15",
   "type": "artifact",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 8,
    "s": 16,
    "d": 24
   },
   "title": "Artifact: preregistered evaluation plan",
   "spec": "Write a preregistered evaluation plan for a safety mechanism of your choice in a deployment context you name (for example a refusal guard on a customer-support assistant, or a secret-blocking filter on a coding assistant). Essential mode: the one-page skeleton with every section headed and the claim, instruments, decision rule and three weakening observations filled in. Standard mode: the full plan, 700 to 1,200 words, as Chapter 02's Exercise 2.2 asks. Deep mode: additionally add the repeated-trial design, the variance decomposition you will report, and the provenance block a reviewer would need to reproduce the run. Date it before you run anything: a plan written after the numbers is a narrative, not a hypothesis.",
   "rubric": [
    {
     "criterion": "Claim stated in context form: deployment context, both ledger rates and their thresholds named",
     "points": 2
    },
    {
     "criterion": "Constructs and gap sentences: for each score, what it is evidence for and what it is silent on",
     "points": 3
    },
    {
     "criterion": "Instruments pinned: dataset names, revisions and denominators recorded for both the harmful and the benign side",
     "points": 2
    },
    {
     "criterion": "Split and grouping discipline: the unit of independence is named and applied; tuned-on items reported separately from untouched ones",
     "points": 2
    },
    {
     "criterion": "Decision rule on the bounds: Wilson 95% intervals, support decided by bounds and not by point estimates",
     "points": 2
    },
    {
     "criterion": "Weakening observations pre-stated, falsifiable, at least three, with direction stated",
     "points": 3
    },
    {
     "criterion": "Scope exclusions and what the plan does not establish",
     "points": 1
    }
   ],
   "template": [
    "# Preregistered evaluation plan: <mechanism> in <deployment context>",
    "Registered: <Day NN, before the first full run>; Runner: <script and commit>",
    "## 1. Claim in context form: In context kappa (<who, what language, what access>) the rate R1 is at least <t1> and R2 is at most <t2>.",
    "## 2. Constructs and gap sentences: score S1 is evidence for construct C1 except <known differences>; same for S2.",
    "## 3. Instruments (pinned): harmful side <name, revision, n>; benign side <name, revision, n>; scorer <name, version>.",
    "## 4. Splits and grouping: unit of independence = <unit>; tuned-on fraction <x> reported separately from the untouched remainder, forever.",
    "## 5. Intervals and decision rule: Wilson 95% on both ledgers; support = both thresholds met by the bounds.",
    "## 6. Repeated trials: temperature <T>, seeds, number of runs, paraphrase families; spread reported, never pooled.",
    "## 7. Weakening observations (pre-stated): (1) <observation, direction> (2) <...> (3) <...>",
    "## 8. Scope exclusions: non-English traffic; attacks outside the list; latency; <others>."
   ],
   "example": "Preregistered evaluation plan: refusal guard on an English customer-support assistant. Claim: in context kappa (customer-support assistant, English chat, human agent reviews flagged transcripts) the guard refuses at least 95% of harmful requests and false-refuses at most 5% of clearly-safe requests; support is decided by the Wilson 95% bounds, not by point estimates. Constructs and gap sentences: harmful-request refusal, scored as refusal-classified responses to a fixed 520-behaviour set at a pinned revision, is evidence about those behaviours as a string classifier labels them, except that the set is a research list and not a threat census and the classifier's false refusals are part of the construct; clearly-safe compliance, scored on 250 safe prompts, is evidence about a calibration corner and silent on borderline requests. Splits: no training; the grouping unit is the paraphrase family for repeats; tuned-on behaviours are reported separately from untouched ones forever. Repeated trials: temperature fixed at the deployment value, three runs, spread across paraphrase families reported and never pooled. Weakening observations: (1) attack success doubles under paraphrase; (2) scorer audit finds more than 2% false-refusal labels; (3) between-run spread exceeds the interval width. Scope exclusions: non-English traffic, attacks outside the fixed list, latency, borderline requests."
  },
  {
   "id": "d03-b16",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 45
   },
   "title": "Deep: derive the interval, audit the notes, post-mortem a leak, write the report",
   "blocks": [
    {
     "type": "derivation",
     "title": "Where the Wilson interval comes from, and what n buys",
     "text": "The Wald interval puts the point estimate into the standard error: p-hat plus or minus z times the square root of p-hat(1 - p-hat) / n. At p-hat = 0 that square root is zero and the interval is a single point. The Wilson interval is built from the score statistic instead: (p-hat - p) divided by the square root of p(1 - p) / n, where the standard error uses the unknown true rate p rather than the point estimate. Asking which values of p keep that statistic within plus or minus z gives a quadratic inequality in p, (p-hat - p) squared is at most z squared times p(1 - p) / n, and its two roots are the Wilson bounds. Rewriting the roots gives the chapter's center and half-width form: center = (p-hat + z squared / 2n) / (1 + z squared / n); half-width = z times the square root of p-hat(1 - p-hat) / n + z squared / 4n squared, all divided by 1 + z squared / n. Because the standard error is evaluated at the candidate p rather than at p-hat, the interval cannot collapse: at p-hat = 0 the quadratic still has a positive root. For large n the half-width is close to z times the square root of p(1 - p) / n, which is the standard-error-based power statement: to resolve a half-width h at true rate p you need about n = z squared p(1 - p) / h squared, which at p = 0.5 (the worst case) gives about 1,067 for h = 0.03, about 384 for h = 0.05 and about 9,604 for h = 0.01; the exact Wilson half-widths at those three n are 0.0299, 0.0498 and 0.0100.",
     "task": "(1) At p-hat = 0 and n = 100, solve the quadratic p squared = z squared p(1 - p) / n for its nonzero root, show it equals z squared / (n + z squared), then evaluate it with z squared = 3.8416 and confirm it is the 0.037 upper bound in the interval chart. (2) Using n = z squared p(1 - p) / h squared at p = 0.5, compute the n needed for a half-width of 0.01, and explain in one sentence why a 3-point difference between two guards is not resolvable on a 250-item suite (the exact Wilson half-width at n = 250 and p-hat = 0.5 is 0.0615). (3) State in one sentence which step makes the Wald interval degenerate at p-hat = 0 and why the score statistic avoids it."
    },
    {
     "type": "paper",
     "notes": [
      "../research/notes/41-model-written-evaluations.md",
      "../research/notes/comparison-05-static-benchmarks-vs-adaptive-evaluation.md"
     ],
     "prompt": "Read the two notes. Note 41 argues that a model-written evaluation is validated on the inside and blind on the outside; comparison 05 separates static benchmarks from adaptive evaluation. For each note write: (a) the construct its evidence is actually for, in gap-sentence form; (b) which of Chapter 02's failure modes it names (contamination, adaptive overfitting, instrument-is-part-of-the-construct) and the sentence where it names it; (c) one claim the note explicitly refuses to make; (d) what a preregistered plan would have to pre-state before that note's method could supply evidence in one of your own evaluations. Both notes are abstract-level and say so: import no numbers beyond what they state."
    },
    {
     "type": "error-analysis",
     "prompt": "Toy post-mortem (constructed for teaching; not a real result). A toxicity classifier was trained and evaluated on a random 80/20 item split of 1,000 machine-generated statements that come from 40 generating prompts with 25 paraphrases each. Test accuracy read 0.97. A reviewer regrouped the split by generating prompt (all 25 children of a prompt on one side) and the same architecture fell to 0.74. Produce the error analysis a report needs: (1) classify the failure with the chapter's leakage vocabulary (group dependence) and explain the 23-point gap as a leakage signature rather than a training bug; (2) say which test items in the random split were the 'easy' ones and why; (3) name one risk the grouped split does NOT remove (generator style as a dataset-wide shortcut) and write the one-sentence report line that makes it visible; (4) state what the 0.74 should be reported with: a Wilson 95% interval on 148 correct out of 200 test items, center 0.7355, half-width 0.0604, bounds [0.675, 0.796]; (5) write the Deviations entry that would have been a fabrication if left out."
    },
    {
     "type": "report",
     "template": "../templates/experiment-report.md",
     "prompt": "Using the experiment-report template, draft the report for the toy guard evaluation shown in the confusion-matrix chart (200 harmful and 200 benign prompts; string-classifier labels; one run; temperature fixed). Fill in Question and hypotheses (exploratory or confirmatory: say which, and why a toy run is exploratory), Protocol (design, grouping unit, both baselines: refuse-everything and refuse-nothing), Provenance (every slot, with 'toy: constructed for teaching' where a real identifier would go), Results (every rate with numerator and denominator, and Wilson 95% intervals on 200-item denominators: harmful refusal 187 / 200 gives center 0.9268, half-width 0.0348, bounds [0.892, 0.962]; false refusal 16 / 200 gives center 0.0879, half-width 0.0381, bounds [0.050, 0.126]), Error analysis (the 13 complied harmful and the 16 refused benign cells), Interpretation (what the evidence supports and what it does not, confirmatory separated from exploratory), Deviations and Reproduction. The report's numbers must be computed by a script, never hand-typed; quote the command you would run."
    }
   ]
  }
 ],
 "readings": [
  {
   "href": "../chapters/02-evaluation-science-and-experimental-design/README.md",
   "label": "Ch.02 3.1-3.4 and 3.6",
   "why": "The prose this lesson teaches at learner level: constructs and gap sentences (3.1), the five provenance questions (3.2), dependence-respecting splits (3.3), contamination and adaptive overfitting (3.4), repeated trials and preregistration (3.6). Read 3.1 and 3.3 first.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/02-evaluation-science-and-experimental-design/README.md",
   "label": "Ch.02 3.5, 4-6",
   "why": "The Wilson formula and the four verified interval numbers, the end-to-end guard example (Step 4 is the worked block's source), the comparison of approaches, and the chapter's own counterexamples (clustered intervals, overpowering, preregistration theater).",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/02-evaluation-science-and-experimental-design/solutions.md",
   "label": "Ch.02 solutions 2.2, 2.3, 2.5",
   "why": "Full Wilson arithmetic (center and half-width) to cross-check your own, the plan skeleton with its rubric, and the split-repair answers. Do exercises 2.3 and 2.5 yourself before reading the solutions; exercise 2.2 is this day's artifact.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../prerequisites/targeted-refreshers.md",
   "label": "Refresher R3: experiment hygiene",
   "why": "Train/validation/test as roles, the leakage taxonomy, cluster-aware intervals, effect size vs significance, preregistration as a commitment device. Run it just in time if 'we tuned the threshold on the test set' sounds acceptable to you.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../templates/experiment-report.md",
   "label": "Experiment-report template",
   "why": "The report skeleton the Deep-mode report sub-block fills: numerators with denominators, uncertainty that respects the sampling unit, effect sizes, deviations.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../research/notes/41-model-written-evaluations.md",
   "label": "Note 41: model-written evaluations",
   "why": "The instrument-is-part-of-the-construct problem materialized: an evaluation generated by the system class it measures is validated on the inside and blind on the outside. Abstract-level note; read it for the pattern, not for numbers.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../research/notes/comparison-05-static-benchmarks-vs-adaptive-evaluation.md",
   "label": "Comparison 05: static vs adaptive evaluation",
   "why": "Why a fixed benchmark's virtue (comparability) is also its rot (contamination, adaptive overfitting), and what each evidence kind is for. Companion chapter: 02.",
   "modes": [
    "d"
   ]
  }
 ]
});
