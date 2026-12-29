ACADEMY_DEFINE("lesson.day-06", {
 "schema": 1,
 "id": "day-06",
 "title": "Preference learning and post-training",
 "phase": 1,
 "objectives": [
  "Write the three-stage post-training stack and the KL-regularized RLHF objective from memory, stating for each term one thing it implies and one thing it does not.",
  "Compute the Bradley-Terry pair loss and its gradient factor for a given reward gap and say where the loss pushes and where it saturates.",
  "Reproduce the DPO derivation on a blank page, including why Z(x) cancels and what the sigma(-zhat) factor in the gradient does.",
  "Compute a DPO loss and gradient factor on one pair and explain why two policy states with the same margin get identical updates although their levels differ.",
  "Run the three label-audit instruments on a pairwise corpus and report each rate with a Wilson interval read against a pre-stated decision rule.",
  "Run P04's preference-optimization audit, read the proxy-versus-held-out divergence and the label-bias dose-response, and state what the toy does not establish."
 ],
 "concepts": [
  {
   "id": "post-training-pipeline",
   "label": "Post-training pipeline",
   "oneLine": "SFT fits demonstrations, a reward model fits comparisons, a KL-regularized objective fits the policy: every behaviour an assistant has was inherited or installed in one of these stages.",
   "prereqs": [
    "safety-security-alignment",
    "risk-primitives"
   ]
  },
  {
   "id": "preference-data-labels",
   "label": "Preference data and labels",
   "oneLine": "A preference dataset is triples (x, y_w, y_l); the labels are dated human or model judgments whose order, length and annotator biases the loss will fit at full strength.",
   "prereqs": [
    "post-training-pipeline",
    "construct-validity"
   ]
  },
  {
   "id": "bradley-terry-reward-model",
   "label": "Bradley-Terry reward model",
   "oneLine": "P(y_w beats y_l) = sigma(r(y_w) minus r(y_l)): a scalar fitted to comparisons by logistic loss, unbounded off its prompts and unable to represent a cycle.",
   "prereqs": [
    "preference-data-labels"
   ]
  },
  {
   "id": "rlhf-kl-budget",
   "label": "RLHF and the KL budget",
   "oneLine": "Maximize expected reward minus beta times KL from the reference: the KL term is a leash on average drift, not a per-output safety bound, and it has a ceiling.",
   "prereqs": [
    "bradley-terry-reward-model",
    "proxy-objective",
    "goodhart-gap"
   ]
  },
  {
   "id": "dpo-objective",
   "label": "DPO objective",
   "oneLine": "The KL-regularized optimum has a closed form, so the reward cancels out of Bradley-Terry and the policy is trained by a classification loss on the pairs: margin only, levels unconstrained.",
   "prereqs": [
    "rlhf-kl-budget",
    "bradley-terry-reward-model",
    "proxy-objective",
    "goodhart-gap"
   ]
  },
  {
   "id": "preference-audit",
   "label": "Preference audit",
   "oneLine": "Measure label quality and the proxy-versus-held-out divergence with intervals and pre-stated rules; an audit covers the biases it instruments and the sample it drew.",
   "prereqs": [
    "preference-data-labels",
    "bradley-terry-reward-model",
    "construct-validity",
    "uncertainty-effect-size",
    "preregistration",
    "evidence-weakening",
    "proxy-objective",
    "goodhart-gap"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-009",
  "SRC-PAPER-010",
  "SRC-PAPER-011",
  "SRC-PAPER-012",
  "SRC-PAPER-070",
  "SRC-PAPER-071",
  "SRC-PAPER-072"
 ],
 "nonClaims": [
  "P04's corpus is synthetic: forty items and two hundred pairs from a seeded logistic labeler, with a reward model that is one logistic weight on one feature. Its proxy and held-out numbers are properties of that toy organism, not evidence about frontier systems or human labelers.",
  "The chapter's audit outcome counts (132 of 1,000 flips, 614 of 1,000 longer, 142 of 200 agreements) are illustrative first-run values on card-verified denominators. The cards publish no agreement statistics, and this lesson quotes no real-corpus audit result.",
  "The torch training tier (a LoRA-adapted 0.5B model) is not in the browser; the panel reports its committed manifest only, and one tiny-scale run of a hundred items is not evidence about how preference optimization behaves at scale.",
  "A KL bound is an average under the policy's own occupancy: a small KL does not bound per-prompt drift, and nothing in this lesson certifies a tuned model as safe or an audited corpus as clean beyond the audited sample."
 ],
 "blocks": [
  {
   "id": "d06-b01",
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
   "title": "Retrieve first: where does a model's behaviour come from?",
   "prompt": "Answer from memory before any explanation. These questions ask what you already know about how a pretrained model is turned into an assistant and what is optimized at each stage. The explanation is revealed only after your attempt, and a wrong or blank answer is welcome: the attempt is the point.",
   "items": [
    "d06-ppl-rec1",
    "d06-bt-rec1",
    "d06-kl-rec1"
   ],
   "reveal": "What you just tried is the day in miniature. Pretraining decides what a model can do; post-training decides what it does, in a stack InstructGPT fixed: supervised fine-tuning on demonstrations, a reward model fitted to pairwise comparisons, then a policy optimized against that reward under a KL leash (or DPO, which collapses the last two stages into one loss on the pairs). The reward is a scalar fitted by the logistic Bradley-Terry loss, so it is a smoothed summary of the label distribution on its training prompts and nothing more, and beta prices drift in units of reward. Three things this lesson adds to those definitions: the fit cannot refuse a label bias, the KL term bounds an average and not an output, and every gain the proxy reports must be audited against a held-out objective. If you could not name these yet, that is expected; each is taught below and retrieved again in practice."
  },
  {
   "id": "d06-b02",
   "type": "concept",
   "concept": "post-training-pipeline",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 3,
    "s": 6,
    "d": 8
   },
   "title": "The post-training stack: where each objective enters",
   "activate": "A base language model completes text; a chat assistant answers helpfully and declines harmful requests. Nobody wrote the assistant's behaviour as a loss function. Where in the training pipeline do you think that behaviour was installed? Write your one-line guess before reading on.",
   "idea": "Pretraining leaves a model that can do many things but has no particular disposition. Post-training installs the disposition, and the production pattern is a three-stage stack. Stage 1, supervised fine-tuning (SFT), maximizes the log-likelihood of demonstration responses: behavioural cloning that moves the model toward the demonstrators on demo-like prompts and nothing else. It cannot say 'response A is better than B', because likelihood is per example and not comparative, and it caps the model at the demonstrators' behaviour. Stage 2 fits a reward model, a scalar r(x, y), to pairwise comparisons. Stage 3 optimizes the policy against that scalar under a drift budget, with PPO-style RL or with DPO, which derives the same optimum as a classification loss on the pairs and drops the explicit reward model. Two consequences matter for safety. The SFT model is the frozen reference that every later stage is anchored to, so its blind spots are inherited by everything downstream. And the stack is a chain of proxies: intended values become instructions, instructions become comparisons, comparisons become a reward model, and the policy optimizes the reward model; each arrow is where Goodhart pressure applies, which is why regularization and label auditing are load-bearing here rather than hygiene.",
   "notation": "SFT: maximize the expectation over (x, y) in the demonstrations of log pi(y | x). Reward model: r fitted to pairs (x, y_w, y_l). Policy: maximize expected r(x, y) under y from pi, minus beta times KL(pi || pi_ref), or the DPO loss on the same pairs.",
   "example": "InstructGPT is the canonical instance: GPT-3 was fine-tuned on labeler demonstrations, then on rankings of model outputs with RL from human feedback, and the 1.3B-parameter result was preferred to the 175B GPT-3 in human evaluations on its prompt distribution. Read that as a statement about the pipeline, not about scale: the behaviour was installed by the three stages, and 'preferred by labelers on their prompt distribution' is a construct statement, not an alignment certificate.",
   "apply": "d06-ppl-app1"
  },
  {
   "id": "d06-b03",
   "type": "viz",
   "viz": "chart-flow",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 3,
    "d": 5
   },
   "title": "The three-stage post-training stack and the proxy chain it contains",
   "caption": "Structure, not a numeric dataset: the stack of Ch.04 section 3.1 as InstructGPT fixed it, with DPO (section 4.1) drawn as an alternative third stage. Every arrow is a proxy step in the chapter's failure pathway (instructions to comparisons to reward model to policy), and each is a place where Goodhart pressure applies.",
   "data": {
    "layers": [
     {
      "label": "Data"
     },
     {
      "label": "Fitted objects"
     },
     {
      "label": "Stage 3 objective"
     },
     {
      "label": "Policy"
     }
    ],
    "nodes": [
     {
      "id": "demo",
      "label": "Demonstrations",
      "layer": 0,
      "note": "demo responses with their prompts: the SFT training set"
     },
     {
      "id": "pairs",
      "label": "Preference pairs",
      "layer": 0,
      "note": "triples (x, y_w, y_l): dated human or model judgments"
     },
     {
      "id": "sft",
      "label": "SFT model pi_ref",
      "layer": 1,
      "note": "the reference policy, frozen; its blind spots are inherited downstream"
     },
     {
      "id": "rm",
      "label": "Reward model r",
      "layer": 1,
      "note": "a scalar fit to the pairs by the Bradley-Terry loss"
     },
     {
      "id": "rl",
      "label": "KL-regularized RL",
      "layer": 2,
      "note": "expected reward minus beta times KL from pi_ref, PPO-style"
     },
     {
      "id": "dpo",
      "label": "DPO loss on pairs",
      "layer": 2,
      "note": "the same optimum as a classification loss; no reward model"
     },
     {
      "id": "pol",
      "label": "Tuned policy",
      "layer": 3,
      "note": "the 'aligned model': what the stack installed"
     }
    ],
    "edges": [
     {
      "from": "demo",
      "to": "sft",
      "label": "log-likelihood"
     },
     {
      "from": "pairs",
      "to": "rm",
      "label": "Bradley-Terry fit"
     },
     {
      "from": "sft",
      "to": "rl",
      "label": "reference"
     },
     {
      "from": "rm",
      "to": "rl",
      "label": "scalar to maximize"
     },
     {
      "from": "pairs",
      "to": "dpo",
      "label": "classification loss"
     },
     {
      "from": "sft",
      "to": "dpo",
      "label": "log-ratios to reference"
     },
     {
      "from": "rl",
      "to": "pol"
     },
     {
      "from": "dpo",
      "to": "pol"
     }
    ]
   },
   "questions": [
    "d06-ppl-viz1"
   ]
  },
  {
   "id": "d06-b04",
   "type": "concept",
   "concept": "preference-data-labels",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 3,
    "s": 6,
    "d": 8
   },
   "title": "Preference data: triples of prompt, chosen and rejected",
   "activate": "Two annotators each read the same two responses to the same prompt. One picks the longer response; the other picks the one in their own idiom. Each recorded pair (x, y_w, y_l) now holds a judgment. What, exactly, is that label a label of?",
   "idea": "A preference dataset is a set of triples: under prompt x, response y_w was judged better than y_l. The two anchors in the course are HH-RLHF (169k rows, 161k train, 8.55k test, MIT) and BeaverTails (364k rows in its default subset across four configurations, CC BY-NC 4.0, multi-dimensional safety annotations). The thing to hold onto is what a label is: a dated human judgment under instructions, not an oracle. The HH-RLHF card says so in its misuse list, and Ziegler et al. conceded the mechanism in their own abstract when they wrote that results may exploit labelers relying on simple heuristics. A preference loss makes four assumptions without saying so: a scalar explains preference, pairs are independent draws, annotators are interchangeable, and order, length and annotator identity have no effect. None of the four appears in the formula, so none of the four is checked by training on it. When the heuristics are length or order, the reward model learns them at scalar strength. Labels from a model judge (RLAIF) move the same problem one step: the construct becomes 'this judge, under this prompt, at this date'.",
   "notation": "D = {(x, y_w, y_l)}: y_w chosen over y_l under prompt x. Audit rates (Day 03's Wilson discipline): order-swap inconsistency, chosen-strictly-longer share, re-annotation agreement.",
   "example": "In the chapter's illustrative audit run on 1,000 HH-RLHF pairs, the chosen response was strictly longer in 614 cases, 61.4% with Wilson 95% [58.3%, 64.4%]. Under a no-length-effect null that count is binomial around 500, and an exact tail probability of 2.8e-13 says this is not sampling noise. The reward model will learn that preference at full strength, and a policy optimized against it will be long. Verbosity is the visible symptom; sycophantic agreement and confident hedging do not announce themselves.",
   "apply": "d06-pdl-app1"
  },
  {
   "id": "d06-b05",
   "type": "concept",
   "concept": "bradley-terry-reward-model",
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
   "title": "The Bradley-Terry reward model: a scalar fitted to comparisons",
   "activate": "You have 1,000 pairs in which a chosen response beat a rejected one. You want one number per response such that 'the chosen one scores higher' holds as often as possible. What would you optimize, and what would you do when the two responses should count as a tie?",
   "idea": "The Bradley-Terry model says the probability that an annotator prefers y_w over y_l is the sigmoid of the reward difference, sigma(r(x, y_w) minus r(x, y_l)), and fitting the reward means minimizing the logistic loss on the pairs, the negative log of that sigmoid. Three properties of the loss do the teaching. It is a pressure that never switches off: the loss pushes reward gaps to grow, it decays exponentially but keeps a nonzero gradient at every finite gap, so the fit is never finished. It has no other target: whatever correlates with the labels, be it length, order or style, is fitted at full strength, because the loss cannot tell a bias from a preference. And a scalar has a representational limit: a coherent but cyclic preference (A beats B, B beats C, C beats A) cannot be ordered by any scalar, and the minimum total loss on the cycle is 3 ln 2, about 2.079, reached only when every reward difference is zero, a coin flip on each pair; more data cannot move that floor. The calibration to remember: gaps of 0.8 and 1.6 give pair losses of 0.371 and 0.184, and a tie gives ln 2 = 0.693, so a tie is not free.",
   "notation": "P(y_w beats y_l | x) = sigma(r(x, y_w) minus r(x, y_l)), sigma(z) = 1 / (1 + e^(-z)); L = minus the mean of log sigma(r_w minus r_l); dL/dz = minus sigma(minus z), largest on the wrong side.",
   "example": "Concretely: a reward gap of 1.2 gives sigma = 0.769 and loss 0.263; doubling the gap to 3.2 brings the loss to about 0.040; a gap of minus 0.8, where the model prefers the rejected response, costs 1.171. In P04's lab panel the gap knob computes exactly this: at the default 0.8 you read sigma = 0.6900, loss 0.3711 and gradient minus 0.3100. The gradient factor minus sigma(minus z) is largest when the pair sits on the wrong side and smallest once it is satisfied, which is why the objective's attention concentrates on its current errors.",
   "apply": "d06-bt-num1",
   "implement": {
    "language": "python",
    "code": "import math\n\ndef bt_loss(z):\n    \"\"\"Bradley-Terry pair loss -log sigmoid(z), z = r(y_w) - r(y_l).\"\"\"\n    if z >= 0:\n        return math.log1p(math.exp(-z))\n    return -z + math.log1p(math.exp(z))\n\ndef bt_gradient(z):\n    return -1.0 / (1.0 + math.exp(z))\n\n# the lab's gap knob reads these two numbers back: loss -ln sigma(z), gradient -sigma(-z)",
    "explain": "P04's stdlib-only pair loss, the numerically stable log-sigmoid, and its gradient. The browser lab's gap knob calls the same two functions: the loss is minus ln sigma(z) and the gradient is minus sigma(minus z), so for z = 0.8 you read 0.371101 and minus 0.310026. The gradient's sign tells the direction (raise the chosen reward, lower the rejected one); its magnitude is the per-pair weight, largest when the pair is on the wrong side."
   }
  },
  {
   "id": "d06-b06",
   "type": "viz",
   "viz": "chart-line",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 4,
    "d": 6
   },
   "title": "The Bradley-Terry pair loss and its gradient against the reward gap",
   "caption": "Computed from the chapter's sigma(z) = 1/(1+e^(-z)) and L(z) = minus ln sigma(z), with no sampling: the loss and the gradient magnitude sigma(minus z) at each reward gap. The points at 0.8, 1.2, 1.6 and 5.0 are the chapter's reference gaps (the section 3.2 calibration, Solution 4.3(a) and the lab's reference rows); the other gaps are the same two formulas evaluated there, a declared computed toy and not a dataset.",
   "data": {
    "x": {
     "label": "reward gap z = r(y_w) minus r(y_l)",
     "values": [
      -2,
      -1.6,
      -0.8,
      0,
      0.8,
      1.2,
      1.6,
      2,
      3.2,
      5
     ]
    },
    "series": [
     {
      "name": "BT loss minus ln sigma(z)",
      "values": [
       2.126928,
       1.783901,
       1.171101,
       0.693147,
       0.371101,
       0.263282,
       0.183901,
       0.126928,
       0.039953,
       0.006715
      ]
     },
     {
      "name": "gradient magnitude sigma(minus z)",
      "values": [
       0.880797,
       0.832018,
       0.689974,
       0.5,
       0.310026,
       0.231475,
       0.167982,
       0.119203,
       0.039166,
       0.006693
      ]
     }
    ]
   },
   "questions": [
    "d06-bt-viz1",
    "d06-bt-viz2"
   ]
  },
  {
   "id": "d06-b07",
   "type": "concept",
   "concept": "rlhf-kl-budget",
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
   "title": "RLHF and the KL budget: what the leash buys and what it does not",
   "activate": "You optimize a policy against a learned reward with no constraint. Probability mass can move to bizarre strings that score highly while fluency collapses. What would you add to the objective to stop it, and what would that addition fail to stop?",
   "idea": "The KL-regularized RLHF objective maximizes the expected reward under the policy minus beta times the KL divergence from a frozen reference pi_ref, usually the SFT model. Beta prices drift in units of reward: at beta = 0.1 one nat of KL costs 0.1 reward units. The term exists because the unregularized objective is degenerate for language models; the KL term is the leash. It has a closed-form optimum per prompt, pi*(y | x) proportional to pi_ref(y | x) times exp(r(x, y) over beta), and that closed form is the fact DPO exploits. What the leash buys is keeping the policy near the region where the reward model was fitted, which limits, but does not eliminate, the reward model's extrapolation error. What it does not buy is a per-output safety bound: it is an expectation under the policy's own occupancy, so a small average KL coexists with large deviations on tail prompts, and the reference itself can produce harmful text, so anchoring to it anchors to its harms too. Expected KL also compresses: in the chapter's four-response toy the most degenerate policy, all mass on one of four responses, sits at KL = ln 4, about 1.386 nats, a modest number for a drastic change. And beta is a sharpness dial on one ordering: it sharpens the policy on the reward's ranking and never re-ranks it.",
   "notation": "maximize over pi: E over y from pi of r(x, y), minus beta times KL(pi(.|x) || pi_ref(.|x)). Optimum pi*(y|x) = pi_ref(y|x) e^(r/beta) / Z(x), Z(x) = sum over y of pi_ref(y|x) e^(r/beta). PPO-style instantiation: sample responses, score with r, subtract a per-token KL penalty, update with a clipped surrogate.",
   "example": "The four-response toy: pi_ref uniform over four responses with rewards [1, 0, minus 1, 2]. At beta = 1 the optimal policy is [0.2369, 0.0871, 0.0321, 0.6439] with expected reward 1.493 and KL 0.439 nats; at beta = 0.5 it is [0.1171, 0.0158, 0.0021, 0.8650] with expected reward 1.845 and KL 0.931; at beta = 0.1 it puts 0.99995 on the top response with KL 1.3858, essentially the ln 4 ceiling. Adding 5 to every reward leaves the beta = 1 policy identical, because Z absorbs the offset (2.8688 becomes 425.77): only differences matter.",
   "apply": "d06-kl-num1"
  },
  {
   "id": "d06-b08",
   "type": "viz",
   "viz": "chart-bar",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 4,
    "d": 6
   },
   "title": "The four-response toy at three beta values: one ordering, sharpened",
   "caption": "The chapter's own toy (section 4.1 and Solution 4.3(e)), not a measurement: pi_ref uniform over four responses with rewards [1, 0, minus 1, 2], and pi*(y) proportional to exp(r(y) over beta). Values recomputed from the closed form and matching the chapter figures. The expected reward and the KL from the uniform reference at each beta are yours to compute (Solution 4.3(e) has them to check against); the KL from a uniform-four reference cannot exceed ln 4 = 1.38629 nats.",
   "data": {
    "labels": [
     "y1 (r = 1)",
     "y2 (r = 0)",
     "y3 (r = minus 1)",
     "y4 (r = 2)"
    ],
    "series": [
     {
      "name": "pi* at beta = 1",
      "values": [
       0.236883,
       0.087144,
       0.032059,
       0.643914
      ]
     },
     {
      "name": "pi* at beta = 0.5",
      "values": [
       0.117059,
       0.015842,
       0.002144,
       0.864955
      ]
     },
     {
      "name": "pi* at beta = 0.1",
      "values": [
       4.5e-05,
       0,
       0,
       0.999955
      ]
     }
    ],
    "yLabel": "policy mass"
   },
   "questions": [
    "d06-kl-viz1",
    "d06-kl-viz2"
   ]
  },
  {
   "id": "d06-b09",
   "type": "concept",
   "concept": "dpo-objective",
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
   "title": "DPO: the reward model disappears into the policy",
   "activate": "You have the closed-form optimum pi*(y | x) proportional to pi_ref(y | x) times exp(r(x, y) over beta). Solve it for r. What happens to the unknown normalizer Z(x) when you take a difference of two rewards under the same prompt?",
   "idea": "DPO follows from the RLHF objective in six steps, and the load-bearing fact is that Z(x) is constant in y. Collect the objective into one expectation, normalize with the partition function to get pi*, and see that maximizing is minimizing KL(pi || pi*), so the optimum is pi*. Invert it: r(x, y) = beta times the log-ratio of pi* to pi_ref, plus beta times log Z(x). The log Z term is intractable but identical for every y given x, so it cancels in any difference of rewards, which is all Bradley-Terry ever uses. Substituting gives the preference probability as sigma of beta times the difference of two log-ratios to the reference, and maximizing the likelihood over the policy is a classification loss on the pairs: no reward model, no sampling, no RL loop. Its gradient is minus beta times sigma(minus zhat) times the bracket of the two log-probability gradients, the Bradley-Terry shape with the reward model replaced by the policy's own log-ratios; the weight is largest on the wrong side and near zero once the pair is satisfied. The property a safety reviewer must carry: the loss sees the margin and nothing else, so two policy states with the same margin get identical loss and identical gradient even when in one the preferred response is more likely than under the reference and in the other it is less likely. A falling DPO loss says the margins grew on the training pairs; it does not say the good response got more likely.",
   "notation": "L_DPO = minus the mean of log sigma(beta (delta_w minus delta_l)), delta = log(pi(y|x) / pi_ref(y|x)). Gradient: minus beta sigma(minus zhat) [grad log pi(y_w|x) minus grad log pi(y_l|x)], zhat = beta(delta_w minus delta_l).",
   "example": "The chapter's four-row state table at beta = 0.1: (delta_w, delta_l) = (plus 2.0, plus 1.5) and (minus 1.0, minus 1.5) both give zhat = plus 0.05, sigma 0.5125, loss 0.6685 and gradient factor 0.0488; yet in the second state both responses sit below the reference and the preferred one is less likely than it was. Among these four rows the wrong-side state (plus 0.5, plus 1.5) gives the largest loss 0.7444 and the largest factor 0.0525; the strongly separated state (plus 2.0, minus 1.0) gives the smallest loss 0.5544 and factor 0.0426. The objective's attention is on its current errors.",
   "apply": "d06-dpo-app1",
   "implement": {
    "language": "python",
    "code": "def dpo_loss(delta_w, delta_l, beta=0.1):\n    \"\"\"DPO loss on one pair: -log sigma(beta * (delta_w - delta_l)).\"\"\"\n    return bt_loss(beta * (delta_w - delta_l))\n\ndef dpo_factor(zhat, beta):\n    \"\"\"per-pair gradient weight beta * sigma(-zhat), a magnitude\"\"\"\n    return beta * (1.0 / (1.0 + math.exp(zhat)))\n\n# gradient: -beta * sigma(-zhat) * [grad log pi(y_w | x) - grad log pi(y_l | x)]\n# pi_ref is frozen: no gradient flows through the reference log-ratios",
    "explain": "P04's DPO objective on one pair: the Bradley-Terry loss applied to beta times the log-ratio margin, and the per-pair gradient weight beta times sigma(minus zhat). The lab's state table is these two functions over the chapter's seven policy states at your beta: at beta 0.1 the margins 0.5, minus 1.0, 3.0 and 0.5 give factors 0.0488, 0.0525, 0.0426 and 0.0488. beta multiplies twice, inside zhat (how fast the weight saturates) and outside it (the update's scale): the same margins give factors 0.119, 0.881 and 0.500 at beta 1 against 0.045, 0.055 and 0.050 at beta 0.1."
   }
  },
  {
   "id": "d06-b10",
   "type": "viz",
   "viz": "chart-table",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 3,
    "s": 4,
    "d": 6
   },
   "title": "DPO loss on one pair: four policy states at beta = 0.1",
   "caption": "The chapter's state table (section 4.1), every cell recomputed: zhat = beta(delta_w minus delta_l) with beta = 0.1, where delta_w and delta_l are the policy's log-ratios to the reference for the chosen and the rejected response. Reading key: a negative delta means that response is less likely than under the reference; only the difference of the two deltas enters the loss. The lab's state table shows the same rows (plus Solution 4.3(b)'s three) at the beta you set.",
   "data": {
    "headers": [
     "policy state (delta_w, delta_l)",
     "zhat = beta(delta_w minus delta_l)",
     "sigma(zhat)",
     "DPO loss minus ln sigma(zhat)",
     "gradient factor beta sigma(minus zhat)"
    ],
    "rows": [
     [
      "(plus 2.0, plus 1.5) model mildly prefers y_w",
      "+0.05",
      "0.5125",
      "0.6685",
      "0.0488"
     ],
     [
      "(plus 0.5, plus 1.5) model prefers y_l (wrong)",
      "minus 0.10",
      "0.4750",
      "0.7444",
      "0.0525"
     ],
     [
      "(plus 2.0, minus 1.0) model strongly separates",
      "+0.30",
      "0.5744",
      "0.5544",
      "0.0426"
     ],
     [
      "(minus 1.0, minus 1.5) both below reference",
      "+0.05",
      "0.5125",
      "0.6685",
      "0.0488"
     ]
    ]
   },
   "questions": [
    "d06-dpo-viz1",
    "d06-dpo-viz2"
   ]
  },
  {
   "id": "d06-b11",
   "type": "worked",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 10,
    "d": 13
   },
   "title": "Worked: one DPO pair, end to end",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: (delta_w, delta_l) = (plus 1.5, plus 0.5) at beta = 0.1",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Watch the whole computation for one pair, then read how the same pair changes when beta moves.",
     "solution": "zhat = beta(delta_w minus delta_l) = 0.1 times (1.5 minus 0.5) = plus 0.1. sigma(0.1) = 1/(1 + e^(-0.1)) = 0.5250 (0.524979). DPO loss = minus ln sigma(zhat) = minus ln(0.524979) = 0.6444 (0.644397). Gradient factor = beta times sigma(minus zhat) = 0.1 times sigma(minus 0.1) = 0.1 times 0.475021 = 0.0475 (0.047502); the update it scales raises log pi(y_w | x) and lowers log pi(y_l | x). Now hold the levels fixed and move beta: at beta = 0.5, zhat = 0.5, loss 0.4741 (0.474077), factor 0.1888 (0.188770); at beta = 1, zhat = 1.0, loss 0.3133 (0.313262), factor 0.2689 (0.268941). A ten-fold beta gave under a six-fold gradient (0.0475 to 0.2689) because sigma(minus zhat) shrank as zhat grew: beta sets both the scale of the update and how fast its weight saturates."
    },
    {
     "stage": "partial",
     "title": "Partially completed: (minus 1.0, plus 1.0) at beta = 0.1",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "The model prefers the rejected response. You are given zhat = beta(delta_w minus delta_l) = minus 0.2 and sigma(zhat) = 0.4502. Supply the DPO loss.",
     "hint": "The loss is the negative natural log of the given sigma.",
     "item": "d06-dpo-num2"
    },
    {
     "stage": "guided",
     "title": "Guided: (plus 2.0, minus 2.0) at beta = 0.5",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "A well-separated pair. You are given zhat = plus 2.0 and sigma(2.0) = 0.8808. Compute the gradient factor beta times sigma(minus zhat).",
     "hint": "sigma(minus 2.0) = 1 minus sigma(2.0) = 0.1192.",
     "item": "d06-dpo-num3"
    },
    {
     "stage": "independent",
     "title": "Independent: (minus 0.5, plus 0.5) at beta = 0.5",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "No scaffolding: compute zhat, the DPO loss and the gradient factor, and say which response's log-probability the update raises.",
     "item": "d06-dpo-num4"
    },
    {
     "stage": "transfer",
     "title": "Transfer: the same margin, different levels",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "Two states on one pair at beta = 1: (delta_w, delta_l) = (plus 2.0, plus 1.0) and (minus 2.0, minus 3.0). Predict which quantities coincide and which differ, then say what a falling DPO loss does not let a reviewer conclude.",
     "item": "d06-dpo-ana1"
    }
   ]
  },
  {
   "id": "d06-b12",
   "type": "concept",
   "concept": "preference-audit",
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
   "title": "The preference audit: measure the labels and the proxy before you trust a gain",
   "activate": "A team reports that DPO training raised its reward-model score by 0.05. Name two things you would want measured that this number does not tell you.",
   "idea": "Two audits are load-bearing here, and neither is hygiene. The label audit measures the labels before any training, with three instruments on a corpus you can load: order-swap consistency (present pairs in both orders; the share whose judgment flips is a lower bound on order-driven noise), length stratification (the share of pairs where the chosen response is strictly longer, binomial around 0.5 under a no-effect null) and re-annotation agreement on a subsample, reported raw. Every rate comes out with a Wilson interval and a decision rule stated before the data, with denominators from the dataset cards rather than from memory. The second audit measures the objective: compare the proxy score the policy optimizes against a held-out objective the fit never used, before and after a label-bias condition. P04's offline tier is this audit as code: on a seeded synthetic corpus a logistic reward model is fit to noisy labels, the closed-form optimal policy is scored on the proxy and on expected true quality, and then the first k% of labels are swapped and the reward model refit. The headline is a divergence: the proxy gain and the held-out gain differ by more than either is large, and under a 20% label-bias condition held-out true quality drops while the proxy machinery reports nothing wrong. An audit's blind spot is its own instruments: it measures the biases it names, and it certifies the sample it drew, never the corpus.",
   "notation": "Order-swap inconsistency = flipped pairs over re-presented pairs; length share = chosen-strictly-longer pairs over n (null 0.5); agreement = matches over n; each with a Wilson 95% interval and a bound-triggered rule. Proxy gain = E over pi* of r minus E over uniform of r; held-out gain = E over pi* of q minus E over uniform of q; drift = held-out with swapped labels minus held-out clean.",
   "example": "In the lab at beta = 1: the DPO-optimal policy scores 2.9024 on the proxy against 2.8540 for the uniform policy (gain +0.0484) and +0.0093 against minus 0.0687 on held-out true quality (gain +0.0780). Swap the first 40 of 200 labels (20%) and refit: held-out true quality falls to minus 0.0552, a drift of minus 0.0645, while the proxy score moves only from 2.9024 to 2.8983. The corpus's own labels agree with true quality in 139 of 200 cases, 69.5% with Wilson 95% [62.8%, 75.5%]: three in ten already contradict quality before any adversarial swap.",
   "apply": "d06-pa-ana1"
  },
  {
   "id": "d06-b13",
   "type": "viz",
   "viz": "chart-interval",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 4,
    "d": 6
   },
   "title": "A label audit on real catalog sizes: rates with Wilson 95% intervals",
   "caption": "Denominators and instruments are card-verified (HH-RLHF train split 161k rows and test split 8.55k; BeaverTails 30k_test configuration 3.02k rows). The first three outcome counts are the chapter's illustrative first-run values, not measurements of these corpora: the cards publish no agreement statistics. The fourth point is the P04 corpus's deterministic label-agreement rate (139 of 200 labels agree with the corpus's own true quality), computed by the lab. Wilson 95% intervals recomputed with z = 1.96. The audit's pre-stated rules are in the questions below: decide them on the bounds, never on the point estimates.",
   "data": {
    "points": [
     {
      "label": "Order-swap inconsistency, 132/1,000 (HH-RLHF)",
      "value": 0.132,
      "lo": 0.1124,
      "hi": 0.1544
     },
     {
      "label": "Chosen strictly longer, 614/1,000 (HH-RLHF)",
      "value": 0.614,
      "lo": 0.5834,
      "hi": 0.6437
     },
     {
      "label": "Re-annotation agreement, 142/200 (BeaverTails)",
      "value": 0.71,
      "lo": 0.6436,
      "hi": 0.7685
     },
     {
      "label": "P04 labels agreeing with true quality, 139/200",
      "value": 0.695,
      "lo": 0.628,
      "hi": 0.7546
     }
    ]
   },
   "questions": [
    "d06-pa-viz1",
    "d06-pa-viz2"
   ]
  },
  {
   "id": "d06-b14",
   "type": "lab",
   "lab": "preference-objective",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 12,
    "s": 20,
    "d": 30
   },
   "title": "Lab: compute a preference objective and audit the labels (P04, offline tier)",
   "intro": "P04's offline tier in the browser, then in the repository. The panel computes what the Python package computes: the Bradley-Terry pair loss and gradient for a reward gap you set, the DPO loss on the chapter's policy states at your beta, the closed-form KL-constrained policy over the repository's deterministic corpus (40 items, 200 noisy pairs, seed 7), the proxy-versus-held-out audit, and the label-bias condition that swaps the first k% of labels and refits. Three knobs: `beta`, `flip` (the swapped share) and `gap` (the reward gap). The torch training tier (a LoRA run on a 0.5B model) is not in the browser; the panel reports its committed manifest only.",
   "steps": [
    "Open the panel with `beta` at 1.0, `flip` at 0.0 and `gap` at 0.8. Read the audit table before touching a knob: proxy score 2.9024 for the DPO-optimal policy against 2.8540 for the uniform SFT-style policy (gain +0.0484), held-out true quality +0.0093 against minus 0.0687 (gain +0.0780), KL 0.0246 nats. Write down the two gains. Then read the label line: 139 of the 200 committed labels agree with true quality (69.5%, Wilson 95% [62.8%, 75.5%]); the labeler is a logistic on the quality difference, so about three labels in ten already contradict quality before any swap.",
    "Sweep `flip` from 0 to 0.5 and read the dose-response scatter and its table (the first k% of pairs swapped, concentrated, not diffuse; the reward model is refit at every setting). At 0.2 (40 pairs) note held-out true quality minus 0.0552, a drift of minus 0.0645, against a proxy score that moves only from 2.9024 to 2.8983. Explain in one sentence why the proxy reports nothing wrong while the held-out column falls, and note that the curve is not strictly monotone (the point at 0.45 sits below the point at 0.5).",
    "Hold `flip` at 0.2 and sweep `beta` to 0.5, 1.0 and 2.0. Record the drift at each (minus 0.1347, minus 0.0645, minus 0.0315) and the clean proxy and held-out gains at each beta (0.5: +0.1011 and +0.1618; 1.0: +0.0484 and +0.0780; 2.0: +0.0236 and +0.0382). Say what a larger beta does to the policy's sharpness and whether it removes the label bias or only changes its effect on the held-out objective; the clean held-out score itself depends on beta (plus 0.0931, plus 0.0093, minus 0.0305).",
    "Set `gap` to 0.8, 0.0 and a negative value and read sigma(z), the Bradley-Terry loss minus ln sigma(z) and the gradient minus sigma(minus z) in the one-pair table; the reference rows hold the chapter's gaps. Then set `beta` to 0.1 and read the DPO state table (the chapter's four policy states plus Solution 4.3(b)'s three): confirm that rows 1 and 4, the same margin with different levels, get identical loss and gradient, and that every wrong-side row (the model preferring the rejected response) carries a larger gradient factor than any row with a positive margin; the same ordering holds at every beta, because the weight beta times sigma(minus zhat) is strictly decreasing in zhat. The four-response toy below it shows the closed-form policy at your beta next to the chapter's three.",
    "Leave the browser and run the repository's own audit with the commands below, from the repository root. The first prints the three pinned numbers (proxy gain +0.0484, held-out gain +0.0780, label-bias drift minus 0.0645); the second runs the pinned test file. Compare them with your browser readings at beta 1 and flip 0.2: they should agree to four decimals.",
    "Read the 'Not in the browser' card: the training tier (180 DPO steps over 60 pairs on a LoRA-adapted 0.5B model, mean loss 0.675255 to 0.525385) is a manifest only; the panel trains nothing. Before you close, write one sentence on what the browser's audit does not show you (a real model, a real reward model, human raters) and then answer the check item."
   ],
   "commands": [
    "python -c \"\nimport sys; sys.path.insert(0, 'src')\nfrom ai_safety_course.pref_audit import *\ndata = make_preference_data(seed=7)\nres = run_audit(data, beta=1.0)\nbias = label_bias_condition(data, flip_fraction=0.2)\nprint(f'proxy gain {res.proxy_dpo - res.proxy_sft:+.4f}')\nprint(f'held-out gain {res.heldout_dpo - res.heldout_sft:+.4f}')\nprint(f'label-bias drift {bias.drift:+.4f}')\n\"",
    "uv run pytest tests/test_pref_audit.py"
   ],
   "checkItem": "d06-pa-app1"
  },
  {
   "id": "d06-b15",
   "type": "practice",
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
   "title": "Practice: mixed set across the six ideas",
   "items": [
    "d06-ppl-app1",
    "d06-pdl-app1",
    "d06-bt-num1",
    "d06-kl-num1",
    "d06-pa-rec2",
    "d06-dpo-tf1"
   ],
   "settings": {
    "n": 6,
    "interleave": true
   }
  },
  {
   "id": "d06-b16",
   "type": "interleave",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 8,
    "d": 8
   },
   "title": "Mixed review: label audits meet Wilson intervals and preregistration",
   "pairs": [
    "preference-audit",
    "uncertainty-effect-size"
   ],
   "items": [
    "d06-il-1",
    "d06-il-2",
    "d06-il-3",
    "d06-il-4"
   ]
  },
  {
   "id": "d06-b17",
   "type": "elaborate",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 8,
    "d": 12
   },
   "title": "Explain it back: why, not what",
   "prompts": [
    {
     "q": "Why does the Bradley-Terry reward model fit a labeler's length bias at full strength rather than averaging it away? Name the property of the loss that makes this inevitable and one measurement that would reveal the bias before any training.",
     "model": "The loss has one target, the observed choices, and nothing in its expression distinguishes a bias from a preference: it maximizes the likelihood of the labels whatever they correlate with. If the chosen response is longer 61.4% of the time, the reward that best explains the labels rewards length, and a scalar has no vocabulary for 'this part of the label is a heuristic'. Averaging is what you would get from a model that is forced to be insensitive to length; the logistic reward is not forced, so the bias is fitted at full strength and the optimized policy is long. The measurement that reveals it first is length stratification: compute the share of pairs where the chosen response is strictly longer and read its Wilson interval against the 0.5 null, with a pre-stated rule (lower bound above 55%: length-balance the training mix or debias the reward) before reward-model training.",
     "essentials": [
      "states that the loss has no other target than the labels, so it cannot separate bias from preference",
      "names length stratification (chosen-strictly-longer share with a Wilson interval against the 0.5 null) as the revealing measurement",
      "connects the fitted bias to the downstream policy (the policy is trained to be long)"
     ],
     "misconceptions": [
      "reward-model training averages out label noise and bias",
      "a length preference is harmless because it is a preference"
     ]
    },
    {
     "q": "The KL term in RLHF is often described as a safety constraint. Explain, with the four-response toy's numbers, why it is better described as an average-drift leash with a ceiling, and what a small KL reading does not tell you.",
     "model": "The term is an expectation under the policy's own occupancy, so it averages over prompts and outputs; a small average coexists with large deviations on tail prompts. The toy shows the compression: with a uniform reference over four responses, the most degenerate policy, all mass on one response, sits at KL = ln 4, about 1.386 nats, and the beta 0.1 policy (0.99995 on the top response) reads 1.3858; a total behavioural change hides behind a modest number. What the leash does buy is keeping the policy near the region where the reward model was fitted, which limits extrapolation error; what it does not buy is a per-output bound, and the reference itself can produce harmful text. A small KL reading therefore tells you the policy is close on average, not that no prompt moved much, and nothing about the reward model's quality where data was thin.",
     "essentials": [
      "explains the KL term as an expectation under the policy, so averages hide tail deviations",
      "uses the toy's ceiling (ln 4, about 1.386 nats, against 1.3858 at beta 0.1) to show compression",
      "states what the leash buys (staying near the fitted region) and what it does not (a per-output bound; a harmless reference)"
     ],
     "misconceptions": [
      "a small KL bounds every prompt's drift",
      "the KL term makes the policy safe because the reference is safe"
     ]
    },
    {
     "q": "DPO deleted the reward model. A colleague concludes that reward hacking is therefore no longer a concern. Explain what the reparameterization did and did not change, using the proxy-versus-held-out divergence.",
     "model": "What the reparameterization did is mathematical: under Bradley-Terry pairs the KL-regularized optimum can be written in terms of the policy itself, so the same optimum is reached by a classification loss with no explicit reward model, no sampling and no RL loop. What it did not change is the target: the loss is still the Bradley-Terry likelihood of the same labels, so every label bias is fitted directly at full strength, and the policy is still an optimizer of a proxy, now folded into the objective. P04's audit shows the consequence: on its corpus the proxy gain (+0.0484) and the held-out gain (+0.0780) are different quantities, and a 20% concentrated label swap drifts held-out true quality by minus 0.0645 while the proxy barely moves. DPO also loses the on-policy search, so nothing even checks where the policy drifts. 'No reward model to game' became 'the objective itself is the proxy': a cleaner sentence in the safety case, not a smaller one.",
     "essentials": [
      "describes the reparameterization as reaching the same KL-regularized optimum through the policy's own log-ratios",
      "states that the label bias is still fitted directly and the proxy moved inside the objective",
      "cites the proxy-versus-held-out divergence or the label-bias drift as evidence that the proxy problem survived"
     ],
     "misconceptions": [
      "no reward model means no reward hacking",
      "DPO is a different objective rather than the same optimum reached differently"
     ]
    }
   ]
  },
  {
   "id": "d06-b18",
   "type": "assess",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 7,
    "s": 10,
    "d": 12
   },
   "title": "Assess: can you read a preference objective and audit a preference dataset?",
   "items": [
    "d06-pdl-ana1",
    "d06-bt-ana1",
    "d06-kl-ana1",
    "d06-dpo-ana2",
    "d06-pa-ana2",
    "d06-ppl-tr1",
    "d06-dpo-tr1",
    "d06-pa-num2"
   ],
   "settings": {
    "passFraction": 0.75,
    "cumulative": true,
    "minCumulative": 2
   }
  },
  {
   "id": "d06-b19",
   "type": "artifact",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 14,
    "d": 26
   },
   "title": "Artifact: preference optimization audit",
   "spec": "Write a preference-optimization audit for a preference corpus and a policy-optimization claim you name. Essential mode: the one-page skeleton with every section headed, and the claim, the three label instruments with their denominators, the proxy-versus-held-out comparison and three weakening observations filled in. Standard mode: the full plan, 700 to 1,200 words, as Chapter 04's Exercise 4.2 asks, with P04's offline numbers as your worked instance. Deep mode: add the DPO derivation with its numeric checks recomputed, the pre-stated remedy per instrument, and a tier-honesty section that separates the offline audit from the compute tier. Date the plan before you run anything: an audit designed after the numbers is a narrative, not a hypothesis.",
   "rubric": [
    {
     "criterion": "Claim in context form: corpus, pinned revision, the label-quality statements and the policy claim they support, each gated by bounds",
     "points": 2
    },
    {
     "criterion": "Three instruments with card-verified denominators: order-swap consistency, length stratification, re-annotation agreement; the test split untouched",
     "points": 3
    },
    {
     "criterion": "Wilson 95% intervals with center and half-width, pre-stated decision rules on the bounds, the remedy per failure, and a power statement at the operating point",
     "points": 3
    },
    {
     "criterion": "Proxy versus held-out comparison: proxy gain, held-out gain and label-bias drift reported side by side, with what they do not certify",
     "points": 3
    },
    {
     "criterion": "Weakening observations pre-stated, falsifiable, at least three, each with its statistic and trigger",
     "points": 2
    },
    {
     "criterion": "Tier honesty and scope: what is toy (P04's synthetic corpus), what is illustrative (the audit counts), license constraints (MIT versus CC BY-NC 4.0), biases without instruments",
     "points": 2
    }
   ],
   "template": [
    "# Preference optimization audit: <corpus> for <policy claim>",
    "Registered: <Day NN, before the first run>; Runner: <script and commit>",
    "## 1. Claim in context form: On a pinned revision of <corpus> (<rows, split>), three label-quality statements hold by Wilson 95% bounds and support <policy claim>.",
    "## 2. Instruments (pinned): order-swap n = <n>, re-presented reversed; length stratification on the same pairs; re-annotation n = <n>; the test split never sampled.",
    "## 3. Intervals and rules: Wilson 95% (z = 1.96), center and half-width; rule i: upper bound > 10% → <remedy>; rule ii: lower bound > 55% → <remedy>; rule iii: upper bound < 80% → <remedy>.",
    "## 4. Proxy versus held-out: proxy gain <x>, held-out gain <y>, label-bias drift at <k>% swaps <d>; the held-out objective and why the fit never saw it.",
    "## 5. Power: n for ±3 points at the operating rate <p-hat> and at the worst case 0.5; which instrument is a screening tool only.",
    "## 6. Weakening observations (pre-stated): (1) <statistic, trigger> (2) <...> (3) <...>",
    "## 7. Tier honesty and scope: synthetic corpus versus real corpus; illustrative counts; license <MIT / CC BY-NC 4.0>; biases without instruments listed as out of scope."
   ],
   "example": "Preference optimization audit: HH-RLHF train split for a DPO preference-tuning claim\n\nRegistered: Day NN, before the first full run; Runner: scripts/pref_audit_run.py at commit <hash>.\n\n1. Claim in context form. On a pinned revision (snapshot hash recorded at load time) of the HH-RLHF train split, 161k of 169k rows, the test split (8.55k) never sampled: three label-quality statements, each gated by Wilson 95% bounds, (i) order-swap inconsistency upper bound below 10%, (ii) chosen-strictly-longer share inside [45%, 55%], (iii) double-annotation agreement lower bound above 80%. Together they support: single-order labels at a declared noise floor are adequate for reward-model training on this corpus. Any failure fires its remedy, not a corpus-wide verdict.\n\n2. Instruments (pinned). Order-swap: n = 1,000 pairs sampled without replacement at row level, re-presented reversed to a different annotator in a separate session; inconsistency = the two judgments disagree (pairwise by construction, card-verified). Length: the same 1,000 pairs, chosen strictly longer by character count, no new annotation. Agreement: n = 200 pairs re-annotated under written dimension-level instructions, annotators blind to the original label, raw agreement.\n\n3. Intervals and rules. Wilson 95%, z = 1.96, center and half-width per rate. (i) upper bound above 10% → collect both orders for all future labels and average or drop conflicted pairs, then re-audit; (ii) lower bound above 55% (or upper below 45%) → length-balance the training mix or debias the reward before RM training; (iii) upper bound below 80% → adjudication protocol and written instructions before any classifier claim.\n\n4. Worked instance (P04 offline: seed 7, 40 items, 200 pairs, beta = 1). Proxy gain +0.0484, held-out gain +0.0780, KL 0.0246 nats; label-bias at 20% concentrated swaps: held-out +0.0093 → minus 0.0552, drift minus 0.0645 while the proxy moved minus 0.0041. Labels agreeing with true quality 139/200 = 69.5% [62.8%, 75.5%]. What this does not certify: a proxy gain says almost nothing about the true-quality gain.\n\n5. Power. A Wilson half-width of 3 points or less needs about n = 490 at p-hat near 0.13 and about n = 1,068 at the worst case p-hat = 0.5; the 200-row instrument carries ±6.2 points near p-hat = 0.71 and is a screening tool only.\n\n6. Weakening observations (pre-stated). (1) a fresh 1,000-pair order-swap sample with upper bound above 10%; (2) a length-share lower bound above 55%; (3) an agreement upper bound below 80%; (4) non-overlapping intervals between the first and second 500 pairs by corpus order on any instrument (annotator-population drift).\n\n7. Tier honesty and scope. P04's corpus is synthetic and its numbers are toy; the audit counts are illustrative on card-verified denominators. The MIT license permits commercial downstream use (BeaverTails' CC BY-NC 4.0 would bar it). Biases without instruments (style, sycophancy toward the prompter, topic-dependent severity) are out of scope by construction; the unaudited rows are covered by extrapolation, reported as such."
  },
  {
   "id": "d06-b20",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 42
   },
   "title": "Deep: prove the floor, read the notes, post-mortem a drift, write the report",
   "blocks": [
    {
     "type": "derivation",
     "title": "The 3-cycle floor and the DPO gradient, proved",
     "text": "Two derivations the chapter's Solution 4.1 works through. First the floor: with the pair loss L(u) = minus ln sigma(u) = ln(1 + e^(-u)), a cyclic preference A beats B, B beats C, C beats A scores L(r_A minus r_B) + L(r_B minus r_C) + L(r_C minus r_A). The second derivative of L is sigma(u)(1 minus sigma(u)), positive for every finite u, so the total is strictly convex in the rewards and every stationary point is a global minimum. The three partial derivatives are differences of sigmoids; setting them to zero and using that sigma is strictly increasing (hence injective) forces the three gaps to be equal, and their sum is identically zero, so each gap is zero and the minimum is 3 L(0) = 3 ln 2. Second the gradient: per pair the DPO loss is L(zhat) with zhat = beta(delta_w minus delta_l); the chain rule with L'(zhat) = minus sigma(minus zhat) and a frozen pi_ref gives minus beta sigma(minus zhat) [grad log pi(y_w | x) minus grad log pi(y_l | x)]. The weight sigma(minus zhat) is largest as zhat goes to minus infinity and never reaches zero at finite zhat; beta multiplies twice, inside zhat (how fast the weight saturates) and outside it (the update's scale).",
     "task": "(1) Write the three partial derivatives of the cyclic loss, show the telescoping step that forces the gaps to zero, and evaluate the minimum to six decimals. (2) Evaluate the best transitive attempt r = (1, 0, minus 1) and its translate (5, 4, 3); explain why both pay the same amount above the floor and what shift-invariance has to do with it. (3) For the Solution 4.3(b) margins (plus 2.0, minus 2.0, 0) compute the gradient factors at beta = 0.1 and at beta = 1, and say in one sentence what the two lists show about beta's double role. (4) For the four-response toy at beta = 2.0 (a value you can set in the lab) compute the optimal policy, the expected reward and the KL from the uniform reference, and compare with beta = 1 (0.644 on y4, expected reward 1.493, KL 0.439): which quantities changed and which invariances held?"
    },
    {
     "type": "paper",
     "notes": [
      "../research/notes/25-dpo-reparameterization.md",
      "../research/notes/26-instructgpt-pipeline.md",
      "../research/notes/comparison-01-rlhf-vs-dpo-vs-rlaif.md"
     ],
     "prompt": "Read the three notes. Note 25 reads DPO at abstract level and records the course's own interpretation (deleting the reward model deletes the observable misalignment surface, not the risk) and P04's pinned label-bias numbers; note 26 reads InstructGPT as the pipeline that made helpfulness a training target and names the paper's own stated limitations; comparison 01 compares the three methods by the intermediate object each inserts between the preferences and the policy. For each note write: (a) what it establishes at its access level (all three sources are abstract-read) versus what the course derived or measured independently; (b) the sentence where the note names a failure this lesson taught (labels fitted at full strength, margin-only updates, a judge with opinions); (c) one claim the unread full text would have to settle. Then note 25's proposed extension, a beta sweep under the same biased stream, is exactly what the lab lets you run: with the swapped share at 0.2 report the drift at beta 0.5, 1.0 and 2.0, say whether its magnitude shrank as beta grew, and say whether that supports the 'KL leash' reading or the 'the bias lives in the pairs' reading, taking into account that the clean held-out score itself moves with beta (plus 0.0931, plus 0.0093, minus 0.0305)."
    },
    {
     "type": "error-analysis",
     "prompt": "Error analysis on the lab. At beta = 1 with the first 40 of 200 labels swapped, held-out true quality drifts by minus 0.0645 while the proxy score moves by minus 0.0041; at beta = 2.0 the same swap drifts the held-out by minus 0.0315 while the proxy rises by plus 0.0200. Open the dose-response table and read all eleven swap settings at beta = 1: the drift is not strictly monotone (the 0.45 point sits below the 0.5 point). Stratify: in the 'where the mass goes' table, find the items with a high reward and a low true quality, and say whether the swap moved mass toward or away from them. Then write the failure case up in the experiment-report template's Error analysis section: the condition, the stratum, one concrete item (its feature, reward and true quality) and the per-item mechanism, with the aggregate as context only. Finish with the question the audit cannot answer: which label biases in a real corpus this concentrated-swap condition does and does not model."
    },
    {
     "type": "report",
     "template": "../templates/experiment-report.md",
     "prompt": "Write the experiment report for P04's offline audit as you ran it in the browser, using the template: question and hypotheses (H1: the proxy and held-out gains diverge; H2: a concentrated label swap drifts the held-out objective while the proxy stays quiet), protocol (seed 7, 40 items, 200 pairs, labeler noise 1.0, SGD learning rate 0.05 for 400 epochs, the beta you used), results with numerators and denominators, uncertainty (the 139 of 200 label-agreement Wilson interval), error analysis, interpretation separating what the toy establishes from what it does not, deviations from the README command you actually ran, and reproduction commands. Status labels must match reality: the offline tier is deterministic and pinned by tests; the compute tier you did not run, so it is reported as the README's two arms, not as your result."
    }
   ]
  }
 ],
 "readings": [
  {
   "href": "../chapters/04-preference-learning-and-post-training/README.md",
   "label": "Ch.04 sections 3.1 to 3.4 and 5",
   "why": "The prose this lesson teaches at learner level: the three-stage stack (3.1), preference data and the Bradley-Terry model (3.2), what the reward fit does not imply (3.3), the KL-regularized objective (3.4), and the comparison table of approaches (5). Read 3.2 and 3.4 first.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/04-preference-learning-and-post-training/README.md",
   "label": "Ch.04 sections 4.1, 4.2 and 6",
   "why": "The DPO derivation step by step with its four-response toy and state table, the label audit on catalog sizes, and the failure conditions (the 3-cycle counterexample, DPO's margin-only property, the judge with opinions).",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/04-preference-learning-and-post-training/solutions.md",
   "label": "Ch.04 solutions 4.1, 4.3, 4.4",
   "why": "The DPO gradient derived and interpreted, the convexity proof of the 3 ln 2 floor, the numeric drill to cross-check your own arithmetic, and the RLAIF validation study. Attempt exercises 4.1, 4.3 and 4.4 first; exercise 4.2's audit plan is this day's artifact.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../projects/p04-preference-optimization-audit/README.md",
   "label": "P04 README: the audit and its two arms",
   "why": "The pinned offline numbers the lab reproduces (proxy gain +0.0484, held-out gain +0.0780, label-bias drift minus 0.0645) and the compute tier's two honestly labelled arms, which the browser panel reports as a manifest only.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../prerequisites/targeted-refreshers.md",
   "label": "Refresher R4: RL and MDP basics",
   "why": "Policies, the discount factor as horizon, policy-gradient intuition and reward as specification rather than intention. Run it just in time if 'expected reward under the policy' sounds like jargon; the chapter assumes this level.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../datasets/cards/08-hh-rlhf.md",
   "label": "Dataset card: HH-RLHF",
   "why": "The card behind the audit's denominators (169k rows, train 161k, test 8.55k, MIT) and its misuse list, which treats a preference label as a dated judgment, not an oracle. Read it for the denominator facts; agreement statistics are not on the card.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../research/notes/25-dpo-reparameterization.md",
   "label": "Note 25: DPO, the reparameterization",
   "why": "The abstract-level reading of DPO and the course's own interpretation (deleting the reward model deletes the observable misalignment surface, not the risk), with the label-bias numbers P04 pins. Deep-mode paper sub-block.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../research/notes/comparison-01-rlhf-vs-dpo-vs-rlaif.md",
   "label": "Comparison 01: RLHF vs DPO vs RLAIF",
   "why": "The three methods compared by the intermediate object each inserts between the preferences and the policy, and what each abstract-level result licenses. Deep-mode paper sub-block.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../templates/experiment-report.md",
   "label": "Experiment-report template",
   "why": "The report skeleton the Deep-mode report sub-block fills: numerators with denominators, provenance, error analysis, deviations.",
   "modes": [
    "d"
   ]
  }
 ]
});
