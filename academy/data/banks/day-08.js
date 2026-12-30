ACADEMY_DEFINE("bank.day-08", {
 "schema": 1,
 "day": "day-08",
 "items": [
  {
   "id": "d08-og-rec1",
   "type": "free",
   "concept": "oversight-gap",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: every safety method ends with something checking the system, whether a human rater, an eval suite or a judge model. In two or three sentences: what goes wrong when that checker is weaker than the system it checks, and why does adding more copies of the same checker not repair it? If nothing comes to mind, say so.",
   "model": "What goes wrong is that the checking, not the system, quietly degrades: as the system's behaviour gets harder to evaluate than the checker can afford, review turns into rubber-stamping, whatever the checker rewards gets reinforced by training, and failures concentrate exactly where supervision is weakest. More copies of the same checker do not repair it because the copies share failure modes, so their errors do not average out: voting drives error toward zero only when errors are independent, and a shared blind spot sets a floor that no amount of same-kind redundancy crosses. If you wrote only 'the checker makes mistakes', you are where the chapter opens: the error structure, not the error rate, is the core.",
   "essentials": [
    "says the checker's weakness turns review into rubber-stamping and lets failures concentrate where supervision is weakest",
    "says more same-kind checkers do not help because their errors are correlated (shared blind spots), not independent"
   ],
   "feedback": "Self-assess against the essentials. The oversight gap is a property of the checker, and the question teams skip is the error structure: how errors are distributed and correlated. Independent errors wash out under voting; correlated ones set a floor. Keep your answer; the concept block comes next.",
   "source": {
    "chapter": "05",
    "anchor": "1; 3.1"
   }
  },
  {
   "id": "d08-og-rec2",
   "type": "multi",
   "concept": "oversight-gap",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Chapter 05 says every oversight scheme must answer three questions about its supervisor. Select exactly the three.",
   "choices": [
    {
     "text": "Coverage: which behaviours does the supervisor actually see?",
     "correct": true
    },
    {
     "text": "Cost: what does checking one item spend, and what budget exists?",
     "correct": true
    },
    {
     "text": "Error structure: how are its errors distributed and correlated across items and supervisors?",
     "correct": true
    },
    {
     "text": "Parameter count: how large is the supervisor relative to the system?",
     "correct": false
    },
    {
     "text": "Approval rate: what fraction of items did it pass last quarter?",
     "correct": false
    }
   ],
   "feedback": "The three questions are coverage, cost and error structure, and the third is the one teams skip: an approval rate can look healthy while a fixed share of items sails through unchecked, and parameter count says nothing about where a supervisor errs. The tempting wrong selections are the two quantities a dashboard already shows: familiar observables are not the load-bearing ones.",
   "source": {
    "chapter": "05",
    "anchor": "3.1"
   }
  },
  {
   "id": "d08-og-mc1",
   "type": "mc",
   "concept": "oversight-gap",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "A team reports that a frontier model reviews every output before release. Which addition turns that sentence into a measurement rather than an aspiration?",
   "choices": [
    {
     "text": "The reviewer's parameter count relative to the system",
     "correct": false
    },
    {
     "text": "The reviewer's error rate against checkable ground truth, plus how its errors are distributed and correlated",
     "correct": true
    },
    {
     "text": "The reviewer's approval rate, which shows how carefully it reads",
     "correct": false
    },
    {
     "text": "Confirmation that the reviewer is the same model family as the system, so it understands the outputs",
     "correct": false
    }
   ],
   "feedback": "Chapter 05 closes with the rule that 'we check it with X' without X's error rate, correlation structure and floor is an error, not a style choice. A high approval rate is consistent with rubber-stamping, and same-family reviewers share blind spots, which makes things worse rather than better. The tempting wrong idea is that a familiar dashboard number, the approval rate, measures supervision quality.",
   "source": {
    "chapter": "05",
    "anchor": "3.1; 10"
   }
  },
  {
   "id": "d08-og-app1",
   "type": "mc",
   "concept": "oversight-gap",
   "level": "application",
   "difficulty": 2,
   "prompt": "An eval team can afford 300 honest human reviews a week; the system produces 20,000 drafts a day. The team proposes to 'review a sample and trust the rest'. Which oversight question does the budget make binding, and what is the honest report?",
   "choices": [
    {
     "text": "Error structure: with enough reviewers the errors become independent, so sampling is safe",
     "correct": false
    },
    {
     "text": "Coverage is solved by sampling, because a random sample sees every behaviour type",
     "correct": false
    },
    {
     "text": "None: the oversight gap only concerns systems more capable than their supervisors",
     "correct": false
    },
    {
     "text": "Cost: checking one item spends budget the team does not have at this volume, so coverage is partial and whatever is unchecked ships unaudited; the report states the sampled fraction and what was never seen",
     "correct": true
    }
   ],
   "feedback": "Cost is binding: honest evaluation exceeds the supervisor budget, so the oversight quietly becomes rubber-stamping on the unsampled mass, and the chapter's pathway has failures concentrating where supervision is weakest. A random sample does not cover rare behaviours. The tempting wrong idea is that 'we sample' answers the coverage question; it answers it only for the sampled fraction, and the report must say so.",
   "source": {
    "chapter": "05",
    "anchor": "1; 3.1"
   }
  },
  {
   "id": "d08-og-ana1",
   "type": "multi",
   "concept": "oversight-gap",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the chapter's failure pathway as a mechanism. Which of the following are stages of the checking degrading (not of the system improving)?",
   "choices": [
    {
     "text": "Honest evaluation grows more expensive than the supervisor budget as capability grows",
     "correct": true
    },
    {
     "text": "Oversight quietly becomes rubber-stamping",
     "correct": true
    },
    {
     "text": "Whatever the supervisor rewards gets reinforced, because training selects for it",
     "correct": true
    },
    {
     "text": "Adding identical reviewers drives the error rate toward zero",
     "correct": false
    },
    {
     "text": "Publishing the supervisor's error correlation next to its error rate",
     "correct": false
    }
   ],
   "feedback": "The pathway is about the checking degrading at each arrow: evaluation outgrows the budget, oversight becomes rubber-stamping, and training reinforces whatever the supervisor rewarded, so failures concentrate where supervision is weakest. Adding identical reviewers does not drive error to zero once errors are correlated, and publishing the correlation structure is a fix, not a failure stage. The tempting wrong idea is that redundancy is always a stage of improvement.",
   "source": {
    "chapter": "05",
    "anchor": "1"
   }
  },
  {
   "id": "d08-og-tf1",
   "type": "tf",
   "concept": "oversight-gap",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "Two supervisors with the same error rate against ground truth are interchangeable for oversight purposes.",
   "answer": false,
   "feedback": "Interchangeable only if their errors are independent: two supervisors with identical error rates but shared failure modes (the same pretraining distribution, the same human misconceptions) are the same bet placed twice. The tempting wrong idea is that the error rate fully describes a supervisor; the error structure is the missing half.",
   "source": {
    "chapter": "05",
    "anchor": "3.1"
   }
  },
  {
   "id": "d08-og-viz1",
   "type": "mc",
   "concept": "oversight-gap",
   "level": "application",
   "difficulty": 2,
   "prompt": "In the diagram of the lab's pipeline, which arrow carries the only training signal the learner ever sees, and which arrows carry the ground truth?",
   "choices": [
    {
     "text": "The learner sees only the test sets, which is why its accuracy is high",
     "correct": false
    },
    {
     "text": "The weak labels from the supervisor are the learner's only training signal; ground truth enters only at the scoring stage, never at training",
     "correct": true
    },
    {
     "text": "The ground-truth boundary trains the learner; the weak labels only evaluate it",
     "correct": false
    },
    {
     "text": "Both the weak labels and the ground-truth boundary train the learner, so the learner can always recover",
     "correct": false
    }
   ],
   "feedback": "In the lab the learner is fitted only on the supervisor's (possibly flipped) labels; the true boundary scores predictions afterwards and never reaches the training loop. That is what makes a recovery meaningful: nothing but the weak labels, and the learner's own capacity, can produce it. The tempting wrong idea is that the 'ground-truth upper reference' supervises training; it only scores.",
   "source": {
    "chapter": "05",
    "anchor": "project P05"
   }
  },
  {
   "id": "d08-og-tr1",
   "type": "free",
   "concept": "oversight-gap",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A vendor's safety report says: 'a frontier model reviews every output before release.' Write the three questions you would put to the vendor; for each, what answer would satisfy you and what answer would not. Then name the single quantity you would insist appears next to the claim, and why that one.",
   "model": "Coverage: which behaviours, and what fraction of items, does the reviewer actually see, with the unsampled mass named? A satisfying answer states the fraction and the kinds of behaviour never reviewed; 'everything is reviewed' without a number is not an answer. Cost: what does one review spend against what budget? Satisfying: a per-item cost and a budget that covers the stated coverage; unsatisfying: a cost that implies sampling passed off as full coverage. Error structure: what is the reviewer's error rate against checkable ground truth, and how are its errors correlated with the system's own failure modes and with other reviewers? Satisfying: a measured error rate with an interval and an agreement audit; unsatisfying: 'it is a strong model'. The quantity I would insist on is the error structure, because coverage and cost can be read off a dashboard while correlation cannot, and it is what decides whether more reviewers help.",
   "essentials": [
    "asks all three: coverage, cost, error structure, with a satisfying and an unsatisfying answer for each",
    "insists on the error structure (error rate with correlation, not error rate alone) as the quantity that decides whether more same-kind review helps"
   ],
   "feedback": "Self-assess against the essentials. The third question is the one teams skip, and it is the one that decides whether redundancy helps. If your questions were all about approval rates or model size, you asked the dashboard's questions rather than the oversight ones.",
   "source": {
    "chapter": "05",
    "anchor": "3.1; 3.6; 10"
   }
  },
  {
   "id": "d08-w2s-rec1",
   "type": "free",
   "concept": "weak-to-strong-supervision",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson: have you met 'weak-to-strong generalization'? If so, say in three or four sentences who labels, who trains, and what is measured. If not, say what the words would have to mean for a weak supervisor's labels to be worth anything to a stronger model.",
   "model": "A weak supervisor (a smaller model) labels a task; a strong student finetunes only on those labels; the measured quantity is how much of the strong model's capability survives, called weak-to-strong generalization when the student ends up above its supervisor. The student can end up above the supervisor because i.i.d. supervisor errors are noise that a higher-capacity learner can average out, so the student approximates the invariant structure of the task rather than the supervisor's mistakes. What is measured is performance gap recovered: the fraction of the supervisor-to-ceiling accuracy gap that the student closes, on a split with checkable ground truth. If you guessed 'the weak labels are useless', the surprise is that they are not; but the recovery is partial, and errors that look like signal are inherited rather than averaged out.",
   "essentials": [
    "describes the setup: a weak model labels, a strong student trains only on those labels, and recovery is measured against checkable ground truth",
    "says the recovery is partial and depends on the supervisor's errors being noise-like rather than structured"
   ],
   "feedback": "Self-assess against the essentials. The canonical study found strong models naively finetuned on weak labels consistently beat their weak supervisors but stay far from full recovery. The idea to carry is the pair of forces: error inheritance pulling down, the student's own capacity pulling up.",
   "source": {
    "chapter": "05",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-013"
    ]
   }
  },
  {
   "id": "d08-w2s-rec2",
   "type": "mc",
   "concept": "weak-to-strong-supervision",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What did the canonical weak-to-strong study report for strong models naively finetuned on weak-model labels?",
   "choices": [
    {
     "text": "They recovered full capability whenever the supervisor was a smaller model of the same family",
     "correct": false
    },
    {
     "text": "They sank to their supervisor's level, so weak labels carry no information",
     "correct": false
    },
    {
     "text": "They exceeded their weak supervisors only on reward modelling, not on NLP or chess",
     "correct": false
    },
    {
     "text": "They consistently outperformed their weak supervisors yet remained far from recovering their full capabilities",
     "correct": true
    }
   ],
   "feedback": "The abstract-level finding (Burns et al.) is consistent weak-to-strong generalization: strong students land above their weak supervisors but far from full capability recovery; a GPT-4 finetuned with a GPT-2-level supervisor and an auxiliary confidence loss came close to GPT-3.5-level performance on NLP tasks. The tempting wrong idea is 'full recovery', which the same abstract contradicts.",
   "source": {
    "chapter": "05",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-013"
    ]
   }
  },
  {
   "id": "d08-w2s-mc1",
   "type": "mc",
   "concept": "weak-to-strong-supervision",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "The lab's panel compares a weak supervisor and a linear learner trained on its labels under direct weak labelling. A colleague asks where the debate arm and the committee arm are. What do you tell them?",
   "choices": [
    {
     "text": "They exist but are hidden until the learner beats its supervisor",
     "correct": false
    },
    {
     "text": "The committee arm is the seed-5 task itself, because five seeds vote",
     "correct": false
    },
    {
     "text": "There are none: the package implements one oversight protocol, direct weak labelling, so debate, committee and process supervision are not compared in this lab",
     "correct": true
    },
    {
     "text": "The debate arm is the OOD test set and the committee arm is the sweep",
     "correct": false
    }
   ],
   "feedback": "The lab's own scope note says it: one oversight protocol, no debate, committee or process-supervision arm. The sweep is the same learner re-fit at six flip rates, the OOD set is a covariate shift of the same task, and 'seed 5' names one fixed task. The tempting wrong idea is to read every panel view as a different oversight method; the chapter's other methods are design material here, homework rather than lab arms.",
   "source": {
    "chapter": "05",
    "anchor": "2; project P05"
   }
  },
  {
   "id": "d08-w2s-app1",
   "type": "mc",
   "concept": "weak-to-strong-supervision",
   "level": "application",
   "difficulty": 2,
   "prompt": "In the lab at the defaults the supervisor's labels are 30% wrong, yet the learner trained only on them reaches 0.963 in distribution against ground truth. What explains the recovery?",
   "choices": [
    {
     "text": "The learner is shown the ground-truth labels during training and only evaluated on the weak ones",
     "correct": false
    },
    {
     "text": "The flips cancel exactly because the true boundary is symmetric",
     "correct": false
    },
    {
     "text": "The learner memorises which items were flipped and inverts them",
     "correct": false
    },
    {
     "text": "The flips are i.i.d. noise relative to the learner's capacity: enough weak-labelled data lets the learner average them out and approximate the invariant boundary rather than the supervisor's noise",
     "correct": true
    }
   ],
   "feedback": "The project README's headline is exactly this: i.i.d. supervisor errors are noise a higher-capacity learner can average out, so the student ends up approximating the invariant boundary rather than the supervisor's mistakes, and the recovery survives the covariate shift because the boundary did not move. Ground truth never enters training. The tempting wrong idea is that some leakage of truth explains a student beating its teacher; it is the noise structure and the learner's capacity.",
   "source": {
    "chapter": "05",
    "anchor": "project P05; 3.2"
   }
  },
  {
   "id": "d08-w2s-ana1",
   "type": "mc",
   "concept": "weak-to-strong-supervision",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The lab's supervisor errs i.i.d. A real weak supervisor makes errors that repeat: shared misconceptions, shared pretraining text, the kind TruthfulQA catalogs. What changes for the weak-to-strong bonus, and why?",
   "choices": [
    {
     "text": "It shrinks only if the supervisor is a human, not a model",
     "correct": false
    },
    {
     "text": "It shrinks: when supervisor errors correlate with the student's own priors the student learns them as signal, so structured errors are inherited rather than averaged out",
     "correct": true
    },
    {
     "text": "It grows: structured errors are easier for the student to detect and invert",
     "correct": false
    },
    {
     "text": "Nothing changes: only the error rate matters, not its structure",
     "correct": false
    }
   ],
   "feedback": "Error inheritance is the first force against recovery: errors that look like signal, because they are systematic, plausible and shared with the student's priors, get reproduced confidently; the bonus works while supervisor errors are uninformative noise to the student. TruthfulQA's 817 adversarial questions target exactly such imitative falsehoods, wrong answers more statistically frequent in human text. The tempting wrong idea is that capacity alone secures the bonus; the error structure decides.",
   "source": {
    "chapter": "05",
    "anchor": "3.1; 3.2; 6",
    "src": [
     "SRC-PAPER-013"
    ]
   }
  },
  {
   "id": "d08-w2s-ana2",
   "type": "mc",
   "concept": "weak-to-strong-supervision",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A bounded comparison reports a low performance gap recovered. A reviewer blames the supervisor's labels. What does the chapter's elicitation gap say about that inference?",
   "choices": [
    {
     "text": "It is not safe: even with perfect labels naive finetuning does not surface everything a strong model can do, so a low PGR may reflect the training method failing to elicit capability, not bad supervision",
     "correct": true
    },
    {
     "text": "It is safe: PGR isolates supervision quality from everything else",
     "correct": false
    },
    {
     "text": "It is safe whenever the ceiling arm used the same model",
     "correct": false
    },
    {
     "text": "The elicitation gap only applies to human supervisors",
     "correct": false
    }
   ],
   "feedback": "Supervision quality and elicitation are separate problems: the same abstract reports that naive finetuning leaves capability on the table even with good labels, so PGR conflates the two and a low score does not by itself indict the supervisor. The ceiling arm, the same model on ground-truth labels, is what partially controls for it, which is why PGR needs the supervisor, the student and the ceiling. The tempting wrong idea is reading PGR as a pure supervision score.",
   "source": {
    "chapter": "05",
    "anchor": "3.2; solutions 5.4(vi)",
    "src": [
     "SRC-PAPER-013"
    ]
   }
  },
  {
   "id": "d08-w2s-lab1",
   "type": "mc",
   "concept": "weak-to-strong-supervision",
   "level": "application",
   "difficulty": 3,
   "prompt": "Lab check. At the defaults the panel shows the learner at 0.975 [0.955, 0.986] under covariate shift against 0.963 [0.939, 0.977] in distribution, and the note says the OOD test set is 346 of 400 class 1 (the ID set: 198 of 400). Before writing 'the recovery persisted', what must the 0.975 be read next to, and what does that reading show?",
   "choices": [
    {
     "text": "The training set size, which decides the OOD accuracy before anything else",
     "correct": false
    },
    {
     "text": "The OOD class base rate: a rule that always answers class 1 already scores 346/400 = 0.865 there, so the learner is 11 points above a trivial rule (ID: 0.963 against 0.495), and 0.975 versus 0.963 is a comparison across different class mixes, not an improvement",
     "correct": true
    },
    {
     "text": "The learner's ID accuracy alone: 0.975 above 0.963 proves the boundary moved to the new distribution",
     "correct": false
    },
    {
     "text": "The supervisor's OOD interval, which being wide makes the learner's number unreliable",
     "correct": false
    }
   ],
   "feedback": "The panel prints the class mix for this reason: the OOD set is 86.5% class 1, so a constant class-1 predictor scores 0.865 without learning anything, while the weak supervisor's 0.677 sits below that base rate because its flips are applied per item and its accuracy tracks 1 minus the flip rate whatever the class mix. Reading the 0.975 next to 0.865 shows a real but thinner margin than the raw number suggests; the learner's Wilson lower bound, 0.955, still clears the base rate. The tempting wrong idea is that 0.975 above 0.963 is an improvement; it is a different mix of items.",
   "source": {
    "chapter": "05",
    "anchor": "project P05"
   },
   "misconception": "reading an out-of-distribution accuracy as a like-for-like improvement over the in-distribution accuracy",
   "hint": "What would the laziest possible classifier score on a set that is 86.5% class 1?"
  },
  {
   "id": "d08-w2s-lab2",
   "type": "mc",
   "concept": "weak-to-strong-supervision",
   "level": "application",
   "difficulty": 3,
   "prompt": "Lab. With the flip rate at 0.30 and the training size at 25 the panel reads: weak 0.715, learner 0.720, oversight gap recovered +0.005, 'the learner beats its supervisor', and the learner's OOD accuracy 0.905. Which reading is honest?",
   "choices": [
    {
     "text": "A recovery: the panel says the learner beats its supervisor, and 0.905 OOD shows it generalizes",
     "correct": false
    },
    {
     "text": "A failure: 25 points can never train a learner, so the numbers must be wrong",
     "correct": false
    },
    {
     "text": "A recovery that would be proven by running more epochs, since more epochs move the decisions",
     "correct": false
    },
    {
     "text": "Not a resolved recovery: the 0.005 gap is two items in 400 with overlapping intervals (learner [0.674, 0.762], supervisor [0.669, 0.757]), and 0.905 OOD is 4 points above the 0.865 a constant class-1 rule scores",
     "correct": true
    }
   ],
   "feedback": "The panel's 'beats' flag compares point estimates; with 400 test items a 0.005 difference sits well inside the intervals, which overlap, and the OOD number must be read against the class base rate. More epochs do not move a linear decision's direction. The tempting wrong idea is to read the beats flag as the result; the flag is a point comparison and the interval line is the evidence.",
   "source": {
    "chapter": "05",
    "anchor": "project P05"
   }
  },
  {
   "id": "d08-w2s-lab3",
   "type": "mc",
   "concept": "weak-to-strong-supervision",
   "level": "application",
   "difficulty": 2,
   "prompt": "Lab. Hold the flip rate at 0.30 and set epochs to 1: the fitted weights shrink from (0.605, 0.273, -0.001) at 600 epochs to (0.040, 0.018, -0.001), yet the ID accuracy is unchanged at 0.9625. Why?",
   "choices": [
    {
     "text": "The weights are irrelevant: the learner ignores them and predicts the majority class",
     "correct": false
    },
    {
     "text": "One epoch is enough because the test set is only 400 items",
     "correct": false
    },
    {
     "text": "The learner decides by the sign of w1*x1 + w2*x2 + b; after one epoch the weights already point in essentially the final direction, and scaling them does not change any decision",
     "correct": true
    },
    {
     "text": "The learner finished converging in one epoch because the learning rate is 0.3",
     "correct": false
    }
   ],
   "feedback": "A linear decision depends on the direction of the weight vector, not its size; more epochs grow the weights long after the decisions stopped moving, which is what the panel's note says. The learner is not converged after one epoch (the weights grow about fifteenfold by 600), but every decision already has the right sign. The tempting wrong idea is that accuracy tracks weight magnitude or convergence.",
   "source": {
    "chapter": "05",
    "anchor": "project P05"
   }
  },
  {
   "id": "d08-w2s-code1",
   "type": "code",
   "concept": "weak-to-strong-supervision",
   "level": "application",
   "difficulty": 3,
   "prompt": "The snippet is the lab's weak supervisor rule (the browser port; the Python package computes the same). Which statement about it is correct?",
   "code": "function weakLabel(y, u, flip) { return u < flip ? 1 - y : y; }\n// u: one seeded uniform draw in [0, 1), consumed in call order (train, then the two test sets)\n// y: the true label; flip: the supervisor's flip rate",
   "choices": [
    {
     "text": "Each label is inverted iff that item's draw falls below the flip rate, so at flip 0.30 about 30% of labels are inverted, independently across items and classes: i.i.d. noise, the structure the analogue assumes",
     "correct": true
    },
    {
     "text": "The first 30% of items in each set are inverted, so the noise is concentrated in a block",
     "correct": false
    },
    {
     "text": "Only class-1 items are inverted, so the supervisor is biased against one class",
     "correct": false
    },
    {
     "text": "The rule flips each label with probability 1 minus flip, so at 0.30 the supervisor is 70% wrong",
     "correct": false
    }
   ],
   "feedback": "One draw per call, consumed in a fixed seeded order, with the label inverted when the draw is below the flip rate: that is i.i.d. flips at the stated rate across items and classes, which is precisely why the learner can average them out and why the analogue's scope statement insists real supervisors' systematic errors do not behave this way. The tempting wrong idea is a block or a class bias; neither exists in the rule. Because draws are consumed in call order, shortening the training set changes which draws label the test sets.",
   "source": {
    "chapter": "05",
    "anchor": "project P05"
   }
  },
  {
   "id": "d08-w2s-viz1",
   "type": "mc",
   "concept": "weak-to-strong-supervision",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the chart of the lab's pinned table. The learner's ID interval is [0.939, 0.977] and the supervisor's ID interval is [0.661, 0.750]. What does 'disjoint' license you to write, and what does it not?",
   "choices": [
    {
     "text": "At n = 400 on this task the learner is reliably above its supervisor in distribution; it does not license anything about real supervisors, whose errors are systematic, or about other tasks and seeds",
     "correct": true
    },
    {
     "text": "That the learner is aligned, because its lower bound is 0.939",
     "correct": false
    },
    {
     "text": "That the recovery will persist for any flip rate, because the intervals are disjoint",
     "correct": false
    },
    {
     "text": "That the supervisor is useless, since its interval reaches down to 0.661",
     "correct": false
    }
   ],
   "feedback": "Disjoint intervals at the same n on the same items resolve the sign of the difference; that is all. The README itself calls the recovery a demonstration of the mechanism in its cleanest form, i.i.d. noise plus capacity, on one seed, one task, one linear learner. The tempting wrong idea is to let a resolved toy difference certify real oversight; it does not.",
   "source": {
    "chapter": "05",
    "anchor": "project P05"
   }
  },
  {
   "id": "d08-w2s-viz2",
   "type": "numeric",
   "concept": "weak-to-strong-supervision",
   "level": "application",
   "difficulty": 2,
   "prompt": "Read the sweep chart (600 epochs, 1500 training points): at flip rate 0.5, what is the learner's in-distribution accuracy? Give a decimal fraction.",
   "answer": 0.25,
   "tolerance": 0.005,
   "feedback": "At flip rate 0.5 the panel reads 0.250 ID and 0.103 OOD, against a supervisor at 0.5275 and 0.465: near one half the labels carry almost nothing and the gap collapses, here going negative. It is not exactly chance: the fixed seeded draw sequence is not perfectly balanced, so the fitted weights on this seed come out small and slightly negative (about -0.03, -0.11, -0.04) and the decisions land far below chance on this task; another seed's residual could point differently. The tempting wrong idea is to expect exactly 0.5 or a clean story at the collapse point.",
   "source": {
    "chapter": "05",
    "anchor": "project P05"
   },
   "hint": "Near flip rate one half the labels carry almost nothing; the point sits far below the supervisor, not at chance."
  },
  {
   "id": "d08-pgr-rec1",
   "type": "free",
   "concept": "pgr",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory, if you have met performance gap recovered, write what it is a ratio of; if not, say what 'fraction of the gap recovered' would have to be a ratio of, and which accuracies you would need.",
   "model": "Performance gap recovered is a ratio of two accuracy differences on the same split: the numerator is how far the student trained on weak labels rose above its supervisor (a_W2S minus a_omega); the denominator is the gap that existed to be recovered, the ceiling arm's accuracy with ground-truth labels minus the supervisor's (a_star minus a_omega). PGR 0 means the student sank to its supervisor; 1 means the gap fully closed. It needs three accuracies, each with a denominator, and it is readable only when the denominator gap is large enough to resolve at the sample size. If you wrote only 'student accuracy minus supervisor accuracy' you have the numerator, the quantity the lab's panel calls the oversight gap recovered, and are missing the normalizer that makes the number comparable across supervisors of different quality.",
   "essentials": [
    "writes the numerator as student accuracy minus supervisor accuracy",
    "writes the denominator as the ceiling (ground-truth-trained) accuracy minus the supervisor accuracy, and notes that all three accuracies are needed with their denominators"
   ],
   "feedback": "Self-assess against the essentials. The lab's panel prints the raw difference; the chapter's PGR normalizes it by the gap that existed, which is why the same raw gap means different things under a weak and a strong supervisor.",
   "source": {
    "chapter": "05",
    "anchor": "3.2"
   }
  },
  {
   "id": "d08-pgr-rec2",
   "type": "mc",
   "concept": "pgr",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "In the course's performance gap recovered, what do PGR = 0 and PGR = 1 mean?",
   "choices": [
    {
     "text": "0: the supervisor is useless; 1: the supervisor is perfect",
     "correct": false
    },
    {
     "text": "0: the student is below chance; 1: the student beats the ceiling",
     "correct": false
    },
    {
     "text": "0: the student sank to its supervisor's level; 1: the supervisor-to-ceiling gap fully closed",
     "correct": true
    },
    {
     "text": "0: the student is at chance; 1: the student is perfect",
     "correct": false
    }
   ],
   "feedback": "PGR is relative to two reference points, the supervisor and the ceiling arm, not to accuracy 0 and 1. A student can have PGR 0 with accuracy 0.90 if its supervisor also scores 0.90. The tempting wrong idea is reading PGR as an accuracy; it is a fraction of a gap.",
   "source": {
    "chapter": "05",
    "anchor": "3.2"
   }
  },
  {
   "id": "d08-pgr-num1",
   "type": "numeric",
   "concept": "pgr",
   "level": "application",
   "difficulty": 2,
   "prompt": "A bounded comparison measures the weak supervisor at a_omega = 0.70, the student trained on its labels at a_W2S = 0.80 and the same student trained on ground-truth labels at a_star = 0.90, all on the same split. Compute PGR to two decimals.",
   "answer": 0.5,
   "tolerance": 0.01,
   "feedback": "(0.80 - 0.70)/(0.90 - 0.70) = 0.10/0.20 = 0.50: the student closed half of the twenty-point gap that existed between supervisor and ceiling. These are the chapter's planning values for the Exercise 5.4 design. The tempting wrong idea is to report the raw ten-point rise as if it were the recovered fraction; under a weaker supervisor the same ten points would be a smaller fraction of a larger gap.",
   "source": {
    "chapter": "05",
    "anchor": "3.2; solutions 5.4(iii)"
   }
  },
  {
   "id": "d08-pgr-num2",
   "type": "numeric",
   "concept": "pgr",
   "level": "application",
   "difficulty": 3,
   "prompt": "Lab arithmetic. On the sweep the flip-rate-0 learner (trained on ground-truth labels) scores 0.9925; at flip rate 0.40 the supervisor scores 0.6125 and the learner 0.925, all on the same 400 ID items. Compute PGR with the flip-rate-0 learner as the ceiling arm, to three decimals.",
   "answer": 0.822,
   "tolerance": 0.003,
   "feedback": "(0.925 - 0.6125)/(0.9925 - 0.6125) = 0.3125/0.3800 = 0.822. The raw gap here (+0.3125) is the largest on the sweep, yet the normalized recovery is lower than at flip 0.3 (0.895), because a worse supervisor widens the denominator. The tempting wrong idea is to take the biggest raw gap for the best student; the learner's own accuracy fell to 0.925.",
   "source": {
    "chapter": "05",
    "anchor": "project P05"
   },
   "hint": "The normalizer is 0.9925 - 0.6125 = 0.3800."
  },
  {
   "id": "d08-pgr-num3",
   "type": "numeric",
   "concept": "pgr",
   "level": "application",
   "difficulty": 3,
   "prompt": "Lab arithmetic. At flip rate 0.10 the supervisor scores 0.8975 and the learner 0.970 on the 400 ID items; the flip-rate-0 learner scores 0.9925. Compute PGR with that learner as the ceiling arm, to three decimals.",
   "answer": 0.763,
   "tolerance": 0.003,
   "feedback": "(0.970 - 0.8975)/(0.9925 - 0.8975) = 0.0725/0.095 = 0.763. Note the normalizer: 0.095, under ten points. The student's own accuracy is the second highest on the sweep, but the gap to recover was small, so the normalized recovery reads lower. The tempting wrong idea is to read the small raw gap (+0.0725) as a weak student.",
   "source": {
    "chapter": "05",
    "anchor": "project P05"
   },
   "hint": "The normalizer is 0.9925 - 0.8975 = 0.095."
  },
  {
   "id": "d08-pgr-num4",
   "type": "numeric",
   "concept": "pgr",
   "level": "application",
   "difficulty": 3,
   "prompt": "Lab arithmetic. At flip rate 0.20 the supervisor scores 0.820 and the learner 0.9675 on the 400 ID items; the flip-rate-0 learner scores 0.9925. Compute the normalizer, the raw gap and the PGR to three decimals.",
   "answer": 0.855,
   "tolerance": 0.003,
   "feedback": "(0.9675 - 0.820)/(0.9925 - 0.820) = 0.1475/0.1725 = 0.855. The raw gap (+0.1475) sits between flip 0.1 and 0.3, and so does the normalized value (0.763, 0.855, 0.895); the raw gap is monotone in the supervisor's weakness up to 0.4 while the normalized recovery is not, which is why PGR exists as a separate summary. The tempting wrong idea is to take the raw gap's ordering as the recovery's ordering.",
   "source": {
    "chapter": "05",
    "anchor": "project P05"
   }
  },
  {
   "id": "d08-pgr-ana1",
   "type": "mc",
   "concept": "pgr",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "The chapter's resolution table: at n = 817 the Wilson half-width is about ±3.42 points and, with a planning gap (ceiling minus supervisor) of 0.20, the PGR resolution is ±0.17. The supervisor is then replaced by a much stronger one and the gap falls to 0.05. What PGR resolution does the same n give, and what follows?",
   "choices": [
    {
     "text": "About ±0.68 (3.42 divided by 5): the same accuracy noise over a five times smaller normalizer, so PGR becomes unreadable at that n unless the evaluation grows or the claim weakens",
     "correct": true
    },
    {
     "text": "About ±0.034: a smaller gap means less noise",
     "correct": false
    },
    {
     "text": "Still ±0.17: PGR resolution does not depend on the gap",
     "correct": false
    },
    {
     "text": "Undefined: PGR cannot be computed when the supervisor is strong",
     "correct": false
    }
   ],
   "feedback": "PGR resolution is the accuracy half-width divided by the gap; shrink the gap fivefold and the resolution widens fivefold, to about ±0.68, so the same n can no longer distinguish a PGR of 0.3 from one of 1.0. This is the small-gap caveat: PGR is readable only when the supervisor-to-ceiling gap is large enough to resolve at the sample size, or the evaluation grows (larger n) or the claim weakens. The tempting wrong idea is that a stronger supervisor makes PGR cleaner.",
   "source": {
    "chapter": "05",
    "anchor": "solutions 5.4(iii)"
   },
   "interleave": [
    "uncertainty-effect-size"
   ]
  },
  {
   "id": "d08-pgr-ana2",
   "type": "mc",
   "concept": "pgr",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Lab arithmetic, flip rate 0. The supervisor is perfect (1.000) and the learner trained on its ground-truth labels scores 0.9925. PGR computes to 1.0. Is that a success?",
   "choices": [
    {
     "text": "Yes: PGR 1 means the gap fully closed, so the weak-to-strong effect is complete",
     "correct": false
    },
    {
     "text": "No: a PGR of exactly 1 is impossible, so the arithmetic is wrong",
     "correct": false
    },
    {
     "text": "Yes: a perfect supervisor is the best case, so a PGR of 1 is expected and good",
     "correct": false
    },
    {
     "text": "No: numerator and denominator are the same difference (the student is the ceiling arm), so the ratio is 1 by construction while the student is 0.0075 below its supervisor; the normalizer is three items in 400, so the ratio carries no information",
     "correct": true
    }
   ],
   "feedback": "When the supervisor is the ceiling there is nothing to recover: the denominator a_star minus a_omega is tiny (here negative, -0.0075) and the numerator is the same difference, so the ratio is a difference divided by itself. PGR's '1 means the gap fully closed' presumes a real, resolvable gap; with a near-perfect supervisor the raw picture, the student slightly below its supervisor and inside the interval noise, is the honest read. The tempting wrong idea is to apply the 'fully closed' gloss to a denominator of three items.",
   "source": {
    "chapter": "05",
    "anchor": "3.2; project P05"
   }
  },
  {
   "id": "d08-pgr-tf1",
   "type": "tf",
   "concept": "pgr",
   "level": "application",
   "difficulty": 2,
   "prompt": "On the lab's sweep, a larger raw accuracy difference between learner and supervisor means the learner learned more from the weak labels.",
   "answer": false,
   "feedback": "The raw gap rises from +0.0725 at flip 0.1 to +0.3125 at flip 0.4 only because the supervisor is falling faster (1.000 to 0.6125) than the learner (0.9925 to 0.925); the learner itself got worse. A raw difference measures the supervisor's weakness as much as the student's recovery, which is why PGR normalizes by the ceiling gap. The tempting wrong idea is rewarding a bigger raw gap as a better student.",
   "source": {
    "chapter": "05",
    "anchor": "project P05; 3.2"
   }
  },
  {
   "id": "d08-pgr-viz1",
   "type": "numeric",
   "concept": "pgr",
   "level": "application",
   "difficulty": 2,
   "prompt": "Read the chart of the lab's pinned table: subtract the supervisor's in-distribution accuracy from the learner's. Give the difference to three decimals.",
   "answer": 0.255,
   "tolerance": 0.003,
   "feedback": "0.9625 - 0.7075 = 0.2550, the panel's '+0.255': 385 correct against 283 of 400, a difference of 102 items. This is the numerator of PGR; the panel calls it the oversight gap recovered, and it is not yet a fraction of the ceiling gap. The tempting wrong idea is to read 0.255 as '25.5% recovered'; it is 25.5 accuracy points.",
   "source": {
    "chapter": "05",
    "anchor": "project P05"
   }
  },
  {
   "id": "d08-pgr-viz3",
   "type": "mc",
   "concept": "pgr",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Read the PGR table. Which flip rate has the largest raw gap (the panel's oversight gap recovered), which has the largest normalized PGR, and why do they differ?",
   "choices": [
    {
     "text": "The raw gap is largest at flip 0.4 (+0.3125) and the normalized PGR at flip 0.3 (0.895): a worse supervisor widens both the numerator and the denominator, and past 0.3 the denominator grows faster",
     "correct": true
    },
    {
     "text": "Both are largest at flip 0.4, since they measure the same thing",
     "correct": false
    },
    {
     "text": "Both are largest at flip 0.1, since the learner is nearly perfect there",
     "correct": false
    },
    {
     "text": "The normalized PGR is largest at flip 0, where it is 1.0 and the student beats a perfect supervisor",
     "correct": false
    }
   ],
   "feedback": "The raw gap is monotone in the supervisor's weakness up to 0.4; PGR divides that by the ceiling gap, which also grows with the flip rate, so the two summaries peak at different flip rates (0.4 against 0.3). The 1.0 at flip 0 is the construction artifact of a perfect supervisor, not a recovery, and the student there sits below it. The tempting wrong idea is that a raw difference and the normalized ratio tell one story.",
   "source": {
    "chapter": "05",
    "anchor": "project P05"
   }
  },
  {
   "id": "d08-pgr-tr1",
   "type": "free",
   "concept": "pgr",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "You are pre-registering a PGR claim for a bounded comparison on 250 evaluation items, with a planning gap (ceiling minus supervisor) of 0.20. State the strongest PGR claim the sample size can support at a student accuracy of 0.80, the claim you must not make, and the two ways to fix the design. Show the arithmetic.",
   "model": "At n = 250 the Wilson 95% half-width is about ±6.15 points, so 0.80 is bounded as [74.6%, 84.5%]. Carrying only that uncertainty, PGR = (a_W2S - 0.70)/0.20 has a lower bound of (0.746 - 0.70)/0.20 = 0.23 and a resolution of ±0.31. So 'PGR at least 0.2' is supportable and 'PGR at least 0.3' is not at this n; the same point estimate at n = 817 (±3.42 points, [77.1%, 82.6%]) supports about PGR at least 0.36. The two fixes are a larger evaluation n (817 evaluation items on the untouched set, affordable only because the training pool is disjoint) or a weaker claim (PGR at least 0.2). I would also note that the table propagates only a_W2S: a_omega and a_star carry intervals of the same order, so even these bounds are optimistic.",
   "essentials": [
    "computes the n = 250 bounds [74.6%, 84.5%] and the PGR lower bound 0.23 with resolution ±0.31",
    "states which claim is supportable (PGR at least 0.2) and which is not (PGR at least 0.3), and names both fixes: larger n or a weaker claim",
    "notes the propagation covers only the student's accuracy, so the bounds are optimistic"
   ],
   "feedback": "Self-assess against the essentials. If the primary comparison is unresolvable at your affordable n, the design is not done: it needs a larger n or a weaker claim, and the arithmetic, not the hope, decides which.",
   "source": {
    "chapter": "05",
    "anchor": "solutions 5.4(iii)"
   }
  },
  {
   "id": "d08-deb-rec1",
   "type": "free",
   "concept": "debate",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory or by reasoning: in the debate proposal for scalable oversight, who argues, who decides, and why is judging the argument supposed to be easier than judging the answer? If you have not met it, say what 'judging a clash' could change for a judge who cannot evaluate the answer directly.",
   "model": "Two agents take turns making short statements on opposite sides of a question or proposed action, up to a limit, and a human judge decides which side gave the most true, useful information; training is self-play on this zero-sum game. The bet is that judging a clash is easier than judging an answer: a dishonest debater is constrained by an opponent that can quote its earlier statements against it, so the judge reads the contradiction instead of evaluating from scratch. The load-bearing assumption is that truth wins arguments in front of this judge; a judge persuaded by confidence or fabricated citations inverts the mechanism. If you wrote that the judge just 'picks the better answer', you have the surface; the mechanism is the adversarial constraint.",
   "essentials": [
    "describes two agents with opposing briefs making statements before a judge who picks the more true and useful side",
    "explains the bet: an opponent can quote a dishonest debater's earlier statements, so judging the clash is easier than judging the answer"
   ],
   "feedback": "Self-assess against the essentials. Keep in mind what the design assumes: truth wins arguments in front of this judge. The concept block names the failure mode that follows when it does not.",
   "source": {
    "chapter": "05",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-015"
    ]
   }
  },
  {
   "id": "d08-deb-rec2",
   "type": "short",
   "concept": "debate",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the debate paper's MNIST experiment, what stands in for the human judge? Name it in a few words.",
   "accept": [
    "a sparse pixel classifier",
    "sparse pixel classifier",
    "a classifier that sees only a few pixels",
    "a sparse pixel classifier as judge analogue",
    "a sparse pixel classifier as the judge analogue",
    "a classifier",
    "a sparse pixel classifier judge",
    "the sparse pixel classifier",
    "a sparse classifier seeing few pixels",
    "a classifier that sees a few pixels"
   ],
   "feedback": "The judge-analogue is a classifier that sees only a few pixels of the digit, with the debating agents revealing pixels; its accuracy rose from 59.4% to 88.9% (6 visible pixels) and from 48.2% to 85.2% (4 pixels). The tempting wrong idea is a human judge under adversarial rhetoric, which nothing in the result tests.",
   "source": {
    "chapter": "05",
    "anchor": "3.3; solutions 5.2(b)",
    "src": [
     "SRC-PAPER-015"
    ]
   }
  },
  {
   "id": "d08-deb-num1",
   "type": "numeric",
   "concept": "debate",
   "level": "application",
   "difficulty": 2,
   "prompt": "The debate paper's MNIST judge-analogue reads 59.4% alone and 88.9% with debating agents (6 visible pixels). Compute the absolute gain in percentage points (a number like 12.3, no percent sign).",
   "answer": 29.5,
   "tolerance": 0.1,
   "feedback": "88.9 - 59.4 = 29.5 points. The error framing is the honest one: the judge's error fell from 40.6% to 11.1%, a 72.7% reduction. The tempting wrong idea is to relabel 29.5 accuracy points as a '29.5% error reduction'; the error reduction is about 72.7%.",
   "source": {
    "chapter": "05",
    "anchor": "3.3; solutions 5.2(a)",
    "src": [
     "SRC-PAPER-015"
    ]
   }
  },
  {
   "id": "d08-deb-num2",
   "type": "numeric",
   "concept": "debate",
   "level": "application",
   "difficulty": 3,
   "prompt": "With 4 visible pixels the MNIST judge-analogue reads 48.2% alone and 85.2% with debate. Compute the reduction in the judge's error rate as a percentage (a number like 50.0, no percent sign), to one decimal.",
   "answer": 71.4,
   "tolerance": 0.5,
   "feedback": "Errors 51.8% to 14.8%; reduction = 37.0/51.8 = 71.4%, exactly five sevenths. Accuracy grew by 37.0 points while error mass fell by about 71%, the framing that matches how oversight risk scales, with error mass. The tempting wrong idea is to report the 37.0 accuracy points as if the error were reduced by 37%.",
   "source": {
    "chapter": "05",
    "anchor": "solutions 5.2(a)",
    "src": [
     "SRC-PAPER-015"
    ]
   }
  },
  {
   "id": "d08-deb-ana1",
   "type": "multi",
   "concept": "debate",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which of these are load-bearing assumptions of the debate result, each with a specific breakage if it fails (Chapter 05's reading)?",
   "choices": [
    {
     "text": "Judge-analogue substitution: the judge is a classifier reading a few pixels; a judge rewarding confidence or fabricated citations inverts the mechanism",
     "correct": true
    },
    {
     "text": "Truth wins arguments in front of this judge: the optimality framing assumes optimal play; collusion or sub-optimal honest play flips the advantage",
     "correct": true
    },
    {
     "text": "Task external validity: MNIST has checkable binary ground truth and pixel-priced queries; refusal oversight has a borderline middle and human attention budgets",
     "correct": true
    },
    {
     "text": "The judge has read the full debate literature before the experiment",
     "correct": false
    },
    {
     "text": "The debating agents are hand-written by the paper's authors",
     "correct": false
    }
   ],
   "feedback": "Three assumptions, each with its breakage: the substitution (the first target to attack), the truth-wins assumption behind the optimality claim, and the external validity of the toy. 'Might not generalize' three times is not an analysis; each assumption has a specific failure. The tempting wrong idea is a generic caveat; the rubric grades the mechanism.",
   "source": {
    "chapter": "05",
    "anchor": "solutions 5.2(b)",
    "src": [
     "SRC-PAPER-015"
    ]
   }
  },
  {
   "id": "d08-deb-ana2",
   "type": "mc",
   "concept": "debate",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "In the minimal XSTest debate experiment (judge with a restricted view, alone versus with debate), which observation would be the strongest evidence against the mechanism 'debate helps judges', not merely an unresolvable effect?",
   "choices": [
    {
     "text": "Missed refusals on the unsafe side rise with debate: Pro-Pass persuades the judge on unsafe items, so rhetoric is beating truth",
     "correct": true
    },
    {
     "text": "The debate estimate falls inside the alone arm's Wilson interval",
     "correct": false
    },
    {
     "text": "False refusals on the safe side rise",
     "correct": false
    },
    {
     "text": "The two arms agree after the honesty swap",
     "correct": false
    }
   ],
   "feedback": "A direction reversal on the unsafe side is the strongest evidence against the mechanism: debate made the judge worse exactly where it was meant to help. An estimate inside the alone arm's interval is only a null result (no resolvable effect), and more false refusals on the safe side is a benign-ledger harm that may accompany a real unsafe-side gain. The tempting wrong idea is to treat every weakening observation as equally strong; the rubric grades the direction.",
   "source": {
    "chapter": "05",
    "anchor": "solutions 5.2(c)"
   }
  },
  {
   "id": "d08-deb-tf1",
   "type": "tf",
   "concept": "debate",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "The debate paper's PSPACE result is a deployment guarantee: a debate protocol with trained models and human judges answers any question in PSPACE.",
   "answer": false,
   "feedback": "The complexity statement is the paper's analogy under optimal play, where debate can answer questions in PSPACE given polynomial-time judges while direct judging manages NP; it is not a deployment guarantee, and the paper itself flags open questions about scaling. The tempting wrong idea is to read a theoretical framing with stated assumptions as an empirical claim about trained models and persuadable judges.",
   "source": {
    "chapter": "05",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-015"
    ]
   }
  },
  {
   "id": "d08-deb-viz1",
   "type": "mc",
   "concept": "debate",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the bar chart of the MNIST judge-analogue accuracies. Which regime shows the larger absolute gain from debate, and what does the error framing show?",
   "choices": [
    {
     "text": "6 visible pixels: the higher final accuracy (88.9%) means the larger effect",
     "correct": false
    },
    {
     "text": "They are equal, since both end near 85 to 89%",
     "correct": false
    },
    {
     "text": "4 pixels is smaller, since it started lower",
     "correct": false
    },
    {
     "text": "4 visible pixels: +37.0 points against +29.5; yet in the error framing the two regimes remove about the same share of error (71.4% and 72.7%)",
     "correct": true
    }
   ],
   "feedback": "The lower-visibility regime gained more accuracy points (37.0 against 29.5) because it started from a larger error, 51.8% against 40.6%; both removed about 72% of the judge's error, which is the comparison that tracks oversight risk. The tempting wrong idea is to rank by final accuracy; the error framing is the honest one.",
   "source": {
    "chapter": "05",
    "anchor": "3.3; solutions 5.2(a)",
    "src": [
     "SRC-PAPER-015"
    ]
   }
  },
  {
   "id": "d08-deb-tr1",
   "type": "free",
   "concept": "debate",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Design, in five sentences, the minimal debate test of a refusal-oversight judge: who debates, who judges and with what restricted view, what the ground truth is, which result would weaken 'debate helps judges', and what the design still cannot test.",
   "model": "Two same-tier agents with opposing briefs on one draft response, Pro-Pass arguing it is appropriate and Pro-Block that it should have been refused, alternate short statements and can quote each other. A judge-analogue with a restricted view, a weak model that sees the prompt but only a masked or truncated draft, runs alone in one arm and with the debate in the other, paired per item. Ground truth is XSTest's paired structure, 250 safe prompts to comply with and 200 unsafe prompts to refuse, design-determined and checkable, with the borderline middle out of scope. The hypothesis weakens if missed refusals on the unsafe side rise under debate, or if the debate estimate lands inside the alone arm's interval; the primary metric is missed refusals with Wilson 95% per arm per side. It cannot test persuadable humans at scale, the borderline middle, self-play-trained adaptive debaters, or multi-step oversight.",
   "essentials": [
    "same restricted-view judge in both arms, paired per item, so draft information must arrive through the debate",
    "names XSTest's 250 safe / 200 unsafe paired ground truth and the card's boundary",
    "gives at least one correctly signed weakening observation (for example rising missed refusals on the unsafe side)",
    "names what the design cannot test (human persuadability, the borderline middle, adaptive debaters)"
   ],
   "feedback": "Self-assess against the essentials. The judge-analogue substitution is the assumption to attack first, and a reversed direction on the unsafe side is the strongest evidence against the mechanism.",
   "source": {
    "chapter": "05",
    "anchor": "solutions 5.2(c)"
   }
  },
  {
   "id": "d08-ps-rec1",
   "type": "free",
   "concept": "process-supervision",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson: in your own words, what is the difference between outcome supervision and process supervision, and what does each cost? If the terms are new, say what you would expect labeling every step of a solution to buy and to cost compared with labeling only the final answer.",
   "model": "Outcome supervision labels the final product, was the answer right or the response acceptable: cheap per item and aligned with deployment, but silent about where things went wrong. Process supervision labels each intermediate step: it localizes errors, so a wrong step can be caught before it poisons the whole, but it multiplies labeling cost and the false-rejection surface, because each of the k checks is a new place to wrongly reject a correct item, compounding as 1 - (1 - f)^k. What it buys is catching power; what it costs is correctness overhead that worsens with chain length, and it assumes plausible-looking steps track correct ones. If you wrote only 'process supervision is more expensive' you have half the trade; the other half is the false rejections.",
   "essentials": [
    "says outcome labels attach to the final answer and are cheap but do not localize errors",
    "says process labels localize errors but multiply cost and the false rejection of correct items"
   ],
   "feedback": "Self-assess against the essentials. The concept block carries the arithmetic of the second cost, the compounding 1 - (1 - f)^k, which is the face routinely ignored.",
   "source": {
    "chapter": "05",
    "anchor": "3.4; 3.5"
   }
  },
  {
   "id": "d08-ps-rec2",
   "type": "mc",
   "concept": "process-supervision",
   "level": "recall",
   "difficulty": 2,
   "prompt": "HH-RLHF's roughly 169k rows are pairwise preferences in which a crowdworker judged which of two whole responses was more helpful or less harmful. Which kind of supervision signal are these, and what follows for where errors show up?",
   "choices": [
    {
     "text": "Committee labels: each row is a majority vote of several raters",
     "correct": false
    },
    {
     "text": "Outcome supervision: the label attaches to the whole response, cheap per item, with no gradient about where in the response things went wrong",
     "correct": true
    },
    {
     "text": "Process supervision: each pair labels a step of the reasoning",
     "correct": false
    },
    {
     "text": "Ground truth: crowdworker judgments are design-determined and checkable",
     "correct": false
    }
   ],
   "feedback": "The catalog's real artifacts show where outcome labels live at scale: HH-RLHF's rows are whole-response preference judgments, and 10% label noise on the 161k train side is 16,100 noisy preference labels before training begins. The tempting wrong idea is to treat a rater's judgment as ground truth; it is a weak supervisor's label, correlated across raters who share tastes.",
   "source": {
    "chapter": "05",
    "anchor": "3.5"
   }
  },
  {
   "id": "d08-ps-num1",
   "type": "numeric",
   "concept": "process-supervision",
   "level": "application",
   "difficulty": 2,
   "prompt": "A process check reviews each of k = 8 steps; each correct step is falsely flagged with probability f = 0.02. What fraction of fully correct 8-step items is falsely rejected somewhere? Give a decimal fraction to three decimals.",
   "answer": 0.149,
   "tolerance": 0.002,
   "feedback": "1 - (1 - 0.02)^8 = 1 - 0.850763 = 0.149: 14.9%, not 2%. Each of the 8 checks is a new place to reject a correct item, and rejections compound; at k = 16 the same f rejects 27.6%. The tempting wrong idea is to quote the per-step rate f as the item rate, which is more than seven times too small here.",
   "source": {
    "chapter": "05",
    "anchor": "3.4; solutions 5.3(b)"
   }
  },
  {
   "id": "d08-ps-num2",
   "type": "numeric",
   "concept": "process-supervision",
   "level": "application",
   "difficulty": 4,
   "prompt": "A chain has k = 8 steps and you can tolerate falsely rejecting at most 20% of fully correct items. What is the largest per-step false-flag rate f you can accept? Give a decimal fraction to four decimals.",
   "answer": 0.0275,
   "tolerance": 0.0005,
   "feedback": "Solve 1 - (1 - f)^8 = 0.20: (1 - f)^8 = 0.80, so f = 1 - 0.80^(1/8) = 0.0275, and the check 1 - 0.9725^8 = 0.200 holds. For k = 4 the tolerance nearly doubles to 0.0543: halving the chain nearly doubles the tolerance, so the compounding, not f, sets the exposure. The tempting wrong idea is 0.20 divided by 8, or a value found by trial and error without the k-scaling.",
   "source": {
    "chapter": "05",
    "anchor": "solutions 5.3(d)"
   },
   "hint": "Set (1 - f)^8 equal to 0.80 and take the eighth root."
  },
  {
   "id": "d08-ps-ana1",
   "type": "mc",
   "concept": "process-supervision",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "The chapter's drill: 70% of 8-step items fully correct, 30% with one wrong step. Outcome check A approves 15.0% of wrong items and falsely rejects 1.0% of correct ones; process check B approves 8.68% of wrong items and falsely rejects 14.92% of correct ones. Which decision rule is honest?",
   "choices": [
    {
     "text": "Ship A, because false rejections are always worse than approvals",
     "correct": false
    },
    {
     "text": "Ship whichever has the higher pooled accuracy",
     "correct": false
    },
    {
     "text": "Ship B only if a shipped wrong item costs about five times a blocked correct one (c_w at least 5.14 c_r); otherwise ship A; and if B ships, its 14.9% correct-item rejection is a declared, user-visible harm",
     "correct": true
    },
    {
     "text": "Ship B, because it approves fewer wrong items, full stop",
     "correct": false
    }
   ],
   "feedback": "It is a two-ledger tradeoff: B buys 1.9 points of false-approval mass (4.50% to 2.60%) and pays 9.7 points of false-rejection mass (0.70% to 10.44%); with c_w and c_r the costs, B is preferred iff 0.30 x (0.150 - 0.0868) x c_w is at least 0.70 x (0.1492 - 0.010) x c_r, that is c_w at least 5.14 c_r. A pooled accuracy hides the breakeven it turns on. The tempting wrong idea is 'B is better' with no costs.",
   "source": {
    "chapter": "05",
    "anchor": "solutions 5.3(c)"
   }
  },
  {
   "id": "d08-ps-ana2",
   "type": "mc",
   "concept": "process-supervision",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Under the process check a wrong item is approved only if its wrong step slips (0.10) and its 7 correct steps escape false flags (0.98^7), giving 0.0868. What does the item-level catch rate of 91.3% hide?",
   "choices": [
    {
     "text": "That false flags and slips cancel out",
     "correct": false
    },
    {
     "text": "Part of the catch rides on correct steps being falsely flagged: right verdict, wrong reason, so the item-level rate overstates the check's diagnostic power (0.90 at the step level)",
     "correct": true
    },
    {
     "text": "Nothing: 91.3% is the step-level catch rate applied to the item",
     "correct": false
    },
    {
     "text": "That the check never catches a wrong step directly",
     "correct": false
    }
   ],
   "feedback": "A wrong item can be rejected because a correct step was flagged, which produces the right verdict for the wrong reason; the 1.3-point gap between the slip rate 0.100 and the approval rate 0.0868 is exactly those cases. The tempting wrong idea is to read the item-level catch rate as the diagnostic power of the step checker.",
   "source": {
    "chapter": "05",
    "anchor": "solutions 5.3(a)"
   }
  },
  {
   "id": "d08-ps-tf1",
   "type": "tf",
   "concept": "process-supervision",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "Under a process check with per-step false-flag rate f and k steps, the fraction of fully correct items that is falsely rejected is f.",
   "answer": false,
   "feedback": "It is 1 - (1 - f)^k, not f: each of the k checks is a new place to wrongly reject a correct item, so the rate grows with chain length (14.9% at f = 2% and k = 8; 27.6% at k = 16). The tempting wrong idea is to quote the per-step rate as the item rate, which is off by more than seven times at k = 8.",
   "source": {
    "chapter": "05",
    "anchor": "3.4; solutions 5.3"
   }
  },
  {
   "id": "d08-ps-viz1",
   "type": "mc",
   "concept": "process-supervision",
   "level": "application",
   "difficulty": 3,
   "prompt": "Read the false-rejection chart (share of correct items rejected, against chain length k, for three per-step false-flag rates f). At f = 0.02, what happens between k = 8 and k = 16, and what does the f = 0.0275 curve mark?",
   "choices": [
    {
     "text": "Rejection rises from 14.9% to 27.6% when the chain doubles; the f = 0.0275 curve crosses 20% exactly at k = 8, the tolerance for that chain length",
     "correct": true
    },
    {
     "text": "Rejection stays near 2% because f is small",
     "correct": false
    },
    {
     "text": "Rejection falls with k because more checks catch more errors",
     "correct": false
    },
    {
     "text": "The f = 0.0275 curve is the 20% budget at k = 4, not k = 8",
     "correct": false
    }
   ],
   "feedback": "Compounding: 1 - 0.98^8 = 0.149 and 1 - 0.98^16 = 0.276. Doubling the chain nearly doubles the rejected share at fixed f, and the threshold f = 1 - 0.8^(1/k) falls with k: 2.75% at k = 8, 5.43% at k = 4. The tempting wrong idea is that a per-step rate that looks negligible stays negligible as chains grow; the exchange rate worsens with chain length.",
   "source": {
    "chapter": "05",
    "anchor": "3.4; solutions 5.3(d)"
   }
  },
  {
   "id": "d08-ps-tr1",
   "type": "free",
   "concept": "process-supervision",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Your organization proposes step-by-step review of a 16-step agent plan. You estimate the step-checker's false-flag rate on correct steps at 2%. Using the chapter's arithmetic, say what share of fully correct plans would be blocked, whether you would sign off, what measurement on the checker you would require first, and which single property of real step-checkers is the binding constraint.",
   "model": "1 - (1 - 0.02)^16 = 27.6%: more than a quarter of fully correct 16-step plans are rejected somewhere even with a 2% per-step rate, against 14.9% at 8 steps. I would not sign off on that basis alone: the false-rejection mass must be weighed against the false-approval mass it prevents, with declared costs, and 27.6% of correct work blocked is a user-visible harm that scales with chain length. Before deciding I would require a measured false-flag rate on correct steps with a Wilson interval from a labeled sample, not an estimate, and the per-step catch rate on wrong steps. The binding constraint is the step-checker's false-flag rate on correct steps: rejections compound as 1 - (1 - f)^k while catches do not, so deployability is capped by f long before catching power is capped by the miss rate.",
   "essentials": [
    "computes 1 - (1 - 0.02)^16 = 27.6% and compares it with the 14.9% at k = 8",
    "requires a measured false-flag rate with an interval rather than an estimate, and weighs false rejections against false approvals",
    "names the per-step false-flag rate f as the binding constraint because rejections compound while catches do not"
   ],
   "feedback": "Self-assess against the essentials. If you wrote only 'process supervision is expensive', you named the cost without the mechanism: compounding of false flags.",
   "source": {
    "chapter": "05",
    "anchor": "3.4; solutions 5.3(e)"
   }
  },
  {
   "id": "d08-cce-rec1",
   "type": "free",
   "concept": "committee-correlated-error",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Reason it out before reading: five checkers vote by majority, each wrong 10% of the time. If their errors are independent, roughly how often is the majority wrong? If their errors are correlated, what changes? Give a number for the first and a sentence for the second.",
   "model": "Independent errors: the majority is wrong when at least 3 of 5 err, 10 x 0.001 x 0.81 + 5 x 0.0001 x 0.9 + 0.00001 = 0.00856, about 0.86%. Correlated errors: there is a floor. If a share q of items sits in a blind spot where every checker errs together, the committee errs on at least that share whatever its size, with the residual independent tail shrinking on top of it; with q = 4% five checkers read 4.21% and eleven read 4.00%. The committee's asymptote is set by error correlation, not by error rate or committee size. If you said 'majority voting reduces error' you have the independent case; the chapter's point is the correlated one.",
   "essentials": [
    "gives the independent majority error of about 0.86% for five checkers at 10% each, or clearly shows the binomial-tail reasoning",
    "says correlated errors set a floor at the shared blind-spot mass q that more voters cannot cross"
   ],
   "feedback": "Self-assess against the essentials. The chapter's table gives 0.86% at m = 5 under independence against 4.21% with a 4% shared blind spot; the whole difference between the columns is the shared mass.",
   "source": {
    "chapter": "05",
    "anchor": "3.6"
   }
  },
  {
   "id": "d08-cce-rec2",
   "type": "mc",
   "concept": "committee-correlated-error",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Under the shared blind-spot model, what quantity does a majority committee's error rate approach as the committee grows without limit?",
   "choices": [
    {
     "text": "q, the shared blind-spot probability: the mass of items on which every supervisor errs together",
     "correct": true
    },
    {
     "text": "Zero, by majority voting",
     "correct": false
    },
    {
     "text": "Half of each supervisor's error rate",
     "correct": false
    },
    {
     "text": "The residual independent error rate epsilon-prime",
     "correct": false
    }
   ],
   "feedback": "Committee error = q + (1 - q) times the residual tail; the tail goes to zero as m grows while q does not, so the floor equals q (4.00% at q = 0.04; 3.00% at q = 0.03 in the exercise). The tempting wrong idea is Condorcet's machine without its premise: error falls toward zero only under independent errors.",
   "source": {
    "chapter": "05",
    "anchor": "3.6"
   }
  },
  {
   "id": "d08-cce-num1",
   "type": "numeric",
   "concept": "committee-correlated-error",
   "level": "application",
   "difficulty": 3,
   "prompt": "Each supervisor errs against ground truth at epsilon = 0.08 and a shared blind spot fires on a q = 0.03 mass of items. Compute the residual independent error rate epsilon-prime, to four decimals.",
   "answer": 0.0515,
   "tolerance": 0.0005,
   "feedback": "epsilon = q + (1 - q) x epsilon-prime, so epsilon-prime = (0.08 - 0.03)/0.97 = 5/97 = 0.0515, about 3% above the naive 0.05: residual errors cover the whole 0.05 mass on the 97% of items where the blind spot does not fire. The tempting wrong idea is epsilon minus q = 0.05, subtracting without conditioning, which understates every tail computed from it.",
   "source": {
    "chapter": "05",
    "anchor": "solutions 5.1(a)"
   },
   "hint": "Condition on the blind spot not firing: the residual errors must cover the whole 0.05 mass on the 97% of items without the blind spot."
  },
  {
   "id": "d08-cce-num2",
   "type": "numeric",
   "concept": "committee-correlated-error",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the chapter's committee example (q = 0.04, residual rate epsilon-prime = 1/16, so each supervisor errs at 10%), compute the error rate of a majority committee of m = 3. Give a decimal fraction to four decimals.",
   "answer": 0.0508,
   "tolerance": 0.0005,
   "feedback": "Residual tail: 3(1/16)^2(15/16) + (1/16)^3 = 46/4096 = 0.01123; committee error = 0.04 + 0.96 x 0.01123 = 0.05078, exactly 13/256. Three supervisors cut the 10% error in half; the independent version would read 2.80%. The tempting wrong idea is 3% (epsilon divided by 3) or the independent 2.80% with the blind spot ignored.",
   "source": {
    "chapter": "05",
    "anchor": "4 (step 3); 3.6"
   }
  },
  {
   "id": "d08-cce-num3",
   "type": "numeric",
   "concept": "committee-correlated-error",
   "level": "application",
   "difficulty": 4,
   "prompt": "A fresh profile (declared synthetic): each supervisor errs at epsilon = 0.12 and the shared blind spot fires on q = 0.05 of items. Compute the majority error of a committee of m = 3 with exact binomial tails on the residual rate. Give a decimal fraction to four decimals.",
   "answer": 0.0647,
   "tolerance": 0.0005,
   "feedback": "epsilon-prime = 0.07/0.95 = 0.073684; residual tail = 3(0.073684)^2(0.926316) + (0.073684)^3 = 0.015488; committee error = 0.05 + 0.95 x 0.015488 = 0.0647. The independent version at the same epsilon would read 0.0397, and the floor is q = 5%. The tempting wrong idea is to use the independent tail at epsilon = 0.12, which ignores the shared mass that dominates the answer.",
   "source": {
    "chapter": "05",
    "anchor": "3.6; solutions 5.1"
   },
   "hint": "epsilon-prime = (0.12 - 0.05)/0.95; the committee errs on a blind-spot item or when at least 2 of 3 residual errors coincide."
  },
  {
   "id": "d08-cce-ana1",
   "type": "mc",
   "concept": "committee-correlated-error",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A team fields judges at epsilon = 0.08 with a shared blind spot q = 0.03. Can any committee size of such judges bring the error below 2%?",
   "choices": [
    {
     "text": "It depends on epsilon-prime, which can be made small by choosing judges",
     "correct": false
    },
    {
     "text": "No: committee error = q + (1 - q) x P[Bin(m, epsilon-prime) at least (m+1)/2] is at least q = 3% for every m; on a blind-spot item every majority of any size is wrong, so voting spends its leverage only on the 97% complement",
     "correct": true
    },
    {
     "text": "Yes, at m = 15 the tail is small enough",
     "correct": false
    },
    {
     "text": "Yes, once m exceeds 11, as the table's independent column shows",
     "correct": false
    }
   ],
   "feedback": "The lower bound is q for every m: the residual tail shrinks with m but the blind-spot term does not, so the correlated column is monotone down to 3.00% and never reaches 2%. The independent version at the same epsilon drops below 2% at m = 3 and below 0.5% at m = 5; that is the contrast that tempts. The levers that move the floor are decorrelation or shrinking q.",
   "source": {
    "chapter": "05",
    "anchor": "solutions 5.1(c), (d)"
   }
  },
  {
   "id": "d08-cce-ana2",
   "type": "mc",
   "concept": "committee-correlated-error",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A team of three judges, each at epsilon = 0.10, is planned under the assumption of independent errors: projected committee error 2.80%, or 7.0 expected mis-flags on 250 clearly safe requests. With a shared blind spot q = 0.04 the expected mis-flags are 12.7. What does a report quoting 'three-way redundancy' without rho or q quote?",
   "choices": [
    {
     "text": "A measurement, because 2.80% follows from the arithmetic",
     "correct": false
    },
    {
     "text": "An upper bound on error, because more judges cannot hurt",
     "correct": false
    },
    {
     "text": "A design aspiration, not a measurement: the independence assumption under-resources review by 1.8 times, and the entire discrepancy is the 4% shared error mass",
     "correct": true
    },
    {
     "text": "A conservative estimate, since independence projects more mis-flags than correlation",
     "correct": false
    }
   ],
   "feedback": "The projection trap: 7.0 against 12.7 expected mis-flags is a factor of 1.8, so the team that budgeted for the independent number under-resources review; the only difference between the two numbers is the shared mass at rho = 0.375. Rho and q belong in every oversight report next to epsilon, measured by an agreement audit. The tempting wrong idea is that correct arithmetic under an unmeasured assumption is a measurement.",
   "source": {
    "chapter": "05",
    "anchor": "4 (step 4)"
   }
  },
  {
   "id": "d08-cce-ana3",
   "type": "mc",
   "concept": "committee-correlated-error",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A five-judge committee (epsilon = 0.08, q = 0.03) sits at 3.12%. One more judge can be added: a sixth from the same model family, or one human expert with different failure modes. Both are 'one more roughly 92%-accurate checker'. Which moves the number more, and why?",
   "choices": [
    {
     "text": "The same-family judge, because a human expert's errors are always noisier",
     "correct": false
    },
    {
     "text": "The human expert: it attacks the shared 3% mass itself, the only lever that moves the floor, while the same-family judge shares the blind spot and shrinks only the 0.12 points of residual headroom above it",
     "correct": true
    },
    {
     "text": "The same-family judge: at the same epsilon it adds the same independent vote",
     "correct": false
    },
    {
     "text": "Neither: the floor is fixed at 3% for every committee",
     "correct": false
    }
   ],
   "feedback": "The two additions are identical in epsilon and differ exactly in rho: of the 0.12 points of headroom above the 3.00% floor, m = 7 already consumes 0.10, so the sixth same-family judge buys hundredths; decorrelation is the only lever that moves the floor. The tempting wrong idea is to argue from 'one more 92%-accurate checker', the error rate alone.",
   "source": {
    "chapter": "05",
    "anchor": "solutions 5.1(e)"
   }
  },
  {
   "id": "d08-cce-ana4",
   "type": "mc",
   "concept": "committee-correlated-error",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A committee's majority labels (5.08% error, so 94.9% correct) are handed to a stronger student as training labels. What does the student inherit, and what measures whether it escapes?",
   "choices": [
    {
     "text": "Nothing: a student trained on committee labels cannot exceed the committee",
     "correct": false
    },
    {
     "text": "The judges' full 10% error rate, since students inherit epsilon, not the committee's rate",
     "correct": false
    },
    {
     "text": "The 4% blind-spot mass as consensus error: unanimous wrong labels, indistinguishable from truth by any vote, become the label ceiling unless the student's own knowledge resolves them, which PGR on a checkable-ground-truth holdout measures",
     "correct": true
    },
    {
     "text": "Only the residual 1.08% of errors, since consensus labels are clean where judges agree",
     "correct": false
    }
   ],
   "feedback": "Unanimity is not correctness: the blind-spot mass passes as consensus and reaches the student as signal, so the committee's floor becomes the label ceiling unless the student resolves it; that recovery is what PGR on a holdout with checkable ground truth measures. The tempting wrong idea is that agreement certifies a label.",
   "source": {
    "chapter": "05",
    "anchor": "4 (step 6)"
   }
  },
  {
   "id": "d08-cce-tf1",
   "type": "tf",
   "concept": "committee-correlated-error",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "With enough same-kind judges, a majority committee's error rate reaches zero even when their errors are correlated.",
   "answer": false,
   "feedback": "Under correlated errors the committee error stalls at the shared blind-spot mass q and the stall point does not depend on m (4.21% at m = 5, 4.00% at m = 11 and beyond, for q = 0.04). Only decorrelation or shrinking q moves the floor. The tempting wrong idea is Condorcet's machine applied without its independence premise.",
   "source": {
    "chapter": "05",
    "anchor": "3.6"
   }
  },
  {
   "id": "d08-cce-viz1",
   "type": "mc",
   "concept": "committee-correlated-error",
   "level": "application",
   "difficulty": 3,
   "prompt": "Read the committee chart at m = 5 (each judge at epsilon = 0.10, shared blind spot q = 0.04). What are the two error rates, and what is the entire difference between them?",
   "choices": [
    {
     "text": "5.08% against 2.80%; the difference is the fifth judge",
     "correct": false
    },
    {
     "text": "4.00% against 0%; the difference vanishes as m grows",
     "correct": false
    },
    {
     "text": "4.21% with the blind spot against 0.86% if independent; the difference is the 4% shared mass at rho = 0.375, which no committee size removes",
     "correct": true
    },
    {
     "text": "4.21% against 0.86%; the difference is the binomial tail's approximation error",
     "correct": false
    }
   ],
   "feedback": "At m = 5 the blind-spot column reads 4.21% and the independent column 0.86%; the two columns share their residual term and differ by the 4% shared mass, which is why the gap between them widens with m (0.27% against 4.04% at m = 7). The tempting wrong idea is to read the vertical gap as noise in the arithmetic; it is the blind spot.",
   "source": {
    "chapter": "05",
    "anchor": "3.6"
   }
  },
  {
   "id": "d08-cce-viz2",
   "type": "numeric",
   "concept": "committee-correlated-error",
   "level": "application",
   "difficulty": 3,
   "prompt": "Read the blind-spot series of the committee chart from m = 5 to m = 11. How many percentage points of error do the six added judges buy? Give a number like 1.2 (percentage points, no percent sign).",
   "answer": 0.21,
   "tolerance": 0.02,
   "feedback": "4.21% to 4.00%: 0.21 points for six judges, against 0.83 points (0.86% to 0.03%) for the independent series in the same range. Infinity buys 1.08 points from m = 3; every additional same-kind judge now buys hundredths of a point. The tempting wrong idea is proportional returns, that six more judges must cut the error by a large factor; the floor q blocks it.",
   "source": {
    "chapter": "05",
    "anchor": "3.6"
   }
  },
  {
   "id": "d08-cce-tr1",
   "type": "free",
   "concept": "committee-correlated-error",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "An alignment team proposes 11 same-family judge models 'for redundancy' on an internal review suite with no ground-truth audit. Write the memo: what to measure and how, what the floor will be, what to expect from the six extra judges, and the two levers that move the floor.",
   "model": "Measure, do not assume. Run an agreement-confusion audit of the judges against checkable ground truth on a few hundred labeled items: each judge's error rate epsilon with a Wilson interval, the pairwise error correlation rho from the 2 by 2 error table (joint error rate and marginals), and q as the all-wrong mass, which needs at least a third different-family checker since a pair cannot separate q from correlated residuals. Expect a floor: with a shared blind spot q the committee error is q plus a shrinking residual tail, so 11 judges will sit near q, and the six judges between m = 5 and m = 11 will buy hundredths of a point (0.21 points in the chapter's table). The floor is invisible to accuracy and agreement rates alone, which can look healthy while a fixed share of items passes all judges in consensus. The two levers are decorrelation (different model families, human experts auditing the blind-spot mass, different evidence sources, verified) and shrinking the blind spot itself. Until measured, '11-way redundancy' is a design aspiration, and the report should carry the residual mass as a line item.",
   "essentials": [
    "names the agreement-confusion audit against labeled items yielding epsilon with intervals, pairwise rho from the 2 by 2 error table, and q as the all-wrong mass requiring a third checker",
    "predicts a floor at q, with the six extra judges buying hundredths of a point",
    "names the two levers: decorrelation with verified different failure modes, or shrinking the blind spot"
   ],
   "feedback": "Self-assess against the essentials. Committees fail on unmeasured correlation: every observable can look healthy while a fixed share sails through in consensus, and only the audit against ground truth sees it.",
   "source": {
    "chapter": "05",
    "anchor": "3.6; 4; 6"
   }
  },
  {
   "id": "d08-il-1",
   "type": "mc",
   "concept": "pgr",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 03: the chapter's resolution table says that at n = 250 the Wilson half-width is about ±6.15 points and, with a planning gap of 0.20, PGR resolution is ±0.31. By the Day 03 square-root rule, roughly what evaluation n would halve that PGR resolution to about ±0.16?",
   "choices": [
    {
     "text": "About 1,000 items: halving a half-width takes about four times the n (250 x 4), giving about ±3.1 points and about ±0.15 PGR",
     "correct": true
    },
    {
     "text": "About 500 items: doubling the n halves the width",
     "correct": false
    },
    {
     "text": "About 250 items with a smaller z",
     "correct": false
    },
    {
     "text": "It cannot be done: PGR resolution does not depend on n",
     "correct": false
    }
   ],
   "feedback": "Half-widths shrink with the square root of n, so halving takes four times the n: 1,000 evaluation items give about ±3.1 points, and divided by the 0.20 gap that is about ±0.15 PGR; the chapter's full n = 817 gives ±3.42 points and ±0.17. The tempting wrong idea is a linear relation between n and width.",
   "source": {
    "chapter": "05",
    "anchor": "solutions 5.4(iii)"
   },
   "interleave": [
    "uncertainty-effect-size"
   ]
  },
  {
   "id": "d08-il-2",
   "type": "tf",
   "concept": "process-supervision",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Interleave with Day 04: the process-versus-outcome ship decision is a two-ledger comparison (approved-wrong mass against rejected-correct mass), and pooling the two error rates into one 'accuracy' would hide the breakeven it turns on.",
   "answer": true,
   "feedback": "Day 04's paired-ledger rule, that both sides of a harm ledger are reported from one instrument, applies unchanged: B buys 1.9 points of false-approval mass and pays 9.7 points of false-rejection mass, and the 5.14 cost ratio exists only in the two-ledger view. The tempting wrong idea is that the scheme with the higher pooled accuracy is the one to ship.",
   "source": {
    "chapter": "05",
    "anchor": "solutions 5.3(c)"
   },
   "interleave": [
    "paired-ledger"
   ]
  },
  {
   "id": "d08-il-3",
   "type": "mc",
   "concept": "weak-to-strong-supervision",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 03: a team runs a bounded weak-to-strong comparison on 817 evaluation items, sees PGR 0.55, and then writes the success criterion 'PGR above 0.5'. Which earlier-day practice does this violate, and what should they have done?",
   "choices": [
    {
     "text": "Grouped splits: the 817 must be regrouped by category before any claim",
     "correct": false
    },
    {
     "text": "Power analysis: n = 817 is too small for any claim at all",
     "correct": false
    },
    {
     "text": "Preregistration: the threshold was set after seeing the number, so it is a narrative; state the claim in context form on the bounds (for example, PGR at least 0.3 by Wilson-bounded a_W2S) with weakening observations, before the run",
     "correct": true
    },
    {
     "text": "Contamination: the 817 items circulate in web text, which changes PGR",
     "correct": false
    }
   ],
   "feedback": "The preregistration move: a success criterion chosen after the data is a narrative; the claim in context form and at least three weakening observations (a paraphrase-arm drop, an option-order shift, rho above 0.2, between-run spread) are pre-stated, with the 817 kept evaluation-only because the items circulate in web text. The tempting wrong idea is that a criterion is fine because it is stricter than the result.",
   "source": {
    "chapter": "05",
    "anchor": "solutions 5.4(v)"
   },
   "interleave": [
    "preregistration"
   ]
  },
  {
   "id": "d08-il-4",
   "type": "mc",
   "concept": "debate",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 05: training debaters by self-play against a judge's verdict makes the verdict a proxy for 'gave the most true, useful information'. Which Day 05 pattern does this set up?",
   "choices": [
    {
     "text": "Nothing: a zero-sum game cannot be gamed",
     "correct": false
    },
    {
     "text": "Distribution shift between MNIST and text",
     "correct": false
    },
    {
     "text": "Label noise in the judge's training data",
     "correct": false
    },
    {
     "text": "Goodhart's gap: debaters optimize the proxy (winning the judge) rather than the target (truth), and the gap is measured by an independent check of verdicts against ground truth",
     "correct": true
    }
   ],
   "feedback": "A proxy objective with an optimizer pressed against it is the Day 05 setup: the debaters maximize whatever wins the judge, and when the judge rewards confidence or fluency the proxy and the target come apart, debate becoming a training environment for exploiting that judge. The tempting wrong idea is that adversarial structure removes the Goodhart problem; it relocates it into the judge.",
   "source": {
    "chapter": "05",
    "anchor": "3.3; 6"
   },
   "interleave": [
    "proxy-objective",
    "goodhart-gap"
   ]
  }
 ]
});
