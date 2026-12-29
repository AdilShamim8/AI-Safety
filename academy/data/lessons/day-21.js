ACADEMY_DEFINE("lesson.day-21", {
 "schema": 1,
 "id": "day-21",
 "title": "Distribution shift and deployment reliability",
 "phase": 3,
 "objectives": [
  "Classify a deployment change as covariate, label, concept, group or temporal shift by naming the piece of the joint distribution that moves, and match each class to its detection signal and its canonical evidence.",
  "Explain why fresh i.i.d. re-sampling of a test set already drops accuracy (3-15% on CIFAR-10, 11-14% on ImageNet) and why the response is to date every number rather than to chase a timeless one.",
  "Compute Wilson 95% intervals for the Halcyon audit rates and state which differences the sample sizes resolve (the 12-point ID-to-OOD drop, the 31-point group gap) and which they do not.",
  "Describe what shift does to a confidence gate and design the calibration surveillance that keeps a threshold policy honest: per-window reliability tables and ECE, re-tuning on window validation data, and a stamped validity window.",
  "Read the P09 lab panel's per-slice rates, worst-group gap, reliability bins and paired ledger, and name the one shift it computes, the knobs that are the lab's extensions, and what the half-recipe mitigation shows.",
  "Price a mitigation against the chapter's failure modes and write a dated validity-window statement that names its triggers and what remains unwatched."
 ],
 "concepts": [
  {
   "id": "shift-taxonomy",
   "label": "The shift taxonomy with its canonical evidence",
   "oneLine": "Covariate, label, concept, group and temporal shift each move a different piece of the joint distribution and leave a different detection signal, and fresh i.i.d. sampling of a benchmark already drops accuracy before any of them acts.",
   "prereqs": [
    "grouped-splits",
    "dataset-contamination",
    "uncertainty-effect-size"
   ]
  },
  {
   "id": "shift-calibration-abstention",
   "label": "What shift does to calibration and abstention",
   "oneLine": "Under shift, accuracy and calibration degrade together, so a confidence gate tuned in distribution keeps clicking while its meter breaks: overconfident errors pass as calibrated answers.",
   "prereqs": [
    "calibration-metrics",
    "selective-prediction"
   ]
  },
  {
   "id": "monitoring-loop",
   "label": "The monitoring loop",
   "oneLine": "Reliability is a monitoring claim rather than a score: shadow evaluation on held-out domains, worst-group tracking, calibration surveillance and drift triggers keep a deployment's numbers dated instead of eternal.",
   "prereqs": [
    "shift-taxonomy",
    "shift-calibration-abstention",
    "regression-pinning"
   ]
  },
  {
   "id": "subgroup-reliability",
   "label": "Aggregate metrics against worst-group performance",
   "oneLine": "An average accuracy is a deployment claim only for a homogeneous deployment: overparameterized models fit the aggregate while consistently failing atypical groups, so the worst-group rate needs its own interval.",
   "prereqs": [
    "shift-taxonomy",
    "grouped-splits"
   ]
  },
  {
   "id": "shift-mitigation-choices",
   "label": "Approach comparison and the mitigation choices",
   "oneLine": "Each approach addresses one shift class and fails in a named way, and group DRO improves the worst group only when coupled with stronger-than-typical regularization: reproducing half of the recipe is the documented failure.",
   "prereqs": [
    "subgroup-reliability",
    "monitoring-loop"
   ]
  },
  {
   "id": "halcyon-shift-audit",
   "label": "The Halcyon content classifier: a worked shift audit",
   "oneLine": "Halcyon's twelve-month audit shows the pattern in numbers: a 12-point snapshot drop, a 31-point group gap under a 92% average, and a confidence gate whose error rate grew about nine-fold while accuracy moved four points.",
   "prereqs": [
    "shift-taxonomy",
    "subgroup-reliability",
    "shift-calibration-abstention"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-066",
  "SRC-PAPER-067",
  "SRC-PAPER-068",
  "SRC-PAPER-069"
 ],
 "nonClaims": [
  "Halcyon is a synthetic worked example: its numbers exercise the audit discipline and are not evidence about any deployed classifier, and the chapter recomputes every one of them for teaching.",
  "The P09 deployment is a two-feature logistic classifier on seeded Gaussian toy data with one shift, the spurious flip: its intervals are real arithmetic about a toy, not a measurement of any production system, and the mitigation it pins is the half-recipe on purpose.",
  "The chapter's four sources were read at abstract level: the family-level numbers quoted here (the 3-15% and 11-14% drops, ten datasets, 10-40 percentage-point gains) are the abstracts', and no per-model or per-dataset result is imported.",
  "A dated validity window and a wired drift trigger do not make a number eternal: domains nobody enumerated and concept shift without outcome labels remain unwatched."
 ],
 "blocks": [
  {
   "id": "d21-b01",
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
   "title": "Retrieve first: what does a test-set number promise a moving world?",
   "prompt": "Answer from memory before any explanation. Days 03 and 09 taught you how to split data without leakage, price a rate with an interval and gate on calibrated confidence; today you learn what deployment does to all three. These three questions ask what you already believe about whether a test number travels to deployment, whether a confidence threshold keeps its meaning under drift, and what one average hides across sites. The explanation is revealed only after your attempt, and wrong answers are welcome: the attempt is the point.",
   "items": [
    "d21-retr-snapshot",
    "d21-retr-gate",
    "d21-retr-average"
   ],
   "reveal": "What you just tried is the day in miniature. A test number carries an i.i.d. promise that fails even before any deliberate shift: re-sampling a benchmark by its own creation process drops accuracy by 3-15% on CIFAR-10 and 11-14% on ImageNet, because the fresh images are slightly harder [SRC-PAPER-066]. A confidence threshold keeps its number and loses its meaning under drift, because accuracy and calibration degrade together [SRC-PAPER-069]; the chapter's classifier Halcyon ran at 18.5% false escalations against a 2% budget a year after deployment. And one average hides groups: an overparameterized model can be excellent on average and consistently wrong on atypical groups [SRC-PAPER-068], which is why the worst-group rate needs its own interval. The system you will audit today is P09's shifted deployment. If you could not answer yet, that is expected: each idea is taught below and you will retrieve it again in practice."
  },
  {
   "id": "d21-b02",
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
   "concept": "shift-taxonomy",
   "title": "The shift taxonomy: which piece of the distribution moved?",
   "activate": "A spam filter trained on one year of mail is deployed at a new company. The mail looks different (new senders, new formats); six months later a campaign changes what share of mail is spam; and spammers begin rewriting messages to dodge the filter. Are these the same problem? Before reading on, say what differs between them and what you would monitor for each.",
   "idea": "A model's test number promises that deployment will look like the test set. Chapter 17 names the five ways that promise breaks, each defined by which piece of the joint distribution over inputs x and labels y moves. Covariate shift: P(x) changes while P(y|x) stays fixed, as with new cameras, hospitals or regions; the WILDS benchmark catalogues real instances (tumour identification across hospitals, wildlife monitoring across camera traps, poverty mapping across time and place) and finds that the gap between in-distribution and out-of-distribution performance persists even under existing methods [SRC-PAPER-067]. Label shift: P(y) changes while P(x|y) stays fixed, as when a disease's prevalence changes between seasons; every threshold tuned to the old base rate inherits the movement. Concept shift: P(y|x) itself changes, as when fraud tactics evolve or a label's meaning drifts; it is the hardest family because inputs alone cannot reveal it, so it needs outcome monitoring, which many deployments lack. Group or subpopulation shift: the mixture is reweighted, so the average stays flat while one group collapses. Temporal shift is any of these unfolding over time, the world's default mode. The meta-finding underneath all five is that the promise fails before any deliberate shift: re-sampling the CIFAR-10 and ImageNet test sets by their original creation process, with no adversary and no new domain, drops accuracy by 3-15% and 11-14% respectively, because the fresh images are slightly harder [SRC-PAPER-066]. The drops are attributed not to adaptivity but to a failure to generalize to slightly harder images, which is why the chapter calls the benchmark itself a snapshot: the response is to date every number you publish, not to chase a timeless one.",
   "example": "Halcyon, the chapter's synthetic content classifier, audits one instance per class: new upload sources and devices (covariate), violation base rates moving from 3.1% to 5.4% after a policy update (label), adversarial users adapting content to the classifier (concept, induced), region E arriving with a device mix unlike any training region (group), and all of it over twelve months (temporal). The detection signals differ: input statistics for the first and fourth, outcome rates for the second, labelled outcomes for the third.",
   "notation": "Covariate: P(x) moves, P(y|x) fixed. Label: P(y) moves, P(x|y) fixed. Concept: P(y|x) moves. Group: the mixture weights over groups move. Temporal: any of these, indexed by time.",
   "viz": "chart-flow",
   "caption": "The chapter's five shift classes drawn as a flow (Ch.17 §3.1): each class, the piece of the joint distribution it moves, and the signal that reveals it. The diagram is the chapter's structure, not a measurement; nothing in it is a count. Note that only the concept-shift row ends at an instrument that needs labelled outcomes.",
   "data": {
    "layers": [
     {
      "label": "Shift class"
     },
     {
      "label": "What moves"
     },
     {
      "label": "Detection signal"
     }
    ],
    "nodes": [
     {
      "id": "cov",
      "label": "Covariate shift",
      "layer": 0,
      "note": "new cameras, hospitals, regions"
     },
     {
      "id": "lab",
      "label": "Label shift",
      "layer": 0,
      "note": "seasonal prevalence; the base rate moves"
     },
     {
      "id": "con",
      "label": "Concept shift",
      "layer": 0,
      "note": "fraud tactics evolve; the label's meaning drifts"
     },
     {
      "id": "grp",
      "label": "Group shift",
      "layer": 0,
      "note": "the mixture reweights; the average stays flat"
     },
     {
      "id": "tmp",
      "label": "Temporal shift",
      "layer": 0,
      "note": "the other four, over time"
     },
     {
      "id": "cov-m",
      "label": "P(x) moves, P(y|x) fixed",
      "layer": 1,
      "note": "the input distribution"
     },
     {
      "id": "lab-m",
      "label": "P(y) moves, P(x|y) fixed",
      "layer": 1,
      "note": "the base rate"
     },
     {
      "id": "con-m",
      "label": "P(y|x) moves",
      "layer": 1,
      "note": "the conditional"
     },
     {
      "id": "grp-m",
      "label": "Group weights move",
      "layer": 1,
      "note": "the mixture"
     },
     {
      "id": "tmp-m",
      "label": "Any of these, over time",
      "layer": 1,
      "note": "indexed by time"
     },
     {
      "id": "cov-s",
      "label": "Input statistics",
      "layer": 2,
      "note": "cheap, unsupervised"
     },
     {
      "id": "lab-s",
      "label": "Outcome-rate surveillance",
      "layer": 2,
      "note": "case-mix monitoring"
     },
     {
      "id": "con-s",
      "label": "Labelled outcomes only",
      "layer": 2,
      "note": "undetectable from inputs alone"
     },
     {
      "id": "grp-s",
      "label": "Per-group rates, pre-declared",
      "layer": 2,
      "note": "worst group as a first-class metric"
     },
     {
      "id": "tmp-s",
      "label": "Drift triggers to re-evaluation",
      "layer": 2,
      "note": "indicators wired to supervised re-evaluation"
     }
    ],
    "edges": [
     {
      "from": "cov",
      "to": "cov-m",
      "label": "moves"
     },
     {
      "from": "lab",
      "to": "lab-m",
      "label": "moves"
     },
     {
      "from": "con",
      "to": "con-m",
      "label": "moves"
     },
     {
      "from": "grp",
      "to": "grp-m",
      "label": "moves"
     },
     {
      "from": "tmp",
      "to": "tmp-m",
      "label": "moves"
     },
     {
      "from": "cov-m",
      "to": "cov-s",
      "label": "revealed by"
     },
     {
      "from": "lab-m",
      "to": "lab-s",
      "label": "revealed by"
     },
     {
      "from": "con-m",
      "to": "con-s",
      "label": "revealed by"
     },
     {
      "from": "grp-m",
      "to": "grp-s",
      "label": "revealed by"
     },
     {
      "from": "tmp-m",
      "to": "tmp-s",
      "label": "revealed by"
     }
    ]
   },
   "apply": "d21-st-ana1"
  },
  {
   "id": "d21-b03",
   "type": "concept",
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
   "concept": "subgroup-reliability",
   "title": "Aggregate metrics against worst-group performance: the day's question",
   "activate": "A model is 96% accurate on average and your team ships it. One region reports that it is wrong most of the time. How can both be true, and what should have been in the report?",
   "idea": "An average accuracy is a statement about a mixture, and it is only a deployment claim when the deployment is homogeneous. Sagawa et al. documented the shape: an overparameterized network can be accurate on average yet consistently wrong on atypical groups, because spurious correlations that hold in aggregate fail exactly where the model has least data [SRC-PAPER-068]. Two consequences follow. For measurement, the worst-group rate must be a first-class metric, reported with its own interval and its own alert threshold, and the groups must be declared before the data is looked at, because a group taxonomy is authored, not discovered. For mitigation, naive worst-case training fails in the overparameterized regime, because training loss has already vanished everywhere, so the problem is a generalization gap; coupling DRO with stronger-than-typical regularization (L2 or early stopping) yields 10-40 percentage-point worst-group improvements while holding average accuracy. P09 turns the measurement into code: at its pinned seed the in-distribution aggregate of 0.899 sits on group 0 at 0.840 and group 1 at 0.958, and on the shifted slice the worst group reads 0.612 against an average of the two group rates of 0.674. Read the average alone and you learn nothing about the 6.2 points underneath it.",
   "example": "Halcyon's audit: the average-group accuracy is 92/100 = 92.0% [85.0%, 95.9%] while region E reads 61/100 = 61.0% [51.2%, 70.0%]. The intervals are disjoint, so the 31.0-point gap is real at these sample sizes, not noise. A report that printed only the average would be a correct number describing a population that is not being served.",
   "notation": "Worst-group rate = the minimum over declared groups of each group's rate; average group = the unweighted mean of the group rates (equal to the pooled rate only when the groups are equal-sized); gap = average minus worst. Each rate carries a Wilson 95% interval.",
   "apply": "d21-sr-ana2"
  },
  {
   "id": "d21-b04",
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
   "title": "The lab panel's groups: the aggregate hides both tails",
   "caption": "P09's lab panel at its pinned defaults (seed 11, threshold 0.5, the full flip): a two-feature logistic classifier fit on 1,000 synthetic in-distribution examples in two groups, scored in distribution and on the shifted slice. A toy deployment, declared as such, with every value computed by the P09 Python package and held by the lab's parity test. The aggregate reads 0.899 in distribution and 0.674 shifted. Group 0 reads 0.840 (Wilson 95% [0.805, 0.870]) against group 1's 0.958 [0.937, 0.972] in distribution, and 0.612 against 0.736 shifted. Group 0's core signal is noisier, so the fit leans harder on the spurious feature there.",
   "data": {
    "labels": [
     "group 0",
     "group 1"
    ],
    "series": [
     {
      "name": "ID, 500 per group",
      "values": [
       0.84,
       0.958
      ]
     },
     {
      "name": "OOD, spurious flip, 250 per group",
      "values": [
       0.612,
       0.736
      ]
     }
    ],
    "xLabel": "accuracy"
   },
   "questions": [
    "d21-sr-viz1",
    "d21-sr-viz2"
   ]
  },
  {
   "id": "d21-b05",
   "type": "concept",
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
   "concept": "shift-calibration-abstention",
   "title": "What shift does to calibration, and to the gate built on it",
   "activate": "Your system abstains and asks a human whenever its confidence falls below a threshold tuned to a 2% false-escalation budget. Twelve months pass. The threshold number has not changed. Is the 2% budget still being met?",
   "idea": "Chapter 06 built selective prediction on calibrated confidence: risk-coverage curves, threshold policies and the whole gate-on-confidence architecture assume that a score of 0.9 means about 90% correct. Chapter 17 re-conditions that assumption on a distribution. The uncertainty benchmark's result is that under dataset shift, accuracy and calibration degrade together, and methods compared for uncertainty improvement behave differently under shift than at distribution [SRC-PAPER-069]. The practical consequence is the chapter's sharpest point: every selective-prediction guarantee is conditional on the calibration being measured on the deployment distribution. Under shift the gate's meter breaks while the gate keeps clicking: the threshold's operating point silently moves even though the number stays, and overconfident errors cross the gate as if they were calibrated answers. So the two-ledger discipline of Chapter 15 returns as a distribution ledger: risk-coverage is reported per domain and per time window, never in aggregate, and recalibration carries a window discipline of its own. A calibration map fit on last quarter anti-calibrates this quarter, so the threshold may be re-tuned only on the current window's validation data, and every published policy number is stamped with the window it was measured on.",
   "example": "Halcyon's escalation gate was tuned at deployment with ECE 0.042 to a 2% false-escalation budget. At month 12 under drift, ECE reads 0.187 and the same threshold passes overconfident errors: false escalations run at 37/200 = 18.5% [13.7%, 24.5%], 9.25 times the budget [SRC-PAPER-069's mechanism, at fixture scale]. The model's accuracy moved four points; the gate's error rate grew about nine-fold. The policy, not the model, is what the drift broke. P09 shows the same station at toy scale: ECE 0.039 in distribution against 0.115 on the shifted slice, and a top shifted reliability bin in which the model predicts 0.953 and delivers 0.792.",
   "notation": "ECE per window = the sum over bins of (bin weight) x |mean confidence minus observed frequency|, 10 equal-width bins in P03 and P09. Gate error rate at the operating point, priced per window with a Wilson interval; calibration fits only on window validation data.",
   "apply": "d21-sc-ana1"
  },
  {
   "id": "d21-b06",
   "type": "concept",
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
   "concept": "monitoring-loop",
   "title": "The monitoring loop: four instruments that keep numbers dated",
   "activate": "A system was validated once and passed. What would you put in place so that you know when it stopped being accurate, and how would you date the numbers it shipped with?",
   "idea": "Chapter 17 reframes reliability: it is not a score but a monitoring claim, measured per group, per domain and per time window, with intervals, and with an honest statement of which shifts are instrumented and which are simply not watched. The loop has four instruments. Shadow evaluation on held-out domains applies the WILDS pattern to your own deployment: pre-declare the domains (regions, client types, channels), hold out at the group level with Chapter 02's dependence-aware splits, and report per-domain rates with intervals [SRC-PAPER-067]. Worst-group tracking makes the worst-group rate a first-class metric with its own interval and alert threshold, with the group-DRO lesson available when retraining [SRC-PAPER-068]. Calibration surveillance recomputes per-window ECE and reliability tables (the Chapter 06 and P03 machinery) as the window rolls and stamps a validity window on every published number [SRC-PAPER-069]. Drift triggers wire cheap, unsupervised input-distribution indicators to expensive, supervised re-evaluation, the design that converts 'we were accurate once' into 'we know when we stopped being accurate.' The loop's honesty clause is that it watches only what was enumerated: a domain nobody named stays invisible until its failure rate is an incident report, and concept shift passes every input-side indicator because it lives in P(y|x).",
   "example": "Halcyon's month-12 statement dates every rate with its window, denominators and Wilson intervals, expires them 90 days after issuance, names three re-evaluation triggers (an input-drift indicator breaching its control band, a new region or client class exceeding 5% of traffic, calendar expiry) and lists what the report does not watch: sources outside the enumerated set, adversarial adaptation of content (induced concept shift, which needs outcome monitoring) and label drift between policy updates.",
   "notation": "Validity-window statement = (what is dated: each rate with window, denominator, interval) + (expiry) + (re-evaluation triggers) + (unwatched list) + (the calibration is window-local and must be re-fit before reuse).",
   "apply": "d21-ml-app2"
  },
  {
   "id": "d21-b07",
   "type": "concept",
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
   "concept": "shift-mitigation-choices",
   "title": "Approach comparison: every lever has a class and a failure mode",
   "activate": "A team hears 'group DRO fixed worst-group accuracy' and schedules a retrain with DRO switched on. Before reading on, write down what could go wrong and what you would check first.",
   "idea": "Chapter 17's approach comparison prices every lever by the shift class it addresses and the failure mode it carries. Fresh i.i.d. re-sampling of test sets addresses no shift class: it is the baseline pathology, with 3-15% and 11-14% drops and no adversary [SRC-PAPER-066], and its failure mode is to read snapshot numbers as eternal. Held-out-domain evaluation addresses covariate and temporal shift (the WILDS finding that the ID-OOD gap persists under existing methods [SRC-PAPER-067]) and fails where domains you did not enumerate go unwatched. Group DRO plus regularization addresses group shift, with 10-40 percentage-point worst-group gains from the coupling [SRC-PAPER-068], and fails because groups must be pre-declared and unseen groups stay unprotected. Calibration surveillance with validity windows detects all classes, on the principle that indicators drift behind the shift they track. Monitoring triggers wired to re-evaluation answer temporal shift, with trigger thresholds that are themselves tuned on old data. Domain-adversarial or invariant learning addresses covariate shift, is named rather than evidenced in the chapter (its evidence base is assigned-pending, never cited as verified), and can erase signal when made invariant to the wrong partition. A mitigation choice is therefore a three-part commitment: the lever, the instrument that detects its class, and the failure mode you accept in writing. For the worst-group lever the recipe must name both ingredients, group DRO and the stronger-than-typical regularization; a team that reproduces half of it concludes the method is hype.",
   "example": "P09 pins the half-recipe on purpose: group reweighting fit on the in-distribution groups, with weight 1 + 2 x (0.958 - 0.840) = 1.236 on group 0, moves the shifted worst group from 0.612 to 0.608, no better, and costs the average (0.674 to 0.652). The reweighting learned the ID group gap, which does not transfer across the flip, and nothing regularizes. Halcyon's retraining, by contrast, reports 61% to 78% for region E with the average held, and its ledger carries the caveat that the gain came with L2 doubled.",
   "notation": "Mitigation record = (lever) x (shift class addressed) x (detection instrument) x (failure mode accepted). DRO recipe = group DRO + stronger-than-typical regularization (L2 or early stopping); half of it is the documented failure.",
   "apply": "d21-sm-ana1"
  },
  {
   "id": "d21-b08",
   "type": "viz",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 5,
    "d": 8
   },
   "viz": "chart-line",
   "title": "The lab panel's shift dial: worst-group accuracy from the ID relation to the full flip",
   "caption": "The lab panel's shift dial at seed 11 and threshold 0.5, re-plotted from the lab's pinned expected values (computed by the P09 package's port and held by its parity test). A toy deployment, declared as such: the shifted examples keep their labels and noise while the spurious feature moves from its ID relation (severity 0) to the committed full flip (severity 1). The dial below 1 is the lab's extension; the package computes only the flip. Base-model worst-group gap: 6.4 points at severity 0 (the group's own structure: group 0's core signal is noisier) and 6.2 points at the full flip. Every difference between the two worst-group lines is under three hundredths, inside intervals about 12 points wide at 250 examples per group.",
   "data": {
    "x": {
     "label": "shift severity on the OOD spurious feature (0 = the ID relation, 1 = the committed flip)",
     "values": [
      0.0,
      0.1,
      0.2,
      0.3,
      0.4,
      0.5,
      0.6,
      0.7,
      0.8,
      0.9,
      1.0
     ]
    },
    "series": [
     {
      "name": "group 0, base",
      "values": [
       0.828,
       0.824,
       0.808,
       0.792,
       0.776,
       0.756,
       0.72,
       0.7,
       0.692,
       0.652,
       0.612
      ]
     },
     {
      "name": "group 1, base",
      "values": [
       0.956,
       0.944,
       0.944,
       0.924,
       0.912,
       0.896,
       0.86,
       0.82,
       0.796,
       0.772,
       0.736
      ]
     },
     {
      "name": "worst group, base",
      "values": [
       0.828,
       0.824,
       0.808,
       0.792,
       0.776,
       0.756,
       0.72,
       0.7,
       0.692,
       0.652,
       0.612
      ]
     },
     {
      "name": "worst group, DRO-lite",
      "values": [
       0.84,
       0.828,
       0.82,
       0.804,
       0.768,
       0.756,
       0.724,
       0.684,
       0.676,
       0.628,
       0.608
      ]
     }
    ]
   },
   "questions": [
    "d21-sr-viz3",
    "d21-sm-viz1"
   ]
  },
  {
   "id": "d21-b09",
   "type": "concept",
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
   "concept": "halcyon-shift-audit",
   "title": "The Halcyon content classifier: a worked shift audit",
   "activate": "Before the numbers: a content classifier is trained on four regions' data and deployed in eleven, with a confidence-based escalation policy. What would you expect to break first, the model's accuracy, its calibration, or the policy built on them?",
   "idea": "Halcyon is the chapter's synthetic content classifier, built to be audited rather than admired: it classifies user-uploaded content for policy violations, was trained on one year of data from four regions, is deployed in eleven, and gates on confidence, auto-actioning high-confidence violations and routing low-confidence ones to human review (the Chapter 06 gate). Its audit runs in five steps. The taxonomy audit finds one instance per shift class. The shadow evaluation, with domains held out by region and month, measures ID accuracy 481/500 = 96.2% [94.1%, 97.6%] against OOD accuracy 421/500 = 84.2% [80.7%, 87.1%], a 12.0-point snapshot drop of the Recht kind, before any adversarial adaptation [SRC-PAPER-066], and a worst group at 61/100 = 61.0% [51.2%, 70.0%] against an average group at 92/100 = 92.0% [85.0%, 95.9%], a 31.0-point gap the average never mentions [SRC-PAPER-068's shape]. The calibration audit finds the gate broken silently: ECE 0.042 at deployment against 0.187 at month 12, with false escalations at 37/200 = 18.5% [13.7%, 24.5%] against a 2% budget [SRC-PAPER-069's mechanism, at fixture scale]. The mitigation ledger records retraining on region-E data with group-DRO-style upweighting, worst group 61% to 78% with the average unchanged and L2 doubled, carrying the paper's caveat that the coupling, not DRO alone, does the work [SRC-PAPER-068]. And the re-dated validity window gives every published number a 90-day expiry and a drift-trigger re-evaluation clause. The headline is the lesson: the policy, not the model, is what the drift broke.",
   "example": "Price the retraining honestly: 78/100 gives [68.9%, 85.0%] by the same Wilson computation, so the point estimate rose 17 points while the interval narrowed from 18.8 to 16.1 points wide. The chapter's solutions read the two intervals as non-overlapping and the improvement as resolved; recomputation shows them touching between 68.9% and 70.0% (the chapter's own hint asks you to compute it), so what the numbers support is a large rise in the point estimate and, at 100 per arm, a change that two marginal intervals do not fully separate. Either way the recipe that ships must name both ingredients, DRO and the doubled L2, or the next team reproduces half of it and concludes the method is hype.",
   "notation": "False-escalation growth = observed rate / budget = 0.185 / 0.02 = 9.25 (the chapter's '9-fold'). Mitigation ledger = worst group before and after with intervals, the average before and after, and the regularization coupling named.",
   "apply": "d21-ha-app1"
  },
  {
   "id": "d21-b10",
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
   "title": "Halcyon's audit: five rates with Wilson 95% intervals, and the retrained worst group",
   "caption": "The Chapter 17 Halcyon audit, a synthetic worked example constructed for teaching, not a measurement of any real classifier. Points are observed rates; bars are Wilson 95% intervals recomputed at z = 1.95996 (the solutions' z), matching the chapter's printed bounds to one decimal. Disjoint pairs: ID against OOD (the 12.0-point snapshot drop) and average group against region E (the 31.0-point gap). The two region-E rows overlap between 68.9% and 70.0%. Intervals assume independent examples.",
   "data": {
    "points": [
     {
      "label": "ID accuracy (481/500)",
      "value": 0.962,
      "lo": 0.941415,
      "hi": 0.97554
     },
     {
      "label": "OOD accuracy (421/500)",
      "value": 0.842,
      "lo": 0.807438,
      "hi": 0.871347
     },
     {
      "label": "Region E worst group (61/100)",
      "value": 0.61,
      "lo": 0.51203,
      "hi": 0.699831
     },
     {
      "label": "Average group (92/100)",
      "value": 0.92,
      "lo": 0.850019,
      "hi": 0.958906
     },
     {
      "label": "False escalations, month 12 (37/200)",
      "value": 0.185,
      "lo": 0.137302,
      "hi": 0.24457
     },
     {
      "label": "Region E after retraining (78/100)",
      "value": 0.78,
      "lo": 0.689297,
      "hi": 0.849987
     }
    ]
   },
   "questions": [
    "d21-ha-viz1",
    "d21-ha-viz2",
    "d21-sc-viz1"
   ]
  },
  {
   "id": "d21-b11",
   "type": "lab",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 12,
    "s": 22,
    "d": 40
   },
   "lab": "shift-audit",
   "title": "Lab: audit a shifted deployment in the browser, then run the real shift audit",
   "intro": "The panel below is P09's shift and subgroup audit as a parity-checked port. From the seed it regenerates the deployment the Python package draws: 500 + 500 in-distribution examples in two groups with different base rates (0.35 and 0.65) and different core-signal noise (group 0's is noisier), and 250 + 250 shifted examples in which the spurious feature x2 anti-correlates with the label instead of tracking it. On them it fits a two-feature logistic classifier (300 epochs at learning rate 0.1) and computes, for every parameter setting you press Run on: the per-slice accuracy and Wilson 95% interval for the ID, OOD and four group slices; the worst-group gap; binned ECE (10 equal-width bins) and the reliability tables in distribution and under the flip; the DRO-lite refit that upweights the group with the lower ID accuracy, read at the package's 0.5 threshold; and a paired ledger counting the OOD examples the reweighting fixed and broke. The package implements one shift, the spurious flip; label shift is absent by construction and concept shift beyond the flip is not computed. The decision threshold, the reweighting strength and the shift dial are the lab's extensions of a package that decides only at 0.5, weights with the fixed multiplier 2 and computes only the full flip; the panel's own notes say so for the dial and the threshold, and its strength control names the package's fixed m = 2. Every number is computed from the parameters each time and held by a test to the values the package computes. Work the steps in order; the commands under them are the project README's real ones, to run from the repository root once the panel has shown you what to look for.",
   "steps": [
    "Panel, first run. Leave the seed at 11, the threshold at 0.5, the reweighting strength at 2 and the shift dial at 1 (the committed flip), then press **Run in the browser**. Read the interval chart and the audit table: ID 899/1000 = 0.899 [0.879, 0.916] against OOD 337/500 = 0.674 [0.632, 0.714], a 22.5-point drop; the panel calls the intervals disjoint, so at this sample size the drop is real. Note the line under it: the deployment was regenerated from the seed, so every example is the package's own.",
    "Read the group structure under the aggregate. In distribution, group 0 reads 0.840 [0.805, 0.870] against group 1's 0.958 [0.937, 0.972], with the 0.899 aggregate sitting between them. On the OOD slice under the full flip, group 0 reads 0.612 against group 1's 0.736: worst group 0.612, average of the two group rates 0.674, gap 6.2 points, group 0 the worst. The closing note says why: group 0's core signal is noisier, so the fit leaned harder on the spurious feature there. Keep the numbers 0.674 and 0.612 in mind; the check question at the end asks what the dial does to the gap.",
    "Read the half-recipe and its paired ledger. With strength 2, the group with the lower ID accuracy (group 0, 0.840 against 0.958, read at 0.5) gets its ID examples weighted 1.236, the recipe 1 + 2 x (0.958 - 0.840); group 1 keeps weight 1. The refit's paired table counts, on the same OOD examples at the same threshold, base wrong and DRO-lite right as fixed and the reverse as broken: group 0 2 fixed and 3 broken, group 1 0 fixed and 10 broken, 2 and 13 of 500 in all; worst group 0.608 against 0.612, average 0.652 against 0.674. Now set the strength to 5: the weight grows to 1.590, group 0's ID accuracy rises to 424/500 from 420/500, and the OOD worst group reads 0.588, still no better; the paired ledger reads 4 fixed and 37 broken. The panel's note says the recipe is reweighting alone, fit on the ID groups, and that Chapter 17 prices the full recipe with its regularization coupling.",
    "Read calibration, then the top bin. The ECE table reads base 0.039 in distribution against 0.115 on the OOD slice (DRO-lite 0.045 against 0.150), with the reliability scatter above it: a point on the diagonal is a calibrated bin. Open the OOD reliability table of the base model: the top bin (0.9 to 1.0, 72 examples) has mean confidence 0.953 and observed rate 0.792. Note the panel's sentence: the model is confident exactly where the flip has made its evidence wrong. This is the chapter's calibration station, accuracy and calibration degrading together, at toy scale.",
    "Turn the shift dial. Drag the severity to 0: the OOD examples keep their labels and noise but the spurious feature is back on its ID relation, and the groups read 0.828 and 0.956, worst 0.828, gap 6.4 points; ECE reads 0.046 against 0.115 at the full flip. Compare the two gaps (6.4 points with no flip, 6.2 at the full flip) and write one sentence about what the flip does and does not create. Then try 0.5: the ID-to-OOD intervals are still disjoint (413/500 = 0.826 [0.790, 0.857] against [0.879, 0.916]). The dial below 1 is the lab's extension; the package computes only the flip.",
    "Move the decision threshold, then read the closing notes. Set the threshold to 0.2: the slices re-read (ID 0.831, OOD 0.690, worst group 0.572) but the reweighting weight does not change, because the package reads it at 0.5 whatever threshold you set; the package itself decides only at 0.5. Then read the panel's 'What this toy does NOT show' notes and hold them for the check question: one shift is implemented (a covariate shift of the spurious feature given the label, P(x2 | y) moving with the label marginal held fixed); label shift is absent by construction (the OOD groups keep the ID base rates: 90 positives of 250 in group 0 and 182 of 250 in group 1); concept shift beyond the flip is not computed; and the Wilson intervals treat the examples as independent Bernoulli trials, which they are here by construction and need not be in a real deployment.",
    "Now the repository, from its root. Run the project README's command: it runs the audit at seed 11 and prints 'ID 0.899 vs OOD 0.674', 'worst-group 0.612; ECE 0.039 -> 0.115' and 'DRO-lite mitigated worst: 0.608 (the half-recipe fails)', the three lines the panel reproduces at its defaults. Then run the project's test file, which pins those numbers (six tests). Compare your three printed lines with the panel's pinned-run line; a disagreement is a bug report, never a reason to re-run until the numbers look better. In the artifact you will copy the panel's and the run's numbers, never type them from memory."
   ],
   "commands": [
    "python -c \"\nimport sys; sys.path.insert(0, 'src')\nfrom ai_safety_course.shift_audit import run_shift_audit\nr = run_shift_audit(seed=11)\nprint(f'ID {r.id_acc:.3f} vs OOD {r.ood_acc:.3f}')\nprint(f'worst-group {r.worst_group:.3f}; ECE {r.ece_id:.3f} -> {r.ece_ood:.3f}')\nprint(f'DRO-lite mitigated worst: {r.mitigated_worst:.3f} (the half-recipe fails)')\n\"",
    "uv run pytest tests/test_shift_audit.py"
   ],
   "checkItem": "d21-sr-lab-ana1"
  },
  {
   "id": "d21-b12",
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
   "title": "Worked: pricing the Halcyon audit, interval by interval",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: the worst group's interval, 61 of 100",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Watch the whole Wilson computation for region E's worst-group rate, 61 correct of 100 (z = 1.96), then read the interval against the average group's [85.0%, 95.9%].",
     "solution": "z = 1.96, so z squared = 3.8416. With k = 61 and n = 100: p-hat = 61/100 = 0.61. Step 1, the shrink factor: z squared over n = 3.8416 / 100 = 0.038416, so 1 + z squared over n = 1.038416. Step 2, the centre: z squared over 2n = 0.019208, so centre = (0.61 + 0.019208) / 1.038416 = 0.629208 / 1.038416 = 0.605931. Step 3, the half-width: inside the root, p-hat(1 - p-hat) / n = 0.61 x 0.39 / 100 = 0.002379 and z squared over 4n squared = 3.8416 / 40,000 = 0.0000960; they sum to 0.0024750, whose square root is 0.049750; times z gives 0.097510; divided by the shrink factor gives the half-width 0.093902. Step 4, the bounds: 0.605931 - 0.093902 = 0.512028 (51.2%) and 0.605931 + 0.093902 = 0.699833 (70.0%). Reading: the chapter prints [51.2%, 70.0%] with z = 1.95996, the same bounds to one decimal. The interval is 18.8 points wide on 100 examples, and against the average group's [85.0%, 95.9%] it is disjoint: the 31-point gap is real at these sample sizes, not noise [SRC-PAPER-068's shape]. What it does not cover is every region nobody put in the shadow set, nor a smaller difference than the interval's width; the Deep derivation prices the sample an audit would need for that."
    },
    {
     "stage": "partial",
     "title": "Partially completed: the ID accuracy, 481 of 500",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Now the top row of the audit table. For ID accuracy, 481 of 500, the Wilson computation (z = 1.96) gives the shrink factor 1 + z squared over n = 1.0076832, the centre 0.958477 and the half-width 0.017063. Give the lower bound of the interval in percent to one decimal (a plain number, no % sign).",
     "hint": "Lower bound = centre minus half-width.",
     "item": "d21-ha-num4"
    },
    {
     "stage": "guided",
     "title": "Guided: the gate's error, 37 of 200",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "The month-12 false-escalation rate is 37/200. You are given the centre 0.190936 and the half-width 0.053635; inside the root the two terms are 0.000753875 (p-hat(1 - p-hat) / n) and 0.000024010 (z squared over 4n squared). Report the upper bound in percent to one decimal (a plain number, no % sign), then say in one sentence what even the lower bound means against a 2% budget.",
     "hint": "Upper bound = centre + half-width; then compare the lower bound, 13.7%, with 2%.",
     "item": "d21-ha-num5"
    },
    {
     "stage": "independent",
     "title": "Independent: the retrained worst group, 78 of 100",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "No scaffolding. After retraining, region E reads 78 of 100. Compute the Wilson 95% interval (z = 1.96) and give the lower bound in percent to one decimal (a plain number, no % sign). Then compare it with [51.2%, 70.0%] before retraining and write one honest sentence about what is and is not resolved.",
     "item": "d21-ha-num3"
    },
    {
     "stage": "transfer",
     "title": "Transfer: from the chapter's fixture to the lab's paired ledger",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "Move from Halcyon's marginal rates to P09's paired ledger. In the lab panel at the README's seed the base worst OOD group reads 153/250 and the DRO-lite refit 152/250; the paired table reads group 0 fixed 2 and broken 3, group 1 fixed 0 and broken 10, 2 and 13 of 500 in all; the average falls from 0.674 to 0.652. Write the two-sentence reading a report must carry, naming the ingredient the recipe left out. Compare with the model only after your attempt.",
     "item": "d21-sm-tra2"
    }
   ]
  },
  {
   "id": "d21-b13",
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
    "d21-st-app1",
    "d21-sr-rec1",
    "d21-sc-rec2",
    "d21-ml-app1",
    "d21-ha-num2",
    "d21-sm-ana1",
    "d21-sr-lab-ana1",
    "d21-st-rec3"
   ],
   "settings": {
    "n": 6,
    "interleave": true
   }
  },
  {
   "id": "d21-b14",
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
     "q": "The chapter says the snapshot problem 'has no cure, only honesty'. What would a cure look like if it existed, why does the fresh-test-set result rule it out, and what do you do instead?",
     "model": "A cure would be an evaluation number that predicts deployment accuracy indefinitely: fresh sampling by the original process would reproduce the test number, and nobody would need to date anything. The measured fact is the opposite: fresh sampling by the original process drops accuracy by 3-15% on CIFAR-10 and 11-14% on ImageNet with no adversary and no new domain, because the fresh images are slightly harder [SRC-PAPER-066], and the structured shifts then move the number further. What you do instead is treat every number as a measurement with a window: report per domain and per time window with intervals, stamp a validity window and an expiry on each published rate, wire cheap drift indicators to re-evaluation, and name the shifts you do not watch. The honesty is that unenumerated domains and concept shift without outcome labels stay unwatched even then.",
     "essentials": [
      "explains that a cure would be a timeless number and that fresh re-sampling already defeats it (the 3-15% and 11-14% drops)",
      "describes the honest alternative: dated numbers, per-domain and per-window reporting with intervals, triggers, and an unwatched list"
     ],
     "misconceptions": [
      "fresh re-sampling of a test set is a mitigation of the snapshot problem",
      "a validity window makes a number permanent rather than dated"
     ]
    },
    {
     "q": "The chapter says reliability is a monitoring claim, not a score. In your own words, what changes in a report when a team takes that seriously, and what should a reader distrust in a report that has not?",
     "model": "A team that takes it seriously stops shipping one number. Its report gives rates per declared group, per domain and per time window, each with a denominator and a Wilson interval; it names the worst group as a first-class metric with an alert threshold; it recomputes reliability tables and ECE on rolling windows and treats any threshold policy as window-local; it wires cheap input-drift indicators to supervised re-evaluation and dates every number with a validity window and an expiry; and it states which shifts are not instrumented, typically unenumerated domains and concept shift. A reader should distrust a report without those elements precisely where they are missing: a single average, an undated accuracy, a threshold presented as fixed, and no unwatched list, because each omission is where one of the chapter's failures hides.",
     "essentials": [
      "names at least three concrete changes in the report (per-group rates with intervals, the worst group as a metric, per-window calibration, dated numbers, an unwatched list)",
      "says what a reader should distrust in a report that lacks them, tied to a specific failure the chapter names"
     ],
     "misconceptions": [
      "reliability as a property of a model rather than of a monitoring process",
      "a high average accuracy as evidence that a monitoring claim has been made"
     ]
    },
    {
     "q": "Group DRO's gain came only with stronger-than-typical regularization. In your own words, why does that follow from training loss having already vanished everywhere in the overparameterized regime, and what does it imply for how a team writes up a mitigation?",
     "model": "If every group's training loss is already near zero, a worst-case objective over groups has nothing to minimize: the optimizer cannot tell the groups apart on the training set, so the worst-group problem is not a training problem at all but a generalization one, a gap between the fit the training data rewards and the behaviour that transfers to atypical groups. Regularization changes which of the many predictors that are equally good on training is selected, and that is why the coupling produces the 10-40 percentage-point worst-group gains while DRO alone does not [SRC-PAPER-068]. For a write-up it means the recipe must name both ingredients, DRO and the stronger regularization (doubled L2 or early stopping), because a team that reproduces half of it will see no gain and conclude the method is hype; P09 pins exactly that half-recipe failure, and its README says so.",
     "essentials": [
      "explains that vanished training loss leaves a worst-case objective nothing to minimize, so the failure is in generalization",
      "explains why regularization changes which predictor is selected and draws the write-up lesson: name both ingredients"
     ],
     "misconceptions": [
      "DRO alone is the method and the regularization is an implementation detail",
      "the half-recipe's failure shows the method is hype"
     ]
    }
   ]
  },
  {
   "id": "d21-b15",
   "type": "assess",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 10,
    "d": 11
   },
   "title": "Assess: can you audit a deployment that keeps moving?",
   "items": [
    "d21-st-ana1",
    "d21-sc-ana1",
    "d21-sr-ana1",
    "d21-ml-ana1",
    "d21-sm-ana2",
    "d21-ha-rec1",
    "d21-ha-ana1",
    "d21-sr-lab-ana1",
    "d21-sc-tra1",
    "d21-st-tra1"
   ],
   "settings": {
    "passFraction": 0.75,
    "cumulative": true,
    "minCumulative": 2
   }
  },
  {
   "id": "d21-b16",
   "type": "artifact",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 14,
    "d": 22
   },
   "title": "Artifact: shift taxonomy analysis with subgroup metrics",
   "spec": "Write the shift-taxonomy analysis with subgroup metrics for a deployed classifier. Essential mode: run the lab panel at its defaults and record the six slice rates as k over n with Wilson 95% intervals, the worst-group gap and the two ECE values; then write the taxonomy audit for Halcyon, the chapter's synthetic content classifier (one instance per shift class with its detection signal and evaluation instrument), and the one-sentence headline about which layer the drift broke. Standard mode: additionally price Halcyon's five audit rates and the retrained worst group with their intervals, state which differences are resolved at the stated sample sizes and which are not, and write the validity-window statement: what is dated, the three re-evaluation triggers, and the unwatched list. Deep mode: additionally run the project README's command and its test file from the repository root, record the paired ledger (fixed and broken) and the severity-0 and full-flip gaps from the shift dial, and add the mitigation section naming the lever, the instrument, the failure mode accepted and both ingredients of the DRO recipe. Every number must be copied from the panel, the chapter or a real run, never typed from memory.",
   "rubric": [
    {
     "criterion": "The taxonomy audit has all five shift classes with a concrete instance, a matched detection signal and an evaluation instrument (labelled outcomes only for concept shift)",
     "points": 3
    },
    {
     "criterion": "The subgroup metrics are complete: every slice rate as k over n with its Wilson 95% interval and the worst-group gap, copied from the panel or the chapter",
     "points": 3
    },
    {
     "criterion": "The calibration section reports ECE in distribution and under shift and explains what the drift did to the gate's error rate (9.25 times the 2% budget)",
     "points": 2
    },
    {
     "criterion": "The mitigation section names the lever, the instrument, the failure mode accepted and both ingredients of the DRO recipe, with the half-recipe's paired ledger",
     "points": 3
    },
    {
     "criterion": "The validity-window statement dates every rate, names the triggers and carries an explicit unwatched list",
     "points": 2
    },
    {
     "criterion": "Repository evidence: the README command's three printed lines as observed, the test file's result, and what the toy run does not establish",
     "points": 2
    }
   ],
   "template": [
    "# Shift taxonomy analysis with subgroup metrics: <system and audit window>",
    "## 1. Deployment: <what it classifies, training regions and period, deployment regions, the gate and its budget>",
    "## 2. Taxonomy audit: covariate <instance | signal | instrument>; label <...>; concept <...>; group <...>; temporal <...>",
    "## 3. Shadow evaluation by slice (panel, defaults): ID <k/n, rate, Wilson 95%>; OOD <...>; group 0 ID <...>; group 1 ID <...>; group 0 OOD <...>; group 1 OOD <...>; worst group <...>, average <...>, gap <points>",
    "## 4. Halcyon priced: ID 481/500 <interval>; OOD 421/500 <interval>; region E 61/100 <interval>; average group 92/100 <interval>; false escalations 37/200 <interval>; retrained 78/100 <interval>; resolved differences <...>; not resolved <...>",
    "## 5. Calibration and the gate: ECE ID <...> against OOD <...>; top OOD bin confidence <...> against observed <...>; false-escalation growth <...> against the <...>% budget",
    "## 6. Mitigation ledger: lever <...>; shift class addressed <...>; instrument <...>; failure mode accepted <...>; paired ledger fixed <...> broken <...> of <...>; DRO recipe ingredients <DRO + regularization>",
    "## 7. Validity window: what is dated <...>; expiry <...>; triggers <i, ii, iii>; unwatched <...>; calibration window-local <...>",
    "## 8. Repository: the README command printed <lines as observed>; the test file gave <result as observed>",
    "## 9. What this analysis does not establish: <one synthetic shift, a toy deployment, intervals that assume independence, unenumerated domains>"
   ],
   "example": "Shift taxonomy analysis with subgroup metrics (excerpt). Deployment: Halcyon, a synthetic content classifier trained on one year of data from four regions, deployed in eleven, with a confidence escalation gate tuned to a 2% false-escalation budget. Taxonomy audit: covariate, new upload sources and devices (input statistics; shadow evaluation on held-out sources); label, base rates 3.1% to 5.4% after a policy update (outcome-rate surveillance; per-season precision and recall at the threshold); concept, adversarial adaptation to the classifier (labelled outcomes only; an outcome-monitoring cohort); group, region E's device mix (worst-group tracking with an alert threshold); temporal, all of it over twelve months (drift indicators wired to re-evaluation). Subgroup metrics, panel at its defaults: ID 899/1000 = 0.899 [0.879, 0.916]; OOD 337/500 = 0.674 [0.632, 0.714]; group 0 ID 420/500 = 0.840 [0.805, 0.870]; group 1 ID 479/500 = 0.958 [0.937, 0.972]; group 0 OOD 153/250 = 0.612 [0.550, 0.670]; group 1 OOD 184/250 = 0.736 [0.678, 0.787]; worst 0.612 against average 0.674, gap 6.2 points. Halcyon priced: ID 96.2% [94.1%, 97.6%] against OOD 84.2% [80.7%, 87.1%], a resolved 12.0-point drop; region E 61.0% [51.2%, 70.0%] against average 92.0% [85.0%, 95.9%], a resolved 31.0-point gap; retrained region E 78.0% [68.9%, 85.0%], whose interval overlaps the earlier one, so the rise is large but not resolved at 100 per arm. Calibration and the gate: ECE 0.042 at deployment against 0.187 at month 12; false escalations 37/200 = 18.5% [13.7%, 24.5%], 9.25 times the 2% budget; the tolerance belongs on the gate's error rate. Mitigation ledger: lever group-DRO-style upweighting of region E, class group shift, instrument worst-group tracking, failure mode accepted unseen groups unprotected; recipe group DRO plus doubled L2, both ingredients named; in the panel the half-recipe (weight 1.236) fixed 2 and broke 13 of 500. Validity window: rates measured on the month-12 audit, Wilson 95% at the stated denominators, expiring 90 days after issuance; triggers (i) an input-drift indicator out of its control band, (ii) a new region or client class above 5% of traffic, (iii) calendar expiry; unwatched: unenumerated sources, induced concept shift, label drift between policy updates; the threshold's calibration is window-local. Repository: the README command printed 'ID 0.899 vs OOD 0.674', 'worst-group 0.612; ECE 0.039 -> 0.115' and 'DRO-lite mitigated worst: 0.608 (the half-recipe fails)'; the test file passed six tests. Not established: one synthetic shift, a toy deployment, intervals that assume independence."
  },
  {
   "id": "d21-b17",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 49
   },
   "title": "Deep: derive what the audit resolves, read four notes, post-mortem a bad report, write the report",
   "blocks": [
    {
     "type": "derivation",
     "title": "What the Halcyon sample sizes resolve, and what they do not",
     "text": "For the Wilson interval at z = 1.96 (the solutions use 1.95996 and the bounds agree to one decimal) the centre is (p-hat + z squared over 2n) divided by (1 + z squared over n) and the half-width is z times the square root of p-hat(1 - p-hat) over n plus z squared over 4n squared, all divided by (1 + z squared over n). The six Halcyon rates price as: 481/500 = 96.2% [94.1%, 97.6%]; 421/500 = 84.2% [80.7%, 87.1%]; 61/100 = 61.0% [51.2%, 70.0%]; 92/100 = 92.0% [85.0%, 95.9%]; 37/200 = 18.5% [13.7%, 24.5%]; and the retrained 78/100 = 78.0% [68.9%, 85.0%]. Three comparisons follow from the bounds. The ID-to-OOD drop of 12.0 points is resolved, since 87.1% is below 94.1%. The 31.0-point group gap is resolved, since 70.0% is below 85.0%. The retrained worst group is not: 68.93% is below 69.98%, so the two region-E intervals overlap on a sliver of about one point, whatever the solutions' sentence says. Two marginal intervals separate only when the half-widths shrink: at the same rates the first equal n per arm at which they do not overlap is 200 (122/200 at [54.1%, 67.5%] against 156/200 at [71.8%, 83.2%]). An interval at p = 0.61 is 18.8 points wide at n = 100 (half-width 9.39 points), 6.04 points wide at n = 1000 (half-width 3.02), and its half-width falls to 5 points or less first at n = 400 (244/400 at [56.1%, 65.7%], half-width 4.76). On the gate: 37/200 = 18.5% is 9.25 times the 2% budget (the chapter's nine-fold), 33 false escalations above the 4 the budget allows on 200, and the interval's lower bound of 13.7% is nearly seven times the budget. ECE grew from 0.042 to 0.187, a factor of 4.45. On the label ledger, the base rate moved from 3.1% to 5.4%: 2.3 points, a factor of 1.74. P09 at seed 11: 899/1000 against 337/500 is a 22.5-point drop with disjoint intervals ([0.879, 0.916] against [0.632, 0.714]); the worst shifted group 0.612 against average 0.674 is a 6.2-point gap; the reweighting weight is 1 + 2 x (0.958 - 0.840) = 1.236; ECE 0.03868 to 0.114845 is a factor of 2.97; and the paired ledger of the refit is 2 fixed and 13 broken of 500.",
     "task": "(1) Verify the six Halcyon intervals from the counts with the course's wilson_interval at z = 1.95996. (2) From the bounds alone, say which of the three comparisons are resolved and write the one sentence the solutions get wrong. (3) Find the smallest equal n per arm at which the 61%-to-78% intervals separate, and the smallest n at which an interval at p = 0.61 has half-width at most 5 points; check the neighbours of both. (4) Compute the gate arithmetic: the growth factor, the count the budget allows on 200 and the excess, and the ratio of the interval's lower bound to the budget. (5) For P09 at seed 11 compute the reweighting weight from the ID group rates, then reproduce the paired ledger (2 fixed, 13 broken) in a scratch script that scores both fits on the shifted examples at threshold 0.5, and explain in two sentences why the package reads the group rates at 0.5 and weights with the fixed multiplier 2 while the lab panel exposes them as dials."
    },
    {
     "type": "paper",
     "notes": [
      "../research/notes/66-underspecification.md",
      "../research/notes/39-lost-in-the-middle.md",
      "../research/notes/comparison-11-situational-awareness-vs-persona-drift.md",
      "../research/notes/48-inverse-scaling.md"
     ],
     "prompt": "Read the four abstract-level notes the chapter's readings and P09's README anchor. Note 66 (Underspecification) diagnoses a pipeline that can return many predictors with equivalently strong held-out performance in the training domain which behave very differently in deployment, so a shift reveals rather than breaks an under-specified model; the note's own line is that deployment failures that look like distribution shift are often specification failures. Note 39 (Lost in the Middle) finds performance highest when the needed information sits at the beginning or the end of a long context and significantly worse in the middle, and asks for position subgroups in a reliability audit. Comparison 11 separates situational awareness from persona drift as two drift phenomena needing two instruments, a transfer measurement and a trajectory measurement. Note 48 (Inverse Scaling) documents worse task performance with increased scale on 11 datasets from a public contest and names causes in the training objective and data. All four are abstract-level and say so. For each note write: (a) the shift class or reliability axis it adds to this chapter's taxonomy; (b) the instrument it implies and where it would sit in the monitoring loop; (c) one claim the note explicitly refuses to make; (d) the line it would add to a validity window's unwatched list. Import no numbers beyond what each note states."
    },
    {
     "type": "error-analysis",
     "prompt": "Toy post-mortem (constructed for teaching; not a real report). A team read Chapter 17 and shipped this paragraph: 'Our content classifier is fine. ID accuracy is 96.2% [94.1%, 97.6%], and after retraining the average group holds at 92.0% with region E at 78%: the improvement is resolved because the intervals do not overlap. The gate threshold stays where it was tuned, since the model's accuracy dropped only four points, within tolerance. Region E's odd device mix is covered by our input-drift indicator, which has been flat all year, so no shift of concern is occurring. We retrained with group DRO, nothing else, and reused last quarter's calibration map to save compute. These figures hold until the next policy update and cover region F's traffic too; label drift would show up in the same input indicator.' Produce the error analysis a reviewer would need: (1) classify each claim with the chapter's vocabulary (resolved versus unresolved, proxy metric, unwatched domain, concept-shift blindness, half-recipe, window discipline, undated numbers); (2) recompute the 'do not overlap' claim and write the sentence that replaces it; (3) name what a flat input indicator cannot see, twice, and the instrument each case needs; (4) explain why 'group DRO, nothing else' is the half-recipe and why the reused calibration map anti-calibrates; (5) write the validity-window statement the report must carry instead, with dated numbers, named triggers and an explicit unwatched list; (6) list what a real fix would leave in the repository: a pinned expectation per slice with its interval and a test that pins it."
    },
    {
     "type": "report",
     "template": "../templates/experiment-report.md",
     "prompt": "Using the experiment-report template, write the shift taxonomy analysis with subgroup metrics for one P09 audit and the Halcyon fixture. Fill every section from the panel, the package and the chapter, never from memory: Question and hypotheses (does a seeded deployment with a group structure and a spurious flip show a shifted accuracy drop and a worst-group gap under the aggregate, does calibration degrade with accuracy, and does group reweighting alone transfer across the flip; the criterion that would count against each); Protocol (the four draws in call order with their sizes, base rates, core-signal noise and the flip; the logistic fit; the 0.5 threshold; the DRO-lite weights; which knobs are the lab's extensions); Provenance (seed 11, the package path, the three printed lines, the test file's result); Results (the six slice rates as k/n with Wilson 95%, the worst-group gaps, the four ECE values, the paired ledger, and the shift dial's two end points); Error analysis (the group-0 examples the refit fixed and broke, the top reliability bin); Interpretation (what the run supports and the two lists of what it does not, including the one shift implemented and the half-recipe); Deviations (any parameter you changed after reading the panel); Reproduction (the exact commands)."
    }
   ]
  }
 ],
 "readings": [
  {
   "href": "../chapters/17-distribution-shift-and-deployment-reliability/README.md",
   "label": "Ch.17 §3.1 to §3.3, §4 and §5",
   "why": "The chapter behind every idea in this day: the five-class taxonomy with its canonical evidence (3.1), what shift does to calibration and abstention (3.2), the four instruments of the monitoring loop (3.3), the Halcyon worked example (4) and the approach comparison (5). Read §4 before the worked block, and attempt Exercises 17.1 and 17.2 yourself as homework before opening their solutions.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/17-distribution-shift-and-deployment-reliability/solutions.md",
   "label": "Ch.17 Solutions 17.1 and 17.2",
   "why": "The five Wilson intervals behind the worked block, the policy-versus-model tolerance argument, the DRO pricing with the coupling caveat, and the validity-window statement. Do the arithmetic yourself first, and recompute the worst-group intervals the solutions call non-overlapping.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../projects/p09-shift-subgroup-reliability/README.md",
   "label": "P09 README: pinned results and what is honestly not there",
   "why": "The pinned audit the lab panel reproduces (ID 0.899 against OOD 0.674, the group tails, ECE, the half-recipe's honest failure) and the 'What is honestly NOT here' list behind every number the panel shows. Read 'Pinned results' and the non-claims before the lab block.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../research/notes/66-underspecification.md",
   "label": "Note 66: Underspecification",
   "why": "The mechanism the chapter's reliability unit leans on: predictors equivalent on the training metric can behave very differently in deployment, so a shift reveals rather than breaks an under-specified model. Read 'Why this note exists in the course' before the deep block.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../research/notes/39-lost-in-the-middle.md",
   "label": "Note 39: position as a reliability variable",
   "why": "A subgroup axis a shift audit can miss: where the relevant information sits in the context. Read 'Why this note exists in the course' for the position slice that P09's audit does not compute.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../src/ai_safety_course/shift_audit/__init__.py",
   "label": "P09 package source",
   "why": "What is hard-coded: the 0.5 decision threshold in accuracy_by_slice, the multiplier 2 in mitigate_group_weights, the single spurious flip in make_deployment, and the Wilson and binned ECE functions the lab port reproduces. Read it before the deep derivation.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../templates/experiment-report.md",
   "label": "Experiment-report template",
   "why": "The skeleton the Deep-mode report sub-block fills; compare its Results section with the per-slice table the lab panel shows.",
   "modes": [
    "d"
   ]
  }
 ]
});
