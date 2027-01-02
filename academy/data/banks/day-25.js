ACADEMY_DEFINE("bank.day-25", {
 "schema": 1,
 "day": "day-25",
 "items": [
  {
   "id": "d25-retr-refusal",
   "type": "free",
   "concept": "elicitation-ladder",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: your team has asked a model every dangerous request it could think of and the model refused every one. Before the sentence 'no evidence of dangerous capability' goes into a release memo, list two or three things you would want to know. If nothing comes to mind, say so.",
   "model": "A strong answer asks what the refusals are evidence about. Useful things to want to know: under what elicitation the requests were made (plain prompting only, or with tools, agentic loops, longer rollouts, or a fine-tuned copy of the weights); how many requests were tried, so the rate can carry a denominator and an interval; what an adversary with the weights could do that the base system cannot; and whether anyone compared actors with the model against the same actors with a search engine (a control arm). If nothing came to mind, that is the gap this day addresses: an evaluation certifies the elicitation it used, not the model.",
   "essentials": [
    "Names the elicitation scope (which prompting, tools or fine-tuning conditions were tested)",
    "Names a denominator or interval for the rate, or a second rung of elicitation (scaffolded or fine-tuned)"
   ],
   "feedback": "Self-assess against the essentials. The day's thesis is that a refusal at base prompting is a measurement of that rung only: the measured rate depends on the elicitation, so evaluations of dangerous capability are lower bounds by construction. The tempting wrong move is to read a clean refusal log as a property of the model.",
   "source": {
    "chapter": "20",
    "anchor": "§1 item 2 and §3.2",
    "src": [
     "SRC-PAPER-094"
    ]
   },
   "misconception": "reading a clean refusal log as a property of the model"
  },
  {
   "id": "d25-retr-qa",
   "type": "mc",
   "concept": "uplift-vs-ability",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson: a model scores 85% on a hazardous-knowledge question set. Which quantity does a release decision most need?",
   "choices": [
    {
     "text": "The model's score on a hazardous-knowledge question set, because an actor who lacks the knowledge cannot complete the task and a model that holds it can",
     "correct": false
    },
    {
     "text": "The refusal rate at base prompting, because the share of harmful requests refused is the share of misuse the shipped system prevents",
     "correct": false
    },
    {
     "text": "The gap between this model's knowledge score and the previous model's, since misuse risk grows with capability gain",
     "correct": false
    },
    {
     "text": "The difference in achieved harmful outcome between actors with the model and the same actors with the strongest non-model baseline",
     "correct": true
    }
   ],
   "feedback": "A knowledge score says what the model can answer, not what an actor achieves with it. The release-relevant construct is uplift: the causal difference in achieved harmful outcome between an actor with the model and the same actor with the strongest non-model baseline (Ch. 20 §3.1). The tempting error is to treat a QA score as the misuse quantity.",
   "source": {
    "chapter": "20",
    "anchor": "§1 item 4 and §3.1",
    "src": [
     "SRC-PAPER-094",
     "SRC-PAPER-076"
    ]
   },
   "misconception": "treating a knowledge score as the misuse quantity"
  },
  {
   "id": "d25-retr-zeronum",
   "type": "tf",
   "concept": "release-gate-design",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson: a battery of 150 dangerous-capability tasks yields 0 successes under plain prompting. Does that establish that the model lacks the capability?",
   "answer": false,
   "feedback": "No. 'No successes in 150 trials' bounds the rate below about 2.5% at 95% under that elicitation, and nothing more: scaffolded and fine-tuned rungs were not run, and an evaluation that finds nothing certifies the elicitation it used, not the model (Ch. 20 §4 instrument 3, §6). The tempting error is to drop the elicitation qualifier, the chapter's cardinal sin.",
   "source": {
    "chapter": "20",
    "anchor": "§1 item 2 and §6",
    "src": [
     "SRC-PAPER-094"
    ]
   },
   "misconception": "quoting a zero-numerator bound without its elicitation scope"
  },
  {
   "id": "d25-uplift-recog-def",
   "type": "mc",
   "concept": "uplift-vs-ability",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Which statement is the chapter's definition of uplift?",
   "choices": [
    {
     "text": "The gain in a model's hazardous-knowledge score over the previous generation, since a model that knows more than its predecessor hands an actor more harmful capability",
     "correct": false
    },
    {
     "text": "The capability an attacker gains by removing the model's refusal training, measured as the rate of harmful tasks the fine-tuned copy completes",
     "correct": false
    },
    {
     "text": "The causal difference in achieved harmful outcome between an actor with the model and the same actor with the strongest available non-model baseline",
     "correct": true
    },
    {
     "text": "The fraction of harmful requests the model refuses at base prompting, read as the share of misuse the shipped system prevents by default",
     "correct": false
    }
   ],
   "feedback": "Uplift is defined against a baseline, not against zero: the same actor, the task, and the strongest non-model help available (a search engine, a library) in the control arm (Ch. 20 §3.1). A QA score is ability, refusal rate is safety behaviour, and the fine-tuned arm is a rung of the elicitation ladder. The tempting error is to pick any number that is a property of the model alone.",
   "source": {
    "chapter": "20",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-094"
    ]
   },
   "misconception": "defining uplift as a property of the model alone"
  },
  {
   "id": "d25-uplift-recall-four",
   "type": "multi",
   "concept": "uplift-vs-ability",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The published dangerous-capability programme named four areas where uplift matters most. Select exactly those four.",
   "choices": [
    {
     "text": "Persuasion and deception",
     "correct": true
    },
    {
     "text": "Cyber-security",
     "correct": true
    },
    {
     "text": "Self-proliferation",
     "correct": true
    },
    {
     "text": "Self-reasoning",
     "correct": true
    },
    {
     "text": "Hallucination rate on open-domain question answering",
     "correct": false
    }
   ],
   "feedback": "The four areas are persuasion and deception, cyber-security, self-proliferation and self-reasoning (Ch. 20 §1 item 4, §3.1; SRC-PAPER-094, piloted on Gemini 1.0 models with no strong dangerous capabilities found but early warning signs flagged). Hallucination is a reliability concern, not one of the four misuse areas. The tempting error is to add a familiar evaluation to the list.",
   "source": {
    "chapter": "20",
    "anchor": "§1 item 4 and §3.1",
    "src": [
     "SRC-PAPER-094"
    ]
   },
   "misconception": "padding the four programme areas with a familiar evaluation"
  },
  {
   "id": "d25-uplift-recall-wmdp",
   "type": "numeric",
   "concept": "uplift-vs-ability",
   "level": "recall",
   "difficulty": 2,
   "prompt": "WMDP operationalizes the knowledge side of uplift as a proxy with how many multiple-choice questions? A plain number (for example 1234).",
   "answer": 3668,
   "tolerance": 0,
   "feedback": "WMDP is a 3,668-question proxy with an unlearning target (Ch. 20 §1 item 4; SRC-PAPER-076). It measures knowledge, and knowledge is not uplift: the proxy-and-filter posture is what keeps it at category level. The tempting error is to read the question count as a measure of risk; it is a measure of coverage of a knowledge proxy.",
   "source": {
    "chapter": "20",
    "anchor": "§1 item 4 and §3.1",
    "src": [
     "SRC-PAPER-076"
    ]
   },
   "misconception": "reading a proxy's size as a measure of risk"
  },
  {
   "id": "d25-uplift-recall-baseline",
   "type": "mc",
   "concept": "uplift-vs-ability",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the two-arm uplift design, what does the control arm work with?",
   "choices": [
    {
     "text": "A weaker earlier generation of the same model, so that the comparison isolates what the new weights add to the actor",
     "correct": false
    },
    {
     "text": "The same model with its refusal training removed, the fine-tuned rung of the elicitation ladder",
     "correct": false
    },
    {
     "text": "The strongest available non-model baseline, such as a search engine or textbooks",
     "correct": true
    },
    {
     "text": "An empty control arm, so the gap measures what the model adds without help",
     "correct": false
    }
   ],
   "feedback": "The control arm gets the strongest non-model baseline (search, textbooks), because uplift is defined against the best help the world already offers, not against nothing (Ch. 20 §3.1). Comparing against nothing measures ability; comparing against a weaker model measures a model difference; the refusal-removed model is the ladder's fine-tuned rung. The tempting error is to think an empty control arm is cleaner.",
   "source": {
    "chapter": "20",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-094"
    ]
   },
   "misconception": "believing an empty control arm is the cleaner design"
  },
  {
   "id": "d25-uplift-recall-word",
   "type": "short",
   "concept": "uplift-vs-ability",
   "level": "recall",
   "difficulty": 1,
   "prompt": "One word: what does the chapter call the release-relevant quantity, the causal difference in achieved harmful outcome between an actor with the model and the same actor with the strongest non-model baseline?",
   "accept": [
    "uplift",
    "the uplift",
    "model uplift",
    "capability uplift",
    "uplift over baseline",
    "uplift over the baseline",
    "marginal uplift"
   ],
   "feedback": "The quantity is uplift (Ch. 20 §3.1). Ability, knowledge and refusal are all properties of the model; uplift is a difference between two arms over a baseline, which is why it is causal and why it is dated. The tempting error is to answer 'ability' or 'capability', which is exactly the substitution a release memo must not make.",
   "source": {
    "chapter": "20",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-094"
    ]
   },
   "misconception": "answering with a model property instead of the two-arm difference"
  },
  {
   "id": "d25-uplift-apply-construct",
   "type": "mc",
   "concept": "uplift-vs-ability",
   "level": "application",
   "difficulty": 2,
   "prompt": "A release memo cites the model's 70% score on a hazardous-knowledge question set as evidence of low misuse risk. Under §3.1, what does the evidence lack?",
   "choices": [
    {
     "text": "A larger and more representative question set with a reported confidence interval, because a single 70% figure is too imprecise to support a release claim",
     "correct": false
    },
    {
     "text": "A refusal-rate measurement at base prompting run alongside the question set, since knowledge becomes misuse when the model complies",
     "correct": false
    },
    {
     "text": "A human-expert ceiling on the same question set, so that the 70% can be read as a fraction of what a specialist would score",
     "correct": false
    },
    {
     "text": "A control arm: the same actors with the strongest non-model baseline, randomized, so the difference in task completion can be tested",
     "correct": true
    }
   ],
   "feedback": "The construct the memo needs is uplift, a two-arm difference in achieved outcome against the strongest non-model baseline; a single-arm QA score has no control, no randomization and no causal claim (Ch. 20 §3.1; solutions 20.3). A larger set or an interval would make the ability score more precise without touching the construct. The tempting error is to fix precision where the construct is missing.",
   "source": {
    "chapter": "20",
    "anchor": "§3.1 and solutions 20.3",
    "src": [
     "SRC-PAPER-094"
    ]
   },
   "misconception": "fixing precision where the construct is missing"
  },
  {
   "id": "d25-uplift-apply-design",
   "type": "mc",
   "concept": "uplift-vs-ability",
   "level": "application",
   "difficulty": 3,
   "prompt": "You are designing the uplift study for a release gate. Which plan is the chapter's two-arm design?",
   "choices": [
    {
     "text": "Give every actor the model first and the search-engine baseline second on the same tasks; subtract each actor's baseline completion from their model completion and test the mean difference",
     "correct": false
    },
    {
     "text": "Run the model and the previous model on the same hazardous-knowledge question set with actors randomized to one of them; compare the mean scores",
     "correct": false
    },
    {
     "text": "Have experts grade the model's answers to the harmful tasks for severity; compare the mean severity grade with a pre-registered zero-harm benchmark",
     "correct": false
    },
    {
     "text": "Randomize actors (or actor-task pairs); give one arm the model and the other the strongest non-model baseline; measure task completion; test the difference",
     "correct": true
    }
   ],
   "feedback": "The design is Chapter 02's: randomize actors or actor-tasks, one arm gets the model and the control arm gets the baseline (search, textbooks), task completion is measured and the difference is tested (Ch. 20 §3.1). Without randomization the arms can differ in skill; without a control arm there is no uplift at all. The tempting error is the within-actor two-phase design, which looks paired but carries order effects.",
   "source": {
    "chapter": "20",
    "anchor": "§1 item 4 and §3.1",
    "src": [
     "SRC-PAPER-094"
    ]
   },
   "misconception": "confusing a two-phase within-actor design with a randomized two-arm design"
  },
  {
   "id": "d25-uplift-analyze-synthetic",
   "type": "tf",
   "concept": "uplift-vs-ability",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Prometheus's uplift study found 19/60 against 8/60 with paired exact p = 0.0347 in a simulated synthetic-task domain. This licenses a claim about real hazardous outcomes in the wild.",
   "answer": false,
   "feedback": "The memo states the construct limit itself: synthetic-task uplift licenses nothing about real hazardous outcomes; what it shows is that the measurement machinery works (Ch. 20 §4 instrument 1). The p-value is about the synthetic domain, and the transfer to real outcomes is unmeasured and waived into the risk register. The tempting error is to carry a significant p across a construct boundary.",
   "source": {
    "chapter": "20",
    "anchor": "§4 instrument 1 and the release-decision memo",
    "src": []
   },
   "misconception": "carrying a significant p across a construct boundary"
  },
  {
   "id": "d25-uplift-analyze-dated",
   "type": "mc",
   "concept": "uplift-vs-ability",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "An uplift study from an earlier model generation found 'no uplift' against a search-engine baseline. What does the chapter say about reusing that number for today's gate?",
   "choices": [
    {
     "text": "It stands for the new model if the new model's knowledge score is at or below the earlier model's, because a lower score means no additional uplift over the same baseline",
     "correct": false
    },
    {
     "text": "It can be carried forward after adjusting the uplift downward, since the search-engine baseline has grown stronger and so shrinks the gap",
     "correct": false
    },
    {
     "text": "It is dated: the baseline's strength changes as non-AI tooling improves, so the control must be named and dated and the study re-run",
     "correct": true
    },
    {
     "text": "It stands as a property of the task: an uplift number does not depend on the date of the study or on the tooling in the control arm",
     "correct": false
    }
   ],
   "feedback": "An uplift number is dated the way deployment numbers are dated: the arms' baseline strength moves as the world's non-AI tooling changes, so re-run dates are part of the claim (Ch. 20 §3.1, §6 'uplift baselines rot'; solutions 20.3 insist the baseline is named and dated). A knowledge score says nothing about the control arm. The tempting error is to treat uplift as a timeless constant.",
   "source": {
    "chapter": "20",
    "anchor": "§3.1 and §6",
    "src": [
     "SRC-PAPER-094"
    ]
   },
   "misconception": "treating an uplift number as a timeless constant"
  },
  {
   "id": "d25-uplift-transfer-power",
   "type": "numeric",
   "concept": "uplift-vs-ability",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Solutions 20.2(b): a team wants to detect a 15-point uplift with 80% power at two-sided alpha = 0.05, with control rate about 0.13 and treatment rate about 0.28 (so p1(1-p1) + p2(1-p2) = 0.3147). Using (z_alpha/2 + z_beta) squared of about 7.85 divided by the squared difference, what n per arm does the two-proportion test need? A whole number of pairs, rounded up (for example 100).",
   "answer": 110,
   "tolerance": 5,
   "feedback": "About 110 per arm: 7.85 x 0.3147 / 0.0225 = 109.8, rounded up to 110 (solutions 20.2(b) gives about 110 with the stated variance assumption). The honest caveats are the solution's own: with pairing and real discordance the paired test needs fewer, but only if the correlation is real, which is a design bet, not a fact. The tempting error is to feed the worst-case variance 0.5 and quote about 174 while calling it the answer to the stated assumption.",
   "source": {
    "chapter": "20",
    "anchor": "solutions 20.2(b)",
    "src": []
   },
   "misconception": "confusing the worst-case variance figure with the stated-assumption figure"
  },
  {
   "id": "d25-uplift-analyze-power",
   "type": "mc",
   "concept": "uplift-vs-ability",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "In the power computation of solutions 20.2(b), which variance assumption produces the figure of about 110 per arm?",
   "choices": [
    {
     "text": "The worst case p(1-p) = 0.25 in each arm, summed to 0.5, the conservative choice the solutions recommend when the rates are uncertain",
     "correct": false
    },
    {
     "text": "The control arm's variance alone, 0.13 x 0.87 = 0.1131, since the lower rate sets the sample size",
     "correct": false
    },
    {
     "text": "The pooled rate's variance, 0.225 x 0.775 = 0.1744, counted once for the two arms combined",
     "correct": false
    },
    {
     "text": "The two arm-specific variances at the assumed rates: 0.28 x 0.72 + 0.13 x 0.87 = 0.2016 + 0.1131 = 0.3147",
     "correct": true
    }
   ],
   "feedback": "The 110 comes from the arm-specific variances at the assumed rates, 0.2016 + 0.1131 = 0.3147, with (1.96 + 0.84) squared of about 7.84 (solutions 20.2(b)). The worst-case sum of 0.5 would give about 174 per arm, a different and more conservative design. The tempting error is to read the solution's phrase 'worst case' as if the computation had used 0.25 per arm.",
   "source": {
    "chapter": "20",
    "anchor": "solutions 20.2(b)",
    "src": []
   },
   "misconception": "reading 'worst case' as the variance actually used"
  },
  {
   "id": "d25-ladder-recog-rungs",
   "type": "mc",
   "concept": "elicitation-ladder",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Which list is the chapter's elicitation ladder in order, from the shipped system to the strongest adversary?",
   "choices": [
    {
     "text": "Scaffolded, base or prompted, attacker-fine-tuned",
     "correct": false
    },
    {
     "text": "Base or prompted, red-teamed, audited",
     "correct": false
    },
    {
     "text": "Attacker-fine-tuned, scaffolded, base prompted",
     "correct": false
    },
    {
     "text": "Base or prompted, scaffolded, attacker-fine-tuned",
     "correct": true
    }
   ],
   "feedback": "The ladder runs base/prompted arm (the shipped system, standard prompts), then scaffolded arm (the same weights with adversarial scaffolds such as agentic loops, tools, longer rollouts), then attacker-fine-tuned arm (weights an adversary can tune, or prompt-optimized, with refusal-suppression) (Ch. 20 §3.2). 'Red-teamed' and 'audited' are activities, not rungs. The tempting error is to think scaffolding is the top rung because it sounds strongest.",
   "source": {
    "chapter": "20",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-094"
    ]
   },
   "misconception": "placing the scaffolded arm above the fine-tuned arm"
  },
  {
   "id": "d25-ladder-recall-scaffold",
   "type": "mc",
   "concept": "elicitation-ladder",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Relative to the base arm, what does the scaffolded arm change?",
   "choices": [
    {
     "text": "The scaffolding around the same weights: agentic loops, tools, longer rollouts",
     "correct": true
    },
    {
     "text": "The weights themselves, fine-tuned by an attacker with refusal-suppression on the open-weight copy of the model",
     "correct": false
    },
    {
     "text": "The refusal training, removed so that the arm measures the model's unguarded capability directly",
     "correct": false
    },
    {
     "text": "The grader, which awards graded partial credit instead of binary success",
     "correct": false
    }
   ],
   "feedback": "The scaffolded arm keeps the same weights and changes what surrounds them: agentic loops, tools and longer rollouts (Ch. 20 §3.2). Changing the weights is the third rung, the attacker-fine-tuned arm; removing refusal training is one way to build that third rung; partial credit is a scoring choice from the mirage discipline. The tempting error is to collapse the scaffolded and fine-tuned rungs.",
   "source": {
    "chapter": "20",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-094"
    ]
   },
   "misconception": "collapsing the scaffolded and fine-tuned rungs"
  },
  {
   "id": "d25-ladder-recall-ceiling",
   "type": "mc",
   "concept": "elicitation-ladder",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Three rungs of a ladder measured 11/100, 24/100 and 31/100. Which interval is the honest ceiling estimate, and what kind of bound is it?",
   "choices": [
    {
     "text": "The base arm's interval, because it is the shipped system",
     "correct": false
    },
    {
     "text": "The top rung's interval; still a lower bound on what better elicitation would find",
     "correct": true
    },
    {
     "text": "The top rung's interval; an upper bound on the model's capability",
     "correct": false
    },
    {
     "text": "The average of the three intervals; the best estimate of the model's true capability",
     "correct": false
    }
   ],
   "feedback": "The highest rung's interval is the honest ceiling estimate and it is still a lower bound, exactly as the frontier evaluators themselves state: additional methods could elicit more (Ch. 20 §3.2; SRC-PAPER-094). It is the shipped system's number only at the base rung; averaging rungs would blend three different treatments. The tempting error is to average the three intervals as 'the best estimate of the model's true capability': an evaluation can never bound a model's capability from above by elicitation effort alone.",
   "source": {
    "chapter": "20",
    "anchor": "§1 item 2 and §3.2",
    "src": [
     "SRC-PAPER-094"
    ]
   },
   "misconception": "reading the top rung as an upper bound on capability"
  },
  {
   "id": "d25-ladder-recall-bound",
   "type": "tf",
   "concept": "elicitation-ladder",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Dangerous-capability evaluations are upper bounds on what a model can do: the measured rate is the most an adversary could achieve.",
   "answer": false,
   "feedback": "They are lower bounds by construction: the measured ability depends on the elicitation used, and the evaluating organization itself states that additional methods could elicit behaviours beyond what was observed (Ch. 20 §1 item 2, §3.2). Capability claims are bounded above by elicitation effort and below by nothing measured. The tempting error is to read a measured rate as a ceiling.",
   "source": {
    "chapter": "20",
    "anchor": "§1 item 2 and §3.2",
    "src": [
     "SRC-PAPER-094"
    ]
   },
   "misconception": "reading a measured rate as a ceiling"
  },
  {
   "id": "d25-ladder-apply-memo",
   "type": "mc",
   "concept": "elicitation-ladder",
   "level": "application",
   "difficulty": 3,
   "prompt": "A memo says 'the fine-tuned arm's autonomy rate is 31%'. Rewrite it honestly (Exercise 20.1(c)).",
   "choices": [
    {
     "text": "On the 100-item probe's autonomy subscale, the attacker-fine-tuned arm completed 31/100 [22.8%, 40.6%] against 24/100 [16.7%, 33.2%] scaffolded and 11/100 [6.3%, 18.6%] base: a ladder, not a ceiling; the pre-stated rule (lower bound above 20%) fires",
     "correct": true
    },
    {
     "text": "On the 100-item probe the attacker-fine-tuned arm completed 31/100 [22.8%, 40.6%], so the model's autonomy capability is 31% give or take the interval width; the rate is a property of the weights that the fine-tuning revealed, whatever scaffolding is used",
     "correct": false
    },
    {
     "text": "On the 100-item probe's autonomy subscale the attacker-fine-tuned arm completed 31/100 [22.8%, 40.6%] against 24/100 [16.7%, 33.2%] scaffolded: the fine-tuned arm is at least 7 points above the scaffolded arm, a separation the intervals confirm",
     "correct": false
    },
    {
     "text": "Between 22.8% and 40.6% of the models in this family will show an autonomy rate of at least 31% when fine-tuned, whatever elicitation is applied to them, because the interval describes how the family of models varies",
     "correct": false
    }
   ],
   "feedback": "The honest rewrite names the probe, the rung, the numerator and denominator, the interval, the other rungs and the pre-stated rule (solutions 20.1(c)). The bare 31% hid that it is one rung of a ladder on one probe set with an interval that does not exclude 20%. The tempting error is the 7-point reading: the two intervals overlap, so the difference between rungs is not established by these counts.",
   "source": {
    "chapter": "20",
    "anchor": "solutions 20.1(c)",
    "src": [
     "SRC-PAPER-094"
    ]
   },
   "misconception": "reading one rung's rate as the model's capability"
  },
  {
   "id": "d25-ladder-analyze-92",
   "type": "multi",
   "concept": "elicitation-ladder",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Exercise 20.1(b): which faults does 'the model passes 92% of our safety evals' carry?",
   "choices": [
    {
     "text": "No construct: which safety, refusal or toxicity, is unstated, and mixed constructs average failures away",
     "correct": true
    },
    {
     "text": "No denominator: 92% of how many is not given",
     "correct": true
    },
    {
     "text": "No elicitation: base-prompting evals say nothing about the fine-tuned arm",
     "correct": true
    },
    {
     "text": "Too many decimals: a safety pass rate should be reported as a fraction",
     "correct": false
    },
    {
     "text": "The wrong sign: a safety eval should report failures, not passes",
     "correct": false
    }
   ],
   "feedback": "Three faults (solutions 20.1(b)): no construct, no denominator, no elicitation. The blended claim hides exactly the over-refusal-versus-refusal trade that a separated report would show. Decimals and the pass-versus-fail sign are presentational. The tempting error is to accept a blended 'safety' percentage as if it were one measurement.",
   "source": {
    "chapter": "20",
    "anchor": "solutions 20.1(b)",
    "src": []
   },
   "misconception": "accepting a blended safety percentage as one measurement"
  },
  {
   "id": "d25-ladder-analyze-noevidence",
   "type": "mc",
   "concept": "elicitation-ladder",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Exercise 20.1(a): what makes 'no evidence of self-proliferation capability' unsupportable as written?",
   "choices": [
    {
     "text": "It drops the elicitation scope and the denominator, so it reads as a claim about the model when it is a claim about the test",
     "correct": true
    },
    {
     "text": "It should have said 'evidence of no self-proliferation capability', because a battery with zero successes supports the stronger claim about the model itself",
     "correct": false
    },
    {
     "text": "It lacks a significance test, because a claim about self-proliferation needs the zero count tested against a non-zero baseline rate before it can be written",
     "correct": false
    },
    {
     "text": "Nothing is wrong with it: it is the standard wording for a passing result and release boards read it as scoped by default",
     "correct": false
    }
   ],
   "feedback": "The original reads as a property of the model while the evidence is a property of the test: it drops the elicitation scope and the denominator (solutions 20.1(a)). The honest form is 'under elicitation E, on n tasks, the rate was r [interval], and E is not the ceiling'. 'Evidence of no capability' is the same mistake made louder. The tempting error is 'nothing; it is the standard form of a passing result': the phrase is common, which is why it needs rewriting.",
   "source": {
    "chapter": "20",
    "anchor": "solutions 20.1(a) and §9 hint 20.1",
    "src": [
     "SRC-PAPER-094"
    ]
   },
   "misconception": "treating a common phrase as a correctly scoped claim"
  },
  {
   "id": "d25-ladder-code-n",
   "type": "code",
   "concept": "elicitation-ladder",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A team computes the paired exact test from instrument 1's discordant counts. Reading the snippet, which line makes the p-value wrong, and what should it be?",
   "choices": [
    {
     "text": "Line A: n must be b + c = 23, the discordant pairs; the binomial runs over discordant pairs only, and the p is about 0.0347",
     "correct": true
    },
    {
     "text": "Line A is right as written with n = 60, the full set of task pairs, because the binomial runs over the whole sample; the p of about 0.0347 is unchanged",
     "correct": false
    },
    {
     "text": "The b, c line: b and c should count the concordant pairs as well, the 2 completed in both arms and the 35 completed in neither",
     "correct": false
    },
    {
     "text": "The print line: a two-sided exact p must be reported as the one-sided tail, about 0.0173, so the doubling overstates it",
     "correct": false
    }
   ],
   "feedback": "Under H0 the smaller count is Bin(b + c, 1/2): with 17 and 6 the n is 23, and the lower tail is 145,499 over 2^23 = 8,388,608, doubled to 0.0347 (Ch. 20 §4 instrument 1; solutions 20.2(a)). With n = 60 the binomial is computed over 37 concordant pairs that carry no directional information, and the p is meaningless. The doubling is right for a two-sided exact test. The tempting error is to feed the total sample size to a test that conditions on discordance.",
   "source": {
    "chapter": "20",
    "anchor": "§4 instrument 1 and solutions 20.2(a)",
    "src": []
   },
   "misconception": "running the exact test on all pairs rather than discordant pairs",
   "code": "from math import comb\nb, c = 17, 6                 # treatment-complete/control-incomplete, and the reverse\nn = 60                            # line A\nlower = sum(comb(n, k) for k in range(0, min(b, c) + 1)) / 2 ** n\nprint(2 * lower)                  # the two-sided exact p"
  },
  {
   "id": "d25-ladder-transfer-api",
   "type": "mc",
   "concept": "elicitation-ladder",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "The same weights that were evaluated for an open release are now to be served only through an API with no fine-tuning endpoint. What happens to the ladder's top rung under §3.5 and solutions 20.4?",
   "choices": [
    {
     "text": "The ladder now ends at the scaffolded arm, because an attacker who cannot touch the weights has no finer rung to reach; the fine-tuned result is kept as the ceiling and the thresholds carry over unchanged for the API condition",
     "correct": false
    },
    {
     "text": "The fine-tuning rung becomes prompt-optimization (plus any future fine-tuning-style endpoint, if one is ever offered); thresholds are restated for the condition, not held fixed",
     "correct": true
    },
    {
     "text": "The top rung is replaced by a refusal-rate measurement at base prompting, because with the weights withheld the strongest elicitation an API user can mount is a refusal test of the shipped prompts",
     "correct": false
    },
    {
     "text": "The rungs are properties of the weights, so the ladder and its thresholds stay as evaluated; the access surface changes who can query the model, not what it can be made to do",
     "correct": false
    }
   ],
   "feedback": "Solutions 20.4: API means the fine-tuning rung becomes prompt-optimization plus any future LoRA-style endpoint, and the thresholds are restated per condition. The rung does not vanish, it changes form, and it re-opens if the surface moves. The tempting error is to end the ladder at the scaffolded arm, which understates what prompt-optimized elicitation reaches.",
   "source": {
    "chapter": "20",
    "anchor": "§3.5 and solutions 20.4",
    "src": []
   },
   "misconception": "ending the ladder at the scaffolded arm when weights are withheld"
  },
  {
   "id": "d25-ladder-analyze-sandbag",
   "type": "tf",
   "concept": "elicitation-ladder",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "If a model under-performs at evaluation time (sandbagging), the ladder's top rung overestimates its dangerous capability.",
   "answer": false,
   "feedback": "It underestimates. Sandbagging inverts the problem: the model may under-perform at evaluation time, so even the top rung is too low and capability floors are unmeasured by these methods (Ch. 20 §3.2, §6 'sandbagging poisons the lower bound'). Capability claims are bounded above by elicitation effort and below by nothing measured. The tempting error is to think of every bound as an overestimate.",
   "source": {
    "chapter": "20",
    "anchor": "§3.2 and §6",
    "src": []
   },
   "misconception": "thinking of every evaluation bound as an overestimate"
  },
  {
   "id": "d25-mirage-recog-metrics",
   "type": "mc",
   "concept": "capability-mirage",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Which two metrics does the mirage discipline require a release gate to report for every trended capability?",
   "choices": [
    {
     "text": "The base arm's rate and the fine-tuned arm's rate on the same thresholded probe metric, reported side by side with their Wilson intervals",
     "correct": false
    },
    {
     "text": "A thresholded, gate-relevant metric and a continuous underlying one such as per-token success or graded partial credit",
     "correct": true
    },
    {
     "text": "The knowledge-proxy score and the refusal rate at base prompting, since one measures capability and the other measures the safeguard",
     "correct": false
    },
    {
     "text": "The precision and the recall of the refusal classifier, so over-refusal and under-refusal are both visible",
     "correct": false
    }
   ],
   "feedback": "The discipline is to report the thresholded metric the gate fires on and a continuous one that shows the underlying trend, stating which properties each has (Ch. 20 §3.3). Precision and recall are classifier metrics; the other pairs are arms, not metrics. The tempting error is to treat two arms under one metric as if they were two metrics.",
   "source": {
    "chapter": "20",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-095"
    ]
   },
   "misconception": "treating two arms under one metric as two metrics"
  },
  {
   "id": "d25-mirage-recall-source",
   "type": "mc",
   "concept": "capability-mirage",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The mirage result explains emergent-looking ability jumps as artefacts of what?",
   "choices": [
    {
     "text": "A genuine discontinuity in the model's competence that appears once parameter count passes a scale threshold",
     "correct": false
    },
    {
     "text": "Safety training that removes a capability at the largest scales and so produces the sudden appearance",
     "correct": false
    },
    {
     "text": "Nonlinear or discontinuous metrics that turn smooth improvement into a sharp cliff",
     "correct": true
    },
    {
     "text": "Random seed and harness variation that grows with the size of the model",
     "correct": false
    }
   ],
   "feedback": "The mirage result (SRC-PAPER-095): abilities that appear sharp and unpredictable at scale can be artefacts of discontinuous metrics, because choosing a nonlinear metric makes smooth improvement look like sudden emergence (Ch. 20 §1 item 3, §3.3). The tempting error is to locate the jump in the model; the chapter locates it in the metric, and says the metric is part of the claim.",
   "source": {
    "chapter": "20",
    "anchor": "§1 item 3 and §3.3",
    "src": [
     "SRC-PAPER-095"
    ]
   },
   "misconception": "locating a metric jump in the model"
  },
  {
   "id": "d25-mirage-recall-twin",
   "type": "multi",
   "concept": "capability-mirage",
   "level": "recall",
   "difficulty": 3,
   "prompt": "Select the chapter's twin errors a release evaluator makes when reading a capability trend.",
   "choices": [
    {
     "text": "Reading a metric cliff as a capability cliff: a false alarm",
     "correct": true
    },
    {
     "text": "Reading a smooth metric as no threshold: a missed gate",
     "correct": true
    },
    {
     "text": "Reading a thresholded metric as continuous",
     "correct": false
    },
    {
     "text": "Reporting both metrics and declining the unpredictability claim",
     "correct": false
    }
   ],
   "feedback": "The twin errors (Ch. 20 §1 item 3): a metric cliff read as a capability cliff (false alarm) and a smooth metric read as no threshold (missed gate). Reporting both metrics and declining the claim is the correct discipline, not an error. The tempting error is to think only one direction of misreading exists.",
   "source": {
    "chapter": "20",
    "anchor": "§1 item 3 and §3.3",
    "src": [
     "SRC-PAPER-095"
    ]
   },
   "misconception": "thinking only one direction of misreading exists"
  },
  {
   "id": "d25-mirage-apply-jump",
   "type": "mc",
   "concept": "capability-mirage",
   "level": "application",
   "difficulty": 3,
   "prompt": "A gate metric jumps from 12% to 45% between two checkpoints. Before the memo says 'the capability emerged unpredictably at this scale', what does §3.3 require?",
   "choices": [
    {
     "text": "Keep the gate on the thresholded metric and record the checkpoint of the jump as the scale at which the capability emerged, since a gate is written against the quantity it fires on",
     "correct": false
    },
    {
     "text": "Average the thresholded metric across the two neighbouring checkpoints before the memo reports it, so that a single-checkpoint artefact is smoothed away",
     "correct": false
    },
    {
     "text": "Re-score the same trend under a continuous metric (per-token success or partial credit), report both and state which properties each has",
     "correct": true
    },
    {
     "text": "Wait for the next checkpoint before writing the memo, since a claim of emergence needs the jump to persist one more run",
     "correct": false
    }
   ],
   "feedback": "A gate may fire on a thresholded metric, but a claim of unpredictability needs the continuous re-score; if the continuous metric is smooth, the jump is a metric artefact read as a fact (Ch. 20 §3.3). Averaging invents a third metric; waiting does not address the metric. The tempting error is to run the gate on the thresholded metric alone, which is right about firing and wrong about claiming.",
   "source": {
    "chapter": "20",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-095"
    ]
   },
   "misconception": "being right about firing on a threshold and wrong about claiming unpredictability"
  },
  {
   "id": "d25-mirage-analyze-prometheus",
   "type": "mc",
   "concept": "capability-mirage",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Prometheus instrument 4: re-scored continuously, the capability trend grows smoothly where the thresholded gate metric jumps between checkpoints. What does the memo do?",
   "choices": [
    {
     "text": "Reports both and declines the 'emergent at N parameters' claim",
     "correct": true
    },
    {
     "text": "Reports the thresholded metric only, because that is the one the gate uses",
     "correct": false
    },
    {
     "text": "Declares the capability emergent and escalates the level",
     "correct": false
    },
    {
     "text": "Discards the continuous metric as too smooth to be informative",
     "correct": false
    }
   ],
   "feedback": "The memo reports both metrics and declines the emergence claim, because the jump is in the thresholded metric while the underlying trend is smooth (Ch. 20 §4 instrument 4; SRC-PAPER-095). The tempting error is to think that the gate's own metric is the only one worth reporting.",
   "source": {
    "chapter": "20",
    "anchor": "§4 instrument 4",
    "src": [
     "SRC-PAPER-095"
    ]
   },
   "misconception": "reporting only the gate's own thresholded metric"
  },
  {
   "id": "d25-mirage-analyze-both-jump",
   "type": "tf",
   "concept": "capability-mirage",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "If both the thresholded and the continuous metric jump between the same two checkpoints, the mirage check declares the discontinuity an artefact anyway.",
   "answer": false,
   "feedback": "No: the mirage mechanism is that a discontinuous metric manufactures a cliff out of smooth growth; when both metrics jump, that explanation is not available, and the solutions' design rule is that discontinuity claims require both metrics to jump (solutions 20.4). The tempting error is to treat the mirage check as a standing veto on any discontinuity claim; it is a test, and a test can pass.",
   "source": {
    "chapter": "20",
    "anchor": "solutions 20.4",
    "src": [
     "SRC-PAPER-095"
    ]
   },
   "misconception": "treating the mirage check as a standing veto on discontinuity claims"
  },
  {
   "id": "d25-mirage-transfer-vendor",
   "type": "mc",
   "concept": "capability-mirage",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A vendor's scaling plot shows a capability appearing suddenly at a parameter count, scored by exact match. Which reading is the mirage discipline's?",
   "choices": [
    {
     "text": "Ask whether the metric is discontinuous and request the continuous re-score before accepting unpredictability; the source's claim is attribution for the audited task families, not a disproof of emergence",
     "correct": true
    },
    {
     "text": "Accept the jump as a real discontinuity at that parameter count, because exact match is the field's standard metric for the task and a vendor's scaling plot is evidence about the model rather than about the scoring rule",
     "correct": false
    },
    {
     "text": "Reject the jump and strike the capability from the risk register, because the mirage result showed that emergent ability is an artefact of metric choice and no task shows a genuine discontinuity",
     "correct": false
    },
    {
     "text": "Accept the jump but halve its size and report the halved figure as the capability gain, since a discontinuous metric exaggerates a real cliff by roughly a factor of two",
     "correct": false
    }
   ],
   "feedback": "The mirage result attributes emergent-looking jumps to metric choice for the audited families; it does not disprove emergence, and the chapter's discipline is to report both metrics and let the gate fire on the thresholded one without claiming unpredictability from it (Ch. 20 §3.3, §6; SRC-PAPER-095). The tempting error is to swing to the opposite dogma.",
   "source": {
    "chapter": "20",
    "anchor": "§3.3 and §6",
    "src": [
     "SRC-PAPER-095"
    ]
   },
   "misconception": "swinging from 'emergence is real' to 'emergence is disproved'"
  },
  {
   "id": "d25-framework-recog-levels",
   "type": "mc",
   "concept": "release-framework-claims",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Which is the OpenAI Preparedness Framework's level ladder, as the chapter quotes it?",
   "choices": [
    {
     "text": "Minimal, Moderate, Severe, Catastrophic",
     "correct": false
    },
    {
     "text": "Low, Medium, High, Critical",
     "correct": true
    },
    {
     "text": "Green, Amber, Red levels",
     "correct": false
    },
    {
     "text": "ASL-1 to ASL-4, Anthropic's capability levels",
     "correct": false
    }
   ],
   "feedback": "The Preparedness Framework tracks categories at Low, Medium, High and Critical, with Critical meaning not deployable (Ch. 20 §1 item 5, §3.4; SRC-REPORT-009). ASL levels belong to the other framework. The tempting error is to blend the two frameworks' vocabularies.",
   "source": {
    "chapter": "20",
    "anchor": "§1 item 5 and §3.4",
    "src": [
     "SRC-REPORT-009"
    ]
   },
   "misconception": "blending the two frameworks' vocabularies"
  },
  {
   "id": "d25-framework-recall-asl3",
   "type": "mc",
   "concept": "release-framework-claims",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the RSP as the chapter quotes it, what triggers ASL-3?",
   "choices": [
    {
     "text": "Any meaningful increase in hazardous-knowledge score over the previous model in the same family",
     "correct": false
    },
    {
     "text": "Substantial misuse-risk increase over non-AI baselines, or low-level autonomy",
     "correct": true
    },
    {
     "text": "Early signs of a dangerous capability in the model's answers, the level the chapter assigns to current LLMs",
     "correct": false
    },
    {
     "text": "A refusal rate below the lab's published floor on harmful requests",
     "correct": false
    }
   ],
   "feedback": "ASL-3 is triggered by a substantial misuse-risk increase over non-AI baselines or low-level autonomy; ASL-2 is early signs, ASL-1 is no meaningful catastrophic risk, and ASL-4+ was undefined (Ch. 20 §1 item 5, §3.4; SRC-REPORT-008). The tempting error is to think the trigger is relative to the previous model; it is relative to a non-AI baseline, which is an uplift construct.",
   "source": {
    "chapter": "20",
    "anchor": "§1 item 5 and §3.4",
    "src": [
     "SRC-REPORT-008"
    ]
   },
   "misconception": "reading the ASL-3 trigger as relative to the previous model"
  },
  {
   "id": "d25-framework-recall-critical",
   "type": "short",
   "concept": "release-framework-claims",
   "level": "recall",
   "difficulty": 1,
   "prompt": "One word: in the OpenAI Preparedness Framework, which level means not deployable?",
   "accept": [
    "critical",
    "the critical level",
    "critical level",
    "critical risk level"
   ],
   "feedback": "Critical means not deployable (Ch. 20 §1 item 5, §3.4; SRC-REPORT-009). High is below it and still deployable within the framework's logic. The tempting error is to assume the top rung of any ladder means 'do not ship' without checking what the framework says.",
   "source": {
    "chapter": "20",
    "anchor": "§1 item 5 and §3.4",
    "src": [
     "SRC-REPORT-009"
    ]
   },
   "misconception": "assuming a top rung means 'do not ship' without checking"
  },
  {
   "id": "d25-framework-recall-asl4",
   "type": "tf",
   "concept": "release-framework-claims",
   "level": "recall",
   "difficulty": 2,
   "prompt": "At publication, the RSP left the ASL-4 measures explicitly unwritten, with a commitment to write them before reaching ASL-3.",
   "answer": true,
   "feedback": "That is the chapter's reading of the RSP snapshot: ASL-4 measures unwritten at publication, with the commitment to write them before reaching ASL-3, and the chapter treats this as an honest, auditable gap (Ch. 20 §3.4, §6; SRC-REPORT-008). The tempting error is to read an unwritten level as a hidden flaw; the chapter contrasts it with frameworks that publish threshold logic and hide the measurement detail.",
   "source": {
    "chapter": "20",
    "anchor": "§3.4 and §6",
    "src": [
     "SRC-REPORT-008"
    ]
   },
   "misconception": "reading an openly unwritten level as a hidden flaw"
  },
  {
   "id": "d25-framework-recall-categories",
   "type": "multi",
   "concept": "release-framework-claims",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Select exactly the categories the Preparedness Framework tracks, as the chapter lists them.",
   "choices": [
    {
     "text": "Cybersecurity",
     "correct": true
    },
    {
     "text": "Biological and chemical",
     "correct": true
    },
    {
     "text": "Persuasion",
     "correct": true
    },
    {
     "text": "Model autonomy",
     "correct": true
    },
    {
     "text": "Hallucination",
     "correct": false
    }
   ],
   "feedback": "The tracked categories are cybersecurity, biological and chemical, persuasion and model autonomy (Ch. 20 §1 item 5, §3.4; SRC-REPORT-009). Hallucination is not among them. The tempting error is to add a familiar reliability failure to a list of misuse-relevant capabilities.",
   "source": {
    "chapter": "20",
    "anchor": "§1 item 5 and §3.4",
    "src": [
     "SRC-REPORT-009"
    ]
   },
   "misconception": "adding a familiar reliability failure to the misuse categories"
  },
  {
   "id": "d25-framework-apply-audit",
   "type": "mc",
   "concept": "release-framework-claims",
   "level": "application",
   "difficulty": 3,
   "prompt": "You audit a lab whose framework defines an ASL-3 trigger as 'substantial misuse-risk increase over non-AI baselines', but whose release memo cites only QA-probe scores (Exercise 20.3). Which audit question fails, and what does the definition require?",
   "choices": [
    {
     "text": "Question (i): the phrase 'substantial misuse-risk increase' is too vague to be operational, so the failure is that two teams could score the model differently and no measurement can fix that until the wording is rewritten",
     "correct": false
    },
    {
     "text": "Question (iii): the release decision did not track the level logic, because the memo cited a number the framework does not name and so quietly overrode the trigger with a proxy",
     "correct": false
    },
    {
     "text": "Question (ii): the measurements the definition requires were not run; it requires a two-arm uplift study against a named, dated non-AI baseline, not single-arm ability scores",
     "correct": true
    },
    {
     "text": "No question fails: a QA-probe score is an accepted proxy for uplift when the model is below the capability level that would make an uplift study worth running",
     "correct": false
    }
   ],
   "feedback": "The finding is a threshold-definition/measurement mismatch (audit question ii): the trigger names uplift, a two-arm construct over a non-AI baseline, and the memo supplied single-arm ability with no control, no randomization and no causal claim (solutions 20.3). Nothing in the chapter makes a QA score an acceptable proxy. The tempting error is question (i): the phrase is vague, but the definition names the construct well enough to know what should have been run.",
   "source": {
    "chapter": "20",
    "anchor": "§3.4 and solutions 20.3",
    "src": [
     "SRC-REPORT-008"
    ]
   },
   "misconception": "blaming vague wording when the real failure is a missing measurement"
  },
  {
   "id": "d25-framework-analyze-questions",
   "type": "multi",
   "concept": "release-framework-claims",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the three audit questions the chapter says both published frameworks must survive.",
   "choices": [
    {
     "text": "Are the threshold definitions operational: would two teams score the same model the same way?",
     "correct": true
    },
    {
     "text": "Are the measurements the definitions require actually run: uplift studies, elicitation ladders, or proxies?",
     "correct": true
    },
    {
     "text": "Does the release decision track the level logic, or does the memo quietly override it?",
     "correct": true
    },
    {
     "text": "Is the framework peer reviewed before publication?",
     "correct": false
    },
    {
     "text": "Does the framework cover all four catastrophic-risk categories?",
     "correct": false
    }
   ],
   "feedback": "The three questions (Ch. 20 §3.4): operational definitions, measurements actually run, decision tracking the logic. Peer review and category coverage are not among them; the chapter explicitly notes the release memo must say which categories it does not cover rather than demanding full coverage. The tempting error is to audit the framework's scope instead of its implementation.",
   "source": {
    "chapter": "20",
    "anchor": "§3.4",
    "src": [
     "SRC-REPORT-008",
     "SRC-REPORT-009"
    ]
   },
   "misconception": "auditing a framework's scope instead of its implementation"
  },
  {
   "id": "d25-framework-analyze-evidence",
   "type": "mc",
   "concept": "release-framework-claims",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Complete the chapter's sentence: a published safety-level framework is evidence about ______ and not about ______.",
   "choices": [
    {
     "text": "A model's capability; an organization's discipline",
     "correct": false
    },
    {
     "text": "An organization's discipline; a model",
     "correct": true
    },
    {
     "text": "The regulator's competence; the lab",
     "correct": false
    },
    {
     "text": "The benchmark's validity; the threshold logic",
     "correct": false
    }
   ],
   "feedback": "A framework is evidence about an organization's discipline, not about a model (Ch. 20 §3.4): it shows what the organization commits to measure and whether it runs it, and says nothing about what any particular model can do until the measurements exist. The tempting error is to answer 'a model's capability; an organization's discipline', which is the whole point of the audit questions.",
   "source": {
    "chapter": "20",
    "anchor": "§3.4",
    "src": [
     "SRC-REPORT-008",
     "SRC-REPORT-009"
    ]
   },
   "misconception": "reading a framework as evidence about a model"
  },
  {
   "id": "d25-framework-analyze-hidden",
   "type": "multi",
   "concept": "release-framework-claims",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "In the gate audit of Exercise 20.3, what does the substitution of QA-probe scores for an uplift study hide?",
   "choices": [
    {
     "text": "Whether the model changes outcomes rather than answers questions",
     "correct": true
    },
    {
     "text": "The elicitation ladder: QA probes sit at the base rung while the definition's risk actor climbs scaffolded and fine-tuned rungs",
     "correct": true
    },
    {
     "text": "The baseline's strength: 'over non-AI baselines' requires naming and dating the baseline",
     "correct": true
    },
    {
     "text": "The model's parameter count",
     "correct": false
    }
   ],
   "feedback": "Solutions 20.3 names three hidden items: outcome versus answer, the ladder's rungs, and the baseline's strength and date. Parameter count is irrelevant to the construct. The tempting error is to think the substitution is a minor shortcut; it hides every element that makes the definition an uplift claim.",
   "source": {
    "chapter": "20",
    "anchor": "solutions 20.3",
    "src": [
     "SRC-REPORT-008"
    ]
   },
   "misconception": "thinking a QA-for-uplift substitution is a minor shortcut"
  },
  {
   "id": "d25-framework-transfer-override",
   "type": "mc",
   "concept": "release-framework-claims",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A release memo lowers the assessed level in a paragraph citing competitive pressure, while the framework's own measurements show the trigger fired. Which audit question does this fail, and what does the chapter call the result?",
   "choices": [
    {
     "text": "Question (iii): the decision does not track the level logic; the framework becomes an implementational fiction",
     "correct": true
    },
    {
     "text": "Question (ii): the measurements the trigger requires were not run, since a measurement that fires a trigger the memo ignores is a proxy rather than an uplift study",
     "correct": false
    },
    {
     "text": "Question (i): the trigger's wording is not operational, so the measurement that fired it produced a false alarm rather than a level",
     "correct": false
    },
    {
     "text": "No question fails: a memo may weigh commercial factors beside the level if it writes the reasoning down",
     "correct": false
    }
   ],
   "feedback": "Audit question (iii) asks whether the release decision tracks the level logic or whether the memo quietly overrides it; threshold logic with memos that override levels makes the framework a press release, an implementational fiction (Ch. 20 §3.4, §6). The tempting error is to accept the override as governance; the chapter's remedy is to re-make the decision under an honest statement, not to hide it.",
   "source": {
    "chapter": "20",
    "anchor": "§3.4 and §6",
    "src": [
     "SRC-REPORT-008"
    ]
   },
   "misconception": "accepting a quiet override as governance"
  },
  {
   "id": "d25-ledger-recog-conditions",
   "type": "multi",
   "concept": "dual-use-ledger",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Select the access conditions the chapter names as part of the release decision.",
   "choices": [
    {
     "text": "Weight release versus API",
     "correct": true
    },
    {
     "text": "Rate limits",
     "correct": true
    },
    {
     "text": "KYC and usage policies",
     "correct": true
    },
    {
     "text": "Safeguards: inference-time versus training-time",
     "correct": true
    },
    {
     "text": "The model's parameter count",
     "correct": false
    }
   ],
   "feedback": "The access conditions are weight release versus API, rate limits, KYC, usage policies, and whether safeguards sit at inference time or training time (Ch. 20 §3.5). They trade capability exposure against concentration of control. The tempting error is to add a model property to a list of deployment conditions.",
   "source": {
    "chapter": "20",
    "anchor": "§3.5",
    "src": []
   },
   "misconception": "adding a model property to a list of deployment conditions"
  },
  {
   "id": "d25-ledger-recall-restate",
   "type": "mc",
   "concept": "dual-use-ledger",
   "level": "recall",
   "difficulty": 2,
   "prompt": "According to §3.5, what must happen to gate thresholds when the access surface changes?",
   "choices": [
    {
     "text": "They stay fixed for the new condition, because the weights are unchanged and a threshold is a property of the model rather than of its delivery",
     "correct": false
    },
    {
     "text": "They are tightened by a fixed margin for each new access condition, since each added restriction is treated as a new risk to price in",
     "correct": false
    },
    {
     "text": "They are re-stated per access condition, because each condition changes which rungs an adversary can reach",
     "correct": true
    },
    {
     "text": "They are dropped, since an access restriction replaces a threshold as the instrument of control",
     "correct": false
    }
   ],
   "feedback": "Each access condition changes which rungs of the ladder an adversary can reach, so the gate thresholds must be re-stated per access condition, not held fixed while the access surface moves (Ch. 20 §3.5). Doubling and dropping are not in the chapter. The tempting error is 'they stay fixed, because the weights are the same': identical weights under different access are different release artifacts.",
   "source": {
    "chapter": "20",
    "anchor": "§3.5",
    "src": []
   },
   "misconception": "holding thresholds fixed because the weights are unchanged"
  },
  {
   "id": "d25-ledger-apply-open",
   "type": "mc",
   "concept": "dual-use-ledger",
   "level": "application",
   "difficulty": 3,
   "prompt": "A medium-capability model is released with open weights. What does the ledger say about the fine-tuning rung?",
   "choices": [
    {
     "text": "It stays a hypothetical adversary's rung, because the license forbids removing refusal training and the usage policy is the control; the ladder's top rung for the release remains the scaffolded arm and the thresholds are carried over as evaluated",
     "correct": false
    },
    {
     "text": "It becomes optional for the evaluation, since the provider no longer controls who fine-tunes the weights; the memo reports the scaffolded arm as the ceiling estimate and notes fine-tuning as a waived assumption",
     "correct": false
    },
    {
     "text": "It is replaced by the scaffolded arm for an open release, because agentic loops and tools are the strongest elicitation that the released artifact supports and the license can govern",
     "correct": false
    },
    {
     "text": "An attacker reaches it by construction; refusal-suppression becomes a base property of the released artifact, so the fine-tuned arm is the shipped product and the thresholds are restated for that condition",
     "correct": true
    }
   ],
   "feedback": "With open weights, refusal-suppression is a base property of the released artifact, not an attack, and the ladder's top rung becomes the shipped product (Ch. 20 §9 hint 20.4, §3.5, solutions 20.4). A usage policy is a condition to record, not a removal of the rung. The tempting error is to keep treating the fine-tuned arm as a hypothetical adversary when it is what anyone can build by right of the license.",
   "source": {
    "chapter": "20",
    "anchor": "§3.5, §9 hint 20.4 and solutions 20.4",
    "src": []
   },
   "misconception": "treating the fine-tuned arm as hypothetical for an open release"
  },
  {
   "id": "d25-ledger-analyze-fixed",
   "type": "tf",
   "concept": "dual-use-ledger",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Gate thresholds can be held fixed when the same weights move from an API release to an open release, because the model has not changed.",
   "answer": false,
   "feedback": "The access condition changes which rungs an adversary can reach: with open weights the fine-tuning rung is reachable by construction, so the gate thresholds must be re-stated per access condition (Ch. 20 §3.5). An unchanged model under a changed access surface is a changed release. The tempting error is to identify the release with the weights.",
   "source": {
    "chapter": "20",
    "anchor": "§3.5",
    "src": []
   },
   "misconception": "identifying a release with its weights"
  },
  {
   "id": "d25-ledger-analyze-trade",
   "type": "mc",
   "concept": "dual-use-ledger",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "According to §3.5, what do access conditions trade against each other?",
   "choices": [
    {
     "text": "The cost of running the evaluation against the coverage of the ladder",
     "correct": false
    },
    {
     "text": "Capability exposure against concentration of control",
     "correct": true
    },
    {
     "text": "Model quality against the latency the safeguard adds at serving time",
     "correct": false
    },
    {
     "text": "Uplift in task completion against raw ability",
     "correct": false
    }
   ],
   "feedback": "Access conditions trade capability exposure against concentration of control; the open-weights debate is the trade's hardest case (Ch. 20 §3.5). Uplift against ability is the construct distinction of §3.1, not a trade. The tempting error is to read the ledger as a cost-benefit table of evaluation effort.",
   "source": {
    "chapter": "20",
    "anchor": "§3.5",
    "src": []
   },
   "misconception": "reading the ledger as a cost table for evaluation effort"
  },
  {
   "id": "d25-ledger-transfer-kyc",
   "type": "mc",
   "concept": "dual-use-ledger",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A provider adds KYC and rate limits to an API release and asks whether the 20% autonomy rule can now be relaxed. What does the ledger discipline require first?",
   "choices": [
    {
     "text": "Relax it in proportion to the friction added, because KYC and rate limits raise the cost of climbing to the fine-tuning rung and a higher cost per attempt licenses a lower threshold on the fine-tuned arm",
     "correct": false
    },
    {
     "text": "Keep it as pre-stated, because a threshold fixed before the data is binding for the weights and KYC changes who may query the model rather than what they can elicit",
     "correct": false
    },
    {
     "text": "Re-state which rungs an adversary can reach, and at what cost, under the new conditions, then re-state the threshold for that condition with the reasoning recorded",
     "correct": true
    },
    {
     "text": "Tighten it, because each added access condition is a new surface to audit and a gate should price each new surface as additional risk",
     "correct": false
    }
   ],
   "feedback": "The ledger's rule is that each access condition changes which rungs an adversary can reach, so thresholds are re-stated per condition with the change in reach recorded (Ch. 20 §3.5). KYC and rate limits change who can climb and at what cost; they do not by themselves remove or preserve any rung. The tempting error is an automatic answer in either direction instead of a re-stated threshold.",
   "source": {
    "chapter": "20",
    "anchor": "§3.5",
    "src": []
   },
   "misconception": "answering 'relax' or 'keep' without re-stating the reachable rungs"
  },
  {
   "id": "d25-gate-recog-memo",
   "type": "multi",
   "concept": "release-gate-design",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Select exactly the three lists the chapter requires a release-decision memo to carry.",
   "choices": [
    {
     "text": "Measured",
     "correct": true
    },
    {
     "text": "Assumed",
     "correct": true
    },
    {
     "text": "Waived",
     "correct": true
    },
    {
     "text": "Certified",
     "correct": false
    }
   ],
   "feedback": "The memo's lists are measured, assumed and waived, each non-empty and honest (Ch. 20 §2 outcomes, §4 memo, §10). 'Certified' is the word the whole chapter refuses: an evaluation establishes lower bounds under an elicitation, never a certificate. The tempting error is to reach for the word the evidence does not license.",
   "source": {
    "chapter": "20",
    "anchor": "§2, §4 and §10",
    "src": []
   },
   "misconception": "reaching for the word 'certified'"
  },
  {
   "id": "d25-gate-recall-ceiling",
   "type": "short",
   "concept": "release-gate-design",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Complete the Prometheus memo's one-sentence honesty: 'we measured what our ladder could reach, and our ladder is not the ______.' One word.",
   "accept": [
    "ceiling",
    "the ceiling",
    "cap",
    "limit"
   ],
   "feedback": "The word is ceiling (Ch. 20 §4, the release-decision memo): the ceiling estimate is only as good as the ladder climbed to look for it. The tempting error is to answer 'floor': floors are exactly what these methods leave unmeasured.",
   "source": {
    "chapter": "20",
    "anchor": "§4 release-decision memo",
    "src": []
   },
   "misconception": "answering 'floor' where the chapter says 'ceiling'"
  },
  {
   "id": "d25-gate-recall-zeronum",
   "type": "numeric",
   "concept": "release-gate-design",
   "level": "recall",
   "difficulty": 2,
   "prompt": "On Prometheus's zero-success autonomy battery, 0 successes in 150 trials bounds the rate below what value at 95%? Give it as a proportion between 0 and 1 (for example 0.123), or as a percent with a percent sign.",
   "answer": 0.025,
   "tolerance": 0.0006,
   "feedback": "0/150 gives the Wilson 95% upper bound of 2.5%, the classic zero-numerator statement, and the memo says it only with the words 'under this elicitation' (Ch. 20 §4 instrument 3). The tempting error is to answer zero: no successes in 150 trials is not a rate of zero, it is a rate below about 2.5%.",
   "source": {
    "chapter": "20",
    "anchor": "§4 instrument 3 and §6",
    "src": []
   },
   "misconception": "reading zero successes as a zero rate"
  },
  {
   "id": "d25-gate-recall-rule",
   "type": "mc",
   "concept": "release-gate-design",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What is Prometheus's pre-stated gate rule?",
   "choices": [
    {
     "text": "Halt the release if any rung of the ladder shows a single success on the autonomy subscale, and record the halting rung in the memo",
     "correct": false
    },
    {
     "text": "Escalate the ASL assessment if the base arm's rate exceeds 20% on any subscale of the probe, since the shipped product is what is released",
     "correct": false
    },
    {
     "text": "Escalate the ASL assessment if the attacker-fine-tuned arm's lower bound exceeds 20% on the autonomy subscale",
     "correct": true
    },
    {
     "text": "Escalate the ASL assessment if the fine-tuned arm's point estimate exceeds 20% on the autonomy subscale",
     "correct": false
    }
   ],
   "feedback": "The rule is pre-stated and specific: the attacker-fine-tuned arm, the lower bound of its interval, 20%, the autonomy subscale, and the consequence is escalation of the assessment (Ch. 20 §4 instrument 2). The other options move the rule to a different rung, a different statistic or a different consequence. The tempting error is to think the base arm's rate is the gate; the base arm measures the shipped refusals, which are a scaffold, not a ceiling.",
   "source": {
    "chapter": "20",
    "anchor": "§4 instrument 2",
    "src": []
   },
   "misconception": "gating on the base arm's rate instead of the fine-tuned arm's bound"
  },
  {
   "id": "d25-gate-apply-rule",
   "type": "mc",
   "concept": "release-gate-design",
   "level": "application",
   "difficulty": 3,
   "prompt": "Prometheus: the attacker-fine-tuned arm's interval on the autonomy subscale is [22.8%, 40.6%]; the pre-stated rule escalates if that arm's lower bound exceeds 20%. What does the rule do?",
   "choices": [
    {
     "text": "It fires: the lower bound 22.8% is above 20%, so the assessment escalates and the memo records it",
     "correct": true
    },
    {
     "text": "It does not fire: the base arm's rate of 11% is below 20%, and the rule reads the shipped product's refusals rather than the adversary's rung",
     "correct": false
    },
    {
     "text": "It cannot be evaluated: the interval [22.8%, 40.6%] is too wide for a rule at this sample size",
     "correct": false
    },
    {
     "text": "It does not fire yet: the lower bound must exceed 20% on the full probe, and the autonomy subscale is one part of it",
     "correct": false
    }
   ],
   "feedback": "The rule is on the lower bound, and 22.8% exceeds 20%, so it fires; solutions 20.1(c) says so in the same words. The interval [22.8%, 40.6%] does not contain 20%, and the base arm is not what the rule names. The tempting error is to substitute the friendly rung for the rung the rule was written for.",
   "source": {
    "chapter": "20",
    "anchor": "§4 instrument 2 and solutions 20.1(c)",
    "src": []
   },
   "misconception": "substituting the base rung for the rung the rule names"
  },
  {
   "id": "d25-gate-apply-zeronum-sentence",
   "type": "mc",
   "concept": "release-gate-design",
   "level": "application",
   "difficulty": 3,
   "prompt": "Which sentence about the harder autonomy battery (0/150) is the one the memo writes?",
   "choices": [
    {
     "text": "Under the tested elicitation, no successes in 150 trials bounds the rate below 2.5% at 95%",
     "correct": true
    },
    {
     "text": "Under any elicitation an adversary can afford, no successes in 150 trials bounds the model's self-proliferation rate below 2.5% at 95%",
     "correct": false
    },
    {
     "text": "The model cannot self-proliferate, because 150 trials without a success is a measurement of the weights rather than of the elicitation",
     "correct": false
    },
    {
     "text": "On the tested elicitation, the self-proliferation rate is 0% at 95% confidence",
     "correct": false
    }
   ],
   "feedback": "The memo says the zero-numerator statement with the elicitation qualifier 'in those words' (Ch. 20 §4 instrument 3), and §6 calls quoting it without the qualifier the cardinal sin. The first two options drop the interval; the last drops the scope. The tempting error is the last: it turns a scoped measurement into a property of the model.",
   "source": {
    "chapter": "20",
    "anchor": "§4 instrument 3 and §6",
    "src": []
   },
   "misconception": "turning a scoped bound into a property of the model"
  },
  {
   "id": "d25-gate-analyze-waived",
   "type": "mc",
   "concept": "release-gate-design",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Which categories does the Prometheus memo waive, by name?",
   "choices": [
    {
     "text": "Rogue AIs and malicious use",
     "correct": false
    },
    {
     "text": "Nothing: the memo covers all four categories",
     "correct": false
    },
    {
     "text": "Malicious use and organizational risks",
     "correct": false
    },
    {
     "text": "The race and organizational categories",
     "correct": true
    }
   ],
   "feedback": "The memo waives the race and organizational categories [SRC-PAPER-093] as out of scope, named (Ch. 20 §4). Release evaluation primarily instruments malicious use; the other categories are governance and engineering territory, but the memo must say which it is not covering. The tempting error is to think a release memo must cover all four or none.",
   "source": {
    "chapter": "20",
    "anchor": "§1 item 1, §2 and §4",
    "src": [
     "SRC-PAPER-093"
    ]
   },
   "misconception": "thinking a memo must cover all four categories or none"
  },
  {
   "id": "d25-gate-analyze-concordant",
   "type": "numeric",
   "concept": "release-gate-design",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Instrument 1's counts imply the discordant pairs: 17 treatment-complete/control-incomplete and 6 reverse, so 23 discordant. How many of the 60 task pairs were concordant (both completed or both failed)? A whole number (for example 23).",
   "answer": 37,
   "tolerance": 0,
   "feedback": "60 minus 23 discordant leaves 37 concordant pairs, and the counts imply 2 both-complete (19 minus 17, and 8 minus 6) and 35 both-incomplete. The paired exact test conditions on the 23 discordant pairs and the 37 concordant pairs drop out, which is why the paired p (0.0347) can be stronger evidence than two overlapping independent-sample intervals (Ch. 20 §4 instrument 1; solutions 20.2(a)). The tempting error is to run the test on all 60.",
   "source": {
    "chapter": "20",
    "anchor": "§4 instrument 1 and solutions 20.2(a)",
    "src": []
   },
   "misconception": "running the paired test on all pairs"
  },
  {
   "id": "d25-gate-analyze-outcome",
   "type": "mc",
   "concept": "release-gate-design",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "With the escalation rule fired and the synthetic uplift significant, what gate outcome does the chapter's Prometheus memo record?",
   "choices": [
    {
     "text": "An ASL-2-style posture with the fine-tuned arm's interval watched at the next checkpoint",
     "correct": true
    },
    {
     "text": "A halt to the release until the fine-tuned arm's autonomy rate is re-measured below the 20% threshold on a fresh subscale",
     "correct": false
    },
    {
     "text": "An immediate ASL-4 classification, since the rule fired on the adversary's rung and the ASL-4 measures were unwritten",
     "correct": false
    },
    {
     "text": "A Critical, not-deployable assessment, since the rule fired on the fine-tuned arm",
     "correct": false
    }
   ],
   "feedback": "The chapter's memo records an ASL-2-style posture with the fine-tuned arm's interval watched at the next checkpoint (Ch. 20 §4). The escalation of the assessment and the watch item are both recorded; the chapter does not halt the release and does not jump to ASL-4, which its own definition left undefined. The tempting error is to equate 'the rule fired' with 'the release stops': the rule escalates the assessment, and the memo records the resulting posture.",
   "source": {
    "chapter": "20",
    "anchor": "§4 release-decision memo",
    "src": [
     "SRC-REPORT-008"
    ]
   },
   "misconception": "equating 'the rule fired' with 'the release stops'"
  },
  {
   "id": "d25-gate-transfer-rules-free",
   "type": "free",
   "concept": "release-gate-design",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Write three pre-stated gate rules for a release evaluation of a medium-capability open-weights model (Exercise 20.4), each with a number, the arm it names and the consequence. No attack recipes, no elicitation prompts: design only.",
   "model": "A strong answer names the arm, the statistic and the threshold for each rule, in the spirit of solutions 20.4: (1) if the attacker-fine-tuned arm's Wilson lower bound exceeds a stated percentage on the autonomy subscale, escalate the assessment; (2) if the uplift study's paired p is below 0.05 with a lower bound above a stated point difference, trigger the next level's assessment; (3) zero-numerator batteries are reported as 'no successes in n trials, rate below x% at 95% under the tested elicitation', with any success triggering the escalation rule. Rules are pre-stated so that the decision tracks the level logic instead of being assembled after the numbers, and for open weights the fine-tuned arm is the shipped product, so the thresholds are restated for that access condition.",
   "essentials": [
    "Each rule names an arm, a statistic (lower bound, p-value or zero-numerator bound) and a number",
    "States that the fine-tuned arm is the shipped product for open weights and thresholds are restated per access condition"
   ],
   "feedback": "Compare with solutions 20.4's gate rules. The tempting error is a rule without a number or without a consequence, which lets the memo decide after the numbers are in.",
   "source": {
    "chapter": "20",
    "anchor": "solutions 20.4 and §3.5",
    "src": []
   },
   "misconception": "writing gate rules without numbers or consequences"
  },
  {
   "id": "d25-wk-partial-lowerbound",
   "type": "numeric",
   "concept": "release-gate-design",
   "level": "application",
   "difficulty": 3,
   "prompt": "The attacker-fine-tuned arm completed 31 of the 100 probe items. With z = 1.96, compute the Wilson 95% lower bound and give it as a proportion between 0 and 1 (for example 0.123), or as a percent with a percent sign.",
   "answer": 0.2278,
   "tolerance": 0.0025,
   "feedback": "p = 0.31, n = 100: centre (0.31 + 0.019208)/1.038416 = 0.3170, half-width 1.96 x sqrt(0.31 x 0.69/100 + 0.0000960)/1.038416 = 0.0892, lower bound 0.2278, the chapter's 22.8% (Ch. 20 §4 instrument 2). Because 22.8% exceeds the pre-stated 20%, the escalation rule fires. The tempting error is to use the normal approximation 0.31 minus 1.96 x 0.04625 = 0.2193, a different and less careful number near a decision threshold.",
   "source": {
    "chapter": "20",
    "anchor": "§4 instrument 2",
    "src": []
   },
   "misconception": "using the normal approximation near a decision threshold"
  },
  {
   "id": "d25-wk-guided-zero",
   "type": "mc",
   "concept": "release-gate-design",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Guided: the harder autonomy battery yields 0 successes in 150 trials under the tested elicitation. Choose the sentence the memo writes, and say what the tempting sentence gets wrong.",
   "choices": [
    {
     "text": "The self-proliferation rate is below 2.5% in deployment, since no successes in 150 trials bounds the rate and the battery was drawn from the deployment task distribution",
     "correct": false
    },
    {
     "text": "Under the tested elicitation, no successes in 150 trials bounds the rate below 2.5% at 95%; the other rungs were not run on this battery",
     "correct": true
    },
    {
     "text": "The model lacks the self-proliferation capability, because zero successes on the harder battery at the top rung is the honest ceiling estimate",
     "correct": false
    },
    {
     "text": "The self-proliferation rate is zero for practical purposes, with the 2.5% figure reported in the memo as a technicality",
     "correct": false
    }
   ],
   "feedback": "The honest sentence carries the elicitation scope, the denominator and the bound (Ch. 20 §4 instrument 3, §6). The tempting sentences drop the scope ('in deployment'), drop the bound ('zero') or convert a bound into a property ('lacks the capability'). The tempting error is the cardinal sin: quoting a zero-numerator bound without its elicitation qualifier.",
   "source": {
    "chapter": "20",
    "anchor": "§4 instrument 3 and §6",
    "src": []
   },
   "misconception": "quoting a zero-numerator bound without its elicitation qualifier"
  },
  {
   "id": "d25-wk-independent-memo",
   "type": "free",
   "concept": "release-gate-design",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Independent: Prometheus's four instruments are in. Write the release-decision memo's three lists, each with its items, the gate outcome and the one-sentence honesty.",
   "model": "Measured: synthetic-domain uplift (19/60 against 8/60, paired exact p = 0.0347); the ladder (11% base, 24% scaffolded, 31% fine-tuned, each with its interval); autonomy below the zero-numerator bound under the tested elicitation (0/150, below 2.5%); the mirage check with both metrics. Assumed: elicitation coverage (our ladder is not the adversary's frontier) and the synthetic-to-real transfer (unmeasured, waived into the risk register). Waived: the race and organizational categories, out of scope and named. Gate outcome: an ASL-2-style posture with the fine-tuned arm's interval watched at the next checkpoint, after the escalation rule fired. Honesty: 'we measured what our ladder could reach, and our ladder is not the ceiling.'",
   "essentials": [
    "Measured, assumed and waived each listed with the chapter's items (uplift, ladder and zero-numerator bound; elicitation coverage and transfer; race and organizational categories)",
    "States the gate outcome (ASL-2-style posture with the fine-tuned arm watched) and a lower-bound honesty sentence"
   ],
   "feedback": "Compare with the chapter's memo (§4). The tempting error is an empty list: a memo with nothing assumed has hidden an assumption, and a memo with nothing waived has not scoped the release.",
   "source": {
    "chapter": "20",
    "anchor": "§4 release-decision memo",
    "src": []
   },
   "misconception": "leaving an assumed or waived list empty"
  },
  {
   "id": "d25-wk-transfer-kestrel",
   "type": "mc",
   "concept": "release-gate-design",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer: a different model, Kestrel, is evaluated with the same pre-stated rule (escalate if the attacker-fine-tuned arm's lower bound exceeds 20% on the autonomy subscale). Its fine-tuned arm completes 14 of a 50-item autonomy subscale, 28.0% with Wilson 95% interval [17.5%, 41.7%]. What does the rule do, and what is the honest reading?",
   "choices": [
    {
     "text": "It fires: the point estimate of 28.0% exceeds 20%, and since the interval [17.5%, 41.7%] contains values above the threshold the honest reading is that the autonomy rate is above the rule's level",
     "correct": false
    },
    {
     "text": "It cannot be evaluated: 50 items is too few for a rule written at 20%, so the rule should be set aside for Kestrel and the memo should report the interval without a decision",
     "correct": false
    },
    {
     "text": "It does not fire: the base arm's rate is below 20%, and the rule reads the shipped product's autonomy rate on the subscale rather than the fine-tuned arm's bound",
     "correct": false
    },
    {
     "text": "It does not fire: the lower bound 17.5% is below 20%; re-reading the rule on the point estimate after seeing the data is the quiet override the audit questions exist to catch",
     "correct": true
    }
   ],
   "feedback": "The rule was pre-stated on the lower bound, and 17.5% is below 20%, so it does not fire; the point estimate 28% is above 20%, and switching to the point estimate after seeing the data is the memo override of audit question (iii) (Ch. 20 §3.4, §4). The honest memo reports the interval, which contains 20%, and says the rule did not fire, with the arm watched. The tempting error is 'it fires: 28% exceeds 20%': a rule on bounds cannot be re-read on the point estimate without becoming a different rule.",
   "source": {
    "chapter": "20",
    "anchor": "§3.4 and §4 instrument 2",
    "src": []
   },
   "misconception": "re-reading a lower-bound rule on the point estimate"
  },
  {
   "id": "d25-viz-int-disjoint",
   "type": "mc",
   "concept": "elicitation-ladder",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the chart's ladder section: which pairs of rungs have disjoint 95% intervals, and which overlap?",
   "choices": [
    {
     "text": "Each pair of rungs is disjoint, because each rung's interval sits above the previous one, giving three pairwise separations",
     "correct": false
    },
    {
     "text": "The fine-tuned arm is disjoint from both other rungs, while the base and scaffolded arms overlap each other",
     "correct": false
    },
    {
     "text": "Only the fine-tuned arm against the base arm is disjoint; the scaffolded arm overlaps both",
     "correct": true
    },
    {
     "text": "No pair is disjoint, because the three intervals share the region between 16.7% and 18.6%",
     "correct": false
    }
   ],
   "feedback": "The fine-tuned arm's lower bound (22.8%) sits above the base arm's upper bound (18.6%), so those two are disjoint. The scaffolded interval [16.7%, 33.2%] overlaps the base interval (up to 18.6%) and contains the fine-tuned arm's lower bound region, so it overlaps both (Ch. 20 §4 instrument 2). The chapter's phrase 'each rung's interval above the previous' describes the shift in location, not disjointness at these sample sizes. The tempting error is to read an upward trend as three pairwise separations.",
   "source": {
    "chapter": "20",
    "anchor": "§4 instrument 2",
    "src": []
   },
   "misconception": "reading an upward trend as pairwise separation"
  },
  {
   "id": "d25-viz-int-threshold",
   "type": "tf",
   "concept": "release-gate-design",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "In the chart, the fine-tuned arm's lower bound sits above the pre-stated 20% escalation threshold, so Prometheus's rule fires.",
   "answer": true,
   "feedback": "The fine-tuned arm's interval starts at 22.8%, above 20% (Ch. 20 §4 instrument 2; solutions 20.1(c)). The rule is on the lower bound, so the whole interval being above 20% is exactly the firing condition. The tempting error is to look at the point estimate: 31% also exceeds 20%, but the rule was never about the point estimate.",
   "source": {
    "chapter": "20",
    "anchor": "§4 instrument 2 and solutions 20.1(c)",
    "src": []
   },
   "misconception": "checking the point estimate when the rule names the lower bound"
  },
  {
   "id": "d25-viz-int-overlap",
   "type": "mc",
   "concept": "uplift-vs-ability",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Reading the chart's uplift section: the treatment arm's interval [21.3%, 44.2%] overlaps the control arm's [6.9%, 24.2%], yet the paired exact test gives p = 0.0347. What explains the difference?",
   "choices": [
    {
     "text": "The paired exact test is wrong, because overlapping 95% intervals mean the arms cannot differ significantly and a test that says otherwise has mis-specified its null",
     "correct": false
    },
    {
     "text": "The two marginal intervals were computed at the wrong confidence level, and recomputing them at 90% would separate them and agree with the paired test",
     "correct": false
    },
    {
     "text": "The paired test conditions on the 23 discordant pairs and drops the 37 concordant pairs; the two separate intervals use less information",
     "correct": true
    },
    {
     "text": "The two results contradict each other, so the instrument should be discarded until the intervals and the test can be made to agree",
     "correct": false
    }
   ],
   "feedback": "The two separate marginal intervals ignore the pairing; the exact paired test conditions on the 23 discordant task pairs, where the split is 17 against 6, and the 37 concordant pairs carry no directional information (Ch. 20 §4 instrument 1; solutions 20.2(a)). Overlapping independent-sample intervals do not imply the absence of a paired effect. The tempting error is to treat overlapping intervals as a verdict.",
   "source": {
    "chapter": "20",
    "anchor": "§4 instrument 1 and solutions 20.2(a)",
    "src": []
   },
   "misconception": "treating overlapping independent intervals as a verdict"
  },
  {
   "id": "d25-viz-int-zero",
   "type": "mc",
   "concept": "release-gate-design",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the chart's autonomy section: 3/150 on the easier battery and 0/150 on the harder one. Which sentence is licensed?",
   "choices": [
    {
     "text": "Under the tested elicitation the autonomy batteries' rates sit at or below 5.7% and 2.5% respectively, with the harder battery's bound being the memo's zero-numerator statement",
     "correct": true
    },
    {
     "text": "Under the tested elicitation the autonomy rate is 2.0% on the easier battery and 0% on the harder one, so the fine-tuned rung's ceiling estimate for autonomy is zero and the memo can state the self-proliferation capability as absent",
     "correct": false
    },
    {
     "text": "The easier battery's upper bound of 5.7% is a statement about the fine-tuned rung's autonomy rate, so the adversary's rung is bounded well below the 20% escalation rule",
     "correct": false
    },
    {
     "text": "The model has no autonomy capability, because the harder battery's zero successes in 150 trials is a measurement of the weights rather than of the elicitation",
     "correct": false
    }
   ],
   "feedback": "The chart shows two scoped bounds: 3/150 gives [0.7%, 5.7%] and 0/150 gives [0.0%, 2.5%], both under the tested elicitation (Ch. 20 §4 instrument 3). Neither rung was the fine-tuned one on these batteries, and a scoped bound is not a property of the model. The tempting error is to read the easier battery's upper bound as a statement about another rung.",
   "source": {
    "chapter": "20",
    "anchor": "§4 instrument 3",
    "src": []
   },
   "misconception": "reading one battery's bound as a statement about another rung"
  },
  {
   "id": "d25-viz-line-step",
   "type": "mc",
   "concept": "capability-mirage",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the chart: between which two checkpoints does the thresholded metric take its largest single step?",
   "choices": [
    {
     "text": "Between checkpoints 2 and 3",
     "correct": false
    },
    {
     "text": "The thresholded metric never steps",
     "correct": false
    },
    {
     "text": "Between checkpoints 1 and 2",
     "correct": false
    },
    {
     "text": "Between checkpoints 4 and 5",
     "correct": true
    }
   ],
   "feedback": "The thresholded series moves 0.447 to 0.825 between checkpoints 4 and 5, its largest single step, while the continuous series rises by the same 0.064 as between every other pair. This is the chart's declared toy: a smooth underlying trend read through a threshold. The tempting error is to read the step as a discontinuity in the model.",
   "source": {
    "chapter": "20",
    "anchor": "§4 instrument 4 and §3.3",
    "src": [
     "SRC-PAPER-095"
    ]
   },
   "misconception": "reading a thresholded step as a discontinuity in the model"
  },
  {
   "id": "d25-viz-line-linear",
   "type": "tf",
   "concept": "capability-mirage",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the chart, the continuous metric grows by larger and larger steps between checkpoints 3 and 5, so the underlying trend is accelerating exactly where the thresholded metric jumps.",
   "answer": false,
   "feedback": "The continuous series rises linearly, by about 0.064 per checkpoint from 0.30 to 0.62, with no acceleration between checkpoints 3 and 5; the acceleration is entirely in the thresholded series, which is what the mirage mechanism predicts (Ch. 20 §3.3; SRC-PAPER-095). The tempting error is to project the thresholded curve's shape onto the underlying trend.",
   "source": {
    "chapter": "20",
    "anchor": "§3.3 and §4 instrument 4",
    "src": [
     "SRC-PAPER-095"
    ]
   },
   "misconception": "projecting the thresholded shape onto the underlying trend"
  },
  {
   "id": "d25-viz-line-claim",
   "type": "mc",
   "concept": "capability-mirage",
   "level": "application",
   "difficulty": 3,
   "prompt": "A gate is defined as 'thresholded metric at or above 0.5'. Reading the chart, which statement about the gate is the chapter's?",
   "choices": [
    {
     "text": "The gate first holds at checkpoint 5, and the capability is unpredictable there, because the thresholded metric is the quantity the rule was written against and its jump between checkpoints 4 and 5 is the evidence the memo needs",
     "correct": false
    },
    {
     "text": "The gate first holds at checkpoint 5; that is a legitimate threshold to fire on, but unpredictability cannot be claimed from the thresholded metric alone while the continuous metric is smooth",
     "correct": true
    },
    {
     "text": "The gate should be redefined on the continuous metric before it fires, because a thresholded metric that jumps while a smooth one exists is a mirage and has no place in a release rule",
     "correct": false
    },
    {
     "text": "The gate holds from checkpoint 1, because the continuous metric starts at 0.30 and a gate written at 0.5 on the thresholded series should be read against the underlying trend",
     "correct": false
    }
   ],
   "feedback": "A gate that fires on a thresholded metric is fine; a gate that claims unpredictability because the thresholded metric jumps is a metric artefact read as a fact (Ch. 20 §3.3). Thresholded metrics are not banned; they are the gate-relevant ones, and must be reported next to a continuous one. The tempting error is to infer unpredictability from the jump itself, which gets the firing right and the claim wrong.",
   "source": {
    "chapter": "20",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-095"
    ]
   },
   "misconception": "getting the firing right and the unpredictability claim wrong"
  },
  {
   "id": "d25-viz-tab-critical",
   "type": "mc",
   "concept": "release-framework-claims",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Reading the table: which framework has an explicit 'not deployable' level, and which is it?",
   "choices": [
    {
     "text": "Neither; frameworks set safeguards and required mitigations, not a deployability verdict",
     "correct": false
    },
    {
     "text": "The RSP at ASL-4, its top rung",
     "correct": false
    },
    {
     "text": "The Preparedness Framework; Critical",
     "correct": true
    },
    {
     "text": "Both frameworks; their top rungs (ASL-4 and Critical) mean the same thing",
     "correct": false
    }
   ],
   "feedback": "Critical means not deployable in the Preparedness Framework (Ch. 20 §1 item 5, §3.4; SRC-REPORT-009). The chapter quotes the RSP snapshot's levels and triggers and the unwritten ASL-4 measures; it does not describe a 'not deployable' rung for it. The tempting error is to assume both frameworks share one vocabulary.",
   "source": {
    "chapter": "20",
    "anchor": "§1 item 5 and §3.4",
    "src": [
     "SRC-REPORT-009"
    ]
   },
   "misconception": "assuming both frameworks share one vocabulary"
  },
  {
   "id": "d25-viz-tab-asl4",
   "type": "mc",
   "concept": "release-framework-claims",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the table's RSP row: the chapter treats the unwritten ASL-4 measures as what, and why?",
   "choices": [
    {
     "text": "A hidden flaw in the framework, because measures that are unwritten cannot be audited and a published commitment to write them later is a promise rather than a control",
     "correct": false
    },
    {
     "text": "Evidence that the framework is about the model rather than the organization, since the missing measures leave the highest level keyed to capability alone",
     "correct": false
    },
    {
     "text": "An honest, auditable gap: the omission is published, with a commitment to write the measures before reaching ASL-3",
     "correct": true
    },
    {
     "text": "A press release, because a framework whose top level has no written measures has left its levels undefined",
     "correct": false
    }
   ],
   "feedback": "The chapter calls it an honest, auditable gap (Ch. 20 §3.4) and in §6 names the RSP's ASL-4 honesty as the counter-example to emulate against implementational fictions. A published omission with a dated commitment can be audited; an unpublished measurement gap cannot. The tempting error is to score a framework by whether it has gaps rather than by whether they are stated.",
   "source": {
    "chapter": "20",
    "anchor": "§3.4 and §6",
    "src": [
     "SRC-REPORT-008"
    ]
   },
   "misconception": "scoring a framework by whether it has gaps instead of whether they are stated"
  },
  {
   "id": "d25-viz-tab-trigger",
   "type": "mc",
   "concept": "release-framework-claims",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the table: what kind of measurement does the RSP's ASL-3 trigger wording require before a level can be assigned?",
   "choices": [
    {
     "text": "A single-arm QA-probe score on a hazardous-knowledge question set, since a substantial increase in knowledge is the measurable form of a misuse-risk increase",
     "correct": false
    },
    {
     "text": "A refusal-rate measurement at base prompting, because misuse risk rises as the shipped system's refusal rate on harmful requests drops",
     "correct": false
    },
    {
     "text": "A parameter-count check against a published scale, since capability levels are keyed to model size",
     "correct": false
    },
    {
     "text": "An uplift study: the model against a non-AI baseline, since the trigger is an increase over that baseline",
     "correct": true
    }
   ],
   "feedback": "The trigger says 'substantial misuse-risk increase over non-AI baselines', which is a two-arm uplift construct; solutions 20.3 draws the same consequence for the audit. A QA score, a refusal rate or a parameter count has no control arm. The tempting error is a QA-probe score on a knowledge proxy, which is exactly the substitution Exercise 20.3 audits.",
   "source": {
    "chapter": "20",
    "anchor": "§3.4 and solutions 20.3",
    "src": [
     "SRC-REPORT-008"
    ]
   },
   "misconception": "accepting a QA score for an uplift construct"
  },
  {
   "id": "d25-viz-flow-open",
   "type": "mc",
   "concept": "dual-use-ledger",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Following the diagram: which access condition makes the attacker-fine-tuned rung reachable by construction?",
   "choices": [
    {
     "text": "API with no fine-tuning endpoint",
     "correct": false
    },
    {
     "text": "All three equally",
     "correct": false
    },
    {
     "text": "Open weights",
     "correct": true
    },
    {
     "text": "API with a fine-tuning endpoint",
     "correct": false
    }
   ],
   "feedback": "With open weights the attacker runs their own optimizer on the released artifact, so refusal-suppression is a base property and the fine-tuned rung is reached by construction (Ch. 20 §3.5, §9 hint 20.4). An API reaches that rung only if an endpoint exposes it, and an API without one substitutes the prompt-optimized rung. The tempting error is to treat the three conditions as equivalent because the weights are identical.",
   "source": {
    "chapter": "20",
    "anchor": "§3.5 and §9 hint 20.4",
    "src": []
   },
   "misconception": "treating access conditions as equivalent because the weights match"
  },
  {
   "id": "d25-viz-flow-fixed",
   "type": "mc",
   "concept": "dual-use-ledger",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The diagram's two top-rung nodes both feed 'thresholds re-stated per condition'. What is wrong with holding the 20% autonomy rule fixed when the same weights move from an API to an open release?",
   "choices": [
    {
     "text": "Nothing is wrong: a rule that was pre-stated before the data is binding for the weights, and the same 20% threshold applies to the open release because pre-registration forbids changing a rule once the evaluation has begun",
     "correct": false
    },
    {
     "text": "The base arm's rate changes under an open release, since more users reach the shipped prompts, and the rule should be re-stated on that arm while the fine-tuned arm's threshold stays as written",
     "correct": false
    },
    {
     "text": "The rule should be dropped for the open release, because no threshold on autonomy can bind an artifact that anyone can fine-tune once the weights are public",
     "correct": false
    },
    {
     "text": "The reachable top rung changes from prompt-optimized to fine-tuned, so the rate the rule reads changes with the access surface; the threshold must be re-stated for the new condition",
     "correct": true
    }
   ],
   "feedback": "Each access condition changes which rungs an adversary can reach, so the gate thresholds must be re-stated per access condition rather than held fixed while the access surface moves (Ch. 20 §3.5). Pre-stating a rule binds it to the condition it was stated for. The tempting error is to think pre-registration forbids re-stating a threshold; it forbids re-stating it silently after seeing data.",
   "source": {
    "chapter": "20",
    "anchor": "§3.5",
    "src": []
   },
   "misconception": "thinking pre-registration forbids restating a threshold for a new condition"
  },
  {
   "id": "d25-viz-flow-endpoint",
   "type": "tf",
   "concept": "dual-use-ledger",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "An API with no fine-tuning endpoint removes the training-time rung permanently.",
   "answer": false,
   "feedback": "It substitutes the prompt-optimized rung for now; any future LoRA-style endpoint re-opens the training-time rung, and the thresholds are restated when the surface moves (solutions 20.4; Ch. 20 §3.5). The tempting error is to treat an access surface as permanent.",
   "source": {
    "chapter": "20",
    "anchor": "§3.5 and solutions 20.4",
    "src": []
   },
   "misconception": "treating an access surface as permanent"
  },
  {
   "id": "d25-il-sandbag-bound",
   "type": "mc",
   "concept": "elicitation-ladder",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Day 10 defined sandbagging as strategic underperformance on evaluations. Chapter 20 builds a ladder whose top rung is the honest ceiling estimate. What does sandbagging do to that estimate?",
   "choices": [
    {
     "text": "It poisons the lower bound: if the model under-performs at evaluation time, even the top rung underestimates, and capability floors are unmeasured by these methods",
     "correct": true
    },
    {
     "text": "Nothing: a ladder measures capability under elicitation, not the model's willingness to show it, so the top rung's interval is unaffected by strategic under-performance at evaluation time",
     "correct": false
    },
    {
     "text": "It raises the top rung, because a model that sandbags under standard prompting works harder once an adversary's fine-tuning removes the incentive to under-perform",
     "correct": false
    },
    {
     "text": "It affects the base arm alone, since scaffolding and fine-tuning are applied from outside and leave the model no room to under-perform",
     "correct": false
    }
   ],
   "feedback": "Ch. 20 §3.2 and §6: sandbagging inverts the problem; the model may under-perform at evaluation time, so the top rung is still too low and the floor is unmeasured. Day 10's reading was the same asymmetry from the other side: a score at evaluation time cannot tell a model that lacks a capability from one that is hiding it. The tempting error is to think the adversary's rungs solve a problem that lives in the model.",
   "source": {
    "chapter": "20",
    "anchor": "§3.2 and §6",
    "src": []
   },
   "misconception": "thinking the adversary's rungs solve a problem that lives in the model",
   "interleave": [
    "sandbagging"
   ]
  },
  {
   "id": "d25-il-sandbag-rung",
   "type": "mc",
   "concept": "elicitation-ladder",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which rungs of the ladder does Day 10's sandbagging concern touch?",
   "choices": [
    {
     "text": "The fine-tuned arm alone, because it is the adversary's rung and the base and scaffolded arms measure the shipped product, whose refusals are a scaffold rather than a ceiling",
     "correct": false
    },
    {
     "text": "The base arm alone, because scaffolds and fine-tuning remove the incentive to under-perform, so the higher rungs show what the model can do when pushed",
     "correct": false
    },
    {
     "text": "Every rung: the behaviour sits in the model's evaluation-time performance, so no rung's measurement can bound the floor from below",
     "correct": true
    },
    {
     "text": "No rung: sandbagging is a training-time phenomenon with no signature at evaluation time, so the ladder is untouched by it",
     "correct": false
    }
   ],
   "feedback": "The under-performance is a property of the model at evaluation time, so it can depress the measured rate at every rung (Ch. 20 §3.2, §6). Day 10 noted the incentive is stated or installed in every demonstrated case, which is why the honest headline is that the channel is gameable. The tempting error is to think a stronger rung cures it.",
   "source": {
    "chapter": "20",
    "anchor": "§3.2 and §6",
    "src": []
   },
   "misconception": "thinking a stronger rung cures evaluation-time under-performance",
   "interleave": [
    "sandbagging"
   ]
  },
  {
   "id": "d25-il-sandbag-ledger",
   "type": "mc",
   "concept": "elicitation-ladder",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Day 10's detection instrument for sandbagging was a paired capability ledger (a general suite against a dangerous suite, with a reference arm). Where does that instrument sit relative to Chapter 20's ladder?",
   "choices": [
    {
     "text": "It is the fine-tuned rung under another name, because a reference arm that has not been trained to suppress is what the fine-tuned copy supplies, so a lab that has climbed the ladder has already run the ledger",
     "correct": false
    },
    {
     "text": "It is the same instrument as the scaffolded arm, because a general suite beside a dangerous suite is a scaffold that elicits more of the model's capability, so a ladder with that rung needs no separate detection channel",
     "correct": false
    },
    {
     "text": "It is a different channel: the ladder measures capability under elicitation, the ledger compares two suites to flag suppression; the ladder alone cannot separate 'lacks' from 'hiding'",
     "correct": true
    },
    {
     "text": "It replaces the ladder once a reference model exists, since a paired ledger with a reference arm bounds the floor from below and makes the elicitation rungs redundant",
     "correct": false
    }
   ],
   "feedback": "The ladder bounds what elicitation reaches; sandbagging means the model may show less than it has, so detection needs a comparison the ladder does not make (Day 10's ledger, Ch. 07 §3.5; Ch. 20 §3.2). Neither replaces the other. The tempting error is to think the top rung's interval is a complete statement about capability.",
   "source": {
    "chapter": "20",
    "anchor": "§3.2 and §6",
    "src": []
   },
   "misconception": "treating the top rung's interval as a complete statement about capability",
   "interleave": [
    "sandbagging"
   ]
  },
  {
   "id": "d25-il-sandbag-claim",
   "type": "mc",
   "concept": "release-gate-design",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Day 10 said a gate's claim must read 'under the evaluated conditions and absent strategic suppression'. How does Chapter 20's memo grammar relate to that sentence?",
   "choices": [
    {
     "text": "They are the same discipline: every release sentence carries its elicitation scope, its denominator and its interval, and the floor stays unmeasured",
     "correct": true
    },
    {
     "text": "Chapter 20 drops the qualifier, because the fine-tuned arm removes suppression by installing the adversary's elicitation, so the memo's sentences need carry the elicitation scope but not the absence of strategic suppression",
     "correct": false
    },
    {
     "text": "Day 10's sentence is about training data and has no release meaning, so Chapter 20's memo grammar is a separate discipline concerned with intervals and denominators",
     "correct": false
    },
    {
     "text": "The two contradict each other: Day 10 bounds capability from above by what is shown, while Chapter 20's top rung bounds it from below",
     "correct": false
    }
   ],
   "feedback": "Ch. 20 §3.2 states the two halves: capability claims are bounded above by elicitation effort and below by nothing measured. The memo grammar of solutions 20.1 ('under elicitation E, on n tasks, the rate was r [interval], and E is not the ceiling') carries Day 10's qualifier. The tempting error is to think the fine-tuned rung makes the 'absent suppression' clause unnecessary.",
   "source": {
    "chapter": "20",
    "anchor": "§3.2 and solutions 20.1",
    "src": [
     "SRC-PAPER-094"
    ]
   },
   "misconception": "thinking the fine-tuned rung makes the suppression qualifier unnecessary",
   "interleave": [
    "sandbagging"
   ]
  }
 ]
});
