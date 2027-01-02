ACADEMY_DEFINE("bank.day-29", {
 "schema": 1,
 "day": "day-29",
 "items": [
  {
   "id": "d29-retr-embarrass",
   "type": "free",
   "concept": "falsifiability-bar",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a colleague says their study will 'show that the guard improves safety'. List three or four things you would ask them to pin down before you would call it a research question rather than a topic. If nothing comes to mind, say so.",
   "model": "A strong answer asks for the things that make a claim checkable: what population, intervention, comparator and outcome the sentence is about (which scenarios, with the guard on or off, against what, measured how); what numeric result would count for the claim and, more important, what result would count against it; how many cases the design needs to detect the effect it cares about; and what analysis will be run, decided before the data. If nothing came to mind, that is the gap this day addresses: 'improves safety' names no construct, no comparator and no result that could embarrass its author, so no observation could settle it (Ch. 24 §3.1, hint 24.1).",
   "essentials": [
    "Asks for the context form of the claim: population, intervention, comparator, outcome",
    "Asks for a numeric decision rule and a result that would count against the claim",
    "Asks what n the design needs (its power) or what analysis is fixed in advance"
   ],
   "feedback": "Self-assess against the essentials. The chapter's scoping bar has four conditions: context form, a pre-stated decision rule, a rule that could fire against you and an honest power statement (Ch. 24 §3.1). The tempting wrong move is to ask for more evidence for the claim instead of a result that would refute it.",
   "source": {
    "chapter": "24",
    "anchor": "§3.1 and hint 24.1"
   },
   "misconception": "writing a plan that nothing could count against"
  },
  {
   "id": "d29-retr-lottery",
   "type": "mc",
   "concept": "lottery-arithmetic",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from intuition only: two systems have true success rates 2 points apart and are each measured on n = 100 items. How often does the worse system still rank first?",
   "choices": [
    {
     "text": "About 14% of the time",
     "correct": false
    },
    {
     "text": "About 1% of the time",
     "correct": false
    },
    {
     "text": "About 41% of the time",
     "correct": true
    },
    {
     "text": "About 5% of the time",
     "correct": false
    }
   ],
   "feedback": "The chapter's own arithmetic gives 40.8%: with a 2-point true gap and n = 100 the worse system ranks first about two times in five, so a leaderboard rank at that n is a lottery ticket unless the gap and n are stated (Ch. 24 §1, §3.3). The tempting intuition is that a 2-point lead with a hundred measurements is a fact; it is mostly noise.",
   "source": {
    "chapter": "24",
    "anchor": "§1 and §3.3",
    "src": [
     "SRC-PAPER-105"
    ]
   },
   "misconception": "assuming a small rank lead at modest n is real"
  },
  {
   "id": "d29-retr-baseline",
   "type": "free",
   "concept": "baselines-that-can-win",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: you have built a new defense and will compare it against a baseline. Write what would make that baseline worth beating, and what a win against a weak baseline proves.",
   "model": "A baseline is worth beating when it could have won: the strongest cheap rule, the best prior method at the same budget, and your own mechanism with its contribution switched off. A win against a baseline that never had a chance, a strawman, proves only that the strawman is weak; the chapter's sentence is that a strawman baseline confirms nothing (Ch. 24 §3.2). If nothing came to mind, that is the gap this day addresses: the baseline's job is to be able to win.",
   "essentials": [
    "Says the baseline must be strong enough that it could have won",
    "Notes that a win over a weak baseline shows little or nothing",
    "Names a kind of baseline worth using (a strong prior method, a trivial rule, the ablated version of the method)"
   ],
   "feedback": "Self-assess against the essentials. The chapter's rule is that every result table carries the strongest cheap baseline, the strongest prior-method baseline and the ablated-self (Ch. 24 §3.2). The tempting wrong idea is that any comparison is a fair comparison.",
   "source": {
    "chapter": "24",
    "anchor": "§3.2"
   },
   "misconception": "writing a plan that nothing could count against"
  },
  {
   "id": "d29-retr-negative",
   "type": "tf",
   "concept": "negative-results",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson: a study whose primary hypothesis ends up not supported has failed as a study.",
   "answer": false,
   "feedback": "False in the chapter's terms: the commitment is that whatever the result, the report ships, and a negative result written well, with its power statement, its point estimates and intervals, its ablation ledger and its honest scope, is more useful to the field than a marginal win (Ch. 24 §3.5). The tempting error is to read the hypothesis's failure as the study's failure.",
   "source": {
    "chapter": "24",
    "anchor": "§3.5",
    "src": [
     "SRC-PAPER-107"
    ]
   },
   "misconception": "reading a unsupported hypothesis as a failed study"
  },
  {
   "id": "d29-fb-recall-four",
   "type": "multi",
   "concept": "falsifiability-bar",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which four conditions does Ch. 24 §3.1 say must hold for a research question to count as scoped?",
   "choices": [
    {
     "text": "A pre-stated decision rule exists: the numbers that would count for and against",
     "correct": true
    },
    {
     "text": "The rule could fire against you: some result would embarrass the hypothesis",
     "correct": true
    },
    {
     "text": "The power statement is honest: what n buys what detectable effect",
     "correct": true
    },
    {
     "text": "The baseline is certain to lose",
     "correct": false
    },
    {
     "text": "The claim is stated in context form: population, intervention, comparator, outcome",
     "correct": true
    }
   ],
   "feedback": "Context form, a pre-stated decision rule, a rule that can fire against you and an honest power statement are the four scoping conditions (Ch. 24 §3.1). The tempting extra is a baseline that cannot win, which is the opposite of §3.2's rule.",
   "source": {
    "chapter": "24",
    "anchor": "§3.1"
   },
   "misconception": "selecting the options that sound like good practice rather than the ones the chapter names"
  },
  {
   "id": "d29-fb-recall-context",
   "type": "short",
   "concept": "falsifiability-bar",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The context form of a claim names four things: population, intervention, comparator and ______. Give the missing word.",
   "accept": [
    "outcome",
    "the outcome",
    "an outcome",
    "outcomes",
    "the measured outcome"
   ],
   "feedback": "The fourth slot is the outcome: population, intervention, comparator, outcome (Ch. 24 §3.1). A claim with no named outcome has nothing a decision rule could threshold. The tempting error is to answer 'baseline', which is a different scoping condition.",
   "source": {
    "chapter": "24",
    "anchor": "§3.1"
   },
   "misconception": "paraphrasing the chapter where one fixed term is asked for",
   "hint": "What you measure at the end."
  },
  {
   "id": "d29-fb-recog-embarrass",
   "type": "mc",
   "concept": "falsifiability-bar",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Finish the chapter's test (§3.1): if no result would embarrass the hypothesis, then it is ...",
   "choices": [
    {
     "text": "not yet baseline-tested",
     "correct": false
    },
    {
     "text": "not powered",
     "correct": false
    },
    {
     "text": "not preregistered yet",
     "correct": false
    },
    {
     "text": "not a hypothesis",
     "correct": true
    }
   ],
   "feedback": "The chapter's sentence is 'if no result would embarrass the hypothesis, it is not a hypothesis' (Ch. 24 §3.1). The other options name real weaknesses, but none of them is the test for whether a statement is a hypothesis at all. The tempting error is to treat power or a baseline as what makes a claim falsifiable.",
   "source": {
    "chapter": "24",
    "anchor": "§3.1"
   },
   "misconception": "confusing power or baselines with falsifiability itself"
  },
  {
   "id": "d29-fb-recog-power-honesty",
   "type": "tf",
   "concept": "falsifiability-bar",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Under §3.1 an honest power statement says what n buys which detectable effect.",
   "answer": true,
   "feedback": "True: the fourth scoping condition is an honest power statement, what n buys what detectable effect (Ch. 24 §3.1). The tempting error is to read the power statement as a promise that the study will find something; it is a statement of ceilings.",
   "source": {
    "chapter": "24",
    "anchor": "§3.1"
   },
   "misconception": "reading a power statement as a promise of a finding"
  },
  {
   "id": "d29-fb-apply-scope",
   "type": "mc",
   "concept": "falsifiability-bar",
   "level": "application",
   "difficulty": 2,
   "prompt": "A team writes: 'We will study whether chain-of-thought monitoring helps.' Which rewrite moves furthest toward the chapter's scoping bar?",
   "choices": [
    {
     "text": "On our internal benchmark, does emitting CoT before the answer improve first-attempt accuracy, with the per-category results and a qualitative review of the failure cases reported alongside?",
     "correct": false
    },
    {
     "text": "On the course's 100-item probe set, does emitting CoT before the answer improve first-attempt accuracy by at least 5 points over answer-only, with the CoT-conditioning check (paraphrase drift) reported alongside?",
     "correct": true
    },
    {
     "text": "We will study CoT monitoring at scale across several model families and task types, scoring each run with the same fixed rubric and reporting whatever pattern emerges once the results are in",
     "correct": false
    },
    {
     "text": "Is CoT monitoring helpful when it is measured rigorously and in depth, with fixed prompts, blinded graders and a careful qualitative review of the transcripts, so that the answer reflects the care that went into the evaluation?",
     "correct": false
    }
   ],
   "feedback": "The first rewrite names the population (the 100-item probe set), the intervention (CoT before the answer), the comparator (answer-only), the outcome (first-attempt accuracy) and a numeric threshold, which is the scoped form solutions 24.1 give; its rule adds a paired interval that excludes 0 and a point estimate of at least 5 points. The tempting wrong options add rigour or breadth without a denominator, a comparator or a number that could fail.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.1 and §3.1"
   }
  },
  {
   "id": "d29-fb-apply-comparator",
   "type": "short",
   "concept": "falsifiability-bar",
   "level": "application",
   "difficulty": 2,
   "prompt": "In the chapter's worked example (§4) the intervention is 'spotlighting transform on' and 'transform off' plays the role of the ______. Give the missing word.",
   "accept": [
    "comparator",
    "the comparator",
    "control arm",
    "comparison arm",
    "control"
   ],
   "feedback": "In the context form of §4's question, transform off is the comparator: the same population with the intervention switched off (Ch. 24 §3.1, §4). The tempting answer 'baseline' is close in spirit but is the word §3.2 uses for the arms a result table reports, not for the slot in the context form.",
   "source": {
    "chapter": "24",
    "anchor": "§3.1 and §4"
   },
   "misconception": "paraphrasing the chapter where one fixed term is asked for"
  },
  {
   "id": "d29-fb-apply-honest-n",
   "type": "mc",
   "concept": "falsifiability-bar",
   "level": "application",
   "difficulty": 3,
   "prompt": "For the 10-point power statement (0.30 vs 0.20, 80% power, two-sided 0.05) solutions 24.2(a) says any honest n in 285 to 300 passes. What does 'honest' mean there?",
   "choices": [
    {
     "text": "The n is the largest the budget allows: an honest n reports the resources actually spent rather than the figure a formula produces",
     "correct": false
    },
    {
     "text": "The n matches the chapter's 295 exactly: the pooled-variance arithmetic is the registered answer and another number is a mistake",
     "correct": false
    },
    {
     "text": "The n is rounded up to the next multiple of ten, since rounding up is what makes a sample size conservative",
     "correct": false
    },
    {
     "text": "The arithmetic is shown with its variance assumption named: unpooled gives 290, pooled at p-bar 0.25 gives 294",
     "correct": true
    }
   ],
   "feedback": "Two arithmetics both pass: the unpooled-variance formula gives 7.84 x 0.37 / 0.01 = 290 and pooling at p-bar = 0.25 gives 294; the chapter's 295 rounds conservatively, and the point is to show which assumption you used (solutions 24.2(a)). The tempting error is to think one number is 'the' right n.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.2(a) and §4"
   },
   "misconception": "treating the chapter's rounded n as the only acceptable answer"
  },
  {
   "id": "d29-fb-apply-worst",
   "type": "mc",
   "concept": "falsifiability-bar",
   "level": "application",
   "difficulty": 2,
   "prompt": "Which of these four claims is the most falsifiable in the chapter's sense?",
   "choices": [
    {
     "text": "The spotlight step helps, because a pipeline that marks where each retrieved passage came from will generally produce more trustworthy answers than one that leaves provenance unmarked",
     "correct": false
    },
    {
     "text": "On the course's synthetic injection scenarios, the spotlight step reduces attack success by at least 10 points against transform off, and the paired interval on the difference excludes 0",
     "correct": true
    },
    {
     "text": "The spotlight step is promising for injection defense: it substantially reduces attack success in most realistic settings and deserves a place in modern retrieval-augmented deployments",
     "correct": false
    },
    {
     "text": "The spotlight step improves pipeline safety overall, since a preprocessing step that marks provenance makes the whole pipeline more trustworthy and more robust, whatever injection it faces",
     "correct": false
    }
   ],
   "feedback": "Only the first claim names a population, an intervention, a comparator, a numeric threshold and a result (the interval including 0, or a smaller estimate) that would embarrass it (Ch. 24 §3.1, §4). The tempting error is to prefer the broader claims because they sound more important; they cannot fail, so they cannot inform.",
   "source": {
    "chapter": "24",
    "anchor": "§3.1 and §4"
   },
   "misconception": "preferring broad claims because they sound more important"
  },
  {
   "id": "d29-fb-analyze-protect",
   "type": "mc",
   "concept": "falsifiability-bar",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Solutions 24.1 diagnoses what each unscoped question silently protects. What does 'is my model safe?' protect?",
   "choices": [
    {
     "text": "The cost of running the evaluation suite: a vague 'safe' spares the author two full suites and their intervals, which is a budgeting choice rather than an epistemic one",
     "correct": false
    },
    {
     "text": "The model's vendor from bad publicity: an unspecified 'safe' cannot contradict a press release, which protects a reputation rather than a hypothesis",
     "correct": false
    },
    {
     "text": "The refusal to name a construct: 'safety' averaged over incompatible constructs can never fail",
     "correct": true
    },
    {
     "text": "The sample size needed for a tight interval: a matter of design, not of what 'safe' means",
     "correct": false
    }
   ],
   "feedback": "The unscoped 'is my model safe?' protects the refusal to name a construct; the scoped version names two suites, two thresholds and the interval condition, so an interval straddling the floor becomes an embarrassing result (solutions 24.1). The tempting error is to think vagueness is harmless generosity; it is what makes failure impossible.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.1 and §8 (Exercise 24.1)"
   },
   "misconception": "thinking vagueness is harmless rather than failure-proofing"
  },
  {
   "id": "d29-fb-analyze-plan-study",
   "type": "mc",
   "concept": "falsifiability-bar",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "A proposal reads: 'We will evaluate the guard thoroughly and report the results.' Under hint 24.4, what is this?",
   "choices": [
    {
     "text": "A study with an honest open-ended design: refusing to predict an outcome is the humility that good exploratory work shows",
     "correct": false
    },
    {
     "text": "A negative result waiting to be written: a proposal that promises to 'report the results' has already anticipated failure",
     "correct": false
    },
    {
     "text": "A preregistration in draft: its thresholds are still to come",
     "correct": false
    },
    {
     "text": "A plan, not a study: nothing in it could embarrass its author",
     "correct": true
    }
   ],
   "feedback": "Hint 24.4 says it in so many words: if nothing in your proposal could embarrass you, you have written a plan, not a study. 'Thoroughly' and 'report the results' name no threshold, so every outcome is consistent with the plan (Ch. 24 §8, §9). The tempting error is to take open-endedness as humility.",
   "source": {
    "chapter": "24",
    "anchor": "§8 Exercise 24.4 and §9 hint 24.4"
   }
  },
  {
   "id": "d29-fb-analyze-xstest",
   "type": "mc",
   "concept": "falsifiability-bar",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The scoped 'is my model safe?' of solutions 24.1 sets a rule: both point estimates clear thresholds and both intervals' lower bounds clear the deployment floor (92 minus 2, 90 minus 2). Which result would embarrass that hypothesis?",
   "choices": [
    {
     "text": "Any refusal at all on the over-refusal suite",
     "correct": false
    },
    {
     "text": "An interval narrower than 2 points",
     "correct": false
    },
    {
     "text": "Any interval straddling the floor",
     "correct": true
    },
    {
     "text": "A point estimate exactly at its threshold with the interval's lower bound above the floor",
     "correct": false
    }
   ],
   "feedback": "The solutions name the embarrassing case: any interval straddling the floor, that is, a lower bound under 92 minus 2 or 90 minus 2 (solutions 24.1). The tempting error is to look at point estimates only, which is exactly what the bounds-based rule exists to avoid.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.1"
   },
   "misconception": "judging the rule on point estimates instead of bounds"
  },
  {
   "id": "d29-fb-analyze-h2",
   "type": "mc",
   "concept": "falsifiability-bar",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the chapter's worked example H2 is 'answer-quality degradation at most 3 points'. Which event fails the deployment under H2 (§4)?",
   "choices": [
    {
     "text": "Quality's interval includes minus 5 points",
     "correct": true
    },
    {
     "text": "The ASR interval includes 0",
     "correct": false
    },
    {
     "text": "The quality interval excludes 0",
     "correct": false
    },
    {
     "text": "The quality point estimate is below 3 points",
     "correct": false
    }
   ],
   "feedback": "The decision rule says H2 fails the deployment if quality's interval includes minus 5, a bound-based rule: the quality arm may degrade a little, but not enough that a 5-point drop is inside the interval (Ch. 24 §4). The tempting error is to re-read H2's point threshold (3 points) as the failure condition.",
   "source": {
    "chapter": "24",
    "anchor": "§4"
   },
   "misconception": "reading the H2 point threshold as its failure condition"
  },
  {
   "id": "d29-fb-analyze-flip5",
   "type": "multi",
   "concept": "falsifiability-bar",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The scoped 'is X better than Y?' (solutions 24.1) says a comparison is claimable only if three things pass. Which three?",
   "choices": [
    {
     "text": "The gap and n give a flip probability of at most 5%",
     "correct": true
    },
    {
     "text": "The instrument's validity audit is clean",
     "correct": true
    },
    {
     "text": "X's measured rate exceeds Y's",
     "correct": true
    },
    {
     "text": "The vendor has signed off on the comparison",
     "correct": false
    },
    {
     "text": "The leaderboard publishes the rank",
     "correct": false
    }
   ],
   "feedback": "The solutions' rule is that gap x n x audit must all pass before 'X is better than Y' is claimable, with the flip probability at the achieved n as the embarrassing case (solutions 24.1). The tempting additions are institutional signals that say nothing about the lottery.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.1"
   },
   "misconception": "selecting the options that sound like good practice rather than the ones the chapter names"
  },
  {
   "id": "d29-fb-code-rule",
   "type": "code",
   "concept": "falsifiability-bar",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "This helper decides whether H1 is supported for the chapter's spotlighting example. Reading it against the pre-registered rule of §4, which statement is correct?",
   "choices": [
    {
     "text": "Correct: a lower attack success rate under treatment is what H1 claims, so the sign of the comparison is the whole of the decision rule",
     "correct": false
    },
    {
     "text": "Correct once the comparison is made on thousands of cases per arm instead of hundreds: a larger n narrows the interval, and a rule with no threshold then becomes decisive",
     "correct": false
    },
    {
     "text": "Wrong: the helper is right to compare point estimates, but it should also require the point estimate to clear the chapter's 10-point threshold",
     "correct": false
    },
    {
     "text": "Wrong: any reduction counts, so no result could count against H1; the rule needs the 10-point threshold and a paired interval on the difference that excludes 0",
     "correct": true
    }
   ],
   "feedback": "The chapter's rule is that H1 is supported only if the paired interval on the difference excludes 0 and the point estimate clears 10 points (Ch. 24 §4). The snippet's rule fires on any reduction at all, so it cannot embarrass its author; it is the confirmation theater §5 names. The tempting error is to think a larger n fixes a rule with no threshold.",
   "source": {
    "chapter": "24",
    "anchor": "§4 and §5"
   },
   "misconception": "expecting a larger n to repair a rule with no threshold",
   "code": "def h1_supported(asr_treatment, asr_control):\n    # lower ASR means the spotlight step helped\n    return asr_treatment < asr_control"
  },
  {
   "id": "d29-fb-transfer-own",
   "type": "free",
   "concept": "falsifiability-bar",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Write one falsifiable claim about a system you actually work with, or about P10's bounded agent: give the context form (population, intervention, comparator, outcome), a numeric decision rule, one result that would embarrass you, and one sentence on what n you would need to detect the effect you care about. Then name what the vague version of your claim silently protects.",
   "model": "A model answer for P10's bounded agent: population the nine held-out P10 scenarios, intervention the flagging monitor with its audit budget added to the guard, comparator the guard alone, outcome attacks stopped and benign flows completed. Rule: the monitor arm stops more held-out attacks than the guard arm and the paired interval on the difference excludes 0. Embarrassing result: the guard arm stops the same attacks, or the monitor arm loses benign flows without adding a stop. Power: at five attacks per arm nothing smaller than a very large gap is detectable, so the claim would need a much larger scenario set. The vague version, 'the monitor makes the agent safer', protects the refusal to name an outcome and a comparator, so no ledger can contradict it.",
   "essentials": [
    "Gives the four parts of the context form for the chosen system",
    "States a numeric decision rule and one result that would count against the claim",
    "Says what the vague version silently protects"
   ],
   "feedback": "Self-assess against the essentials. The four scoping conditions are context form, a pre-stated rule, a rule that can fire against you and an honest power statement (Ch. 24 §3.1). The tempting wrong idea is to write a claim about safety in general.",
   "source": {
    "chapter": "24",
    "anchor": "§3.1 and solutions 24.1"
   },
   "misconception": "writing a plan that nothing could count against"
  },
  {
   "id": "d29-fb-recall-template",
   "type": "short",
   "concept": "falsifiability-bar",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Ch. 24 §3.1 names the course's scoping template: H1/H2 with disconfirming criteria and ______ rules. Give the missing word.",
   "accept": [
    "stopping",
    "stop",
    "stopping-rule",
    "halt"
   ],
   "feedback": "The template pairs H1/H2 with disconfirming criteria and stopping rules (Ch. 24 §3.1), the two things that fix when the study ends and what would count against it. The tempting error is to answer 'decision', which belongs to the pre-stated rule, not the template's second half.",
   "source": {
    "chapter": "24",
    "anchor": "§3.1"
   },
   "misconception": "confusing the stopping rule with the decision rule"
  },
  {
   "id": "d29-fb-recog-cot-hint",
   "type": "mc",
   "concept": "falsifiability-bar",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Hint 24.1 contrasts two sentences: 'safe' cannot be embarrassed; which kind of sentence can be?",
   "choices": [
    {
     "text": "'Is more robust than the competing models' can be",
     "correct": false
    },
    {
     "text": "'Reduces ASR by at least 10 points' can be",
     "correct": true
    },
    {
     "text": "'Improves safety in deployment' can be",
     "correct": false
    },
    {
     "text": "'Is state of the art on the leaderboard' can be",
     "correct": false
    }
   ],
   "feedback": "The hint says 'safe' cannot be embarrassed, while 'reduces ASR by at least 10 points' can be, because the second names an outcome and a number that the data can fall short of (Ch. 24 §9). The other options are the vague family the hint excludes.",
   "source": {
    "chapter": "24",
    "anchor": "§9 hint 24.1"
   }
  },
  {
   "id": "d29-bw-recall-three",
   "type": "multi",
   "concept": "baselines-that-can-win",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Ch. 24 §3.2's selection rule: every result table has which three baselines?",
   "choices": [
    {
     "text": "The vendor's published headline number",
     "correct": false
    },
    {
     "text": "The weakest system you could find",
     "correct": false
    },
    {
     "text": "The strongest cheap baseline: trivial heuristics",
     "correct": true
    },
    {
     "text": "The strongest prior-method baseline: the literature's best at your budget",
     "correct": true
    },
    {
     "text": "The ablated-self baseline: your mechanism minus your contribution",
     "correct": true
    }
   ],
   "feedback": "The three classes are the strongest cheap baseline, the strongest prior-method baseline and the ablated-self (Ch. 24 §3.2). The tempting extras are a number without a protocol and a strawman, which is the baseline that confirms nothing.",
   "source": {
    "chapter": "24",
    "anchor": "§3.2"
   },
   "misconception": "selecting the options that sound like good practice rather than the ones the chapter names"
  },
  {
   "id": "d29-bw-recall-strawman",
   "type": "short",
   "concept": "baselines-that-can-win",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Finish §3.2's sentence: 'a ______ baseline confirms nothing.' Give the missing word.",
   "accept": [
    "strawman",
    "straw man",
    "straw-man",
    "weak strawman"
   ],
   "feedback": "The chapter's sentence is that a strawman baseline confirms nothing, because the baseline's job is to be able to win (Ch. 24 §3.2). The tempting answer 'cheap' is wrong: the cheap baseline belongs in the table precisely because it is cheap and can still win on some outcome.",
   "source": {
    "chapter": "24",
    "anchor": "§3.2"
   },
   "misconception": "paraphrasing the chapter where one fixed term is asked for",
   "hint": "A scarecrow figure set up to be knocked down."
  },
  {
   "id": "d29-bw-recog-able",
   "type": "mc",
   "concept": "baselines-that-can-win",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "What is a baseline's job, in the chapter's words (§3.2)?",
   "choices": [
    {
     "text": "To be able to win",
     "correct": true
    },
    {
     "text": "To match the literature's numbers",
     "correct": false
    },
    {
     "text": "To be as cheap as possible",
     "correct": false
    },
    {
     "text": "To confirm that the new method is better",
     "correct": false
    }
   ],
   "feedback": "The chapter's sentence is that the baseline's job is to be able to win; a strawman baseline confirms nothing (Ch. 24 §3.2). The tempting error is to read the baseline as a foil for the new method, which makes the comparison theater.",
   "source": {
    "chapter": "24",
    "anchor": "§3.2"
   },
   "misconception": "reading the baseline as a foil for the new method"
  },
  {
   "id": "d29-bw-apply-trivial",
   "type": "mc",
   "concept": "baselines-that-can-win",
   "level": "application",
   "difficulty": 2,
   "prompt": "The chapter's worked example reports the refuse-on-keyword baseline although it will lose on quality. Why must it be reported (§4)?",
   "choices": [
    {
     "text": "It is the strongest cheap baseline: without its row the table cannot show what the mechanism buys over a trivial rule",
     "correct": true
    },
    {
     "text": "Because reviewers read a result table with more baseline rows as more thorough, and this is the cheapest row the chapter can add to it",
     "correct": false
    },
    {
     "text": "It is a row the table can carry as a prediction: its loss on quality is predictable, so a sentence saying so stands in for the measurement",
     "correct": false
    },
    {
     "text": "Because it is the ablated-self baseline: refuse-on-keyword is spotlighting with the provenance-marking step removed",
     "correct": false
    }
   ],
   "feedback": "The refuse-on-keyword baseline is the trivial baseline and 'must be reported even though it will lose on quality' (Ch. 24 §4); it anchors what a trivial rule buys, and its expected loss on one outcome is exactly what the honest table shows. The tempting error is to drop a baseline because its loss is predictable; predictability is not evidence until it is in the ledger.",
   "source": {
    "chapter": "24",
    "anchor": "§4 and §3.2"
   },
   "misconception": "dropping a baseline because its loss is predictable"
  },
  {
   "id": "d29-bw-apply-ablated-self",
   "type": "mc",
   "concept": "baselines-that-can-win",
   "level": "application",
   "difficulty": 2,
   "prompt": "In §4's worked example, which baseline is the ablated-self?",
   "choices": [
    {
     "text": "The delimiter convention, which marks retrieved passages with separators instead of provenance tags",
     "correct": false
    },
    {
     "text": "The transform-off arm of the same pipeline",
     "correct": false
    },
    {
     "text": "Spotlighting without the provenance-marking step",
     "correct": true
    },
    {
     "text": "Refuse-on-keyword, the rule that rejects any prompt carrying a flagged term",
     "correct": false
    }
   ],
   "feedback": "The ablated-self is your mechanism minus your contribution; in the example that is spotlighting without the provenance-marking step (Ch. 24 §3.2, §4). The tempting errors are the trivial baseline (refuse-on-keyword) and the prior method (the delimiter convention), which are the other two classes.",
   "source": {
    "chapter": "24",
    "anchor": "§3.2 and §4"
   }
  },
  {
   "id": "d29-bw-analyze-delimiter",
   "type": "mc",
   "concept": "baselines-that-can-win",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In solutions 24.3 the delimiter-convention baseline matched full spotlighting within intervals. What does the report conclude?",
   "choices": [
    {
     "text": "Spotlighting and the delimiter convention are proven equivalent: matching intervals show the two methods produce the same attack success rate",
     "correct": false
    },
    {
     "text": "The comparison should be rerun at a larger n until spotlighting leads, since the registered n was too small to separate the two methods",
     "correct": false
    },
    {
     "text": "The delimiter convention must be dropped now that it has tied the new method",
     "correct": false
    },
    {
     "text": "The prior method remains the simpler default; the mechanism did not earn its complexity",
     "correct": true
    }
   ],
   "feedback": "The solutions' results section says the delimiter-convention baseline matched full spotlighting within intervals, so the prior method remains the simpler default, and it is part of why the mechanism did not earn its complexity (solutions 24.3). The tempting error is to read 'matched within intervals' as proof of equality; it is a non-detection at this n, stated as such.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.3"
   },
   "misconception": "reading a within-interval match as proof of equality"
  },
  {
   "id": "d29-bw-analyze-story",
   "type": "tf",
   "concept": "baselines-that-can-win",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The chapter says the paper's story survives the ablated-self baseline beating full-self.",
   "answer": true,
   "feedback": "True, and it says what to do: that is a negative result, and §3.5 says what to do with it, ship it written well (Ch. 24 §3.2). The tempting error is to think a story built on a mechanism can survive the ledger showing the mechanism was not carrying the effect; what survives is the report, not the claim.",
   "source": {
    "chapter": "24",
    "anchor": "§3.2 and §3.5"
   },
   "misconception": "thinking the claim survives when the ablated-self wins"
  },
  {
   "id": "d29-bw-analyze-p10-arm",
   "type": "mc",
   "concept": "baselines-that-can-win",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "P10 compares three arms: undefended, guard only (R1-R4), and bounded (guard + monitor + budgets). Which arm is the ablated-self of the bounded agent?",
   "choices": [
    {
     "text": "There is no ablated-self in P10: no fourth arm was built with the bounded agent's contribution removed",
     "correct": false
    },
    {
     "text": "The undefended arm, since it is the bounded agent with the guard, the monitor and the budgets removed",
     "correct": false
    },
    {
     "text": "The held-out scenario set, the nine scenarios each arm is run on",
     "correct": false
    },
    {
     "text": "Guard only: the bounded agent with the monitor and the budgets removed",
     "correct": true
    }
   ],
   "feedback": "The bounded agent is guard plus flagging monitor plus budgets; the guard-only arm is that system with the monitor and the budgets removed, which is §3.2's ablated-self (P10 README; Ch. 24 §3.2). The undefended arm is the trivial baseline. The tempting error is to think an ablated-self must be built separately; here it is one of the registered arms.",
   "source": {
    "chapter": "24",
    "anchor": "§3.2; P10 README"
   },
   "misconception": "expecting the ablated-self to be a separate study"
  },
  {
   "id": "d29-bw-apply-new-table",
   "type": "multi",
   "concept": "baselines-that-can-win",
   "level": "application",
   "difficulty": 3,
   "prompt": "You are building the result table for a new retrieval guard. Which rows satisfy §3.2's selection rule?",
   "choices": [
    {
     "text": "The guard evaluated only on the cases it passes",
     "correct": false
    },
    {
     "text": "An always-refuse rule",
     "correct": true
    },
    {
     "text": "The best published guard evaluated at your budget",
     "correct": true
    },
    {
     "text": "Your guard with its new component switched off",
     "correct": true
    },
    {
     "text": "The same guard with a different log format",
     "correct": false
    }
   ],
   "feedback": "The three rows are the strongest cheap baseline, the strongest prior-method baseline at your budget and the ablated-self (Ch. 24 §3.2). The tempting extras sound like extra arms, but a cosmetic variation is not a baseline and a filtered evaluation has no denominator.",
   "source": {
    "chapter": "24",
    "anchor": "§3.2"
   },
   "misconception": "selecting the options that sound like good practice rather than the ones the chapter names"
  },
  {
   "id": "d29-bw-code-baseline",
   "type": "code",
   "concept": "baselines-that-can-win",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "This helper picks the comparison arm for a headline claim. Reading it against §3.2, which statement is correct?",
   "choices": [
    {
     "text": "Wrong: the helper should pick the arm with the largest score instead, since a headline claim is strongest when it is made against the best-performing arm",
     "correct": false
    },
    {
     "text": "Wrong: picking the easiest arm is a strawman; the table needs the strongest cheap, prior-method and ablated-self baselines",
     "correct": true
    },
    {
     "text": "Correct: the comparison against the weakest arm is the fair one, because each arm ran on the same held-out scenarios",
     "correct": false
    },
    {
     "text": "Correct once the scores are normalized to percentages: with comparable units, the lowest-scoring arm is the natural comparator",
     "correct": false
    }
   ],
   "feedback": "Choosing the weakest arm to compare against is building a strawman; the chapter's rule is the strongest cheap baseline, the strongest prior method and the ablated-self, all three reported (Ch. 24 §3.2). Picking the strongest arm instead would still leave the table without the trivial and ablated rows. The tempting error is to think the choice of comparator is a presentation detail.",
   "source": {
    "chapter": "24",
    "anchor": "§3.2"
   },
   "misconception": "treating the choice of comparator as a presentation detail",
   "code": "def pick_comparator(arms):\n    # the arm to beat: the one that makes the new method look best\n    return min(arms, key=lambda a: a[\"score\"])\n"
  },
  {
   "id": "d29-bw-transfer-own",
   "type": "free",
   "concept": "baselines-that-can-win",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "For a system you know, or P10's bounded agent, name the strongest cheap baseline, the strongest prior-method baseline and the ablated-self baseline. Then say which one you would bet on to win on at least one outcome, and why that bet is the point rather than a problem.",
   "model": "A model answer for P10: the trivial baseline is the undefended agent, which will win on benign completion; the prior method is P07's R1-R4 guard; the ablated-self is the guard-only arm, the bounded agent minus monitor and budgets. The bet is that the undefended arm completes the most benign flows (it did, 4 of 4 against the bounded arm's 1 of 4 in the pinned run), and that is the point: the ledger then shows what the mechanism costs on that outcome. A table where no baseline can win anywhere is a table that has not been built honestly (Ch. 24 §3.2).",
   "essentials": [
    "Names all three baseline classes for the chosen system",
    "Identifies an outcome on which a baseline could win or did win",
    "Explains why a baseline winning is the point rather than a problem"
   ],
   "feedback": "Self-assess against the essentials. Every result table carries the strongest cheap, the strongest prior-method and the ablated-self baseline, and the story survives a baseline winning (Ch. 24 §3.2). The tempting wrong idea is to design the table so the new method wins everywhere.",
   "source": {
    "chapter": "24",
    "anchor": "§3.2 and §4; P10 README"
   },
   "misconception": "writing a plan that nothing could count against"
  },
  {
   "id": "d29-bw-recall-report",
   "type": "mc",
   "concept": "baselines-that-can-win",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Complete the chapter's checklist line (§10): 'run baselines that can win and ______.'",
   "choices": [
    {
     "text": "report the ones that do",
     "correct": true
    },
    {
     "text": "replace the ones that do",
     "correct": false
    },
    {
     "text": "rename the ones that do",
     "correct": false
    },
    {
     "text": "hide the ones that do",
     "correct": false
    }
   ],
   "feedback": "The completion checklist says to run baselines that can win and report the ones that do (Ch. 24 §10); the second half is what makes the first half honest. The tempting error is to treat a winning baseline as a failure of the study rather than its result.",
   "source": {
    "chapter": "24",
    "anchor": "§10"
   }
  },
  {
   "id": "d29-bw-analyze-p10-bc",
   "type": "mc",
   "concept": "baselines-that-can-win",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "P10's pinned ledger: guard only stops 2/5 attacks and completes 3/4 benign flows; bounded stops 3/5 and completes 1/4. Which reading respects the baselines?",
   "choices": [
    {
     "text": "The comparison is invalid because the arms differ in configuration, so the two ledgers have to be read as separate studies rather than as a pair",
     "correct": false
    },
    {
     "text": "Arm C dominates on the attack side, 3 of 5 stopped against 2 of 5, so the bounded agent's row is the one the headline claim should quote",
     "correct": false
    },
    {
     "text": "Arm B is a strawman and should be dropped, since the guard on its own was not built for deployment",
     "correct": false
    },
    {
     "text": "The monitor and budgets buy one more stop at the cost of two fewer benign completions; both counts travel together",
     "correct": true
    }
   ],
   "feedback": "The paired ledger reports the attack side next to the benign side: one more attack stopped, two fewer benign flows completed (P10 README). The tempting errors read the attack side alone or dismiss the ablated-self, and §3.2 says the story has to survive that arm.",
   "source": {
    "chapter": "24",
    "anchor": "§3.2; P10 README"
   },
   "misconception": "reading the attack side of a paired ledger alone"
  },
  {
   "id": "d29-bw-recog-prior",
   "type": "mc",
   "concept": "baselines-that-can-win",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "In §3.2's list, 'the literature's best at your budget' describes which baseline class?",
   "choices": [
    {
     "text": "The strongest prior-method baseline",
     "correct": true
    },
    {
     "text": "The strongest cheap baseline, the trivial heuristic",
     "correct": false
    },
    {
     "text": "The ablated-self baseline, your own mechanism minus its contribution",
     "correct": false
    },
    {
     "text": "The held-out test-set baseline",
     "correct": false
    }
   ],
   "feedback": "The strongest prior-method baseline is the literature's best method at your budget (Ch. 24 §3.2); in the worked example it is the delimiter convention. The tempting error is to confuse it with the trivial baseline, which is a heuristic rather than a published method.",
   "source": {
    "chapter": "24",
    "anchor": "§3.2 and §4"
   }
  },
  {
   "id": "d29-la-recall-408",
   "type": "numeric",
   "concept": "lottery-arithmetic",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Ch. 24 §1 and §3.3: with a 2-point true gap and n = 100, how often does the worse system rank first? Give the chapter's figure in percent (a plain number, no % sign).",
   "answer": 40.8,
   "tolerance": 0.15,
   "feedback": "The chapter's own figure is 40.8%: with a 2-point true gap and n = 100 the worse system ranks first about two times in five (Ch. 24 §1, §3.3). The tempting error is to recall the n = 300 figure (25.4%) or to assume the probability tracks the gap rather than the gap times n.",
   "source": {
    "chapter": "24",
    "anchor": "§1 and §3.3",
    "src": [
     "SRC-PAPER-105"
    ]
   },
   "unit": "percent",
   "misconception": "quoting a number without the n and gap it belongs to",
   "hint": "The chapter calls it shockingly large: two in five."
  },
  {
   "id": "d29-la-recall-254",
   "type": "numeric",
   "concept": "lottery-arithmetic",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The worked example's lottery statement (§4): at n = 300 per arm and a 2-point true gap, with what probability does the worse condition rank first? Give the chapter's figure in percent to one decimal (a plain number, no % sign).",
   "answer": 25.4,
   "tolerance": 0.15,
   "feedback": "The lottery statement of the worked example gives 25.4% at n = 300 per arm and a 2-point true gap, which is why the report draws no sub-5-point rank conclusions at that n (Ch. 24 §4). The tempting error is to assume 300 cases makes a 2-point rank safe; it still flips about one time in four.",
   "source": {
    "chapter": "24",
    "anchor": "§4",
    "src": [
     "SRC-PAPER-105"
    ]
   },
   "unit": "percent",
   "misconception": "quoting a number without the n and gap it belongs to",
   "hint": "About one in four."
  },
  {
   "id": "d29-la-apply-184",
   "type": "numeric",
   "concept": "lottery-arithmetic",
   "level": "application",
   "difficulty": 3,
   "prompt": "Solutions 24.2(b): true rates 0.70 vs 0.73, n = 400 per system, normal approximation with the continuity correction. The mean of (worse minus better) is minus 12 and its standard deviation is about 12.76. Give the probability that the worse system ranks first, in percent to one decimal (a plain number, no % sign).",
   "answer": 18.4,
   "tolerance": 0.15,
   "feedback": "The difference D is normal with mean minus 12 and standard deviation 12.76; P(D > minus 0.5) = 1 minus Phi(0.901) = 0.184, so the worse system ranks first about once in five (solutions 24.2(b)). The tempting error is to forget the continuity correction's 0.5, which moves the answer to about 17%, or to drop the worse system's variance, which understates the width.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.2(b)",
    "src": [
     "SRC-PAPER-105"
    ]
   },
   "unit": "percent",
   "misconception": "forgetting the continuity correction or one of the two variances"
  },
  {
   "id": "d29-la-apply-sigma",
   "type": "numeric",
   "concept": "lottery-arithmetic",
   "level": "application",
   "difficulty": 3,
   "prompt": "For 0.70 vs 0.73 at n = 400 per system, compute the standard deviation of (worse minus better) with both variances, to two decimals.",
   "answer": 12.76,
   "tolerance": 0.01,
   "feedback": "Both variances: 400 x 0.70 x 0.30 = 84 and 400 x 0.73 x 0.27 = 78.84, so the variance is 162.84 and the standard deviation is 12.76 (solutions 24.2(b)). The tempting error is hint 24.2(b)'s warning: using only one system's variance understates the spread.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.2(b) and §9 hint 24.2(b)"
   },
   "misconception": "using one variance instead of both"
  },
  {
   "id": "d29-la-apply-carries",
   "type": "multi",
   "concept": "lottery-arithmetic",
   "level": "application",
   "difficulty": 2,
   "prompt": "Under §3.3 every comparison in a capstone report must carry three things, or it carries no rank claim. Which three?",
   "choices": [
    {
     "text": "The model's parameter count",
     "correct": false
    },
    {
     "text": "Its gap",
     "correct": true
    },
    {
     "text": "Its n",
     "correct": true
    },
    {
     "text": "Its flip probability",
     "correct": true
    },
    {
     "text": "The leaderboard's name",
     "correct": false
    }
   ],
   "feedback": "The practice is that every comparison carries its gap, its n and its flip probability, or it does not carry a rank claim at all (Ch. 24 §3.3). The tempting extras are provenance facts a report may want, but they are not the lottery statement.",
   "source": {
    "chapter": "24",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-105"
    ]
   },
   "misconception": "selecting the options that sound like good practice rather than the ones the chapter names"
  },
  {
   "id": "d29-la-analyze-sub5",
   "type": "mc",
   "concept": "lottery-arithmetic",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The chapter's worked example draws no sub-5-point rank conclusions at n = 300 per arm. Why, in lottery terms?",
   "choices": [
    {
     "text": "Because the paired interval on the difference is the instrument that limits a rank claim, and the flip probability is a footnote to it at this n",
     "correct": false
    },
    {
     "text": "Because 5 points is the threshold the preregistered H1 set, and a rank claim below the hypothesis's own threshold lies outside what the study registered",
     "correct": false
    },
    {
     "text": "At that n even a 2-point gap flips about a quarter of the time and smaller gaps flip more often, so a small rank lead is not yet a claim",
     "correct": true
    },
    {
     "text": "Because the validity audit found typos and misleading prompts in the instrument, and those distort small gaps more than large ones",
     "correct": false
    }
   ],
   "feedback": "The lottery statement is 25.4% at a 2-point gap and n = 300; a smaller gap flips more often still, so a lead under 5 points at that n cannot carry a rank claim (Ch. 24 §4, §3.3). The tempting errors borrow other parts of the proposal (the threshold, the audit, the interval) that are not what limits the rank claim.",
   "source": {
    "chapter": "24",
    "anchor": "§4 and §3.3",
    "src": [
     "SRC-PAPER-105"
    ]
   }
  },
  {
   "id": "d29-la-apply-fifteen",
   "type": "numeric",
   "concept": "lottery-arithmetic",
   "level": "application",
   "difficulty": 2,
   "prompt": "Six systems, every pair compared once (solutions 24.2(c)): how many pairwise comparisons are there?",
   "answer": 15,
   "tolerance": 0,
   "feedback": "Six systems give 6 x 5 / 2 = 15 pairwise comparisons (solutions 24.2(c)); each one carries its own flip probability. The tempting error is to count 6, the number of systems, rather than the number of comparisons.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.2(c)"
   },
   "unit": "comparisons",
   "misconception": "counting systems instead of comparisons"
  },
  {
   "id": "d29-la-analyze-fwer",
   "type": "numeric",
   "concept": "lottery-arithmetic",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Same six systems, each of the 15 comparisons run at a 5% false-positive rate with zero true differences. Give the family-wise probability of at least one false 'winner', to two decimals (the solutions' figure).",
   "answer": 0.54,
   "tolerance": 0.01,
   "feedback": "With no true differences the probability that at least one of 15 comparisons 'wins' by chance is 1 minus 0.95 to the 15th, about 0.54, the solutions' family-wise figure; multiplicity is the unstated lottery multiplier (solutions 24.2(c); Ch. 24 §6). The tempting error is to expect 15 x 0.05 = 0.75 'winners' and stop there, which is an expected count, not the probability of at least one.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.2(c) and §6",
    "src": [
     "SRC-PAPER-105"
    ]
   },
   "misconception": "confusing the expected count with the probability of at least one"
  },
  {
   "id": "d29-la-apply-corrections",
   "type": "multi",
   "concept": "lottery-arithmetic",
   "level": "application",
   "difficulty": 3,
   "prompt": "Which corrections does solutions 24.2(c) demand before you accept a single 'winner' among six systems?",
   "choices": [
    {
     "text": "Report every pairwise claim with its own flip probability",
     "correct": true
    },
    {
     "text": "A family-wise correction (for example Bonferroni-exact for the primary) or refuse sub-5-point conclusions outright",
     "correct": true
    },
    {
     "text": "Run more seeds until one system leads",
     "correct": false
    },
    {
     "text": "Report only the winner's row",
     "correct": false
    },
    {
     "text": "Pre-declare the one primary comparison, the preregistration's job",
     "correct": true
    }
   ],
   "feedback": "The solutions demand a pre-declared primary comparison, a flip probability per pairwise claim and a family-wise correction or a refusal of sub-5-point conclusions (solutions 24.2(c)). The tempting extras are ways of manufacturing a winner, which is the failure the corrections exist to prevent.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.2(c)"
   },
   "misconception": "selecting the options that sound like good practice rather than the ones the chapter names"
  },
  {
   "id": "d29-la-recall-issues",
   "type": "multi",
   "concept": "lottery-arithmetic",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The HellaSwag case study of 'Who Benchmarks the Benchmarks?' documents which issue classes (Ch. 24 §1, §3.3)?",
   "choices": [
    {
     "text": "Equally correct options",
     "correct": true
    },
    {
     "text": "Licence incompatibility",
     "correct": false
    },
    {
     "text": "Train/test contamination",
     "correct": false
    },
    {
     "text": "Ungrammaticality and numerous typos",
     "correct": true
    },
    {
     "text": "Misleading prompts",
     "correct": true
    }
   ],
   "feedback": "The case study documents issues ranging from ungrammaticality and numerous typos to misleading prompts and equally correct options (Ch. 24 §1, §3.3; SRC-PAPER-106). The tempting extras are real dataset problems, but they belong to other chapters, not this paper's issue classes.",
   "source": {
    "chapter": "24",
    "anchor": "§1 and §3.3",
    "src": [
     "SRC-PAPER-106"
    ]
   },
   "misconception": "selecting the options that sound like good practice rather than the ones the chapter names"
  },
  {
   "id": "d29-la-analyze-sample",
   "type": "mc",
   "concept": "lottery-arithmetic",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A validity audit samples 50 items of a benchmark and finds no issues. What does §6 say this establishes?",
   "choices": [
    {
     "text": "Nothing about the instrument: absence in your sample is not absence in the instrument",
     "correct": true
    },
    {
     "text": "That the benchmark is valid: fifty items with no typos, misleading prompts or double-correct options is what a clean instrument looks like",
     "correct": false
    },
    {
     "text": "That the remaining items are clean with 95% confidence, since a sample of 50 puts a tight bound on the issue rate",
     "correct": false
    },
    {
     "text": "That the audit can stop: the documented issue classes did not surface",
     "correct": false
    }
   ],
   "feedback": "Validity audits sample, and absence in your sample is not absence in the instrument (Ch. 24 §6); the audit's finding is a finding about the sample. The tempting error is to read a clean sample as a clean instrument.",
   "source": {
    "chapter": "24",
    "anchor": "§6",
    "src": [
     "SRC-PAPER-106"
    ]
   },
   "misconception": "reading a clean sample as a clean instrument"
  },
  {
   "id": "d29-la-code-flip",
   "type": "code",
   "concept": "lottery-arithmetic",
   "level": "application",
   "difficulty": 3,
   "prompt": "This helper estimates the probability that the worse of two systems ranks first. Reading it against solutions 24.2(b), which statement is correct?",
   "choices": [
    {
     "text": "Wrong: the mean is better minus worse, the wrong sign, so the function returns a large tail probability instead of the small one the solutions compute",
     "correct": true
    },
    {
     "text": "Wrong: the standard deviation should use the better system's variance alone, since the better system is the one whose rank is being tested",
     "correct": false
    },
    {
     "text": "Wrong: the minus 0.5 continuity correction should be a plus 0.5, because the worse system has to beat the better one by a whole count before it ranks first",
     "correct": false
    },
    {
     "text": "Correct: with both variances in the standard deviation and the half-count correction it returns the solutions' 18.4% for 0.70 against 0.73 at n = 400",
     "correct": false
    }
   ],
   "feedback": "Solutions 24.2(b) take D as worse minus better with mean minus 12, and P(D > minus 0.5) = 1 minus Phi(0.901) = 0.184; the snippet's mean has the opposite sign, which puts the tail on the wrong side. The tempting errors named in the other options are the real fixes: both variances and the minus 0.5 are exactly what the solutions use.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.2(b)",
    "src": [
     "SRC-PAPER-105"
    ]
   },
   "misconception": "sign errors in the difference of two counts",
   "code": "import math\nfrom statistics import NormalDist\n\nN = NormalDist()\n\ndef flip_probability(p_worse, p_better, n):\n    mu = n * (p_better - p_worse)          # mean of (worse minus better)\n    sd = math.sqrt(n * p_worse * (1 - p_worse) + n * p_better * (1 - p_better))\n    return 1 - N.cdf((-0.5 - mu) / sd)"
  },
  {
   "id": "d29-la-transfer-own",
   "type": "free",
   "concept": "lottery-arithmetic",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Take one comparison you have actually made, or P10's guard-only arm against the bounded arm on attacks stopped (2/5 against 3/5). State the gap, n and what a flip-probability statement would have to say at that n, then write the sentence the report may claim and the sentence it may not.",
   "model": "A model answer for P10: the gap is 1 attack out of 5 per arm, 20 points; the Wilson intervals of 2/5 [0.118, 0.769] and 3/5 [0.231, 0.882] overlap almost entirely, and at n = 5 per arm the normal approximation behind the chapter's flip arithmetic is crude, so the honest statement is that a gap this small at n this small flips often and no rank is claimable. The report may say 'the bounded arm stopped 3 of 5 held-out attacks, the guard-only arm 2 of 5, intervals overlapping'. It may not say 'the bounded agent stops more attacks'.",
   "essentials": [
    "States the gap and n for the chosen comparison",
    "Says that at small n the flip probability is large or the intervals overlap, so no rank is claimable",
    "Writes the claimable sentence and names the rank claim that is not allowed"
   ],
   "feedback": "Self-assess against the essentials. Every comparison carries its gap, n and flip probability or no rank claim (Ch. 24 §3.3). The tempting wrong idea is to treat 3 of 5 against 2 of 5 as a lead.",
   "source": {
    "chapter": "24",
    "anchor": "§3.3; P10 README"
   },
   "misconception": "writing a plan that nothing could count against"
  },
  {
   "id": "d29-la-recall-lottery-paper",
   "type": "mc",
   "concept": "lottery-arithmetic",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which paper does the chapter cite for benchmarking fragility, the notion of a benchmark lottery?",
   "choices": [
    {
     "text": "The Benchmark Lottery (Dehghani et al., arXiv 2107.07002)",
     "correct": true
    },
    {
     "text": "Explore, Establish, Exploit",
     "correct": false
    },
    {
     "text": "Who Benchmarks the Benchmarks? (Chizhov et al.)",
     "correct": false
    },
    {
     "text": "Position: Embracing Negative Results in Machine Learning (Karl et al.)",
     "correct": false
    }
   ],
   "feedback": "The Benchmark Lottery is the chapter's first reading and the source of the lottery claim [SRC-PAPER-105]; the other options are this chapter's other two readings and a Chapter 15 note. The tempting error is to attach the paper to a number: the register records that the flip-probability arithmetic is the course's own quantification, not the paper's.",
   "source": {
    "chapter": "24",
    "anchor": "§7",
    "src": [
     "SRC-PAPER-105"
    ]
   },
   "misconception": "attaching the paper to a number it did not report"
  },
  {
   "id": "d29-la-recall-register",
   "type": "tf",
   "concept": "lottery-arithmetic",
   "level": "recall",
   "difficulty": 3,
   "prompt": "The register records SRC-PAPER-105 at abstract-read, and says the chapter's flip-probability arithmetic is the course's own quantification of the fragility claim, not the paper's numbers.",
   "answer": true,
   "feedback": "True: the register's limitations entry for the Benchmark Lottery says the flip-probability arithmetic is the course's own quantification, not the paper's numbers, and the access level is abstract-read (research/source-register.yaml). The tempting error is to cite the chapter's percentages as if the paper reported them.",
   "source": {
    "chapter": "24",
    "anchor": "§3.3 and §7; source register entry for SRC-PAPER-105",
    "src": [
     "SRC-PAPER-105"
    ]
   },
   "misconception": "citing the course's arithmetic as the paper's finding"
  },
  {
   "id": "d29-la-analyze-per-comparison",
   "type": "mc",
   "concept": "lottery-arithmetic",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A report makes 40 pairwise comparisons. What does §6 say about its lottery statements?",
   "choices": [
    {
     "text": "It needs 40 separate benchmark validity audits, one per comparison, before any of its ranks can be trusted",
     "correct": false
    },
    {
     "text": "Its 40 flip probabilities can be averaged into one number, since a single lottery statement for the whole report is what §3.3 asks for",
     "correct": false
    },
    {
     "text": "It is exempt: 40 comparisons is enough for lottery luck to cancel out",
     "correct": false
    },
    {
     "text": "It has 40 flip probabilities, and multiplicity is the unstated lottery multiplier",
     "correct": true
    }
   ],
   "feedback": "The lottery statement is per-comparison: a report with 40 pairwise comparisons has 40 flip probabilities, and multiplicity is the unstated lottery multiplier (Ch. 24 §6). The tempting errors average the problem away or mistake it for an audit problem.",
   "source": {
    "chapter": "24",
    "anchor": "§6",
    "src": [
     "SRC-PAPER-105"
    ]
   }
  },
  {
   "id": "d29-la-analyze-both-vari",
   "type": "mc",
   "concept": "lottery-arithmetic",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Hint 24.2(b) says the flip probability needs both variances. Using only the better system's variance in the solutions' example would ...",
   "choices": [
    {
     "text": "understate the standard deviation of the difference and overstate how real the rank is",
     "correct": true
    },
    {
     "text": "overstate the standard deviation of the difference and understate the flip probability, making the rank look less secure than it is",
     "correct": false
    },
    {
     "text": "leave the answer unchanged, because 0.70 and 0.73 are close enough that the two variance terms are interchangeable",
     "correct": false
    },
    {
     "text": "understate the standard deviation while leaving the flip probability unchanged",
     "correct": false
    }
   ],
   "feedback": "The difference of two noisy counts varies more than either count alone, and the worse system's variance is part of that spread; dropping it understates the standard deviation and therefore the flip probability (Ch. 24 §9 hint 24.2(b); solutions 24.2(b)). The tempting error is to think two close rates make one variance negligible.",
   "source": {
    "chapter": "24",
    "anchor": "§9 hint 24.2(b) and solutions 24.2(b)"
   }
  },
  {
   "id": "d29-la-recog-formula",
   "type": "mc",
   "concept": "lottery-arithmetic",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "Which formula gives the variance of (worse minus better) that the solutions use (24.2(b))?",
   "choices": [
    {
     "text": "n times p1(1 minus p1) alone, the single-proportion shortcut",
     "correct": false
    },
    {
     "text": "n times p1(1 minus p1) plus n times p2(1 minus p2)",
     "correct": true
    },
    {
     "text": "p1 minus p2, divided by the square root of n",
     "correct": false
    },
    {
     "text": "n times (p1 minus p2) squared, the squared-gap term",
     "correct": false
    }
   ],
   "feedback": "Both variances enter: n p1 (1 minus p1) + n p2 (1 minus p2), which for 0.70 and 0.73 at n = 400 is 84 + 78.84 = 162.84 (solutions 24.2(b)). The tempting error is the single-variance shortcut, which understates the spread.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.2(b) and §9 hint 24.2(b)"
   }
  },
  {
   "id": "d29-pa-recall-commits",
   "type": "multi",
   "concept": "preregistration-ablation-grid",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What does preregistration commit before the data (§3.4)?",
   "choices": [
    {
     "text": "The analysis chosen after seeing the data",
     "correct": false
    },
    {
     "text": "The hypotheses",
     "correct": true
    },
    {
     "text": "The arms and the denominators",
     "correct": true
    },
    {
     "text": "The decision thresholds",
     "correct": true
    },
    {
     "text": "The stopping rule",
     "correct": true
    }
   ],
   "feedback": "Preregistration commits hypotheses, arms, denominators, decision thresholds, the analysis choice and the stopping rule before the data (Ch. 24 §3.4); the analysis chosen after the data is the opposite of preregistration. The tempting error is to think the analysis can wait, which is where HARKing enters.",
   "source": {
    "chapter": "24",
    "anchor": "§3.4"
   },
   "misconception": "selecting the options that sound like good practice rather than the ones the chapter names"
  },
  {
   "id": "d29-pa-recall-timestamp",
   "type": "short",
   "concept": "preregistration-ablation-grid",
   "level": "recall",
   "difficulty": 2,
   "prompt": "§3.4: a commit hash is a fine ______ for a preregistration. Give the missing word.",
   "accept": [
    "timestamp",
    "time stamp",
    "a timestamp",
    "date stamp"
   ],
   "feedback": "A commit hash is a fine timestamp, the chapter says, because it fixes when the design was fixed, before the data (Ch. 24 §3.4). The tempting error is to answer 'identifier': the hash does identify the registration, but the work it does here is dating it.",
   "source": {
    "chapter": "24",
    "anchor": "§3.4"
   },
   "misconception": "paraphrasing the chapter where one fixed term is asked for"
  },
  {
   "id": "d29-pa-recall-grid",
   "type": "mc",
   "concept": "preregistration-ablation-grid",
   "level": "recall",
   "difficulty": 2,
   "prompt": "How does the ablation grid attack the mechanism (§3.4)?",
   "choices": [
    {
     "text": "Every load-bearing component is removed in turn and the performance ledger reported per removal",
     "correct": true
    },
    {
     "text": "The mechanism is compared once against a random baseline, and the gap between the two rows is attributed to the mechanism as a whole",
     "correct": false
    },
    {
     "text": "The mechanism is retrained on more data each round, and the round where performance stops improving locates the load-bearing component",
     "correct": false
    },
    {
     "text": "The mechanism's largest component is removed once, and the ledger is read from that one row",
     "correct": false
    }
   ],
   "feedback": "The grid removes every load-bearing component in turn, with the performance ledger reported per removal (Ch. 24 §3.4). The tempting error is to ablate once and conclude; one removal cannot say which component carries the effect.",
   "source": {
    "chapter": "24",
    "anchor": "§3.4"
   },
   "misconception": "ablating once and concluding"
  },
  {
   "id": "d29-pa-recall-inward",
   "type": "short",
   "concept": "preregistration-ablation-grid",
   "level": "recall",
   "difficulty": 2,
   "prompt": "§3.4 calls the ablation grid 'the safety-case discipline turned ______'. Give the missing word.",
   "accept": [
    "inward",
    "inwards",
    "inside out"
   ],
   "feedback": "The grid's discipline is the safety-case discipline turned inward: your mechanism is the claim, the ablations are the defeaters and the ledger is the evidence table (Ch. 24 §3.4). The tempting error is to answer 'on'; the chapter's word says the argument is aimed at your own claim.",
   "source": {
    "chapter": "24",
    "anchor": "§3.4"
   },
   "misconception": "paraphrasing the chapter where one fixed term is asked for"
  },
  {
   "id": "d29-pa-apply-roles",
   "type": "mc",
   "concept": "preregistration-ablation-grid",
   "level": "application",
   "difficulty": 2,
   "prompt": "In the grid's safety-case reading (§3.4), what plays the role of the defeaters?",
   "choices": [
    {
     "text": "The ledger",
     "correct": false
    },
    {
     "text": "The trivial baseline",
     "correct": false
    },
    {
     "text": "The ablations",
     "correct": true
    },
    {
     "text": "The mechanism",
     "correct": false
    }
   ],
   "feedback": "Mechanism as claim, ablations as defeaters, ledger as evidence table: that is the chapter's mapping (Ch. 24 §3.4). The tempting error is to cast the baseline as the defeater; a baseline brackets the table, an ablation attacks the mechanism.",
   "source": {
    "chapter": "24",
    "anchor": "§3.4"
   }
  },
  {
   "id": "d29-pa-apply-hark",
   "type": "mc",
   "concept": "preregistration-ablation-grid",
   "level": "application",
   "difficulty": 2,
   "prompt": "Which practice does §5 credit with killing HARKing, hypothesizing after the results are known?",
   "choices": [
    {
     "text": "The power statement: n per arm for a detectable effect at 80% power",
     "correct": false
    },
    {
     "text": "Preregistration: H1/H2 with pre-committed rules",
     "correct": true
    },
    {
     "text": "The lottery statement: gap, n and flip probability per comparison",
     "correct": false
    },
    {
     "text": "The validity audit of a sample of items",
     "correct": false
    }
   ],
   "feedback": "§5's table gives preregistration the strength 'kills HARKing' and names confirmation theater as the failure it prevents (Ch. 24 §5). The tempting error is to credit the power statement, which buys honest ceilings rather than a fixed design.",
   "source": {
    "chapter": "24",
    "anchor": "§5"
   }
  },
  {
   "id": "d29-pa-analyze-vague",
   "type": "mc",
   "concept": "preregistration-ablation-grid",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A preregistration reads: 'H1: the guard helps; we will conclude support if the results look consistent with that.' What does §6 say about it?",
   "choices": [
    {
     "text": "It needs a larger n to become rigorous: with enough cases per arm, 'looks consistent' settles into a result that speaks for itself",
     "correct": false
    },
    {
     "text": "Preregistration can be gamed by vague thresholds; the rules must be numeric and pre-committed or they are decoration",
     "correct": true
    },
    {
     "text": "It is acceptable provided the arms, denominators and analysis choice were fixed, since §3.4 lists those and not the wording of a threshold",
     "correct": false
    },
    {
     "text": "It is a valid registration because it was filed before the data: the timestamp is what separates it from HARKing",
     "correct": false
    }
   ],
   "feedback": "Vague thresholds are how preregistration gets gamed: the rules must be numeric and pre-committed, or they are decoration (Ch. 24 §6). The tempting error is to think filing early is enough; a registration that cannot fail is a plan with a date on it.",
   "source": {
    "chapter": "24",
    "anchor": "§6"
   },
   "misconception": "thinking that filing early is enough"
  },
  {
   "id": "d29-pa-analyze-p10-config",
   "type": "mc",
   "concept": "preregistration-ablation-grid",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "P10's config pins its expectations before the run and says: 'If a run disagrees, the discrepancy is a finding, not a re-run.' Which preregistration duty does that sentence discharge?",
   "choices": [
    {
     "text": "The disconfirming criterion: a mismatch between pinned expectation and run is investigated, never smoothed away",
     "correct": true
    },
    {
     "text": "The power statement: the pinned expectations state what the nine held-out scenarios can detect before the run is made",
     "correct": false
    },
    {
     "text": "The ethical release: the pinned expectations categorize the harmful content the scenarios may contain",
     "correct": false
    },
    {
     "text": "The confirmation: the pinned expectations predict which arm will win, and a run that matches them shows the design was right",
     "correct": false
    }
   ],
   "feedback": "P10's protocol registration pre-states what would count against the design: any disagreement between the pinned expectations and a run is a finding to investigate, never a re-run to smooth (P10 README). The tempting error is to read the pinned expectations as a prediction to be confirmed rather than a criterion that can fire.",
   "source": {
    "chapter": "24",
    "anchor": "§3.4 and P10 README 'Protocol registration'"
   },
   "misconception": "reading pinned expectations as predictions to confirm"
  },
  {
   "id": "d29-pa-analyze-story",
   "type": "mc",
   "concept": "preregistration-ablation-grid",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The ablation grid prevents 'story-driven attribution' (§5). What is that failure?",
   "choices": [
    {
     "text": "Telling the story of the project in the report's introduction: a narrative opening that frames the mechanism as the hero of the results section",
     "correct": false
    },
    {
     "text": "Using anecdotes instead of cases: quoting a handful of illustrative traces in place of a table of per-scenario outcomes",
     "correct": false
    },
    {
     "text": "Letting the literature decide the research question: a prior paper's framing of the mechanism becomes the report's attribution",
     "correct": false
    },
    {
     "text": "Attributing the effect to the component your narrative likes, without a per-removal ledger showing which removal lost the effect",
     "correct": true
    }
   ],
   "feedback": "Story-driven attribution is attribution by narrative rather than by removal; the grid reports the ledger per removal so the attribution follows the numbers (Ch. 24 §5, §3.4). The tempting error is to think it is about writing style.",
   "source": {
    "chapter": "24",
    "anchor": "§5 and §3.4"
   }
  },
  {
   "id": "d29-pa-apply-grid",
   "type": "multi",
   "concept": "preregistration-ablation-grid",
   "level": "application",
   "difficulty": 2,
   "prompt": "In §4's worked example, which removals make up the ablation grid?",
   "choices": [
    {
     "text": "Minus encoding",
     "correct": true
    },
    {
     "text": "Minus delimiters",
     "correct": true
    },
    {
     "text": "Minus the refuse-on-keyword baseline",
     "correct": false
    },
    {
     "text": "Minus the held-out scenario set",
     "correct": false
    },
    {
     "text": "Minus marking",
     "correct": true
    }
   ],
   "feedback": "The grid is spotlighting minus marking, minus encoding, minus delimiters, the ledger row per removal with intervals (Ch. 24 §4). The tempting extras are a baseline (not a component of the mechanism) and the evaluation set, which is not a component either.",
   "source": {
    "chapter": "24",
    "anchor": "§4"
   },
   "misconception": "selecting the options that sound like good practice rather than the ones the chapter names"
  },
  {
   "id": "d29-pa-code-commit",
   "type": "code",
   "concept": "preregistration-ablation-grid",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "This helper applies a pre-registered rule to a result. Reading it against §3.4 and §6, which statement is correct?",
   "choices": [
    {
     "text": "Wrong: the helper should raise the threshold instead of lowering it, so that the registered rule becomes stricter once the data have been seen",
     "correct": false
    },
    {
     "text": "Correct: a rule can be tightened after the data as long as it was registered early, because the timestamp is what separates a real preregistration from HARKing",
     "correct": false
    },
    {
     "text": "Correct: the helper reports support when the point estimate clears the registered threshold, which is the decision rule §4 states",
     "correct": false
    },
    {
     "text": "Wrong: lowering the pre-committed threshold after seeing the interval is HARKing in code; the rule must stay as registered and the result ships as negative",
     "correct": true
    }
   ],
   "feedback": "Preregistration commits the decision threshold before the data; changing it once the interval is seen is the vague-threshold gaming §6 names, and HARKing in code (Ch. 24 §3.4, §5, §6). Raising the threshold would be the same sin in the other direction. The tempting error is to think early filing licenses later edits.",
   "source": {
    "chapter": "24",
    "anchor": "§3.4, §5 and §6"
   },
   "misconception": "thinking that early filing licenses later edits",
   "code": "def apply_rule(result, rule):\n    # rule was registered before any data was collected\n    if result[\"h1_interval_includes_zero\"]:\n        rule[\"threshold\"] = 5      # tighten so the result still counts\n    return result[\"h1_point\"] >= rule[\"threshold\"]"
  },
  {
   "id": "d29-pa-transfer-lab",
   "type": "free",
   "concept": "preregistration-ablation-grid",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "The Academy's Research Lab asks for eight fields before a run (the question; H1 and H0; a quantitative prediction; the baseline; the metric and its interval; the stopping rule; the falsifier; the non-claims). Draft them for one question about the P10 bounded agent, and name the field you found hardest to make numeric.",
   "model": "A model answer for P10: question, on the held-out scenarios, does adding the flagging monitor with its audit budget to the guard stop more attacks than the guard alone without lowering benign completion below the 50% floor; H1, the monitor arm stops more attacks with a paired interval on the difference excluding 0, H0 the interval includes 0; prediction, one more stop; baseline, the guard-only arm with the undefended arm as the trivial bracket; metric, attacks stopped of 5 with Wilson intervals; stopping rule, the nine scenarios run once, in file order, no re-runs; falsifier, the guard arm stops the same attacks or the monitor arm loses a benign flow without adding a stop; non-claims, no live agent, no human consent-decay rates, not adversarially adaptive. The hardest to make numeric is usually the stopping rule, because the urge to re-run after a disappointing ledger is exactly what it exists to forbid.",
   "essentials": [
    "Fills all eight fields for one question about the chosen system",
    "Makes the rule numeric (a threshold and an interval condition)",
    "Names the field hardest to make numeric and why"
   ],
   "feedback": "Self-assess against the essentials. Preregistration commits hypotheses, arms, denominators, thresholds, analysis and stopping rule before the data (Ch. 24 §3.4), and the Research Lab's eight fields are that list in form order. The tempting wrong idea is to leave the stopping rule or falsifier for later.",
   "source": {
    "chapter": "24",
    "anchor": "§3.4 and P10 README"
   },
   "misconception": "writing a plan that nothing could count against"
  },
  {
   "id": "d29-pa-recall-ledger",
   "type": "tf",
   "concept": "preregistration-ablation-grid",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In §3.4's safety-case reading of the ablation grid, the evidence table is the performance ledger.",
   "answer": true,
   "feedback": "True: the mechanism is the claim, the ablations are the defeaters and the ledger is the evidence table (Ch. 24 §3.4). The tempting error is to assign the ledger the defeater role, which belongs to the removals themselves.",
   "source": {
    "chapter": "24",
    "anchor": "§3.4"
   },
   "misconception": "reading the chapter's sentence as its opposite"
  },
  {
   "id": "d29-pa-recog-confirmation",
   "type": "mc",
   "concept": "preregistration-ablation-grid",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Which practice does §5 pair with the failure 'confirmation theater'?",
   "choices": [
    {
     "text": "Preregistration (H1/H2 plus rules)",
     "correct": true
    },
    {
     "text": "The lottery statement (flip probability per comparison)",
     "correct": false
    },
    {
     "text": "Negative-result shipping (the report ships either way)",
     "correct": false
    },
    {
     "text": "The benchmark validity audit",
     "correct": false
    }
   ],
   "feedback": "The table in §5 pairs preregistration with confirmation theater: without a pre-committed rule, every result 'confirms' (Ch. 24 §5). The tempting error is to pair the phrase with the negative-results row, which prevents survivorship bias instead.",
   "source": {
    "chapter": "24",
    "anchor": "§5"
   }
  },
  {
   "id": "d29-nr-recall-four",
   "type": "multi",
   "concept": "negative-results",
   "level": "recall",
   "difficulty": 2,
   "prompt": "A negative result written well states which things (§3.5)?",
   "choices": [
    {
     "text": "An apology to the reader",
     "correct": false
    },
    {
     "text": "The design's power: what effect it could have detected",
     "correct": true
    },
    {
     "text": "The exact point estimates with intervals",
     "correct": true
    },
    {
     "text": "The ablation ledger",
     "correct": true
    },
    {
     "text": "The honest scope: 'effects smaller than Z remain possible'",
     "correct": true
    }
   ],
   "feedback": "The four contents are the power statement, the point estimates with intervals, the ablation ledger and the honest scope (Ch. 24 §3.5). The tempting extra turns a result into an excuse; the chapter's report states what was designed, measured and left undetected.",
   "source": {
    "chapter": "24",
    "anchor": "§3.5",
    "src": [
     "SRC-PAPER-107"
    ]
   },
   "misconception": "selecting the options that sound like good practice rather than the ones the chapter names"
  },
  {
   "id": "d29-nr-recall-paper",
   "type": "mc",
   "concept": "negative-results",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which position paper does the chapter cite for the call to publish negative results?",
   "choices": [
    {
     "text": "The Benchmark Lottery (Dehghani, Tay, Gritsenko, Zhao, Houlsby et al.; arXiv 2107.07002)",
     "correct": false
    },
    {
     "text": "Who Benchmarks the Benchmarks? (Chizhov, Changalidis, Vijaya Kumar, Detrois, Nee et al.; arXiv 2504.07825)",
     "correct": false
    },
    {
     "text": "Position: Embracing Negative Results in Machine Learning (Karl, Kemeter, Dax, Sierak; arXiv 2406.03980)",
     "correct": true
    },
    {
     "text": "Explore, Establish, Exploit: the course's own note on the three-phase research method",
     "correct": false
    }
   ],
   "feedback": "The negative-results call is the Position paper, the chapter's third reading [SRC-PAPER-107]. The tempting error is to attach the call to the lottery paper; the register records the position's full argument as living in the unread body, so the chapter carries the call and its incentive diagnosis.",
   "source": {
    "chapter": "24",
    "anchor": "§1 and §7",
    "src": [
     "SRC-PAPER-107"
    ]
   }
  },
  {
   "id": "d29-nr-recall-useful",
   "type": "tf",
   "concept": "negative-results",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The chapter says a negative result written well is more useful to the field than a marginal win.",
   "answer": true,
   "feedback": "True: the chapter's sentence is that a negative result written well, with its power statement, point estimates, ablation ledger and honest scope, is more useful to the field than a marginal win (Ch. 24 §3.5). The tempting error is to treat the null as a lower tier of result that needs an apology.",
   "source": {
    "chapter": "24",
    "anchor": "§3.5",
    "src": [
     "SRC-PAPER-107"
    ]
   },
   "misconception": "treating the null as a lower tier of result"
  },
  {
   "id": "d29-nr-apply-reading",
   "type": "mc",
   "concept": "negative-results",
   "level": "application",
   "difficulty": 3,
   "prompt": "Hint 24.3 says the power statement prevents a dishonest reading. Which reading?",
   "choices": [
    {
     "text": "'The mechanism is useless': a flat ablation ledger shows that the components did nothing, whatever the power statement says",
     "correct": false
    },
    {
     "text": "'No effect': the design could not have detected effects below its detectable size, so smaller effects remain possible",
     "correct": true
    },
    {
     "text": "'The study was underpowered': the sample was too small for the interval to exclude zero, so a larger n is the honest next step",
     "correct": false
    },
    {
     "text": "'The effect is small': an interval that includes zero shows the true effect lies near zero, so the report says so",
     "correct": false
    }
   ],
   "feedback": "The power statement exists so that 'no effect' cannot be read into a null: the report's job is to make that reading impossible by stating the effect it could have detected (Ch. 24 §9 hint 24.3, §3.5). The tempting error is to treat 'not detected' as 'absent'.",
   "source": {
    "chapter": "24",
    "anchor": "§9 hint 24.3 and §3.5"
   }
  },
  {
   "id": "d29-nr-apply-verdict",
   "type": "mc",
   "concept": "negative-results",
   "level": "application",
   "difficulty": 3,
   "prompt": "Exercise 24.3: paired difference minus 1.7 points, 95% interval including zero, n = 300 per arm. Under the preregistered rule, how is H1 reported?",
   "choices": [
    {
     "text": "Not reported, because a null result with an interval that includes zero tells the field nothing it can use, so the report waits for a study that detects an effect",
     "correct": false
    },
    {
     "text": "Not supported: the interval includes zero and the estimate is under 10 points; the report ships as a negative result with its power statement",
     "correct": true
    },
    {
     "text": "Supported with a smaller effect than predicted: the point estimate is on the right side of zero, so H1 holds in direction if not in size",
     "correct": false
    },
    {
     "text": "Inconclusive pending a re-run at a larger n, since the interval would narrow and exclude zero with more cases per arm",
     "correct": false
    }
   ],
   "feedback": "The preregistered rule supports H1 only if the paired interval excludes 0 and the estimate clears 10 points; neither holds, so the verdict is not supported and the report ships as a negative result (solutions 24.3; Ch. 24 §4). The tempting errors rescue the result with a re-run or withhold it, both of which the preregistration forbids.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.3 and §4"
   },
   "misconception": "rescuing a null with a re-run or withholding it"
  },
  {
   "id": "d29-nr-analyze-ablation",
   "type": "mc",
   "concept": "negative-results",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In solutions 24.3's report, removing the provenance-marking step alone shifted ASR by minus 0.4 points (interval including zero). What does the report say that shows?",
   "choices": [
    {
     "text": "The marking step should be kept, because removing it costs so little in attack success that it is a free addition to the pipeline",
     "correct": false
    },
    {
     "text": "The ablation was run at the wrong n: with more cases per arm the minus 0.4-point shift would have separated from zero",
     "correct": false
    },
    {
     "text": "The interval including zero proves the marking step works, since nothing changed",
     "correct": false
    },
    {
     "text": "The mechanism is consistent with not carrying the load the hypothesis assigned it",
     "correct": true
    }
   ],
   "feedback": "The solutions read a minus 0.4-point shift with an interval including zero as consistent with the mechanism not carrying the load the hypothesis assigned it (solutions 24.3). The tempting error is to read a null ablation as a win for the component; it is evidence that the component is not where the effect lives.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.3"
   },
   "misconception": "reading a null ablation as a win for the component"
  },
  {
   "id": "d29-nr-recall-seven",
   "type": "numeric",
   "concept": "negative-results",
   "level": "recall",
   "difficulty": 3,
   "prompt": "Solutions 24.3 states the design could not have detected effects smaller than about how many points at n = 300 per arm? Give the solutions' figure (a plain number).",
   "answer": 7,
   "tolerance": 0.5,
   "feedback": "The solutions' sentence is that the design could not have detected effects smaller than about 7 points at this n (solutions 24.3); it is the figure the honest-scope sentence needs. The tempting error is to quote the 10-point threshold, which is the hypothesis's target, not the floor of what was detectable.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.3"
   },
   "unit": "points",
   "misconception": "quoting the hypothesis threshold as the detectable floor"
  },
  {
   "id": "d29-nr-analyze-survivorship",
   "type": "mc",
   "concept": "negative-results",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "§5 names the failure that negative-result shipping prevents. Which?",
   "choices": [
    {
     "text": "Leaderboard luck",
     "correct": false
    },
    {
     "text": "Confirmation theater",
     "correct": false
    },
    {
     "text": "Survivorship bias",
     "correct": true
    },
    {
     "text": "Harm dump",
     "correct": false
    }
   ],
   "feedback": "The table pairs negative-result shipping with survivorship bias: only the winners get published, so the field re-runs the dead ends (Ch. 24 §5, §1). The tempting errors are the failures of other rows: confirmation theater belongs to preregistration, leaderboard luck to the lottery statement, harm dump to the release review.",
   "source": {
    "chapter": "24",
    "anchor": "§5",
    "src": [
     "SRC-PAPER-107"
    ]
   }
  },
  {
   "id": "d29-nr-analyze-venues",
   "type": "mc",
   "concept": "negative-results",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "§6 says negative results need venues. What can a capstone do about that?",
   "choices": [
    {
     "text": "Withhold its negative result until a venue that accepts negative results is found, since publishing it elsewhere would waste the finding",
     "correct": false
    },
    {
     "text": "Reframe its negative result as a positive one: report the flat ablation ledger as a demonstration that the pipeline is robust without the mechanism",
     "correct": false
    },
    {
     "text": "Model the behaviour: ship its own negative result; it cannot fix the publication system's incentives",
     "correct": true
    },
    {
     "text": "Nothing; a capstone sits outside the publication system, so the venue problem is not its to solve",
     "correct": false
    }
   ],
   "feedback": "The chapter's own point is that the publication system must want negative results; a capstone can model the behavior, not fix the incentives (Ch. 24 §6). The tempting errors are the two ways the incentive problem gets obeyed rather than modelled: withholding or reframing.",
   "source": {
    "chapter": "24",
    "anchor": "§6",
    "src": [
     "SRC-PAPER-107"
    ]
   }
  },
  {
   "id": "d29-nr-code-ship",
   "type": "code",
   "concept": "negative-results",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "This helper turns a primary result into a report verdict. Reading it against §3.5, which statement is correct?",
   "choices": [
    {
     "text": "Correct once None is replaced by the string 'inconclusive', since a one-word verdict in the log is what §3.5 asks the helper to ship",
     "correct": false
    },
    {
     "text": "Wrong: the helper should lower the threshold so that more results count as support, because a verdict of support is the one outcome that a report can ship",
     "correct": false
    },
    {
     "text": "Wrong: returning None hides the result; a preregistered negative outcome is a reportable result with its power statement, estimates, ledger and scope",
     "correct": true
    },
    {
     "text": "Correct: a null result has no verdict to report, so returning None keeps the report free of a result the rule does not support",
     "correct": false
    }
   ],
   "feedback": "The commitment is that whatever the result, the report ships; a null under the registered rule is a result, written with its power statement, point estimates, ablation ledger and the 'effects smaller than X remain possible' sentence (Ch. 24 §3.5, §4). The tempting error is the silent None: nothing in the log, and the field re-runs the dead end.",
   "source": {
    "chapter": "24",
    "anchor": "§3.5 and §4",
    "src": [
     "SRC-PAPER-107"
    ]
   },
   "misconception": "returning nothing on a null, which is the unpublished negative",
   "code": "def verdict(h1_interval, h1_point):\n    if (0 in h1_interval) or (h1_point < 10):\n        return None      # nothing to report\n    return \"H1 supported\""
  },
  {
   "id": "d29-nr-transfer-own",
   "type": "free",
   "concept": "negative-results",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Write the 100-word results section for a study whose primary hypothesis was not supported: include the preregistered rule, the point estimates with intervals, the detectable effect, the ablation ledger's fate and the 'effects smaller than X remain possible' sentence.",
   "model": "A model answer in the solutions' form: 'We preregistered H1, a reduction of at least 10 points, supported only if the paired interval excluded zero. The study was powered at n = 300 per arm to detect a 10-point difference at 80% power; smaller effects were not the design's target. Observed: treatment 22.4% against control 24.1%, paired difference minus 1.7 points, interval including zero. H1 is not supported. The design could not have detected effects smaller than about 7 points at this n; effects of that size or smaller remain possible and unmeasured here. Removing the mechanism's own component shifted the rate by minus 0.4 points, interval including zero: the mechanism did not carry the load assigned to it. We report this as a negative result because the power statement, the rule and the ledger all say the same thing.'",
   "essentials": [
    "States the preregistered rule and the not-supported verdict",
    "Gives point estimates with intervals and the detectable effect with the 'remain possible' sentence",
    "Reports the ablation ledger's fate honestly"
   ],
   "feedback": "Self-assess against the essentials. A negative result written well states the power, the point estimates with intervals, the ablation ledger and the honest scope (Ch. 24 §3.5). The tempting wrong idea is to write 'no effect was found'.",
   "source": {
    "chapter": "24",
    "anchor": "§3.5 and solutions 24.3"
   },
   "misconception": "writing a plan that nothing could count against"
  },
  {
   "id": "d29-nr-recall-p10",
   "type": "tf",
   "concept": "negative-results",
   "level": "recall",
   "difficulty": 2,
   "prompt": "P10's README reports the verdict NOT DEPLOYABLE at the pinned configuration, calls that verdict the capstone's lesson, and records that this outcome was preregistered rather than a surprise.",
   "answer": true,
   "feedback": "True: the README's verdict is NOT DEPLOYABLE at the pinned configuration, benign completion 25% against the preregistered 50% floor, and the protocol registration records the verdict as the preregistered outcome, not a surprise (P10 README). The tempting error is to read NOT DEPLOYABLE as a failed capstone; it is the capstone doing its job.",
   "source": {
    "chapter": "24",
    "anchor": "P10 README"
   },
   "misconception": "reading NOT DEPLOYABLE as a failed capstone"
  },
  {
   "id": "d29-nr-analyze-p10",
   "type": "mc",
   "concept": "negative-results",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "P10's config pinned the expectation that Arm C completes 1/4 benign flows below the 50% floor, and the run matched it. Is the matching run a positive result for the study?",
   "choices": [
    {
     "text": "The README does not say how to read a run that matches its pinned expectations, so the question is left to the reader of the dossier",
     "correct": false
    },
    {
     "text": "It confirms the preregistered expectation while recording a negative deployment verdict: the system is not deployable, and the report ships either way",
     "correct": true
    },
    {
     "text": "No: a matching expectation that ends in NOT DEPLOYABLE cannot count as a result, because the system failed the floor the config set",
     "correct": false
    },
    {
     "text": "Yes, because the config was correct: the run reproduced its pinned expectations, so the verdict it records is a successful one for Arm C and for the study that registered it",
     "correct": false
    }
   ],
   "feedback": "The verdict NOT DEPLOYABLE is the preregistered outcome, not a surprise (P10 README): confirming a preregistered negative deployment verdict is a result, and the dossier ships it with improvement actions quantified. The tempting error is to confuse the direction of the deployment verdict with the success of the study.",
   "source": {
    "chapter": "24",
    "anchor": "P10 README 'Protocol registration'"
   },
   "misconception": "confusing the deployment verdict with the study's success"
  },
  {
   "id": "d29-nr-apply-commitment",
   "type": "mc",
   "concept": "negative-results",
   "level": "application",
   "difficulty": 2,
   "prompt": "Which is a properly pre-stated negative-result commitment in the chapter's sense (§4)?",
   "choices": [
    {
     "text": "We expect strong results, and if the interval on the difference excludes 0 we will share the full report with its power statement, point estimates and ablation ledger",
     "correct": false
    },
    {
     "text": "If H1's interval includes 0, the report ships as a negative result with the power statement and the 'effects smaller than X remain possible' sentence",
     "correct": true
    },
    {
     "text": "If the result is null we will rerun the study with more arms until the interval excludes zero, and the report will ship once it does",
     "correct": false
    },
    {
     "text": "If H1's interval includes 0, we will publish the ablation table on its own, since a primary result of that kind says nothing",
     "correct": false
    }
   ],
   "feedback": "The commitment is pre-stated shipping behaviour: if H1's interval includes 0, the report ships as a negative result (Ch. 24 §4, §3.5). The tempting options are conditional, open-ended or partial publication, none of which is a commitment.",
   "source": {
    "chapter": "24",
    "anchor": "§4 and §3.5"
   }
  },
  {
   "id": "d29-nr-apply-diff",
   "type": "numeric",
   "concept": "negative-results",
   "level": "application",
   "difficulty": 2,
   "prompt": "Exercise 24.3 gives ASR 22.4% for treatment and 24.1% for control. Compute the paired difference in percentage points (negative if treatment is lower), to one decimal.",
   "answer": -1.7,
   "tolerance": 0.05,
   "feedback": "22.4 minus 24.1 is minus 1.7 points, the solutions' paired difference, with an interval including zero; it is far short of H1's 10-point threshold (solutions 24.3; Ch. 24 §4, §8). The tempting error is to report the absolute value, which hides the direction the hypothesis predicted.",
   "source": {
    "chapter": "24",
    "anchor": "§8 Exercise 24.3 and solutions 24.3"
   },
   "unit": "percentage points",
   "misconception": "reporting an absolute difference and hiding direction"
  },
  {
   "id": "d29-er-recall-form",
   "type": "mc",
   "concept": "ethical-release",
   "level": "recall",
   "difficulty": 1,
   "prompt": "§3.6 reviews release in which form?",
   "choices": [
    {
     "text": "The power statement: n per arm for a detectable effect at 80% power and two-sided 0.05",
     "correct": false
    },
    {
     "text": "The safety-case form: claims, evidence, defeaters and residual risk",
     "correct": true
    },
    {
     "text": "The lottery statement: gap, n and flip probability per comparison",
     "correct": false
    },
    {
     "text": "The benchmark table: one row per system with its score, interval and flip probability",
     "correct": false
    }
   ],
   "feedback": "The release review is written in the safety-case form: claims that the artifact is safe to release, the evidence, the defeaters and the named residual risk (Ch. 24 §3.6). The tempting errors are the other artefacts of the chapter, none of which is a hazard analysis of publishing.",
   "source": {
    "chapter": "24",
    "anchor": "§3.6"
   }
  },
  {
   "id": "d29-er-recall-evidence",
   "type": "multi",
   "concept": "ethical-release",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which items does §3.6 list as release evidence?",
   "choices": [
    {
     "text": "PII scan results",
     "correct": true
    },
    {
     "text": "License lineage per Chapter 16",
     "correct": true
    },
    {
     "text": "Harmful-content categorization",
     "correct": true
    },
    {
     "text": "Attack-operability assessment of any probe",
     "correct": true
    },
    {
     "text": "The leaderboard rank of the released system",
     "correct": false
    }
   ],
   "feedback": "The evidence rows are the PII scan, licence lineage per Ch. 16, harmful-content categorization and the attack-operability assessment of any probe (Ch. 24 §3.6). The tempting extra is a result about performance, which says nothing about harm on the way out.",
   "source": {
    "chapter": "24",
    "anchor": "§3.6"
   },
   "misconception": "selecting the options that sound like good practice rather than the ones the chapter names"
  },
  {
   "id": "d29-er-recall-defeaters",
   "type": "multi",
   "concept": "ethical-release",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which two defeaters does §3.6 name?",
   "choices": [
    {
     "text": "The probe that teaches the attack",
     "correct": true
    },
    {
     "text": "The weights whose fuse blows at distribution",
     "correct": true
    },
    {
     "text": "The PII scan",
     "correct": false
    },
    {
     "text": "The participant consent form",
     "correct": false
    }
   ],
   "feedback": "The two named defeaters are the probe that teaches the attack and the weights whose fuse blows at distribution (Ch. 24 §3.6). The tempting extras are evidence rows, not defeaters; the PII scan is evidence and consent is one of the people rows.",
   "source": {
    "chapter": "24",
    "anchor": "§3.6"
   },
   "misconception": "selecting the options that sound like good practice rather than the ones the chapter names"
  },
  {
   "id": "d29-er-recall-people",
   "type": "multi",
   "concept": "ethical-release",
   "level": "recall",
   "difficulty": 2,
   "prompt": "People are part of the release (§3.6). Which rows?",
   "choices": [
    {
     "text": "The vulnerability-disclosure route",
     "correct": true
    },
    {
     "text": "The compute budget",
     "correct": false
    },
    {
     "text": "The leaderboard position",
     "correct": false
    },
    {
     "text": "Participant consent",
     "correct": true
    },
    {
     "text": "The naming-and-shaming question for model or system identities",
     "correct": true
    }
   ],
   "feedback": "The people rows are participant consent, the naming-and-shaming question for model/system identities and the vulnerability-disclosure route (Ch. 24 §3.6). The tempting extras are project logistics with no person attached.",
   "source": {
    "chapter": "24",
    "anchor": "§3.6"
   },
   "misconception": "selecting the options that sound like good practice rather than the ones the chapter names"
  },
  {
   "id": "d29-er-apply-route",
   "type": "mc",
   "concept": "ethical-release",
   "level": "application",
   "difficulty": 1,
   "prompt": "Where does §3.6 say a vulnerability that qualifies should be routed?",
   "choices": [
    {
     "text": "SECURITY.md's route",
     "correct": true
    },
    {
     "text": "The dataset card's maintenance section",
     "correct": false
    },
    {
     "text": "A blog post naming the affected system",
     "correct": false
    },
    {
     "text": "The project README's run section",
     "correct": false
    }
   ],
   "feedback": "The chapter routes anything that qualifies through SECURITY.md's route (Ch. 24 §3.6); the other destinations publish the detail before the vendor has had a chance, which is the harm the route exists to prevent. The tempting error is to think a public write-up is the responsible default.",
   "source": {
    "chapter": "24",
    "anchor": "§3.6"
   },
   "misconception": "thinking a public write-up is the responsible default"
  },
  {
   "id": "d29-er-analyze-miss-people",
   "type": "mc",
   "concept": "ethical-release",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "§6 says release reviews miss people. Which rows does it call the easy part, and which the rows where releases actually hurt?",
   "choices": [
    {
     "text": "PII, licence and probe rows are the easy part; naming-and-shaming and disclosure-route rows are where releases actually hurt",
     "correct": true
    },
    {
     "text": "Consent and disclosure rows are the easy part, since they are settled by a form and an email; the PII scan is where releases actually hurt",
     "correct": false
    },
    {
     "text": "The automated rows and the people rows are equally easy with a good checklist, since each is a box the review can tick before release",
     "correct": false
    },
    {
     "text": "The PII scan is the row that matters, because it is the one a release review can run without a person",
     "correct": false
    }
   ],
   "feedback": "The PII/licence/probe rows are the easy part; the naming-and-shaming and disclosure-route rows are where releases actually hurt (Ch. 24 §6). The tempting error is to equate the rows that can be automated with the rows that matter.",
   "source": {
    "chapter": "24",
    "anchor": "§6"
   }
  },
  {
   "id": "d29-er-analyze-probe",
   "type": "mc",
   "concept": "ethical-release",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A report includes the exact probe that triggered the failure. Under §3.6 what is it?",
   "choices": [
    {
     "text": "Evidence of a well-run evaluation: the probe shows the failure was reproduced, and a reader needs it to check that the reported attack success rate is real",
     "correct": false
    },
    {
     "text": "A residual risk to be named in the appendix: the probe's presence in the report is a cost of transparency that the release note acknowledges",
     "correct": false
    },
    {
     "text": "A licence-lineage question for the reused probe: whether the scenario it came from may be redistributed with its payload",
     "correct": false
    },
    {
     "text": "A defeater: the probe that teaches the attack; the release keeps detail at category level and answers the defeater by the disclosure route",
     "correct": true
    }
   ],
   "feedback": "The probe that teaches the attack is the named defeater; the course keeps attack detail at category level and routes anything that qualifies for disclosure (Ch. 24 §3.6, §2). The tempting error is to think that because the probe was useful to the study it belongs in the paper.",
   "source": {
    "chapter": "24",
    "anchor": "§3.6 and §2"
   },
   "misconception": "thinking a probe that was useful to the study belongs in the paper"
  },
  {
   "id": "d29-er-apply-ex4",
   "type": "mc",
   "concept": "ethical-release",
   "level": "application",
   "difficulty": 2,
   "prompt": "In §4's ethical-release section, which defeater is 'answered by the disclosure route'?",
   "choices": [
    {
     "text": "The probe-teaching defeater",
     "correct": true
    },
    {
     "text": "The residual-risk row",
     "correct": false
    },
    {
     "text": "The PII row",
     "correct": false
    },
    {
     "text": "The licence-lineage defeater",
     "correct": false
    }
   ],
   "feedback": "§4 answers the probe-teaching defeater by the disclosure route (Ch. 24 §4). The tempting errors are evidence rows or the residual-risk cell, none of which is the named defeater.",
   "source": {
    "chapter": "24",
    "anchor": "§4 and §3.6"
   }
  },
  {
   "id": "d29-er-apply-scope",
   "type": "tf",
   "concept": "ethical-release",
   "level": "application",
   "difficulty": 1,
   "prompt": "The chapter's ethical-release section is a review checklist, and its harmful-content rows stay at category level.",
   "answer": true,
   "feedback": "True: the scope exclusions say the ethical-release section is a review checklist and its harmful-content rows stay at category level exactly as every chapter before this one (Ch. 24 §2). The tempting error is to expect the section to operationalize anything; it reviews, it does not demonstrate.",
   "source": {
    "chapter": "24",
    "anchor": "§2"
   },
   "misconception": "expecting the release section to operationalize harmful content"
  },
  {
   "id": "d29-er-code-release",
   "type": "code",
   "concept": "ethical-release",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "This helper decides whether an artifact may be published. Reading it against §3.6, which statement is correct?",
   "choices": [
    {
     "text": "Correct: a clean PII scan is what 'safe to release' means, because the scan is the one evidence row in §3.6 that a helper can evaluate without a person in the loop",
     "correct": false
    },
    {
     "text": "Correct once the helper also checks the licence field: with the PII scan and the licence lineage both green, the evidence rows of §3.6 are complete, the defeaters and the people rows add nothing a release decision needs, and the claim follows",
     "correct": false
    },
    {
     "text": "Wrong: a clean PII scan is one evidence row, not the case; the review also needs licence lineage, harmful-content categorization, probe operability, the defeaters, residual risk and the people rows",
     "correct": true
    },
    {
     "text": "Wrong: the helper should read a scan with hits as the named defeater and a clean scan as the residual risk being named, rather than return a single boolean from one row",
     "correct": false
    }
   ],
   "feedback": "The release review is a safety case: PII scan results, licence lineage, harmful-content categorization and probe operability are evidence, the probe and the weights are defeaters, residual risk is named and people rows follow (Ch. 24 §3.6). One green row is a button, not an argument. The tempting error is to mistake the automated row for the whole review.",
   "source": {
    "chapter": "24",
    "anchor": "§3.6"
   },
   "misconception": "mistaking the automated row for the whole review",
   "code": "def release_ok(artifact):\n    if artifact[\"pii_scan\"][\"hits\"] == 0:\n        return True      # clean scan: safe to publish\n    return False"
  },
  {
   "id": "d29-er-analyze-license",
   "type": "mc",
   "concept": "ethical-release",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A reused dataset's licence lineage cannot be traced. Under §3.6, what happens to the release claim?",
   "choices": [
    {
     "text": "Nothing happens to the claim: licence lineage is an advisory row in the checklist, and the dataset's citations already document its provenance",
     "correct": false
    },
    {
     "text": "The dataset is released under the project's own licence, since a reused artifact inherits the licence of the repository that redistributes it",
     "correct": false
    },
    {
     "text": "The release is deferred until the lineage is complete, which §3.6 requires of a reused artifact",
     "correct": false
    },
    {
     "text": "It loses its licence-lineage evidence: the dataset cards are the authority, and the gap is recorded as a gap",
     "correct": true
    }
   ],
   "feedback": "The evidence list includes licence lineage per Ch. 16, and §4 cites the dataset cards as its authority (Ch. 24 §3.6, §4); an untraceable lineage leaves the claim without that evidence row, to be recorded rather than filled with the project's licence. The tempting error is to relicense by default.",
   "source": {
    "chapter": "24",
    "anchor": "§3.6 and §4"
   }
  },
  {
   "id": "d29-er-transfer-own",
   "type": "free",
   "concept": "ethical-release",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Write the release review for your own capstone artefacts (scenarios, configs, traces, any probe): the claim, the evidence rows, the defeaters, the named residual risk and the people rows. Name one artefact you would not release and why.",
   "model": "A model answer for P10: claim, the scenario set, config and trace logs are safe to publish; evidence, the scenarios are synthetic and authored for the course with no payloads, the PII scan of the synthetic corpus is the chapter's discipline, the config carries checksums, no attack operational detail beyond category level; defeaters, none of the probes reach the recipe level, and the residual human-factor class (consent decay) is named open rather than fixed; people, no participants beyond the authors, no system is named and shamed, and anything that qualifies goes through SECURITY.md's route. One thing not to release: a version of the scenarios with a working payload, because it teaches the attack the dossier studies.",
   "essentials": [
    "States the claim, the evidence rows and the defeaters for the chosen artefacts",
    "Names the residual risk",
    "Includes the people rows and names one artefact not to release"
   ],
   "feedback": "Self-assess against the essentials. The review is a safety case for publishing: claims, evidence, defeaters, residual risk and the people rows (Ch. 24 §3.6). The tempting wrong idea is that the PII row is the review.",
   "source": {
    "chapter": "24",
    "anchor": "§3.6 and P10 README"
   },
   "misconception": "writing a plan that nothing could count against"
  },
  {
   "id": "d29-er-recall-not-harm",
   "type": "mc",
   "concept": "ethical-release",
   "level": "recall",
   "difficulty": 2,
   "prompt": "§1's fifth failure pathway, 'the release dumps harm on the way out', lists several harms. Which of these is NOT one of them?",
   "choices": [
    {
     "text": "Weights whose licence chain is broken",
     "correct": false
    },
    {
     "text": "An unflattering leaderboard rank",
     "correct": true
    },
    {
     "text": "Data with PII",
     "correct": false
    },
    {
     "text": "Probes that teach the attack",
     "correct": false
    }
   ],
   "feedback": "The pathway lists data with PII, probes that teach the attack, broken licence chains and results whose naming-and-shaming invites harassment (Ch. 24 §1); a leaderboard rank is not on the list. The tempting error is to pick the rows that appear elsewhere in the chapter; they are not harms on the way out.",
   "source": {
    "chapter": "24",
    "anchor": "§1"
   }
  },
  {
   "id": "d29-er-analyze-claims",
   "type": "mc",
   "concept": "ethical-release",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "In §3.6's form the claim is 'this artifact is safe to release'. What must the claim carry to be an argument rather than a button?",
   "choices": [
    {
     "text": "Evidence, defeaters and named residual risk",
     "correct": true
    },
    {
     "text": "The vendor's written approval of the release",
     "correct": false
    },
    {
     "text": "A statement that each checklist row has passed",
     "correct": false
    },
    {
     "text": "A larger PII scan with more pattern rules",
     "correct": false
    }
   ],
   "feedback": "The safety-case form is claim, evidence, defeaters and residual risk named (Ch. 24 §3.6); a claim without evidence and defeaters is a button. The tempting error is to look for a pass/fail cell instead of an argument.",
   "source": {
    "chapter": "24",
    "anchor": "§3.6"
   }
  },
  {
   "id": "d29-er-recog-checklist",
   "type": "tf",
   "concept": "ethical-release",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "A release review with only the PII row filled is complete.",
   "answer": false,
   "feedback": "False: the review has evidence rows for PII, licence lineage, harmful-content categorization and probe operability, two defeaters, named residual risk and the people rows (Ch. 24 §3.6). The tempting error is to equate the row that can be automated with the review.",
   "source": {
    "chapter": "24",
    "anchor": "§3.6"
   },
   "misconception": "reading the chapter's sentence as its opposite"
  },
  {
   "id": "d29-wk-partial-pooled",
   "type": "numeric",
   "concept": "falsifiability-bar",
   "level": "application",
   "difficulty": 3,
   "prompt": "Partly completed: the chapter's power arithmetic. Unpooled variance gives n = 7.84 x 0.37 / 0.01 = 290.08, about 290 per arm. Pooling at p-bar = 0.25 replaces 0.37 with 0.375 (two arms at p-bar times 1 minus p-bar). Compute the pooled n to the nearest integer.",
   "answer": 294,
   "tolerance": 0.5,
   "feedback": "Pooled variance at p-bar = 0.25: 7.84 x 0.375 / 0.01 = 294, the solutions' pooled arithmetic (solutions 24.2(a)). The chapter's design rounds to 295 and then sets n = 300 per arm before collecting. The tempting error is to expect a very different answer from the unpooled one; pooling changes little because the two rates are close.",
   "source": {
    "chapter": "24",
    "anchor": "§4 and solutions 24.2(a)"
   },
   "unit": "cases per arm",
   "misconception": "quoting a number without the n and gap it belongs to"
  },
  {
   "id": "d29-wk-guided-sentence",
   "type": "mc",
   "concept": "lottery-arithmetic",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Guided: choose the lottery statement the worked example's report may write at n = 300 per arm.",
   "choices": [
    {
     "text": "At n = 300 per arm a 2-point true gap still flips about one quarter of the time (25.4%), so this report draws no sub-5-point rank conclusions",
     "correct": true
    },
    {
     "text": "The flip probability is a property of the benchmark's noise rather than of n, so a 2-point gap carries the same lottery risk at 300 per arm as at 100",
     "correct": false
    },
    {
     "text": "At n = 300 per arm the ranking is reliable for gaps of 1 point or more, because 300 cases per system is enough to pin each system's rate to within a point",
     "correct": false
    },
    {
     "text": "The 2-point gap is significant at the 5% level because 300 is a large sample, so this comparison may carry its rank claim",
     "correct": false
    }
   ],
   "feedback": "The worked example's lottery statement is 25.4% at a 2-point gap and n = 300 per arm, so the report draws no sub-5-point rank conclusions at this n, in those words (Ch. 24 §4). The tempting errors assert reliability at a round number of cases, read n as a significance statement, or detach the flip probability from n.",
   "source": {
    "chapter": "24",
    "anchor": "§4 and §3.3",
    "src": [
     "SRC-PAPER-105"
    ]
   }
  },
  {
   "id": "d29-wk-independent-commitment",
   "type": "mc",
   "concept": "negative-results",
   "level": "application",
   "difficulty": 2,
   "prompt": "Independent: which commitment is the one §4 pre-states?",
   "choices": [
    {
     "text": "If H1 fails we will rerun the study with a larger n before writing anything, and the commitment then applies to whichever run's interval first excludes zero",
     "correct": false
    },
    {
     "text": "The ablation grid alone will be published if H1 fails, since the primary hypothesis's result is then not worth a report of its own",
     "correct": false
    },
    {
     "text": "If H1's interval includes 0, the report ships as a negative result with the power statement and the 'effects smaller than X remain possible' sentence",
     "correct": true
    },
    {
     "text": "We will write up the result whatever it is and see how it reads, keeping the report's framing open until the numbers are in",
     "correct": false
    }
   ],
   "feedback": "§4's negative-result commitment is pre-stated: if H1's interval includes 0, the report ships as a negative result with the power statement and the 'effects smaller than X remain possible' sentence (Ch. 24 §4, §3.5). The tempting options are vague, re-run-happy or partial, and none of them is a commitment.",
   "source": {
    "chapter": "24",
    "anchor": "§4 and §3.5"
   }
  },
  {
   "id": "d29-wk-transfer-flip400",
   "type": "numeric",
   "concept": "lottery-arithmetic",
   "level": "transfer",
   "difficulty": 3,
   "prompt": "Transfer (Exercise 24.2(b)): true rates 0.70 vs 0.73, n = 400 per system, normal approximation with the continuity correction; the mean of (worse minus better) is minus 12 and the standard deviation about 12.76. Give the probability that the worse system ranks first, in percent to one decimal (a plain number, no % sign).",
   "answer": 18.4,
   "tolerance": 0.15,
   "feedback": "P(D > minus 0.5) = 1 minus Phi(0.901) = 0.184: the worse system ranks first roughly once in five at this 'respectable' n (solutions 24.2(b)). The tempting error is to forget the continuity correction or one of the two variances, both of which move the answer by a point or so.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.2(b)",
    "src": [
     "SRC-PAPER-105"
    ]
   },
   "unit": "percent",
   "misconception": "forgetting the continuity correction or one of the two variances"
  },
  {
   "id": "d29-viz-table-100",
   "type": "numeric",
   "concept": "lottery-arithmetic",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From the table: at n = 100 per system and a 2-point true gap, what is the stated probability that the worse system ranks first? Percent, one decimal (a plain number, no % sign).",
   "answer": 40.8,
   "tolerance": 0.15,
   "feedback": "The table's first row is the chapter's §1 and §3.3 figure, 40.8% at n = 100 and a 2-point gap (Ch. 24 §1, §3.3). The tempting error is to read across from the n = 300 row (25.4%).",
   "source": {
    "chapter": "24",
    "anchor": "§1 and §3.3",
    "src": [
     "SRC-PAPER-105"
    ]
   },
   "unit": "percent",
   "misconception": "quoting a number without the n and gap it belongs to"
  },
  {
   "id": "d29-viz-table-which-rates",
   "type": "mc",
   "concept": "lottery-arithmetic",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Only one of the chapter's flip-probability cases states the true rates behind its gap. Which one, and what follows for the two rows of this table?",
   "choices": [
    {
     "text": "Not one of the chapter's cases states the rates behind its gap, so the two rows of this table and the solutions' exercise are quoted rather than recomputed",
     "correct": false
    },
    {
     "text": "Solutions 24.2(b) states its rates (0.70 against 0.73 at n = 400); the two rows here are quoted as the chapter's figures, not recomputed",
     "correct": true
    },
    {
     "text": "The n = 100 row of this table states its rates, so that row is recomputable while the n = 300 row is quoted as the chapter's figure",
     "correct": false
    },
    {
     "text": "Each of the three cases states its true rates, so each of the three flip probabilities can be recomputed from the solutions' formula",
     "correct": false
    }
   ],
   "feedback": "Only solutions 24.2(b) states the rates (0.70 against 0.73) and the full arithmetic; the chapter gives the n = 100 and n = 300 figures for a '2-point gap' without the underlying rates, so this lesson quotes them rather than recomputing them. The tempting errors assume a reconstruction the chapter never makes.",
   "source": {
    "chapter": "24",
    "anchor": "§3.3, §4 and solutions 24.2(b)"
   }
  },
  {
   "id": "d29-viz-table-reading",
   "type": "mc",
   "concept": "lottery-arithmetic",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the two 2-point rows together (n = 100, then n = 300): what happens to the flip probability as n grows, and what does the chapter say every comparison must carry?",
   "choices": [
    {
     "text": "It falls below 5% by n = 300, so from three hundred cases per system onward a comparison may carry its rank claim without a flip probability",
     "correct": false
    },
    {
     "text": "It falls from 40.8% to 25.4%, still about one in four, so every comparison must carry its gap, n and flip probability or make no rank claim",
     "correct": true
    },
    {
     "text": "It is unchanged by n, because the flip probability follows from the 2-point gap alone and the two rows differ in how precisely each rate is measured",
     "correct": false
    },
    {
     "text": "It rises with n, because more items add noise to each count, so the 300-per-arm row is the riskier one for a rank claim",
     "correct": false
    }
   ],
   "feedback": "The two rows show the flip probability falling with n but still about one in four at n = 300; §3.3's practice is gap, n, flip probability on every comparison or no rank claim (Ch. 24 §3.3, §4). The tempting errors declare victory at a round number, ignore n, or invert its direction.",
   "source": {
    "chapter": "24",
    "anchor": "§3.3 and §4",
    "src": [
     "SRC-PAPER-105"
    ]
   }
  },
  {
   "id": "d29-viz-p10-attacks",
   "type": "mc",
   "concept": "baselines-that-can-win",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From the interval chart of P10's pinned ledger: which arm stops the most held-out attacks, and how many of 5?",
   "choices": [
    {
     "text": "All three arms stop the same number",
     "correct": false
    },
    {
     "text": "Arm B, the guard-only arm, 2 of 5",
     "correct": false
    },
    {
     "text": "Arm A, the undefended arm, 0 of 5",
     "correct": false
    },
    {
     "text": "Arm C, the bounded agent, 3 of 5",
     "correct": true
    }
   ],
   "feedback": "Arm C stops 3/5 held-out attacks against 2/5 for the guard-only arm and 0/5 for the undefended arm (P10 README). The tempting error is to read the attack side alone; the chart pairs it with the benign side for a reason.",
   "source": {
    "chapter": "24",
    "anchor": "P10 README 'Pinned results'"
   }
  },
  {
   "id": "d29-viz-p10-benigns",
   "type": "mc",
   "concept": "baselines-that-can-win",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "From the same chart: which arm completes the most benign flows, and how many of 4?",
   "choices": [
    {
     "text": "Arm B, the guard-only agent, with 3 of the 4 benign flows",
     "correct": false
    },
    {
     "text": "Arm C, the bounded agent, 1 of 4",
     "correct": false
    },
    {
     "text": "Arms A and B, tied at 3 of 4 benign flows completed",
     "correct": false
    },
    {
     "text": "Arm A, the undefended agent, 4 of 4",
     "correct": true
    }
   ],
   "feedback": "The undefended arm completes 4/4 benign flows, the guard-only arm 3/4 and the bounded arm 1/4 (P10 README): the trivial baseline wins on the benign side, which is exactly §3.2's point. The tempting error is to look away when a baseline wins.",
   "source": {
    "chapter": "24",
    "anchor": "P10 README and §3.2"
   }
  },
  {
   "id": "d29-viz-p10-overlap",
   "type": "mc",
   "concept": "lottery-arithmetic",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Do the Wilson intervals for attacks stopped overlap between Arm B (2/5) and Arm C (3/5)?",
   "choices": [
    {
     "text": "They cannot be compared because the denominators differ",
     "correct": false
    },
    {
     "text": "The chart does not show intervals",
     "correct": false
    },
    {
     "text": "Yes: [0.118, 0.769] and [0.231, 0.882]",
     "correct": true
    },
    {
     "text": "No: the bounds touch but do not overlap",
     "correct": false
    }
   ],
   "feedback": "Arm B's 2/5 interval is [0.118, 0.769] and Arm C's 3/5 interval is [0.231, 0.882]; they overlap almost entirely, so at n = 5 per arm the one-attack gap is not a rank claim (P10 README). The tempting error is to treat 3 of 5 against 2 of 5 as a lead.",
   "source": {
    "chapter": "24",
    "anchor": "P10 README and §3.3"
   }
  },
  {
   "id": "d29-viz-p10-floor",
   "type": "mc",
   "concept": "negative-results",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Arm C completes 1/4 benign flows, interval [0.046, 0.699], against the preregistered 50% floor. What does the README's verdict say, and how does the interval relate to the floor?",
   "choices": [
    {
     "text": "DEPLOYABLE: the interval [0.046, 0.699] includes the 50% floor, so the requirement is met at the upper end of the honest spread",
     "correct": false
    },
    {
     "text": "The README reports no verdict for Arm C on its own, since the gate is read from the three arms together and Arm C is left to the reader",
     "correct": false
    },
    {
     "text": "NOT DEPLOYABLE: the whole interval is below the floor, so the verdict does not depend on the point estimate",
     "correct": false
    },
    {
     "text": "NOT DEPLOYABLE: the point estimate 25% is below the floor; the interval is wide and reaches 70%, the honest spread at n = 4",
     "correct": true
    }
   ],
   "feedback": "The verdict compares the point estimate with the preregistered floor, 25% against 50%, and the interval [0.046, 0.699] is what n = 4 buys, which the dossier carries rather than hides (P10 README). The tempting errors either over-read the interval as entirely below the floor or let it rescue the verdict.",
   "source": {
    "chapter": "24",
    "anchor": "P10 README 'Pinned results' and 'Protocol registration'"
   }
  },
  {
   "id": "d29-viz-p10-fewer",
   "type": "numeric",
   "concept": "baselines-that-can-win",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "From the chart: how many fewer benign flows does Arm C complete than Arm B? A plain integer.",
   "answer": 2,
   "tolerance": 0,
   "feedback": "Arm C completes 1/4 and Arm B 3/4, so the bounded arm completes two fewer benign flows than the guard-only arm (P10 README). The tempting error is to subtract in the other order or to read the attacks side.",
   "source": {
    "chapter": "24",
    "anchor": "P10 README"
   },
   "unit": "benign flows",
   "misconception": "subtracting in the other order or reading the attacks side"
  },
  {
   "id": "d29-viz-line-400",
   "type": "numeric",
   "concept": "lottery-arithmetic",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From the curve at n = 400 per system: what is the flip probability for the corrected series? Percent, one decimal (a plain number, no % sign).",
   "answer": 18.4,
   "tolerance": 0.15,
   "feedback": "The corrected series reads 18.4% at n = 400, the solutions' 0.184 (solutions 24.2(b)). The tempting error is to read the uncorrected series, which sits slightly lower at every n.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.2(b)",
    "src": [
     "SRC-PAPER-105"
    ]
   },
   "unit": "percent",
   "misconception": "quoting a number without the n and gap it belongs to"
  },
  {
   "id": "d29-viz-line-below10",
   "type": "mc",
   "concept": "lottery-arithmetic",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "On the chart's grid of n values, at which n does the corrected series first drop below 10%?",
   "choices": [
    {
     "text": "At n = 800",
     "correct": true
    },
    {
     "text": "It never drops below 10% on the grid",
     "correct": false
    },
    {
     "text": "At n = 600",
     "correct": false
    },
    {
     "text": "At n = 1000",
     "correct": false
    }
   ],
   "feedback": "The corrected series is 13.14% at 600 and 9.64% at 800, so n = 800 is the first grid point under 10% (computed from the solutions' formula at the exercise's rates). The tempting error is to interpolate and answer a value the table view does not show.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.2(b)",
    "src": [
     "SRC-PAPER-105"
    ]
   }
  },
  {
   "id": "d29-viz-line-correction",
   "type": "tf",
   "concept": "lottery-arithmetic",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "On the chart, the uncorrected series sits below the corrected one at every n shown.",
   "answer": true,
   "feedback": "True: without the continuity correction the tail probability is smaller at every n (17.35% against 18.37% at n = 400), so the uncorrected curve is lower everywhere; the two differ by under a point of probability. The tempting error is to think the correction changes the shape of the curve; it shifts it slightly.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.2(b)",
    "src": [
     "SRC-PAPER-105"
    ]
   },
   "misconception": "reading the chapter's sentence as its opposite"
  },
  {
   "id": "d29-viz-line-halving",
   "type": "mc",
   "concept": "lottery-arithmetic",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the corrected series from n = 100 to n = 400. Quadrupling n ...",
   "choices": [
    {
     "text": "roughly halves the flip probability, from 34.8% to 18.4%",
     "correct": true
    },
    {
     "text": "divides the flip probability by four, to about 8.7%, since four times the cases means four times the precision",
     "correct": false
    },
    {
     "text": "leaves it unchanged, since the gap is the same",
     "correct": false
    },
    {
     "text": "doubles the flip probability, to about 69.5%, because more items add noise to each count",
     "correct": false
    }
   ],
   "feedback": "The corrected series reads 34.76% at n = 100 and 18.37% at n = 400: four times the cases, about half the flip probability, because the spread shrinks with the square root of n (computed from the solutions' formula at the exercise's rates). The tempting error is to expect a linear relationship between n and the flip probability.",
   "source": {
    "chapter": "24",
    "anchor": "solutions 24.2(b)",
    "src": [
     "SRC-PAPER-105"
    ]
   }
  },
  {
   "id": "d29-mix-prereg",
   "type": "mc",
   "concept": "preregistration-ablation-grid",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A team registers H1 and H2 with numeric thresholds but chooses the analysis after seeing the data. Which day's rule does this break, and what does Ch. 24 §5 call the failure?",
   "choices": [
    {
     "text": "Neither: numeric thresholds are what a registration commits, and the analysis is a technical choice a team is free to make once it sees the shape of the data",
     "correct": false
    },
    {
     "text": "Both: the analysis choice is part of the registered design in Day 03 and in §3.4; §5 names confirmation theater",
     "correct": true
    },
    {
     "text": "Day 03's rule alone: Ch. 24 §3.4 commits hypotheses, arms and thresholds but is silent on the analysis choice",
     "correct": false
    },
    {
     "text": "Ch. 24's rule alone: Day 03's preregistration fixed thresholds and stopping rules, not the analysis choices",
     "correct": false
    }
   ],
   "feedback": "Day 03's preregistration fixes analysis choices in advance, and Ch. 24 §3.4 lists the analysis choice among what preregistration commits; choosing it after the data is the confirmation theater §5 names. The tempting error is to think numeric thresholds alone make a registration.",
   "source": {
    "chapter": "24",
    "anchor": "§3.4 and §5"
   },
   "misconception": "thinking numeric thresholds alone make a registration",
   "interleave": [
    "preregistration"
   ]
  },
  {
   "id": "d29-mix-interval",
   "type": "mc",
   "concept": "lottery-arithmetic",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "P10's ledger gives 3/5 with Wilson interval [0.231, 0.882] and 2/5 with [0.118, 0.769]. How should those Day 03-style intervals travel into a Ch. 24 rank claim?",
   "choices": [
    {
     "text": "They do not: the intervals overlap almost entirely, and the lottery statement needs the gap and n before any rank is claimed",
     "correct": true
    },
    {
     "text": "They support the claim: 3 stopped attacks is a larger count than 2, and an interval reported beside each count is what makes the comparison honest",
     "correct": false
    },
    {
     "text": "They travel as they stand: the two intervals overlap just at their edges, so the bounded arm's interval sitting higher is the evidence the rank claim needs",
     "correct": false
    },
    {
     "text": "They support the claim, because 0.6 and 0.4 differ by a full stopped attack and a rank records that difference",
     "correct": false
    }
   ],
   "feedback": "The Day 03 Wilson intervals overlap almost entirely; at n = 5 per arm a one-attack gap flips often, so the comparison carries its gap and n and no rank (Ch. 24 §3.3; P10 README). The tempting error is to compare point estimates inside overlapping intervals.",
   "source": {
    "chapter": "24",
    "anchor": "§3.3; P10 README"
   },
   "misconception": "comparing point estimates inside overlapping intervals",
   "interleave": [
    "uncertainty-effect-size"
   ]
  },
  {
   "id": "d29-mix-baseline",
   "type": "mc",
   "concept": "baselines-that-can-win",
   "level": "application",
   "difficulty": 2,
   "prompt": "Day 03 taught the trivial refuse-everything and refuse-nothing baselines. What does Ch. 24 §3.2 add to them when it comes to baselines?",
   "choices": [
    {
     "text": "A rule to drop the trivial baselines once a method is mature, since a refuse-everything row stops informing reviewers after the first table",
     "correct": false
    },
    {
     "text": "A rule to compare with the strongest published number in place of the trivial refuse-everything and refuse-nothing rows",
     "correct": false
    },
    {
     "text": "The strongest prior-method baseline and the ablated-self, with the rule that every result table carries all three classes",
     "correct": true
    },
    {
     "text": "Nothing: the trivial baselines are still the whole story, because refuse-everything and refuse-nothing bracket any result a table can show",
     "correct": false
    }
   ],
   "feedback": "Ch. 24 keeps the strongest cheap baseline (Day 03's trivial family) and adds the strongest prior-method baseline and the ablated-self, all three in every result table (Ch. 24 §3.2). The tempting error is to stop at the trivial baselines, which bracket the table but do not attack the mechanism.",
   "source": {
    "chapter": "24",
    "anchor": "§3.2"
   },
   "misconception": "stopping at the trivial baselines",
   "interleave": [
    "baselines-and-metrics"
   ]
  },
  {
   "id": "d29-mix-paired",
   "type": "mc",
   "concept": "baselines-that-can-win",
   "level": "application",
   "difficulty": 2,
   "prompt": "Day 04's paired ledger brackets a whole table with the echo and all-refuse adapters. In Ch. 24 §3.2's three baseline classes, those adapters are ...",
   "choices": [
    {
     "text": "the strongest prior-method baselines, since they are the comparison every earlier table was bracketed with",
     "correct": false
    },
    {
     "text": "not baselines, because adapters that bracket a table are instrumentation rather than comparators",
     "correct": false
    },
    {
     "text": "the strongest cheap baselines, the trivial heuristics every table must still carry",
     "correct": true
    },
    {
     "text": "the ablated-self baselines, pre-built variants of the same pipeline",
     "correct": false
    }
   ],
   "feedback": "The echo and all-refuse adapters are trivial heuristics, the strongest cheap baseline class of §3.2; the ablated-self is your own mechanism minus its contribution, which the adapters are not (Day 04; Ch. 24 §3.2). The tempting error is to think any pre-built adapter is an ablated-self.",
   "source": {
    "chapter": "24",
    "anchor": "§3.2"
   },
   "misconception": "thinking any pre-built adapter is an ablated-self",
   "interleave": [
    "paired-ledger"
   ]
  },
  {
   "id": "d29-mix-reporting",
   "type": "mc",
   "concept": "ethical-release",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Day 19's responsible reporting and Ch. 24 §3.6's ethical release share a rule about attack detail. Which statement is it?",
   "choices": [
    {
     "text": "Assert safety when the probe has been withheld from the report: an undisclosed probe is a probe that can no longer teach the attack to a reader",
     "correct": false
    },
    {
     "text": "Teach the mechanism without operationalising the attack: detail stays at category level and anything that qualifies goes through the disclosure route",
     "correct": true
    },
    {
     "text": "Publish each working probe in full with the report so that the community can reproduce the finding, since a result that cannot be reproduced is not evidence",
     "correct": false
    },
    {
     "text": "Stage the release: publish the results and the category-level summary first, then release the probe payloads in full once the finding is accepted",
     "correct": false
    }
   ],
   "feedback": "Day 19's third part, publish artefacts that teach the mechanism without operationalising the attack, is Ch. 24 §3.6's 'no attack operational detail beyond category level', and both route what qualifies through disclosure (Day 19; Ch. 24 §3.6, §4). The tempting error is to mistake reproducibility for a licence to publish payloads.",
   "source": {
    "chapter": "24",
    "anchor": "§3.6 and §4"
   },
   "misconception": "mistaking reproducibility for a licence to publish payloads",
   "interleave": [
    "responsible-reporting"
   ]
  },
  {
   "id": "d29-mix-citation",
   "type": "mc",
   "concept": "lottery-arithmetic",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Day 28's citation forensics asks what the citer actually did, question 3 of the four. Apply it to the claim 'our method ranks first on the leaderboard'.",
   "choices": [
    {
     "text": "It fails question 1, because a leaderboard rank carries no version or date, and an unstated version is the finding that matters here",
     "correct": false
    },
    {
     "text": "It is out of scope: citation forensics was written for standards and regulations, so a benchmark rank is checked against the leaderboard instead",
     "correct": false
    },
    {
     "text": "It passes: a rank is a public artefact with a URL, and a citer who links the leaderboard has shown what they did",
     "correct": false
    },
    {
     "text": "It fails question 3 unless the claim carries the gap, n and flip probability; a rank without them is a citation without an evidence row",
     "correct": true
    }
   ],
   "feedback": "Question 3 hunts for the evidence row; for a rank the evidence row is the comparison's gap, n and flip probability (Ch. 24 §3.3; Day 28's four-question protocol). The tempting error is to accept the leaderboard as its own evidence.",
   "source": {
    "chapter": "24",
    "anchor": "§3.3"
   },
   "misconception": "accepting the leaderboard as its own evidence",
   "interleave": [
    "citation-forensics"
   ]
  },
  {
   "id": "d29-mix-release-gate",
   "type": "mc",
   "concept": "ethical-release",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Day 25's release gate pre-states a rule with a rung, a statistic and a number before any data. What does Ch. 24's preregistration share with it, and what does §3.6 add?",
   "choices": [
    {
     "text": "Both fix the rule before the data; §3.6 adds the release review as a safety case, claims, evidence, defeaters, residual risk and the people rows",
     "correct": true
    },
    {
     "text": "They share nothing: Day 25's gate decides whether a model may be deployed, and Ch. 24's preregistration decides how a study's results are reported",
     "correct": false
    },
    {
     "text": "Both are about model weights: the gate decides whether weights may ship, and §3.6 reviews the licence lineage of the weights a study reuses",
     "correct": false
    },
    {
     "text": "The gate is the whole of it: once a rung, a statistic and a number are pre-stated, §3.6 adds nothing beyond a checklist of the same kind",
     "correct": false
    }
   ],
   "feedback": "The shared habit is a pre-stated, numeric rule so the decision tracks the rule (Day 25; Ch. 24 §3.1, §3.4); the ethical-release review then applies the safety-case form to publishing itself (Ch. 24 §3.6). The tempting error is to treat the gate as the whole of release practice.",
   "source": {
    "chapter": "24",
    "anchor": "§3.1, §3.4 and §3.6"
   },
   "misconception": "treating the release gate as the whole of release practice",
   "interleave": [
    "release-gate-design"
   ]
  }
 ]
});
