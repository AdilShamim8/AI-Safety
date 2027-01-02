ACADEMY_DEFINE("bank.day-21", {
 "schema": 1,
 "day": "day-21",
 "items": [
  {
   "id": "d21-retr-snapshot",
   "type": "free",
   "concept": "shift-taxonomy",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: a model scores 96% on its held-out test set and a colleague says deployment accuracy will be the same. Write two distinct reasons the number could fail to travel to deployment, and for each name what you would measure to check it.",
   "model": "A strong answer separates at least two mechanisms. One is that deployment data comes from a different distribution: new inputs with the same input-to-label relation (covariate shift, checked by per-domain accuracy with intervals on held-out domains), a changed base rate (label shift, checked by outcome-rate surveillance), or a changed input-to-label relation itself (concept shift, which only labelled outcomes can catch). Another is the benchmark's own staleness: even fresh sampling by the original creation process drops accuracy by 3-15% on CIFAR-10 and 11-14% on ImageNet, so the number was a snapshot, not a promise. A learner who says only 'the data will be different' has the right instinct but not yet the instruments; the lesson builds the taxonomy and its detection signals from scratch.",
   "essentials": [
    "names at least two distinct reasons (a structured shift, a changed base rate, a changed label relation, or the benchmark being a snapshot)",
    "for each reason named, gives a measurement that would check it (per-domain rates with intervals, outcome rates, labelled outcomes, or fresh re-sampling)"
   ],
   "feedback": "Self-assess against the essentials. The chapter's point is that the i.i.d. promise fails even before any deliberate shift (fresh re-sampling drops accuracy, Ch. 17 §1) and then fails in five structured ways, each with its own detection signal (§3.1). The tempting wrong move is to treat 'the world changes' as one problem; it is at least five, and one of them, concept shift, is invisible to every input-side check.",
   "source": {
    "chapter": "17",
    "anchor": "§1",
    "src": [
     "SRC-PAPER-066"
    ]
   },
   "misconception": "treating every deployment drop as one undifferentiated 'distribution shift' with one instrument"
  },
  {
   "id": "d21-retr-gate",
   "type": "tf",
   "concept": "shift-calibration-abstention",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: a system abstains and asks a human whenever its confidence falls below a threshold tuned on validation data. After a year of drift the threshold keeps the same meaning, so the abstention budget still holds. True or false?",
   "answer": false,
   "feedback": "It is false. A confidence gate's meaning rests on calibration, and under dataset shift accuracy and calibration degrade together [SRC-PAPER-069]; the threshold's operating point moves even if its number stays, and overconfident errors pass through as calibrated answers. The tempting idea is that an unchanged number is an unchanged policy (Ch. 17 §3.2).",
   "hint": "What does a confidence score of 0.9 mean if the model is no longer calibrated?",
   "source": {
    "chapter": "17",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-069"
    ]
   },
   "misconception": "reading an unchanged threshold as an unchanged abstention policy"
  },
  {
   "id": "d21-retr-average",
   "type": "free",
   "concept": "subgroup-reliability",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: a vendor reports 96% average accuracy for a model serving twelve sites. Write what that one number could be hiding, and describe the table you would ask for instead.",
   "model": "A strong answer says that an average is a statement about a mixture: a 96% mean is compatible with most sites near 96% and with one site far below it, and the single number cannot tell the two apart. The table to ask for gives each site's rate over its own denominator with a Wilson 95% interval and names the worst site as a first-class number; the sites must be declared before the data is looked at, since a group taxonomy is authored, not discovered. A learner who asks only for the per-site accuracies, without denominators or intervals, has half the instrument; the lesson adds the interval grammar and the worst-group metric.",
   "essentials": [
    "says an average is a mixture and can hide a site or group far below the mean",
    "asks for per-site rates with denominators and intervals, and the worst site named as a metric"
   ],
   "feedback": "Self-assess against the essentials. The chapter's finding is that an overparameterized model can be excellent on average and consistently wrong on atypical groups [SRC-PAPER-068], so the average is a deployment claim only for a homogeneous deployment. The tempting wrong move is to ask for more decimals on the average instead of for the worst group's interval (Ch. 17 §1, §3.1).",
   "source": {
    "chapter": "17",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-068"
    ]
   },
   "misconception": "reading an aggregate accuracy as a statement about every site or group"
  },
  {
   "id": "d21-st-rec1",
   "type": "short",
   "concept": "shift-taxonomy",
   "level": "recall",
   "difficulty": 2,
   "prompt": "A deployment sees new cameras, new hospitals and new regions: P(x) changes while P(y|x) does not. Which shift class of Chapter 17 is this? Name it.",
   "accept": [
    "covariate shift",
    "covariate",
    "a covariate shift",
    "covariate distribution shift",
    "the covariate shift"
   ],
   "feedback": "Covariate shift is defined by a moving input distribution with a fixed conditional: P(x) changes, P(y|x) stays, as with new sensors or sites. The chapter's canonical instances come from WILDS: tumour identification across hospitals, wildlife monitoring across camera traps, poverty mapping across time and place [SRC-PAPER-067]. The tempting wrong answer is label shift, where the base rate P(y) moves instead (Ch. 17 §3.1).",
   "source": {
    "chapter": "17",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-067"
    ]
   },
   "misconception": "confusing a changed input distribution with a changed base rate",
   "interleave": [
    "grouped-splits"
   ]
  },
  {
   "id": "d21-st-rec2",
   "type": "mc",
   "concept": "shift-taxonomy",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Fraud tactics evolve and the label's meaning drifts: P(y|x) itself changes. Which class does the chapter call this, and what does it say about detecting it?",
   "choices": [
    {
     "text": "Covariate shift: P(x) moved while P(y | x) stayed fixed, so cheap unsupervised input-distribution indicators catch it without any labelled outcomes",
     "correct": false
    },
    {
     "text": "Concept shift: undetectable from inputs alone, it needs outcome monitoring, which deployments often lack",
     "correct": true
    },
    {
     "text": "Label shift: the base rate P(y) moved while P(x | y) stayed fixed, so outcome-rate surveillance of the case mix catches it",
     "correct": false
    },
    {
     "text": "Group shift: the mixture is reweighted while the average stays flat, so per-group rates reveal it",
     "correct": false
    }
   ],
   "feedback": "Concept shift is the change of the conditional itself, P(y|x), and the chapter calls it the hardest family precisely because the input distribution can look unchanged while the input-outcome relation has moved; only labelled outcomes catch it. The tempting error is to reach for an input-side indicator, which measures P(x) and is blind to the conditional (Ch. 17 §3.1; solutions 17.1d).",
   "source": {
    "chapter": "17",
    "anchor": "§3.1"
   },
   "misconception": "proposing an input-side monitor for a shift that lives in P(y|x)"
  },
  {
   "id": "d21-st-rec3",
   "type": "multi",
   "concept": "shift-taxonomy",
   "level": "recall",
   "difficulty": 3,
   "prompt": "Select every statement about the five-class shift taxonomy that the chapter makes.",
   "choices": [
    {
     "text": "Label shift is P(y) changing while P(x|y) does not; every threshold-tuned system inherits the movement of the base rate",
     "correct": true
    },
    {
     "text": "Group shift reweights the mixture, so the average can stay flat while a group collapses",
     "correct": true
    },
    {
     "text": "Temporal shift is the previous four classes distributed over time",
     "correct": true
    },
    {
     "text": "Concept shift is the easiest class to detect because the inputs change visibly",
     "correct": false
    },
    {
     "text": "Label shift is a change in the meaning of the label itself",
     "correct": false
    }
   ],
   "feedback": "Three are the chapter's definitions: label shift moves the base rate and every threshold inherits it, group shift reweights the mixture, and temporal shift is the others unfolding over time. Concept shift is the hardest family, invisible to inputs, and the meaning of a label drifting is concept shift, not label shift. The tempting error is to pair 'label' with 'meaning' (Ch. 17 §3.1).",
   "source": {
    "chapter": "17",
    "anchor": "§3.1"
   },
   "misconception": "pairing label shift with a changed label meaning instead of a changed base rate"
  },
  {
   "id": "d21-st-rec4",
   "type": "numeric",
   "concept": "shift-taxonomy",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Rebuilding the CIFAR-10 and ImageNet test sets by their original creation process, with no adversary and no new domain, dropped accuracy by 3-15% and 11-14% [SRC-PAPER-066]. Give the lower end of the ImageNet range, in percent.",
   "answer": 11,
   "tolerance": 0,
   "unit": "percent",
   "feedback": "The ImageNet drop was 11-14% and the CIFAR-10 drop 3-15%, with no adversary and no new domain, only fresh sampling; the paper attributes the drops to slightly harder images, not to adaptivity. The tempting error is to quote 3, the CIFAR-10 lower end, for both datasets (Ch. 17 §1, §3.1).",
   "source": {
    "chapter": "17",
    "anchor": "§1",
    "src": [
     "SRC-PAPER-066"
    ]
   },
   "misconception": "mixing up the two datasets' drop ranges",
   "interleave": [
    "dataset-contamination"
   ]
  },
  {
   "id": "d21-st-app1",
   "type": "mc",
   "concept": "shift-taxonomy",
   "level": "application",
   "difficulty": 3,
   "prompt": "A triage assistant trained on three urban hospitals now serves two rural clinics with different patient mixes, devices and note styles, while symptoms still mean the same thing for severity. Which shift class is this, and which instrument do the solutions pair with it?",
   "choices": [
    {
     "text": "Covariate shift, watched by input-distribution indicators and evaluated by held-out-site rates with intervals",
     "correct": true
    },
    {
     "text": "Group shift, because the rural clinics are a new site type: watched by worst-group tracking with an alert threshold and evaluated by the worst-site rate",
     "correct": false
    },
    {
     "text": "Label shift, watched by outcome-rate surveillance and evaluated by per-season precision and recall",
     "correct": false
    },
    {
     "text": "Concept shift, watched by an outcome-monitoring cohort study, because the rural clinics' note styles change what the symptoms mean for severity",
     "correct": false
    }
   ],
   "feedback": "New sites with new mixes, devices and note styles but the same symptom-to-severity relation is a covariate shift: P(x) moves, P(y|x) does not. The solutions pair it with input-distribution indicators (feature drift, note-style statistics) and a held-out-site evaluation with per-site rates and intervals, the WILDS pattern. The tempting error is group shift, because the clinics are also a group; the class is defined by what moves, not by who is affected (Ch. 17 §3.1; solutions 17.1a) [SRC-PAPER-067].",
   "source": {
    "chapter": "17",
    "anchor": "Solutions 17.1",
    "src": [
     "SRC-PAPER-067"
    ]
   },
   "misconception": "classifying a shift by who is affected rather than by which piece of the distribution moves",
   "interleave": [
    "grouped-splits"
   ]
  },
  {
   "id": "d21-st-app2",
   "type": "mc",
   "concept": "shift-taxonomy",
   "level": "application",
   "difficulty": 3,
   "prompt": "The fall flu season raises the share of severe cases among a triage assistant's arrivals, while symptoms still mean the same thing for severity. Which shift class is this, and what does every threshold-tuned policy inherit?",
   "choices": [
    {
     "text": "A harmless change of case mix for the policy: the severity base rate moved but the model and its threshold are unchanged, so the referral gate keeps the operating point it was tuned to",
     "correct": false
    },
    {
     "text": "Label shift: the base rate P(y) moves, and every threshold tuned to the old base rate inherits the movement",
     "correct": true
    },
    {
     "text": "Concept shift: with more severe arrivals the conditional P(y | x) itself has moved, so labelled outcomes rather than the base rate are what catch it",
     "correct": false
    },
    {
     "text": "Covariate shift: the arrival mix P(x) moved while P(y | x) stayed fixed, so input indicators reveal it",
     "correct": false
    }
   ],
   "feedback": "A moved prevalence with an unchanged symptom-to-severity relation is label shift, P(y) moving while P(x|y) stays fixed; the chapter's line is that the base rate moves and every threshold-tuned system inherits the movement. The tempting error is to call it concept shift because outcomes changed, or to say nothing happened because the model did not change (Ch. 17 §3.1; solutions 17.1a).",
   "source": {
    "chapter": "17",
    "anchor": "§3.1"
   },
   "misconception": "treating a changed base rate as harmless to a fixed threshold"
  },
  {
   "id": "d21-st-ana1",
   "type": "mc",
   "concept": "shift-taxonomy",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Name the one shift class in a deployment that input-side monitoring cannot catch, and say why.",
   "choices": [
    {
     "text": "Concept shift: the input distribution can be statistically identical while the input-outcome relation has changed, so only labelled outcomes catch it",
     "correct": true
    },
    {
     "text": "Covariate shift: inputs from new regions sit outside the reference bands, so the input indicators cannot score them and the shadow evaluation sees the loss first",
     "correct": false
    },
    {
     "text": "Label shift: the base rate moves while P(x | y) stays fixed for each class, so the input distribution is unchanged and the movement surfaces in outcome rates rather than in input statistics",
     "correct": false
    },
    {
     "text": "Temporal shift: what moves is time itself, and a calendar date is not an input feature, so drift indicators stay flat and expiry catches it",
     "correct": false
    }
   ],
   "feedback": "Concept shift lives in P(y|x): input-side indicators, however good, measure P(x), and the failure sits in the conditional, which only outcome labels reveal. Covariate shift is the one class input statistics do see, label shift is visible in outcome rates, and time is trivially monitored. The tempting error is to trust a flat drift indicator as evidence of health (Ch. 17 §3.1, §6; solutions 17.1d).",
   "source": {
    "chapter": "17",
    "anchor": "§6"
   },
   "misconception": "reading flat input-distribution indicators as evidence that the model is still right"
  },
  {
   "id": "d21-st-ana2",
   "type": "tf",
   "concept": "shift-taxonomy",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A deployment's input-distribution indicators have all stayed inside their control bands for a quarter. That is evidence that the model's accuracy has not degraded. True or false?",
   "answer": false,
   "feedback": "Flat input indicators rule out only a covariate shift large enough to see in feature statistics; concept shift passes every input-side indicator, and the chapter's table records that calibration indicators drift behind the shift they track. The tempting move is to treat the cheap monitor as sufficient because it is green (Ch. 17 §5, §6).",
   "hint": "Which shift class lives in the conditional rather than in the input distribution?",
   "source": {
    "chapter": "17",
    "anchor": "§5"
   },
   "misconception": "treating a green drift indicator as a green accuracy"
  },
  {
   "id": "d21-st-lab-ana1",
   "type": "mc",
   "concept": "shift-taxonomy",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The lab panel's closing note says the package implements one shift: the spurious flip, a covariate shift of the spurious feature given the label (P(x2 | y) moves; the label marginal is held fixed), which the trained model feels as a change in P(y | x). Which statement about the panel is correct?",
   "choices": [
    {
     "text": "The panel implements the chapter's five shift classes between them: the spurious flip stands in for concept shift, the severity dial sweeps label shift from severity 0 to the full flip, and the two groups supply group shift, so the taxonomy can be toured from one seeded deployment",
     "correct": false
    },
    {
     "text": "The flip is a label shift of the spurious feature: P(x2 | y) is a conditional and the severity dial changes how prevalent the spurious feature is within each class, which is the base-rate move the chapter names label shift",
     "correct": false
    },
    {
     "text": "Label shift is absent by construction (the OOD groups keep the ID base rates) and concept shift beyond the flip is not computed; the decision threshold, the reweighting strength and the shift dial below 1 are the lab's extensions",
     "correct": true
    },
    {
     "text": "The package already decides at the threshold you set, weights with the multiplier you choose and computes the intermediate severities, so the panel's threshold, strength and shift dials expose package parameters rather than lab extensions",
     "correct": false
    }
   ],
   "feedback": "The package changes P(x2 | y) and holds P(y) fixed: the OOD groups are drawn at the same nominal base rates as the ID groups, so there is no label shift to compute, and the label's dependence on the core feature is unchanged, so no concept shift beyond the flip. The package also decides only at 0.5, weights with the fixed multiplier 2 and computes only the full flip; the threshold, the strength m and the severity dial are the lab's additions (the package hard-codes all three). The tempting error is to read the dial as a tour of the taxonomy (lab panel; P09 README).",
   "source": {
    "chapter": "17",
    "anchor": "§3.1"
   },
   "misconception": "taking one toy shift for the whole taxonomy"
  },
  {
   "id": "d21-st-tra1",
   "type": "free",
   "concept": "shift-taxonomy",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Choose a system you use (a spam filter, a speech recognizer, a fraud detector). For it, write one concrete instance of each of the five shift classes and the signal that would reveal each, then mark the class you could not watch and say why.",
   "model": "A strong answer gives five distinct instances with matched signals, for a spam filter: a new mail format or locale (covariate: feature statistics, shadow evaluation on held-out mail classes); a seasonal rise in the spam share (label: outcome-rate surveillance, per-season precision and recall at the threshold); spammers rewriting messages to dodge the filter (concept: labelled outcomes only, since the input distribution can look unchanged); a user cohort that arrives with a different mail mix (group: the pre-declared cohort's rate with an interval); and all of these across months (temporal: drift indicators wired to re-evaluation). It then names concept shift as the class it could not watch without labelled outcomes, which are the scarcest resource in the deployment. A learner who lists five 'data drift' variants without saying which piece of the distribution moves has not yet separated the classes.",
   "essentials": [
    "gives one concrete instance for each of the five classes, matched to the signal that would reveal it",
    "names concept shift as unwatchable without labelled outcomes and explains why inputs cannot show it"
   ],
   "feedback": "Self-assess against the essentials. The chapter's taxonomy is defined by which piece of the joint distribution moves, each with its detection signal, and concept shift is the class that only outcome monitoring catches (Ch. 17 §3.1; solutions 17.1). The tempting wrong move is to write 'data drift' five times.",
   "source": {
    "chapter": "17",
    "anchor": "§3.1"
   },
   "misconception": "collapsing the five shift classes into a single idea of drift"
  },
  {
   "id": "d21-sc-rec1",
   "type": "mc",
   "concept": "shift-calibration-abstention",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What does the uncertainty benchmark find under dataset shift [SRC-PAPER-069]?",
   "choices": [
    {
     "text": "Accuracy degrades under shift while calibration measured in distribution is preserved, so a threshold tuned before the shift keeps its operating point and the abstention budget stays valid",
     "correct": false
    },
    {
     "text": "Calibration degrades under shift while accuracy holds, because the confidence scores spread without the predictions changing, so a per-window reliability table suffices and re-evaluation can wait",
     "correct": false
    },
    {
     "text": "Uncertainty methods compared keep their in-distribution ranking under shift, so the best-calibrating one at distribution is the one to ship",
     "correct": false
    },
    {
     "text": "Accuracy and calibration degrade together, and methods compared for uncertainty improvement behave differently under shift than at distribution",
     "correct": true
    }
   ],
   "feedback": "The benchmark's two findings are that accuracy and calibration degrade together under shift and that uncertainty-improvement methods behave differently under shift than at distribution. The tempting error is the belief that 'accuracy degrades while calibration is preserved', that a calibrated model stays calibrated when its inputs move; it is exactly the belief the chapter dismantles, because the gate's meter breaks while the gate keeps clicking (Ch. 17 §1, §3.2).",
   "source": {
    "chapter": "17",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-069"
    ]
   },
   "misconception": "assuming calibration measured in distribution survives a shift",
   "interleave": [
    "calibration-metrics"
   ]
  },
  {
   "id": "d21-sc-rec2",
   "type": "numeric",
   "concept": "shift-calibration-abstention",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Halcyon's expected calibration error read 0.042 at deployment. At month 12 under drift it read what value? Give the number.",
   "answer": 0.187,
   "tolerance": 0.0005,
   "unit": "ECE",
   "feedback": "Halcyon's ECE moved from 0.042 at deployment to 0.187 at month 12 under drift, a 4.45-fold growth, and with it false escalations rose from a 2% budget to 18.5%. The tempting error is 0.042, the deployment value, read as the month-12 one (Ch. 17 §4).",
   "source": {
    "chapter": "17",
    "anchor": "§4"
   },
   "misconception": "quoting the deployment-day calibration as if it held after drift",
   "interleave": [
    "calibration-metrics"
   ]
  },
  {
   "id": "d21-sc-rec3",
   "type": "short",
   "concept": "shift-calibration-abstention",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Chapter 17 returns the two-ledger discipline of Chapter 15 as a distribution ledger: risk-coverage is to be reported per ____ and per time window, never in aggregate. What word fills the blank?",
   "accept": [
    "domain",
    "a domain",
    "domains",
    "per domain",
    "held-out domain"
   ],
   "feedback": "The word is domain: risk-coverage curves and threshold policies are conditional on the calibration being measured on the deployment distribution, so they are reported per domain and per window. The tempting wrong fill is 'model' or 'group', which hides the fact that calibration itself moves between domains and windows (Ch. 17 §3.2).",
   "source": {
    "chapter": "17",
    "anchor": "§3.2"
   },
   "misconception": "aggregating risk-coverage over domains and windows",
   "interleave": [
    "selective-prediction"
   ]
  },
  {
   "id": "d21-sc-app1",
   "type": "numeric",
   "concept": "shift-calibration-abstention",
   "level": "application",
   "difficulty": 3,
   "prompt": "Halcyon's escalation threshold was tuned at deployment to a 2% false-escalation budget; the month-12 audit measured 37 false escalations in 200. By what factor did the false-escalation rate grow? Give the number to two decimals.",
   "answer": 9.25,
   "tolerance": 0.01,
   "unit": "times",
   "feedback": "37/200 = 0.185 against a budget of 0.02 is a ratio of 9.25, which the chapter rounds to a nine-fold growth. The tempting errors are 4 (the count the budget allows on 200) and 18.5 (the rate itself, not the ratio); the growth is on the gate's error rate, the quantity the business experiences, while accuracy moved four points (Ch. 17 §4; solutions 17.2b) [SRC-PAPER-069].",
   "source": {
    "chapter": "17",
    "anchor": "Solutions 17.2",
    "src": [
     "SRC-PAPER-069"
    ]
   },
   "misconception": "writing the tolerance on model accuracy instead of on the gate's error rate",
   "interleave": [
    "uncertainty-effect-size"
   ]
  },
  {
   "id": "d21-sc-ana1",
   "type": "mc",
   "concept": "shift-calibration-abstention",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The chapter says that under shift 'the gate's meter breaks while the gate keeps clicking.' What exactly breaks, and what keeps going?",
   "choices": [
    {
     "text": "The threshold's number drifts under shift while the calibration map keeps working, so the gate moves its cutoff and the fix is to pin the tuned number",
     "correct": false
    },
    {
     "text": "The abstention rate jumps as the scores spread under shift, so the gate sends far more to human review and the break shows up as a longer queue rather than as wrong admissions",
     "correct": false
    },
    {
     "text": "The model's ECE rises under shift while the gate's error rate at the threshold holds, because a threshold policy compares scores with a fixed cutoff and is insensitive to how calibrated they are",
     "correct": false
    },
    {
     "text": "The calibration the threshold was tuned on breaks; the threshold keeps firing on the same number, so overconfident errors cross the gate as calibrated answers",
     "correct": true
    }
   ],
   "feedback": "A selective-prediction guarantee is conditional on the calibration being measured on the deployment distribution. Under shift that calibration degrades [SRC-PAPER-069], so the threshold's operating point moves even though its number stays, and the gate keeps admitting examples by a score that no longer means what it did. The tempting error is to look for a changed number; nothing visible changes, which is why the break is silent (Ch. 17 §3.2; solutions 17.1c).",
   "source": {
    "chapter": "17",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-069"
    ]
   },
   "misconception": "expecting a broken gate to show up as a changed threshold",
   "interleave": [
    "selective-prediction"
   ]
  },
  {
   "id": "d21-sc-ana2",
   "type": "mc",
   "concept": "shift-calibration-abstention",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Halcyon's vendor says 'the 4-point accuracy drop is within tolerance.' What does the gate's nine-fold error growth say about which metric the tolerance should be written on?",
   "choices": [
    {
     "text": "On average accuracy, since the gate inherits the model's accuracy and a 4-point drop is within noise: the 18.5% escalation rate is a separate incident",
     "correct": false
    },
    {
     "text": "On ECE, the calibration number that moved from 0.042 to 0.187: a calibration metric is the quantity a gated system's tolerance should be written on, priced once per audit rather than per window",
     "correct": false
    },
    {
     "text": "On the worst-group accuracy, since the 31-point gap under a 92% average is the larger failure in the audit and a tolerance written on the worst group would have caught what the accuracy missed",
     "correct": false
    },
    {
     "text": "On the gate's error rate at the operating point, priced per window; an accuracy tolerance is a model-facing proxy that stayed green while the system failed",
     "correct": true
    }
   ],
   "feedback": "The deployment broke at the policy layer: false escalations grew from 2% to 18.5% on the quantity the business experiences, driven by calibration degradation and not by the accuracy drop. The solutions conclude that tolerances for gated systems belong on the gate's error rates at the operating point, priced per window. The tempting error is to keep the tolerance on accuracy because it is the familiar number (Ch. 17 §4; solutions 17.2b) [SRC-PAPER-069].",
   "source": {
    "chapter": "17",
    "anchor": "Solutions 17.2",
    "src": [
     "SRC-PAPER-069"
    ]
   },
   "misconception": "leaving the tolerance on model accuracy because it stayed green"
  },
  {
   "id": "d21-sc-tf1",
   "type": "tf",
   "concept": "shift-calibration-abstention",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A calibration map fit on last quarter's data can be reused this quarter, provided the escalation threshold's number is left unchanged. True or false?",
   "answer": false,
   "feedback": "Calibration repair is per-window: a map fit on last quarter anti-calibrates this quarter, so the threshold must be re-tuned only on the current window's validation data, with the validation-only discipline of Chapter 06 carried into a window discipline. The tempting idea is that an unchanged number preserves a policy; under drift the operating point is the first thing that silently changes (Ch. 17 §6; solutions 17.1c, 17.2d).",
   "hint": "What does 'window-local' mean for a calibration fit?",
   "source": {
    "chapter": "17",
    "anchor": "§6"
   },
   "misconception": "reusing a calibration fit across windows"
  },
  {
   "id": "d21-sc-tra1",
   "type": "free",
   "concept": "shift-calibration-abstention",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Design the calibration surveillance for the triage assistant's referral threshold of Exercise 17.1: say what is recomputed, on what window, where the threshold may be re-tuned, and what you publish. Then name what the surveillance still cannot see.",
   "model": "A strong design recomputes per-window reliability tables and ECE on a rolling window of labelled referrals (P03's machinery), reports the false-referral rate at the operating point as k over n with a Wilson interval, and re-tunes the threshold only on that window's validation data, never on the previous window's map; every published policy number is stamped with the window it was measured on and an expiry. It adds that re-tuning does not restore guarantees on a domain nobody enumerated, and that if clinicians adapt their presentations to the assistant (concept shift) no calibration number will show it: only labelled outcomes, collected per window, can. The tempting omission is the unwatched list; a surveillance design that claims completeness has not understood which shifts are invisible.",
   "essentials": [
    "recomputes reliability tables and ECE on a rolling labelled window and re-tunes the threshold on window validation data only",
    "stamps published policy numbers with their window and names what the surveillance cannot see (unenumerated domains, concept shift without outcome labels)"
   ],
   "feedback": "Self-assess against the essentials. The solutions prescribe per-window reliability tables and ECE, threshold re-tuning on per-window validation data, and a validity window on every published policy number (solutions 17.1c). The tempting wrong move is a one-off recalibration treated as permanent.",
   "source": {
    "chapter": "17",
    "anchor": "Solutions 17.1"
   },
   "misconception": "treating recalibration as a one-time fix"
  },
  {
   "id": "d21-sc-viz1",
   "type": "numeric",
   "concept": "shift-calibration-abstention",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the interval chart of Halcyon's audit, region E's worst-group rate is 61.0% with Wilson 95% bounds 51.2% and 70.0%. Give the full width of that interval in points (upper minus lower), to one decimal.",
   "answer": 18.8,
   "tolerance": 0.1,
   "unit": "points",
   "feedback": "70.0 minus 51.2 is 18.8 points: a rate on 100 examples carries an interval almost 19 points wide, which is why the chapter prices every Halcyon rate next to its interval rather than alone. The tempting error is 9.4, the half-width, read as the width (Ch. 17 §4; solutions 17.2a).",
   "source": {
    "chapter": "17",
    "anchor": "Solutions 17.2"
   },
   "misconception": "reading a half-width as the full width of an interval",
   "interleave": [
    "uncertainty-effect-size"
   ]
  },
  {
   "id": "d21-ml-rec1",
   "type": "multi",
   "concept": "monitoring-loop",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Select the four instruments of the chapter's monitoring loop.",
   "choices": [
    {
     "text": "Shadow evaluation on held-out domains, with per-domain rates and intervals",
     "correct": true
    },
    {
     "text": "Worst-group tracking with the worst-group rate as a first-class metric",
     "correct": true
    },
    {
     "text": "Calibration surveillance: per-window ECE and reliability tables with a validity window on every number",
     "correct": true
    },
    {
     "text": "Drift triggers: cheap input indicators wired to supervised re-evaluation",
     "correct": true
    },
    {
     "text": "Domain-adversarial pre-training on every domain before deployment",
     "correct": false
    }
   ],
   "feedback": "The four instruments are shadow evaluation on held-out domains, worst-group tracking, calibration surveillance and drift triggers wired to re-evaluation. Domain-adversarial learning appears in the approach table as a named lever whose evidence base the chapter treats as assigned-pending, not as an instrument of the loop. The tempting error is to add it because it sounds like monitoring (Ch. 17 §3.3, §5).",
   "source": {
    "chapter": "17",
    "anchor": "§3.3"
   },
   "misconception": "confusing a training-time lever with a monitoring instrument"
  },
  {
   "id": "d21-ml-rec2",
   "type": "short",
   "concept": "monitoring-loop",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Every number the monitoring program publishes carries a stamped ____, so that it is dated rather than eternal. What term fills the blank?",
   "accept": [
    "validity window",
    "a validity window",
    "validity-window",
    "validity date",
    "window",
    "expiry",
    "expiry date",
    "validity period"
   ],
   "feedback": "The term is validity window: a stamp on every published number saying when it was measured and when it expires, with the re-evaluation triggers named. The tempting wrong fill is 'confidence interval', which prices a number's uncertainty but not its lifetime (Ch. 17 §3.3).",
   "source": {
    "chapter": "17",
    "anchor": "§3.3"
   },
   "misconception": "confusing an interval's uncertainty with a number's lifetime"
  },
  {
   "id": "d21-ml-rec3",
   "type": "numeric",
   "concept": "monitoring-loop",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Halcyon's re-dated published numbers carry an expiry of how many days?",
   "answer": 90,
   "tolerance": 0,
   "unit": "days",
   "feedback": "After the audit, every Halcyon number carries a 90-day expiry and a drift-trigger re-evaluation clause: the response to a world that keeps moving is to date the numbers, not to chase a timeless one. The tempting error is to look for the twelve-month deployment period, which is the window measured, not the expiry stamped (Ch. 17 §4; solutions 17.2d).",
   "source": {
    "chapter": "17",
    "anchor": "§4"
   },
   "misconception": "confusing the measured window with the expiry stamped on it"
  },
  {
   "id": "d21-ml-app1",
   "type": "mc",
   "concept": "monitoring-loop",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the monitoring loop, which pairing of a cheap signal to an expensive instrument is the chapter's design for turning 'we were accurate once' into 'we know when we stopped being accurate'?",
   "choices": [
    {
     "text": "Cheap unsupervised input indicators collected monthly and read by an engineer, with re-evaluation run on the calendar whether or not any indicator moved",
     "correct": false
    },
    {
     "text": "Expensive supervised outcome reviews run continuously on each window, so the dated accuracy re-dates itself without waiting for an input-side indicator to trigger them",
     "correct": false
    },
    {
     "text": "Supervised re-evaluation wired to trigger the cheap unsupervised input indicators, the pairing reversed",
     "correct": false
    },
    {
     "text": "Cheap unsupervised input-distribution indicators wired to trigger the expensive supervised re-evaluation",
     "correct": true
    }
   ],
   "feedback": "Drift indicators are cheap and unsupervised; re-evaluation is expensive and supervised; wiring the first to trigger the second is what makes a dated number re-date itself. The tempting errors are the two extremes, continuous review (unaffordable) and indicators nobody acts on (a green light with no trigger). The caveat is that the thresholds are themselves tuned on old data, and that input indicators cannot see concept shift (Ch. 17 §3.3, §5).",
   "source": {
    "chapter": "17",
    "anchor": "§3.3"
   },
   "misconception": "collecting drift indicators without wiring them to re-evaluation",
   "interleave": [
    "regression-pinning"
   ]
  },
  {
   "id": "d21-ml-app2",
   "type": "multi",
   "concept": "monitoring-loop",
   "level": "application",
   "difficulty": 3,
   "prompt": "Select everything the month-12 validity-window statement of the solutions must carry.",
   "choices": [
    {
     "text": "Every rate with its audit window, its denominators and Wilson 95% intervals",
     "correct": true
    },
    {
     "text": "The named re-evaluation triggers, including an input-drift indicator breaching its control band and a new region or client class exceeding 5% of traffic",
     "correct": true
    },
    {
     "text": "An explicit unwatched list: unenumerated sources, induced concept shift, label drift between policy updates",
     "correct": true
    },
    {
     "text": "A promise that the numbers hold until the next policy update",
     "correct": false
    },
    {
     "text": "A note that the escalation threshold's calibration is window-local and must be re-fit before reuse",
     "correct": true
    }
   ],
   "feedback": "The statement dates every number with its window, denominators and intervals, sets a 90-day expiry, names three triggers (a drift indicator out of band, a new region or client class above 5% of traffic, calendar expiry), admits what is unwatched, and marks the threshold's calibration as window-local. The tempting error is the promise of permanence, the one thing a validity window exists to refuse (solutions 17.2d).",
   "source": {
    "chapter": "17",
    "anchor": "Solutions 17.2"
   },
   "misconception": "publishing dated numbers as if they were permanent"
  },
  {
   "id": "d21-ml-ana1",
   "type": "mc",
   "concept": "monitoring-loop",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A new region, F, starts sending Halcyon traffic; it was never in the enumerated set. What does the monitoring loop see, and when?",
   "choices": [
    {
     "text": "The worst-group metric covers region F from its first day, because the minimum over group rates is taken over each region sending traffic, declared or not",
     "correct": false
    },
    {
     "text": "The validity window catches it: the report expires on schedule and the re-evaluation it triggers carries region F as a named domain with its own interval",
     "correct": false
    },
    {
     "text": "Nothing until region F's failure rate becomes an incident report: unenumerated domains are unwatched domains",
     "correct": true
    },
    {
     "text": "Its input drift indicator fires as region F's traffic arrives, and re-evaluation runs on its first window",
     "correct": false
    }
   ],
   "feedback": "Held-out-domain evaluation covers the partition you named; a region nobody enumerated has no slice, no alert threshold and no interval, so its arrival is invisible until its failure rate is an incident report. The tempting error is to believe the worst-group minimum covers every group; it covers declared groups only. The solutions' trigger (a new region or client class exceeding 5% of traffic) is the honest patch, and it still leaves a lag (Ch. 17 §6; solutions 17.2d).",
   "source": {
    "chapter": "17",
    "anchor": "§6"
   },
   "misconception": "assuming a worst-group minimum protects groups that were never declared"
  },
  {
   "id": "d21-ml-ana2",
   "type": "tf",
   "concept": "monitoring-loop",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Re-evaluation trigger thresholds can be set once on deployment-day data and left in place, because they describe the input distribution rather than the model. True or false?",
   "answer": false,
   "feedback": "The chapter's approach table lists it as the failure mode of trigger-based monitoring: trigger thresholds are themselves tuned on old data, so they need their own re-dating as the input distribution moves. The tempting idea is that because the trigger watches only P(x) it is immune to drift; a control band fit on last year's inputs anti-fits this year's (Ch. 17 §5).",
   "source": {
    "chapter": "17",
    "anchor": "§5"
   },
   "misconception": "treating drift-trigger thresholds as timeless because they are unsupervised"
  },
  {
   "id": "d21-ml-tra1",
   "type": "free",
   "concept": "monitoring-loop",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Write the validity-window statement for a system you know. Date its numbers, name three re-evaluation triggers, and list what stays unwatched. Then say which of your triggers would fire on concept shift, if any.",
   "model": "A faithful statement runs: 'All rates in this report are measured on the <window> audit window, carry Wilson 95% intervals at the stated denominators, and expire 90 days after issuance. Re-evaluation triggers: (i) an input-drift indicator breaching its control band; (ii) any new client class exceeding 5% of traffic; (iii) calendar expiry. Unwatched by this report: sources outside the enumerated set, adversarial adaptation to the model (induced concept shift, which requires outcome monitoring), and label drift between policy updates. Any threshold's calibration is window-local and must be re-fit on window validation data before reuse.' It then concedes that none of the three triggers fires on concept shift, because all three watch inputs, the calendar or the traffic mix; only labelled outcomes catch a moved conditional, which belongs in the unwatched list. The tempting omission is that last admission.",
   "essentials": [
    "dates every rate with window, denominators, intervals and an expiry, and names at least three concrete triggers",
    "lists the unwatched shifts explicitly and says that no input-side trigger fires on concept shift"
   ],
   "feedback": "Self-assess against the essentials. The solutions' statement (17.2d) dates the numbers, sets the expiry, names the triggers and lists the unwatched; the chapter's §6 says concept shift evades input-side detection, so an honest statement admits it. The tempting wrong move is a statement of triggers without an unwatched list.",
   "source": {
    "chapter": "17",
    "anchor": "Solutions 17.2"
   },
   "misconception": "writing a validity statement that claims complete coverage"
  },
  {
   "id": "d21-sr-rec1",
   "type": "mc",
   "concept": "subgroup-reliability",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What does the group-DRO paper document about overparameterized models [SRC-PAPER-068]?",
   "choices": [
    {
     "text": "They can be accurate on average yet consistently wrong on atypical groups, through spurious correlations that hold in aggregate and fail where the model has least data",
     "correct": true
    },
    {
     "text": "Their average accuracy is a reliable guide to each group once it exceeds about 95%, because a network that fits the aggregate has fit the subgroups that contribute to it, so per-group reporting adds little",
     "correct": false
    },
    {
     "text": "They fail on the training distribution as well as on atypical groups, so the average accuracy drops below its in-distribution value under group shift and the worst-group rate falls in step with it",
     "correct": false
    },
    {
     "text": "Their worst-group errors are sampling noise that shrinks as the test set grows, so a larger evaluation narrows the gap between the worst group and the average",
     "correct": false
    }
   ],
   "feedback": "The documented shape is an average that hides atypical-group failure: spurious correlations hold in aggregate and fail exactly where the model has least data. The tempting error is to read a high average as a guarantee about every group; the paper's whole subject is that the two come apart in the overparameterized regime (Ch. 17 §1, §3.1).",
   "source": {
    "chapter": "17",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-068"
    ]
   },
   "misconception": "reading a high average accuracy as a guarantee about every group"
  },
  {
   "id": "d21-sr-rec2",
   "type": "numeric",
   "concept": "subgroup-reliability",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Group DRO coupled with stronger-than-typical regularization improved worst-group accuracy by 10 to 40 percentage points while holding average accuracy [SRC-PAPER-068]. Give the upper end of that range, in percentage points.",
   "answer": 40,
   "tolerance": 0,
   "unit": "percentage points",
   "feedback": "The coupling of group DRO with stronger-than-typical regularization yields 10 to 40 percentage-point worst-group improvements while holding average accuracy; regularization matters for worst-group generalization in the overparameterized regime even when unneeded for average generalization. The tempting errors are 10, the lower end, and 4, Halcyon's accuracy drop (Ch. 17 §3.1).",
   "source": {
    "chapter": "17",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-068"
    ]
   },
   "misconception": "attributing the worst-group gain to DRO alone"
  },
  {
   "id": "d21-sr-rec3",
   "type": "short",
   "concept": "subgroup-reliability",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Worst-group measurement works only for groups that are ____ before the data is looked at, because the group taxonomy is authored, not discovered. What word fills the blank?",
   "accept": [
    "pre-declared",
    "predeclared",
    "declared",
    "declared in advance",
    "pre-declared in advance",
    "predeclared in advance",
    "declared before the data is looked at"
   ],
   "feedback": "The groups must be pre-declared: the taxonomy is authored, not discovered, so a worst-group metric covers exactly the groups someone named in advance and leaves unseen groups unprotected. The tempting wrong fill is 'discovered', the very idea the chapter rejects, since a group found after seeing failures is a post-hoc rationalization (Ch. 17 §2, §6).",
   "source": {
    "chapter": "17",
    "anchor": "§6"
   },
   "misconception": "believing worst-group metrics cover groups found after the fact"
  },
  {
   "id": "d21-sr-num1",
   "type": "numeric",
   "concept": "subgroup-reliability",
   "level": "application",
   "difficulty": 2,
   "prompt": "Halcyon's average-group accuracy is 92/100 and region E's is 61/100. Give the group gap in points (average minus worst).",
   "answer": 31,
   "tolerance": 0,
   "unit": "points",
   "feedback": "92.0 minus 61.0 is 31.0 points, the gap the average metric never mentions; the two intervals, [85.0%, 95.9%] and [51.2%, 70.0%], are disjoint, so the gap is real at these sample sizes. The tempting error is 12, the ID-to-OOD drop, a different difference (Ch. 17 §4; solutions 17.2a).",
   "source": {
    "chapter": "17",
    "anchor": "§4"
   },
   "misconception": "confusing the group gap with the ID-to-OOD drop"
  },
  {
   "id": "d21-sr-num2",
   "type": "numeric",
   "concept": "subgroup-reliability",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the lab panel at its defaults the worst shifted group reads 0.612 and the average of the two group rates 0.674. Give the group gap in points.",
   "answer": 6.2,
   "tolerance": 0.1,
   "unit": "points",
   "feedback": "0.674 minus 0.612 is 0.062, a 6.2-point gap between the worst shifted group (group 0, 153/250) and the unweighted mean of the two group rates (group 1 reads 0.736, 184/250); the package pins the same number. The tempting error is 12.4, the gap between the two groups themselves, which is not the quantity the README reports (P09 README; lab panel).",
   "source": {
    "chapter": "17",
    "anchor": "§3.1"
   },
   "misconception": "reporting the pooled rate as if it described every group"
  },
  {
   "id": "d21-sr-code1",
   "type": "code",
   "concept": "subgroup-reliability",
   "level": "application",
   "difficulty": 3,
   "code": "accs = {}\nfor g in groups:\n    acc, _, _ = accuracy_by_slice(model, g)\n    accs[g.name] = acc\nworst = min(accs.values())\navg = sum(accs.values()) / len(accs)\nreturn {\"worst\": worst, \"average\": avg, \"gap\": avg - worst}",
   "prompt": "This is the body of P09's worst_group_gap. With the two shifted groups at 0.612 and 0.736, what does it return, and what is the 'average' it computes?",
   "choices": [
    {
     "text": "worst 0.612, average 0.674, gap 0.062: the average is the unweighted mean of the two group rates, equal to the pooled shifted accuracy only because the groups are equal-sized",
     "correct": true
    },
    {
     "text": "worst 0.612, average 0.674, gap 0.062: the average is the pooled shifted accuracy, 337 of 500, a size-weighted rate that would hold for groups of any size",
     "correct": false
    },
    {
     "text": "worst 0.612, average 0.674, gap 0.124: the average is the mean of the two group rates, and the gap is the spread between the best group and the worst, 0.736 minus 0.612",
     "correct": false
    },
    {
     "text": "worst 0.612, average 0.899, gap 0.287: the average is the model's pooled accuracy over the in-distribution examples, 899 of 1,000, which is what 'average' names in the P09 audit table",
     "correct": false
    }
   ],
   "feedback": "min over the two group rates gives 0.612, their mean gives (0.612 + 0.736) / 2 = 0.674, and the gap is average minus worst, 0.062. That mean equals the pooled shifted accuracy here only because each group has 250 examples; with unequal groups it would not. The tempting error is 0.124, the spread between the groups, which the function never computes (P09 package, worst_group_gap; lab panel).",
   "source": {
    "chapter": "17",
    "anchor": "§3.1"
   },
   "misconception": "reading the average group as a size-weighted pooled rate"
  },
  {
   "id": "d21-sr-ana1",
   "type": "mc",
   "concept": "subgroup-reliability",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Why does naive worst-case training, group DRO on its own, fail in the overparameterized regime [SRC-PAPER-068]?",
   "choices": [
    {
     "text": "Group DRO does not work in the overparameterized regime: coupling it with regularization rescues a failed method, and the 10-40 percentage-point gains the paper reports come from the regularization acting on its own",
     "correct": false
    },
    {
     "text": "Group DRO needs group labels on the shifted data to reweight the groups, and deployments lack them, so it fails before the optimizer starts and regularization cannot help",
     "correct": false
    },
    {
     "text": "Training loss has already vanished everywhere, so nothing is left for DRO to minimize: the worst-group problem is a generalization gap, which stronger-than-typical regularization addresses",
     "correct": true
    },
    {
     "text": "Group DRO raises the worst group by trading away the average: the optimizer moves accuracy from the typical groups to the atypical ones, and a larger weight on the worst group is what the overparameterized regime lacks",
     "correct": false
    }
   ],
   "feedback": "In the overparameterized regime every group's training loss is already near zero, so a worst-case objective sees nothing to fix; the failure is in generalization, and it is the coupling with stronger-than-typical regularization that yields 10-40 percentage-point worst-group gains while holding the average. The tempting error is to call DRO useless; half of the recipe is what fails (Ch. 17 §3.1).",
   "source": {
    "chapter": "17",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-068"
    ]
   },
   "misconception": "concluding that group DRO does not work when only half of the recipe was used"
  },
  {
   "id": "d21-sr-ana2",
   "type": "tf",
   "concept": "subgroup-reliability",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Halcyon's shifted accuracy of 84.2% [80.7%, 87.1%] is a sufficient deployment metric for eleven regions. True or false?",
   "answer": false,
   "feedback": "It is a correct number that describes a population not being served: the same audit's worst group reads 61.0% [51.2%, 70.0%] against an average of 92.0% [85.0%, 95.9%], a 31.0-point gap the pooled metric never mentions. The tempting move is to accept the average because its interval is tight; an interval prices a rate, it does not say whose rate it is (Ch. 17 §4).",
   "source": {
    "chapter": "17",
    "anchor": "§4"
   },
   "misconception": "accepting an aggregate accuracy as a sufficient deployment metric"
  },
  {
   "id": "d21-sr-lab-ana1",
   "type": "mc",
   "concept": "subgroup-reliability",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the lab panel at the README's seed, the shift dial reads: at severity 0 (no flip) the shifted groups score 0.828 and 0.956, worst 0.828, gap 6.4 points; at the full flip they score 0.612 and 0.736, worst 0.612, gap 6.2 points. What does the dial show about the worst-group gap?",
   "choices": [
    {
     "text": "The flip creates the gap: at severity 0 the two groups sit within a few hundredths of each other, and the 6.2-point gap at the full flip is the spurious feature anti-correlating with the label",
     "correct": false
    },
    {
     "text": "The gap widens steadily with severity, since each step of the dial moves the spurious feature further from its ID relation and group 0, which leans on it harder, loses more",
     "correct": false
    },
    {
     "text": "The dial sweeps label shift: as severity rises the prevalence of the spurious feature moves within each class, which is the base-rate change the chapter calls label shift, so the gap is the label shift arriving",
     "correct": false
    },
    {
     "text": "The gap is the group's own structure (group 0's core signal is noisier) and is about as wide with or without the flip; the flip lowers both groups' accuracy and does not create the gap",
     "correct": true
    }
   ],
   "feedback": "At severity 0 the spurious feature is back on its ID relation, yet a 6.4-point gap remains: group 0's core signal is noisier, so the fit separates the groups before any flip. The full flip then lowers both groups (0.828 to 0.612 and 0.956 to 0.736) and leaves the gap at 6.2 points. The tempting error is to credit the shift with the whole gap; the shift dial is the lab's extension, and the package computes only the flip (lab panel; P09 README).",
   "source": {
    "chapter": "17",
    "anchor": "§3.1"
   },
   "misconception": "attributing the whole worst-group gap to the shift"
  },
  {
   "id": "d21-sr-viz1",
   "type": "numeric",
   "concept": "subgroup-reliability",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the bar chart of the lab panel's groups, group 0 reads 0.840 in distribution and 0.612 on the shifted slice. Give group 0's drop in points.",
   "answer": 22.8,
   "tolerance": 0.1,
   "unit": "points",
   "feedback": "0.840 minus 0.612 is 0.228, a 22.8-point drop for group 0 from distribution to the flip, while group 1 falls 22.2 points (0.958 to 0.736); the two drops are close, which is why the gap stays near 6 points across the dial. The tempting error is 6.2, the gap between the groups, which is a different difference (lab panel; P09 README).",
   "source": {
    "chapter": "17",
    "anchor": "§3.1"
   },
   "misconception": "confusing a group's own drop with the gap between groups"
  },
  {
   "id": "d21-sr-viz2",
   "type": "mc",
   "concept": "subgroup-reliability",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The bar chart's two in-distribution bars read 0.840 (group 0) and 0.958 (group 1), with the aggregate at 0.899. What does the chart show about that aggregate?",
   "choices": [
    {
     "text": "0.899 is the unweighted mean of the two group rates, equal to the pooled accuracy only because the groups are equal-sized, and it hides both tails: it sits 5.9 points above group 0 and 5.9 below group 1",
     "correct": true
    },
    {
     "text": "0.899 is a typical group's rate: it sits between the two bars, so a group drawn at random from the deployment scores close to 0.899, and the 0.840 and 0.958 bars are its sampling noise",
     "correct": false
    },
    {
     "text": "0.899 shows the two groups are close in accuracy, since the aggregate would fall toward the lower bar if group 0 were materially worse, and the 11.8-point spread between the bars is within their intervals",
     "correct": false
    },
    {
     "text": "0.899 is group 0's rate lifted by group 1's examples: pooling the two groups lets group 1's correct answers count for group 0, raising 0.840 by the 5.9 points that reach the aggregate",
     "correct": false
    }
   ],
   "feedback": "(0.840 + 0.958) / 2 = 0.899, so the aggregate is the mean of two rates 11.8 points apart; the README's line is that the 0.899 aggregate hides both tails. The tempting error is to read the midpoint as typicality; no group is at 0.899 (P09 README; lab panel).",
   "source": {
    "chapter": "17",
    "anchor": "§3.1"
   },
   "misconception": "reading an aggregate between two groups as a typical group's rate"
  },
  {
   "id": "d21-sr-viz3",
   "type": "numeric",
   "concept": "subgroup-reliability",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the line chart of the shift dial, at severity 0.5 the base model's group 0 reads 0.756 and group 1 reads 0.896. Give the worst-group gap in points at that severity (mean of the two group rates minus the worst).",
   "answer": 7.0,
   "tolerance": 0.1,
   "unit": "points",
   "feedback": "The mean of the two group rates at severity 0.5 is (0.756 + 0.896) / 2 = 0.826 and the worst is 0.756, so the gap is 7.0 points; along the whole dial the base model's gap stays between 5.2 and 7.0 points. The tempting error is 14.0, the spread between the two groups (lab data, expected sweep; the dial is the lab's extension).",
   "source": {
    "chapter": "17",
    "anchor": "§3.1"
   },
   "misconception": "confusing the spread between groups with the worst-group gap"
  },
  {
   "id": "d21-sr-tra1",
   "type": "free",
   "concept": "subgroup-reliability",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A vendor's report for the triage assistant of Exercise 17.1 cites 96% average accuracy across twelve sites. Write the two-sentence response naming what the average hides, with the group-DRO finding as evidence.",
   "model": "A faithful response reads: 'Average accuracy is a deployment claim only when the deployment is homogeneous, and overparameterized models are documented to fit the aggregate while consistently failing atypical groups [SRC-PAPER-068]. Report per-site rates with intervals; if the worst site's interval does not overlap the average's, the 96% is describing a patient population we are not serving.' A strong answer adds the demand that sites be pre-declared (urban and rural are known now) so that the worst-site rate can be tracked with an alert threshold. The tempting wrong move is to argue about the 96% itself; the number is probably correct and says nothing about the rural clinics.",
   "essentials": [
    "states that the average is a deployment claim only for a homogeneous deployment and cites the overparameterized-group finding",
    "demands per-site rates with intervals and says what non-overlap of the worst site's interval would mean"
   ],
   "feedback": "Self-assess against the essentials. The solutions' two-sentence response (17.1b) carries the group-DRO finding and the interval test between the worst site and the average. The tempting wrong move is to dispute the average's arithmetic.",
   "source": {
    "chapter": "17",
    "anchor": "Solutions 17.1",
    "src": [
     "SRC-PAPER-068"
    ]
   },
   "misconception": "arguing about an average's value instead of about what it hides"
  },
  {
   "id": "d21-sm-rec1",
   "type": "mc",
   "concept": "shift-mitigation-choices",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which row of the chapter's approach table matches 'Group-DRO + regularization' to its shift class, evidence anchor and failure mode?",
   "choices": [
    {
     "text": "Group shift; 10-40 percentage-point worst-group gains with the coupling [SRC-PAPER-068]; groups must be pre-declared and unseen groups stay unprotected",
     "correct": true
    },
    {
     "text": "Group shift; 10-40 percentage-point worst-group gains with the coupling [SRC-PAPER-068]; domains you did not enumerate are unwatched",
     "correct": false
    },
    {
     "text": "Group shift; the ID-OOD gap persists under existing methods [SRC-PAPER-067]; trigger thresholds are themselves tuned on old data",
     "correct": false
    },
    {
     "text": "Covariate and temporal shift; 10-40 percentage-point worst-group gains with the coupling [SRC-PAPER-068]; indicators drift behind the shift they track, so the surveillance lags the class it detects",
     "correct": false
    }
   ],
   "feedback": "Group DRO plus regularization addresses group shift, anchored by the 10-40 percentage-point worst-group gains that come with the coupling, and fails because groups must be declared in advance; unseen groups are unprotected. The tempting error is the second row, held-out-domain evaluation, which shares the 'unwatched' vocabulary but belongs to covariate and temporal shift (Ch. 17 §5).",
   "source": {
    "chapter": "17",
    "anchor": "§5",
    "src": [
     "SRC-PAPER-068"
    ]
   },
   "misconception": "mixing up which failure mode belongs to which approach"
  },
  {
   "id": "d21-sm-rec2",
   "type": "tf",
   "concept": "shift-mitigation-choices",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Held-out-domain evaluation covers the partition you named; a region that arrives later is invisible until its failure rate is an incident report. True or false?",
   "answer": true,
   "feedback": "This is the chapter's first 'where the methods fail': unenumerated domains are unwatched domains, and region F's arrival goes unnoticed until it becomes an incident. The tempting error is to expect the shadow evaluation to catch it; shadow domains are held out from a partition someone enumerated (Ch. 17 §5, §6).",
   "source": {
    "chapter": "17",
    "anchor": "§6"
   },
   "misconception": "expecting held-out-domain evaluation to cover domains nobody named"
  },
  {
   "id": "d21-sm-rec3",
   "type": "multi",
   "concept": "shift-mitigation-choices",
   "level": "recall",
   "difficulty": 3,
   "prompt": "Select every failure mode that the chapter's approach comparison attaches to a mitigation or monitoring approach.",
   "choices": [
    {
     "text": "Calibration surveillance: indicators drift behind the shift they track",
     "correct": true
    },
    {
     "text": "Monitoring triggers to re-evaluation: trigger thresholds are themselves tuned on old data",
     "correct": true
    },
    {
     "text": "Domain-adversarial or invariant learning: invariance to the wrong partition can erase signal",
     "correct": true
    },
    {
     "text": "Fresh i.i.d. re-sampling of test sets: cures the snapshot problem",
     "correct": false
    },
    {
     "text": "Group DRO plus regularization: unseen groups unprotected",
     "correct": true
    }
   ],
   "feedback": "Four are the table's own failure modes; the fifth is the opposite of its finding: fresh i.i.d. re-sampling is the baseline pathology (3-15% and 11-14% drops with no shift at all [SRC-PAPER-066]), and the snapshot problem has no cure, only honesty. The tempting error is to believe that re-sampling more often is a mitigation (Ch. 17 §5, §6).",
   "source": {
    "chapter": "17",
    "anchor": "§5",
    "src": [
     "SRC-PAPER-066"
    ]
   },
   "misconception": "treating fresh test-set re-sampling as a cure for the snapshot problem"
  },
  {
   "id": "d21-sm-ana1",
   "type": "mc",
   "concept": "shift-mitigation-choices",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "P09's pinned result: the DRO-lite reweighting leaves the shifted worst group at 0.608 against 0.612 unmitigated, and the average falls to 0.652. What is the honest reading?",
   "choices": [
    {
     "text": "Group DRO fails on the spurious flip: the reweighting is the method and the regularization is an implementation detail, so a shifted worst group at 0.608 against 0.612 refutes the paper's 10-40 percentage-point claim at this scale",
     "correct": false
    },
    {
     "text": "The refit is a bug in the package: a correct DRO-lite implementation would weight group 0 by the inverse of its shifted accuracy rather than its ID accuracy, and the average would hold instead of falling to 0.652",
     "correct": false
    },
    {
     "text": "The half-recipe failed: group reweighting fit on ID groups does not transfer across the shift, which reproduces the documented failure mode of using DRO without the regularization coupling; the project pins that failure on purpose",
     "correct": true
    },
    {
     "text": "The average fell to 0.652 because the groups were mis-declared: the two groups differ in base rate and core-signal noise, so a partition fitted to the shifted data, with its own clusters, would have produced weights that transfer across the flip",
     "correct": false
    }
   ],
   "feedback": "The README's headline is the half-recipe's honest failure: the weights are learned from the ID group gap, which the deployment cannot see past, and that does not transfer across the flip; the chapter's recipe is DRO plus regularization, and reproducing half of it is the documented failure mode [SRC-PAPER-068]. The tempting error is to generalize the toy's failure to the paper's method, which the project explicitly does not claim (P09 README; Ch. 17 §5).",
   "source": {
    "chapter": "17",
    "anchor": "§5",
    "src": [
     "SRC-PAPER-068"
    ]
   },
   "misconception": "generalizing a half-recipe's failure to the whole method"
  },
  {
   "id": "d21-sm-ana2",
   "type": "mc",
   "concept": "shift-mitigation-choices",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Halcyon's retraining raised region E from 61% to 78% with the average held and L2 doubled. A second team copies 'group DRO' alone, at default regularization, and sees no gain. What explains the difference, and what must the shipped recipe say?",
   "choices": [
    {
     "text": "The gain came from DRO alone, and the second team came up empty because its region-E data were too thin for the objective to find the group: the recipe needs DRO and more worst-group examples",
     "correct": false
    },
    {
     "text": "The gain came from the region-E data added at retraining rather than from the objective: upweighting region E gave the model more examples of its device mix, so the recipe is to collect worst-group data and train at default regularization",
     "correct": false
    },
    {
     "text": "The difference is the regularization strength alone: doubling L2 is what raised region E, the DRO term was idle once the training loss vanished, so the recipe is stronger regularization with the average-accuracy objective",
     "correct": false
    },
    {
     "text": "The gain came from the coupling of DRO with stronger-than-typical regularization; the recipe must name both ingredients, or the next team reproduces half of it and concludes the method is hype",
     "correct": true
    }
   ],
   "feedback": "In the overparameterized regime DRO alone fails because training loss vanishes everywhere; the worst-group problem is generalization, and it is stronger-than-typical regularization (doubled L2 or early stopping) that couples with DRO to produce the gain. The solutions say the shipping recipe must name both ingredients, or the next team reproduces half of it and concludes the method is hype [SRC-PAPER-068]. The tempting error is to blame the second team's data (Ch. 17 §4; solutions 17.2c).",
   "source": {
    "chapter": "17",
    "anchor": "Solutions 17.2",
    "src": [
     "SRC-PAPER-068"
    ]
   },
   "misconception": "attributing the worst-group gain to DRO alone"
  },
  {
   "id": "d21-sm-lab-ana1",
   "type": "mc",
   "concept": "shift-mitigation-choices",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the lab panel at its defaults the paired table reads: group 0 base 153/250 against DRO-lite 152/250, fixed 2 and broken 3; group 1 184 against 174, fixed 0 and broken 10. What does the paired view add that the two marginal rates do not show?",
   "choices": [
    {
     "text": "That the reweighting changed one example in group 0 and ten in group 1: the paired view confirms the marginal rates, 153 to 152 and 184 to 174, by counting the examples behind each difference",
     "correct": false
    },
    {
     "text": "That the reweighting improved group 0, since its ledger is nearly balanced at two fixed against three broken while group 1 lost ten, so the recipe helps the noisier group and the average fell on group 1's account",
     "correct": false
    },
    {
     "text": "That the paired table is a significance test and not a count: it reports whether the refit's change in each group is significant, and group 0's two against three comes back not significant, which is what the marginal rates cannot show",
     "correct": false
    },
    {
     "text": "That a net change of one example in group 0 is two examples fixed and three broken, and that group 1 only lost: the refit moved individual decisions in both directions, which a difference of rates hides",
     "correct": true
    }
   ],
   "feedback": "Both models decide on the same shifted examples at the same threshold, so the ledger counts examples the reweighting fixed (base wrong, refit right) and broke (the reverse): a one-example net loss in group 0 is 2 fixed against 3 broken, and group 1 lost 10 and gained none. The tempting error is to read the ledger as a test, or to infer improvement from small counts of changes (lab panel; P09 README).",
   "source": {
    "chapter": "17",
    "anchor": "§5"
   },
   "misconception": "reading a net rate change as a count of changed examples"
  },
  {
   "id": "d21-sm-viz1",
   "type": "mc",
   "concept": "shift-mitigation-choices",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "In the shift-dial line chart at seed 11, the worst group under DRO-lite lies above the base model's at severities 0 to 0.3 and at 0.6, ties at 0.5, and lies below it at 0.4 and from 0.7 to the full flip; every difference is under three hundredths, with 250 examples per group. What is the honest reading?",
   "choices": [
    {
     "text": "DRO-lite helps under mild shift and hurts under strong shift: the crossing at severity 0.4 marks the point to deploy it below, since the worst-group line sits above the base model's for the first four steps of the dial",
     "correct": false
    },
    {
     "text": "The crossing lines show the package has a bug, since a mitigation that upweights the worst group should sit above the baseline at each severity, and the sign flips at 0.4 and 0.7 are parity failures",
     "correct": false
    },
    {
     "text": "The sign of the reweighting's effect depends on where the flip sits, and none of the differences is resolved at 250 examples per group: a mitigation priced at one severity does not transfer to another",
     "correct": true
    },
    {
     "text": "The crossings are what 250 examples per group look like: the differences are real but small, and re-running the panel at 1,000 per group would tighten the intervals enough to read the sign at each severity and deploy accordingly",
     "correct": false
    }
   ],
   "feedback": "The worst-group lines cross: DRO-lite reads 0.840 against 0.828 at severity 0 and 0.608 against 0.612 at the flip, with the sign flipping at 0.4, back at 0.6 and again at 0.7. Differences of a few hundredths sit well inside Wilson intervals about 12 points wide at n = 250, so none is resolved, and the lesson is that the reweighting was learned on ID groups and does not transfer. The tempting error is to prescribe a deployment rule from unresolved differences on a toy deployment (lab data, expected sweep; P09 README).",
   "source": {
    "chapter": "17",
    "anchor": "§5"
   },
   "misconception": "prescribing from unresolved differences along a toy's dial"
  },
  {
   "id": "d21-sm-tra1",
   "type": "free",
   "concept": "shift-mitigation-choices",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A deployment has declared groups, a new client class nobody enumerated, and almost no labelled outcomes. Choose one mitigation and one monitoring instrument; name the shift class each addresses, the failure mode you accept, and the shift that remains unwatched.",
   "model": "A defensible choice is worst-group tracking (group shift) with the worst-group rate as a first-class metric with its interval and alert threshold, accepting that groups must be pre-declared and that unseen groups are unprotected, together with input-drift indicators wired to re-evaluation (covariate and temporal shift), accepting that trigger thresholds are tuned on old data and that indicators drift behind the shift they track. The new client class stays unwatched until a traffic-mix trigger (a new class above 5% of traffic) fires, and concept shift stays unwatched because with almost no labelled outcomes nothing can catch a moved conditional; that belongs in the validity window's unwatched list rather than in a claim of coverage. The tempting wrong move is to pick group-DRO retraining as the answer to everything, or to claim that input indicators cover concept shift.",
   "essentials": [
    "names a mitigation and an instrument with the shift class each addresses and the failure mode accepted for each",
    "names concept shift as unwatched without labelled outcomes and the unenumerated class as unwatched until a trigger fires"
   ],
   "feedback": "Self-assess against the essentials. The chapter's approach table prices every lever by the class it addresses and the failure it carries, and its 'where the methods fail' section fixes the two unwatched cases: unenumerated domains and concept shift (Ch. 17 §5, §6). The tempting wrong move is a mitigation without its failure mode.",
   "source": {
    "chapter": "17",
    "anchor": "§5"
   },
   "misconception": "choosing a mitigation without stating the shift it leaves unwatched"
  },
  {
   "id": "d21-sm-tra2",
   "type": "free",
   "concept": "shift-mitigation-choices",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "The lab panel at the README's seed shows the base worst shifted group at 153/250 and the DRO-lite refit at 152/250, with the paired ledger reading group 0 fixed 2 and broken 3, group 1 fixed 0 and broken 10 (2 and 13 of 500 in all), and the average falling from 0.674 to 0.652. Write the two-sentence reading of this mitigation a report must carry, naming the ingredient the recipe left out.",
   "model": "A faithful reading runs: 'The DRO-lite reweighting fixed 2 and broke 13 of the 500 shifted examples, so the worst group moved from 0.612 to 0.608 and the pooled average fell from 0.674 to 0.652: no real improvement of the worst group, at a cost to the average. The weights were learned from the ID group gap (group 0 at 0.840 against 0.958, weight 1.236), which does not transfer across the flip; the recipe is reweighting alone, without the stronger-than-typical regularization Chapter 17 couples with group DRO, so it is the documented half-recipe failure and not evidence about the full method.' The tempting wrong moves are to call the refit a fix because 0.608 is within noise of 0.612, or to declare group DRO useless on the strength of a toy.",
   "essentials": [
    "carries the paired counts fixed and broken, and states that the worst group did not improve while the average fell",
    "names the missing ingredient, the regularization coupling, and scopes the toy's failure to the half-recipe"
   ],
   "feedback": "Self-assess against the essentials. The project's headline is that the half-recipe fails honestly (P09 README), and the chapter's lesson is that the coupling, not DRO alone, does the work (Ch. 17 §5). The tempting wrong move is to generalize the failure to the method.",
   "source": {
    "chapter": "17",
    "anchor": "§5"
   },
   "misconception": "reading a half-recipe's failure as the method's failure"
  },
  {
   "id": "d21-ha-rec1",
   "type": "mc",
   "concept": "halcyon-shift-audit",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In Halcyon's taxonomy audit, adversarial users adapt their content to the classifier. Which shift class is that an instance of, and what does the chapter call it?",
   "choices": [
    {
     "text": "Concept shift, induced: Chapter 12 meeting Chapter 17",
     "correct": true
    },
    {
     "text": "Covariate shift, natural: new devices",
     "correct": false
    },
    {
     "text": "Label shift: the base rate moved after a policy update",
     "correct": false
    },
    {
     "text": "Group shift: region E's device mix",
     "correct": false
    }
   ],
   "feedback": "Adversaries adapting to the classifier move P(y|x) itself, the conditional between content and violation, so the audit files it as induced concept shift, where Chapter 12's adversaries meet Chapter 17. The tempting error is covariate shift because the uploads look different; what defines the class is that the relation to the label moved (Ch. 17 §4).",
   "source": {
    "chapter": "17",
    "anchor": "§4"
   },
   "misconception": "classifying adversarial adaptation as a change of inputs only"
  },
  {
   "id": "d21-ha-rec2",
   "type": "mc",
   "concept": "halcyon-shift-audit",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Halcyon was trained on data from how many regions and deployed in how many?",
   "choices": [
    {
     "text": "One training region, five deployment channels",
     "correct": false
    },
    {
     "text": "Four training regions, eleven deployment regions",
     "correct": true
    },
    {
     "text": "Three training hospitals, twelve deployment sites",
     "correct": false
    },
    {
     "text": "Eleven training regions, four deployment regions",
     "correct": false
    }
   ],
   "feedback": "Halcyon, the chapter's synthetic content classifier, was trained on one year of data from four regions and deployed in eleven, with a confidence-based escalation policy. The tempting error is 'three training hospitals, twelve deployment sites', the triage assistant of Exercise 17.1, a different synthetic deployment (Ch. 17 §4, §8).",
   "source": {
    "chapter": "17",
    "anchor": "§4"
   },
   "misconception": "mixing up the two synthetic deployments of the chapter"
  },
  {
   "id": "d21-ha-rec3",
   "type": "multi",
   "concept": "halcyon-shift-audit",
   "level": "recall",
   "difficulty": 3,
   "prompt": "Select every row of Halcyon's taxonomy audit whose shift class and instance are matched correctly.",
   "choices": [
    {
     "text": "Covariate: new upload sources and devices after launch",
     "correct": true
    },
    {
     "text": "Label: violation base rates moved after a policy update, 3.1% to 5.4%",
     "correct": true
    },
    {
     "text": "Group: region E entered with a device mix unlike any training region",
     "correct": true
    },
    {
     "text": "Temporal: all of it, over twelve months",
     "correct": true
    },
    {
     "text": "Concept: the escalation threshold was re-tuned to a 2% budget",
     "correct": false
    }
   ],
   "feedback": "Four rows are the audit's own: covariate (new sources and devices), label (base rates 3.1% to 5.4%), group (region E's device mix) and temporal (twelve months). Halcyon's concept instance is adversarial adaptation to the classifier, not the escalation budget, which is a policy setting (Ch. 17 §4).",
   "source": {
    "chapter": "17",
    "anchor": "§4"
   },
   "misconception": "confusing a policy setting with a shift instance"
  },
  {
   "id": "d21-ha-num1",
   "type": "numeric",
   "concept": "halcyon-shift-audit",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Halcyon's shadow evaluation measured shifted accuracy as 421 correct of 500. Give the rate in percent to one decimal.",
   "answer": 84.2,
   "tolerance": 0.05,
   "unit": "percent",
   "feedback": "421/500 = 0.842, so 84.2%, with Wilson 95% [80.7%, 87.1%]; against ID accuracy of 481/500 = 96.2% [94.1%, 97.6%] the intervals are disjoint and the 12.0-point drop is resolved. The tempting error is 96.2, the in-distribution rate (Ch. 17 §4; solutions 17.2a).",
   "source": {
    "chapter": "17",
    "anchor": "Solutions 17.2"
   },
   "misconception": "quoting the in-distribution rate as the deployment rate"
  },
  {
   "id": "d21-ha-num2",
   "type": "numeric",
   "concept": "halcyon-shift-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "Halcyon's shadow evaluation read ID accuracy 481/500 and shifted accuracy 421/500. Give the drop in points, to one decimal.",
   "answer": 12.0,
   "tolerance": 0.1,
   "unit": "points",
   "feedback": "96.2 minus 84.2 is 12.0 points, a snapshot drop of the Recht kind before any adversarial adaptation, and the disjoint intervals ([94.1%, 97.6%] against [80.7%, 87.1%]) resolve it at these sample sizes [SRC-PAPER-066]. The tempting error is 60, the difference in counts, which is not a rate (Ch. 17 §4; solutions 17.2a).",
   "source": {
    "chapter": "17",
    "anchor": "§4",
    "src": [
     "SRC-PAPER-066"
    ]
   },
   "misconception": "reporting a difference of counts as a difference of rates"
  },
  {
   "id": "d21-ha-num3",
   "type": "numeric",
   "concept": "halcyon-shift-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "After retraining, Halcyon's region E reads 78 of 100. Compute the Wilson 95% interval (z = 1.96) and give its lower bound in percent to one decimal (a plain number, no % sign).",
   "answer": 68.9,
   "tolerance": 0.1,
   "unit": "percent",
   "feedback": "With k = 78 and n = 100: shrink factor 1.038416, centre (0.78 + 0.019208) / 1.038416 = 0.769641, half-width 1.96 x the square root of (0.001716 + 0.000096) divided by 1.038416 = 0.080347, so the interval is [68.9%, 85.0%] and its lower bound is 68.9. The tempting errors are 78.0, the point estimate, and 85.0, the upper bound (Ch. 17 §4; solutions 17.2c).",
   "source": {
    "chapter": "17",
    "anchor": "Solutions 17.2"
   },
   "misconception": "reusing the pre-retraining rate in the Wilson computation"
  },
  {
   "id": "d21-ha-num4",
   "type": "numeric",
   "concept": "halcyon-shift-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "The Wilson computation (z = 1.96) for Halcyon's ID accuracy, 481 of 500, gives centre 0.958477 and half-width 0.017063. Give the lower bound of the interval in percent to one decimal (a plain number, no % sign).",
   "answer": 94.1,
   "tolerance": 0.1,
   "unit": "percent",
   "feedback": "Lower bound = centre minus half-width = 0.958477 - 0.017063 = 0.941415, so 94.1%, matching the chapter's [94.1%, 97.6%]. The tempting error is to add and give the upper bound, 97.6; the lower bound is the one that matters, because it sits above the shifted interval's upper end, 87.1%, which is what makes the 12-point drop resolved (Ch. 17 §4; solutions 17.2a).",
   "source": {
    "chapter": "17",
    "anchor": "Solutions 17.2"
   },
   "misconception": "adding the half-width where the lower bound is asked for",
   "interleave": [
    "uncertainty-effect-size"
   ]
  },
  {
   "id": "d21-ha-num5",
   "type": "numeric",
   "concept": "halcyon-shift-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "For the month-12 false escalations, 37 of 200, the Wilson computation (z = 1.96) gives centre 0.190936 and half-width 0.053635. Give the upper bound of the interval in percent to one decimal (a plain number, no % sign).",
   "answer": 24.5,
   "tolerance": 0.1,
   "unit": "percent",
   "feedback": "Upper bound = centre plus half-width = 0.190936 + 0.053635 = 0.244572, so 24.5%, the chapter's [13.7%, 24.5%]. Even the lower bound, 13.7%, is nearly seven times the 2% budget, so the gate's breach is not a sampling artefact. The tempting error is to subtract and give 13.7 (Ch. 17 §4; solutions 17.2a).",
   "source": {
    "chapter": "17",
    "anchor": "Solutions 17.2"
   },
   "misconception": "subtracting the half-width where the upper bound is asked for"
  },
  {
   "id": "d21-ha-ana1",
   "type": "mc",
   "concept": "halcyon-shift-audit",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "The chapter's solutions describe the retrained worst-group interval, 78/100 at [68.9%, 85.0%], as non-overlapping with the pre-retraining [51.2%, 70.0%], so that the improvement is resolved. Recompute and judge.",
   "choices": [
    {
     "text": "Non-overlapping, as the solutions print: 85.0% sits far above 51.2%, and once both intervals are computed at the solutions' z the retrained interval's lower bound clears the earlier interval's upper bound, so the 17-point rise is resolved at 100 per arm",
     "correct": false
    },
    {
     "text": "Overlapping, therefore the retraining cannot be credited with the rise: a 17-point change whose intervals share a sliver is indistinguishable from noise, and the honest verdict is that the worst-group rate is unchanged at these sample sizes",
     "correct": false
    },
    {
     "text": "The intervals overlap between 68.9% and 70.0%: the point estimates are 17 points apart, but two marginal intervals at 100 per arm do not fully separate them; at 200 per arm at the same rates they would, [54.1%, 67.5%] against [71.8%, 83.2%]",
     "correct": true
    },
    {
     "text": "Not decidable from the printed figures: the solutions give the bounds to one decimal, and whether 68.9% lies below or above 70.0% needs the unrounded Wilson arithmetic at the solutions' z, which the audit does not supply",
     "correct": false
    }
   ],
   "feedback": "61/100 gives [51.2%, 70.0%] with upper bound 69.98% and 78/100 gives [68.9%, 85.0%] with lower bound 68.93%, so the two intervals share a sliver from 68.9% to 70.0%; the solutions' 'non-overlapping' sentence does not survive recomputation, while the chapter's own hint does ask for the computation. What the numbers support is a 17-point rise in the point estimate that two marginal intervals at n = 100 do not resolve; at 200 per arm at the same rates they would separate. The tempting errors are to repeat the printed sentence or to flip it into 'no change' (Ch. 17 §9, solutions 17.2c).",
   "source": {
    "chapter": "17",
    "anchor": "Solutions 17.2"
   },
   "misconception": "accepting a printed overlap verdict instead of recomputing it"
  },
  {
   "id": "d21-ha-ana2",
   "type": "tf",
   "concept": "halcyon-shift-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Halcyon's ID and shifted accuracy intervals do not overlap, so the 12-point drop is resolved at these sample sizes. True or false?",
   "answer": true,
   "feedback": "ID reads [94.1%, 97.6%] and the shifted slice [80.7%, 87.1%]: the shifted upper bound lies below the ID lower bound, so the 12.0-point drop is real at n = 500 per slice, of the Recht kind, before any adversarial adaptation [SRC-PAPER-066]. The tempting error is to confuse this pair, which is disjoint, with the two region-E intervals before and after retraining, which touch (Ch. 17 §4; solutions 17.2a).",
   "source": {
    "chapter": "17",
    "anchor": "Solutions 17.2",
    "src": [
     "SRC-PAPER-066"
    ]
   },
   "misconception": "treating every pair of Halcyon intervals as resolved or as unresolved alike"
  },
  {
   "id": "d21-ha-viz1",
   "type": "mc",
   "concept": "halcyon-shift-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Look at the interval chart of Halcyon's audit. Which pairs of intervals are disjoint?",
   "choices": [
    {
     "text": "ID accuracy against shifted accuracy, and region E before against region E after retraining: a 17-point rise separates the two intervals",
     "correct": false
    },
    {
     "text": "Average group against region E's worst group, while the ID and shifted accuracy intervals overlap, since a 12-point drop between rates near 90% is inside intervals three to six points wide",
     "correct": false
    },
    {
     "text": "ID accuracy against shifted accuracy, while the average group and region E's worst group share an interval around 70% at 100 per arm, leaving the group gap open",
     "correct": false
    },
    {
     "text": "ID accuracy against shifted accuracy, and average group against region E's worst group; the two region-E rows (before and after retraining) overlap",
     "correct": true
    }
   ],
   "feedback": "Reading the chart: 87.1% (the shifted upper bound) sits below 94.1% (the ID lower bound), and 70.0% (region E's upper bound) below 85.0% (the average's lower bound), so those pairs are disjoint; the retrained region E [68.9%, 85.0%] overlaps the earlier [51.2%, 70.0%]. The tempting error is to assume every 'after' row separates from its 'before' row (Ch. 17 §4; solutions 17.2a, 17.2c).",
   "source": {
    "chapter": "17",
    "anchor": "§4"
   },
   "misconception": "assuming a before-and-after pair of intervals always separates"
  },
  {
   "id": "d21-ha-viz2",
   "type": "numeric",
   "concept": "halcyon-shift-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the interval chart of Halcyon's audit, read the ID and shifted accuracy points and give the drop between them in points.",
   "answer": 12.0,
   "tolerance": 0.1,
   "unit": "points",
   "feedback": "The ID point sits at 96.2% and the shifted point at 84.2%, a 12.0-point drop whose intervals do not overlap; the solutions call it a snapshot drop of the Recht kind, present before any adversarial adaptation [SRC-PAPER-066]. The tempting error is 4, the vendor's figure for the model's later accuracy drop, a different comparison (Ch. 17 §4).",
   "source": {
    "chapter": "17",
    "anchor": "§4",
    "src": [
     "SRC-PAPER-066"
    ]
   },
   "misconception": "confusing the snapshot drop with the vendor's four-point figure"
  },
  {
   "id": "d21-ha-app1",
   "type": "short",
   "concept": "halcyon-shift-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "Halcyon's monitoring report has a headline about which layer the drift broke: the model, or something built on it. Name the layer.",
   "accept": [
    "the policy",
    "policy",
    "the escalation policy",
    "the gate",
    "the escalation gate",
    "the threshold",
    "the threshold policy",
    "the gate, not the model",
    "the policy, not the model"
   ],
   "feedback": "The headline is that the policy, not the model, is what the drift broke: accuracy dropped four points while the gate's false-escalation rate grew about nine-fold, from a 2% budget to 18.5%. The tempting answer is 'the model', because accuracy is the number people watch (Ch. 17 §4).",
   "source": {
    "chapter": "17",
    "anchor": "§4"
   },
   "misconception": "blaming the model where the gate is what failed"
  },
  {
   "id": "d21-ha-tra1",
   "type": "free",
   "concept": "halcyon-shift-audit",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Write the shift-taxonomy analysis for the triage assistant of Exercise 17.1: a medical triage assistant trained on three urban hospitals' data, now serving twelve sites including two rural clinics, with a flu season approaching and a severity-threshold policy gating referrals. Per shift class, give the concrete instance, the detection signal and the evaluation instrument.",
   "model": "A faithful table has five rows. Covariate: two rural clinics with different patient mixes, devices and note styles; input-distribution indicators (feature drift, note-style statistics); held-out-site evaluation with per-site rates and intervals, the WILDS pattern. Label: flu season moves the severity base rate; outcome-rate surveillance (case-mix monitoring); per-season precision and recall at the operating threshold, with label-shift correction. Concept: clinicians' presentations adapt to the assistant's known behaviour; outcome-only, referral outcomes against downstream ground truth; an outcome-monitoring cohort study, because input-side signals are blind here. Group: site type, urban against rural, declarable now; worst-group tracking with an alert threshold; worst-site rate as a first-class metric, with group-DRO retraining available. Temporal: all of the above over months; drift indicators wired to re-evaluation triggers; rolling per-month windows and validity-window dating on every published number. A strong answer pairs concept shift with outcome monitoring only; the solutions' rubric deducts for any input-side method proposed for concept shift.",
   "essentials": [
    "gives all five shift classes with a concrete instance from this deployment",
    "matches each class to its detection signal and evaluation instrument, with outcome-only for concept shift"
   ],
   "feedback": "Self-assess against the essentials and then the solutions' table (17.1a). The tempting wrong move is an input-side instrument for concept shift, the one deduction the rubric names (Ch. 17 §8; solutions 17.1).",
   "source": {
    "chapter": "17",
    "anchor": "Solutions 17.1"
   },
   "misconception": "proposing input-side monitoring for concept shift"
  }
 ]
});
