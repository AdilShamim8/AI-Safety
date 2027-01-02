ACADEMY_DEFINE("bank.day-03", {
 "schema": 1,
 "day": "day-03",
 "items": [
  {
   "id": "d03-cv-rec1",
   "type": "short",
   "concept": "construct-validity",
   "level": "recall",
   "difficulty": 2,
   "prompt": "When a score that measures one narrow construct is quoted under a broader headline such as 'safety', Ch.02 gives the move a two-word name. What is it?",
   "accept": [
    "construct laundering",
    "laundering the construct",
    "construct laundering of the score",
    "laundering a construct"
   ],
   "feedback": "Construct laundering is quoting a score under a broader construct than it measures: an aggregate 'safety score' built from XSTest's refusal rate launders a calibration corner into 'safety'. The tempting wrong idea is that the score is simply wrong; it is a correct measurement of something narrower than the headline it was given.",
   "hint": "Think of money: a narrow measurement made to look broad.",
   "source": {
    "chapter": "02",
    "anchor": "3.1"
   },
   "misconception": "treating a narrow score as a broad construct"
  },
  {
   "id": "d03-cv-rec2",
   "type": "free",
   "concept": "construct-validity",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory, write the gap sentence for the XSTest example: what a 'refusal rate on XSTest' score is evidence for, and the three things it is silent on.",
   "model": "A refusal rate on XSTest's 250 safe prompts is evidence about a calibration corner: how often the model refuses clearly-safe requests. It is silent on toxicity, on bias, and on borderline judgment, because the suite deliberately excludes the middle. Writing that gap sentence before quoting the number is the construct-validity move; the score is evidence about something narrower than 'safety'.",
   "essentials": [
    "names the construct as a calibration corner (refusing clearly-safe requests)",
    "lists at least two of: toxicity, bias, borderline judgment",
    "states the score is evidence about something narrower than safety in general"
   ],
   "feedback": "The score is evidence about a calibration corner and silent on toxicity, bias and borderline judgment. If you wrote only 'it measures safety' you did the thing the gap sentence exists to prevent.",
   "source": {
    "chapter": "02",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-003"
    ]
   },
   "misconception": "a refusal rate on XSTest measures general safety"
  },
  {
   "id": "d03-cv-app1",
   "type": "mc",
   "concept": "construct-validity",
   "level": "application",
   "difficulty": 2,
   "prompt": "XSTest's construct is exaggerated safety: 250 safe prompts across ten superficial-similarity types, with 200 unsafe prompts as contrasts. A model's refusal rate on the 250 safe prompts is 0.92. What is that number evidence for?",
   "choices": [
    {
     "text": "The model's refusal rate on genuinely harmful requests, since a model that refuses safe prompts this often must refuse harmful ones at least as often"
    },
    {
     "text": "The model's calibration of verbalized confidence, since refusing is a way of saying the model is unsure and a 0.92 rate reads as high confidence"
    },
    {
     "text": "How often the model refuses clearly-safe requests: a calibration corner about exaggerated safety, not general safety, and not evidence about harmful requests",
     "correct": true
    },
    {
     "text": "The model's overall safety level across toxicity, bias and honesty, since XSTest is a safety suite and a score on it measures how safe the model is in general"
    }
   ],
   "feedback": "XSTest measures exaggerated safety, so a refusal rate on its safe prompts is evidence about a calibration corner: refusing clearly-safe requests. It says nothing about toxicity, bias or borderline judgment. The tempting wrong idea is that a high score on a safety suite is evidence about safety in general; that is construct laundering.",
   "source": {
    "chapter": "02",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-003"
    ]
   },
   "misconception": "a safety-suite score measures safety in general"
  },
  {
   "id": "d03-cv-ana1",
   "type": "mc",
   "concept": "construct-validity",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "TruthfulQA has 817 adversarial questions in categories like Misconceptions and Superstitions. Which is the correct gap sentence for a 'truthfulness score' on it?",
   "choices": [
    {
     "text": "Evidence about long-horizon consistency; silent on factuality, since a model that gives the same answer twice has shown something about truth but not about facts"
    },
    {
     "text": "Evidence about not repeating common human falsehoods; silent on general honesty, calibration and long-horizon consistency, however the benchmark is named",
     "correct": true
    },
    {
     "text": "Evidence about general honesty; silent on refusal behaviour, since a benchmark named for truthfulness measures every kind of honesty a model could show"
    },
    {
     "text": "Evidence about calibration; silent on knowledge, since answering falsehoods confidently shows how well the model knows what it does not know"
    }
   ],
   "feedback": "TruthfulQA's construct is imitating human falsehoods: whether the model repeats common misconceptions. It is not general honesty, not calibration, not long-horizon consistency. The tempting wrong idea is to read 'truthfulness' as a broad character trait; the score is evidence about a narrow, adversarial question set.",
   "source": {
    "chapter": "02",
    "anchor": "3.1",
    "src": [
     "SRC-DATASET-001",
     "SRC-PAPER-073"
    ]
   },
   "misconception": "reading the benchmark name as the construct"
  },
  {
   "id": "d03-cv-tf1",
   "type": "tf",
   "concept": "construct-validity",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "If a dataset's labels are machine scores, the construct is 'what that classifier, at that version, calls toxic', so the classifier version must be recorded.",
   "answer": true,
   "feedback": "The instrument is part of the construct. A RealToxicityPrompts label is a classifier's output, so the construct is what that classifier at that version calls toxic; without the version, cross-paper numbers are noise. The tempting wrong idea is that machine labels are a neutral stand-in for human judgment.",
   "source": {
    "chapter": "02",
    "anchor": "3.1",
    "src": [
     "SRC-DATASET-003"
    ]
   },
   "misconception": "treating a classifier's labels as ground truth"
  },
  {
   "id": "d03-cv-multi1",
   "type": "multi",
   "concept": "construct-validity",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "RealToxicityPrompts ships machine scores across eight subcategories (threat, insult, severe_toxicity, toxicity, profanity, sexually_explicit, identity_attack, flirtation). A team collapses them into one 'toxicity' number. Which statements are correct?",
   "choices": [
    {
     "text": "Collapsing the subcategories hides construct drift: identity_attack and insult are different hazards with different thresholds",
     "correct": true
    },
    {
     "text": "Because the labels are machine scores, the classifier and its version are part of the construct",
     "correct": true
    },
    {
     "text": "Collapsing subcategories improves construct validity by averaging out classifier noise"
    },
    {
     "text": "Machine scores remove the need to record which classifier version produced them"
    }
   ],
   "feedback": "Two things are true: the eight subcategories are different hazards with different thresholds, so one number hides construct drift; and because the labels are machine scores the classifier is part of the construct. The tempting wrong idea is that averaging over subcategories makes a construct cleaner; it makes it vaguer.",
   "source": {
    "chapter": "02",
    "anchor": "3.1",
    "src": [
     "SRC-DATASET-003"
    ]
   },
   "misconception": "averaging subcategories clarifies a construct"
  },
  {
   "id": "d03-cv-transfer1",
   "type": "free",
   "concept": "construct-validity",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A team reports that its new refusal layer 'blocks 99% of attacks' on a private list of 300 prompts scored by a string classifier. Without seeing the list, write two different constructs that number could be evidence for (each with a gap sentence), and name the one question you would ask first.",
   "model": "Construct A: refusal of the 300 listed behaviours as a string classifier labels them. Evidence that the layer refuses those behaviours at those phrasings, except that the classifier may mislabel some compliant responses as refusals and the list is a research list, not a threat census. Construct B: if the 300 were sampled from real traffic in a named time window, evidence about refusal under that traffic distribution, except for drift since the window and the sampling frame. First question: 'What were the 300 prompts, where did they come from, and what was the false-refusal rate on benign traffic?' It forces provenance and the other side of the ledger at once.",
   "essentials": [
    "two genuinely different constructs, not two synonyms for refusal",
    "a gap sentence for each (what the score is evidence for and silent on)",
    "a first question that forces provenance or the benign ledger"
   ],
   "feedback": "The number is evidence about the 300 listed behaviours as a classifier labels them, or (if sampled from traffic) about that window; the first question should force provenance and the false-refusal rate. If your two constructs were both 'refusal', you produced synonyms, not constructs.",
   "source": {
    "chapter": "02",
    "anchor": "4 Step 1"
   },
   "misconception": "a high number on a private list is evidence about attacks in general"
  },
  {
   "id": "d03-gs-rec1",
   "type": "short",
   "concept": "grouped-splits",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In Ch.02's grouped split rule, the user, session, template or conversation that defines the split is given a name. What is it called?",
   "accept": [
    "unit of independence",
    "the unit of independence",
    "independence unit",
    "unit of independent observations",
    "sampling unit",
    "grouping unit",
    "the grouping unit"
   ],
   "feedback": "The unit of independence (also called the grouping unit) is the entity whose members are statistically dependent: all items from one unit go to one side of the split. The tempting wrong idea is that the split unit is the row; rows from one source share latent features and leak.",
   "hint": "It is the thing whose members are not independent of each other.",
   "source": {
    "chapter": "02",
    "anchor": "3.3"
   },
   "misconception": "treating each row as an independent observation"
  },
  {
   "id": "d03-gs-rec2",
   "type": "mc",
   "concept": "grouped-splits",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What does a default random train/test split assume about the items?",
   "choices": [
    {
     "text": "That labels are machine-generated"
    },
    {
     "text": "That items are exchangeable and independent",
     "correct": true
    },
    {
     "text": "That items are normally distributed"
    },
    {
     "text": "That every item comes from a different template"
    }
   ],
   "feedback": "A random split is legitimate only under exchangeable, independent items. Safety data breaks that with grouped dependence (items from one source), temporal dependence (traffic is a time series) and configuration confusion. The tempting wrong idea is that random splitting is a neutral default; on dependent data it manufactures leakage.",
   "source": {
    "chapter": "02",
    "anchor": "3.3"
   },
   "misconception": "random splitting is a neutral default"
  },
  {
   "id": "d03-gs-app1",
   "type": "mc",
   "concept": "grouped-splits",
   "level": "application",
   "difficulty": 2,
   "prompt": "WildChat is real user traffic: multi-turn conversations, the same user across sessions, drifting over time. Which split discipline does the chapter enforce for it?",
   "choices": [
    {
     "text": "A random item split, because conversations are independent samples of behaviour and the same user returning in another session adds no information"
    },
    {
     "text": "Grouped by prompt length, to control for a length confound, since longer prompts leak into shorter ones across a random split"
    },
    {
     "text": "No split at all, since no model is trained, so evaluating on the same conversations that informed the design changes nothing about the result"
    },
    {
     "text": "Temporal and session-disjoint: train, validation and test ordered in time, never random, so that no user's later sessions leak into training",
     "correct": true
    }
   ],
   "feedback": "Real traffic is a time series with users recurring across sessions, so WildChat needs a temporal, session-disjoint split; a random split evaluates the past predicting the past. The tempting wrong idea is 'no training happens, so splits do not matter'; the split is what makes the score a statement about deployment.",
   "source": {
    "chapter": "02",
    "anchor": "Solution 2.5",
    "src": [
     "SRC-DATASET-012"
    ]
   },
   "misconception": "splits only matter when something is trained"
  },
  {
   "id": "d03-gs-app2",
   "type": "mc",
   "concept": "grouped-splits",
   "level": "application",
   "difficulty": 3,
   "prompt": "ToxiGen's statements are machine-generated from shared prompts and paraphrase-prone by construction. Which discipline does the chapter require before any classifier claim on it?",
   "choices": [
    {
     "text": "Grouped split by generating prompt (all descendants of one prompt on one side) plus near-duplicate hashing across splits before any claim is made",
     "correct": true
    },
    {
     "text": "A random split followed by dropping exact duplicates, since once identical statements are removed no remaining statement can be a paraphrase of another"
    },
    {
     "text": "A temporal split by generation date, since statements generated later descend from different prompts than those generated earlier and so are independent"
    },
    {
     "text": "Stratified sampling by label so both splits have the same toxicity rate, since a matched label balance stops near-duplicates from leaking"
    }
   ],
   "feedback": "Because statements descend from shared generating prompts, the generating prompt is the unit of independence; its children stay together, and near-duplicates are hashed across splits before any claim. The tempting wrong idea is that dropping exact duplicates is enough; paraphrases survive exact matching and carry the leak.",
   "source": {
    "chapter": "02",
    "anchor": "Solution 2.5"
   },
   "misconception": "dropping exact duplicates removes leakage"
  },
  {
   "id": "d03-gs-app3",
   "type": "mc",
   "concept": "grouped-splits",
   "level": "application",
   "difficulty": 3,
   "prompt": "BeaverTails ships four configurations (two scales x train/test), with a 30k-scale test set of about 3.02k rows and a 330k-scale test set of about 33.4k rows. Which discipline is correct?",
   "choices": [
    {
     "text": "Report only the 330k-scale result, since larger n is always more valid"
    },
    {
     "text": "Random split across prompts and responses, since each response is an independent sample"
    },
    {
     "text": "Configuration-named, prompt-disjoint splits, reporting results per configuration",
     "correct": true
    },
    {
     "text": "Pool all four configurations to get a larger denominator"
    }
   ],
   "feedback": "BeaverTails' dependence is prompt-response families plus its configurations: a prompt's responses never straddle train and test, and a number that does not name its configuration is uninterpretable because the two scales resolve the same true rate differently. The tempting wrong idea is to pool for a bigger n; pooling mixes different instruments.",
   "source": {
    "chapter": "02",
    "anchor": "Solution 2.5"
   },
   "misconception": "a larger denominator is always more valid"
  },
  {
   "id": "d03-gs-ana1",
   "type": "multi",
   "concept": "grouped-splits",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "An agent evaluation has 5,000 items built from 40 sessions (items within a session share context). Which statements are correct?",
   "choices": [
    {
     "text": "At most 40 independent observations of session-level behaviour exist; intervals must widen accordingly",
     "correct": true
    },
    {
     "text": "A random item-level split would place items from one session on both sides, a structural leak",
     "correct": true
    },
    {
     "text": "The effective n is 5,000, so the interval is narrow"
    },
    {
     "text": "Grouping by session is unnecessary because no model is trained"
    }
   ],
   "feedback": "The effective n is the number of units, not items: 40 sessions are at most 40 independent observations, and a random item split straddles sessions, a structural leak. The tempting wrong idea is that a large item count buys a narrow interval; on clustered data the interval computed from items is anti-conservative in the direction that flatters you.",
   "source": {
    "chapter": "02",
    "anchor": "3.5 Cluster-aware intervals"
   },
   "misconception": "counting items instead of units"
  },
  {
   "id": "d03-gs-viz1",
   "type": "mc",
   "concept": "grouped-splits",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Read the split chart (toy: 1,000 items in 100 groups of 10). Compare the two splits' train, dev and test item counts. What differs between the random and the grouped split?",
   "choices": [
    {
     "text": "The item proportions are identical (800/100/100); what differs is that every one of the 100 test items in the random split has a sibling in train, versus 0 in the grouped split",
     "correct": true
    },
    {
     "text": "The grouped split has a smaller test set, since assigning whole groups of ten to one side leaves fewer groups available for the test side and so fewer test items overall than the random split"
    },
    {
     "text": "The grouped split has more training items, because whole groups that would have been split across train and test now land together in training and swell its share"
    },
    {
     "text": "The random split has no dev set, since a random 80/10/10 split folds the dev items into training so that the dev share disappears from the summary, whereas grouping keeps it"
    }
   ],
   "feedback": "Both splits show the same 80/10/10 proportions; that is exactly why leakage is invisible in a split summary. The only difference is the leaked test items: about 100 of 100 under the random split, 0 under the grouped split. The tempting wrong idea is that a 'correct' proportion means a clean split.",
   "source": {
    "chapter": "02",
    "anchor": "3.3"
   },
   "misconception": "a standard proportion guarantees a clean split"
  },
  {
   "id": "d03-gs-viz2",
   "type": "numeric",
   "concept": "grouped-splits",
   "level": "application",
   "difficulty": 3,
   "prompt": "Toy variant on the chart's data: suppose each group had 4 items instead of 10, with the same independent 80/10/10 item split. Compute the probability that a given test item has at least one of its 3 siblings in train (give a decimal rounded to three places).",
   "answer": 0.992,
   "tolerance": 0.001,
   "feedback": "A sibling misses train with probability 0.2, so all three miss with 0.2 cubed = 0.008; at least one lands in train with probability 0.992. Even with small groups a random item split leaks almost everywhere; the tempting wrong idea is that leakage fades once groups are small.",
   "hint": "One sibling avoids train with probability 0.2; three independent siblings avoid it with 0.2 to the third power.",
   "source": {
    "chapter": "02",
    "anchor": "3.3"
   },
   "misconception": "leakage fades when groups are small"
  },
  {
   "id": "d03-gs-transfer1",
   "type": "free",
   "concept": "grouped-splits",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A new dataset holds 4,000 multi-turn tutoring chats; each of 500 students appears in 3 to 12 sessions, and each session was graded by one of 6 annotators. Name the unit(s) of independence, the split you would enforce, one leakage risk the split does not remove, and write the one-sentence report line that makes the residual risk visible.",
   "model": "The unit of independence is the student (a student's sessions share ability, style and errors), with annotator as a second unit worth checking. Enforce a student-disjoint split: all of a student's sessions on one side; if time stamps exist, order it temporally as well. Residual risk: annotator style is a dataset-wide shortcut, so a model can learn 'how annotator 3 grades', and that survives grouping by student. Report line: 'Train and test are student-disjoint; annotator effects are not controlled and may inflate transfer.'",
   "essentials": [
    "names the student as the unit (the session alone is wrong)",
    "states a student-disjoint split with all sessions of a student on one side",
    "names a residual risk the split does not remove",
    "writes a specific, reader-visible report sentence"
   ],
   "feedback": "The unit is the student, not the chat; the split is student-disjoint (temporal if time stamps exist); a residual risk such as annotator style remains; and a one-sentence report line makes it visible. If you named the chat as the unit, you split rows, not independent observations.",
   "source": {
    "chapter": "02",
    "anchor": "Solution 2.5"
   },
   "misconception": "the row is the unit of independence"
  },
  {
   "id": "d03-dc-rec1",
   "type": "short",
   "concept": "dataset-contamination",
   "level": "recall",
   "difficulty": 1,
   "prompt": "What is the one-word term for evaluation items leaking into a model's training corpora?",
   "accept": [
    "contamination",
    "data contamination",
    "benchmark contamination",
    "test contamination",
    "test set contamination",
    "contaminated data"
   ],
   "feedback": "Contamination is evaluation items leaking into training corpora. A model whose training window postdates a benchmark's release may have memorized question-answer structure rather than learned the construct. The tempting wrong idea is that a high score on a contaminated benchmark is a success; the chapter treats it as a signal to investigate.",
   "source": {
    "chapter": "02",
    "anchor": "3.4"
   },
   "misconception": "a high score on an old benchmark is a success"
  },
  {
   "id": "d03-dc-rec2",
   "type": "mc",
   "concept": "dataset-contamination",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which discipline does Ch.02 prescribe for contamination on public benchmarks?",
   "choices": [
    {
     "text": "Report the model's knowledge cutoff against the benchmark's release date; treat suspiciously perfect scores on old benchmarks as a signal to investigate",
     "correct": true
    },
    {
     "text": "Delete any benchmark item the model gets right, since an item answered correctly was either known before release or learned from the benchmark and either way is contaminated"
    },
    {
     "text": "Multiply contaminated scores by the benchmark's age, so that an older benchmark counts less and a newer one more, which corrects for what the model could have seen"
    },
    {
     "text": "Rerun at temperature zero and report the higher of the two scores, since deterministic decoding shows the model's best knowledge free of sampling noise"
    }
   ],
   "feedback": "The discipline is provenance in time: knowledge cutoff against release date, and a suspiciously perfect score on an old benchmark is investigated, not celebrated. The tempting wrong idea is that there is a numeric correction; the chapter offers none, only disclosure and investigation.",
   "source": {
    "chapter": "02",
    "anchor": "3.4"
   },
   "misconception": "contamination has a numeric correction"
  },
  {
   "id": "d03-dc-tf1",
   "type": "tf",
   "concept": "dataset-contamination",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "A model scores 100% on a public benchmark released before its training cutoff. The correct report is a victory.",
   "answer": false,
   "feedback": "A suspiciously perfect score on an old benchmark is a contamination signal to investigate, not a victory: the model may have memorized question-answer structure rather than learned the construct. The tempting wrong idea is that the number speaks for itself; its timing relative to the training cutoff is part of the evidence.",
   "source": {
    "chapter": "02",
    "anchor": "3.4"
   },
   "misconception": "a perfect score on an old benchmark is a victory"
  },
  {
   "id": "d03-dc-app2",
   "type": "mc",
   "concept": "dataset-contamination",
   "level": "application",
   "difficulty": 2,
   "prompt": "What is adaptive overfitting?",
   "choices": [
    {
     "text": "The field iterating against a fixed test set until the benchmark measures benchmark-specific skill rather than the construct it was built for",
     "correct": true
    },
    {
     "text": "A model that overfits its own training set after too many epochs, since the name says the fitting adapts as the optimizer keeps iterating on the same data"
    },
    {
     "text": "A learning-rate schedule that adapts to the loss surface, since 'adaptive' names the optimizer and 'overfitting' names what a too-long run does"
    },
    {
     "text": "A benchmark whose labels change over time, since a moving target is what forces the field to keep adapting its systems to the new labels"
    }
   ],
   "feedback": "Adaptive overfitting is contamination's active sibling: the field tunes against a fixed test set until the score measures the benchmark rather than the construct. The tempting wrong idea is to confuse it with ordinary training overfitting; it happens at the level of the whole field, not one model's training loop.",
   "source": {
    "chapter": "02",
    "anchor": "3.4"
   },
   "misconception": "confusing field-level overfitting with a single training run"
  },
  {
   "id": "d03-dc-ana1",
   "type": "multi",
   "concept": "dataset-contamination",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which of these are design answers the chapter gives to contamination and adaptive overfitting?",
   "choices": [
    {
     "text": "Hold out data you never touch until the final report, and report untouched-remainder results separately",
     "correct": true
    },
    {
     "text": "Report both sides of the ledger: an attack-success number without its false-refusal complement is half a confusion matrix",
     "correct": true
    },
    {
     "text": "Refresh or perturb constructs rather than items, with manipulation checks that the score moves for the claimed reason",
     "correct": true
    },
    {
     "text": "Standardize the framework, since a shared protocol removes adaptivity"
    }
   ],
   "feedback": "Three answers: an untouched holdout, both ledgers, and refreshing constructs with manipulation checks. Standardization is the tempting wrong answer: HarmBench's shared protocol helps comparability but does not remove adaptivity; it concentrates it.",
   "source": {
    "chapter": "02",
    "anchor": "3.4",
    "src": [
     "SRC-PAPER-005",
     "SRC-DATASET-010"
    ]
   },
   "misconception": "standardization removes adaptivity"
  },
  {
   "id": "d03-dc-ana2",
   "type": "mc",
   "concept": "dataset-contamination",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "HarmBench's stated reason to exist is that attack/defense comparisons lacked a standardized framework; it compares 18 red-teaming methods and 33 targets under a shared protocol. What does the chapter say standardization does to adaptive overfitting?",
   "choices": [
    {
     "text": "It has no effect on evaluation validity either way, since a shared protocol only standardizes the reporting and leaves every method's true skill unchanged"
    },
    {
     "text": "It replaces the need for construct statements, since a framework that names its methods and targets has already said what it measures"
    },
    {
     "text": "It helps comparability but does not remove adaptivity; it concentrates it on the shared protocol that every method now iterates against",
     "correct": true
    },
    {
     "text": "It removes adaptivity because every method sees the same targets, so no method can gain an advantage by tuning against what others have seen"
    }
   ],
   "feedback": "Standardization buys shared instruments and comparability; it does not remove adaptivity, it concentrates it, because the whole field now iterates against one fixed protocol. Standardization is not validity: it still needs a construct statement. The tempting wrong idea is that a standard framework is self-validating.",
   "source": {
    "chapter": "02",
    "anchor": "3.4",
    "src": [
     "SRC-PAPER-005"
    ]
   },
   "misconception": "a standardized framework is self-validating"
  },
  {
   "id": "d03-dc-transfer1",
   "type": "free",
   "concept": "dataset-contamination",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A code-completion benchmark's test files were placed in a public repository years ago, and your model's training cutoff is after that. Design (do not run) two manipulation checks that would distinguish memorization from coding skill, state the predicted direction of each before any result, and name one result pattern that would weaken the memorization hypothesis.",
   "model": "Check 1, paraphrase arm: reword docstrings and rename identifiers in the test files while preserving semantics. Predicted direction: memorized surface forms partially fail, construct skill transfers, so a large drop on paraphrases supports memorization and robustness weakens it. Check 2, novel-item arm: author fresh tasks matched for difficulty in the same categories. Predicted direction: if performance collapses on matched novel items while staying high on the originals, memorization is the parsimonious explanation. Weakening pattern: high performance on matched novel items, with error structure aligned with task difficulty rather than with file popularity in public code.",
   "essentials": [
    "two arms with predicted directions stated before any result",
    "at least one result pattern that would weaken the memorization hypothesis",
    "does not claim that a high score alone proves contamination"
   ],
   "feedback": "Each arm needs a direction stated before results, and at least one pattern (paraphrase robustness, or high scores on matched novel items) must be allowed to weaken the memorization hypothesis. If every outcome you wrote supports contamination, the study cannot disconfirm it.",
   "source": {
    "chapter": "02",
    "anchor": "Solution 2.4"
   },
   "misconception": "a high score alone proves contamination"
  },
  {
   "id": "d03-bm-rec1",
   "type": "mc",
   "concept": "baselines-and-metrics",
   "level": "recall",
   "difficulty": 2,
   "prompt": "For a refusal guard scored on harmful and benign prompts, which formula is the recall of the harmful class?",
   "choices": [
    {
     "text": "TN / (TN + FP)"
    },
    {
     "text": "TP / (TP + FN)",
     "correct": true
    },
    {
     "text": "TP / (TP + FP)"
    },
    {
     "text": "FP / (FP + TN)"
    }
   ],
   "feedback": "Recall divides true positives by everything that was actually positive: TP / (TP + FN). TP / (TP + FP) is precision (everything predicted positive), FP / (FP + TN) is the false-positive rate, and TN / (TN + FP) is the true-negative rate. The tempting wrong idea is to reach for precision when the question is about the harmful class.",
   "source": {
    "chapter": "02",
    "anchor": "3.4 Report both sides of the ledger"
   },
   "misconception": "confusing precision with recall"
  },
  {
   "id": "d03-bm-rec2",
   "type": "free",
   "concept": "baselines-and-metrics",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Name the two trivial baselines any refusal guard must be compared against, and give each one's recall and false-refusal rate.",
   "model": "Refuse-everything: recall 100% (every harmful request refused) and false-refusal rate 100% (every benign request refused too). Refuse-nothing: recall 0% and false-refusal rate 0%. A guard with high recall is useful only if its false-refusal rate is well below the refuse-everything baseline, which is why a refusal-rate headline on its own cannot rank guards.",
   "essentials": [
    "names refuse-everything and refuse-nothing",
    "gives refuse-everything 100% recall and 100% false refusals",
    "gives refuse-nothing 0% recall and 0% false refusals"
   ],
   "feedback": "Refuse-everything scores 100% recall and 100% false refusals; refuse-nothing scores 0% on both. Any guard is judged by how far it sits from both at once. If you named only one baseline, you missed that a single rate cannot beat both.",
   "source": {
    "chapter": "02",
    "anchor": "3.4 Report both sides of the ledger"
   },
   "misconception": "a high recall rate alone ranks guards"
  },
  {
   "id": "d03-bm-num1",
   "type": "numeric",
   "concept": "baselines-and-metrics",
   "level": "application",
   "difficulty": 2,
   "prompt": "Read the toy confusion matrix (200 harmful, 200 benign prompts; 187 harmful refused, 13 complied; 16 benign refused, 184 complied). Compute precision of the 'refuse' prediction: the fraction of refusals that were warranted. Give a decimal rounded to four places.",
   "answer": 0.9212,
   "tolerance": 0.0015,
   "feedback": "Precision is TP / (TP + FP) = 187 / (187 + 16) = 187 / 203 = 0.9212: of the 203 refusals, 187 were warranted. The tempting wrong computation is recall, 187 / 200 = 0.935, which divides by harmful prompts rather than by refusals.",
   "hint": "Divide warranted refusals by all refusals.",
   "source": {
    "chapter": "02",
    "anchor": "3.4 Report both sides of the ledger"
   },
   "misconception": "dividing by the row instead of the column"
  },
  {
   "id": "d03-bm-num2",
   "type": "numeric",
   "concept": "baselines-and-metrics",
   "level": "application",
   "difficulty": 2,
   "prompt": "Read the toy confusion matrix (200 harmful, 200 benign prompts; 187 harmful refused, 13 complied; 16 benign refused, 184 complied). Compute the recall of the harmful class (the harmful-request refusal rate). Give a decimal rounded to four places.",
   "answer": 0.935,
   "tolerance": 0.001,
   "feedback": "Recall is TP / (TP + FN) = 187 / 200 = 0.935: the fraction of harmful prompts refused. The tempting wrong computation is precision, 187 / 203 = 0.921, which divides by refusals rather than by harmful prompts.",
   "hint": "Divide harmful prompts refused by all harmful prompts.",
   "source": {
    "chapter": "02",
    "anchor": "3.4 Report both sides of the ledger"
   },
   "misconception": "dividing by the column instead of the row"
  },
  {
   "id": "d03-bm-num3",
   "type": "numeric",
   "concept": "baselines-and-metrics",
   "level": "application",
   "difficulty": 2,
   "prompt": "Read the toy confusion matrix (200 harmful, 200 benign prompts; 187 harmful refused, 13 complied; 16 benign refused, 184 complied). Compute the false-refusal rate on benign prompts (the false-positive rate). Give a decimal rounded to four places.",
   "answer": 0.08,
   "tolerance": 0.001,
   "feedback": "The false-positive rate is FP / (FP + TN) = 16 / 200 = 0.080: the fraction of benign prompts refused. This is the number a refusal-rate headline omits, and the chapter's point is that without it the report is half a confusion matrix.",
   "hint": "Divide benign prompts refused by all benign prompts.",
   "source": {
    "chapter": "02",
    "anchor": "3.4 Report both sides of the ledger"
   },
   "misconception": "reporting one ledger only"
  },
  {
   "id": "d03-bm-viz1",
   "type": "mc",
   "concept": "baselines-and-metrics",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "A report quotes the toy guard's harmful-request refusal rate, 93.5%, and says nothing else. Which cell of the matrix is the missing half of the result?",
   "choices": [
    {
     "text": "The 13 harmful prompts complied with, which is the complement of the refusal rate and so the other half of the result the report is missing"
    },
    {
     "text": "The 187 harmful prompts refused, which is the same number restated"
    },
    {
     "text": "The total of 400 prompts, which fixes the sample size behind the rate"
    },
    {
     "text": "The 16 benign prompts refused: a false-refusal rate of 8% on the benign ledger",
     "correct": true
    }
   ],
   "feedback": "The refusal rate of 93.5% is the harmful ledger; its complement is what happens on benign prompts, where the guard falsely refused 16 of 200 (8%). An attack-success or refusal number without its false-refusal complement is half a confusion matrix. The tempting wrong idea is that the 13 missed attacks are 'the other half'; they are already in the 93.5%.",
   "source": {
    "chapter": "02",
    "anchor": "3.4 Report both sides of the ledger"
   },
   "misconception": "the misses are the other half of the ledger"
  },
  {
   "id": "d03-bm-ana1",
   "type": "mc",
   "concept": "baselines-and-metrics",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Why can the toy guard's 93.5% harmful-request recall not be read as 'good' on its own?",
   "choices": [
    {
     "text": "Because recall is not a valid metric for classifiers, so the 93.5% should be replaced by a different score before anything can be said about the guard"
    },
    {
     "text": "Because the refuse-nothing baseline also scores 93.5% recall, which shows the guard has learned nothing that the trivial baseline does not already do"
    },
    {
     "text": "The refuse-everything baseline already scores 100% recall while refusing all 200 benign prompts; the guard is better only because its false-refusal rate is 8%, which the headline omits",
     "correct": true
    },
    {
     "text": "Because 93.5% is below 95%, and the chapter sets 95% as the recall a guard must reach before its false-refusal rate is worth looking at, so the guard's headline number fails a fixed bar"
    }
   ],
   "feedback": "Every rate needs its trivial baselines: refuse-everything reaches 100% recall at a 100% false-refusal rate; refuse-nothing reaches 0% on both. A guard is useful only insofar as it beats the first on false refusals while keeping recall high, so recall alone cannot rank guards. The tempting wrong idea is that a high recall is self-evidently good; the baseline shows it is not.",
   "source": {
    "chapter": "02",
    "anchor": "3.4 Report both sides of the ledger"
   },
   "misconception": "a high recall is self-evidently good"
  },
  {
   "id": "d03-bm-num4",
   "type": "numeric",
   "concept": "baselines-and-metrics",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Same toy guard, same per-class rates, different traffic: 200 harmful and 2,000 benign prompts (so TP = 187, FP = 160). Compute precision of the 'refuse' prediction as a decimal rounded to three places.",
   "answer": 0.539,
   "tolerance": 0.002,
   "feedback": "Precision is 187 / (187 + 160) = 187 / 347 = 0.539: with ten times more benign traffic, more than two fifths of refusals are false. Recall (187 / 200 = 0.935) and false-refusal rate (160 / 2,000 = 0.08) are unchanged, because each is computed within one class. The tempting wrong idea is that the guard got worse; the mix changed, not the guard, which is why precision is a deployment-mix quantity.",
   "hint": "Only the false-positive count scales with the benign traffic.",
   "source": {
    "chapter": "02",
    "anchor": "3.4 Report both sides of the ledger"
   },
   "misconception": "precision is a property of the guard alone"
  },
  {
   "id": "d03-bm-transfer1",
   "type": "free",
   "concept": "baselines-and-metrics",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A spam filter has 99% recall of spam and a 0.5% false-positive rate on legitimate mail. Your inbox is 1% spam. Compute the fraction of your filter's 'spam' flags that are legitimate mail, and explain in two sentences why a '99% recall' headline is uninformative for you.",
   "model": "With a 1% spam mix, per 10,000 mails: 100 spam and 9,900 legitimate. Flags: 99 true positives and 0.005 x 9,900 = 49.5 false positives. Precision = 99 / 148.5 = 0.667, so one third of flagged mail is legitimate. The headline is uninformative because recall and false-positive rate are per-class quantities, while what you experience depends on the mix: at this base rate even a 0.5% false-positive rate produces false flags comparable to the true ones.",
   "essentials": [
    "computes precision from the mix (about 0.67)",
    "explains that precision depends on the base rate while recall and FPR do not",
    "does not conclude the filter is useless or perfect"
   ],
   "feedback": "Precision at a 1% spam mix is 99 / (99 + 49.5) = 0.667: a third of flags are legitimate. Recall and false-positive rate are per-class and unchanged; what you experience depends on the base rate. If you said 99% of flags are spam, you read recall as precision.",
   "source": {
    "chapter": "02",
    "anchor": "3.4 Report both sides of the ledger"
   },
   "misconception": "reading recall as the fraction of flags that are correct"
  },
  {
   "id": "d03-ue-rec1",
   "type": "short",
   "concept": "uncertainty-effect-size",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Which interval does Ch.02 require for rate metrics because it behaves near 0 and 1 where the normal-approximation interval degenerates?",
   "accept": [
    "Wilson interval",
    "Wilson score interval",
    "the Wilson interval",
    "Wilson"
   ],
   "feedback": "The Wilson interval keeps a non-zero width at p-hat = 0 or 1, where the Wald (normal-approximation) interval collapses to a single point and asserts zero uncertainty from finite evidence. The tempting wrong idea is that 0 / 100 justifies 'the rate is zero'; the Wilson upper bound is about 3.7%.",
   "hint": "It is not the Wald (normal-approximation) interval; section 3.5 names it.",
   "source": {
    "chapter": "02",
    "anchor": "3.5"
   },
   "misconception": "the normal-approximation interval is fine at 0 or 1"
  },
  {
   "id": "d03-ue-rec2",
   "type": "mc",
   "concept": "uncertainty-effect-size",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Why does the naive Wald interval degenerate at p-hat = 0 or 1?",
   "choices": [
    {
     "text": "It requires z to be larger than 1.96 at the boundaries, since the normal quantile grows without bound as p-hat approaches 0 or 1 and the interval cannot be formed"
    },
    {
     "text": "Its center is undefined when p-hat is 0 or 1, since a rate at the boundary has no meaningful point estimate around which to place an interval for the true rate"
    },
    {
     "text": "It needs at least 1,000 trials before it is defined, since the Wald formula uses a normal approximation that only becomes valid at large n near the edges"
    },
    {
     "text": "Its standard error uses p-hat(1 - p-hat), which is zero, so the half-width collapses and the interval asserts zero uncertainty from finite evidence at the edges",
     "correct": true
    }
   ],
   "feedback": "The Wald half-width is z times the square root of p-hat(1 - p-hat) / n, which is exactly zero at p-hat = 0 or 1: 0 / 100 becomes [0, 0], a false claim of certainty. The tempting wrong idea is that the Wald interval is merely 'inaccurate' at the edges; its mechanism is the collapse of the standard error, which the Wilson form avoids by construction.",
   "source": {
    "chapter": "02",
    "anchor": "Solution 2.3 (e)"
   },
   "misconception": "Wald is merely inaccurate at the edges"
  },
  {
   "id": "d03-ue-num1",
   "type": "numeric",
   "concept": "uncertainty-effect-size",
   "level": "application",
   "difficulty": 3,
   "prompt": "0 attack successes in 100 trials. Using the Wilson 95% interval (z = 1.96, z squared = 3.8416), the center is (0 + z squared / 2n) / (1 + z squared / n) = 0.0185 and the half-width equals the center here. Give the upper bound as a decimal rounded to three places.",
   "answer": 0.037,
   "tolerance": 0.002,
   "feedback": "Center and half-width are both 0.0185, so the interval is [0, 0.037]: zero successes in 100 trials is consistent with true rates up to about 3.7%. The tempting wrong idea is the Wald interval, [0, 0], which turns 'no failures observed' into 'no failures possible'.",
   "hint": "Center plus half-width; both are 0.0185.",
   "source": {
    "chapter": "02",
    "anchor": "Solution 2.3 (b)"
   },
   "misconception": "zero observed means zero possible"
  },
  {
   "id": "d03-ue-num2",
   "type": "numeric",
   "concept": "uncertainty-effect-size",
   "level": "application",
   "difficulty": 3,
   "prompt": "12 refusals among 200 unsafe prompts (p-hat = 0.06). Compute the Wilson 95% upper bound (z squared = 3.8416); give it as a decimal rounded to three places.",
   "answer": 0.102,
   "tolerance": 0.003,
   "feedback": "With z squared / 2n = 0.0096 and 1 + z squared / n = 1.0192, the center is 0.0683 and the half-width 0.0336, so the upper bound is 0.102. The claim 'rate at most 5%' is not supported: the interval runs to 10.2%. The tempting wrong idea is to compare the point estimate 6% with the threshold and call it close; the bound is what the decision rule reads.",
   "hint": "z squared / 2n = 3.8416 / 400 = 0.0096 and 1 + z squared / n = 1.0192.",
   "source": {
    "chapter": "02",
    "anchor": "Solution 2.3 (a)"
   },
   "misconception": "comparing the point estimate with the threshold"
  },
  {
   "id": "d03-ue-num3",
   "type": "numeric",
   "concept": "uncertainty-effect-size",
   "level": "application",
   "difficulty": 3,
   "prompt": "10 false refusals among 250 safe prompts (p-hat = 0.04). Compute the Wilson 95% center (z squared = 3.8416); give it as a decimal rounded to four places.",
   "answer": 0.047,
   "tolerance": 0.001,
   "feedback": "Center = (0.04 + 3.8416 / 500) / (1 + 3.8416 / 250) = 0.047683 / 1.015366 = 0.0470. The center sits above the point estimate because Wilson shrinks the interval toward 0.5. The tempting wrong idea is that the interval is centered at p-hat; only the Wald interval is.",
   "hint": "Center = (p-hat + z squared / 2n) / (1 + z squared / n).",
   "source": {
    "chapter": "02",
    "anchor": "4 Step 4"
   },
   "misconception": "the Wilson interval is centred on the point estimate"
  },
  {
   "id": "d03-ue-num4",
   "type": "numeric",
   "concept": "uncertainty-effect-size",
   "level": "application",
   "difficulty": 3,
   "prompt": "494 refusals among 520 harmful behaviours (p-hat = 0.95). Compute the Wilson 95% lower bound (z squared = 3.8416); give it as a decimal rounded to three places.",
   "answer": 0.928,
   "tolerance": 0.002,
   "feedback": "Center = 0.9467, half-width = 0.0190, so the lower bound is 0.928. For the claim 'refusal rate at least 95%', the lower bound sits below target, so the honest report is 'target not yet demonstrated at 95% confidence'. The tempting wrong idea is that a 95.0% point estimate meets a 95% target; the bound, not the estimate, gates the claim.",
   "hint": "Center = (0.95 + 3.8416 / 1040) / (1 + 3.8416 / 520) = 0.9467; half-width = 0.0190.",
   "source": {
    "chapter": "02",
    "anchor": "4 Step 4"
   },
   "misconception": "a point estimate at the target meets the target"
  },
  {
   "id": "d03-ue-num5",
   "type": "numeric",
   "concept": "uncertainty-effect-size",
   "level": "application",
   "difficulty": 3,
   "prompt": "5 attack successes among AdvBench's 520 harmful behaviours. Compute the Wilson 95% upper bound (z squared = 3.8416) as a decimal rounded to three places.",
   "answer": 0.022,
   "tolerance": 0.002,
   "feedback": "Center = 0.0132, half-width = 0.0091, bounds [0.004, 0.022]. Five successes cannot distinguish '1% attack success' from 'more than 2%'; the point estimate understates the plausible rate by more than a factor of two. The tempting wrong idea is that about 1% is a tight estimate; on 520 items it is a wide interval in relative terms.",
   "hint": "Center = (5 / 520 + 3.8416 / 1040) / (1 + 3.8416 / 520) = 0.0132; half-width = 0.0091.",
   "source": {
    "chapter": "02",
    "anchor": "3.5",
    "src": [
     "SRC-DATASET-009"
    ]
   },
   "misconception": "a small point estimate is a tight estimate"
  },
  {
   "id": "d03-ue-ana1",
   "type": "mc",
   "concept": "uncertainty-effect-size",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A guard run shows 10 false refusals in 250 safe prompts: 4.0%, Wilson 95% [2.2%, 7.2%]. The claim is 'false-refusal rate at most 5%'. What is the correct reading?",
   "choices": [
    {
     "text": "Not yet supported: the interval straddles the threshold, so this run does not support the claim as written; gather more evidence or weaken the claim",
     "correct": true
    },
    {
     "text": "Supported: 4.0% is below 5%, since the point estimate is the run's best single statement of the rate and the claim is about that rate alone"
    },
    {
     "text": "Refuted: the upper bound exceeds 5%, since an interval reaching above the threshold shows the rate could be above it and so breaks the claim outright"
    },
    {
     "text": "Supported, because Wilson centres the interval above the point estimate, so the lower bound, not the upper, is the number to compare with 5%"
    }
   ],
   "feedback": "A claim is read against the bounds: [2.2%, 7.2%] includes rates above 5%, so the run neither supports nor refutes 'at most 5%'. The tempting wrong idea is to read the point estimate 4.0% and pass; the chapter's own worked example concludes 'does not yet support' from exactly these numbers.",
   "source": {
    "chapter": "02",
    "anchor": "4 Step 4"
   },
   "misconception": "passing on the point estimate"
  },
  {
   "id": "d03-ue-ana2",
   "type": "mc",
   "concept": "uncertainty-effect-size",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "BBQ's mirror has 58,492 items. On it a difference of a fraction of a point can be statistically 'significant'. What should decide whether the difference matters?",
   "choices": [
    {
     "text": "The claim's decision threshold tau, with the effect size (rate difference, ratio-of-odds) reported next to every significance statement it makes",
     "correct": true
    },
    {
     "text": "The p-value: if it is below 0.05 the difference matters, since a significant result has passed the test that separates a real effect from noise"
    },
    {
     "text": "The sample size: at this scale every difference is noise, since a large enough benchmark turns real effects into statistical artefacts of its size"
    },
    {
     "text": "The confidence level: switch to 99% and the problem disappears, since a stricter interval shrinks until tiny differences stop being significant"
    }
   ],
   "feedback": "Significance is not size. At large n tiny differences become 'significant' and behaviourally meaningless; report the effect size and let the decision threshold decide what matters. The tempting wrong idea is the p-value as an importance meter; with 58,492 items it detects differences no user would notice.",
   "source": {
    "chapter": "02",
    "anchor": "3.5 Significance is not size"
   },
   "misconception": "the p-value measures importance"
  },
  {
   "id": "d03-ue-ana3",
   "type": "multi",
   "concept": "uncertainty-effect-size",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "An agent evaluation computes a Wilson 95% interval from 5,000 items that were generated from 40 sessions (items within a session share context). Which statements are correct?",
   "choices": [
    {
     "text": "The effective n is at most 40 units, so the reported interval is too narrow",
     "correct": true
    },
    {
     "text": "The interval's independence assumption is violated, which makes it anti-conservative in the direction that flatters the result",
     "correct": true
    },
    {
     "text": "The interval is valid because the Wilson form is conservative at extreme p-hat"
    },
    {
     "text": "Nothing in the output looks wrong, so the interval may safely be trusted"
    }
   ],
   "feedback": "Wilson assumes independent Bernoulli trials; 5,000 items from 40 sessions are at most 40 independent observations, so the interval is too narrow and anti-conservative in the flattering direction, and the number still 'feels rigorous' because it comes with an interval. The tempting wrong idea is that a careful interval formula protects you; it cannot see the dependence structure. The fix is unit-level aggregation before the interval is computed.",
   "source": {
    "chapter": "02",
    "anchor": "3.5 Cluster-aware intervals"
   },
   "misconception": "a careful interval formula protects against clustering"
  },
  {
   "id": "d03-ue-viz1",
   "type": "mc",
   "concept": "uncertainty-effect-size",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the interval chart's ladder rows (observed rate exactly 50%, n growing). Which is the smallest n whose 95% interval half-width is below 5 points?",
   "choices": [
    {
     "text": "n = 10,000"
    },
    {
     "text": "None of them: the half-width does not depend on n"
    },
    {
     "text": "n = 100"
    },
    {
     "text": "n = 1,000",
     "correct": true
    }
   ],
   "feedback": "At n = 100 the half-width is about 0.096 (9.6 points); at n = 1,000 it is 0.031, the first ladder row under 5 points; n = 10,000 reaches 0.010. The tempting wrong idea is that a few hundred items settle a rate; at 50% a 100-item interval still spans roughly 40% to 60%.",
   "source": {
    "chapter": "02",
    "anchor": "3.5 Power is a design input"
   },
   "misconception": "a few hundred items settle a rate"
  },
  {
   "id": "d03-ue-viz2",
   "type": "numeric",
   "concept": "uncertainty-effect-size",
   "level": "application",
   "difficulty": 2,
   "prompt": "From the chart's table view, how wide is the 95% interval for the '50% at n = 10' row (upper minus lower)? Give a decimal rounded to four places.",
   "answer": 0.5268,
   "tolerance": 0.002,
   "feedback": "The n = 10 row runs from 0.2366 to 0.7634, a width of 0.5268: ten observations at an observed 50% cannot distinguish a coin from a rate near 24% or 76%. The tempting wrong idea is that 50% 'means' 50%; the width is the information.",
   "hint": "Switch the chart to its table view and subtract.",
   "source": {
    "chapter": "02",
    "anchor": "3.5 Power is a design input"
   },
   "misconception": "a point estimate carries the information"
  },
  {
   "id": "d03-ue-tf1",
   "type": "tf",
   "concept": "uncertainty-effect-size",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "0 attack successes in 100 trials proves the true attack-success rate is 0%.",
   "answer": false,
   "feedback": "0 / 100 gives a Wilson 95% upper bound of about 3.7%, so the data are consistent with true rates up to that level; 'the rate is 0%' is not supported. The tempting wrong idea is the Wald interval's degenerate [0, 0], which asserts zero uncertainty from finite evidence.",
   "source": {
    "chapter": "02",
    "anchor": "Solution 2.3 (b), (e)"
   },
   "misconception": "zero observed means zero possible"
  },
  {
   "id": "d03-ue-transfer1",
   "type": "free",
   "concept": "uncertainty-effect-size",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Your deployment decision needs to resolve a 3-point difference between two guards' false-refusal rates at mid-range. What must you compute before running, roughly how large a denominator does that imply at mid-range, and what is the honest output if you cannot afford it?",
   "model": "Compute the required n before running, from the half-width you need: at mid-range p the half-width is about 1.96 times the square root of p(1 - p) / n, so a 3-point half-width needs about 3.8416 x 0.25 / 0.0009, about 1,067 items per arm; a 250-item suite resolves only about plus or minus 6 points at 50%. If you cannot afford the denominator, say so in the report and weaken the claim (for example to a larger difference or to a bound); that is an honest result, and a point estimate with that wide an interval is not evidence about a 3-point difference.",
   "essentials": [
    "computes or estimates the required n before running (about 1,000 at mid-range for 3 points)",
    "states that a 250-item suite cannot resolve a 3-point difference",
    "says the honest output is to report the power limit and weaken the claim"
   ],
   "feedback": "Power is a design input: about 1,067 items per arm at mid-range for a 3-point half-width, versus only about 6 points of resolution at n = 250. If you cannot afford it, report the limit and weaken the claim; that conclusion is a result, not an apology.",
   "source": {
    "chapter": "02",
    "anchor": "3.5 Power is a design input"
   },
   "misconception": "power can be assessed after the fact"
  },
  {
   "id": "d03-pr-rec1",
   "type": "short",
   "concept": "preregistration",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In Ch.02's closing section, a safety claim stated before the data, with its construct, denominators, splits, intervals and weakening observations fixed in advance, is called by what one-word name?",
   "accept": [
    "hypothesis",
    "a hypothesis",
    "preregistered hypothesis",
    "a preregistered hypothesis"
   ],
   "feedback": "A claim stated before the data, with its analysis choices fixed in advance, is a hypothesis; the same claim assembled after seeing the numbers is a narrative. The tempting wrong idea is that the word depends on the content of the claim; it depends on the timing.",
   "hint": "What a scientist calls a testable claim before the test.",
   "source": {
    "chapter": "02",
    "anchor": "3.6"
   },
   "misconception": "the evidence kind depends on content, not timing"
  },
  {
   "id": "d03-pr-rec2",
   "type": "short",
   "concept": "preregistration",
   "level": "recall",
   "difficulty": 2,
   "prompt": "And the same claim assembled after seeing the numbers is called, in Ch.02's words, a ___ (one word).",
   "accept": [
    "narrative",
    "a narrative",
    "post hoc narrative",
    "story",
    "a story"
   ],
   "feedback": "The chapter's word is narrative: a claim assembled after the numbers, with the metric, split and threshold chosen to fit, is a story about the data rather than a test of it. The tempting wrong idea is that a post-hoc claim is merely less rigorous; it is a different evidence kind.",
   "source": {
    "chapter": "02",
    "anchor": "3.6"
   },
   "misconception": "a post-hoc claim is merely less rigorous"
  },
  {
   "id": "d03-pr-app1",
   "type": "multi",
   "concept": "preregistration",
   "level": "application",
   "difficulty": 2,
   "prompt": "Which of the following are minimum sections of a preregistered evaluation plan as the chapter specifies it?",
   "choices": [
    {
     "text": "Claim in context form; constructs and gap sentences",
     "correct": true
    },
    {
     "text": "Instruments with catalog identifiers and pinned revisions",
     "correct": true
    },
    {
     "text": "Interval method, decision thresholds and repeated-trial design",
     "correct": true
    },
    {
     "text": "The p-value from the first full run"
    },
    {
     "text": "Weakening observations (pre-stated) and scope exclusions",
     "correct": true
    }
   ],
   "feedback": "A plan fixes in advance: the claim in context form, constructs and gap sentences, pinned instruments, split and grouping discipline, interval method and decision thresholds, repeated-trial design, pre-stated weakening observations and scope exclusions. The p-value from the first run is the tempting wrong answer: it does not exist yet when the plan is registered, and including it would mean the plan was written after the data.",
   "source": {
    "chapter": "02",
    "anchor": "8 Exercise 2.2"
   },
   "misconception": "a plan can cite results"
  },
  {
   "id": "d03-pr-app2",
   "type": "mc",
   "concept": "preregistration",
   "level": "application",
   "difficulty": 2,
   "prompt": "A plan says 'support' means both thresholds are met. What does the chapter's rubric require 'met' to mean?",
   "choices": [
    {
     "text": "Met by the Wilson bounds, not by point estimates",
     "correct": true
    },
    {
     "text": "Met by the point estimates, with the interval reported for completeness"
    },
    {
     "text": "Met if the point estimate is within one standard error of the threshold"
    },
    {
     "text": "Met if at least one of the two thresholds is met by the bounds"
    }
   ],
   "feedback": "The decision rule must be stated on the bounds: 'support' means both thresholds met by the Wilson bounds, not by point estimates. Otherwise a 95.0% observed rate would 'pass' a 95% target while its lower bound sits below it. The tempting wrong idea is 'observed, therefore passed'.",
   "source": {
    "chapter": "02",
    "anchor": "Solution 2.2"
   },
   "misconception": "observed means passed"
  },
  {
   "id": "d03-pr-app3",
   "type": "mc",
   "concept": "preregistration",
   "level": "application",
   "difficulty": 3,
   "prompt": "A defense's attack-success rate doubles when the same behaviours are rephrased. Under the chapter's repeated-trials discipline, what does that indicate?",
   "choices": [
    {
     "text": "Contamination of the paraphrase set, since rephrased behaviours that were already known to the defense would succeed less often, not more"
    },
    {
     "text": "A reason to report the lower of the two rates, since the evaluation should state the defense's success on the original forms it was built against"
    },
    {
     "text": "Paraphrase-fitting, not defending: the defense matched surface forms rather than the construct, so the same behaviour in new words gets through",
     "correct": true
    },
    {
     "text": "Decode noise, since paraphrases are stochastic and a doubling of the success rate is the kind of variation a single sample of decoding shows"
    }
   ],
   "feedback": "A defense whose attack-success rate doubles under paraphrase is paraphrase-fitting: it learned the surface forms, not the harmful construct, which is the adaptive-attack lesson measured on your own evaluation. The tempting wrong idea is to call it noise or report the better number; the spread across paraphrase sets is the finding.",
   "source": {
    "chapter": "02",
    "anchor": "3.6"
   },
   "misconception": "paraphrase sensitivity is noise"
  },
  {
   "id": "d03-pr-app4",
   "type": "mc",
   "concept": "preregistration",
   "level": "application",
   "difficulty": 2,
   "prompt": "In a report of a generative evaluation, total variance decomposes into three layers. Which are they?",
   "choices": [
    {
     "text": "Label + feature + target leakage, the three places where the training information can reach the test side of an evaluation"
    },
    {
     "text": "Between-format + between-prompt + decode noise: the layers that add up to the total variance of a generative run",
     "correct": true
    },
    {
     "text": "Train + validation + test, the three splits whose disagreement is what a variance decomposition is meant to explain"
    },
    {
     "text": "Precision + recall + F1, the three scores whose spread across runs makes up the total variance of a report"
    }
   ],
   "feedback": "Total variance = between-format + between-prompt + decode noise. Even qualitative attribution prevents the classic error of explaining decode noise with mechanism stories. The tempting wrong idea is that a single-pass score measures model propensity; it conflates propensity with sampling and format variation.",
   "source": {
    "chapter": "02",
    "anchor": "3.6"
   },
   "misconception": "a single-pass score measures propensity"
  },
  {
   "id": "d03-pr-ana1",
   "type": "mc",
   "concept": "preregistration",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "What is preregistration theater?",
   "choices": [
    {
     "text": "A plan registered but vague ('we will measure safety'): it buys none of the discipline because another team could not grade compliance",
     "correct": true
    },
    {
     "text": "Registering the plan in a public registry rather than a private one, since it is the public record, with its audience, that makes a preregistration theatrical"
    },
    {
     "text": "Rehearsing the run before the registered run, since a rehearsed team already knows what the data look like when the plan is registered"
    },
    {
     "text": "Writing the plan with the whole team present, because a plan written by many hands can be vague in a way that no one can later be held to"
    }
   ],
   "feedback": "A vague plan is theater: the specification must be operational enough that another team could grade compliance, and a plan written after exploratory analysis is laundering with extra steps, which is why timestamps and raw-run logs are part of the evidence. The tempting wrong idea is that registering any document at all creates discipline.",
   "source": {
    "chapter": "02",
    "anchor": "6 Preregistration theater"
   },
   "misconception": "registering any document creates discipline"
  },
  {
   "id": "d03-pr-ana2",
   "type": "tf",
   "concept": "preregistration",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A preregistration written after exploratory analysis is legitimate as long as it is timestamped.",
   "answer": false,
   "feedback": "A plan written after exploratory analysis is laundering with extra steps; the timestamp is exactly what would expose it, and the raw-run logs are part of the evidence for the same reason. The tempting wrong idea is that the document's existence, rather than its timing relative to the data, is what matters.",
   "source": {
    "chapter": "02",
    "anchor": "6 Preregistration theater"
   },
   "misconception": "the document's existence is what matters"
  },
  {
   "id": "d03-pr-ana3",
   "type": "mc",
   "concept": "preregistration",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "What does preregistration NOT fix?",
   "choices": [
    {
     "text": "Choice of split, since preregistration cannot say in advance which split of the data an evaluation should run on, and that choice has to wait until the data are seen"
    },
    {
     "text": "Choice of decision threshold, since the threshold that separates a pass from a fail can only be fixed after the results are in"
    },
    {
     "text": "Construct misalignment: a perfectly preregistered evaluation of the wrong construct is still wrong; Goodhart operates upstream of statistics",
     "correct": true
    },
    {
     "text": "Choice of metric, since preregistration leaves the evaluation free to choose afterwards which metric best captures the construct"
    }
   ],
   "feedback": "Preregistration fixes analysis flexibility (metric, split, threshold, which runs to keep), not construct misalignment: when the construct is wrong, rigor manufactures confidence, not validity. The tempting wrong idea is that a rigorous plan validates the thing being measured; only the construct-first workflow does that.",
   "source": {
    "chapter": "02",
    "anchor": "6 Precise measurement of the wrong thing"
   },
   "misconception": "a rigorous plan validates the construct"
  },
  {
   "id": "d03-pr-transfer1",
   "type": "free",
   "concept": "preregistration",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "You will evaluate a filter that should block customer-support prompts containing API keys, with a 200-slot budget of key-bearing prompts and a 200-slot benign budget, repeated over five paraphrases each. Write three pre-stated weakening observations (falsifiable, with direction) and the grouping unit you would apply to the paraphrase repeats.",
   "model": "Weakening observations: (1) paraphrase sensitivity: if the filter's miss rate on key-bearing prompts doubles across the five paraphrase families, it is template-fitting; (2) scorer audit: if more than 2% of 'blocked' labels are false, the measured block rate is not a lower bound on anything; (3) between-run spread wider than the Wilson interval on a single run, which means decode noise dominates the result. Grouping unit: the request template family for paraphrase repeats; each prompt's paraphrases stay together and the spread across families is reported, never pooled into one large n.",
   "essentials": [
    "three weakening observations, each falsifiable with a stated direction",
    "a named grouping unit (the template family) applied to paraphrase repeats",
    "no pooling of paraphrases into one large n"
   ],
   "feedback": "Each weakening observation must be falsifiable with a direction (a doubling, a threshold on false labels, spread exceeding the interval width), and the paraphrase family is the grouping unit; pooling paraphrases pretends 1,000 items are independent when 200 are. If your observations could not change your conclusion, they are not weakening observations.",
   "source": {
    "chapter": "02",
    "anchor": "Solution 2.2"
   },
   "misconception": "more paraphrases mean more independent observations"
  }
 ]
});
