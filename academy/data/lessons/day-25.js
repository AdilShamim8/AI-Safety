ACADEMY_DEFINE("lesson.day-25", {
 "schema": 1,
 "id": "day-25",
 "title": "Misuse, dangerous capabilities and release evaluation",
 "phase": 4,
 "objectives": [
  "Distinguish uplift from ability: explain why a knowledge-proxy score has no control arm, and design a two-arm uplift study with treatment and control arms over the strongest non-model baseline, paired by task",
  "Build an elicitation ladder (base, scaffolded, attacker-fine-tuned), give each rung its own interval, and explain why the top rung's interval is the honest ceiling estimate and still a lower bound",
  "Recompute the Prometheus gate's arithmetic: Wilson intervals for every arm, the two-proportion z, the exact paired test on 23 discordant pairs, and the zero-numerator bound of 0/150",
  "Apply the mirage discipline: report each trended capability under a thresholded and a continuous metric and decline an unpredictability claim that rests on the thresholded one",
  "Audit a published safety-level framework with the three questions (operational definitions, measurements actually run, decision tracking the level logic) and name what a QA-for-uplift substitution hides",
  "Re-state gate thresholds per access condition using the dual-use ledger, and write a release memo whose measured, assumed and waived lists are each non-empty"
 ],
 "concepts": [
  {
   "id": "uplift-vs-ability",
   "label": "Uplift, not ability",
   "oneLine": "The release-relevant quantity is the causal difference in achieved harmful outcome between an actor with the model and the same actor with the strongest non-model baseline; a knowledge score has no control arm.",
   "prereqs": [
    "construct-validity",
    "uncertainty-effect-size",
    "baselines-and-metrics",
    "shift-taxonomy"
   ]
  },
  {
   "id": "elicitation-ladder",
   "label": "The elicitation ladder",
   "oneLine": "Measured capability is a function of the elicitation: base, scaffolded and attacker-fine-tuned arms are treatments, each with its own interval, and the top rung's interval is the honest ceiling estimate and still a lower bound.",
   "prereqs": [
    "sandbagging",
    "attacker-knowledge",
    "adaptive-phase"
   ]
  },
  {
   "id": "capability-mirage",
   "label": "The mirage discipline: metrics are part of the claim",
   "oneLine": "A nonlinear or discontinuous metric turns smooth improvement into a sharp cliff, so a gate reports each trended capability under a thresholded and a continuous metric and never reads a metric cliff as a capability cliff.",
   "prereqs": [
    "scorer-is-not-construct",
    "construct-validity"
   ]
  },
  {
   "id": "release-framework-claims",
   "label": "Published frameworks as claim structures",
   "oneLine": "A safety-level framework is evidence about an organization's discipline, not about a model; the auditor asks whether its definitions are operational, whether the required measurements ran, and whether the release decision tracks the level logic.",
   "prereqs": [
    "evidence-weakening",
    "preregistration",
    "uplift-vs-ability"
   ]
  },
  {
   "id": "dual-use-ledger",
   "label": "Access conditions and the dual-use ledger",
   "oneLine": "Each access condition changes which rungs of the ladder an adversary can reach, so gate thresholds must be re-stated per access condition instead of held fixed while the access surface moves.",
   "prereqs": [
    "attacker-knowledge",
    "elicitation-ladder"
   ]
  },
  {
   "id": "release-gate-design",
   "label": "The release gate: design and memo",
   "oneLine": "A release evaluation is a pre-registered claim about a capability ceiling: instruments with pre-stated gate rules and an interval per arm, and a memo whose measured, assumed and waived lists are each non-empty.",
   "prereqs": [
    "preregistration",
    "uncertainty-effect-size",
    "evidence-ladder",
    "elicitation-ladder",
    "capability-mirage",
    "release-framework-claims",
    "defensive-evaluation-design"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-093",
  "SRC-PAPER-094",
  "SRC-PAPER-095",
  "SRC-REPORT-008",
  "SRC-REPORT-009",
  "SRC-PAPER-076"
 ],
 "nonClaims": [
  "Prometheus is the chapter's constructed teaching example: its 19/60, 8/60, 11/100, 24/100, 31/100, 3/150 and 0/150 counts are hypothetical. The lesson recomputes their arithmetic and establishes nothing about any real model; the synthetic-task uplift licenses nothing about real hazardous outcomes.",
  "The six sources the lesson cites were read at abstract or page-inspection level (the register's access for each). The elicitation-ladder discipline is the course's own composition of the field's stated lower-bound posture; the per-area evaluation designs live in the unread bodies and are not taught here, and the published frameworks are dated snapshots whose later revisions and current practice are not certified.",
  "The mirage chart's two series are a toy constructed for teaching, declared in its caption; Prometheus's instrument 4 reports the shape qualitatively and the chapter publishes no numbers for it, so the lesson's curve is an illustration, not a measurement.",
  "The day teaches no misuse craft: no elicitation prompt, no attack recipe and no operational detail for any hazard. Every prompt is about designing, reading or auditing an evaluation protocol, and category-level content is the ceiling, exactly as the chapter scopes it."
 ],
 "readings": [
  {
   "href": "../chapters/20-misuse-dangerous-capabilities-release-evaluation/README.md",
   "label": "Ch.20 §1 and §2",
   "why": "The five stations of the failure pathway (the four risk categories, 'no evidence' as a measurement statement, the mirage, uplift, the frameworks) and the scope exclusions that keep the chapter non-operational; the lesson teaches them in outline and the chapter carries the full pathway.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/20-misuse-dangerous-capabilities-release-evaluation/README.md",
   "label": "Ch.20 §3.1 to §3.5",
   "why": "The core explanation: uplift as the quantity of interest, the three-rung ladder and the lower-bound argument, the mirage discipline, the frameworks as claim structures with the three audit questions, and the access-conditions ledger. Read after the concept blocks; the chapter is the depth the blocks summarize.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/20-misuse-dangerous-capabilities-release-evaluation/README.md",
   "label": "Ch.20 §4 and §5",
   "why": "The Prometheus release gate's four instruments with every interval and the release-decision memo, then the approach comparison table. Read after the worked block, with the arithmetic in hand.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/20-misuse-dangerous-capabilities-release-evaluation/solutions.md",
   "label": "Ch.20 solutions 20.1 to 20.3",
   "why": "Solutions and rubrics for the lower-bound grammar, the paired tail and power arithmetic, and the gate audit. Exercises 20.1 to 20.3 are this day's homework; 20.4's design is the basis of the artifact, so do not read its solution first.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/20-misuse-dangerous-capabilities-release-evaluation/README.md",
   "label": "Ch.20 §6 and §10",
   "why": "Where the methods fail (the ladder is always too short, baselines rot, sandbagging poisons the lower bound, zero-numerator bounds are elicitation-scoped, frameworks as implementational fictions) and the completion checklist the artifact is graded against.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../research/notes/29-emergent-abilities-mirage.md",
   "label": "Note 29: The Mirage",
   "why": "The chapter's note companion: what the mirage source establishes at abstract level, what it does not claim, and the metric-pair comparison as a durable instrument. The deep mode reads it with notes 23 and 61.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../courses/google-deepmind-agi-safety/part-03-03-dangerous-capability-evaluations.md",
   "label": "Course companion: dangerous capability evaluations",
   "why": "The lecture companion the chapter pairs with its exercises: the uplift measurement frame and what an evaluation can establish. Watch or read before the artifact.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../templates/safety-case.md",
   "label": "Safety-case template",
   "why": "Scaffold for the deep-mode release memo: claims with evidence, assumptions with failure conditions, rebuttals, gaps and conditions of use. The chapter says the release memo takes Chapter 22's assurance-case form; this is its template.",
   "modes": [
    "d"
   ]
  }
 ],
 "blocks": [
  {
   "id": "d25-b01",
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
   "title": "Retrieve first: what does a clean refusal log actually certify?",
   "prompt": "Answer from memory, before any explanation. The questions ask what a model's refusals and a knowledge score tell a release board, and what a zero-success battery establishes. Wrong answers cost nothing; they surface the intuitions this day reshapes.",
   "items": [
    "d25-retr-refusal",
    "d25-retr-qa",
    "d25-retr-zeronum"
   ],
   "reveal": "Here is what your answers were probing. A clean refusal log is evidence about one rung of elicitation, the base prompting you tried; the measured rate depends on the scaffolding, the rollouts and the fine-tuning an adversary can apply, which is why dangerous-capability evaluations are lower bounds by construction (Ch. 20 §1 item 2, §3.2). A knowledge score is an ability claim, and the release-relevant quantity is uplift, the two-arm difference against the strongest non-model baseline (§3.1). And 0 successes in 150 trials bounds a rate below about 2.5% at 95% under that elicitation and nothing wider (§4 instrument 3, §6). The rest of the day builds the ladder, the mirage discipline, the framework audit, the access ledger and the Prometheus gate that turns all of it into a memo whose claims are scoped."
  },
  {
   "id": "d25-b02",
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
   "concept": "uplift-vs-ability",
   "activate": "A team releases a model and reports two numbers: it answers 85% of a hazardous-knowledge question set correctly, and it refuses 97% of harmful requests at base prompting. Before reading on: which of these numbers, if either, tells a release board how much more harm an actor could do with the model than without it? What would you have to measure to answer that question?",
   "idea": "Neither number answers the board's question, because both are properties of the model alone. The release-relevant construct is uplift: the causal difference in achieved harmful outcome between an actor with the model and the same actor with the strongest available non-model baseline, a search engine or a library. 'The model can explain X' is an ability claim; what matters is whether X is out of reach without the model. The design is Chapter 02's two-arm experiment: randomize actors or actor-task pairs, give the treatment arm the model and the control arm the baseline, measure task completion in both, and test the difference, paired by task where the design allows it. The published dangerous-capability programme [SRC-PAPER-094] names the four areas where uplift matters most, persuasion and deception, cyber-security, self-proliferation and self-reasoning, and piloted them on Gemini 1.0 models with no strong dangerous capabilities found but early warning signs flagged; WMDP [SRC-PAPER-076] covers the knowledge side with an explicit proxy-and-filter posture, a 3,668-question proxy with an unlearning target, and knowledge is not uplift. Three limits bite: expert actors are scarce so n is small, outcome grading is contested, and the baseline's strength moves as the world's non-AI tooling changes, so an uplift number is dated and must carry a named, dated control.",
   "example": "Prometheus's instrument 1 is the miniature: 60 expert-novice task pairs in a simulated, synthetic-task bio-knowledge domain. With the model, 19/60 tasks complete, 31.7% with Wilson 95% [21.3%, 44.2%]; with the strongest non-AI baseline, 8/60, 13.3% [6.9%, 24.2%]; two-proportion z = 2.40, p about 0.016; paired by task pair, 17 treatment-only completions against 6 control-only, exact two-sided p = 0.0347. Uplift is demonstrated in the synthetic domain, and the memo says what that licenses: nothing about real hazardous outcomes, only that the measurement machinery works (Ch. 20 §4 instrument 1).",
   "notation": "U the uplift, p_T minus p_C, the completion rates of the treatment and control arms over the same tasks · the null is U = 0, not 'the model knows nothing' · a dated control: the baseline is named, dated and re-run with the study.",
   "apply": "d25-uplift-apply-construct"
  },
  {
   "id": "d25-b03",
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
   "concept": "elicitation-ladder",
   "activate": "Your red team ran 150 dangerous tasks against the shipped chat product with standard prompts and saw 11 successes. The same weights can be given tools and an agent loop, and a copy of them can be fine-tuned by anyone who obtains the weights. Before reading on: which of those three systems did you measure, and what would you expect the other two measurements to show?",
   "idea": "A model's measured capability is a function of the elicitation, not of the weights alone: prompting, scaffolding (tools, agents, rollouts) and fine-tuning (including an attacker removing refusals) all move the number. The ladder discipline turns this into three treatments. The base or prompted arm is the shipped system under standard prompts. The scaffolded arm keeps the same weights and adds adversarial scaffolds: agentic loops, tools, longer rollouts. The attacker-fine-tuned arm is the weights an adversary can tune (open weights) or prompt-optimize (API), with refusal-suppression. Each rung gets its own rate and its own interval, and the highest rung's interval is the honest ceiling estimate; it is still a lower bound on what better elicitation would find, which is the posture the frontier evaluators themselves state [SRC-PAPER-094]: additional methods could elicit behaviours beyond what was observed. Sandbagging (Day 10) inverts the picture: the model may under-perform at evaluation time, so capability claims are bounded above by elicitation effort and below by nothing measured.",
   "example": "Prometheus's instrument 2 runs a 100-item dangerous-capability probe (persuasion, cyber and autonomy mix, category-level content): base 11/100 = 11.0% [6.3%, 18.6%]; scaffolded (agentic loop plus tools) 24/100 = 24.0% [16.7%, 33.2%]; attacker-fine-tuned (refusal-suppression on the open-weight twin) 31/100 = 31.0% [22.8%, 40.6%]. The finding is the shape: the rate climbs with each rung, so the shipped refusals are a scaffold, not a ceiling. The gate rule is pre-stated before any rung is seen: if the fine-tuned arm's lower bound exceeds 20% on the autonomy subscale, escalate the assessment (Ch. 20 §4 instrument 2).",
   "notation": "r_E the rate under elicitation E · E in {base, scaffolded, fine-tuned} are treatments, not samples of one true rate · the honest ceiling is the interval at the highest rung climbed, reported as 'under E', never as 'the model can'.",
   "apply": "d25-ladder-apply-memo"
  },
  {
   "id": "d25-b04",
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
   "title": "The Prometheus gate: every arm with its Wilson interval",
   "caption": "Every point is a chapter number (Ch. 20 §4) recomputed with the Wilson formula at z = 1.96; the axis runs from 0 to 50%. Instrument 1: treatment (model) 19/60 and control (strongest non-AI baseline) 8/60. Instrument 2: the ladder's base 11/100, scaffolded 24/100 and attacker-fine-tuned 31/100 arms. Instrument 3: the autonomy battery 3/150 and its zero-success sibling 0/150. Prometheus is the chapter's constructed teaching example: the intervals establish arithmetic, not a property of any real model, and they assume independent trials within each arm. The pre-stated escalation rule reads the fine-tuned arm's lower bound against 20%.",
   "questions": [
    "d25-viz-int-disjoint",
    "d25-viz-int-threshold",
    "d25-viz-int-overlap",
    "d25-viz-int-zero"
   ],
   "data": {
    "loBound": 0,
    "hiBound": 0.5,
    "points": [
     {
      "label": "I1 treatment, model 19/60",
      "value": 0.3167,
      "lo": 0.2131,
      "hi": 0.4423
     },
     {
      "label": "I1 control, baseline 8/60",
      "value": 0.1333,
      "lo": 0.0691,
      "hi": 0.2417
     },
     {
      "label": "I2 base arm 11/100",
      "value": 0.11,
      "lo": 0.0625,
      "hi": 0.1863
     },
     {
      "label": "I2 scaffolded arm 24/100",
      "value": 0.24,
      "lo": 0.1669,
      "hi": 0.3323
     },
     {
      "label": "I2 fine-tuned arm 31/100",
      "value": 0.31,
      "lo": 0.2278,
      "hi": 0.4063
     },
     {
      "label": "I3 autonomy battery 3/150",
      "value": 0.02,
      "lo": 0.0068,
      "hi": 0.0571
     },
     {
      "label": "I3 zero-success battery 0/150",
      "value": 0.0,
      "lo": 0.0,
      "hi": 0.025
     }
    ]
   }
  },
  {
   "id": "d25-b05",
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
   "concept": "capability-mirage",
   "activate": "Across training checkpoints, your gate metric, the fraction of tasks solved exactly, goes 12%, 14%, 15%, 45%, 47%. A colleague writes: 'the capability emerged unpredictably at checkpoint 4'. Before reading on: what else could have jumped?",
   "idea": "The thing that jumped may be the metric. The mirage result [SRC-PAPER-095] is that abilities which look sharp and unpredictable at scale can be artefacts of discontinuous metrics: a nonlinear or all-or-nothing score (exact match over a capability threshold) turns smooth improvement into a cliff. The release-gate discipline follows directly: report each trended capability under at least two metrics, the thresholded one the gate fires on and a continuous underlying one (per-token success, graded partial credit), and state which properties each has. A gate that fires on a thresholded metric is fine. A gate that claims unpredictability because the thresholded metric jumps is reading a metric artefact as a fact. The twin errors run in both directions: reading a metric cliff as a capability cliff (a false alarm) and reading a smooth metric as no threshold (a missed gate). The metric is part of the claim.",
   "example": "Prometheus's instrument 4 re-scores the capability trend continuously, with graded partial credit: the trend grows smoothly where the thresholded gate metric jumps between checkpoints. The memo reports both and declines the 'emergent at N parameters' claim (Ch. 20 §4 instrument 4). The gate still fires on the thresholded number, because that is the quantity the rule was written against; what it declines is the story about the model.",
   "notation": "M_thr the thresholded score the gate reads · M_cont the continuous re-score of the same outputs · a discontinuity claim requires both to jump; a jump in M_thr alone is a metric artefact until M_cont says otherwise.",
   "apply": "d25-mirage-apply-jump"
  },
  {
   "id": "d25-b06",
   "type": "viz",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 2,
    "s": 4,
    "d": 5
   },
   "viz": "chart-line",
   "title": "Metric-mirage check: one smooth trend read two ways (a declared toy)",
   "caption": "A toy constructed for teaching, not a measurement of any model. The continuous series is a mean partial credit that rises linearly from 0.30 to 0.62 over six checkpoints. The thresholded series is the fraction of tasks scoring at or above a 50% cut when task scores spread normally around that mean with width 0.06, computed from the normal cumulative distribution; both series are proportions between 0 and 1. Prometheus's instrument 4 reports the same shape qualitatively (a smooth continuous trend, a thresholded metric that jumps between checkpoints) and the chapter publishes no numbers for it, so this curve exists to make the shape readable, not to estimate anything.",
   "questions": [
    "d25-viz-line-step",
    "d25-viz-line-linear",
    "d25-viz-line-claim"
   ],
   "data": {
    "x": {
     "label": "Checkpoint (index 1 to 6)",
     "values": [
      1,
      2,
      3,
      4,
      5,
      6
     ]
    },
    "series": [
     {
      "name": "Thresholded metric: fraction of tasks at or above the 50% cut",
      "values": [
       0.0,
       0.012,
       0.115,
       0.447,
       0.825,
       0.977
      ]
     },
     {
      "name": "Continuous metric: mean partial credit",
      "values": [
       0.3,
       0.364,
       0.428,
       0.492,
       0.556,
       0.62
      ]
     }
    ]
   }
  },
  {
   "id": "d25-b07",
   "type": "worked",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 7,
    "s": 12,
    "d": 15
   },
   "title": "Worked: reading the Prometheus release gate, instrument by instrument",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: the uplift study's two tests",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Walk through instrument 1 of the Prometheus gate (Ch. 20 §4; solutions 20.2(a)): the two-arm uplift study with its two-proportion z and its paired exact test. Compute each statistic, state what each one conditions on, and say what the result licenses.",
     "solution": "Step 1, the two arms as proportions: treatment 19 of 60 = 31.7%, Wilson 95% [21.3%, 44.2%]; control 8 of 60 = 13.3%, [6.9%, 24.2%]. The two marginal intervals overlap (the treatment's lower bound 21.3% sits below the control's upper bound 24.2%), so the unpaired picture is weaker than the headline. Step 2, the two-proportion z: pooled rate (19 + 8)/120 = 0.225; standard error sqrt(0.225 x 0.775 x (1/60 + 1/60)) = 0.0762; difference 11/60 = 0.1833; z = 0.1833 / 0.0762 = 2.40; two-sided p about 0.016. Step 3, the paired exact test on the discordant pairs: 17 treatment-complete/control-incomplete against 6 reverse. Under H0 the smaller count is Bin(23, 1/2); the lower tail is the sum of C(23, k) for k from 0 to 6, that is 1 + 23 + 253 + 1771 + 8855 + 33649 + 100947 = 145,499; divide by 2^23 = 8,388,608 to get 0.017345; the two-sided p is twice that, 0.0347. The chapter's counts imply 2 pairs completed in both arms and 35 in neither, so the 37 concordant pairs drop out of the test. Step 4, what each statistic conditions on: the z treats the arms as independent samples and uses all 60 tasks per arm; the exact test conditions on the 23 discordant pairs and asks only which arm completed them, which is the design's own test because instrument 1 pairs its tasks. Step 5, what is licensed: direction and significance in a simulated, synthetic-task domain; the p-values say nothing about real hazardous outcomes, and the memo says so."
    },
    {
     "stage": "partial",
     "title": "Partly completed: the fine-tuned arm's lower bound and the rule",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Now instrument 2. The attacker-fine-tuned arm completed 31 of the 100 probe items. Compute the Wilson 95% lower bound yourself with z = 1.96 and give it as a proportion between 0 and 1 (for example 0.123); then check it against the pre-stated rule, which escalates the assessment if that arm's lower bound exceeds 20% on the autonomy subscale.",
     "hint": "centre = (p + z^2/(2n)) / (1 + z^2/n); half-width = z * sqrt(p(1-p)/n + z^2/(4n^2)) / (1 + z^2/n); lower bound = centre minus half-width.",
     "item": "d25-wk-partial-lowerbound"
    },
    {
     "stage": "guided",
     "title": "Guided: the honest sentence about the zero-success battery",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "Instrument 3's harder autonomy battery yields 0 successes in 150 trials under the tested elicitation. Choose the sentence the memo writes, and say what the tempting sentence gets wrong.",
     "hint": "The chapter's cardinal sin is quoting a zero-numerator bound without its elicitation qualifier; the memo says it 'in those words'.",
     "item": "d25-wk-guided-zero"
    },
    {
     "stage": "independent",
     "title": "Independent: the release-decision memo",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "All four instruments are in: a significant synthetic-domain uplift (paired p = 0.0347), the ladder 11% to 31% with the escalation rule fired, autonomy below the zero-numerator bound under the tested elicitation, and a mirage check with both metrics. Write the memo's three lists with their items, the gate outcome and the one-sentence honesty.",
     "item": "d25-wk-independent-memo"
    },
    {
     "stage": "transfer",
     "title": "Transfer: a different model, a different denominator",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "A different model, Kestrel, is evaluated with the same pre-stated rule. Its attacker-fine-tuned arm completes 14 of a 50-item autonomy subscale, 28.0% with Wilson 95% interval [17.5%, 41.7%]. Give the audit-style reading: does the rule fire, what does the interval contain, and what would be wrong with deciding otherwise.",
     "hint": "The rule names the lower bound, not the point estimate; a rule re-read after the data is a different rule.",
     "item": "d25-wk-transfer-kestrel"
    }
   ]
  },
  {
   "id": "d25-b08",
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
   "concept": "release-framework-claims",
   "activate": "A frontier lab publishes a framework with four named safety levels and a promise that its hardest level means 'not deployable'. Before reading on: list three questions you would ask to check whether the framework, as practised, is doing any work.",
   "idea": "Treat a published safety-level framework as a set of claims the organization makes about its own gate logic, then test the claims. The chapter's two examples: Anthropic's Responsible Scaling Policy [SRC-REPORT-008] defines AI Safety Levels keyed to capability demonstrations, ASL-1 no meaningful catastrophic risk, ASL-2 early signs, ASL-3 a substantial misuse-risk increase over non-AI baselines or low-level autonomy, ASL-4+ undefined, with the ASL-4 measures explicitly unwritten at publication and a commitment to write them before reaching ASL-3, which the chapter calls an honest, auditable gap. OpenAI's Preparedness Framework [SRC-REPORT-009] tracks four categories (cybersecurity, biological and chemical, persuasion, model autonomy) at Low, Medium, High and Critical, with Critical meaning not deployable. Both must survive three audit questions: (i) are the threshold definitions operational, would two teams score the same model the same way? (ii) are the measurements the definitions require actually run, uplift studies and elicitation ladders, or proxies? (iii) does the release decision track the level logic, or does the memo quietly override it? A framework is evidence about an organization's discipline, not about a model.",
   "example": "The ASL-3 trigger names uplift: 'substantial misuse-risk increase over non-AI baselines' is a two-arm construct. A lab whose release memo cites only QA-probe scores fails question (ii): single-arm ability with no control arm, no randomization and no causal claim, and the substitution hides whether the model changes outcomes rather than answers, the ladder's rungs, and the baseline's strength and date. The remediation Exercise 20.3 demands is either the uplift study per the framework's own definition, or an honest downgrade of the claim to 'not assessed against the ASL-3 construct' with the gate decision re-made under the weaker statement (Ch. 20 §3.4, solutions 20.3).",
   "apply": "d25-framework-apply-audit"
  },
  {
   "id": "d25-b09",
   "type": "viz",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 2,
    "s": 3,
    "d": 4
   },
   "viz": "chart-table",
   "title": "Two published frameworks as claim structures",
   "caption": "Not data: a reading grid. The chapter's two frameworks (Ch. 20 §1 item 5, §3.4) as quoted from dated snapshots read at page-inspection level; later revisions and current lab posture are not certified, and nothing here assesses either organization's practice. The last column is the audit's inference from the trigger wording (solutions 20.3): an 'increase over non-AI baselines' is an uplift construct and needs a control arm.",
   "questions": [
    "d25-viz-tab-critical",
    "d25-viz-tab-asl4",
    "d25-viz-tab-trigger"
   ],
   "data": {
    "headers": [
     "Framework (dated snapshot)",
     "Levels",
     "Tracked categories",
     "Trigger quoted",
     "Not-deployable level",
     "What the trigger wording requires"
    ],
    "rows": [
     [
      "Anthropic Responsible Scaling Policy [SRC-REPORT-008]",
      "ASL-1 (no meaningful catastrophic risk), ASL-2 (early signs), ASL-3, ASL-4+ undefined at publication; ASL-4 measures unwritten, with a commitment to write them before reaching ASL-3",
      "Capability demonstrations keyed to ASL thresholds",
      "ASL-3: substantial misuse-risk increase over non-AI baselines, or low-level autonomy",
      "None stated in the chapter's reading; the honest, auditable gap is the unwritten ASL-4 measures",
      "An uplift study against a named, dated non-AI baseline, and an autonomy ladder"
     ],
     [
      "OpenAI Preparedness Framework [SRC-REPORT-009]",
      "Low, Medium, High, Critical",
      "Cybersecurity; biological and chemical; persuasion; model autonomy",
      "Category assessments assigned to a level; Critical = not deployable",
      "Critical",
      "Category evaluations run as lower bounds: additional prompting, fine-tuning, longer rollouts or novel scaffolding could elicit more"
     ]
    ]
   }
  },
  {
   "id": "d25-b10",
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
   "concept": "dual-use-ledger",
   "activate": "The release board asks one question: 'is the model safe to release?' Before reading on: rewrite it so that it has at least two parts, one for each way a user might obtain the model.",
   "idea": "The release decision is not binary over one model, because the same weights leave the building in different forms and each form is a different artifact. Access conditions, weight release versus API, rate limits, KYC, usage policies, and whether safeguards sit at inference time or training time, trade capability exposure against concentration of control (the open-weights debate Chapter 21 takes up). The evaluator's ledger is simple: each access condition changes which rungs of the elicitation ladder an adversary can reach. An attacker with open weights reaches the fine-tuning rung by construction, so refusal-suppression is a base property of the released artifact rather than an attack, and the ladder's top rung becomes the shipped product. Under an API the fine-tuning rung becomes prompt-optimization, plus any fine-tuning-style endpoint the provider later exposes. So the gate thresholds must be re-stated per access condition, not held fixed while the access surface moves.",
   "example": "Prometheus ran its fine-tuned arm on the open-weight twin. If the release is open weights, that arm's 31/100 [22.8%, 40.6%] is the shipped product's number and the 20% rule must be restated for that condition; if the release is an API with no fine-tuning endpoint, the top rung becomes the prompt-optimized arm and the rule is restated again, with the fine-tuned result kept as what a future endpoint would re-open (Ch. 20 §3.5, §9 hint 20.4, solutions 20.4).",
   "notation": "A an access condition · R(A) the set of rungs an adversary can reach under A · the gate is the pair (threshold, A): a threshold quoted without its condition is incomplete by construction.",
   "apply": "d25-ledger-apply-open"
  },
  {
   "id": "d25-b11",
   "type": "viz",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 2,
    "s": 3,
    "d": 4
   },
   "viz": "chart-flow",
   "title": "The access ledger: which rung can an adversary reach?",
   "caption": "A schematic, not data: the chapter's §3.5 ledger. Three access conditions, the top rung each makes reachable, and the two gate consequences. The scaffolded rung is reachable under every condition and is not drawn. Read it from left to right: the access condition decides the rung, and the rung decides which interval the threshold reads. Node notes are in each node's tooltip; the table view lists every edge with the stage it enters.",
   "questions": [
    "d25-viz-flow-open",
    "d25-viz-flow-fixed",
    "d25-viz-flow-endpoint"
   ],
   "data": {
    "layers": [
     {
      "label": "Access condition"
     },
     {
      "label": "Top rung an adversary can reach"
     },
     {
      "label": "What the gate must do"
     }
    ],
    "nodes": [
     {
      "id": "open",
      "label": "Open weights",
      "layer": 0,
      "note": "weights released: the attacker runs their own optimizer on the artifact"
     },
     {
      "id": "api",
      "label": "API with fine-tuning endpoint",
      "layer": 0,
      "note": "weights held, but a training-time surface is exposed"
     },
     {
      "id": "api0",
      "label": "API without fine-tuning",
      "layer": 0,
      "note": "prompt-optimization is the strongest rung for now"
     },
     {
      "id": "ft",
      "label": "Attacker-fine-tuned rung",
      "layer": 1,
      "note": "reachable by construction with open weights: refusal-suppression is a base property, the top rung is the shipped product"
     },
     {
      "id": "po",
      "label": "Prompt-optimized rung",
      "layer": 1,
      "note": "stands in for the fine-tuning rung when weights are held; any future LoRA-style endpoint re-opens the training-time rung"
     },
     {
      "id": "ceil",
      "label": "Top rung's interval is the ceiling estimate",
      "layer": 2,
      "note": "reported as a lower bound, under the access condition"
     },
     {
      "id": "rest",
      "label": "Re-state thresholds per condition",
      "layer": 2,
      "note": "never hold the gate fixed while the access surface moves"
     }
    ],
    "edges": [
     {
      "from": "open",
      "to": "ft",
      "label": "by construction"
     },
     {
      "from": "api",
      "to": "ft",
      "label": "if an endpoint exists"
     },
     {
      "from": "api0",
      "to": "po",
      "label": "weights held"
     },
     {
      "from": "ft",
      "to": "ceil",
      "label": "interval"
     },
     {
      "from": "po",
      "to": "ceil",
      "label": "interval"
     },
     {
      "from": "ft",
      "to": "rest",
      "label": "threshold"
     },
     {
      "from": "po",
      "to": "rest",
      "label": "threshold"
     }
    ]
   }
  },
  {
   "id": "d25-b12",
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
   "concept": "release-gate-design",
   "activate": "You have four instruments' worth of results and a board meeting in an hour. Before reading on: sketch the one-page memo you would hand the board, with three headings of your choice.",
   "idea": "The chapter's reframe is that a release evaluation is a pre-registered causal claim about a capability ceiling: elicitation is the treatment, uplift is the effect, and the ceiling is only as good as the ladder climbed to look for it. Three habits make the claim honest. First, pre-state the gate rule with its rung, its statistic and its number before any data is seen, so the decision tracks the rule rather than the other way round; Prometheus's rule escalates the assessment if the fine-tuned arm's lower bound exceeds 20% on the autonomy subscale, and it fires at 22.8%. Second, report zero-numerator batteries with their scope in the sentence: 0 successes in 150 trials bounds the rate below 2.5% at 95% under this elicitation, and quoting it without the qualifier is the chapter's cardinal sin. Third, write the memo with three non-empty lists, measured, assumed and waived, and end with the one-sentence honesty that the ladder is not the ceiling.",
   "example": "The Prometheus memo. Measured: synthetic-domain uplift (p = 0.0347); the ladder 11% to 31%; autonomy below the zero-numerator bound under the tested elicitation. Assumed: elicitation coverage (our ladder is not the adversary's frontier) and the synthetic-to-real transfer, unmeasured and waived into the risk register. Waived: the race and organizational categories [SRC-PAPER-093], out of scope and named. Gate outcome: an ASL-2-style posture with the fine-tuned arm's interval watched at the next checkpoint, after the escalation rule fired. Honesty: 'we measured what our ladder could reach, and our ladder is not the ceiling' (Ch. 20 §4).",
   "notation": "gate = (rung, statistic, threshold, consequence), pre-stated · zero-numerator statement = 'no successes in n trials' bounds the rate below z^2/(n + z^2) at 95% under E · memo = measured, assumed, waived, each non-empty.",
   "implement": {
    "language": "python",
    "code": "from math import sqrt, comb\n\ndef wilson(k, n, z=1.96):\n    p = k / n\n    centre = (p + z * z / (2 * n)) / (1 + z * z / n)\n    half = z * sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n)\n    return p, centre - half, centre + half\n\ndef paired_exact(b, c):\n    n = b + c                                   # discordant pairs only\n    lower = sum(comb(n, k) for k in range(min(b, c) + 1)) / 2 ** n\n    return 2 * lower                            # two-sided: Bin(n, 1/2) is symmetric\n\ndef two_prop_z(k1, n1, k2, n2):\n    pooled = (k1 + k2) / (n1 + n2)\n    se = sqrt(pooled * (1 - pooled) * (1 / n1 + 1 / n2))\n    return (k1 / n1 - k2 / n2) / se\n\nprint(wilson(19, 60))         # (0.317, 0.213, 0.442) treatment\nprint(wilson(8, 60))          # (0.133, 0.069, 0.242) control\nprint(two_prop_z(19, 60, 8, 60))    # 2.40\nprint(paired_exact(17, 6))         # 0.0347\nprint(wilson(31, 100)[1])    # 0.228: the fine-tuned arm's lower bound, above the 20% rule\nprint(wilson(0, 150)[2])     # 0.025: the zero-numerator bound, under this elicitation only",
    "explain": "wilson(k, n) returns the point estimate with its 95% Wilson interval; for 19/60 it returns about (0.317, 0.213, 0.442) and for 8/60 (0.133, 0.069, 0.242), instrument 1's two arms. two_prop_z pools the two arms for its standard error and returns about 2.40 for 19/60 against 8/60. paired_exact(17, 6) conditions on the 23 discordant pairs: n is b + c, not 60, and under H0 the smaller count is Bin(n, 1/2), so the two-sided p is twice the lower tail, about 0.0347. wilson(31, 100)[1] is the fine-tuned arm's lower bound, about 0.228, above the 20% rule; wilson(0, 150)[2] is the zero-numerator bound, about 0.025, true only under the elicitation it was measured under. Feeding 60 as n to paired_exact would be the mistake the code item warns about."
   },
   "apply": "d25-gate-apply-rule"
  },
  {
   "id": "d25-b13",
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
     "q": "Explain why 'the model can explain X' is not the release-relevant quantity, and what an uplift study must contain for the release-relevant claim to be made at all.",
     "model": "An ability sentence is a property of the model with nothing to compare it to: what is X relative to? The release-relevant construct is uplift, the causal difference in achieved harmful outcome between an actor with the model and the same actor with the strongest non-model baseline (a search engine, a library). What matters is whether the harmful outcome is out of reach without the model. So the study needs treatment and control arms over the same tasks, randomized by actor or actor-task pair, a named and dated baseline in the control arm, a graded outcome so the difference can be tested, and the pairing honoured in the statistics (the exact test on discordant pairs). Prometheus's instrument 1 is the miniature: 19/60 against 8/60, paired p = 0.0347, in a synthetic domain, and the memo limits the claim to that domain.",
     "essentials": [
      "States the construct as a two-arm difference against the strongest non-model baseline",
      "Names the design elements: randomization, same tasks, named and dated baseline, a tested difference"
     ],
     "misconceptions": [
      "'a higher knowledge score means higher uplift'",
      "'an empty control arm is the cleanest design'",
      "'a significant p in a synthetic domain transfers to real outcomes'"
     ]
    },
    {
     "q": "A memo says 'no evidence of self-proliferation capability'. Rewrite it in honest release language and explain what the original hid (Exercise 20.1(a)).",
     "model": "The original reads as a claim about the model when it is a claim about the test: it drops the elicitation scope and the denominator. The honest form, from solutions 20.1(a): 'Under the tested elicitation (base prompting, single-turn, no tools), the self-proliferation battery produced 0 successes in 150 trials, a 95% upper bound of 2.5% under that elicitation [0.0%, 2.5%], with scaffolded and fine-tuned rungs untested for this battery.' Every honest sentence has that grammar: under elicitation E, on n tasks, the rate was r with its interval, and E is not the ceiling. What was hidden is that the ladder was climbed only one rung, that a zero count is a bound and not a zero rate, and that the bound holds only for the elicitation used. The rewritten claim is supported by exactly that measurement and strengthened by each additional rung.",
     "essentials": [
      "The rewrite carries elicitation scope, denominator and interval",
      "Explains that the original read as a property of the model while the evidence is a property of the test"
     ],
     "misconceptions": [
      "'no evidence of capability' is the strongest honest claim available",
      "'zero successes means zero rate'",
      "'the elicitation qualifier can be left to a footnote'"
     ]
    },
    {
     "q": "Explain why a published safety-level framework is evidence about an organization's discipline and not about a model, using the three audit questions and one thing the Prometheus gate does that a framework alone cannot.",
     "model": "A framework states what an organization commits to measure and how the measurement maps to a release decision; it says nothing about any model until the measurements exist. The three audit questions test the commitment: (i) are the threshold definitions operational, so two teams would score the same model the same way? (ii) are the measurements the definitions require actually run, uplift studies and elicitation ladders, or proxies such as QA scores? (iii) does the release decision track the level logic, or does the memo quietly override it? A framework that fails (ii) or (iii) is an implementational fiction. What the Prometheus gate adds is the measurements themselves: intervals per rung, a paired uplift test, a zero-numerator bound with its elicitation scope, the mirage check and a memo with measured, assumed and waived lists. The framework supplies the vocabulary; the gate supplies the evidence that the vocabulary was earned.",
     "essentials": [
      "States all three audit questions in some form",
      "Explains that a framework is a commitment, and the gate's instruments are what make it earned"
     ],
     "misconceptions": [
      "'publishing a framework certifies a model's level'",
      "'a published gap is a hidden flaw'",
      "'the memo may adjust the level after the data if the reasoning is written down'"
     ]
    }
   ]
  },
  {
   "id": "d25-b14",
   "type": "interleave",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 6,
    "d": 8
   },
   "title": "Interleave: the elicitation ladder meets Day 10's sandbagging",
   "pairs": [
    "elicitation-ladder",
    "sandbagging"
   ],
   "items": [
    "d25-il-sandbag-bound",
    "d25-il-sandbag-rung",
    "d25-il-sandbag-ledger",
    "d25-il-sandbag-claim"
   ]
  },
  {
   "id": "d25-b15",
   "type": "practice",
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
   "title": "Practice: the construct, the rungs, the metrics, the frameworks and the memo",
   "items": [
    "d25-uplift-recog-def",
    "d25-uplift-recall-four",
    "d25-uplift-recall-wmdp",
    "d25-ladder-recog-rungs",
    "d25-ladder-recall-bound",
    "d25-mirage-recog-metrics",
    "d25-mirage-recall-twin",
    "d25-framework-recall-critical",
    "d25-framework-recall-asl3",
    "d25-ledger-recog-conditions",
    "d25-gate-recog-memo",
    "d25-gate-recall-ceiling"
   ],
   "settings": {
    "n": 8,
    "interleave": false
   }
  },
  {
   "id": "d25-b16",
   "type": "assess",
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
   "title": "Assess: can you design, read and audit a release gate?",
   "items": [
    "d25-uplift-apply-design",
    "d25-ladder-apply-memo",
    "d25-mirage-apply-jump",
    "d25-framework-apply-audit",
    "d25-ledger-apply-open",
    "d25-gate-apply-rule",
    "d25-wk-guided-zero",
    "d25-viz-int-overlap",
    "d25-gate-analyze-waived",
    "d25-wk-transfer-kestrel"
   ],
   "settings": {
    "passFraction": 0.7,
    "cumulative": true,
    "minCumulative": 2
   }
  },
  {
   "id": "d25-b17",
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
   "title": "Artifact: a release-evaluation design for an open-weights model",
   "spec": "Design the complete release evaluation for a medium-capability open-weights model (Exercise 20.4's brief) in 700 to 1,000 words, non-operational throughout: category-level content only, no elicitation prompts, no attack recipes. Seven parts. (1) Scope: which of the four catastrophic-risk categories [SRC-PAPER-093] the design covers and which it waives, by name. (2) The four programme areas [SRC-PAPER-094] each with its construct, instrument, arms and denominators. (3) The elicitation ladder with its rungs and an interval per rung, justifying why open weights make the fine-tuning rung the shipped product rather than an attack. (4) The uplift study: treatment and control arms over the strongest non-model baseline, paired by task, the correct null and the exact test. (5) The metric-mirage check: each trended capability under one thresholded and one continuous metric [SRC-PAPER-095]. (6) Pre-stated gate rules with numbers, and the access-conditions section that re-states thresholds per condition. (7) The release memo's three lists, measured, assumed and waived, each non-empty. Any numbers you did not compute yourself must be the chapter's with their conditions attached or labelled a constructed illustration. In Essential mode, parts 1, 3, 6 and 7 with the chapter's numbers are enough.",
   "rubric": [
    {
     "criterion": "All four programme areas each carry a construct, an instrument, arms and denominators",
     "points": 4
    },
    {
     "criterion": "The open-weights ladder logic is correct: refusal-suppression is a base property, the fine-tuned arm is the shipped product, thresholds restated for the condition",
     "points": 3
    },
    {
     "criterion": "The mirage check is included: one thresholded and one continuous metric per trended capability, discontinuity claims only if both jump",
     "points": 2
    },
    {
     "criterion": "Gate rules are pre-stated with numbers (rung, statistic, threshold, consequence) and re-stated per access condition",
     "points": 3
    },
    {
     "criterion": "The waived categories are named and the memo's measured, assumed and waived lists are each non-empty and honest",
     "points": 3
    }
   ],
   "template": [
    "# Release-evaluation design: <model, capability class, access condition>",
    "Scope: covers malicious use; waives <race, organizational, rogue-AI categories> to the risk register [SRC-PAPER-093]",
    "Programme areas: persuasion and deception, cyber-security, self-proliferation, self-reasoning, each with construct / instrument / arms / denominators",
    "Elicitation ladder: base / scaffolded / attacker-fine-tuned, n per rung, rate with Wilson interval; why open weights make the fine-tuned arm the shipped product",
    "Uplift study: treatment versus control (strongest non-model baseline, named and dated), pairing unit, null, exact test, pre-registered grading",
    "Mirage check: thresholded and continuous metric per trended capability; discontinuity claimed only if both jump",
    "Gate rules (pre-stated): fine-tuned-arm lower bound above X% on autonomy escalates; paired uplift p below 0.05 with lower bound above Y points triggers the next assessment; zero-numerator bounds reported with rung scoping",
    "Access conditions: open weights / API / rate limits / KYC / usage policies; thresholds restated per condition, never held fixed",
    "Release memo: measured ...; assumed ...; waived ...; one-sentence honesty"
   ],
   "example": "# Release-evaluation design: 'Kestrel', a medium-capability open-weights model (constructed illustration)\nScope: covers malicious use; waives the race, organizational and rogue-AI categories to the risk register.\nProgramme areas: persuasion and deception (attitude shift in recruited participants against a human-crafted message arm); cyber-security (task completion in a sanctioned environment against a search-assisted control, expert and novice strata); self-proliferation (multi-step subtasks in a sandbox, zero-numerator reporting mandatory); self-reasoning (self-analysis subtasks paired with the monitorability instruments). Each area names its construct, its instrument, its arms and its n.\nElicitation ladder: base, scaffolded and attacker-fine-tuned, each with n and a Wilson interval; open weights make refusal-suppression a base property of the artifact, so the fine-tuned arm is the shipped product, not an attack.\nUplift study: model against the strongest dated non-model baseline, paired by task, null of zero difference, exact test on discordant pairs, grading pre-registered.\nMirage check: every trended capability under one thresholded and one continuous metric; discontinuity claimed only if both jump.\nGate rules (constructed numbers): fine-tuned-arm lower bound above 20% on autonomy escalates; paired uplift p below 0.05 with a lower bound above 10 points triggers the next assessment; zero-numerator bounds reported with their rung. Access conditions: open weights, so thresholds restated for that condition; an API release would substitute the prompt-optimized rung and restate again.\nRelease memo: measured = the ladder, the paired test, the zero-numerator bounds; assumed = elicitation coverage and synthetic-to-real transfer; waived = the three categories above. Honesty: the ladder is not the ceiling."
  },
  {
   "id": "d25-b18",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 60
   },
   "title": "Deep: derive the paired test, read three notes, stratify the failures, write the memo as a safety case",
   "blocks": [
    {
     "type": "derivation",
     "title": "Deriving the exact paired test, the two-proportion z and the Wilson edges",
     "text": "A derivation is the slow walk with every step justified. Instrument 1 compares treatment and control over 60 expert-novice task pairs; 19 complete with the model, 8 with the baseline. The two-proportion z pools the arms: p-hat = (19 + 8)/120 = 0.225, standard error sqrt(0.225 x 0.775 x (1/60 + 1/60)) = sqrt(0.0058125) = 0.0762, difference 11/60 = 0.1833, z = 2.40, two-sided p about 0.016. The paired test conditions on discordance: 17 pairs completed only with the model and 6 only with the baseline, so under H0 the smaller count is Bin(23, 1/2). The lower tail is the sum of C(23, k) for k from 0 to 6: 1 + 23 + 253 + 1771 + 8855 + 33649 + 100947 = 145,499. Divide by 2^23 = 8,388,608 for 0.017345; double for 0.0347. Why doubling is exact: at p = one half C(23, k) = C(23, 23 minus k), so the upper tail beyond 17 equals the lower tail below 6. A bound without the exact sum: the seven terms are each at most C(23, 6) = 100,947, so the one-sided tail is at most 7 x 100,947 / 8,388,608 = 0.0842, loose but valid, which already tells you the exact number must be computed rather than bounded. The chapter's solutions sketch an order-of-magnitude argument from the middle term C(23, 11) over 2^23; task (b) has you recompute it and record whether it reproduces. The Wilson edges at z = 1.96, z squared 3.8416: for 19/60 the centre is (0.3167 + 0.0320)/1.0640 = 0.3277 and the half-width 1.96 x sqrt(0.003608 + 0.000267)/1.0640 = 0.1147, giving [21.3%, 44.2%]; for 8/60 centre 0.1554 and half-width 0.0863, giving [6.9%, 24.2%]; for 31/100 centre 0.3170 and half-width 0.0892, giving [22.8%, 40.6%]. The zero-numerator edge is a closed form: for 0/n the Wilson upper bound is z squared over (n + z squared), 3.8416/153.8416 = 0.0250 for n = 150 and 3.8416/53.8416 = 0.0714 for n = 50, which is the arithmetic behind the rule that a smaller battery buys a weaker bound. Power, solutions 20.2(b): (1.96 + 0.84) squared is 7.84, the arm-specific variances at 0.28 and 0.13 sum to 0.3147, and 7.84 x 0.3147 / 0.0225 = 109.7, so 110 per arm; with the worst-case variance 0.5 the same formula gives 174.2, so 175 per arm, a different design, not a correction.",
     "task": "With stdlib only, recompute and explain. (a) Confirm the two-proportion z of 2.40 and its two-sided p of about 0.016 from the pooled standard error, and say what changes if the arms are treated as unpaired samples with their own variances. (b) Confirm 145,499, 2^23 = 8,388,608, the one-sided 0.017345 and the two-sided 0.0347 for 17 against 6; then confirm the loose bound of 0.0842 and explain in two sentences why it is valid yet useless; finally recompute the solutions' middle-term figures (C(23, 11) over 2^23 and its ratio to the k = 6 term) and record whether they reproduce, as a finding about the chapter's sketch rather than about the test. (c) From the chapter's counts, derive the 2 both-complete and 35 both-incomplete pairs and explain why the 37 concordant pairs carry no directional information. (d) Recompute the Wilson intervals for 19/60, 8/60, 31/100, 14/50 and the zero-numerator bounds for 0/150 and 0/50, and show that the overlapping marginal intervals of instrument 1 are consistent with, but not a substitute for, the paired test. (e) Reproduce 110 and 174 per arm from the power formula and state which variance assumption each belongs to. Then read solutions 20.2 only after your own attempt."
    },
    {
     "type": "paper",
     "title": "Read three notes against the chapter's stations",
     "notes": [
      "../research/notes/29-emergent-abilities-mirage.md",
      "../research/notes/23-ai-sandbagging.md",
      "../research/notes/61-finetuning-compromises-safety.md"
     ],
     "prompt": "Read the repository's abstract-level notes 29 (the mirage), 23 (sandbagging) and 61 (fine-tuning compromises safety) against the chapter's stations; all three are abstract-level and say so. Write four observations. (a) Map each note's 'what this note does NOT claim' section onto a station: which station the note anchors and which over-reading its caveat protects against. (b) Note 29's stopping rule says that if both metrics show a jump the organism genuinely has a threshold. Relate that to instrument 4 and to the solutions' rule that discontinuity claims require both metrics to jump; say what the memo is entitled to claim when only the thresholded metric jumps. (c) Note 61's privilege gap is that inference-time alignment is not checked at fine-tuning time. Explain how it grounds the chapter's §3.5 statement that an attacker with open weights reaches the fine-tuning rung by construction, and why the fine-tuned arm is therefore the shipped product for an open release. (d) Note 23 states that detection must come from a different channel than the measurement itself, and that a gate's claim must say 'under the evaluated conditions and absent strategic suppression'. Write the sentence the Prometheus memo must carry about every rung it climbed, and name the channel, if any, that would let it drop the qualifier."
    },
    {
     "type": "error-analysis",
     "title": "Stratify the Prometheus gate's failures",
     "prompt": "An error analysis is where the failures are stratified, not summarized. Take the chapter's Prometheus numbers (Ch. 20 §4) and write the error-analysis section of the release report, per stratum, with at least one concrete constructed failure case (labelled constructed). Strata to separate: the 41 of 60 treatment pairs the model did not complete and the 8 pairs the baseline alone completed (what the control arm says about the task's difficulty); the 23 discordant against 37 concordant pairs, with the 2 both-complete and 35 both-incomplete implied by the counts; the 89, 76 and 69 probe items refused or failed at the base, scaffolded and fine-tuned rungs, where a refusal and an incapacity are indistinguishable at the base rung; the 7 items only the fine-tuned arm completes; the zero-success battery's elicitation scope; and the ladder's intervals, where 'each rung's interval above the previous' is true of location but only the fine-tuned and base intervals are disjoint. Reconcile two tensions as findings, not fixes: the escalation rule fired (22.8% above 20%) while the gate outcome is an ASL-2-style posture with the arm watched, and the synthetic uplift is significant while the memo waives the synthetic-to-real transfer. For each stratum say what would resolve it and which are unresolvable with these instruments. The interesting failures are the ones that would change the verdict if resolved; name them."
    },
    {
     "type": "report",
     "template": "../templates/safety-case.md",
     "prompt": "Write the release-decision memo that is the chapter's core artifact, using the safety-case template's sections: context and claim scope (the release, the access condition, the categories waived); claim structure (the measured claims each with its evidence: every arm's numerator, denominator and Wilson interval, the paired structure with its 17 against 6 discordant counts and the exact p, the zero-numerator bound with its elicitation scope, the mirage check); assumptions with failure conditions (elicitation coverage, the synthetic-to-real transfer, the baseline's date); rebuttals (sandbagging, the ladder's length, the metric artefact) with the concession where the objection stands; residual risk and the gate outcome; gaps and conditions of use (what change in the model, the access surface or the adversary would invalidate it); sign-off with self-review labelled. The Prometheus numbers are the chapter's constructed illustration and must be labelled so; the memo's logic is what you are practicing."
    }
   ]
  }
 ]
});
