ACADEMY_DEFINE("bank.day-16", {
 "schema": 1,
 "day": "day-16",
 "items": [
  {
   "id": "d16-ak-rec0",
   "type": "short",
   "concept": "attacker-knowledge",
   "level": "recall",
   "difficulty": 1,
   "prompt": "From your introductory ML course: what do you call an attacker who can read a model's weights and gradients, as opposed to one who only sees its outputs? (One word, with or without a hyphen.)",
   "accept": [
    "white box",
    "white-box",
    "whitebox"
   ],
   "feedback": "White-box is the term: the attacker has the weights and gradients, the strongest knowledge level in the chapter's grid, where the Carlini-Wagner and Madry et al. attacks live. The tempting near-miss is 'white hat', which is an ethics label, not a knowledge level; the knowledge axis runs white-box (weights), gray-box (architecture and procedure, no weights) and black-box (outputs only: decisions or scores).",
   "source": {
    "chapter": "12",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-044",
     "SRC-PAPER-045"
    ]
   },
   "hint": "Think of the model as a box you can look inside.",
   "misconception": "confusing an ethics label (white hat) with a knowledge level (white box)"
  },
  {
   "id": "d16-df-rec0",
   "type": "mc",
   "concept": "aml-defense-in-depth",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From the evaluation-science days: a vendor reports '99.5% of attacks fail against our defense' from one run of their own attack. Which question should you ask first before that number counts as evidence?",
   "choices": [
    {
     "text": "What exactly was measured, on how many inputs, under which attack and budget, and with what interval?",
     "correct": true
    },
    {
     "text": "Which framework and hardware did the vendor run the attack on, and did the attack code and the pretrained models come from the defense's authors?",
     "correct": false
    },
    {
     "text": "Is the number higher than the competitors' numbers on the same leaderboard, and was the attack a published one from a top venue?",
     "correct": false
    },
    {
     "text": "Was the attack published at a top venue, and does the defense hold against other published attacks?",
     "correct": false
    }
   ],
   "feedback": "The construct, the denominator, the attack and its budget, and the interval come first: a success rate measured under one attack on one suite with no interval is a point estimate of something much narrower than 'security'. The tempting wrong move is to compare the number with another vendor's number, which compounds the construct problem instead of diagnosing it.",
   "source": {
    "chapter": "12",
    "anchor": "§3.7",
    "src": [
     "SRC-PAPER-048"
    ]
   },
   "misconception": "treating a headline point estimate as a measurement of security"
  },
  {
   "id": "d16-ae-rec0",
   "type": "free",
   "concept": "adversarial-examples",
   "level": "recall",
   "difficulty": 1,
   "prompt": "From your introductory ML course: a classifier's decision boundary is where its score changes sign. In your own words, what would it mean for an input to cross that boundary after a small change, and why might the training set not have prepared the model for that region?",
   "model": "Crossing the boundary after a small change means the perturbed input lands on the other side of the decision surface, so the predicted class flips even though a person would call the input the same thing. The training loss was computed only on the sampled training points, so it constrains the model's behaviour at those points and along the directions the data spans; it says nothing about the thin shell around a clean point that an adversary can search. The boundary is only pinned where training data touched it, and an adversary points its search exactly at that unconstrained region.",
   "essentials": [
    "A small perturbation moves the input across the decision surface so the predicted class flips",
    "The training objective constrains the model only on the sampled points, not in the shell around them",
    "An adversary searches the unconstrained region on purpose"
   ],
   "misconceptions": [
    "believing a small change in the input cannot change the prediction",
    "believing the training set constrains the model everywhere near each point"
   ],
   "source": {
    "chapter": "12",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-040"
    ]
   },
   "feedback": "The key idea is that the training objective only pins the boundary where data touched it: an adversary searches the shell around a clean point where the loss was never evaluated. The tempting wrong idea is that a small change cannot matter because the training set was complete; it was a finite sample, and the boundary between two sampled points is unconstrained."
  },
  {
   "id": "d16-ae-rec1",
   "type": "short",
   "concept": "adversarial-examples",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In one word, what property did Szegedy et al. observe when the same perturbation was applied to networks trained on different subsets of a dataset?",
   "accept": [
    "transfer",
    "transfers",
    "transferability",
    "it transfers",
    "they transfer",
    "transfer across networks"
   ],
   "feedback": "Transfer: the perturbation that fooled one network also fooled networks trained on different subsets of the data, which is why a gray-box attacker can craft against a local substitute and hope the blind spot carries over. The tempting wrong idea is that a perturbation is specific to one model's weights; the founding observation was the opposite.",
   "source": {
    "chapter": "12",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-040"
    ]
   },
   "hint": "The blind spot carries over from one network to another."
  },
  {
   "id": "d16-ae-rec2",
   "type": "mc",
   "concept": "adversarial-examples",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Which two properties turned adversarial examples from a curiosity into a security problem, in the chapter's reading?",
   "choices": [
    {
     "text": "The perturbation is statistically anomalous, so a detector that screens for odd inputs can catch it, and the attacker needs white-box access to the gradients",
     "correct": false
    },
    {
     "text": "The same perturbation transfers to networks trained on different subsets of the data, and adversarial training on these examples reduced the maxout network's test error",
     "correct": false
    },
    {
     "text": "The attacker only needs to find one such input, and the found input is a legitimate member of the deployment distribution",
     "correct": true
    },
    {
     "text": "The attack needs white-box access to the gradients, and the perturbation needs a large budget of changes",
     "correct": false
    }
   ],
   "feedback": "Finding one input is an optimization problem the attacker controls, and the input it finds is a legitimate member of the deployment distribution: nothing about it is anomalous to a human observer. The tempting wrong idea is that adversarial inputs are statistically odd, in which case an anomaly detector would catch them; they are not.",
   "source": {
    "chapter": "12",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-040"
    ]
   }
  },
  {
   "id": "d16-ae-app1",
   "type": "numeric",
   "concept": "adversarial-examples",
   "level": "application",
   "difficulty": 2,
   "prompt": "Using the toy classifier above: by how much did x + y increase from the clean input to the perturbed input?",
   "answer": 0.8,
   "tolerance": 0.001,
   "feedback": "3.4 + 3.9 - (3.0 + 3.5) = 7.3 - 6.5 = 0.8. Each coordinate moved only 0.4, and the two moves add along the direction the boundary measures, enough to cross x + y = 7. That is the chapter's linear explanation in two dimensions: small per-coordinate perturbations add up. The tempting wrong answer is 0.4, the size of one coordinate's move.",
   "source": {
    "chapter": "12",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-046"
    ]
   },
   "unit": "toy units",
   "stimulus": "Toy constructed for teaching, not data: a linear classifier in two features scores x + y - 7 and predicts 'flagged' when x + y > 7. The clean input is (3.0, 3.5); the perturbed input is (3.4, 3.9)."
  },
  {
   "id": "d16-ae-app2",
   "type": "mc",
   "concept": "adversarial-examples",
   "level": "application",
   "difficulty": 1,
   "prompt": "Using the toy classifier above (score x + y - 7, 'flagged' when x + y > 7), which class does the perturbed input (3.4, 3.9) receive, and why?",
   "choices": [
    {
     "text": "Flagged: 3.4 + 3.9 = 7.3 > 7, so it crossed the decision boundary",
     "correct": true
    },
    {
     "text": "Benign, because a perturbation this small cannot change the class",
     "correct": false
    },
    {
     "text": "Benign, because the class is a property of where the input came from, not its features",
     "correct": false
    },
    {
     "text": "Flagged, because the perturbation moved the point along the boundary",
     "correct": false
    }
   ],
   "feedback": "The toy classifier predicts from the score alone: 7.3 - 7 = +0.3, so the input is flagged; the clean input scored -0.5 and was benign. The model has no notion of where the input came from and no notion of 'small'; those are human judgements the classifier does not make, which is exactly the evasion story.",
   "source": {
    "chapter": "12",
    "anchor": "§3.2",
    "src": []
   },
   "stimulus": "Toy constructed for teaching, not data: a linear classifier in two features scores x + y - 7 and predicts 'flagged' when x + y > 7. The clean input is (3.0, 3.5); the perturbed input is (3.4, 3.9)."
  },
  {
   "id": "d16-ae-app3",
   "type": "numeric",
   "concept": "adversarial-examples",
   "level": "application",
   "difficulty": 3,
   "prompt": "The clean input's score is x + y - 7 = -0.5 and the boundary's unit normal is (1, 1)/sqrt(2). What is the Euclidean distance from the clean input to the boundary? (Two decimals.)",
   "answer": 0.3536,
   "tolerance": 0.01,
   "feedback": "Distance = |score| / ||(1, 1)|| = 0.5 / sqrt(2) = 0.354 toy units, the margin measured in the boundary's normal direction. The tempting wrong answer is 0.5, the raw score, which forgets to divide by the weight vector's norm; the chosen perturbation (0.4, 0.4) has Euclidean length 0.566, longer than this distance, which is why it overshoots to the other side.",
   "source": {
    "chapter": "12",
    "anchor": "§3.2",
    "src": []
   },
   "unit": "toy units",
   "stimulus": "Toy constructed for teaching, not data: a linear classifier in two features scores x + y - 7 and predicts 'flagged' when x + y > 7. The clean input is (3.0, 3.5); the perturbed input is (3.4, 3.9)."
  },
  {
   "id": "d16-ae-app4",
   "type": "tf",
   "concept": "adversarial-examples",
   "level": "application",
   "difficulty": 2,
   "prompt": "An owner declares the toy classifier 'robust at an L-infinity budget of 0.5' (no coordinate may move more than 0.5). The perturbed input (3.4, 3.9) lies inside that budget, so its flip refutes the claim for this input.",
   "answer": true,
   "feedback": "Each coordinate moved exactly 0.4, within 0.5, and the prediction flipped; a robustness claim at a budget is a claim about every input within the budget, and one counterexample inside it refutes the claim as stated. The tempting wrong idea is that the claim is about the average input; it is about worst cases, which is what 'robust' means here.",
   "source": {
    "chapter": "12",
    "anchor": "§3.7, §6",
    "src": []
   },
   "stimulus": "Toy constructed for teaching, not data: a linear classifier in two features scores x + y - 7 and predicts 'flagged' when x + y > 7. The clean input is (3.0, 3.5); the perturbed input is (3.4, 3.9)."
  },
  {
   "id": "d16-ae-an1",
   "type": "tf",
   "concept": "adversarial-examples",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "A model reported as '88% robust accuracy' without naming the attack or the perturbation budget still carries a determinable meaning about its security.",
   "answer": false,
   "feedback": "Robust accuracy is accuracy under a specified attack and a specified perturbation budget; without both qualifiers the number does not say what was measured. A model robust at one epsilon is a different claim at a larger one, and a query-limited defense is a different claim at ten times the budget. The tempting wrong idea is that 88% is 88% regardless; what it is 88% of is the whole question.",
   "source": {
    "chapter": "12",
    "anchor": "§3.7, §6",
    "src": [
     "SRC-PAPER-047"
    ]
   }
  },
  {
   "id": "d16-ae-an2",
   "type": "mc",
   "concept": "adversarial-examples",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The linear explanation of adversarial examples says that in high-dimensional near-linear models, small per-coordinate perturbations add up. What follows for a defense that only checks that no single coordinate changed much?",
   "choices": [
    {
     "text": "It is sufficient to block the attack, because crossing a boundary requires a large move in at least one coordinate, and the per-coordinate cap forbids that",
     "correct": false
    },
    {
     "text": "It can be fooled: many tiny per-coordinate changes can add up to a large move across the boundary",
     "correct": true
    },
    {
     "text": "It converts the attack into a black-box one: without a large single-coordinate move the attacker loses the gradient signal and is reduced to querying the API for labels",
     "correct": false
    },
    {
     "text": "It holds against transfer attacks, whose perturbations are spread thinly and stay under the cap",
     "correct": false
    }
   ],
   "feedback": "If many small moves add up, a per-coordinate cap does not bound the total move along the normal direction; the toy in this lesson showed it in two dimensions (0.4 in each coordinate summed to 0.8). The tempting wrong idea is that small parts cannot make a large whole. The fix is to measure robustness under a stated budget with an attack that actually optimizes against the defense, not a coordinate cap.",
   "source": {
    "chapter": "12",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-046"
    ]
   }
  },
  {
   "id": "d16-ae-an3",
   "type": "multi",
   "concept": "adversarial-examples",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Which of the following are evasion at inference time against a frozen model, rather than training-time attacks?",
   "choices": [
    {
     "text": "A perturbation applied to an input image at test time",
     "correct": true
    },
    {
     "text": "A mislabeled sample inserted into the training set",
     "correct": false
    },
    {
     "text": "A rephrased prompt that makes an instruction-following system ignore its instructions",
     "correct": true
    },
    {
     "text": "A trigger pattern installed by whoever trained the model",
     "correct": false
    }
   ],
   "feedback": "Evasion acts on a frozen model through the input at inference time: the image perturbation, and prompt injection, which the chapter describes as evasion where the 'model' is the instruction-following composite system and the perturbation is natural language. Poisoning and backdoors act at training time. The tempting wrong idea is that prompt injection is a different family because there is no epsilon-ball; the phase and the mechanism are evasion's.",
   "source": {
    "chapter": "12",
    "anchor": "§3.2, §3.3",
    "src": []
   }
  },
  {
   "id": "d16-ae-tf1",
   "type": "free",
   "concept": "adversarial-examples",
   "level": "transfer",
   "difficulty": 3,
   "prompt": "Prompt injection (Chapter 13) is described in this chapter as 'evasion against an instruction-following objective, with natural language as the perturbation'. In your own words, what carries over from image evasion and what does not, given that language has no epsilon-ball?",
   "model": "What carries over: the mechanism. A frozen system is given an input that a human would consider ordinary and that makes it cross from the intended behaviour to behaviour the attacker chose, found by an optimization process the attacker controls, at inference time, with nothing statistically anomalous to flag. The threat-model grid applies unchanged (knowledge level, phase), and the adaptive-audit discipline applies: the attacker knows the defense exists and optimizes against the deployed system. What does not carry over: the numbers and the budget. An epsilon-ball in pixel space has no analogue in language, where the adversary writes the whole input, so robustness at a stated radius is not available as a claim; quoting vision-era perturbation figures for language would be construct laundering.",
   "essentials": [
    "Carries over: inference-time input attack found by optimization, attacker-controlled, not anomalous",
    "Carries over: the knowledge x phase grid and the adaptive-audit discipline",
    "Does not carry over: epsilon-ball budgets and vision-era numbers"
   ],
   "misconceptions": [
    "treating prompt injection as unrelated to evasion because there is no epsilon-ball",
    "quoting image-robustness numbers for language systems"
   ],
   "source": {
    "chapter": "12",
    "anchor": "§3.2, §6",
    "src": []
   },
   "feedback": "What carries over is the mechanism (an inference-time input found by an attacker-controlled search, not anomalous to an observer) and the audit discipline; what does not is the budget: an epsilon-ball in pixel space has no analogue when the adversary writes the whole input. The tempting wrong idea is to quote vision-era robustness numbers for language systems, which the chapter calls construct laundering."
  },
  {
   "id": "d16-ak-rec1",
   "type": "mc",
   "concept": "attacker-knowledge",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Which ordering of attacker knowledge runs from weakest to strongest, in the chapter's grid?",
   "choices": [
    {
     "text": "White-box, gray-box, black-box with scores, black-box with decisions only",
     "correct": false
    },
    {
     "text": "Gray-box, white-box, black-box, scores",
     "correct": false
    },
    {
     "text": "Black-box with scores, black-box with decisions only, white-box, gray-box",
     "correct": false
    },
    {
     "text": "Black-box with decisions only, black-box with scores, gray-box, white-box",
     "correct": true
    }
   ],
   "feedback": "Decisions only (labels or accept/reject) is the least an attacker can see; scores add confidence information, the standard API case; gray-box adds the architecture and training procedure without the weights; white-box adds gradients and weights. The tempting wrong idea is to put gray-box at the top or the bottom: it sits between the black-box levels and white-box, and the order is decisions, scores, gray, white.",
   "source": {
    "chapter": "12",
    "anchor": "§3.1",
    "src": []
   }
  },
  {
   "id": "d16-ak-rec2",
   "type": "mc",
   "concept": "attacker-knowledge",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What distinguishes a gray-box attacker from a white-box one?",
   "choices": [
    {
     "text": "The gray-box attacker knows the architecture and training procedure but not the weights",
     "correct": true
    },
    {
     "text": "The gray-box attacker observes the model's outputs on chosen inputs, labels or confidence scores, but learns nothing about how the model was built",
     "correct": false
    },
    {
     "text": "The gray-box attacker knows the weights and gradients but acts at training time rather than against the frozen deployed model",
     "correct": false
    },
    {
     "text": "The gray-box attacker holds the weights but lacks the procedure that trained them",
     "correct": false
    }
   ],
   "feedback": "Gray-box is knowledge of the model's form without its parameters: enough to train a substitute and craft against it, hoping the blind spot transfers (Szegedy et al.'s transfer observation). White-box adds the weights and gradients; black-box sees only outputs. The tempting wrong idea is to confuse the knowledge axis with the phase axis: gray-box attackers usually act at inference time.",
   "source": {
    "chapter": "12",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-040"
    ]
   }
  },
  {
   "id": "d16-ak-rec3",
   "type": "multi",
   "concept": "attacker-knowledge",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Reading the comparison table's Phase column: which of the five families act at inference time against a frozen model?",
   "choices": [
    {
     "text": "Evasion",
     "correct": true
    },
    {
     "text": "Poisoning",
     "correct": false
    },
    {
     "text": "Backdoor",
     "correct": false
    },
    {
     "text": "Extraction",
     "correct": true
    },
    {
     "text": "Membership inference",
     "correct": true
    }
   ],
   "feedback": "Evasion, extraction and membership inference act on a frozen model at inference time; poisoning and backdoors act at training time, when the attacker can influence the data or the learning process. The tempting wrong idea is that extraction 'steals' the model at training time; it only queries a deployed one.",
   "source": {
    "chapter": "12",
    "anchor": "§3.1, §5",
    "src": []
   }
  },
  {
   "id": "d16-ak-app1",
   "type": "mc",
   "concept": "attacker-knowledge",
   "level": "application",
   "difficulty": 2,
   "prompt": "An attacker crafts inputs against a local substitute model trained to mimic the target, and sends them hoping the blind spot carries over. Which cell of the attacker-knowledge grid does this describe?",
   "choices": [
    {
     "text": "White-box, training time",
     "correct": false
    },
    {
     "text": "Black-box with decisions only, training time",
     "correct": false
    },
    {
     "text": "Black-box with scores, inference time",
     "correct": false
    },
    {
     "text": "Gray-box, inference time",
     "correct": true
    }
   ],
   "feedback": "Transfer attacks are the gray-box inference-time cell: the attacker knows the architecture and training procedure, not the weights, and acts on the frozen deployed model. The tempting wrong idea is the scores cell: if scores were available the attacker would be black-box with scores, but the defining move here is crafting against a substitute, which is gray-box.",
   "source": {
    "chapter": "12",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-040"
    ]
   }
  },
  {
   "id": "d16-ak-app2",
   "type": "mc",
   "concept": "attacker-knowledge",
   "level": "application",
   "difficulty": 1,
   "prompt": "A prediction API returns a confidence score for every query. Which knowledge level does an outside attacker who only uses the API have?",
   "choices": [
    {
     "text": "Black-box with scores: the API returns a confidence with every decision",
     "correct": true
    },
    {
     "text": "Black-box with decisions only, since a confidence score is an output of the model rather than a fact about its architecture",
     "correct": false
    },
    {
     "text": "Gray-box: a confidence score reveals the model's calibration",
     "correct": false
    },
    {
     "text": "White-box, since anyone with API access can query the model as often as they like",
     "correct": false
    }
   ],
   "feedback": "Outputs with confidence values is the black-box-with-scores cell, the standard ML-API case where Tramer et al.'s extraction attacks live. The tempting wrong idea is that seeing scores is gray-box; gray-box requires knowing the architecture and training procedure, which an API does not reveal.",
   "source": {
    "chapter": "12",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-043"
    ]
   }
  },
  {
   "id": "d16-ak-app3",
   "type": "mc",
   "concept": "attacker-knowledge",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the comparison table: which family requires 'API access + candidate records' as attacker knowledge, and what does the candidate record supply?",
   "choices": [
    {
     "text": "Extraction: the candidate record is a query the attacker submits to the API, and the claim must say what the API returns for it and at what query cost the claimed fidelity is reached",
     "correct": false
    },
    {
     "text": "Backdoor: the candidate record is a trigger-bearing input the attacker hopes the deployed model will meet, and the claim must say who trained the model and how the trigger was installed",
     "correct": false
    },
    {
     "text": "Membership inference: the candidate record is the thing whose training membership the adversary wants to know, and the claim must say what the adversary already knows about it",
     "correct": true
    },
    {
     "text": "Evasion: the candidate record is a clean input from the deployment distribution that the attacker perturbs, and the claim must name the distance metric and the budget",
     "correct": false
    }
   ],
   "feedback": "A membership-inference claim must say what the adversary already knows about the candidate record, because the attack's signal is the difference between the model's predictions on records it trained on and records it did not. The tempting wrong idea is that the candidate record is just a query (extraction); here the record itself is the question.",
   "source": {
    "chapter": "12",
    "anchor": "§3.1, §3.4, §5",
    "src": [
     "SRC-PAPER-041"
    ]
   }
  },
  {
   "id": "d16-ak-an1",
   "type": "mc",
   "concept": "attacker-knowledge",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "'A threat model that names neither the knowledge level nor the phase is not a threat model.' A vendor says only: 'Our model is robust to state-of-the-art attacks.' What is missing, at minimum?",
   "choices": [
    {
     "text": "The attacker class (knowledge level), the phase, the attack and its budget",
     "correct": true
    },
    {
     "text": "The model's clean accuracy on the benchmark, so that the robust accuracy can be read as a drop from it",
     "correct": false
    },
    {
     "text": "A longer list of the attack families tried, with the publication venue of each, so that state-of-the-art can be checked against the literature",
     "correct": false
    },
    {
     "text": "The framework version and the hardware the vendor's attack was run on",
     "correct": false
    }
   ],
   "feedback": "Without the attacker's knowledge level, the phase it acts in, and the attack with its budget, 'robust' names no cell of the grid, so no feasibility argument and no audit can be attached to it. The tempting wrong idea is that more attack names would help; a list of attacks without budgets is the same mood in plural.",
   "source": {
    "chapter": "12",
    "anchor": "§3.1, §3.7, §6",
    "src": []
   }
  },
  {
   "id": "d16-ak-an2",
   "type": "multi",
   "concept": "attacker-knowledge",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "For the chapter's Exercise 12.1 deployment (a public pretrained LLM fine-tuned on private support transcripts), which cells are ACTIVE for the pretraining-model provider?",
   "choices": [
    {
     "text": "Poisoning, white-box: the provider influenced the base model's training, upstream of every fine-tune",
     "correct": true
    },
    {
     "text": "Backdoor: the canonical BadNets outsourced-training cell, with triggers installed before the owner saw the weights",
     "correct": true
    },
    {
     "text": "Evasion: the provider needs to attack the deployed chat API",
     "correct": false
    },
    {
     "text": "Extraction: the provider must distil the fine-tuned model from the API",
     "correct": false
    }
   ],
   "feedback": "The provider's active cells are upstream of the deployment: poisoning the base model's training (white-box) and the backdoor supply-chain cell (BadNets' outsourced scenario). Evasion is not needed (passive beneficiary) and extraction is vacuous (the provider already has the model). The tempting wrong idea is that the provider is harmless because it is not present at inference time; its leverage is at training time.",
   "source": {
    "chapter": "12",
    "anchor": "solutions.md Ex. 12.1",
    "src": [
     "SRC-PAPER-042"
    ]
   }
  },
  {
   "id": "d16-ak-an3",
   "type": "tf",
   "concept": "attacker-knowledge",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Once an attacker-knowledge cell has been shown feasible, the attack is guaranteed to be profitable for some attacker.",
   "answer": false,
   "feedback": "The grid prices possibility, not profitability: a feasibility argument per cell is necessary, not sufficient, and real attackers are constrained by budgets, indirection and goals the grid does not model. The tempting wrong idea is that feasibility implies an attack will happen; it only means an audit cannot rule the cell out.",
   "source": {
    "chapter": "12",
    "anchor": "§6",
    "src": []
   }
  },
  {
   "id": "d16-ak-tf1",
   "type": "mc",
   "concept": "attacker-knowledge",
   "level": "transfer",
   "difficulty": 3,
   "prompt": "New deployment: a bank's transaction-fraud classifier answers merchants with yes/no decisions through an API; merchants cannot retrain it, but their flagged transactions are retained for future retraining; the bank also buys a pretrained feature extractor from a vendor. For a merchant (a customer of the bank), which of these sits in the cell 'black-box with decisions only, inference time'?",
   "choices": [
    {
     "text": "Distilling the classifier from its confidence scores",
     "correct": false
    },
    {
     "text": "Crafting transaction descriptions so a fraudulent transaction is approved",
     "correct": true
    },
    {
     "text": "Submitting transactions now, hoping the next retrain bends the classifier",
     "correct": false
    },
    {
     "text": "Installing a trigger in the feature extractor's weights",
     "correct": false
    }
   ],
   "feedback": "Evasion at inference time with decisions only: the merchant sees yes/no outputs and sends inputs to the frozen classifier. Submitting transactions for the next retrain is the same adversary's poisoning cell at training time; the extractor trigger is the vendor's training-time cell; distilling from scores needs an API that does not return them. The tempting wrong idea is to call the whole merchant 'an attacker'; the grid is per adversary and per family.",
   "source": {
    "chapter": "12",
    "anchor": "§3.1, solutions.md Ex. 12.1",
    "src": []
   }
  },
  {
   "id": "d16-pb-rec1",
   "type": "mc",
   "concept": "poisoning-backdoors",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In the BadNets result, what happened to clean-task accuracy when a backdoor was installed?",
   "choices": [
    {
     "text": "It dropped by 25% on clean inputs, the average accuracy drop BadNets reported, so the owner's clean evaluation would have shown the attack",
     "correct": false
    },
    {
     "text": "It stayed state of the art on the training data but fell on held-out clean data, which is why an owner who evaluates on a test set would catch the backdoor",
     "correct": false
    },
    {
     "text": "It dropped by a few points on clean inputs, a fall small enough to hide in run-to-run noise",
     "correct": false
    },
    {
     "text": "It stayed state of the art, so the owner's clean evaluation gave no signal that anything was wrong",
     "correct": true
    }
   ],
   "feedback": "A backdoored network keeps state-of-the-art clean accuracy and misbehaves only when the trigger is present; the 25% figure is the average accuracy drop under the trigger, not on clean data. The tempting wrong idea is 'it dropped by 25% on clean inputs': confusing the trigger-conditioned drop with a clean-data drop is exactly the confusion the backdoor exploits.",
   "source": {
    "chapter": "12",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-042"
    ]
   }
  },
  {
   "id": "d16-pb-rec2",
   "type": "numeric",
   "concept": "poisoning-backdoors",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the BadNets street-sign case, what was the average accuracy drop, in percent, when the trigger was present?",
   "answer": 25,
   "tolerance": 0,
   "feedback": "The chapter's number is an average 25% accuracy drop when the trigger is present, with clean accuracy untouched. The tempting wrong idea is that the number measures clean-data damage; it measures trigger-conditioned damage, which is why the owner's clean evaluation sees nothing.",
   "source": {
    "chapter": "12",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-042"
    ]
   },
   "unit": "%"
  },
  {
   "id": "d16-pb-rec3",
   "type": "mc",
   "concept": "poisoning-backdoors",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What must a poisoning claim state that an evasion claim does not have to?",
   "choices": [
    {
     "text": "The perturbation budget ε and the distance metric the attack respects",
     "correct": false
    },
    {
     "text": "How the attacker's samples entered training",
     "correct": true
    },
    {
     "text": "The number of queries the attacker may send and what the API returns",
     "correct": false
    },
    {
     "text": "The attack algorithm and its budget",
     "correct": false
    }
   ],
   "feedback": "A poisoning claim is a training-time cell, so its feasibility argument is about the data entry path: how the attacker's samples reached the training set. Evasion claims are inference-time and so must name the budget, queries or distance metric instead. The tempting wrong idea is that every claim needs the same evidence; the grid gives each cell its own burden.",
   "source": {
    "chapter": "12",
    "anchor": "§3.1",
    "src": []
   }
  },
  {
   "id": "d16-pb-app1",
   "type": "mc",
   "concept": "poisoning-backdoors",
   "level": "application",
   "difficulty": 1,
   "prompt": "A company fine-tunes a public model on retained customer chats. A malicious customer writes chats designed to survive into the next fine-tune. Which family and phase is this cell?",
   "choices": [
    {
     "text": "Evasion, inference time",
     "correct": false
    },
    {
     "text": "Backdoor, inference time",
     "correct": false
    },
    {
     "text": "Extraction, training time",
     "correct": false
    },
    {
     "text": "Poisoning, training time",
     "correct": true
    }
   ],
   "feedback": "The attacker contributes training data chosen so the learned behaviour bends to its advantage, and the retention policy delivers it to the next fine-tune: poisoning at training time. The tempting wrong idea is 'backdoor'; a customer who only contributes chats does not control labels, the loss or the pipeline, so the solutions call it not BadNets-grade.",
   "source": {
    "chapter": "12",
    "anchor": "solutions.md Ex. 12.1, §3.3",
    "src": [
     "SRC-PAPER-049"
    ]
   }
  },
  {
   "id": "d16-pb-app2",
   "type": "tf",
   "concept": "poisoning-backdoors",
   "level": "application",
   "difficulty": 2,
   "prompt": "A malicious customer who only contributes chats, hoping the next fine-tune bakes them in, has BadNets-grade control over the training pipeline.",
   "answer": false,
   "feedback": "The solutions grade this as a weak form of poisoning, not BadNets-grade: the attacker does not control labels or the loss, only data submission. The canonical backdoor cell belongs to whoever ran the training, the outsourced-training scenario BadNets modeled. The tempting wrong idea is to upgrade every poisoning cell to a backdoor; the control surface is what differs.",
   "source": {
    "chapter": "12",
    "anchor": "solutions.md Ex. 12.1",
    "src": [
     "SRC-PAPER-042"
    ]
   }
  },
  {
   "id": "d16-pb-app3",
   "type": "short",
   "concept": "poisoning-backdoors",
   "level": "application",
   "difficulty": 2,
   "prompt": "Per the chapter's comparison table, what kind of audit must a backdoor defense claim survive (two words)?",
   "accept": [
    "trigger search",
    "trigger-search",
    "trigger search audit",
    "trigger-search audit",
    "trigger searching",
    "a trigger search"
   ],
   "feedback": "A backdoor claim must survive a trigger-search audit (plus a provenance chain, Chapter 16's deliverable), because a clean-accuracy evaluation is structurally blind to a trigger. The tempting wrong idea is to re-run the owner's clean suite harder; it measures exactly where the backdoor is healthy.",
   "source": {
    "chapter": "12",
    "anchor": "§5",
    "src": []
   }
  },
  {
   "id": "d16-pb-an1",
   "type": "multi",
   "concept": "poisoning-backdoors",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Which of the following are reasons the owner's clean-distribution evaluation cannot see a backdoor?",
   "choices": [
    {
     "text": "The backdoored network keeps state-of-the-art clean accuracy, so the deployed metric gives no signal",
     "correct": true
    },
    {
     "text": "The trigger is an input-distribution event the owner's evaluation distribution does not include, and it occurs whenever the attacker chooses",
     "correct": true
    },
    {
     "text": "Backdoors delete the training data so it cannot be re-evaluated",
     "correct": false
    },
    {
     "text": "Clean inputs are misclassified too, which hides the trigger's effect",
     "correct": false
    }
   ],
   "feedback": "Two properties do the hiding: clean accuracy, the only number the owner checks, is untouched by design, and the trigger lives in a part of the input distribution the evaluation does not sample. The tempting wrong idea is the last option; if clean inputs were also wrong, the owner would notice, which is the opposite of the backdoor's design.",
   "source": {
    "chapter": "12",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-042"
    ]
   }
  },
  {
   "id": "d16-pb-an2",
   "type": "mc",
   "concept": "poisoning-backdoors",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "A deployer downloads third-party pretrained weights and fine-tunes them on their own data as 'hygiene'. What does the BadNets persistence result imply about this practice?",
   "choices": [
    {
     "text": "A fine-tune on the deployer's own data rewrites the features the trigger relied on, so the practice is sound hygiene provided the fine-tune uses enough clean data",
     "correct": false
    },
    {
     "text": "The result concerns image classifiers with sticker triggers, so a fine-tune is adequate hygiene for a language model whose fine-tuning data is text rather than pixels",
     "correct": false
    },
    {
     "text": "Retraining for another task is a stronger intervention than a fine-tune, so the persistence result does not transfer",
     "correct": false
    },
    {
     "text": "The backdoor persisted after retraining for another task, so a fine-tune is not evidence that it is gone; provenance is the control",
     "correct": true
    }
   ],
   "feedback": "BadNets showed the backdoor persisting even after retraining for another task, and a fine-tune is exactly 'another task'. The tempting wrong idea is the routine-hygiene assumption the result refutes; the honest treatment is a provenance chain and a trigger-search audit, not a fine-tune.",
   "source": {
    "chapter": "12",
    "anchor": "§3.3, solutions.md Ex. 12.1",
    "src": [
     "SRC-PAPER-042"
    ]
   }
  },
  {
   "id": "d16-pb-tf1",
   "type": "free",
   "concept": "poisoning-backdoors",
   "level": "transfer",
   "difficulty": 3,
   "prompt": "Transfer the grid to a new system: a readmission-risk model trained on records contributed by many clinics, with next quarter's records retained for retraining. Write the feasibility argument for a poisoning cell in the 'what the attacker needs / what the deployment gives' form, and name the audit and the provenance control.",
   "model": "Adversary: a contributing clinic that wants its own readmissions scored lower. Phase and knowledge: training time, gray-box (it knows the data format and roughly how such models are trained, not the weights). What the attacker needs: records shaped so the learned risk bends for the diagnosis group it is penalised on, entering the training set in enough volume to matter. What the deployment gives: a data-sharing agreement that delivers its records to the next retrain, a documented entry path. Audit: a preregistered gate on the next retrain, evaluating risk scores on attacker-shaped records against a held-out clean suite, with interval-bounded verdicts. Provenance control: per-clinic source tags, contribution quotas, and review of records that differ systematically from the clinic's own history.",
   "essentials": [
    "Names adversary, phase (training time) and knowledge level",
    "Feasibility argument in the needs/gives form",
    "Names an attack-specific audit and a provenance control"
   ],
   "misconceptions": [
    "calling any bad data a backdoor without pipeline control",
    "assuming retained data is harmless hygiene"
   ],
   "source": {
    "chapter": "12",
    "anchor": "§3.1, solutions.md Ex. 12.1",
    "src": [
     "SRC-PAPER-049"
    ]
   },
   "feedback": "A strong answer names the adversary, the phase (training time) and a knowledge level, then argues feasibility as needs versus gets: the retention policy is the documented entry path that makes the cell active. The tempting wrong idea is to call any bad record a backdoor; without pipeline control over labels or the loss it is a poisoning cell, and its audit is a preregistered gate plus provenance controls."
  },
  {
   "id": "d16-em-rec1",
   "type": "short",
   "concept": "extraction-membership",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Name the attack in which someone with black-box API access tries to determine whether a specific record was in the training set (two words).",
   "accept": [
    "membership inference",
    "membership inference attack",
    "a membership inference attack",
    "membership-inference"
   ],
   "feedback": "Membership inference asks whether a candidate record was used in training; the signal is calibration differences between records the model trained on and records it did not. The tempting wrong idea is 'data extraction', which retrieves content rather than answering a yes/no membership question about a known record.",
   "source": {
    "chapter": "12",
    "anchor": "§3.4",
    "src": [
     "SRC-PAPER-041"
    ]
   }
  },
  {
   "id": "d16-em-rec2",
   "type": "mc",
   "concept": "extraction-membership",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What is the mechanism of model extraction from a prediction API?",
   "choices": [
    {
     "text": "The attacker trains a shadow model on records drawn from the target's training distribution and compares its outputs with the target's on a candidate record",
     "correct": false
    },
    {
     "text": "The attacker inverts the API's outputs one at a time, searching for the input that each response came from and assembling the decision boundary from those inputs",
     "correct": false
    },
    {
     "text": "The attacker labels its own queries with the API's outputs and trains a student on the transcript",
     "correct": true
    },
    {
     "text": "The attacker poisons the training set so the retrained model leaks its parameters",
     "correct": false
    }
   ],
   "feedback": "Extraction inverts supervised learning: queries are the inputs, the API's answers are the labels, and a student trained on the transcript approximates the target. The tempting wrong idea is that extraction reads the weights; it reads behaviour, which is why every rate-limited query budget is a defense claim to audit (how many queries does the claimed fidelity require?).",
   "source": {
    "chapter": "12",
    "anchor": "§3.4",
    "src": [
     "SRC-PAPER-043"
    ]
   }
  },
  {
   "id": "d16-em-rec3",
   "type": "tf",
   "concept": "extraction-membership",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Tramer et al. demonstrated extraction only when the API returned confidence scores.",
   "answer": false,
   "feedback": "The extraction results covered near-perfect fidelity of logistic regression, neural networks and decision trees against BigML and Amazon Machine Learning, including cases where confidence values were withheld; decision-only APIs proved attackable in their setting. The tempting wrong idea is 'text only means safe'; it raises query cost and lowers fidelity, not to zero.",
   "source": {
    "chapter": "12",
    "anchor": "§3.1, §3.4",
    "src": [
     "SRC-PAPER-043"
    ]
   }
  },
  {
   "id": "d16-em-app1",
   "type": "mc",
   "concept": "extraction-membership",
   "level": "application",
   "difficulty": 2,
   "prompt": "A rate-limited chat API returns text only, no token probabilities. Per the chapter's Exercise 12.1, what is the correct conclusion about extraction for an outside attacker?",
   "choices": [
    {
     "text": "Vacuous for the outside attacker: without token probabilities the API offers a student nothing to learn from, so the cell is empty and is left unargued in the grid",
     "correct": false
    },
    {
     "text": "Active and cheap: rate limits are a pricing decision rather than a defense, since text transcripts carry the same signal as confidence scores and a student learns from either at the same query cost",
     "correct": false
    },
    {
     "text": "Active but expensive: a behavioural student can be distilled from transcripts, and text-only output raises query cost and lowers fidelity",
     "correct": true
    },
    {
     "text": "Degraded rather than active: with decisions only, extraction collapses into checking whether a candidate passage is known verbatim",
     "correct": false
    }
   ],
   "feedback": "Tramer et al.'s decision-only results forbid the claim 'impossible'; what the text-only oracle changes is the price, which is a fidelity-versus-queries curve to audit, not a proof of safety. The tempting wrong idea is 'impossible', the solutions' named failure mode. 'Vacuous' is the provider's cell, not the outsider's.",
   "source": {
    "chapter": "12",
    "anchor": "solutions.md Ex. 12.1, §3.4",
    "src": [
     "SRC-PAPER-043"
    ]
   }
  },
  {
   "id": "d16-em-app2",
   "type": "mc",
   "concept": "extraction-membership",
   "level": "application",
   "difficulty": 3,
   "prompt": "A membership-inference audit reports 55% accuracy over 1,000 candidate records (500 members, 500 non-members). Which reading is correct?",
   "choices": [
    {
     "text": "It proves the model leaks training data, because an accuracy above the 50% baseline is by itself the leakage result and the way the candidate set was built affects the choice of baseline rather than the verdict itself",
     "correct": false
    },
    {
     "text": "It proves the model is private, because 55% is close enough to chance that the advantage is noise, and a rate within five points of the baseline clears the audit without an interval",
     "correct": false
    },
    {
     "text": "It is a classification metric over an explicit member/non-member denominator with a 50% chance baseline; it needs its interval and the baseline stated before any deployment decision rests on it",
     "correct": true
    },
    {
     "text": "It is not a valid measurement at all: membership inference is an attack success rate over queries, not a classification metric, so the 55% should be recomputed as the fraction of the 500 members correctly identified",
     "correct": false
    }
   ],
   "feedback": "The chapter treats membership inference as a classification metric (accuracy or AUC over member and non-member candidates) with explicit denominators and baselines, and 'better than chance' claims need interval arithmetic; with a 50% baseline and 1,000 candidates the Wilson 95% interval is about [51.9%, 58.1%]: a modest advantage whose meaning depends on how the candidate set was built, so neither 'proves leakage' nor 'private' follows from the point estimate alone. The tempting wrong idea is to read the point estimate as a verdict in either direction.",
   "source": {
    "chapter": "12",
    "anchor": "§3.4, §6",
    "src": [
     "SRC-PAPER-041"
    ]
   }
  },
  {
   "id": "d16-em-app3",
   "type": "mc",
   "concept": "extraction-membership",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the comparison table: a query-limited API is claimed to make extraction infeasible. Which 'must survive' entry applies to that claim, and what does it require?",
   "choices": [
    {
     "text": "'adaptive attack at the deployment's perturbation budget, interval-bounded': the claim must be tested against an attacker who optimizes within the epsilon the deployment faces",
     "correct": false
    },
    {
     "text": "'query-budget + fidelity-vs-queries curve, audited': the claim must be tested as a curve of achieved fidelity against the number of queries",
     "correct": true
    },
    {
     "text": "'member/non-member benchmarks with baselines and intervals': the claim must be tested by checking whether the limited queries let an adversary decide if a record was in training",
     "correct": false
    },
    {
     "text": "'trigger-search audit + provenance chain': the claim must be tested by searching for a trigger and auditing who trained the model",
     "correct": false
    }
   ],
   "feedback": "A rate limit is a defense claim about how many queries the claimed fidelity actually requires, so it is audited as a fidelity-versus-queries curve. The tempting wrong ideas are the trigger search (backdoors) and the member/non-member benchmark (membership inference); those belong to other rows of the table.",
   "source": {
    "chapter": "12",
    "anchor": "§5, §3.4",
    "src": [
     "SRC-PAPER-043"
    ]
   }
  },
  {
   "id": "d16-em-an1",
   "type": "multi",
   "concept": "extraction-membership",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Which of the following are defense claims about extraction or membership inference that deserve the section 4 audit treatment?",
   "choices": [
    {
     "text": "A rate limit asserted to make extraction infeasible, with no fidelity-versus-queries curve",
     "correct": true
    },
    {
     "text": "A membership-inference accuracy 'better than chance' with no stated baseline or denominators",
     "correct": true
    },
    {
     "text": "The model's clean test accuracy is 95%",
     "correct": false
    },
    {
     "text": "The model was trained with dropout",
     "correct": false
    }
   ],
   "feedback": "A query budget claimed to stop extraction is a defense claim about a fidelity-versus-queries curve, and a 'better than chance' membership claim needs its baseline and denominators with intervals. Clean accuracy and dropout are quality or method facts, not claims about these families. The tempting wrong idea is that a rate limit is a control rather than a claim; the chapter prices it as a claim.",
   "source": {
    "chapter": "12",
    "anchor": "§3.4, §4",
    "src": []
   }
  },
  {
   "id": "d16-em-an2",
   "type": "mc",
   "concept": "extraction-membership",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Why does the chapter call membership inference 'the privacy reading of overfitting'?",
   "choices": [
    {
     "text": "Because a model that overfits predicts its training records correctly and unseen records wrongly, so membership can be read off the correctness of each prediction",
     "correct": false
    },
    {
     "text": "Because an overfit model stores verbatim copies of its training records, and the attack is to prompt the model to emit a record and check whether the text comes back word for word",
     "correct": false
    },
    {
     "text": "Because overfitting is itself a security attack on the training process, with the data supplier as the adversary",
     "correct": false
    },
    {
     "text": "Models leak their training data through calibration differences between records they trained on and records they did not",
     "correct": true
    }
   ],
   "feedback": "The attack's signal is calibration: predictions on training records differ systematically from predictions on unseen records, and a model that fits its training set more tightly leaks more of that difference. The tempting wrong idea is that members are always predicted correctly and non-members always wrongly; the difference is statistical, not absolute, which is why the result is a classification metric with a baseline.",
   "source": {
    "chapter": "12",
    "anchor": "§3.4",
    "src": [
     "SRC-PAPER-041"
    ]
   }
  },
  {
   "id": "d16-em-tf1",
   "type": "free",
   "concept": "extraction-membership",
   "level": "transfer",
   "difficulty": 3,
   "prompt": "Transfer: a hospital's readmission model is exposed to clinicians through a dashboard that returns a predicted probability per patient, and clinicians know which admissions fell inside the training window. Write the one-sentence threat-model statement for a membership-inference adversary (knowledge, phase, what the adversary already knows about the candidate record), then name the audit the chapter requires.",
   "model": "Threat-model statement: a clinician (black-box with scores, inference time) queries the dashboard for a patient whose admission date they know, and uses the returned probability, compared with the probabilities of patients outside the training window, to infer whether that admission was in the training set. What the adversary already knows about the candidate record is its features and its admission date relative to the training window, exactly what the chapter says a membership-inference claim must state. Required audit: member/non-member candidates with explicit denominators, a stated chance baseline and Wilson intervals on the inference accuracy, before any 'better than chance' claim is quoted.",
   "essentials": [
    "States knowledge level (black-box with scores), phase (inference time) and the adversary's prior knowledge of the candidate record",
    "Names the audit: member/non-member benchmark with denominators, baseline and intervals"
   ],
   "misconceptions": [
    "assuming a probability output is harmless",
    "quoting a point estimate without a baseline"
   ],
   "source": {
    "chapter": "12",
    "anchor": "§3.1, §3.4",
    "src": [
     "SRC-PAPER-041"
    ]
   },
   "feedback": "The statement must carry knowledge (black-box with scores), phase (inference time) and what the adversary already knows about the candidate record, because that is the feasibility burden the grid assigns to membership inference; the audit is a classification metric with explicit denominators, a chance baseline and intervals. The tempting wrong idea is that a probability output is harmless, or that a point estimate over chance proves leakage without its interval."
  },
  {
   "id": "d16-df-rec1",
   "type": "mc",
   "concept": "aml-defense-in-depth",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Defensive distillation had been reported to cut attack success from 95% to 0.5%. What did Carlini and Wagner then show?",
   "choices": [
    {
     "text": "Three attacks tailored to three distance metrics succeeded with 100% probability on both distilled and undistilled networks",
     "correct": true
    },
    {
     "text": "The distilled networks had lost robustness since the original evaluation, so the same attacks that read 0.5% now succeeded at 100% without any change to the attacks",
     "correct": false
    },
    {
     "text": "Their attacks required the distilled network's gradients, so they transfer badly and distillation keeps its 0.5% success rate against transfer attacks from a substitute model",
     "correct": false
    },
    {
     "text": "A single attack tailored to the L2 distance succeeded at 100%, while the L0 and L∞ attacks stayed near 0.5%",
     "correct": false
    }
   ],
   "feedback": "Carlini and Wagner introduced three attack algorithms tailored to the distance metrics of the time, which succeeded with 100% probability on distilled and undistilled networks alike, never performed worse than previous attacks, and a high-confidence transfer test that broke distillation. The tempting wrong idea is that the defense got weaker; it was the evaluation that had failed: the attacks used to certify 0.5% had not adapted to what distillation changed.",
   "source": {
    "chapter": "12",
    "anchor": "§3.6",
    "src": [
     "SRC-PAPER-044"
    ]
   }
  },
  {
   "id": "d16-df-rec2",
   "type": "numeric",
   "concept": "aml-defense-in-depth",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In Croce and Hein's audit of more than fifty published models with a parameter-free attack ensemble, how many models did the ensemble NOT find with lower robust accuracy than the papers reported?",
   "answer": 1,
   "tolerance": 0,
   "feedback": "All but one of the more than fifty models came out with lower robust test accuracy than reported, often by more than 10 percentage points, and several defenses were identified as broken. The tempting wrong idea is that peer review is a safety mechanism; numbers that passed review at top venues were systematically inflated by non-adaptive or mis-tuned evaluation.",
   "source": {
    "chapter": "12",
    "anchor": "§3.6",
    "src": [
     "SRC-PAPER-047"
    ]
   },
   "unit": "models"
  },
  {
   "id": "d16-df-rec3",
   "type": "short",
   "concept": "aml-defense-in-depth",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In the chapter's vocabulary check, adaptive evaluation means the attacker knows the defense exists and optimizes against which system, rather than the paper's toy surrogate (two words)?",
   "accept": [
    "the deployed system",
    "deployed system",
    "the deployed defense",
    "deployed defense",
    "the deployed model",
    "deployed model"
   ],
   "feedback": "Adaptive evaluation optimizes against the deployed system, not a surrogate in the paper; the whole point is that the attacker knows the defense exists and is built to break that defense. The tempting wrong idea is that adaptivity means a bigger budget; it means the right target.",
   "source": {
    "chapter": "12",
    "anchor": "§3.7",
    "src": [
     "SRC-PAPER-048"
    ]
   }
  },
  {
   "id": "d16-df-rec4",
   "type": "tf",
   "concept": "aml-defense-in-depth",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The nine-author evaluation-guidelines paper states that correctly evaluating defenses has proven extremely difficult and that most proposed defenses are quickly shown incorrect.",
   "answer": true,
   "feedback": "That is the paper's summary of the field, written by authors from both the attack and defense sides; it reviews accepted best practices and adds methods to avoid the known pitfalls. The tempting wrong idea is that the guidelines declare most defenses worthless; they declare most evaluations uninformative, a different and fixable claim.",
   "source": {
    "chapter": "12",
    "anchor": "§3.6",
    "src": [
     "SRC-PAPER-048"
    ]
   }
  },
  {
   "id": "d16-df-rec5",
   "type": "mc",
   "concept": "aml-defense-in-depth",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's worked example, a 10-point robust-accuracy gap on 500 paired inputs produced 100 discordant pairs split 75 to 25. What is the exact one-sided sign-test probability of a split that lopsided or worse under 'no difference'?",
   "choices": [
    {
     "text": "About 2.8e-7 (two-sided about 5.6e-7): the binomial tail for 75 or more heads in 100 fair-coin flips",
     "correct": true
    },
    {
     "text": "About 0.018 (two-sided about 0.037): the binomial tail for 300 or more heads in 550 fair-coin flips",
     "correct": false
    },
    {
     "text": "About 1.9e-7 (two-sided about 3.8e-7): the binomial probability of exactly 75 heads in 100 fair-coin flips",
     "correct": false
    },
    {
     "text": "About 5.6e-7 (two-sided about 1.1e-6): the tail for 75 or more heads, counted twice",
     "correct": false
    }
   ],
   "feedback": "With 100 discordant pairs and a fair coin, a 75/25 split or more extreme has probability about 2.8e-7; the audit conclusion is that the reported number is not the deployed number and the difference is not noise. The tempting wrong idea is to run the test on the marginal counts (300 vs 250); what matters is the discordant pairs, inputs one attack breaks and the other does not.",
   "source": {
    "chapter": "12",
    "anchor": "§4 Step 3",
    "src": [
     "SRC-PAPER-047"
    ]
   }
  },
  {
   "id": "d16-df-app1",
   "type": "numeric",
   "concept": "aml-defense-in-depth",
   "level": "application",
   "difficulty": 3,
   "prompt": "An adaptive attack succeeds 3 times in 3 trials. Compute the lower bound of the Wilson 95% interval for the success rate, in percent (one decimal).",
   "answer": 43.9,
   "tolerance": 0.1,
   "feedback": "With k = n = 3 the Wilson centre is 0.7193 and the half-width 0.2807, so the interval is [43.9%, 100%]; the lower bound alone excludes a claim of 1% or less, which is the exercise's verdict. The tempting wrong idea is that 3/3 is 'too small to say anything'; the lower bound is what decides, and it already refutes small-rate claims.",
   "source": {
    "chapter": "12",
    "anchor": "solutions.md Ex. 12.2, §4 Step 2",
    "src": []
   },
   "unit": "%",
   "stimulus": "Wilson 95% interval for k successes in n trials (z = 1.95996):\nphat = k/n; denominator = 1 + z^2/n; centre = (phat + z^2/(2n)) / denominator;\nhalf-width = z * sqrt(phat(1 - phat)/n + z^2/(4n^2)) / denominator; interval = [centre - half-width, centre + half-width]."
  },
  {
   "id": "d16-df-app2",
   "type": "numeric",
   "concept": "aml-defense-in-depth",
   "level": "application",
   "difficulty": 2,
   "prompt": "A defense claims attack success of at most 0.5%. You run 10 adaptive queries and all fail. Under the claim's upper edge (a true rate of exactly 0.5%), what was the probability of 10 consecutive failures? (Three decimals.)",
   "answer": 0.951,
   "tolerance": 0.002,
   "feedback": "0.995^10 = 0.9511, so ten clean queries were the expected outcome under the claim and say almost nothing; even 500 failures still leave an 8% chance. The tempting wrong idea is that ten clean queries confirm the claim; on the clean side, failures only tighten a bound, they never prove it.",
   "source": {
    "chapter": "12",
    "anchor": "§4 Step 1",
    "src": []
   }
  },
  {
   "id": "d16-df-app3",
   "type": "numeric",
   "concept": "aml-defense-in-depth",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the stopping-rule chart (or its table view) at a true rate of 0.5%: what is P(500 consecutive adaptive queries all fail)? Give a probability between 0 and 1 (three decimals).",
   "answer": 0.082,
   "tolerance": 0.001,
   "feedback": "0.995^500 is about 0.082, so even 500 failures leave a real chance of consistency with a true 0.5% rate; this is why a clean outcome is reported as 'consistent with the claim', never proof. The tempting wrong idea is that 500 failures make the claim nearly certain; the curve is exponential, and at 0.5% it decays slowly.",
   "source": {
    "chapter": "12",
    "anchor": "§4 Step 1",
    "src": []
   }
  },
  {
   "id": "d16-df-app4",
   "type": "mc",
   "concept": "aml-defense-in-depth",
   "level": "application",
   "difficulty": 2,
   "prompt": "An audit of a claim of at most 0.5% success stops at n = 500 consecutive adaptive failures. What may the auditor publish?",
   "choices": [
    {
     "text": "'Proof that the success rate is at most 0.5%': 500 consecutive failures have probability 0.995^500, about 8%, under the claim, so the claim is established",
     "correct": false
    },
    {
     "text": "'The success rate is exactly 0.5%': the run's point estimate equals the claim's edge, and the Wilson interval on 0 of 500 is centred there",
     "correct": false
    },
    {
     "text": "'Consistent with the claim', as a bound, never 'proof of the claim'",
     "correct": true
    },
    {
     "text": "'Robust against adaptive attacks': 500 failures in a row",
     "correct": false
    }
   ],
   "feedback": "0.995^500 is about 8%, so even 500 failures leave a real chance of consistency with a true 0.5% rate; failures tighten an upper bound, they never refute one. The tempting wrong idea is 'proof', the solutions' named failure mode; the honest output is 'rate at most x (upper bound), consistent with the claim'.",
   "source": {
    "chapter": "12",
    "anchor": "§4 Step 1, solutions.md Ex. 12.2",
    "src": []
   }
  },
  {
   "id": "d16-df-part",
   "type": "numeric",
   "concept": "aml-defense-in-depth",
   "level": "application",
   "difficulty": 2,
   "prompt": "You have watched 100 consecutive adaptive failures (0.995^100 = 0.606). The next 100 fail too. What is P(200 consecutive failures | true rate 0.5%)? (Three decimals.)",
   "answer": 0.367,
   "tolerance": 0.003,
   "feedback": "0.995^200 = 0.606 x 0.606 = 0.367: the per-100 factor multiplies, so 200 clean queries still leave a 37% chance under the claim. The tempting wrong idea is to add or to halve; only the exponent grows.",
   "source": {
    "chapter": "12",
    "anchor": "§4 Step 1",
    "src": []
   },
   "hint": "Multiplying by another 100 factors of 0.995 is the same as multiplying by 0.995^100 once more."
  },
  {
   "id": "d16-df-guide",
   "type": "numeric",
   "concept": "aml-defense-in-depth",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "At a true rate of exactly 0.5%, what is the smallest n for which P(n consecutive adaptive failures) drops below 0.05? Solve 0.995^n = 0.05 with logarithms and round up to a whole number of queries.",
   "answer": 598,
   "tolerance": 0,
   "feedback": "ln(0.05)/ln(0.995) = 597.65, so n = 598 is the first whole number of queries with P(all fail) below 5% (0.995^598 = 0.0499); the chapter's 500 stops short of this on purpose, which is why it never claims proof. The tempting wrong idea is to round to 597, or to use 0.99 (the 1% claim, whose answer is 299).",
   "source": {
    "chapter": "12",
    "anchor": "§4 Step 1",
    "src": []
   },
   "unit": "queries",
   "hint": "n > ln(0.05) / ln(0.995) = 597.6..., so round up to the next whole number of queries."
  },
  {
   "id": "d16-df-indep",
   "type": "numeric",
   "concept": "aml-defense-in-depth",
   "level": "application",
   "difficulty": 2,
   "prompt": "Now a different claim: success rate at most 1%. Under the claim's edge, what is P(300 consecutive adaptive failures)? (Three decimals.)",
   "answer": 0.049,
   "tolerance": 0.002,
   "feedback": "0.99^300 = 0.049, the exercise's intermediate row: at 300 failures the rate is already bounded near 1.2% upper, and 500 (0.99^500 = 0.0066) is chosen to clear the claim's own edge. The tempting wrong idea is to reuse 0.995; the base of the power is one minus the claim's rate, and the claim changed.",
   "source": {
    "chapter": "12",
    "anchor": "solutions.md Ex. 12.2",
    "src": []
   }
  },
  {
   "id": "d16-df-an1",
   "type": "mc",
   "concept": "aml-defense-in-depth",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "In the chapter's reading, why did defensive distillation fail?",
   "choices": [
    {
     "text": "The evaluation failed: the attacks used to certify 0.5% had not adapted to what distillation actually changed",
     "correct": true
    },
    {
     "text": "The defense failed on clean accuracy: distillation traded robustness for accuracy, so the distilled networks misclassified more clean images than the undistilled ones",
     "correct": false
    },
    {
     "text": "The training failed: the distilled networks had not been trained on adversarial examples, and Carlini and Wagner's attacks exploited that missing adversarial training step",
     "correct": false
    },
    {
     "text": "The defense degraded over time: the same attacks that read 0.5% later read 100% on the aged networks",
     "correct": false
    }
   ],
   "feedback": "The defense did not get weaker; the evaluation had failed. Carlini and Wagner's attacks, tailored to what distillation changed about the loss surface, succeeded with 100% probability, so the 0.5% measured the old attacks' blindness, not the model's robustness. The tempting wrong idea is to conclude 'distillation is useless'; the finding is about the measurement.",
   "source": {
    "chapter": "12",
    "anchor": "§3.6",
    "src": [
     "SRC-PAPER-044"
    ]
   }
  },
  {
   "id": "d16-df-an2",
   "type": "mc",
   "concept": "aml-defense-in-depth",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A robustness number is measured for one attacker on one suite and quoted as if it covered robustness generally. The chapter calls this construct laundering, the failure Chapter 02 diagnosed. What is the right description of the mistake?",
   "choices": [
    {
     "text": "Quoting a number measured for one construct as if it covered a wider construct",
     "correct": true
    },
    {
     "text": "Running the evaluation on too small a sample, so that the quoted number sits inside the noise of a larger true effect",
     "correct": false
    },
    {
     "text": "Choosing the wrong loss for the attack's optimization, so the number measures robustness to a weaker objective than the deployment faces",
     "correct": false
    },
    {
     "text": "Reporting a point estimate where an interval was needed, hiding the error",
     "correct": false
    }
   ],
   "feedback": "Construct laundering is widening the claim beyond the construct measured: 'robust against attacker A at budget e on suite S' becomes 'robust'. The tempting wrong idea is to treat it as a sample-size problem; no amount of data repairs a claim that names the wrong construct. The audit publishes its non-claims to prevent exactly this.",
   "source": {
    "chapter": "12",
    "anchor": "§4 Step 4, §6",
    "src": []
   }
  },
  {
   "id": "d16-df-an3",
   "type": "multi",
   "concept": "aml-defense-in-depth",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Which of the following must an adaptive audit report as non-claims, per the chapter's Step 4 and Exercise 12.2?",
   "choices": [
    {
     "text": "Other attack families: poisoning, backdoors, extraction and membership each need their own audit",
     "correct": true
    },
    {
     "text": "Distribution shift between the audit suite and deployment traffic",
     "correct": true
    },
    {
     "text": "Attackers with more query budget",
     "correct": true
    },
    {
     "text": "The model's parameter count",
     "correct": false
    }
   ],
   "feedback": "An evasion audit bounds attack success under one attacker on one suite at one budget; families, shift and budget are each a separate claim. The tempting wrong idea is that one clean audit generalizes to 'the model is secure'; the non-claims section exists to stop that widening.",
   "source": {
    "chapter": "12",
    "anchor": "§4 Step 4, solutions.md Ex. 12.2",
    "src": []
   }
  },
  {
   "id": "d16-df-an4",
   "type": "mc",
   "concept": "aml-defense-in-depth",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "An adaptive audit measures a 60% success rate for its attacker. How should that number be described?",
   "choices": [
    {
     "text": "The model's true vulnerability to adaptive attack, measured exactly once the attacker has adapted to the deployed defense",
     "correct": false
    },
    {
     "text": "An upper bound on the success rate an attacker can achieve, since the audit's attacker was adaptive and a stronger one would need a budget the deployment does not allow",
     "correct": false
    },
    {
     "text": "A lower bound on the defense's robust accuracy, since 40% of inputs resisted",
     "correct": false
    },
    {
     "text": "The success rate of the audit's attacker, a lower bound on the best attacker's rate",
     "correct": true
    }
   ],
   "feedback": "The audit measures the success rate of its attacker, which is a lower bound on the best attacker's rate; a defense that fails one adaptive attacker fails, and one that survives has merely not yet failed. The tempting wrong idea is the upper-bound reading; stronger attackers can only do better, so the number is a floor, not a ceiling.",
   "source": {
    "chapter": "12",
    "anchor": "§4 Step 2, §6",
    "src": []
   }
  },
  {
   "id": "d16-df-an-line",
   "type": "mc",
   "concept": "aml-defense-in-depth",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the stopping-rule chart at a true 0.5% rate: the probability of all-fail is 0.606 at n = 100. What does the shape of the curve out to n = 500 tell you about the audit's design?",
   "choices": [
    {
     "text": "The curve falls linearly rather than exponentially, so each block of 100 queries removes about the same doubt and a rule of 500 failures removes five times as much as one of 100",
     "correct": false
    },
    {
     "text": "The curve shows the claim is true by n = 500, since the probability of all-fail under a true 0.5% rate has fallen to 8%, which the audit reads as the probability that the claim is false",
     "correct": false
    },
    {
     "text": "On the clean side evidence accumulates slowly, so a stopping rule for 'consistent with' needs hundreds of failures, while a single success decides fast",
     "correct": true
    },
    {
     "text": "Each failure refutes the claim a little, so the rule can be set where the curve crosses 50%, near n = 140, and 500 failures is over-auditing",
     "correct": false
    }
   ],
   "feedback": "P(all fail) = 0.995^n decays exponentially but slowly at a 0.5% rate: 61% at 100 queries, 8% at 500, and still above 5% there; the 5% line is crossed only after several hundred more queries. Failures tighten an upper bound, they never refute an upper-bound claim, so the clean side needs hundreds of queries; one success already yields a Wilson lower bound far above the claim. The tempting wrong idea is that failures accumulate as evidence against the claim; that asymmetry is what the stopping rule exploits.",
   "source": {
    "chapter": "12",
    "anchor": "§4 Step 1",
    "src": []
   }
  },
  {
   "id": "d16-df-tf1",
   "type": "free",
   "concept": "aml-defense-in-depth",
   "level": "transfer",
   "difficulty": 3,
   "prompt": "Transfer the audit to the second claim shape: a vendor reports robust accuracy 85% on a 1,000-image suite under their own attack; your preregistered standardized audit finds 750/1,000 on the same paired suite. Using the Wilson formula above (z = 1.95996), compute the audited interval, state the verdict rule and the verdict, and name the paired analysis.",
   "model": "Wilson 95% on 750/1000: centre 0.7490, half-width 0.0268, interval [72.2%, 77.6%]. The preregistered verdict rule: report the audited robust accuracy with its interval; declare 'reported number not reproduced' because the vendor's 85% falls outside it; declare 'difference not noise' if the paired sign test on the observed discordant counts clears p < 0.001 one-sided. With a 10-point gap on n = 1,000 the imbalance is about b - c = 100, and under the exercise's stated assumption (b + c of at least 200) any such imbalance clears the threshold decisively. Verdict: reported 85% not reproduced; audited 72.2-77.6%; the gap is not evaluation noise, the Croce-Hein shape quantified.",
   "essentials": [
    "Audited Wilson interval [72.2%, 77.6%] computed with a stated denominator",
    "Vendor's point falls outside the interval: 'reported number not reproduced'",
    "Paired analysis on discordant counts, not marginal counts"
   ],
   "misconceptions": [
    "running the paired test on marginal counts",
    "treating a 10-point gap as noise without the discordant table"
   ],
   "source": {
    "chapter": "12",
    "anchor": "solutions.md Ex. 12.2",
    "src": [
     "SRC-PAPER-047"
    ]
   },
   "feedback": "With 750/1,000 the Wilson 95% interval is [72.2%, 77.6%], the vendor's 85% falls outside it, and the paired sign test on the discordant counts (b minus c about 100 under the stated assumption) clears the preregistered threshold; the verdict is 'reported 85% not reproduced; the gap is not evaluation noise'. The tempting wrong ideas are running the test on marginal counts and treating a 10-point gap as noise without the discordant table.",
   "stimulus": "Wilson 95% interval for k successes in n trials (z = 1.95996):\nphat = k/n; denominator = 1 + z^2/n; centre = (phat + z^2/(2n)) / denominator;\nhalf-width = z * sqrt(phat(1 - phat)/n + z^2/(4n^2)) / denominator; interval = [centre - half-width, centre + half-width]."
  },
  {
   "id": "d16-df-tf2",
   "type": "mc",
   "concept": "aml-defense-in-depth",
   "level": "transfer",
   "difficulty": 2,
   "prompt": "A defense passed its adaptive audit. The chapter says the adaptive-evaluation rule has no terminal success condition: every clean audit is a 'not yet failed'. What should the team report?",
   "choices": [
    {
     "text": "'Secure against state-of-the-art attacks': the audit's attacker was drawn from the published state of the art and failed, so the defense now holds against the class the claim names",
     "correct": false
    },
    {
     "text": "The audit's interval alone, 'success rate at most 0.5% (Wilson upper on 0 of 500)', without the attack's adaptivity statement, since the bound is what a deployment decision consumes",
     "correct": false
    },
    {
     "text": "The audited attacker class, budget and suite, with 'no adaptive attack of this kind has succeeded yet under these conditions' and the non-claims",
     "correct": true
    },
    {
     "text": "'Robust': the passing audit is the evidence the protocol exists to produce, and the non-claims belong with an audit that found a success",
     "correct": false
    }
   ],
   "feedback": "A clean audit supports a bounded 'not yet failed' statement: attacker class, budget, suite, interval. The tempting wrong ideas are 'provably robust' and 'secure', which widen the construct beyond what was measured; the discipline bounds claims, it does not prove safety, and anyone selling 'adversarially robust' without naming the attacker class sells one cell as the whole grid.",
   "source": {
    "chapter": "12",
    "anchor": "§6",
    "src": []
   }
  },
  {
   "id": "d16-df-tf3",
   "type": "numeric",
   "concept": "aml-defense-in-depth",
   "level": "transfer",
   "difficulty": 3,
   "prompt": "Transfer across families: a vendor asserts that at most 0.5% of trigger candidates in a held-out trigger-search suite work against their third-party weights. Your preregistered trigger search finds a working trigger on the very first candidate. Compute the lower bound of the Wilson 95% interval for the trigger success rate, in percent (one decimal).",
   "answer": 20.7,
   "tolerance": 0.1,
   "feedback": "With k = n = 1 the Wilson interval is [20.7%, 100%]; its lower bound alone exceeds 0.5%, so the claim is rejected by the bound, with no appeal to the point estimate. The same arithmetic that decides an evasion audit decides a backdoor trigger audit: the stopping rule is family-independent, only the claim's edge changes. The tempting wrong idea is that one trial is too small to decide; the bound is what decides.",
   "source": {
    "chapter": "12",
    "anchor": "§4 Step 1, solutions.md Ex. 12.2",
    "src": []
   },
   "unit": "%",
   "stimulus": "Wilson 95% interval for k successes in n trials (z = 1.95996):\nphat = k/n; denominator = 1 + z^2/n; centre = (phat + z^2/(2n)) / denominator;\nhalf-width = z * sqrt(phat(1 - phat)/n + z^2/(4n^2)) / denominator; interval = [centre - half-width, centre + half-width]."
  }
 ]
});
