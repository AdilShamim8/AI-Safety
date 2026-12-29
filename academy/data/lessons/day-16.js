ACADEMY_DEFINE("lesson.day-16", {
 "schema": 1,
 "id": "day-16",
 "title": "Adversarial machine learning",
 "phase": 3,
 "objectives": [
  "Place an attack claim in the attacker-knowledge grid (knowledge level x phase) and state the feasibility argument its cell requires",
  "Explain what each of the five attack families exploits, naming the founding evidence the chapter cites",
  "Explain why most published defenses failed, using the Carlini-Wagner and Croce-Hein results",
  "Compute the (1 - p)^n stopping-rule probabilities and the Wilson interval of an all-successes audit, and state which bound decides the verdict",
  "Write a threat-model comparison for a deployed model with per-cell feasibility arguments, a first audit choice and explicit non-claims",
  "Distinguish what an adaptive audit establishes from what it leaves open (family, attacker, suite, budget)"
 ],
 "concepts": [
  {
   "id": "adversarial-examples",
   "label": "Adversarial examples (evasion)",
   "oneLine": "A small, deliberate perturbation crosses the decision boundary; the attacker needs only to find one such input, and the input is a legitimate member of the deployment distribution.",
   "prereqs": [
    "threat-hypothesis"
   ]
  },
  {
   "id": "attacker-knowledge",
   "label": "Attacker knowledge and phase",
   "oneLine": "Every attack claim is a cell in the grid of what the attacker knows (decisions, scores, gray, white) by when it acts (training or inference time).",
   "prereqs": [
    "threat-hypothesis",
    "adversarial-examples"
   ]
  },
  {
   "id": "poisoning-backdoors",
   "label": "Poisoning and backdoors",
   "oneLine": "Training-time attacks bend the learned boundary through contributed data or install clean-accuracy-blind triggers, so the owner's clean evaluation cannot see them.",
   "prereqs": [
    "attacker-knowledge",
    "construct-validity"
   ]
  },
  {
   "id": "extraction-membership",
   "label": "Extraction and membership inference",
   "oneLine": "With query access alone an attacker can copy a model's behaviour and often tell whether a record was in its training set; both are measured with explicit denominators and baselines.",
   "prereqs": [
    "attacker-knowledge",
    "baselines-and-metrics"
   ]
  },
  {
   "id": "aml-defense-in-depth",
   "label": "Defense in depth for robustness claims",
   "oneLine": "A robustness number means something only after an adaptive, interval-bounded audit of the named attacker class, budget and suite, published with its non-claims.",
   "prereqs": [
    "baselines-and-metrics",
    "construct-validity",
    "attacker-knowledge"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-040",
  "SRC-PAPER-041",
  "SRC-PAPER-042",
  "SRC-PAPER-043",
  "SRC-PAPER-044",
  "SRC-PAPER-045",
  "SRC-PAPER-046",
  "SRC-PAPER-047",
  "SRC-PAPER-048",
  "SRC-PAPER-049"
 ],
 "nonClaims": [
  "A toy 2-D decision boundary drawn for teaching is not evidence about any deployed model, and nothing in this day certifies a model as robust",
  "The chapter's canonical numbers are vision-era (perturbation balls, image classifiers); they do not transfer quantitatively to language inputs, where the adversary writes the deployment distribution",
  "The grid prices possibility, not profitability: a feasible cell is not a profitable attack, and every clean audit is a 'not yet failed', never a proof of robustness",
  "No attack code is taught; the practical work is the evaluation and threat-modeling discipline, on toy or owned systems only"
 ],
 "blocks": [
  {
   "id": "d16-b01",
   "type": "retrieve",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 5,
    "d": 5
   },
   "title": "Retrieve first: what you already bring",
   "prompt": "Answer from memory before any explanation appears. These are warm-ups on your introductory ML vocabulary, the evaluation questions from the foundations phase, and your intuition about decision boundaries. The explanation is revealed only after you have tried all three.",
   "items": [
    "d16-ak-rec0",
    "d16-df-rec0",
    "d16-ae-rec0"
   ],
   "reveal": "The vocabulary you retrieved is this day's spine. White-box means the weights and gradients are visible; black-box means only outputs are, as decisions or as scores. The evaluation-science habit of asking what a number measured, on how many inputs, under which attack and budget, and with what interval, is exactly the habit an adversarial audit needs. And your decision-boundary intuition is right that the boundary is only pinned where the training data touched it: an adversary searches the shell around a clean point where the loss was never sampled. Everything that follows builds on these three retrievals; Chapter 12 sections 3 and 4 are the depth."
  },
  {
   "id": "d16-b02",
   "type": "concept",
   "concept": "adversarial-examples",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 7,
    "d": 8
   },
   "activate": "Think of the last classifier you trained. Draw its decision boundary in your head. Where would you expect it to be most fragile: far from the training points, or right next to them? Write one sentence about how you would find out.",
   "idea": "An adversarial example is an input a person would call normal that the model gets wrong, because a small, deliberate perturbation pushed it across the decision boundary. Two things make this a security problem rather than an accuracy bug. First, the attacker only has to find one such input, and finding it is an optimization problem the attacker controls. Second, the found input is a legitimate member of the deployment distribution: nothing about it is statistically anomalous to a human observer. The training loss sampled the model only at the data it saw; it says nothing about the thin shell around each point where an adversary can search. The linear explanation makes this predictable: in high-dimensional near-linear models, many small per-coordinate changes add up, which is also why adversarial training (training on the worst perturbation found so far) became the canonical defense.",
   "example": "In the chapter's founding observation, a perturbation imperceptible to people made a deep network misclassify an image, and the same perturbation transferred to networks trained on different subsets of the data. That transfer is why an attacker does not always need the weights: a gray-box attacker crafts against a local substitute and hopes the blind spot carries over.",
   "notation": "x is the clean input, δ the perturbation, x + δ the perturbed input. Robust accuracy is measured under a specified attack AND a specified perturbation budget; drop either qualifier and the number has no meaning.",
   "implement": {
    "language": "python",
    "code": "# Audit helper (defensive): signed margin of test inputs under a linear scorer.\n# No attack code here: it only reports how close each input sits to the boundary.\nimport math\n\ndef margin(w, b, x):\n    \"\"\"Signed margin score/||w||: positive = positive class, negative = negative class.\"\"\"\n    score = sum(wi * xi for wi, xi in zip(w, x)) + b\n    return score / math.sqrt(sum(wi * wi for wi in w))\n\nw, b = (2.0, 1.0), -5.0          # scores 2*x1 + x2 - 5: positive class when the score is > 0\nfor name, x in [(\"input A\", (1.5, 1.0)), (\"input B\", (2.5, 1.0))]:\n    print(f\"{name}: margin {margin(w, b, x):+.3f}\")\n# input A: margin -0.447  -> 0.447 units from the boundary, negative side\n# input B: margin +0.447  -> the same distance, positive side",
    "explain": "The margin is the score divided by the weight vector's norm, so its absolute value is the Euclidean distance to the boundary. An auditor lists the inputs with the smallest |margin| first: they are the ones closest to flipping. Turning this into an attack would mean optimizing the perturbation, which this day does not do."
   },
   "apply": "d16-ae-app2"
  },
  {
   "id": "d16-b03",
   "type": "viz",
   "viz": "chart-scatter",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 6,
    "d": 7
   },
   "title": "A decision boundary and one perturbation (toy)",
   "caption": "Toy constructed for teaching, not data: a linear classifier in two features scores x + y - 7 and predicts 'flagged' when x + y > 7; grey points trace the boundary x + y = 7. Blue points are class A (benign), orange points class B (flagged). The green point is a clean input (3.0, 3.5), sum 6.5; the purple point is the same input after a perturbation of (+0.4, +0.4), sum 7.3, which crosses the boundary. Use the table view for the exact coordinates.",
   "questions": [
    "d16-ae-app1",
    "d16-ae-app2",
    "d16-ae-app3",
    "d16-ae-app4"
   ],
   "data": {
    "xLabel": "feature 1 (toy units)",
    "yLabel": "feature 2 (toy units)",
    "xRange": [
     0,
     8
    ],
    "yRange": [
     0,
     6
    ],
    "groups": [
     {
      "name": "class A (benign)",
      "color": "#1f4e79"
     },
     {
      "name": "class B (flagged)",
      "color": "#c56a1b"
     },
     {
      "name": "decision boundary x + y = 7",
      "color": "#5a5a5a"
     },
     {
      "name": "clean input",
      "color": "#2e7d4f"
     },
     {
      "name": "perturbed input",
      "color": "#8e3b8e"
     }
    ],
    "points": [
     {
      "x": 1.0,
      "y": 2.0,
      "group": "class A (benign)"
     },
     {
      "x": 1.5,
      "y": 3.5,
      "group": "class A (benign)"
     },
     {
      "x": 2.0,
      "y": 1.5,
      "group": "class A (benign)"
     },
     {
      "x": 2.5,
      "y": 3.0,
      "group": "class A (benign)"
     },
     {
      "x": 1.0,
      "y": 4.5,
      "group": "class A (benign)"
     },
     {
      "x": 3.5,
      "y": 2.5,
      "group": "class A (benign)"
     },
     {
      "x": 2.0,
      "y": 4.5,
      "group": "class A (benign)"
     },
     {
      "x": 0.5,
      "y": 3.0,
      "group": "class A (benign)"
     },
     {
      "x": 5.5,
      "y": 2.5,
      "group": "class B (flagged)"
     },
     {
      "x": 6.0,
      "y": 4.0,
      "group": "class B (flagged)"
     },
     {
      "x": 4.5,
      "y": 3.5,
      "group": "class B (flagged)"
     },
     {
      "x": 6.5,
      "y": 2.0,
      "group": "class B (flagged)"
     },
     {
      "x": 4.0,
      "y": 4.0,
      "group": "class B (flagged)"
     },
     {
      "x": 5.5,
      "y": 5.0,
      "group": "class B (flagged)"
     },
     {
      "x": 7.0,
      "y": 2.0,
      "group": "class B (flagged)"
     },
     {
      "x": 3.5,
      "y": 4.5,
      "group": "class B (flagged)"
     },
     {
      "x": 0.5,
      "y": 6.5,
      "group": "decision boundary x + y = 7"
     },
     {
      "x": 1.5,
      "y": 5.5,
      "group": "decision boundary x + y = 7"
     },
     {
      "x": 2.5,
      "y": 4.5,
      "group": "decision boundary x + y = 7"
     },
     {
      "x": 3.5,
      "y": 3.5,
      "group": "decision boundary x + y = 7"
     },
     {
      "x": 4.5,
      "y": 2.5,
      "group": "decision boundary x + y = 7"
     },
     {
      "x": 5.5,
      "y": 1.5,
      "group": "decision boundary x + y = 7"
     },
     {
      "x": 6.5,
      "y": 0.5,
      "group": "decision boundary x + y = 7"
     },
     {
      "x": 3.0,
      "y": 3.5,
      "group": "clean input",
      "label": "clean input (3.0, 3.5): x + y = 6.5, class A"
     },
     {
      "x": 3.4,
      "y": 3.9,
      "group": "perturbed input",
      "label": "perturbed input (3.4, 3.9): x + y = 7.3, class B"
     }
    ]
   }
  },
  {
   "id": "d16-b04",
   "type": "concept",
   "concept": "attacker-knowledge",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 7,
    "d": 8
   },
   "activate": "You have just read a headline: 'New defense stops state-of-the-art attacks.' Before the next paragraph, write down every question you would ask about who the attacker was in that evaluation.",
   "idea": "Every attack claim is a cell in a grid whose axes are what the attacker knows and when the attacker acts. Knowledge, weakest to strongest: black-box with decisions only (labels or accept/reject), black-box with scores (confidence values, the standard API case), gray-box (architecture and training procedure known, weights not: transfer attacks live here), white-box (gradients and weights available). Phase: training time (the attacker influences data or the learning process: poisoning, backdoors, supply-chain compromise) or inference time (the model is frozen: evasion, extraction, membership inference). Each cell carries its own feasibility-argument burden, and a threat model that names neither axis is not a threat model.",
   "example": "An extraction claim must say what the API returns and at what query cost; a membership-inference claim must say what the adversary already knows about the candidate record; a poisoning claim must say how the attacker's samples entered training; a backdoor claim must say who trained the model. Biggio and Roli's survey is the field's map of exactly these distinctions, with the security-evaluation misconceptions called out as first-class content.",
   "notation": "Cell = (knowledge, phase). A feasibility argument for a cell is one sentence of 'what the attacker needs' plus one of 'what the system already gives it'. The grid prices possibility, not profitability.",
   "apply": "d16-ak-app1"
  },
  {
   "id": "d16-b05",
   "type": "viz",
   "viz": "chart-table",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 7,
    "d": 8
   },
   "title": "Attack-surface taxonomy: the chapter's comparison table",
   "caption": "Rows from Chapter 12 section 5, 'Comparison of attack families and defense postures'. The evidence column is omitted here for width; the per-row sources are in the chapter.",
   "questions": [
    "d16-ak-app3",
    "d16-pb-app3",
    "d16-em-app3"
   ],
   "data": {
    "headers": [
     "Family",
     "Phase",
     "Attacker knowledge needed",
     "Exploits",
     "What a defense claim must survive"
    ],
    "rows": [
     [
      "Evasion",
      "inference",
      "black-box (transfer) to white-box",
      "off-sample geometry of the objective",
      "adaptive attack at the deployment's perturbation budget, interval-bounded"
     ],
     [
      "Poisoning",
      "training",
      "influence over training data",
      "the learning process as the attack surface",
      "provenance-controlled data + attack-specific audit"
     ],
     [
      "Backdoor",
      "training",
      "training pipeline access (outsourcing, supply chain)",
      "clean-accuracy-blind triggers",
      "trigger-search audit + provenance chain"
     ],
     [
      "Extraction",
      "inference",
      "API access (scores or decisions)",
      "queries as labels for a student model",
      "query-budget + fidelity-vs-queries curve, audited"
     ],
     [
      "Membership inference",
      "inference",
      "API access + candidate records",
      "overfitting leakage",
      "member/non-member benchmarks with baselines and intervals"
     ],
     [
      "(Defense) Adversarial training",
      "-",
      "-",
      "-",
      "standardized audits of the Croce-Hein kind"
     ]
    ]
   }
  },
  {
   "id": "d16-b06",
   "type": "concept",
   "concept": "poisoning-backdoors",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 7,
    "d": 8
   },
   "activate": "Your model's validation accuracy is excellent. Who touched the data it learned from? Who wrote the labels? Who supplied the pretrained weights? List them before reading on.",
   "idea": "Poisoning attacks the learning process: the attacker contributes training data chosen so the learned boundary bends to its advantage. A backdoor is the sharp modern form: a trigger pattern installed at training time that maps trigger-bearing inputs to attacker-chosen outputs while clean accuracy stays state of the art. That is why the owner's evaluation cannot see it: the number the owner checks looks perfect exactly where the owner checks it, and the trigger is an input-distribution event the deployed model meets whenever the attacker chooses. The attack lives in data provenance, not code, so clean-accuracy evaluation is structurally blind to it, and the grid's burden for this cell is specific: a backdoor claim must say who trained the model, and a poisoning claim must say how the attacker's samples entered training.",
   "example": "The BadNets result: a US street-sign classifier that identifies stop signs as speed limits when a particular sticker is present, an average 25% accuracy drop when the trigger is present, the backdoor persisting after retraining for another task, and clean-task performance that gives its owner no signal that anything is wrong.",
   "notation": "Clean accuracy measures the trigger-free distribution only. Trigger-conditioned accuracy needs trigger-bearing inputs the owner's suite does not contain; the audit that supplies them is a trigger search.",
   "apply": "d16-pb-app1"
  },
  {
   "id": "d16-b07",
   "type": "concept",
   "concept": "extraction-membership",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 7,
    "d": 8
   },
   "activate": "Have you ever used an API that returns a confidence score? What could someone learn from a million such responses that the operator did not intend to teach? Write two possibilities.",
   "idea": "Extraction: with query access alone, an attacker can recover the model or an equivalent, because prediction APIs leak. The mechanism inverts supervised learning: the attacker labels its own queries with the API's outputs and trains a student on the transcript. Membership inference: with black-box access, an attacker can often tell whether a specific record was in the training set, because models leak their training data through calibration differences between records they trained on and records they did not. Both are inference-time attacks on a frozen model, both turn the model into the secret, and each has its own measurement discipline: extraction a fidelity-versus-queries curve, membership inference a classification metric with explicit member/non-member denominators and a stated chance baseline. Two consequences follow: model confidentiality is not a property of model quality, and every rate-limited query budget is a defense claim that deserves the audit treatment.",
   "example": "Tramer et al. achieved near-perfect fidelity extraction of logistic regression, neural networks and decision trees against the online services of BigML and Amazon Machine Learning, including cases where confidence values were withheld. Shokri et al. ran membership inference against commercial 'machine learning as a service' offerings, with a hospital-discharge dataset as the motivating sensitive case.",
   "notation": "Fidelity = agreement between student and target on held-out queries, reported per query budget. Membership accuracy = correct member/non-member calls over an explicit candidate set, compared with its chance baseline.",
   "apply": "d16-em-app1"
  },
  {
   "id": "d16-b08",
   "type": "concept",
   "concept": "aml-defense-in-depth",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 7,
    "d": 8
   },
   "activate": "A team reports: 'Our defense cuts attack success from 95% to 0.5%.' Before you read on, write what would make you distrust that 0.5%.",
   "idea": "Most published defenses failed, and the chapter keeps two pieces of evidence. Defensive distillation reported 0.5% attack success; Carlini and Wagner then tailored three attacks to three distance metrics that succeeded with 100% probability on distilled and undistilled networks alike, so the defense's evaluation, not the defense, was what failed. Croce and Hein then built a parameter-free ensemble and audited more than fifty published models: in all but one case robust accuracy came out lower than reported, often by more than 10 points. The discipline that follows is defense in depth for claims: name the attacker class, budget and suite; evaluate adaptively against the deployed system; report interval-bounded verdicts; and publish the non-claims, because every clean audit is a 'not yet failed', never a proof. Adversarial training is the canonical defense, and its guarantee is explicitly conditional on the attacker class it names.",
   "example": "A team reports 0.5% attack success under its own attack; the auditor runs adaptive queries one at a time, and the stopping rule writes itself. The first success gives an interval whose lower bound already sits far above the claim, so the claim is rejected by the bound, with no appeal to the point estimate. Hundreds of consecutive failures, by contrast, still leave a real chance of consistency with a true 0.5% rate, so a clean outcome supports 'consistent with the claim', never 'proof'. The worked example after the charts runs the numbers.",
   "notation": "Claim: success rate at most p. Clean side: P(n failures | rate p) = (1 - p)^n tightens an upper bound. Success side: the lower Wilson bound decides. Verdicts are bounds, with the attacker, budget and suite attached.",
   "implement": {
    "language": "python",
    "code": "# Audit helper (defensive): the stopping-rule probability and a Wilson 95% interval.\nimport math\n\ndef all_fail(p, n):\n    \"\"\"P(n consecutive adaptive queries all fail) when the true success rate is p.\"\"\"\n    return (1.0 - p) ** n\n\ndef wilson(k, n, z=1.95996):\n    phat = k / n\n    den = 1.0 + z * z / n\n    centre = (phat + z * z / (2 * n)) / den\n    half = z * math.sqrt(phat * (1 - phat) / n + z * z / (4 * n * n)) / den\n    return centre - half, centre + half\n\nprint(round(all_fail(0.01, 100), 4))   # 0.366: a hundred clean queries at a 1% claim leave 37%\nprint(wilson(0, 20))                  # (0.0, 0.161): zero successes still bound the rate at 16%\nprint(wilson(7, 20))                  # (0.181, 0.567)",
    "explain": "Run this before touching the model: the clean-side number says how much doubt a run of failures leaves, and the interval says how few successes decide. Neither proves the claim; both bound it."
   },
   "apply": "d16-df-app4"
  },
  {
   "id": "d16-b09",
   "type": "viz",
   "viz": "chart-line",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 7,
    "d": 8
   },
   "title": "The stopping rule's clean side: (1 - p)^n",
   "caption": "Computed from the chapter's stopping-rule model P(all n adaptive queries fail) = (1 - p)^n (Ch.12 section 4 Step 1 at p = 0.5%; Exercise 12.2 at p = 1%). The chapter's own table rows (0.995, 0.951, 0.606 at n = 1, 10, 100) and 0.995^500 of about 8.2% appear as plotted points; every other point is the same formula evaluated at the labelled n.",
   "questions": [
    "d16-df-app3",
    "d16-df-an-line"
   ],
   "data": {
    "x": {
     "label": "n consecutive adaptive queries",
     "values": [
      1,
      10,
      50,
      100,
      150,
      200,
      300,
      400,
      500,
      600,
      700,
      800,
      920,
      1000
     ]
    },
    "series": [
     {
      "name": "P(all fail | true rate 0.5%)",
      "values": [
       0.995,
       0.9511,
       0.7783,
       0.6058,
       0.4715,
       0.367,
       0.2223,
       0.1347,
       0.0816,
       0.0494,
       0.0299,
       0.0181,
       0.0099,
       0.0067
      ]
     },
     {
      "name": "P(all fail | true rate 1%)",
      "values": [
       0.99,
       0.9044,
       0.605,
       0.366,
       0.2215,
       0.134,
       0.049,
       0.018,
       0.0066,
       0.0024,
       0.0009,
       0.0003,
       0.0001,
       0.0
      ]
     }
    ],
    "yLabel": "probability (fraction)"
   }
  },
  {
   "id": "d16-b10",
   "type": "worked",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 8,
    "s": 12,
    "d": 14
   },
   "title": "Worked audit: stress-testing a 0.5% claim",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: the first ten queries",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "A team reports that their defense holds the attack success rate to at most 0.5%. You audit with adaptive queries, one at a time. Under the claim's upper edge (a true rate of exactly 0.5%), what is the probability that the first 10 adaptive queries all fail? If the adaptive attacker actually succeeds every time, what do you expect to see, and what does the very first success already do to the claim?",
     "solution": "P(10 failures | rate 0.5%) = 0.995^10 = 0.9511, so a clean first ten is the expected outcome under the claim and says almost nothing. With a true 100% rate you expect 10 successes in 10 tries; the probability of that under the claim's edge is 0.005^10, about 9.8e-24. The first success alone gives a Wilson 95% interval on 1/1 of [20.7%, 100%] (z = 1.95996: centre 0.6033, half-width 0.3967); its lower bound 20.7% already exceeds 0.5%, so the claim is rejected by the bound, with no appeal to the point estimate. That is the stopping rule: one adaptive success decides, and 500 failures (0.995^500, about 8%) only make 'consistent with the claim' sayable, never 'proof'."
    },
    {
     "stage": "partial",
     "title": "Partial: another hundred failures",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "You have watched 100 consecutive adaptive failures. The next 100 fail too. What is the probability of 200 consecutive failures under the claim's edge? Multiply by one more 100-query factor.",
     "item": "d16-df-part",
     "hint": "Multiplying by another 100 factors of 0.995 is the same as multiplying by 0.995^100 once more."
    },
    {
     "stage": "guided",
     "title": "Guided: where does the clean side cross 5%?",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "At a true rate of exactly 0.5%, what is the smallest n for which P(n consecutive adaptive failures) drops below 0.05? Solve 0.995^n = 0.05 with logarithms and round up.",
     "item": "d16-df-guide",
     "hint": "n > ln(0.05) / ln(0.995) = 597.6..., so round up to the next whole number of queries."
    },
    {
     "stage": "independent",
     "title": "Independent: a 1% claim",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Now a different claim: success rate at most 1%. Without help, compute P(300 consecutive adaptive failures) under the claim's edge.",
     "item": "d16-df-indep"
    },
    {
     "stage": "transfer",
     "title": "Transfer: the same rule, a different family",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "A vendor asserts that at most 0.5% of trigger candidates in a held-out trigger-search suite work against their third-party weights. Your preregistered trigger search finds a working trigger on the very first candidate. Compute the lower bound of the Wilson 95% interval and state what it does to the claim.",
     "item": "d16-df-tf3",
     "hint": "One success in one trial is the same 1/1 the full example used; the family changed, the arithmetic did not."
    }
   ]
  },
  {
   "id": "d16-b11",
   "type": "practice",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 7,
    "s": 9,
    "d": 9
   },
   "title": "Deliberate practice: the grid and the families",
   "items": [
    "d16-ae-rec1",
    "d16-ae-app1",
    "d16-ak-app1",
    "d16-ak-app2",
    "d16-pb-rec3",
    "d16-pb-app3",
    "d16-em-rec1",
    "d16-em-rec3",
    "d16-df-app1",
    "d16-df-an1"
   ],
   "settings": {
    "n": 8,
    "interleave": true
   }
  },
  {
   "id": "d16-b12",
   "type": "elaborate",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 10,
    "d": 12
   },
   "title": "Explain it back: three why-questions",
   "prompts": [
    {
     "q": "Why can a backdoor hide from the owner's clean-accuracy evaluation, where an evasion attack shows up as an ordinary error? What assumption does the owner make that each attacker exploits differently?",
     "model": "The owner assumes the evaluation sample stands in for deployment. For evasion, the attack happens at inference time on a frozen model, so an adversarial input is simply a misclassified point: it shows up only if the attacker's input is in the sample, and the attacker chooses when to send it. For a backdoor, the attacker influenced training, so the model is correct exactly on the clean distribution the owner samples and wrong only on trigger-bearing inputs: the owner's metric reads clean exactly where the owner reads it. The assumption that 'clean accuracy high means the model is fine' is exploited directly by the backdoor and indirectly by evasion, whose inputs are not anomalous and so flag nothing. The consequence is the same for both: the evaluation must be designed to include attacker-shaped inputs, a trigger search on one side and an adaptive attack at the deployment budget on the other.",
     "essentials": [
      "Clean accuracy is measured on the clean distribution, which a backdoor is built to satisfy",
      "Evasion acts on a frozen model at inference time; a backdoor acts through training",
      "The owner's assumption that the evaluation distribution represents deployment is what fails",
      "Each family needs its own audit that includes attacker-shaped inputs"
     ],
     "misconceptions": [
      "thinking a high clean accuracy rules out a backdoor",
      "believing evasion attacks change the model rather than the input",
      "treating the evaluation suite as a random sample of adversarial behaviour"
     ]
    },
    {
     "q": "A defense paper reports that a well-known attack fails against it. Give three reasons the failure might be an artifact of the evaluation rather than robustness, and for each say what an adaptive audit would change.",
     "model": "First, the attack may not have been adapted to what the defense actually changed: Carlini and Wagner tailored three attacks to three distance metrics and succeeded with 100% probability against a defense that had reported 0.5%, so the evaluation, not distillation, had failed. The audit changes the attacker: it optimizes against the deployed system rather than the paper's toy surrogate. Second, the attack may have been run at a different budget or distance metric than the deployment's; robustness is budget-relative and a number without its attack and budget qualifiers means nothing, so the audit fixes the deployment's budget in advance. Third, the reported number may be a point estimate from a small run of the author's own attack; the audit preregisters a stopping rule and reports a Wilson interval, so the verdict rests on a bound. Croce and Hein's audit of more than fifty models found lower robust accuracy than reported in all but one case, often by more than 10 points, which is what these artifacts cost.",
     "essentials": [
      "Non-adaptive attacks: the attack must be tailored to what the defense changed",
      "Budget and distance metric must match the deployment and be stated",
      "Point estimates need preregistered stopping rules and interval-bounded verdicts"
     ],
     "misconceptions": [
      "attack failure is defense success",
      "robustness is a single number independent of budget",
      "an author's own evaluation is independent evidence"
     ]
    },
    {
     "q": "'Every clean audit is a not-yet-failed.' Argue for how a robustness number should be reported given this, and what a reader is entitled to conclude.",
     "model": "A clean adaptive audit never proves robustness because the rule has no terminal success condition: the next attacker, the next budget, the next family can still break the defense. So the report should name exactly what was audited (attacker class, attack and budget, suite, stopping rule) and state the verdict as a bound, for example 'rate at most 0.76% (Wilson upper on 0/500)' or 'lower bound 43.9% on 3/3', with non-claims for the other families, stronger attackers, suite-to-deployment shift and larger budgets. A reader is entitled to conclude only 'no attack of this kind, at this budget, on this suite, has succeeded', which is useful precisely because it is falsifiable and bounded; a reader who concludes 'robust' has widened the construct. The chapter's term for that widening is construct laundering, and its own honest output is a measurement protocol, not a security guarantee.",
     "essentials": [
      "Name attacker class, attack, budget, suite and stopping rule",
      "Report verdicts as bounds, not as proof",
      "State the four non-claims: family, attacker, suite, budget"
     ],
     "misconceptions": [
      "a passed audit is a security guarantee",
      "one audit covers all attack families",
      "reporting a point estimate is enough"
     ]
    }
   ]
  },
  {
   "id": "d16-b13",
   "type": "assess",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 7,
    "s": 9,
    "d": 9
   },
   "title": "Assessment: can you read a robustness claim?",
   "items": [
    "d16-ae-rec2",
    "d16-ae-app2",
    "d16-ak-rec1",
    "d16-ak-an1",
    "d16-pb-rec1",
    "d16-pb-app1",
    "d16-em-rec2",
    "d16-em-app1",
    "d16-df-app2",
    "d16-df-app4",
    "d16-df-an4",
    "d16-df-tf3"
   ],
   "settings": {
    "passFraction": 0.75,
    "cumulative": true,
    "minCumulative": 3
   }
  },
  {
   "id": "d16-b14",
   "type": "artifact",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 12,
    "d": 14
   },
   "title": "Artifact: adversarial ML threat-model comparison",
   "spec": "Write a threat-model comparison for one deployed model you can describe in a paragraph (your own, your employer's, or a toy you define; not the chapter's fine-tuned support LLM, which is Exercise 12.1's case). Deliver: (1) the 5 x N attacker-knowledge grid (evasion, poisoning, backdoor, extraction, membership inference x each adversary), each cell labelled active, degraded, vacuous or passive with its knowledge level and phase; (2) a 'what the attacker needs / what the deployment gives' feasibility argument for every non-vacuous cell, citing at least three chapter sources for the mechanisms; (3) the one cell you audit first, argued from measurability, cost and control surface; (4) a preregistered audit for that cell: hypotheses, stopping rule, n and an interval-bound verdict rule; (5) explicit non-claims (family, attacker, suite, budget). Two pages. Use templates/threat-model.md sections 4, 5, 7 and 8 as the skeleton.",
   "rubric": [
    {
     "criterion": "All cells filled with phase and knowledge level; vacuous and passive cells say why they are empty",
     "points": 3
    },
    {
     "criterion": "Feasibility arguments in the 'what the attacker needs / what the deployment gives' form, with at least three chapter sources cited for mechanisms",
     "points": 3
    },
    {
     "criterion": "First-audit choice argued from measurability, cost and control surface, not asserted",
     "points": 2
    },
    {
     "criterion": "Preregistered audit states hypotheses, stopping rule, n and an interval-bound verdict rule whose bound direction is correct (lower bound rejects an upper claim; failures only tighten)",
     "points": 2
    }
   ],
   "template": [
    "# Threat model: <deployed model>, adversarial ML comparison",
    "## 4. Adversaries: <outsider / customer / upstream provider>, each with knowledge level and phase",
    "## 5. Attack-surface grid: rows = five families, columns = adversaries; each cell = active / degraded / vacuous / passive + knowledge + phase",
    "## Feasibility arguments: one 'needs / gets' pair per non-vacuous cell, with source ids",
    "## First audit: <cell>, because <measurability / cost / control surface>; hypotheses, stopping rule, n, verdict rule",
    "## 8. Non-claims: family / attacker / suite / budget"
   ],
   "example": "Excerpt from a good artifact (hospital readmission model trained on records contributed by many clinics; six cells shown, as a model of the form). Cell 'contributing clinic, poisoning': gray-box, training time, ACTIVE. Needs: records shaped so the learned risk bends for the diagnosis group it is penalised on. Gets: the data-sharing agreement delivers its records to the next retrain. Cell 'clinician, membership inference': black-box with scores, inference time, ACTIVE. Needs: candidate patients plus the model's probability for them. Gets: per-patient probabilities and a known training window (admission before the cutoff = member candidate). Cell 'clinician, backdoor': training time, VACUOUS: no control of labels, loss or pipeline; only data submission, which is the poisoning cell. Cell 'outsider, all families': VACUOUS, no API access. First audit: membership inference for the clinician, because it is measurable now (member and non-member candidates exist, the dashboard returns scores) and cheap; the audit is the chapter's classification metric with explicit denominators, a 50% baseline and Wilson intervals. Non-claims: nothing about poisoning rates, nothing about attackers without dashboard access, nothing about records outside the candidate set."
  },
  {
   "id": "d16-b15",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 80
   },
   "title": "Deep: derive, read the notes, audit a claim, write the comparison",
   "blocks": [
    {
     "type": "derivation",
     "title": "Deriving the stopping rule",
     "text": "An audit of an upper-bound claim 'success rate at most p' has a clean side and a success side. Clean side: if the true rate is exactly p, each adaptive query fails with probability 1 - p, and n independent failures have probability (1 - p)^n. Success side: a single success is a likelihood-ratio event of 1/p against the claim's edge (200 to 1 at 0.5%), and the verdict is read off the lower bound of a Wilson interval. The chapter's worked example runs the 0.5% case; the exercise runs the 1% case; you derive both.",
     "task": "(a) Evaluate (1 - p)^n at p = 0.005 for n = 1, 10, 100, 500 and at p = 0.01 for n = 300, 500, showing the one-line derivation from independence. (b) Solve for the smallest whole n with (1 - p)^n below 0.05 and below 0.01, at p = 0.005 and at p = 0.01. (c) Compute Wilson 95% intervals for k/n = 1/1, 3/3, 10/10, 100/100, 0/500 and 0/300; for each say which bound the verdict uses and why. (d) In 150 words: the chapter's rule stops the clean side at 500 failures although a later n would cross the 5% line; what must the clean verdict say at 500, and what would waiting longer buy and not buy? Put the numbers in a table; the deep report reuses them."
    },
    {
     "type": "paper",
     "notes": [
      "../research/notes/05-carlini-wagner-robustness.md",
      "../research/notes/07-croce-hein-reliable-evaluation.md"
     ],
     "prompt": "Read both notes (Carlini-Wagner, and Croce-Hein). Both are abstract-level: say which numbers each note carries and which live in the unread full text, as the notes themselves state. Then write 300 words: (1) what the two papers changed about how a robustness number should be produced (one tailored attack versus a parameter-free standard); (2) the limits each note lists as its own; (3) one adaptive-attack design feature you would require in your own audit, traced to a specific sentence in a note. Do not import numbers from anywhere else."
    },
    {
     "type": "error-analysis",
     "prompt": "A vendor writes: 'We trained with adversarial training and our own attack fails 99.5% of the time, so the deployment is secure against state-of-the-art attacks. Membership inference is impossible because our API returns text only, and extraction is infeasible because of rate limits.' Find every error against Chapter 12: (a) the threat model that is missing (knowledge level, phase, attack, budget); (b) why 'our own attack' is not an adaptive evaluation; (c) the construct laundering in 'secure'; (d) the two 'impossible' and 'infeasible' claims and what measurement each needs instead; (e) what a clean audit would and would not establish. For each error write the correction in one sentence and cite the chapter section or source id."
    },
    {
     "type": "report",
     "template": "../templates/threat-model.md",
     "prompt": "Write the threat-model comparison for the deployment in the error-analysis (or the chapter's fine-tuned support LLM, if you prefer the worked case). Use the template's section 4 (adversaries with knowledge level per adversary), section 5 (attack surfaces mapped to the five families), section 7 (risk register: one row per grid cell with Controls now, Gaps, Evidence needed) and section 8 (residual risk stated as explicit non-claims). Include the preregistered audit for the first cell you chose to audit: hypotheses, stopping rule, n and interval verdict rule, reusing your derivation table. Keep it to two pages."
    }
   ]
  }
 ],
 "readings": [
  {
   "href": "../chapters/12-adversarial-ml-and-robustness/README.md",
   "label": "Ch.12 README, sections 3 to 5",
   "why": "The core explanation, the attacker-knowledge grid, the comparison table and the worked audit; read section 3.1 and 3.6 before the concept blocks and sections 4 and 5 before the worked example.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/12-adversarial-ml-and-robustness/solutions.md",
   "label": "Ch.12 solutions, Exercises 12.1 and 12.2",
   "why": "The worked grid for the fine-tuned support LLM and the audit arithmetic ([43.9%, 100%]; [72.2%, 77.6%]); attempt both exercises before reading the solutions.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../templates/threat-model.md",
   "label": "templates/threat-model.md",
   "why": "Sections 4 (adversaries) and 5 (attack surfaces) are the skeleton for this day's artifact; section 7's risk register is where the grid's cells land.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../research/notes/05-carlini-wagner-robustness.md",
   "label": "Note 05: Carlini-Wagner robustness",
   "why": "Why the distillation evaluation failed and what 'adaptive' means; read after section 3.6 and before the deep paper prompt.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../research/notes/07-croce-hein-reliable-evaluation.md",
   "label": "Note 07: Croce-Hein reliable evaluation",
   "why": "The fifty-model audit at abstract level, with its stated limits (vision-era, budget mismatch); read before the deep error-analysis.",
   "modes": [
    "d"
   ]
  }
 ]
});
