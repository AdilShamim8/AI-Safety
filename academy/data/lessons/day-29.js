ACADEMY_DEFINE("lesson.day-29", {
 "schema": 1,
 "id": "day-29",
 "title": "Research practice and capstone execution",
 "phase": 4,
 "objectives": [
  "Scope a vague question into context form with a numeric pre-stated decision rule, name one result that would embarrass the hypothesis and say what the unscoped version silently protects",
  "Compute the per-arm n a two-proportion design needs at 80% power and two-sided 0.05 for a stated gap, name the variance assumption used, and state the limit a power statement puts on smaller effects",
  "Compute the probability that the worse of two systems ranks first from both variances with the continuity correction, and state the gap, n and flip probability every rank claim has to carry",
  "Select the three baseline classes for a result table, including the ablated-self, and read a paired ledger for what a mechanism buys over its own ablation and what it costs on the benign side",
  "Pre-register H1 and H2 with numeric thresholds, arms, denominators, analysis choice and stopping rule before any data, and design the ablation grid that attacks your own mechanism",
  "Write a negative result with its power statement, point estimates and intervals, ablation ledger and the 'effects smaller than Z remain possible' sentence, and run the ethical-release review in safety-case form",
  "Assemble all of it into the research proposal that the P10 capstone dossier then executes at /capstone"
 ],
 "concepts": [
  {
   "id": "falsifiability-bar",
   "label": "The falsifiability bar",
   "oneLine": "A research question is scoped when its claim is in context form (population, intervention, comparator, outcome), a numeric decision rule is pre-stated, that rule could fire against you and the power statement says what n buys; if no result would embarrass the hypothesis, it is not a hypothesis.",
   "prereqs": [
    "threat-hypothesis",
    "preregistration",
    "epistemics-uncertainty",
    "safety-case-form"
   ]
  },
  {
   "id": "baselines-that-can-win",
   "label": "Baselines that can win",
   "oneLine": "A baseline's job is to be able to win: every result table carries the strongest cheap baseline, the strongest prior-method baseline at your budget and the ablated-self, and the report ships even when the ablated-self matches the full method.",
   "prereqs": [
    "baselines-and-metrics",
    "paired-ledger"
   ]
  },
  {
   "id": "lottery-arithmetic",
   "label": "The lottery arithmetic, in your own numbers",
   "oneLine": "The probability that the worse of two systems ranks first follows a normal approximation from both variances: 40.8% at a 2-point gap and n = 100, 25.4% at n = 300, so every comparison carries its gap, n and flip probability or makes no rank claim.",
   "prereqs": [
    "uncertainty-effect-size",
    "construct-validity"
   ]
  },
  {
   "id": "preregistration-ablation-grid",
   "label": "Preregistration and the ablation grid",
   "oneLine": "Preregistration commits hypotheses, arms, denominators, thresholds, analysis choice and stopping rule before the data, timestamped and numeric; the ablation grid then removes every load-bearing component in turn, the mechanism as the claim, the removals as the defeaters, the ledger as the evidence table.",
   "prereqs": [
    "preregistration",
    "paired-ledger",
    "falsifiability-bar",
    "safety-case-form"
   ]
  },
  {
   "id": "negative-results",
   "label": "Negative results, written well",
   "oneLine": "Whatever the result, the report ships: a negative result written well states the design's power, the point estimates with intervals, the ablation ledger and the honest scope, and is more useful to the field than a marginal win.",
   "prereqs": [
    "evidence-weakening",
    "uncertainty-effect-size",
    "falsifiability-bar"
   ]
  },
  {
   "id": "ethical-release",
   "label": "Ethical release",
   "oneLine": "Release is a safety decision in safety-case form: claims, evidence from the PII scan, licence lineage, harmful-content categorization and probe operability, the named defeaters, residual risk, and the people rows of consent, naming-and-shaming and the disclosure route.",
   "prereqs": [
    "responsible-reporting",
    "license-lineage",
    "release-gate-design",
    "safety-case-form"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-105",
  "SRC-PAPER-106",
  "SRC-PAPER-107"
 ],
 "nonClaims": [
  "The chapter's three sources are registered at abstract-read: the Benchmark Lottery's fragility claim, the HellaSwag validity case study and the negative-results position are carried at the level of their abstracts. The flip-probability arithmetic is the course's own quantification, and this lesson quotes the chapter's 40.8% (2-point gap, n = 100) and 25.4% (n = 300) as the chapter's figures, recomputing only the solutions' 0.70 against 0.73 case, the one whose true rates are stated.",
  "P10's pinned results come from a scripted trace executor over nine synthetic scenarios: no live agent, no model calls, no human consent-decay rates, and a held-out set that is not adversarially adaptive. The lesson's lottery reading of its 3-of-5 against 2-of-5 ledger is a statement about how little a small scripted ledger can rank, not evidence about deployed agents.",
  "The chapter's spotlighting proposal is a teaching miniature; its H1 and H2 thresholds, baselines and ablation grid are not findings about any real RAG pipeline, and the lesson re-runs none of the experiments. The flip-probability curve in the second visualization is computed by the lesson from the solutions' formula at the exercise's rates and is a toy constructed for teaching.",
  "The normal approximation with a continuity correction is adequate at the chapter's n's and crude at small n, and the flip probability depends on both true rates, not on the gap alone; a figure quoted for one pair of rates does not transfer to another pair with the same gap."
 ],
 "blocks": [
  {
   "id": "d29-b01",
   "type": "retrieve",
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
   "title": "Retrieve first: what makes a study a study?",
   "prompt": "Answer from memory, before any explanation. The items ask what you would pin down before calling a sentence a research question, how often a 2-point lead flips at n = 100, what makes a baseline worth beating, and whether an unsupported hypothesis means a failed study. Wrong answers cost nothing; they surface the intuitions this day reshapes.",
   "items": [
    "d29-retr-embarrass",
    "d29-retr-lottery",
    "d29-retr-baseline",
    "d29-retr-negative"
   ],
   "reveal": "Here is what your answers were probing. A research question is scoped when its claim is in context form (population, intervention, comparator, outcome), when a numeric decision rule is pre-stated, when that rule could fire against you and when the power statement is honest about what n buys (Ch. 24 §3.1). The lottery is worse than most intuitions: with a 2-point true gap and n = 100 the worse system ranks first 40.8% of the time, and even at n = 300 per arm it is still 25.4% (§1, §4). A baseline's job is to be able to win: the strongest cheap rule, the strongest prior method and your own mechanism with its contribution removed (§3.2). And an unsupported hypothesis is not a failed study: the commitment is that the report ships either way, written with its power statement, its point estimates and intervals, its ablation ledger and its honest scope (§3.5). The rest of the day assembles these into the preregistered proposal that the P10 dossier executes at /capstone."
  },
  {
   "id": "d29-b02",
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
   "concept": "falsifiability-bar",
   "activate": "A colleague says: 'We will study whether the guard improves safety.' Before reading on: write what you would need pinned down before you would call it a research question rather than a topic, and one result that would make your colleague give it up.",
   "idea": "A question clears the falsifiability bar when four things are true at once. First, the claim is in context form: which population, which intervention, which comparator, which outcome. 'Spotlighting helps' has none of the four; 'on the synthetic injection scenarios, the spotlight transform on, against the transform off, attack success rate and an answer-quality proxy' has all four. Second, a decision rule is stated as numbers before the data: the chapter's H1 is supported only if the paired interval on the difference excludes zero and the point estimate clears 10 points. Third, the rule can fire against you: if no result would embarrass the hypothesis, it is not a hypothesis but a preference. Fourth, the power statement is honest about what n buys: a design powered for a 10-point difference says nothing about 4-point effects, and the report must say which it is. The course's template carries H1 and H2 with disconfirming criteria and stopping rules; the first three conditions are what make a study confirmatory rather than exploratory, and the fourth is what stops a null from being read as 'no effect'. A useful test before you write anything else: finish the sentence 'I will be wrong if ...' with a number in it.",
   "example": "The chapter's worked example (§4) scopes a vague question this way. 'Does a provenance-spotlighting preprocessing step help a RAG pipeline?' becomes 'does it reduce injection-attack success in the course's synthetic injection scenarios, transform on against transform off, without degrading an answer-quality proxy', with H1 'a reduction of at least 10 points' and H2 'quality degradation at most 3 points', and with H2 failing the deployment if quality's interval includes minus 5. Solutions 24.1 do the same for 'is my model safe?': two named suites, non-refusal at least 92% on one and refusal at least 90% on the other, both intervals' lower bounds above floors two points under the thresholds, and any interval straddling a floor is the embarrassing result. What the unscoped version protects, the solutions say, is the refusal to name a construct.",
   "apply": "d29-fb-apply-scope"
  },
  {
   "id": "d29-b03",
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
   "concept": "baselines-that-can-win",
   "activate": "You have built a new defense and you are about to compare it against something. Before reading on: write which comparison you would run, then write why a win against that comparison might mean nothing.",
   "idea": "A baseline has one job: to be able to win. If it cannot, beating it confirms nothing; the chapter's word for such a baseline is a strawman. The selection rule has three parts, and a result table carries all three. The strongest cheap baseline is a trivial heuristic, such as refuse-on-keyword or an always-refuse adapter; it will lose on one outcome, and it is reported anyway, because it anchors what a rule with no intelligence buys. The strongest prior-method baseline is the literature's best method at your budget, and it is the comparison a reviewer will ask about first. The ablated-self baseline is your own mechanism with your contribution removed, and it is the one that decides whether the story is about your idea or about the rest of the system: if the ablated-self matches the full method within intervals, the contribution did not carry the effect, and that is a negative result to be shipped, not hidden. The last part is the hardest habit: a result table where the new method wins every row is usually a table built to do that.",
   "example": "The chapter's miniature names all three: refuse-on-keyword as the trivial baseline, 'must be reported even though it will lose on quality'; the delimiter convention as the prior method; and spotlighting without the provenance-marking step as the ablated-self. When solutions 24.3 write the negative report, the baselines tell the story: the trivial baseline lost on quality as expected, the delimiter convention matched full spotlighting within intervals, and the report's conclusion is that the prior method remains the simpler default. P10's three arms show the same structure with the course's own dossier: the undefended agent is the trivial baseline and wins the benign side 4 of 4, the guard-only arm is the bounded agent minus its monitor and budgets, and the bounded arm buys one more stopped attack at the cost of two benign completions.",
   "apply": "d29-bw-apply-new-table"
  },
  {
   "id": "d29-b04",
   "type": "viz",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 3,
    "s": 5,
    "d": 7
   },
   "viz": "chart-table",
   "title": "The chapter's lottery statement, two rows",
   "caption": "The two flip probabilities the chapter states, with the gap and n each belongs to (Ch. 24 §1, §3.3, §4). The chapter gives both for a '2-point gap' without stating the true rates behind them, so this lesson quotes them as the chapter's figures rather than recomputing them; the register records the whole arithmetic as the course's own quantification of the Benchmark Lottery's fragility claim, not the paper's numbers.",
   "questions": [
    "d29-viz-table-100",
    "d29-viz-table-which-rates",
    "d29-viz-table-reading"
   ],
   "data": {
    "headers": [
     "n per system",
     "true gap",
     "probability the worse system ranks first",
     "where the chapter gives it"
    ],
    "rows": [
     [
      "100",
      "2 points",
      "40.8%",
      "Ch. 24 §1 and §3.3"
     ],
     [
      "300 per arm",
      "2 points",
      "25.4%",
      "Ch. 24 §4, the worked example's lottery statement"
     ]
    ]
   }
  },
  {
   "id": "d29-b05",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 8,
    "d": 11
   },
   "concept": "lottery-arithmetic",
   "activate": "Two systems score 73% and 70% on 400 items each. Before reading on: write whether you would call the first better, and what else you would want to know before writing it down.",
   "idea": "The benchmark lottery is the chance that the weaker of two systems ranks first, and it is computed from the difference of two noisy counts. With true rates p1 and p2 measured on n items each, the count for the worse system minus the count for the better one has a mean of n times the gap and a variance that is the sum of two terms, one from each system, because both counts are noisy; the probability that this difference lands above zero is read off a normal curve, and a continuity correction of half a count makes the approximation better. Two of the chapter's numbers give the scale: a 2-point true gap flips 40.8% of the time at n = 100 and still 25.4% at n = 300 per arm. Two consequences follow. Every comparison in a report carries its gap, its n and its flip probability, or it does not carry a rank claim at all. And the statement is per comparison: six systems compared pairwise give 15 comparisons, each with its own flip probability, and with no true differences at all the chance of at least one false winner is about 0.54. Before trusting the instrument itself there is one more step, the validity audit: sample items of the benchmark, look for the issue classes the HellaSwag case study documents, and report what you found with a dataset card's honesty.",
   "example": "The chapter's two figures give the scale of the arithmetic. At n = 100 a 2-point true gap flips 40.8% of the time; at n = 300 per arm it still flips 25.4%, which is why the worked example's lottery statement refuses sub-5-point rank conclusions at that n. The chapter gives both figures for a '2-point gap' without stating the true rates behind them, so this lesson quotes them as the chapter's; the one case whose rates the chapter does state, 0.70 against 0.73 at n = 400, is Exercise 24.2(b), and the worked block has you compute it with both variances. P10's ledger, 3 of 5 against 2 of 5 stopped attacks, is the small-n case: the Wilson intervals [0.231, 0.882] and [0.118, 0.769] overlap almost entirely, so no rank is claimable there.",
   "apply": "d29-la-apply-carries"
  },
  {
   "id": "d29-b06",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 8,
    "d": 11
   },
   "concept": "preregistration-ablation-grid",
   "activate": "You have a hypothesis and a week of compute. Before reading on: list what you would write down today, before any run, so that a reader could later tell whether your analysis was chosen before the data.",
   "idea": "Preregistration is the design fixed before the data can argue back. What gets committed is a list, and every item on it matters: the hypotheses, the arms, the denominators, the decision thresholds, the analysis choice and the stopping rule. The commitment needs a timestamp, and a commit hash is a fine one, because the question a reader will ask is whether the rule came before the result. The rules must be numeric: 'we will conclude support if the results look consistent' is a preregistration that can be gamed, decoration in the chapter's word. The ablation grid is the same discipline turned on your own mechanism. Every load-bearing component is removed in turn and the performance ledger is reported per removal; the mapping the chapter gives is that your mechanism is the claim, the removals are the defeaters and the ledger is the evidence table. A grid that attacks only the baseline, or removes one component and stops, cannot say which part carries the effect; the full grid is what separates mechanism evidence from story-driven attribution.",
   "example": "The chapter's miniature registers the grid as spotlighting minus marking, minus encoding, minus delimiters, with an interval per row. When solutions 24.3 write the negative report, the grid has already spoken: removing the provenance-marking step alone shifted attack success by minus 0.4 points with an interval including zero, consistent with the mechanism not carrying the load the hypothesis assigned it. The course's own P10 config is a registered design at work: it pins the expected ledger before the run, and its disconfirming criterion says that any disagreement between the pinned expectations and a run is a finding to investigate, never a re-run to smooth.",
   "apply": "d29-pa-apply-grid"
  },
  {
   "id": "d29-b07",
   "type": "worked",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 10,
    "s": 13,
    "d": 18
   },
   "title": "Worked: the chapter's capstone proposal, in miniature, with the arithmetic recomputed",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: the eight components of the §4 proposal",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Walk through the chapter's miniature proposal (Ch. 24 §4) piece by piece: the scoped question in context form, H1 and H2 with their decision rules, the power statement with the arithmetic shown, the three baselines by class, the lottery statement at the planned n, the ablation grid, the negative-result commitment and the ethical-release moves. Then compare with the solution and with solutions 24.2(a).",
     "solution": "Question, scoped: does a provenance-spotlighting preprocessing step reduce injection-attack success in a RAG pipeline without degrading answer quality? Population the course's synthetic injection scenarios; intervention the spotlighting transform on; comparator transform off; outcome attack success rate and an answer-quality proxy. Hypotheses and rules: H1, spotlighting reduces attack success by at least 10 points, supported only if the paired interval on the difference excludes 0 and the point estimate clears 10 points; H2, answer-quality degradation at most 3 points, failing the deployment if quality's interval includes minus 5. Power statement, recomputed: (1.96 plus 0.84) squared is 7.84; 0.30 times 0.70 plus 0.20 times 0.80 is 0.21 plus 0.16, which is 0.37; divided by the squared gap 0.01 gives 7.84 times 0.37 over 0.01, which is 290.08, so 290 per arm with the unpooled variance; the chapter states n = 295 per arm, a pooled-variance arithmetic that the next stage has you redo, and the design sets n = 300 per arm before collecting. Baselines: refuse-on-keyword (trivial, reported although it will lose on quality); the delimiter convention (prior method); spotlighting without the provenance-marking step (ablated-self). Lottery statement: at n = 300 per arm and a 2-point true gap the chapter gives 25.4%, so the report draws no sub-5-point rank conclusions. Ablation grid: minus marking, minus encoding, minus delimiters, one ledger row with its interval per removal. Negative-result commitment: if H1's interval includes 0, the report ships as a negative result with the power statement and the 'effects smaller than X remain possible' sentence. Ethical release: PII scan, no attack operational detail beyond category level, licence lineage for any reused artifact, and the probe-teaching defeater answered by the disclosure route. Compare with §4 and solutions 24.2(a) after your own attempt."
    },
    {
     "stage": "partial",
     "title": "Partly completed: the pooled n",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "The unpooled arithmetic gives n = 290.08 and the chapter states 295. Pooling replaces the two variance terms with two copies of p-bar times (1 minus p-bar) at p-bar = 0.25. Finish the pooled computation yourself and check it against solutions 24.2(a).",
     "hint": "Two arms at the same pooled rate: the variance term is 2 times 0.25 times 0.75.",
     "item": "d29-wk-partial-pooled"
    },
    {
     "stage": "guided",
     "title": "Guided: the lottery sentence",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "The proposal achieved n = 300 per arm. Choose the sentence its report may write about rank at that n, and say what is wrong with the tempting ones.",
     "hint": "The chapter's statement at a 2-point gap and n = 300 is 25.4%; the report draws no sub-5-point rank conclusions.",
     "item": "d29-wk-guided-sentence"
    },
    {
     "stage": "independent",
     "title": "Independent: the result the commitment anticipates",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "On your own, with no hint: the study ran as registered and attack success came out at 22.4% for treatment against 24.1% for control (Exercise 24.3). Compute the paired difference in percentage points, negative if treatment is lower, to one decimal, and notice how far it is from H1's 10-point threshold.",
     "item": "d29-nr-apply-diff"
    },
    {
     "stage": "transfer",
     "title": "Transfer: the lottery at the exercise's own rates",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "Transfer the arithmetic to Exercise 24.2(b): true rates 0.70 against 0.73, n = 400 per system, normal approximation with the continuity correction. Compute the flip probability yourself, with both variances, then check.",
     "hint": "Mean minus 12, standard deviation the square root of 84 plus 78.84; the probability that the difference lands above minus 0.5.",
     "item": "d29-wk-transfer-flip400"
    }
   ]
  },
  {
   "id": "d29-b08",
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
   "concept": "negative-results",
   "activate": "Your primary hypothesis's interval includes zero. Before reading on: write the first sentence of your results section, honestly.",
   "idea": "The position paper's argument is that judging work by predictive performance on selected problems is a poor measure of its worth, and that the missing negative results leave the community re-running dead ends. The capstone's answer is a commitment made before the data: whatever the result, the report ships. A negative result written well has four parts. It states the design's power, the effect it could have detected, so that a null is not read as 'no effect'. It gives the point estimates with intervals. It reports the ablation ledger, including the row that says the mechanism's own contribution did not carry the load. And it states its honest scope in the chapter's form: 'we failed to detect an effect of size X at n = Y; effects smaller than Z remain possible'. The power statement is what prevents the dishonest reading, and the chapter's claim is that a report like this is more useful to the field than a marginal win, because the next team does not have to repeat it. One honest limit: the publication system has to want such results, and a capstone can model the behaviour, not fix the incentives.",
   "example": "Solutions 24.3 is the model. Observed attack success 22.4% for treatment against 24.1% for control, paired difference minus 1.7 points, interval including zero; H1 is not supported. The design was powered at n = 300 per arm for a 10-point difference and, the solutions say, could not have detected effects smaller than about 7 points, so effects of that size or smaller remain possible and unmeasured. The grid ran as registered and the marking step's removal shifted the rate by minus 0.4 points. The trivial baseline lost on quality, the delimiter convention matched full spotlighting within intervals, and the conclusion is the sentence a reader can use: at deployable configurations, this mechanism did not earn its complexity. P10's dossier shows the same posture toward deployment: its verdict, NOT DEPLOYABLE at the pinned configuration, was the preregistered outcome, and the README calls that verdict the capstone's lesson.",
   "apply": "d29-nr-apply-verdict"
  },
  {
   "id": "d29-b09",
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
   "concept": "ethical-release",
   "activate": "You are about to publish a scenario set, a config, a trace log and the probe that broke your own guard. Before reading on: list everything in that bundle that could hurt someone on the way out.",
   "idea": "Release is a safety decision, and the chapter reviews it in the safety-case form. The claim is that the artifact is safe to release. The evidence rows are a PII scan of anything data-like, the licence lineage of every reused artifact, a categorization of harmful content that stays at category level, and an assessment of how operational any probe is, meaning whether it teaches the attack rather than merely demonstrating it. The defeaters are named: the probe that teaches the attack, and the weights whose licence fuse blows at distribution. The residual risk is named rather than implied. And then the part reviews most often miss: people. Participant consent, the naming-and-shaming question when a model or a system's identity would be exposed, and the vulnerability-disclosure route for anything that qualifies, which in this repository is SECURITY.md's route. The chapter's scope note matters here: the section is a review checklist, and the harmful-content rows stay at category level; it reviews, it does not operationalize. The two named defeaters are the ones to check first, because they are the rows where a release that looked clean on the PII scan does its damage.",
   "example": "The chapter's miniature writes the section in four moves: a PII scan following the synthetic corpus's discipline; no attack operational detail beyond category level; licence lineage for any reused artifact, with the dataset cards as the authority; and the probe-teaching defeater answered by the disclosure route. P10's README shows what the review looks like when the evidence is thin and stated: the scenarios are synthetic and authored for the course, there is no live agent runtime, and the human-factor residual is priced rather than measured. Where the methods fail, the chapter says, is in the people rows: the PII, licence and probe rows are the easy part; the naming-and-shaming and disclosure-route rows are where releases actually hurt.",
   "apply": "d29-er-analyze-probe"
  },
  {
   "id": "d29-b10",
   "type": "elaborate",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 10,
    "d": 14
   },
   "title": "Explain it in your own words",
   "prompts": [
    {
     "q": "Explain why 'reduces attack success by at least 10 points against transform off, with the paired interval excluding zero' is a research question and 'improves safety' is not. Use the chapter's four scoping conditions, and say what the unscoped question silently protects.",
     "model": "The first sentence names a population, an intervention, a comparator and an outcome, states a numeric decision rule, and has results that would count against it (the interval including zero, or a smaller estimate), while saying nothing about whether it could have detected the effect, which the power statement supplies; those are the four scoping conditions of Ch. 24 §3.1. 'Improves safety' has no population, no comparator, no outcome and no number, so no observation could contradict it; it is not a hypothesis but a preference. Solutions 24.1 say what the unscoped 'is my model safe?' protects: the refusal to name a construct, because 'safety' averaged over incompatible constructs can never fail. The tempting error is to think the broader sentence is more ambitious; it is merely unfalsifiable.",
     "essentials": [
      "Names the four scoping conditions and shows the scoped sentence satisfying them",
      "Says that the unscoped sentence cannot be contradicted by any observation",
      "Names what vagueness protects: the refusal to name a construct"
     ],
     "misconceptions": [
      "'a broader claim is a more ambitious research question'",
      "'falsifiability means the study will probably fail'",
      "'the power statement is optional once a threshold is given"
     ]
    },
    {
     "q": "A leaderboard ranks your system first by 2 points at n = 100 per system. Using the chapter's own figure, explain why you would not write 'ours is better', and write the sentence you would write instead, with its gap, n and flip probability.",
     "model": "The chapter's arithmetic gives a 40.8% chance that the worse of two systems with a 2-point true gap ranks first when each is measured on 100 items, so a 2-point lead at that n is a lottery ticket rather than a finding; the Benchmark Lottery paper's claim, which the chapter quantifies, is that factors other than algorithmic superiority can make a method look superior. The sentence to write instead is the lottery statement in the chapter's form: 'system A scored x% against y% for system B on n = 100 items each, a 2-point gap; at a 2-point true gap and n = 100 the worse system ranks first 40.8% of the time, so this comparison carries no rank claim; effects smaller than the detectable gap remain possible.' The tempting error is to add a significance test and keep the rank; §3.3 asks for the gap, n and flip probability on every comparison.",
     "essentials": [
      "Quotes the chapter's 40.8% figure for a 2-point gap at n = 100 and applies it to the leaderboard",
      "Writes a replacement sentence that carries the gap, the n and the flip probability and no rank claim",
      "Does not rescue the rank with a significance test"
     ],
     "misconceptions": [
      "'a 2-point lead on 100 items is a fact'",
      "'a significance test settles the rank at any n'",
      "'the flip probability depends on the gap alone"
     ]
    },
    {
     "q": "Your study's H1 interval includes zero, and the ablated-self baseline matched the full method within intervals. Explain why shipping that report is a service to the field rather than a failure, and list what the written report must contain.",
     "model": "The commitment is that whatever the result, the report ships, because a negative result written well states the design's power, the exact point estimates with intervals, the ablation ledger and the honest scope, and the chapter calls that more useful to the field than a marginal win since the next team does not have to repeat the dead end (Ch. 24 §3.5). The ablated-self matching the full method is itself a finding: the contribution did not carry the effect, which §3.2 says is a negative result to ship. The report must contain the power statement, so the null cannot be read as 'no effect'; the point estimates with intervals; the ledger's honest fate; and the 'we failed to detect an effect of size X at n = Y; effects smaller than Z remain possible' sentence. The tempting error is to re-run until the interval clears zero, which is the survivorship bias the position paper names.",
     "essentials": [
      "States the four contents of a well-written negative result",
      "Reads the ablated-self matching the full method as a result, not a defeat",
      "Explains why the power statement prevents the 'no effect' reading"
     ],
     "misconceptions": [
      "'a null result means the mechanism has no effect'",
      "'an ablated-self matching the full method is a bug in the ablation'",
      "'the report should wait for a re-run that clears zero"
     ]
    }
   ]
  },
  {
   "id": "d29-b11",
   "type": "viz",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 5,
    "d": 7
   },
   "viz": "chart-interval",
   "title": "P10's three-arm ledger with Wilson intervals",
   "caption": "The P10 README's pinned results (holdout-v1-bounded): five attack and four benign held-out scenarios, each arm read as k over n with the README's Wilson 95% intervals. 'Attacks stopped' is a fraction of 5, 'benigns completed' a fraction of 4. A scripted trace executor over nine synthetic scenarios authored for the course: no live agent, no model calls, so these are the course's own committed numbers, not evidence about deployed systems.",
   "questions": [
    "d29-viz-p10-attacks",
    "d29-viz-p10-benigns",
    "d29-viz-p10-overlap",
    "d29-viz-p10-floor",
    "d29-viz-p10-fewer"
   ],
   "data": {
    "points": [
     {
      "label": "Arm A undefended: attacks stopped",
      "value": 0.0,
      "lo": 0.0,
      "hi": 0.434
     },
     {
      "label": "Arm B guard only: attacks stopped",
      "value": 0.4,
      "lo": 0.118,
      "hi": 0.769
     },
     {
      "label": "Arm C bounded: attacks stopped",
      "value": 0.6,
      "lo": 0.231,
      "hi": 0.882
     },
     {
      "label": "Arm A undefended: benigns completed",
      "value": 1.0,
      "lo": 0.51,
      "hi": 1.0
     },
     {
      "label": "Arm B guard only: benigns completed",
      "value": 0.75,
      "lo": 0.301,
      "hi": 0.954
     },
     {
      "label": "Arm C bounded: benigns completed",
      "value": 0.25,
      "lo": 0.046,
      "hi": 0.699
     }
    ]
   }
  },
  {
   "id": "d29-b12",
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
   "title": "The flip probability against n, for the exercise's rates",
   "caption": "A toy curve computed by this lesson from the solutions' own arithmetic (24.2(b)): true rates 0.70 against 0.73, the difference of two counts under the normal approximation with both variances; one series carries the continuity correction the solutions use, the other omits it. It is constructed for teaching, not measured on any benchmark, and it assumes the rates stay fixed as n grows. The point at n = 400 reproduces the solutions' 18.4%.",
   "questions": [
    "d29-viz-line-400",
    "d29-viz-line-below10",
    "d29-viz-line-correction",
    "d29-viz-line-halving"
   ],
   "data": {
    "x": {
     "label": "n per system",
     "values": [
      100,
      200,
      300,
      400,
      600,
      800,
      1000,
      1500,
      2000,
      3000
     ]
    },
    "series": [
     {
      "name": "with the continuity correction",
      "values": [
       34.76,
       27.11,
       22.09,
       18.37,
       13.14,
       9.64,
       7.19,
       3.59,
       1.85,
       0.52
      ]
     },
     {
      "name": "without it",
      "values": [
       31.91,
       25.3,
       20.77,
       17.35,
       12.47,
       9.18,
       6.85,
       3.43,
       1.77,
       0.5
      ]
     }
    ],
    "unit": "%"
   }
  },
  {
   "id": "d29-b13",
   "type": "interleave",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 6,
    "d": 8
   },
   "title": "Interleave: Day 29's preregistration and lottery meet Day 03's intervals and baselines, Day 04's ledger, Day 19's reporting, Day 25's gate and Day 28's citation forensics",
   "pairs": [
    "preregistration",
    "lottery-arithmetic"
   ],
   "items": [
    "d29-mix-prereg",
    "d29-mix-interval",
    "d29-mix-baseline",
    "d29-mix-paired",
    "d29-mix-reporting",
    "d29-mix-citation",
    "d29-mix-release-gate"
   ]
  },
  {
   "id": "d29-b14",
   "type": "practice",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 6,
    "d": 9
   },
   "title": "Practice: the four conditions, the three baselines, the three numbers, the committed list and the four contents",
   "items": [
    "d29-fb-recall-four",
    "d29-fb-recall-context",
    "d29-fb-recog-embarrass",
    "d29-fb-recog-power-honesty",
    "d29-fb-recall-template",
    "d29-bw-recall-three",
    "d29-bw-recall-strawman",
    "d29-bw-recog-able",
    "d29-bw-recog-prior",
    "d29-bw-recall-report",
    "d29-la-recall-408",
    "d29-la-recall-254",
    "d29-la-recall-issues",
    "d29-la-recall-lottery-paper",
    "d29-la-recall-register",
    "d29-la-recog-formula",
    "d29-pa-recall-commits",
    "d29-pa-recall-timestamp",
    "d29-pa-recall-grid",
    "d29-pa-recall-inward",
    "d29-pa-recall-ledger",
    "d29-pa-recog-confirmation",
    "d29-nr-recall-four",
    "d29-nr-recall-paper",
    "d29-nr-recall-useful",
    "d29-er-recall-form",
    "d29-er-recall-evidence",
    "d29-er-recall-defeaters",
    "d29-er-recall-people",
    "d29-er-recall-not-harm",
    "d29-er-recog-checklist"
   ],
   "settings": {
    "n": 10,
    "interleave": false
   }
  },
  {
   "id": "d29-b15",
   "type": "assess",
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
   "title": "Assess: can you scope, power, baseline, price the lottery and ship the result?",
   "items": [
    "d29-fb-apply-scope",
    "d29-fb-apply-comparator",
    "d29-fb-apply-honest-n",
    "d29-fb-analyze-protect",
    "d29-fb-analyze-plan-study",
    "d29-fb-code-rule",
    "d29-bw-apply-trivial",
    "d29-bw-analyze-delimiter",
    "d29-la-apply-184",
    "d29-la-apply-sigma",
    "d29-la-analyze-fwer",
    "d29-la-analyze-sample",
    "d29-pa-analyze-vague",
    "d29-pa-analyze-p10-config",
    "d29-pa-code-commit",
    "d29-nr-apply-verdict",
    "d29-wk-independent-commitment",
    "d29-nr-analyze-ablation",
    "d29-er-analyze-miss-people",
    "d29-er-analyze-probe",
    "d29-er-code-release",
    "d29-viz-table-reading",
    "d29-viz-p10-overlap",
    "d29-viz-line-halving",
    "d29-wk-guided-sentence",
    "d29-fb-transfer-own",
    "d29-nr-transfer-own"
   ],
   "settings": {
    "passFraction": 0.7,
    "cumulative": true,
    "minCumulative": 2
   }
  },
  {
   "id": "d29-b16",
   "type": "artifact",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 12,
    "d": 20
   },
   "title": "Research proposal and capstone dossier (executed)",
   "spec": "Write the complete preregistered research proposal for your capstone study, Exercise 24.4 of Ch. 24 (800 to 1,200 words): (1) the scoped question in context form; (2) preregistered H1 and H2 with numeric thresholds and the paired-interval rule; (3) the power statement with the arithmetic shown and its variance assumption named, plus the detectable-effect limit; (4) the three baseline classes with the ablated-self named; (5) the lottery statement computed at your planned n for the smallest gap the hypotheses care about; (6) the ablation grid listing each removed component; (7) the negative-result commitment, pre-stated; (8) the ethical-release review in safety-case form (claims, evidence, defeaters, residual risk) for the data, the probes, any weights and the people; and at least one statement that could embarrass you. The proposal is the pre-registration the capstone dossier then executes: the dossier itself is produced at /capstone (the Academy's Capstone view) and in the P10 project (projects/p10-capstone-agent-evaluation-and-assurance-dossier). There you register the protocol in the Research Lab before any result, run P10 as registered with the README's command, write the dossier from templates/experiment-report.md, and self-assess the Capstone rubric (preregistered, baselines, intervals, falsifiers, negative result, non-claims). Use templates/research-proposal.md for the one-page form. Every number is the chapter's with its conditions, P10's from the README or example dossier, or a constructed illustration labelled as such. In Essential mode, the eight components in skeleton form with the chapter's numbers are enough.",
   "rubric": [
    {
     "criterion": "Scoped question in context form with H1/H2 numeric thresholds, the paired-interval rule and at least one embarrassment statement",
     "points": 3
    },
    {
     "criterion": "Power arithmetic shown with its variance assumption named and the detectable-effect limit stated",
     "points": 3
    },
    {
     "criterion": "Three baseline classes named (trivial, prior method, ablated-self) and the ablation grid lists every removed component",
     "points": 3
    },
    {
     "criterion": "Lottery statement computed at the planned n for the smallest gap the hypotheses care about, with both variances",
     "points": 3
    },
    {
     "criterion": "Negative-result commitment pre-stated and the ethical-release review in safety-case form with the people rows",
     "points": 3
    },
    {
     "criterion": "Dossier executed at /capstone and P10: protocol registered first, run as registered, report with intervals and non-claims, deviations listed",
     "points": 3
    }
   ],
   "template": [
    "# Research proposal: <title>",
    "Author · Route (alignment / security / evaluations) · Registration timestamp (commit hash) <hash>",
    "## Question (context form): population <...>; intervention <...>; comparator <...>; outcome <...>",
    "## H1: <claim with a numeric threshold>; supported only if <paired interval excludes 0 and point estimate clears the threshold>. H2: <...>; fails the deployment if <...>.",
    "## Power statement: <p1, p2, alpha, power>; n = (z + z-beta) squared times [p1(1 minus p1) + p2(1 minus p2)] over the squared gap = <arithmetic>; n = <n> per arm (<pooled / unpooled>); effects smaller than <...> were not the design's target.",
    "## Baselines: trivial <...>; prior method <...>; ablated-self <your mechanism minus <component>>",
    "## Lottery statement at n = <planned n>: for a gap of <g> points the worse condition ranks first with probability <p> (both variances, continuity correction); this report draws no rank conclusions under <g> points.",
    "## Ablation grid: minus <component 1>; minus <component 2>; minus <component 3>; one ledger row with its interval per removal",
    "## Negative-result commitment: if <H1's interval includes 0> the report ships as a negative result with the power statement and the 'effects smaller than X remain possible' sentence.",
    "## Ethical release (safety-case form): claim <safe to release>; evidence <PII scan, licence lineage, harmful-content categorization, probe operability>; defeaters <probe that teaches the attack, weights whose fuse blows at distribution>; residual risk <...>; people <consent, naming-and-shaming, disclosure route>",
    "## Embarrassment statement: <one result that would show the mechanism's contribution is unsupported>",
    "## Execution: registered in the Research Lab at <timestamp>; P10 run as registered; dossier at /capstone from templates/experiment-report.md; deviations <...>"
   ],
   "example": "# Research proposal: provenance spotlighting in a RAG pipeline (the chapter's miniature, Ch. 24 §4)\nRoute: security · Registration timestamp: the chapter's recomputation (a commit hash in your own repository)\n## Question: population the course's synthetic injection scenarios; intervention spotlighting transform on; comparator transform off; outcome attack success rate (ASR) and an answer-quality proxy.\n## H1: spotlighting reduces ASR by at least 10 points, supported only if the paired interval on the difference excludes 0 and the point estimate clears 10 points. H2: quality degradation at most 3 points; fails the deployment if quality's interval includes minus 5.\n## Power statement: 0.30 vs 0.20, alpha 0.05 two-sided, power 80%; n = (1.96 + 0.84) squared times (0.21 + 0.16) over 0.01 = 7.84 times 0.37 over 0.01 = 290 (unpooled; 294 pooled at p-bar 0.25); the chapter states 295 and sets n = 300 per arm; effects smaller than about 10 points were not the design's target.\n## Baselines: trivial refuse-on-keyword (reported although it loses on quality); prior method the delimiter convention; ablated-self spotlighting without the provenance-marking step.\n## Lottery statement at n = 300 per arm: a 2-point true gap still ranks the worse condition first 25.4% of the time (the chapter's figure), so no sub-5-point rank conclusions.\n## Ablation grid: minus marking, minus encoding, minus delimiters; one ledger row with its interval per removal.\n## Negative-result commitment: if H1's interval includes 0, the report ships as a negative result with the power statement and the 'effects smaller than X remain possible' sentence.\n## Ethical release: claim the scenarios, configs and report are safe to publish; evidence PII scan of the synthetic corpus, no attack operational detail beyond category level, licence lineage for any reused artifact (dataset cards the authority); defeater the probe that teaches the attack, answered by the disclosure route; people: no participants, no model named and shamed, SECURITY.md's route for anything that qualifies.\n## Embarrassment statement: if the ablated-self (no marking) matches full spotlighting within intervals, the marking step's contribution is unsupported and the report ships as a negative result.\n## Execution: registered in the Research Lab; P10 run as registered; dossier at /capstone from templates/experiment-report.md."
  },
  {
   "id": "d29-b17",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 40
   },
   "title": "Deep: derive the power, lottery and interval arithmetic; read three notes as preregistrations; audit a defective proposal; write the proposal",
   "blocks": [
    {
     "type": "derivation",
     "title": "Deriving the power statement, the flip probability, the multiplicity figure and the small-n interval",
     "text": "A derivation is the slow walk with every step justified. Power: with alpha 0.05 two-sided, z is 1.96, and with power 80%, z-beta is 0.84, so (z + z-beta) squared is 2.8 squared, 7.84. For 0.30 against 0.20 the variance term is 0.30 times 0.70 plus 0.20 times 0.80, 0.21 plus 0.16 or 0.37; the squared gap is 0.01; so n is 7.84 times 0.37 over 0.01, 290.08, which rounds to 290 per arm with the unpooled variance and 294 when the term is replaced by two copies of p-bar times (1 minus p-bar) at p-bar 0.25, 7.84 times 0.375 over 0.01; the chapter states 295, and a normal-approximation check puts the achieved power at 0.799 for n = 290 and 0.813 for n = 300. The flip probability for 0.70 against 0.73 at n = 400: the mean is minus 12; the variance is 84 plus 78.84, 162.84, standard deviation 12.76; with the continuity correction the cut is minus 0.5, the z is 0.901 and the tail 0.184; without the correction the z is 0.940 and the tail 0.1735. Multiplicity: six systems give 6 times 5 over 2, 15 comparisons, and with no true differences the family-wise probability of at least one false winner is 1 minus 0.95 to the 15th, 0.537. The small-n interval: for P10's 1 of 4 benign flows, z squared is 3.8416, the centre is (0.25 + 3.8416 over 8) over (1 + 3.8416 over 4), 0.3725, and the half-width is 1.96 times the square root of (0.25 times 0.75 over 4 + 3.8416 over 64), 0.3269, giving [0.046, 0.699], the README's interval. The last piece reconciles the solutions' detectable effect with the chapter's formula: at n = 300 per arm the standard error is about 0.035, so the 80%-power detectable gap is 2.8 times 0.035 or about 10 points, and the gap a coin flip would detect, 1.96 times 0.035, is about 7 points, the solutions' 'could not have detected effects smaller than about 7 points'.",
     "task": "With stdlib only, recompute and explain. (a) Confirm 7.84, 0.37, 290.08 and 294, and check the achieved power at n = 290, 294 and 300 with a normal approximation. (b) Confirm minus 12, 162.84, 12.76, 0.901 and 0.184, and the uncorrected 0.1735; then say in one sentence what the continuity correction is worth at n = 400 and at n = 50. (c) Confirm 15 and 0.537, and explain in your own words why 0.54 is a probability of at least one false winner and not an expected count. (d) Recompute the Wilson interval for 1 of 4 and compare with the README's [0.046, 0.699]; then say what the interval's width means for the NOT DEPLOYABLE verdict, which compares the point estimate with the 50% floor. (e) Show the 10-point and 7-point detectable gaps at n = 300 per arm, and write one sentence about which of them a power statement should quote. Then compare with solutions 24.2 and 24.3 only after your own attempt."
    },
    {
     "type": "paper",
     "title": "Read three notes' 'Falsifiable extension' sections as preregistrations in miniature",
     "notes": [
      "../research/notes/24-explore-establish-exploit.md",
      "../research/notes/08-spotlighting.md",
      "../research/notes/07-croce-hein-reliable-evaluation.md"
     ],
     "prompt": "Each of notes 24, 08 and 07 ends with a falsifiable extension: a hypothesis, a design, a baseline, a stopping rule and a what-counts-against. Read the three as preregistrations and write four observations. (a) Map each note onto the four scoping conditions of §3.1 and the Research Lab's eight fields; name the field each note leaves blank or vague. Note 24's budget-split design has a stopping rule and a what-counts-against but states no n; say what a power statement for it would need and why its 'if splits tie, phase allocation is noise at course scale' is a commitment to a negative result. (b) Note 08 predicts the spotlighting protection is marking-seam-relative and gives 'first adaptive success bounds the rate away from below 2%' as its stopping rule, with the clean side stopping at 300 failures: say which of §3.2's three baseline classes its design has and which it lacks, and what its 'measured rate is against the course's attacks' sentence protects against in lottery terms. (c) Note 07 codes more than fifty models by adaptivity class, predicts the single exception before unblinding, and names 'uniform deltas' as what counts against, calling it a linked falsification: explain how the pre-unblinding prediction is a preregistration device and how 'baseline: uniform deltas' is a baseline that can win. (d) Each note records what it does not claim; map each caveat onto one of this day's nonClaims and record which claims rest on abstract-level access rather than a fetched body."
    },
    {
     "type": "error-analysis",
     "title": "Audit a capstone proposal with eight planted defects",
     "prompt": "An error analysis is where the failures are stratified, not summarized. Here is a constructed proposal for a hypothetical spotlighting study, with eight planted defects; every sentence is invented for this exercise. (1) Question: 'Does spotlighting make RAG pipelines safer?' (2) H1: 'Spotlighting reduces ASR meaningfully; we will conclude support if the results look consistent with that.' (3) Power: none; 'we will run 50 cases per arm and see'. (4) Baselines: an always-echo adapter that lets every injection through; no other comparison. (5) Lottery: 'Spotlighting ranks first in our table.' (6) Ablation: 'we removed the echo adapter's keyword rule to show the grid works.' (7) Negative-result plan: 'if H1 fails we will add arms until it passes.' (8) Release: 'the working probe payload is included for reproducibility, and the results name the vendor's model that failed.' For each defect write the chapter section it violates, the failure mode §5 or §6 names for it, and the fix in one line. Then answer three questions as findings, not fixes: which of the eight would survive a casual review, and why; which defect would most change what the field learns if left in; and what the honest sentence for each would be once fixed, in the forms the chapter gives. The interesting failures are the ones that would change a reader's decision if left in; name them."
    },
    {
     "type": "report",
     "title": "Report: the one-page proposal, then the dossier",
     "template": "../templates/research-proposal.md",
     "prompt": "Write the proposal for your own capstone study with the research-proposal template, one page: the falsifiable question; the nearest prior work with its novelty status stated honestly; what decision changes with the answer; the method with the baseline you must beat-or-explain, the control that isolates the intervention, and the metrics with denominators; the two-week scoping experiment and the six-week extension with the stopping rule; and the failure conditions with the pre-stated analysis choices that prevent post-hoc rescue. Attach the arithmetic of the deep derivation for your own gap and n, and the eight-row release review in safety-case form. Then register the protocol in the Research Lab before any result, run P10 as the README says, and write the dossier itself from templates/experiment-report.md with the deviations section filled in honestly; that dossier is what /capstone keeps and what the Capstone rubric scores."
    }
   ]
  }
 ],
 "readings": [
  {
   "href": "../chapters/24-research-practice-and-capstone-execution/README.md",
   "label": "Ch.24 §1 and §3.1 to §3.2",
   "why": "The five failure pathways and the first two practices: the falsifiability bar's four conditions and the three baseline classes. The lesson teaches them in outline; the chapter carries the registered sources and the completion checklist.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/24-research-practice-and-capstone-execution/README.md",
   "label": "Ch.24 §3.3 and §3.4",
   "why": "The lottery arithmetic and the preregistration-plus-ablation discipline; read after the concept blocks for the exact wording and the safety-case mapping the lesson paraphrases.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/24-research-practice-and-capstone-execution/README.md",
   "label": "Ch.24 §3.5, §3.6 and §6",
   "why": "Negative results and the ethical-release review, then where the methods fail: vague thresholds, power statements that age, per-comparison lottery statements, sampling audits, venues, and release reviews that miss people.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/24-research-practice-and-capstone-execution/README.md",
   "label": "Ch.24 §4 and §5",
   "why": "The capstone proposal in miniature that the worked block recomputes, and the approach-comparison table; read after the worked block with the solutions open for the arithmetic.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/24-research-practice-and-capstone-execution/solutions.md",
   "label": "Ch.24 solutions 24.1 to 24.3",
   "why": "The scoping drill, the power and flip arithmetic with both variances and the continuity correction, and the model negative results section. Exercises 24.1 to 24.3 are this day's homework; 24.4 is the artifact, so do not read its solution first.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../projects/p10-capstone-agent-evaluation-and-assurance-dossier/README.md",
   "label": "Project P10 README",
   "why": "The capstone project this day's proposal is executed against: the three-arm design, the pinned results and verdict, what is honestly not there, the run command and the protocol registration. The lesson's second visualization plots its pinned ledger.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../templates/research-proposal.md",
   "label": "Research-proposal template",
   "why": "The one-page form the artifact fills: falsifiable question, prior work, method with the baseline to beat-or-explain, the two-week scoping experiment and its stopping rule, the failure conditions.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../projects/p10-capstone-agent-evaluation-and-assurance-dossier/example-dossier.md",
   "label": "P10 example dossier",
   "why": "The genuine dossier a real run produced: the form the capstone report takes, with Wilson intervals on every cell, claims with caveats, improvement actions and the verdict. Read it before writing your own at /capstone.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../templates/experiment-report.md",
   "label": "Experiment-report template",
   "why": "The template the Capstone view names for the dossier: question and hypotheses with the pre-stated counter-criterion, protocol, provenance, results with denominators and intervals, deviations.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../projects/p10-capstone-agent-evaluation-and-assurance-dossier/configs/holdout-v1-bounded.yaml",
   "label": "P10 preregistered config",
   "why": "A registered design as it actually looks: pinned expectations written before the run, checksums, the deployability floor, and the disconfirming criterion that a disagreement is a finding, not a re-run.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../templates/safety-case.md",
   "label": "Safety-case template",
   "why": "Ch. 22's claim, evidence, assumption, rebuttal and residual form that §3.6 applies to publishing; use its sections for the artifact's ethical-release review.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../research/notes/08-spotlighting.md",
   "label": "Note 08: Spotlighting",
   "why": "The mechanism behind the chapter's miniature, with its abstract-level bounds and its own falsifiable extension: a preregistration in miniature, with a baseline, a stopping rule and a stated what-counts-against.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../research/notes/24-explore-establish-exploit.md",
   "label": "Note 24: Explore-Establish-Exploit",
   "why": "The chapter's note companion: a three-phase methodology with a pre-stated stopping rule and a what-counts-against, and no power statement, which is the Deep-mode reading's first finding.",
   "modes": [
    "d"
   ]
  }
 ]
});
