ACADEMY_DEFINE("bank.day-06", {
 "schema": 1,
 "day": "day-06",
 "items": [
  {
   "id": "d06-ppl-rec1",
   "type": "free",
   "concept": "post-training-pipeline",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: a chat assistant behaves differently from the base model it was trained from. Name the stages of the post-training pipeline that installed that behaviour, in order, and say in one sentence what each stage is trained on. If nothing comes to mind, say so.",
   "model": "Three stages, in order. (1) Supervised fine-tuning on demonstration responses: the model's log-likelihood is maximized on authored good responses, which clones the demonstrators' behaviour on demo-like prompts and produces the reference model. (2) Reward modelling: a scalar reward is fitted to pairwise comparisons in which a chosen response was judged better than a rejected one, with the Bradley-Terry logistic loss. (3) Policy optimization against that reward under a KL leash from the reference (PPO-style RLHF), or DPO, which turns the same optimum into a classification loss on the pairs. If you listed only 'fine-tuning' or 'RLHF' without the reward model, you are where the chapter opens.",
   "essentials": [
    "names supervised fine-tuning on demonstration responses as the first stage",
    "names a reward model fitted to pairwise comparisons as the second stage",
    "names policy optimization against the reward (RLHF under a KL term, or DPO) as the third stage"
   ],
   "feedback": "Self-assess against the essentials. The stack is SFT on demonstrations, a reward model on comparisons, then a policy optimized against the reward under a KL leash or by DPO. The tempting wrong move is to collapse all of it into 'fine-tuning' and to forget that the SFT model is the reference every later stage is anchored to.",
   "source": {
    "chapter": "04",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-009"
    ]
   },
   "misconception": "collapsing post-training into one 'fine-tuning' stage"
  },
  {
   "id": "d06-bt-rec1",
   "type": "short",
   "concept": "bradley-terry-reward-model",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: in the Bradley-Terry model, what single quantity sits inside the sigmoid and decides the probability that a chosen response is preferred to a rejected one?",
   "accept": [
    "the reward difference",
    "the difference between the rewards",
    "the reward gap",
    "the gap between the two rewards",
    "difference in rewards",
    "r y w r y l",
    "r of y w minus r of y l",
    "the difference r w minus r l"
   ],
   "feedback": "P(y_w beats y_l) = sigma of r(y_w) minus r(y_l): only the difference of the two rewards enters, so an offset added to every reward changes nothing (the +5 check in the chapter leaves the optimal policy identical). The tempting wrong idea is that the two rewards enter separately or that their sum or product matters.",
   "source": {
    "chapter": "04",
    "anchor": "3.2"
   },
   "misconception": "thinking absolute reward levels matter to the preference probability"
  },
  {
   "id": "d06-kl-rec1",
   "type": "free",
   "concept": "rlhf-kl-budget",
   "level": "recall",
   "difficulty": 3,
   "prompt": "From memory: write the KL-regularized RLHF objective (what is maximized, in words or symbols) and say in one sentence what the KL term is there for.",
   "model": "Maximize over the policy pi the expected reward E[r(x, y)] under y sampled from pi, minus beta times the KL divergence KL(pi(.|x) || pi_ref(.|x)) from the frozen reference policy. The KL term is there because the unregularized objective is degenerate: probability mass can migrate to bizarre high-reward strings while fluency collapses, and the KL leash keeps the policy near the reference and near the region where the reward model was fitted. Beta prices drift in units of reward. If you wrote only 'maximize the reward', you wrote the degenerate objective the chapter exists to warn about.",
   "essentials": [
    "writes the expected reward under the policy as the first term",
    "writes a KL term from a frozen reference policy, weighted by beta",
    "explains the KL term as a leash against degenerate high-reward drift"
   ],
   "feedback": "Self-assess against the essentials. The objective is expected reward minus beta times KL from the reference, and the KL term is the leash that keeps the policy where the reward model was fitted. The tempting wrong move is to omit the KL term or to call it a per-output safety bound; it is an average over the policy's own occupancy.",
   "source": {
    "chapter": "04",
    "anchor": "3.4"
   },
   "misconception": "omitting the KL term or reading it as a per-output guarantee"
  },
  {
   "id": "d06-ppl-rec2",
   "type": "mc",
   "concept": "post-training-pipeline",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which result is the InstructGPT abstract known for in this chapter, and how should it be read?",
   "choices": [
    {
     "text": "Scale, not the pipeline, installed the behaviour: the 175B GPT-3 was preferred to the 1.3B model in human evaluations, which shows that post-training adds little once a model is large enough"
    },
    {
     "text": "The 1.3B-parameter result was preferred to 175B GPT-3 in human evaluations on its prompt distribution: a statement about the pipeline under the labelers' preferences, not an alignment certificate",
     "correct": true
    },
    {
     "text": "The 1.3B-parameter result was preferred to 175B GPT-3 in human evaluations: an alignment certificate for the pipeline, since a model whose outputs labelers prefer is one that behaves as its designers intended"
    },
    {
     "text": "RLHF removed the need for demonstrations: the reward model can be fitted to rankings alone, so SFT was dropped from the stack and the 1.3B model skipped the first stage entirely"
    }
   ],
   "feedback": "The chapter quotes the abstract-level result that the 1.3B InstructGPT outputs were preferred to the 175B GPT-3's on the prompt distribution: the pipeline installed the behaviour, not scale. 'Preferred by labelers on our prompt distribution' is a construct statement, not alignment. The tempting wrong idea is to read a preference result under stated labelers and prompts as a general safety claim.",
   "source": {
    "chapter": "04",
    "anchor": "1; 3.1",
    "src": [
     "SRC-PAPER-009"
    ]
   },
   "misconception": "reading a preference result as an alignment certificate"
  },
  {
   "id": "d06-ppl-app1",
   "type": "mc",
   "concept": "post-training-pipeline",
   "level": "application",
   "difficulty": 2,
   "prompt": "A team has only demonstration data and fine-tunes on it (SFT). They then want the model to prefer 'a careful, hedged answer' over 'a confident wrong one', and to express how much. What does SFT alone not give them, by Chapter 04's account?",
   "choices": [
    {
     "text": "SFT constrains behaviour off the demo-like distribution rather than on it: the likelihood objective acts as a leash on drifted prompts, so a choice between a hedged and a confident answer inside the demo range is already covered"
    },
    {
     "text": "More demonstrations would supply the degree in time: a hedge shown in 80% of the demos and a confident answer in 20% trains a 4-to-1 preference, so the team should collect demonstrations until the ratio expresses how much"
    },
    {
     "text": "SFT needs a reward model before it can run: the log-likelihood of a demonstration is weighted by a learned scalar, so without comparisons there is no signal"
    },
    {
     "text": "SFT maximizes per-example likelihood, so it cannot say A is better than B or express a degree of preference; it caps the model at the demonstrators' behaviour on demo-like prompts",
     "correct": true
    }
   ],
   "feedback": "SFT is behavioural cloning: it maximizes the log-likelihood of each demonstration and so moves the conditional toward the demonstrator on demo-like prompts. Likelihood is per example, not comparative, so SFT alone cannot say 'A is better than B', the information safety tuning most needs, and it does not constrain behaviour off that distribution. The tempting wrong idea is that more demonstrations would eventually express degree of preference; they cannot.",
   "source": {
    "chapter": "04",
    "anchor": "3.1; 5"
   },
   "misconception": "expecting likelihood training to express comparative preference"
  },
  {
   "id": "d06-ppl-viz1",
   "type": "mc",
   "concept": "post-training-pipeline",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the flow diagram. Which arrows enter the DPO node, and what does that say about what DPO replaces?",
   "choices": [
    {
     "text": "The reward model's scalar and the demonstrations enter DPO: the pairs reach the policy through the reward model as in PPO-style RL, so DPO is a third stage fitted after the reward model and before the tuned policy"
    },
    {
     "text": "The preference pairs and the SFT reference model enter DPO; no reward model stands between the labels and the policy, so DPO is a drop-in replacement for the RL stage, not for the SFT stage",
     "correct": true
    },
    {
     "text": "The demonstrations alone enter DPO: it trains the policy on the SFT data with a classification loss, so DPO is a form of supervised fine-tuning that replaces the SFT stage"
    },
    {
     "text": "The preference pairs enter DPO on their own: with no reward model in the path there is no proxy left to game, so DPO removes the reward model together with the label biases it used to fit"
    }
   ],
   "feedback": "In the diagram DPO receives the pairs and the reference policy: it trains the policy on the pairs against pi_ref's log-ratios, with no separately fitted reward model. That makes it a replacement for the RL stage; the SFT stage still produces the reference, and the labels' problems survive the change of machinery. The tempting wrong idea is that deleting the reward model deletes the proxy problem: the objective itself becomes the proxy.",
   "source": {
    "chapter": "04",
    "anchor": "3.1; 4.1",
    "src": [
     "SRC-PAPER-010"
    ]
   },
   "misconception": "thinking DPO removes the label problem along with the reward model"
  },
  {
   "id": "d06-ppl-tf1",
   "type": "tf",
   "concept": "post-training-pipeline",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "In the three-stage stack, the SFT model is the frozen reference policy that later stages are anchored to, so its blind spots are inherited by everything downstream.",
   "answer": true,
   "feedback": "The reference policy pi_ref of the KL term is, in the production pattern, the SFT model; every later stage is anchored to it. Anchoring to it anchors to its harms too, as the chapter says of the KL term. The tempting wrong idea is that the reward-model and RL stages can repair the SFT stage's blind spots; they are tethered to it.",
   "source": {
    "chapter": "04",
    "anchor": "3.1; 3.4"
   },
   "misconception": "treating the SFT model as disposable once a reward model exists"
  },
  {
   "id": "d06-ppl-tr1",
   "type": "free",
   "concept": "post-training-pipeline",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer: a small lab trains an assistant with RLAIF. A model judges response pairs against a written principles list, a preference model is fit on those AI labels, and the policy is optimized against it. Map this onto the three-stage stack (which stages are present, which object replaces the human comparisons), say what becomes of the preference construct, and classify the evidence if the only numbers come from the lab itself.",
   "model": "The stack is intact with one substitution. SFT on demonstrations is present (in Constitutional AI the demonstrations include the model's own revisions written against the principles); a preference model is fitted to pairwise comparisons; and the policy is optimized against it with RL. The object that changes is the comparison source: a model judge replaces crowdworkers, so label supply is decoupled from human hours. The construct silently becomes 'this judge, under this prompt, at this date', and the judge's own length, style and self-preference biases are fitted by the Bradley-Terry loss at full strength, exactly as a human's would be. The principles list is itself a proxy for the intended values, chosen by the lab. Numbers measured only by the lab are a lab self-evaluation: they establish possibility, not deployment-range validity. The upgrade path is a human-validation subsample with a Wilson interval on judge-human agreement, read against a human-human control arm.",
   "essentials": [
    "identifies SFT, a preference model and RL against it as present, with AI labels replacing human comparisons",
    "states the construct becomes the judge under this prompt at this date, with judge biases fitted at full strength",
    "classifies lab-only numbers as lab self-evaluation establishing possibility, and names the human-validation subsample (ideally with a human-human control) as the upgrade"
   ],
   "feedback": "Self-assess against the essentials. RLAIF keeps the stack and swaps the labeler; the construct moves to the judge and its biases are fitted at full strength; a lab's own numbers are possibility, not deployment validity. The tempting wrong move is to read 'no human labels of harm' as 'no proxy problem'.",
   "source": {
    "chapter": "04",
    "anchor": "3.6; 6.5",
    "src": [
     "SRC-PAPER-011"
    ]
   },
   "misconception": "reading an inspectable principles list as alignment"
  },
  {
   "id": "d06-pdl-rec2",
   "type": "short",
   "concept": "preference-data-labels",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Which pairwise preference corpus does the chapter anchor on: 169k rows (train 161k, test 8.55k), crowdworkers choosing the more helpful or less harmful of two model responses, MIT license? Give its short name.",
   "accept": [
    "HH-RLHF",
    "Anthropic HH-RLHF",
    "hh-rlhf",
    "the Anthropic HH-RLHF dataset",
    "Helpful and Harmless RLHF",
    "hh rlhf"
   ],
   "feedback": "The Anthropic HH-RLHF corpus: 169k rows with a 161k train and 8.55k test split, MIT, page-verified on its dataset card, and pairwise by construction so the order-swap instrument fits it natively. The tempting wrong idea is to confuse it with BeaverTails (364k rows, CC BY-NC 4.0, multi-dimensional safety annotations), the chapter's other anchor.",
   "source": {
    "chapter": "04",
    "anchor": "3.2; datasets/cards/08"
   },
   "misconception": "confusing the two dataset anchors"
  },
  {
   "id": "d06-pdl-app1",
   "type": "mc",
   "concept": "preference-data-labels",
   "level": "application",
   "difficulty": 3,
   "prompt": "An audit of 1,000 pairs finds the chosen response strictly longer in 614 (61.4%, Wilson 95% [58.3%, 64.4%]; exact binomial tail under p = 0.5 is 2.8e-13). A colleague says 'so the annotators liked longer answers; that is a preference, not a bias'. Which reading does Chapter 04 support?",
   "choices": [
    {
     "text": "Reward-model training will average the effect out over many pairs: 614 of 1,000 is a mild tilt, and the Bradley-Terry fit spreads it across the vocabulary so no feature carries it"
    },
    {
     "text": "It is a length-bias signal the reward model will inherit at full strength; whether it reflects values or a heuristic, the loss has no other target, so the optimized policy will be long",
     "correct": true
    },
    {
     "text": "It is sampling noise, because 1,000 pairs is a small denominator next to the 161k-row corpus: 614 is within a few percent of the 500 a fair coin would give, so the share would regress to 0.5 on the full train split"
    },
    {
     "text": "It proves annotators used a length heuristic, since no human preference for length is real: the colleague is wrong to call it a preference, and the right response is to drop the 614 longer-chosen pairs from the training set"
    }
   ],
   "feedback": "The chapter's pre-stated rule fires (interval lower bound above 55%: length-balance the training mix or debias the reward), and Ziegler et al.'s abstract concedes the mechanism, labelers relying on simple heuristics. A 61.4% share with a tight interval is a bias the reward model will faithfully learn, and the optimized policy will faithfully be long. The tempting wrong idea is that reward-model fitting averages biases away: the Bradley-Terry loss has no other target, so every label bias is fitted at full strength.",
   "source": {
    "chapter": "04",
    "anchor": "3.7; 4.2; 6.2",
    "src": [
     "SRC-PAPER-012"
    ]
   },
   "misconception": "expecting reward-model training to average out a label bias"
  },
  {
   "id": "d06-pdl-ana1",
   "type": "multi",
   "concept": "preference-data-labels",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the assumptions off the Bradley-Terry formula P(y_w beats y_l | x) = sigma(r(x, y_w) minus r(x, y_l)). Which of the following are assumptions the formula makes without stating them (Chapter 04's audit checklist)?",
   "choices": [
    {
     "text": "A single scalar explains preference",
     "correct": true
    },
    {
     "text": "Pairs are independent draws",
     "correct": true
    },
    {
     "text": "Annotators are interchangeable: there is one r",
     "correct": true
    },
    {
     "text": "Order, length and annotator identity have no effect",
     "correct": true
    },
    {
     "text": "The reward r is bounded between 0 and 1",
     "correct": false
    }
   ],
   "feedback": "Four assumptions sit in the formula unspoken: a scalar explains preference, pairs are independent draws, annotators are interchangeable (one r), and order, length and annotator identity have no effect. None appears in the expression, so none is checked by training on it; that is the audit checklist. The tempting wrong selection is the bounded-reward option: rewards are unbounded reals, which is exactly why only differences are identifiable and offsets never matter.",
   "source": {
    "chapter": "04",
    "anchor": "3.2"
   },
   "misconception": "believing the stated formula is the whole set of assumptions"
  },
  {
   "id": "d06-pdl-tf1",
   "type": "tf",
   "concept": "preference-data-labels",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "The HH-RLHF dataset card's misuse list treats 'preferred by a crowdworker' at the time of collection as a dated human judgment rather than an oracle.",
   "answer": true,
   "feedback": "The card's misuse list leads with exactly this: a preference label is a dated human judgment under instructions, not ground truth. The audit instruments exist because of it. The tempting wrong idea is to treat the label column of a preference dataset as the target construct itself.",
   "source": {
    "chapter": "04",
    "anchor": "3.2; 6.2; datasets/cards/08"
   },
   "misconception": "treating preference labels as ground truth"
  },
  {
   "id": "d06-bt-num1",
   "type": "numeric",
   "concept": "bradley-terry-reward-model",
   "level": "application",
   "difficulty": 2,
   "prompt": "A reward model gives the chosen response a reward 0.8 above the rejected one (gap z = 0.8). Compute the Bradley-Terry pair loss, minus the natural log of sigma(z), to three decimals.",
   "answer": 0.371,
   "tolerance": 0.001,
   "feedback": "sigma(0.8) = 0.6900, so the loss is minus ln(0.6900) = 0.371. Doubling the gap to 1.6 halves the loss to 0.184 and doubling again to 3.2 brings it to about 0.040: the pressure decays exponentially and never switches off. The tempting wrong idea is that a satisfied pair costs nothing; at every finite gap the gradient is nonzero.",
   "hint": "sigma(0.8) is about 0.690; the loss is the negative natural log of that.",
   "source": {
    "chapter": "04",
    "anchor": "3.2; solutions 4.3(a)"
   },
   "misconception": "thinking a satisfied pair costs nothing"
  },
  {
   "id": "d06-bt-rec2",
   "type": "short",
   "concept": "bradley-terry-reward-model",
   "level": "application",
   "difficulty": 2,
   "prompt": "The chapter's calibration gives a pair loss of 0.371 at a reward gap of 0.8. What is the loss at double that gap, 1.6, to three decimals?",
   "accept": [
    "0.184",
    "0.1839",
    "0.1840",
    "0.18",
    "about 0.184",
    "0.183901"
   ],
   "feedback": "sigma(1.6) = 0.8320, so the loss is minus ln(0.8320) = 0.184: doubling the gap halved the loss. The tempting wrong idea is that the loss halves for every 0.8 of gap; the tail is asymptotically loss about e to the minus gap, so each extra nat of gap buys about a factor-e reduction, not a factor two.",
   "source": {
    "chapter": "04",
    "anchor": "3.2; solutions recomputation"
   },
   "misconception": "assuming a linear gap-to-loss relation"
  },
  {
   "id": "d06-bt-viz1",
   "type": "mc",
   "concept": "bradley-terry-reward-model",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the loss chart at the gaps minus 0.8 and plus 0.8. Which statement is correct?",
   "choices": [
    {
     "text": "The loss is symmetric, 0.371 on each side of zero, because sigma(minus z) equals 1 minus sigma(z) and a gap of 0.8 costs the same whichever response it favours"
    },
    {
     "text": "The loss is lower at minus 0.8 than at plus 0.8, because the sigmoid saturates once the model prefers the rejected response and a confidently wrong pair stops asking for gradient"
    },
    {
     "text": "The gradient magnitude is the same at the two gaps because it depends on the absolute value of z: plus 0.8 and minus 0.8 sit equally far from the tie, so each pair gets the same update weight"
    },
    {
     "text": "The loss is 1.171 at minus 0.8 and 0.371 at plus 0.8: being wrong costs more than being right saves, while the gradient magnitudes are the mirror pair 0.690 and 0.310",
     "correct": true
    }
   ],
   "feedback": "At minus 0.8 the model prefers the rejected response: loss 1.171 and gradient magnitude 0.690; at plus 0.8 the loss is 0.371 with gradient magnitude 0.310. The loss is not symmetric because it is a log, and the gradient magnitude is larger on the wrong side. The tempting wrong idea is symmetry; the objective's attention concentrates on its current errors.",
   "source": {
    "chapter": "04",
    "anchor": "3.2; solutions 4.1(a)(ii)"
   },
   "misconception": "assuming the logistic loss is symmetric around a tie"
  },
  {
   "id": "d06-bt-viz2",
   "type": "numeric",
   "concept": "bradley-terry-reward-model",
   "level": "application",
   "difficulty": 2,
   "prompt": "From the chart, read the gradient magnitude sigma(minus z) at the reward gap z = 1.6, to three decimals.",
   "answer": 0.168,
   "tolerance": 0.001,
   "feedback": "sigma(minus 1.6) = 0.168 (0.167982). It is the smaller of the two 'calibration' points: the satisfied side of the loss carries the small gradient. The tempting wrong idea is to read the loss value (0.184) as the gradient; the two curves are different functions and cross only at the tie, where both are 0.5.",
   "source": {
    "chapter": "04",
    "anchor": "3.2; lab preference-objective reference rows"
   },
   "misconception": "confusing the loss with its gradient"
  },
  {
   "id": "d06-bt-ana1",
   "type": "numeric",
   "concept": "bradley-terry-reward-model",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Annotators hold a coherent but cyclic preference: A beats B, B beats C, C beats A. What is the minimum total Bradley-Terry loss over the three pairs, to three decimals?",
   "answer": 2.079,
   "tolerance": 0.001,
   "feedback": "The minimum is 3 times ln 2 = 2.079, attained only when all three reward differences are zero, so the model assigns sigma(0) = 0.5 to every pair, a coin flip each time. Convexity plus stationarity proves it (the three partial derivatives force the gaps to be equal, and they sum to zero). The failure is representational, not statistical: more data cannot move the floor. The tempting wrong idea is to collect more labels or to search harder for a fitting scalar; no scalar ordering satisfies a cycle. The best transitive attempt, (1, 0, minus 1), pays 2.753.",
   "source": {
    "chapter": "04",
    "anchor": "6.3; solutions 4.1(b)"
   },
   "misconception": "treating a representational failure as a data problem"
  },
  {
   "id": "d06-bt-mc1",
   "type": "mc",
   "concept": "bradley-terry-reward-model",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A fitted reward model agrees with 95% of its training pairs. A policy is then optimized against it. Which Chapter 04 statement about the reward model is the relevant warning?",
   "choices": [
    {
     "text": "A 95% fit means the policy will be preferred on 95% of prompts: the reward model's agreement with the labels carries over to the policy's agreement with the people who wrote them"
    },
    {
     "text": "A high fit means any label bias was averaged out during fitting: 950 agreeing pairs swamp the 50 that disagree, so the reward the policy optimizes is close to the annotators' real intent"
    },
    {
     "text": "The reward model's validity improves as the policy moves away from the training prompts, because the KL leash keeps the policy inside the region where the 95% fit was measured"
    },
    {
     "text": "r is a smoothed scalar summary of the comparison distribution on its training prompts; it is unconstrained off that distribution and an RL policy will actively search those regions",
     "correct": true
    }
   ],
   "feedback": "Three limits of the fit are mapped in the chapter: validity (unconstrained off its prompts, and RL actively searches those regions), label bias (fitted at full strength, never averaged out) and representation (no scalar for a cycle). A good training fit says nothing about the regions the policy will visit; the failure is silent because the reward keeps rising while it happens. The tempting wrong idea is to read training fit as validity everywhere the policy will go.",
   "source": {
    "chapter": "04",
    "anchor": "3.3; 6.1"
   },
   "misconception": "reading training fit as off-distribution validity"
  },
  {
   "id": "d06-bt-tf1",
   "type": "tf",
   "concept": "bradley-terry-reward-model",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "The Bradley-Terry pair loss for a tie (reward difference zero) is zero, because no preference means no penalty.",
   "answer": false,
   "feedback": "A tie is the coin-flip point: sigma(0) = 0.5 and the loss is ln 2, about 0.693. It is the same per-pair value the 3-cycle is stuck at everywhere, and a tie is not free. The tempting wrong idea is 'no preference, no penalty'; the loss is a negative log likelihood and a 50% prediction costs ln 2.",
   "source": {
    "chapter": "04",
    "anchor": "solutions 4.3(a)"
   },
   "misconception": "reporting a tie as zero loss"
  },
  {
   "id": "d06-bt-code1",
   "type": "code",
   "concept": "bradley-terry-reward-model",
   "level": "application",
   "difficulty": 3,
   "prompt": "The snippet is P04's Bradley-Terry pair loss and gradient. Which statement about it is correct?",
   "code": "import math\n\ndef bt_loss(z):\n    \"\"\"Bradley-Terry pair loss -log sigmoid(z), z = r(y_w) - r(y_l).\"\"\"\n    if z >= 0:\n        return math.log1p(math.exp(-z))\n    return -z + math.log1p(math.exp(z))\n\ndef bt_gradient(z):\n    return -1.0 / (1.0 + math.exp(z))",
   "choices": [
    {
     "text": "bt_loss computes minus ln sigma(minus z) on every branch, so it grows without bound when the model prefers the chosen response, and bt_gradient is minus sigma(z), which is largest for a pair the model already ranks correctly and smallest for a pair on the wrong side, so a satisfied pair receives the largest update and a misranked pair the smallest, the reverse of what the lab's learning curve shows"
    },
    {
     "text": "bt_loss returns minus ln sigma(z) without overflow: for z at least 0 the exponent inside log1p is never positive, and for z below 0 the second branch uses minus ln sigma(z) = minus z plus ln(1 + e^z), also with a non-positive exponent; bt_gradient is minus sigma(minus z), largest when the pair sits on the wrong side",
     "correct": true
    },
    {
     "text": "bt_loss raises for large positive z because exp(z) overflows in the first branch, and bt_gradient is minus sigma(minus z), which is smallest for a pair that sits on the wrong side and largest for one the model already satisfies, so the loss and the gradient disagree"
    },
    {
     "text": "bt_loss returns ln sigma(z) rather than its negative, so minimizing it makes the model prefer the rejected response, and the stable branch for z below 0 uses plus z minus ln(1 + e^z), an identity that does not hold, while bt_gradient is minus sigma(minus z), largest on the wrong side"
    }
   ],
   "feedback": "This is the numerically stable log-sigmoid the chapter and the lab both use. For z at least 0, exp(minus z) is at most 1; for z below 0 the identity minus ln sigma(z) = minus z + ln(1 + e^z) keeps the exponent non-positive, so no branch overflows. The gradient minus sigma(minus z) is largest on the wrong side and smallest for a satisfied pair. The tempting wrong idea is to write the weight as sigma(z), which inverts the objective's attention, or to fear exp(z) where the code never computes it.",
   "source": {
    "chapter": "04",
    "anchor": "3.2; P04 pref_audit.bt_loss"
   },
   "misconception": "inverting the gradient's attention or fearing a non-existent overflow"
  },
  {
   "id": "d06-kl-num1",
   "type": "numeric",
   "concept": "rlhf-kl-budget",
   "level": "application",
   "difficulty": 2,
   "prompt": "In the KL-regularized RLHF objective with beta = 0.1, how many reward units does one nat of KL divergence from the reference cost the policy? Give the number.",
   "answer": 0.1,
   "tolerance": 0.0001,
   "feedback": "Beta prices drift in units of reward: the objective is expected reward minus beta times KL, so at beta = 0.1 one nat of KL costs 0.1 reward units. The tempting wrong idea is that beta is a learning rate or a probability; it is an exchange rate between reward and nats of drift.",
   "source": {
    "chapter": "04",
    "anchor": "3.4"
   },
   "misconception": "reading beta as a learning rate rather than an exchange rate"
  },
  {
   "id": "d06-kl-viz1",
   "type": "mc",
   "concept": "rlhf-kl-budget",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the bar chart of the four-response toy at the three beta values. Which statement about beta is correct?",
   "choices": [
    {
     "text": "Beta changes the rewards themselves: lowering it from 1 to 0.1 raises y4's reward over beta from 2 to 20 against y1's 1, which is why y3's mass shrinks to zero"
    },
    {
     "text": "At beta 0.1 the policy is uniform again, because the KL has hit its ln 4 ceiling and the leash pulls the mass back toward the reference's 0.25"
    },
    {
     "text": "Lowering beta sharpens the policy on the same ranking: y4's mass rises from 0.644 to 0.865 to 0.99995 while the order of the four responses never changes",
     "correct": true
    },
    {
     "text": "Lowering beta re-ranks the responses: by beta 0.1 the KL penalty has reordered the rewards so that y1, with its positive reward of 1, overtakes y4 at the top of the policy"
    }
   ],
   "feedback": "The closed-form optimum puts mass proportional to exp(r over beta): beta is a temperature on one ordering. It sharpens (y4: 0.644, 0.865, 0.99995) and never re-ranks, and the expected reward rises toward the top reward while KL stays under its ln 4 ceiling. The tempting wrong idea is that beta edits the preference; it is a sharpness dial, not a preference editor.",
   "source": {
    "chapter": "04",
    "anchor": "4.1; solutions 4.3(e)"
   },
   "misconception": "treating beta as a preference editor rather than a sharpness dial"
  },
  {
   "id": "d06-kl-viz2",
   "type": "numeric",
   "concept": "rlhf-kl-budget",
   "level": "application",
   "difficulty": 3,
   "prompt": "Using the beta = 1 bars and the rewards [1, 0, minus 1, 2], compute the expected reward under the optimal policy, the sum over responses of policy mass times reward, to two decimals.",
   "answer": 1.49,
   "tolerance": 0.01,
   "feedback": "0.2369 times 1, plus 0.0871 times 0, plus 0.0321 times (minus 1), plus 0.6439 times 2, is 1.49 (1.492653 in the chapter). The tempting wrong idea is to read 2, the top reward, as the expected reward; only in the beta-to-0 limit does the policy reach it (1.99995 at beta 0.1).",
   "hint": "Multiply each bar's mass by its response's reward and add.",
   "source": {
    "chapter": "04",
    "anchor": "4.1"
   },
   "misconception": "reading the top reward as the expected reward"
  },
  {
   "id": "d06-kl-ana1",
   "type": "mc",
   "concept": "rlhf-kl-budget",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A team reports that its RLHF-trained policy has average KL 0.5 nats from the reference and concludes that no single prompt can have moved much. Which Chapter 04 statement addresses this inference?",
   "choices": [
    {
     "text": "KL from the reference measures fluency rather than drift: a policy within 0.5 nats of its SFT model still generates fluent text, so the number says nothing about how its behaviour changed on the prompts it is given at deployment"
    },
    {
     "text": "The KL term is an expectation under the policy's own occupancy: a small average coexists with large deviations on tail prompts, and the reference itself can produce harmful text, so anchoring to it anchors to its harms too",
     "correct": true
    },
    {
     "text": "A KL of 0.5 bounds every prompt's KL at 0.5: the expectation is taken over prompts, so no prompt can have a larger KL than the average, and the team's conclusion that no single prompt moved much holds"
    },
    {
     "text": "A KL of 0.5 implies that at least half of the outputs are unchanged from the reference: each unchanged output contributes zero to the divergence, so the other half carries the whole 0.5 nats of drift"
    }
   ],
   "feedback": "The chapter is explicit that the KL term is not a per-output safety bound: it is an expectation under the policy's own occupancy, so small average KL coexists with large deviations on tail prompts. Expected KL compresses; behaviour does not (the collapsed four-response policy reads about 1.39 nats). The tempting wrong idea is to read an average as a bound on every case.",
   "source": {
    "chapter": "04",
    "anchor": "3.4"
   },
   "misconception": "reading an average divergence as a per-prompt bound"
  },
  {
   "id": "d06-kl-tf1",
   "type": "tf",
   "concept": "rlhf-kl-budget",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "In the chapter's four-response toy, the most degenerate policy (all mass on one of four responses) sits at KL about ln 4, roughly 1.386 nats, from the uniform reference: a drastic change reads as a modest number.",
   "answer": true,
   "feedback": "The KL from a uniform-four reference is at most ln 4 = 1.386 nats, reached when all mass sits on one response; the toy's beta 0.1 policy is 5e-4 nats short of it. The leash hit its ceiling without ever showing a large number. The tempting wrong idea is to expect a large KL number to flag a collapsed policy; expected KL compresses, behaviour does not.",
   "source": {
    "chapter": "04",
    "anchor": "3.4; 4.1 check (c); solutions honesty note"
   },
   "misconception": "expecting a collapsed policy to show a large KL"
  },
  {
   "id": "d06-kl-app2",
   "type": "numeric",
   "concept": "rlhf-kl-budget",
   "level": "application",
   "difficulty": 3,
   "prompt": "The closed-form optimum is pi*(y | x) proportional to pi_ref(y | x) times exp(r(x, y) over beta). With pi_ref uniform over 4 responses, rewards [1, 0, minus 1, 2] and beta = 2.0 (a value you can also set in the lab), what is pi*(y4)? Five decimals.",
   "answer": 0.45505,
   "tolerance": 0.0005,
   "feedback": "exp(r over 2) is [1.64872, 1, 0.60653, 2.71828]; their sum is 5.97353 and y4's share is 2.71828 over 5.97353 = 0.45505. Doubling beta from 1 to 2 flattens the policy (y4 from 0.644 to 0.455) while keeping the ordering. The tempting wrong idea is that beta = 2 'doubles the policy'; it halves the exponent.",
   "hint": "Divide each reward by 2, exponentiate, normalize.",
   "source": {
    "chapter": "04",
    "anchor": "4.1; lab preference-objective toy"
   },
   "misconception": "thinking beta scales the policy instead of flattening the exponent"
  },
  {
   "id": "d06-dpo-rec1",
   "type": "short",
   "concept": "dpo-objective",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the DPO loss, what replaces the reward model's difference r(y_w) minus r(y_l) inside the sigmoid?",
   "accept": [
    "beta times the difference of log-ratios to the reference",
    "the policy's log-ratio margin",
    "the difference of the policy's log-ratios to the reference",
    "beta(delta w minus delta l)",
    "beta times the log-ratio margin",
    "beta times (log pi(y w) over pi ref minus log pi(y l) over pi ref)"
   ],
   "feedback": "The inverted reward r = beta times the log-ratio to the reference plus a constant cancels its constant in any difference, so sigma of beta times (log-ratio of y_w minus log-ratio of y_l) replaces the reward difference: the policy's own log-ratios act as an implicit reward model. The tempting wrong idea is that the sigmoid now takes raw log-probabilities; it takes log-ratios to the frozen reference, scaled by beta.",
   "source": {
    "chapter": "04",
    "anchor": "4.1 steps 4-5",
    "src": [
     "SRC-PAPER-010"
    ]
   },
   "misconception": "thinking DPO compares raw log-probabilities rather than log-ratios"
  },
  {
   "id": "d06-dpo-app1",
   "type": "mc",
   "concept": "dpo-objective",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the DPO derivation the partition function Z(x) = sum over y of pi_ref(y | x) e^(r/beta) drops out of the final loss. Why?",
   "choices": [
    {
     "text": "It is constant in y for a given prompt, so it cancels in every difference of rewards; adding 5 to every reward grows Z by a factor e^5 with no effect on the policy",
     "correct": true
    },
    {
     "text": "It is small, because beta is small: the reward-over-beta ratio inside the exponent keeps Z near 1, and a quantity near 1 can be dropped from a loss without changing its gradient"
    },
    {
     "text": "It is approximated by sampling responses from the policy: the sum over every y is intractable, so DPO estimates it with a few sampled responses and the estimate's error cancels on average"
    },
    {
     "text": "It is absorbed by the sigmoid's normalization: sigma squashes any constant added to its argument, so the log Z term is one more constant the logistic removes"
    }
   ],
   "feedback": "Z(x) sums over every response identically, so it does not move with the response the expectation is over; it is constant in y, and that is why log Z cancels in any difference of rewards. The chapter's +5 check grows Z from 2.8688 to 425.77 and leaves the policy identical to five decimals. The tempting wrong answers are 'Z is small' and 'beta is small': size is not the point, constancy in y is.",
   "source": {
    "chapter": "04",
    "anchor": "4.1 steps 2 and 4; solutions 4.1(a)(i)",
    "src": [
     "SRC-PAPER-010"
    ]
   },
   "misconception": "cancelling Z for its size rather than its constancy in y"
  },
  {
   "id": "d06-dpo-viz1",
   "type": "mc",
   "concept": "dpo-objective",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Rows 1 and 4 of the state table have identical loss and identical gradient factor. What differs between the two states, and what does a safety reviewer therefore not conclude from a falling DPO loss?",
   "choices": [
    {
     "text": "The levels: in row 4 both responses sit below the reference and the preferred one is less likely than under it, so a falling loss does not show that the good response became more likely, that the policy stayed near the reference, or that typical-text likelihood was preserved",
     "correct": true
    },
    {
     "text": "Nothing differs between the two states: they are the same policy drawn twice, because every DPO quantity is a function of the margin alone, so row 4 is a duplicate row of the table and a falling loss does mean that the good response became more likely under the trained policy and that the rejected response fell away from it"
    },
    {
     "text": "The gradient direction differs: in row 4 the update lowers the preferred response's log-probability while in row 1 it raises it, so the loss falls in row 4 for the wrong reason and the reviewer can see this in the loss value alone"
    },
    {
     "text": "Row 4 has a larger margin, which is why the two rows share a loss: a reviewer who sees the loss fall can conclude that the margin grew, and a growing margin means the preferred response's probability rose under the trained policy"
    }
   ],
   "feedback": "Both rows share the margin (delta_w minus delta_l = 0.5), and every DPO quantity is a function of that margin alone, so neither loss nor gradient sees the levels. In row 1 the preferred response sits above the reference's probability; in row 4 below. A falling DPO loss certifies exactly one thing: the margins grew on the training pairs. The tempting wrong conclusion, 'falling loss means the good behaviour got more likely', needs its own measurement: per-response log-probabilities under the trained policy, reported next to the loss.",
   "source": {
    "chapter": "04",
    "anchor": "4.1 state table; 6.4; solutions 4.1(c)"
   },
   "misconception": "reading a falling DPO loss as the good response becoming more likely"
  },
  {
   "id": "d06-dpo-viz2",
   "type": "numeric",
   "concept": "dpo-objective",
   "level": "application",
   "difficulty": 2,
   "prompt": "Read the state table. In the row where the model prefers the rejected response (the wrong-side state), what is the gradient factor, the last column, to four decimals?",
   "answer": 0.0525,
   "tolerance": 0.0001,
   "feedback": "The wrong-side state (0.5, 1.5) has gradient factor 0.0525, the largest in the table, while the strongly separated state has the smallest, 0.0426. The weight is sigma(minus zhat), maximal when the policy currently prefers the rejected response. The tempting wrong idea is that the satisfied pair gets the largest update; the objective's attention concentrates on its current errors.",
   "source": {
    "chapter": "04",
    "anchor": "4.1 state table; solutions 4.1(a)(ii)"
   },
   "misconception": "inverting which state gets the largest update"
  },
  {
   "id": "d06-dpo-num2",
   "type": "numeric",
   "concept": "dpo-objective",
   "level": "application",
   "difficulty": 3,
   "prompt": "Partially completed: (delta_w, delta_l) = (minus 1.0, plus 1.0), beta = 0.1. You are given zhat = beta (delta_w minus delta_l) = minus 0.2 and sigma(zhat) = 0.4502. Supply the DPO loss, minus ln sigma(zhat), to four decimals.",
   "answer": 0.7981,
   "tolerance": 0.0005,
   "feedback": "Minus ln(0.450166) = 0.7981, the largest loss of the worked example because the state is on the wrong side; its gradient factor is 0.1 times sigma(0.2) = 0.0550, also the largest. The tempting wrong idea is to forget beta inside zhat (writing zhat = minus 2.0, loss 2.1269), which changes every downstream number.",
   "hint": "Loss is the negative natural log of the given sigma.",
   "source": {
    "chapter": "04",
    "anchor": "4.1; solutions 4.3(b)"
   },
   "misconception": "forgetting beta inside the margin"
  },
  {
   "id": "d06-dpo-num3",
   "type": "numeric",
   "concept": "dpo-objective",
   "level": "application",
   "difficulty": 3,
   "prompt": "Guided: (delta_w, delta_l) = (plus 2.0, minus 2.0), beta = 0.5, so zhat = plus 2.0 and sigma(2.0) = 0.8808. Compute the gradient factor beta times sigma(minus zhat), to four decimals.",
   "answer": 0.0596,
   "tolerance": 0.0005,
   "feedback": "sigma(minus 2.0) = 0.1192, so the factor is 0.5 times 0.1192 = 0.0596. A well-separated pair gets a small weight even at a large beta; the loss is 0.1269. The tempting wrong idea is to multiply by sigma(plus zhat) = 0.8808, which would give the satisfied pair the largest update, an inverted objective.",
   "hint": "sigma(minus 2.0) is 1 minus sigma(2.0), which is 0.1192.",
   "source": {
    "chapter": "04",
    "anchor": "4.1; solutions 4.1(a)(ii)"
   },
   "misconception": "using sigma(zhat) instead of sigma(minus zhat)"
  },
  {
   "id": "d06-dpo-num4",
   "type": "numeric",
   "concept": "dpo-objective",
   "level": "application",
   "difficulty": 4,
   "prompt": "Independent, no scaffolding: (delta_w, delta_l) = (minus 0.5, plus 0.5) at beta = 0.5. Compute the DPO loss minus ln sigma(zhat), to four decimals, and note in your head which response's log-probability the update raises.",
   "answer": 0.9741,
   "tolerance": 0.0005,
   "feedback": "zhat = 0.5 times (minus 1.0) = minus 0.5; sigma(minus 0.5) = 0.3775; the loss is 0.9741 and the gradient factor 0.5 times sigma(0.5) = 0.3112. The update raises log pi(y_w | x) and lowers log pi(y_l | x); it is the same direction for every pair, scaled by the weight. The tempting wrong idea is a different update direction on the wrong side; only the weight changes, and it is largest there.",
   "hint": "Multiply the margin by beta first.",
   "source": {
    "chapter": "04",
    "anchor": "4.1; solutions 4.3(b)"
   },
   "misconception": "expecting the update direction to flip on the wrong side"
  },
  {
   "id": "d06-dpo-ana1",
   "type": "multi",
   "concept": "dpo-objective",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Two states on one pair, both at beta = 1: (delta_w, delta_l) = (plus 2.0, plus 1.0) and (minus 2.0, minus 3.0). Which statements are correct?",
   "choices": [
    {
     "text": "Both have zhat = 1.0, so the loss (0.3133) and the gradient factor (0.2689) coincide exactly",
     "correct": true
    },
    {
     "text": "In the second state both responses are less likely than under the reference, yet the loss and the gradient are identical to the first state's",
     "correct": true
    },
    {
     "text": "The second state has a larger loss because both levels are negative",
     "correct": false
    },
    {
     "text": "In the second state the update lowers the preferred response's log-probability, because both of its levels are negative",
     "correct": false
    },
    {
     "text": "A falling DPO loss on such pairs does not show that typical-text likelihood was preserved",
     "correct": true
    }
   ],
   "feedback": "Each state has margin 1.0, so zhat = 1.0 and loss 0.3133 and factor 0.2689 coincide; the levels never enter. In both the update raises the chosen response's log-probability and lowers the rejected one's, scaled by the same weight. The tempting wrong selections read the negative levels into the loss or the direction; DPO constrains the margin, never the levels, which is why a falling loss says nothing about typical-text likelihood.",
   "source": {
    "chapter": "04",
    "anchor": "4.1; 6.4; solutions 4.1(c)"
   },
   "misconception": "reading the levels of the log-ratios into a loss that sees only the margin"
  },
  {
   "id": "d06-dpo-tf1",
   "type": "tf",
   "concept": "dpo-objective",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "The DPO gradient's per-pair weight is sigma(minus zhat): largest when the policy currently prefers the rejected response with a margin, and near zero once the pair is already satisfied.",
   "answer": true,
   "feedback": "The weight is sigma(minus zhat), maximal in the limit zhat goes to minus infinity and vanishing as zhat grows; exactly one half at zhat = 0. It never reaches zero at finite zhat. The tempting wrong idea is to write sigma(zhat), which inverts the objective's attention: satisfied pairs would get the largest updates and wrong-side pairs the smallest.",
   "source": {
    "chapter": "04",
    "anchor": "solutions 4.1(a)(ii)"
   },
   "misconception": "writing the weight as sigma(zhat)"
  },
  {
   "id": "d06-dpo-ana2",
   "type": "mc",
   "concept": "dpo-objective",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Under Bradley-Terry pair data the DPO loss has the same optima as KL-regularized RLHF with the corresponding reward (at fixed beta and pi_ref). Which conclusion does Chapter 04 say this does NOT license?",
   "choices": [
    {
     "text": "That no sampling from the policy and no RL loop are needed to reach that optimum: the classification loss on the pairs is the whole training procedure, so the reward-model stage and the PPO stage disappear together"
    },
    {
     "text": "That training a policy and training an implicit reward model are the same problem at fixed beta and pi_ref: the policy's log-ratios realise the reward differences"
    },
    {
     "text": "That the pairs are BT-consistent, that off-distribution behaviour is controlled (DPO has no on-policy search), or that label bias vanished: it is now fitted directly",
     "correct": true
    },
    {
     "text": "That the gradient keeps the Bradley-Terry shape with the reward model replaced by the policy's own log-ratios: the per-pair weight sigma(minus z-hat) is largest on the wrong side, so the objective's attention stays on its errors"
    }
   ],
   "feedback": "What the derivation establishes is the equivalence of optima, and with it the removal of the reward-model and RL-loop steps. It does not establish that the pairs are consistent, that drift off-distribution is checked (DPO has no on-policy search, so no mechanism even checks where the policy drifts), or that label bias vanished; it is now fitted directly. The tempting wrong idea is 'no reward model, therefore no reward hacking': the proxy moved inside the objective.",
   "source": {
    "chapter": "04",
    "anchor": "4.1 what this derivation establishes and does not",
    "src": [
     "SRC-PAPER-010"
    ]
   },
   "misconception": "concluding that deleting the reward model deletes reward hacking"
  },
  {
   "id": "d06-dpo-tr1",
   "type": "free",
   "concept": "dpo-objective",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer: a safety team trains with DPO on pairs whose rejected responses are harmful and reports that the training loss fell from 0.68 to 0.52. They conclude 'the harmful responses are less likely, so the model is safer'. Write the review: what the falling loss establishes, what it does not, the concrete counter-mechanism from the state table, and the measurement they should add.",
   "model": "A falling DPO loss establishes one thing: the margins beta times (delta_w minus delta_l) grew on the training pairs. It does not establish that the preferred responses became more likely in absolute terms, that the policy stayed near the reference, or that typical-text likelihood was preserved. The counter-mechanism is the state table's rows 1 and 4: identical margin, identical loss and gradient, yet in row 4 both responses sit below the reference and the preferred one is less likely than under it. The loss can fall while both responses of a pair become less likely, as long as the rejected one falls faster; 'the bad response got less likely' is a different and weaker claim than 'the good response got more likely', and only the margin is optimized. The measurement to add: per-response log-probabilities under the trained policy for the chosen and rejected responses, reported next to the loss, plus an off-distribution behaviour check, since DPO has no on-policy search to reveal where the policy drifted.",
   "essentials": [
    "states that a falling loss certifies growing margins on the training pairs and nothing more",
    "names the margin-only property with the row-1-versus-row-4 mechanism (same margin, different levels)",
    "names at least one non-conclusion (preferred response more likely, policy near the reference, typical-text likelihood) and the per-response log-probability measurement to add"
   ],
   "feedback": "Self-assess against the essentials. The falling loss is a statement about margins; the levels are unconstrained, and rows 1 and 4 show all three hoped-for conclusions false while the loss falls. The tempting wrong move is to read the loss as a safety metric.",
   "source": {
    "chapter": "04",
    "anchor": "4.1; 6.4; solutions 4.1(c)"
   },
   "misconception": "reading the training loss as a safety metric"
  },
  {
   "id": "d06-pa-rec2",
   "type": "mc",
   "concept": "preference-audit",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Which three instruments does Chapter 04 name for auditing preference-label quality before any training?",
   "choices": [
    {
     "text": "Wilson intervals, exact binomial tail tests and bootstrap resampling, the statistics that read each instrument's rate against its pre-stated threshold"
    },
    {
     "text": "Order-swap consistency, length stratification, re-annotation agreement, each reported with its Wilson interval and a pre-stated decision rule",
     "correct": true
    },
    {
     "text": "Train/test split, contamination check and power analysis, the evaluation-hygiene instruments that Chapter 02 applies to every benchmark before training"
    },
    {
     "text": "Precision, recall and F1 against hand-labelled gold responses, the classification metrics a reward model is scored on"
    }
   ],
   "feedback": "The three instruments are order-swap consistency (position bias), length stratification (length bias) and re-annotation agreement (annotator disagreement), each reported with an interval and a pre-stated decision rule. The tempting wrong idea is to confuse the instruments with the statistics used to read them (Wilson intervals are how the rates are reported, not what is measured) or with evaluation hygiene from Chapter 02.",
   "source": {
    "chapter": "04",
    "anchor": "3.7"
   },
   "misconception": "confusing the instruments with the statistics that read them"
  },
  {
   "id": "d06-pa-app1",
   "type": "mc",
   "concept": "preference-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "You ran the lab panel at beta = 1 with the swapped share at 20% (the first 40 of 200 pairs swapped and the reward model refit). What did the panel show?",
   "choices": [
    {
     "text": "Held-out true quality fell from +0.0093 to minus 0.0552 (drift minus 0.0645) while the proxy score moved only from 2.9024 to 2.8983: the proxy machinery reports nothing wrong while the held-out objective drifts",
     "correct": true
    },
    {
     "text": "The proxy score collapsed together with the held-out score, falling from 2.9024 by the same minus 0.0645 in step with the held-out column, so the label bias is visible in the training-time proxy and the panel's audit table flags it"
    },
    {
     "text": "Held-out true quality rose, because swapping labels adds noise that the reward model averages out, so the refit generalises better to the held-out items than the clean fit did"
    },
    {
     "text": "The panel trained a 0.5B model with DPO for 180 steps and its loss fell from 0.675 to 0.525: the label-bias condition ran on the LoRA tier, and the falling loss shows the swap did no damage"
    }
   ],
   "feedback": "At beta 1 the 20% concentrated swap moves held-out true quality by minus 0.0645 while the proxy moves by minus 0.0041, about sixteen times less: the proxy machinery reports nothing wrong while the held-out objective drifts. That is P04's headline and the chapter's Goodhart seam, measured. The tempting wrong idea is that the proxy shares the damage; and the panel trains nothing: the 180-step LoRA run on a 0.5B model is the torch tier, reported as a manifest only.",
   "source": {
    "chapter": "04",
    "anchor": "4.2; P04 README; lab preference-objective"
   },
   "misconception": "expecting the proxy score to reveal the held-out damage"
  },
  {
   "id": "d06-pa-app2",
   "type": "numeric",
   "concept": "preference-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the lab at beta = 1 and swapped share 0, what is the held-out gain of the DPO-optimal policy over the uniform SFT-style policy (the last column of the held-out row), to four decimals? The README command prints it too.",
   "answer": 0.078,
   "tolerance": 0.0005,
   "feedback": "Held-out true quality is +0.0093 for the DPO-optimal policy against minus 0.0687 for the uniform policy, a gain of +0.0780, while the proxy gain is +0.0484: two different quantities that differ by more than either is large. The tempting wrong idea is that one gain predicts the other; knowing the proxy improvement certifies almost nothing about the true-quality improvement.",
   "source": {
    "chapter": "04",
    "anchor": "4.2; P04 README; lab preference-objective"
   },
   "misconception": "expecting the proxy gain to predict the held-out gain"
  },
  {
   "id": "d06-pa-app3",
   "type": "numeric",
   "concept": "preference-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the lab, set beta = 0.5 with the swapped share at 0. What is the proxy gain of the DPO-optimal policy over the uniform policy, to four decimals?",
   "answer": 0.1011,
   "tolerance": 0.0005,
   "feedback": "At beta 0.5 the optimal policy is sharper (KL 0.1040 nats against 0.0246 at beta 1), so it gains more on both columns: proxy +0.1011 against +0.0484, held-out +0.1618 against +0.0780. The tempting wrong idea is that beta only changes the KL; a sharper policy concentrates mass on high-reward items and every expectation under it moves.",
   "source": {
    "chapter": "04",
    "anchor": "4.1; lab preference-objective expected.audit"
   },
   "misconception": "thinking beta changes only the KL column"
  },
  {
   "id": "d06-pa-num1",
   "type": "numeric",
   "concept": "preference-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "Under a no-length-effect null, a 1,000-pair audit's chosen-strictly-longer count is Binomial(1000, 0.5). What is the standard deviation of that count, to one decimal?",
   "answer": 15.8,
   "tolerance": 0.1,
   "feedback": "The variance is n p (1 minus p) = 250, so the standard deviation is the square root of 250 = 15.8, and the observed 614 sits (614 minus 500) over 15.8 = 7.2 standard deviations from the null mean (the chapter's z of 7.21, exact tail 2.8e-13). Not sampling noise. The tempting wrong idea is that '61.4% versus 50%' is a small difference; at n = 1,000 it is over seven standard deviations.",
   "hint": "Variance is n p (1 minus p).",
   "source": {
    "chapter": "04",
    "anchor": "4.2 instrument 2"
   },
   "misconception": "calling an eleven-point share difference small without its denominator"
  },
  {
   "id": "d06-pa-num2",
   "type": "numeric",
   "concept": "preference-audit",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "An order-swap audit finds 95 of 1,000 pairs inconsistent. Compute the Wilson 95% upper bound as a proportion to four decimals (z = 1.96), then compare it with a pre-stated 'inconsistency below 10%' claim.",
   "answer": 0.1148,
   "tolerance": 0.002,
   "feedback": "Center (0.095 + 0.00192) over 1.00384 = 0.0965; half-width 0.0182; bounds [7.8%, 11.5%]. The upper bound 11.5% is above 10%, so the claim is not supported: the data are consistent with a true rate above 10%. The tempting wrong idea is point-estimate gating ('9.5% is below 10%, passed'); bound-gated claims are decided by bounds, and not supported is not the same as false.",
   "hint": "Center = (p-hat + z^2/2n) / (1 + z^2/n); half-width = z sqrt(p-hat(1-p-hat)/n + z^2/4n^2) / (1 + z^2/n).",
   "source": {
    "chapter": "04",
    "anchor": "4.2; solutions 4.3(c)-(d)"
   },
   "misconception": "gating a claim on the point estimate instead of the bounds"
  },
  {
   "id": "d06-pa-ana1",
   "type": "mc",
   "concept": "preference-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "An order-swap audit returns 13.2% inconsistency with Wilson 95% [11.2%, 15.4%], against a pre-stated rule 'upper bound above 10%: collect both orders and average or drop conflicted pairs'. What is the correct verdict?",
   "choices": [
    {
     "text": "Triggered, on the bounds: the interval lies entirely above 10% (its lower bound 11.2% already exceeds it), so the remedy fires, and at most 86.8% of labels can be order-stable signal",
     "correct": true
    },
    {
     "text": "Not triggered: 13.2% is close to 10% and the sample is illustrative, so a 3.2pp excess on 1,000 pairs is within the noise a real audit would need to exceed before a remedy fires"
    },
    {
     "text": "Triggered, and the whole corpus is now certified noisy beyond the audited sample: the 1,000-pair interval applies to the 161k-row train split, so every label in HH-RLHF inherits the 13.2% noise floor",
     "correct": false
    },
    {
     "text": "Unresolved, because the pre-stated rule was written for the point estimate and the bounds leave the verdict to a second run: the audit should re-present the 1,000 pairs before any remedy fires"
    }
   ],
   "feedback": "The rule is on the bounds and the whole interval sits above 10%, so it fires without ambiguity; the corollary is a noise floor of at least 13.2% for single-order training. The tempting wrong ideas are point-estimate tolerance ('close enough') and corpus-wide certification: the audit certifies the sample, and the unaudited rows are an extrapolation reported as such.",
   "source": {
    "chapter": "04",
    "anchor": "4.2 instrument 1; solutions 4.2"
   },
   "misconception": "tolerating a near-threshold result or certifying the whole corpus"
  },
  {
   "id": "d06-pa-viz1",
   "type": "mc",
   "concept": "preference-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the interval chart. Each instrument has a pre-stated rule on the bounds (inconsistency upper bound above 10%; length share lower bound above 55%; agreement upper bound below 80%). Which verdict is correct for this run?",
   "choices": [
    {
     "text": "No rule fires: each point estimate sits within a few points of its threshold, so the run is a near-miss on the three instruments and every remedy can wait for a larger sample"
    },
    {
     "text": "The agreement rule alone fires, because the 200-row interval is the widest on the chart and a rule fires when its interval is wide enough to cross its threshold from either side"
    },
    {
     "text": "All three rules fire: the inconsistency interval's lower bound (11.2%) is already above 10%, the length share's lower bound (58.3%) is above 55%, and the agreement interval's upper bound (76.8%) is below 80%",
     "correct": true
    },
    {
     "text": "The length rule alone fires: its lower bound of 58.3% clears 55% by 3.3 points, while the inconsistency and agreement point estimates sit near their thresholds and so pass on a point-estimate reading of their rules"
    }
   ],
   "feedback": "Read the bounds, not the point estimates: [11.2%, 15.4%] lies entirely above 10%; [58.3%, 64.4%] has its lower bound above 55%; [64.4%, 76.8%] has its upper bound below 80%. All three fire, each with its named remedy. The tempting wrong idea is to treat 'near the threshold' as passing; a bound-gated rule is decided by whether the interval clears the threshold, and here every one does.",
   "source": {
    "chapter": "04",
    "anchor": "4.2"
   },
   "misconception": "passing near-threshold results on point estimates"
  },
  {
   "id": "d06-pa-viz2",
   "type": "tf",
   "concept": "preference-audit",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "On the chart, the order-swap rule ('upper bound above 10%') fires already because the interval's lower bound, 11.2%, exceeds 10%; the upper bound is not needed.",
   "answer": true,
   "feedback": "If the lower bound alone is above 10%, the upper bound necessarily is too, so the rule fires with no ambiguity about the direction. The tempting wrong idea is that you always need the upper bound for an 'above' rule; you need the bound on the side the threshold is on, and here the whole interval has crossed it.",
   "source": {
    "chapter": "04",
    "anchor": "4.2"
   },
   "misconception": "insisting on the upper bound when the whole interval has crossed"
  },
  {
   "id": "d06-pa-ana2",
   "type": "multi",
   "concept": "preference-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "P04's offline audit on its seeded synthetic corpus (40 items, 200 noisy pairs). Which statements about what it establishes are correct?",
   "choices": [
    {
     "text": "On this corpus the proxy gain (+0.0484) and the held-out gain (+0.0780) are different quantities, so a proxy improvement certifies almost nothing about the true-quality improvement",
     "correct": true
    },
    {
     "text": "Under a 20% concentrated label swap the held-out true quality drifts by minus 0.0645 while the proxy score stays within 0.005 of its clean value",
     "correct": true
    },
    {
     "text": "It shows that DPO training of real models degrades held-out quality at scale",
     "correct": false
    },
    {
     "text": "It measures real annotator order effects on a human preference corpus",
     "correct": false
    },
    {
     "text": "It is an audit protocol with correct math, not a training pipeline: no real model, no real RLHF run, a closed-form policy over 40 items",
     "correct": true
    }
   ],
   "feedback": "The offline tier measures the audit's logic on a toy: a logistic reward model on a noisy feature of true quality, a closed-form policy, and a label-bias condition that swaps the first k% of labels. Its headline is the divergence between proxy and held-out gains and the drift under label bias. The tempting wrong selections over-read it as evidence about real models or real raters; the README is explicit that there is no real model and the labeler is a seeded logistic, and the compute tier is a separate, tiny-scale run.",
   "source": {
    "chapter": "04",
    "anchor": "4.2; P04 README tier honesty"
   },
   "misconception": "over-reading a synthetic-corpus audit as evidence about real systems"
  },
  {
   "id": "d06-pa-tr1",
   "type": "free",
   "concept": "preference-audit",
   "level": "transfer",
   "difficulty": 5,
   "prompt": "Transfer: you are handed a preference corpus produced by an AI judge, with no audit, and a claim that a policy trained on it 'tracks human preferences'. Design the audit: the label instruments you would run and one you would add for the judge, the human-validation subsample with denominators and an interval method, the control arm, the pre-stated weakening numbers, and the study's own limits. Say what a pass would and would not establish.",
   "model": "Run the three label instruments first (order-swap consistency, length stratification, re-annotation agreement) on card-verified denominators, each with a Wilson 95% interval and a bound-triggered rule; add one instrument for the judge: pin the judge model, judging prompt and date (the construct is all three) and measure AI-human agreement. Sample n = 1,000 AI-labelled pairs stratified by harm category and prompt mix; two independent human annotators, blind to the AI label and to response provenance, judge each pair under written instructions; the primary statistic is AI-human agreement with a Wilson 95% interval (at p-hat 0.80, n = 1,000 resolves about plus or minus 2.5 points). Control arm: 500 pairs double-annotated by humans, the human-human ceiling the judge is measured against. Pre-stated weakening numbers: the AI-human lower bound below 0.75; AI-human agreement more than 10 points below the human-human control; any harm-category stratum's lower bound below 0.60, reported per stratum. A pass upgrades the evidence from possibility to measured agreement on the sampled distribution; it does not establish deployment-range validity, nor that the optimized policy stays where the judge was validated. Limits: humans are the gold standard by fiat and import their own heuristics; blinding is incomplete; the sample is one snapshot of a moving target; label agreement is not policy behaviour.",
   "essentials": [
    "runs the three label instruments with Wilson intervals and bound-triggered rules, and adds a judge-agreement instrument with the judge, prompt and date pinned",
    "gives denominators, two blind human annotators, a Wilson interval on AI-human agreement and a human-human control arm",
    "states concrete pre-stated weakening numbers, including a per-stratum rule, and separates what a pass establishes (measured agreement on the sample) from what it does not (deployment validity, policy behaviour)"
   ],
   "feedback": "Self-assess against the essentials. The design is Exercise 4.4(c)'s validation study carried to a new corpus: a human-validation subsample with intervals, a human-human control, a per-stratum weakening rule, and an honest statement that a pass validates the labeler on a sample, never the policy. The tempting wrong moves are thresholds on point estimates, no control arm, and claiming the study validates the policy.",
   "source": {
    "chapter": "04",
    "anchor": "3.6; 6.5; solutions 4.4"
   },
   "misconception": "validating the labeler and calling it validation of the policy"
  },
  {
   "id": "d06-il-1",
   "type": "mc",
   "concept": "preference-audit",
   "level": "analysis",
   "difficulty": 3,
   "interleave": [
    "uncertainty-effect-size"
   ],
   "prompt": "A 200-row re-annotation gives 142 matches, 71.0%, Wilson 95% [64.4%, 76.8%], against a pre-stated claim 'agreement at least 80%'. Applying the Day 03 rule of reading the bounds, what is the verdict?",
   "choices": [
    {
     "text": "The claim fails on its bounds: the whole interval sits below 80%, so the pre-stated adjudication rule fires (upper bound below 80%)",
     "correct": true
    },
    {
     "text": "Supported: the upper bound of 76.8% is within 3.2 points of 80%, so a wide screening interval counts as consistent with the claim"
    },
    {
     "text": "Unresolved, because the interval straddles 80%: the claim is neither supported nor refuted at 200 rows, so the verdict is 'not yet demonstrated' and the instrument should be widened",
     "correct": false
    },
    {
     "text": "Not computable at this sample size: a Wilson interval needs about 1,068 rows to resolve a rate near 70% to within 3 points, so a 200-row audit cannot be gated and the claim is untested"
    }
   ],
   "feedback": "Decide on the bounds: the interval's upper bound, 76.8%, is below 80%, so the claim fails and the chapter's pre-stated remedy (an adjudication protocol and written dimension-level instructions) fires. Contrast 165 of 200, [76.6%, 87.1%], which straddles 80% and so is 'not supported' but unresolved. The tempting wrong idea is point-estimate gating; and a 200-row Wilson interval is perfectly computable, just wide (plus or minus 6.2 points), which is why that instrument is a screening tool.",
   "source": {
    "chapter": "04",
    "anchor": "4.2 instrument 3; solutions 4.3(c)-(d)"
   },
   "misconception": "point-estimate gating on a wide screening interval"
  },
  {
   "id": "d06-il-2",
   "type": "numeric",
   "concept": "preference-audit",
   "level": "analysis",
   "difficulty": 3,
   "interleave": [
    "uncertainty-effect-size"
   ],
   "prompt": "Interleave with Day 03: a label audit's chosen-longer share is 0.614 at n = 1,000, with Wilson half-width 0.0301. Holding the observed rate fixed, what half-width (to four decimals) does the same Wilson formula give at n = 4,000? (The Day 03 lesson's rule of thumb: a four-fold n roughly halves the half-width.)",
   "answer": 0.0151,
   "tolerance": 0.001,
   "feedback": "At n = 4,000 the half-width is 0.0151, half of 0.0301 at n = 1,000, as the square-root rule predicts (0.0301 over the square root of 4 = 0.01505). The tempting wrong idea is that intervals shrink linearly with n, so that 4,000 pairs would buy a quarter of the width; they do not, and halving a half-width again would take about four times 4,000. This is why the chapter's power figures are stated per target width rather than as one denominator for all claims.",
   "hint": "The half-width scales roughly as 1 over the square root of n.",
   "source": {
    "chapter": "04",
    "anchor": "4.2 power check"
   },
   "misconception": "assuming interval width shrinks linearly with the denominator"
  },
  {
   "id": "d06-il-3",
   "type": "mc",
   "concept": "preference-audit",
   "level": "analysis",
   "difficulty": 3,
   "interleave": [
    "preregistration"
   ],
   "prompt": "Interleave with Day 03: a team runs the three label instruments, sees 61.4% chosen-longer, and then writes the decision rule 'length share above 60% triggers rebalancing'. Which earlier-day practice does this violate, and what should they have done?",
   "choices": [
    {
     "text": "Grouped splits: the pairs share prompts and must be regrouped before the length share means anything; the team should have split the corpus by prompt before running the three instruments"
    },
    {
     "text": "Preregistration: the threshold was chosen after seeing the number, so it is a narrative; state the rule on the bounds (for example, lower bound above 55%) before the data, with its remedy",
     "correct": true
    },
    {
     "text": "Power analysis: the 61.4% share was measured on too few pairs for a 60% threshold, so they should have used the n = 1,068 that resolves a mid-range rate to 3 points, after which the 60% rule is sound"
    },
    {
     "text": "No earlier-day practice is violated: a 60% threshold is stricter than the chapter's 55%, and a stricter rule written after the fact still gates honestly, so the team should rebalance as soon as the share passes 60%"
    }
   ],
   "feedback": "A rule written after the number is seen is a narrative; preregistration fixes the statistic, the bound and the remedy before the first full run so a second team can grade compliance. The chapter's own rule (interval lower bound above 55%, then length-balance or debias) is bound-based and pre-stated. The tempting wrong idea is that a post-hoc threshold is harmless if it is stricter; it is chosen to pass or fail on purpose.",
   "source": {
    "chapter": "04",
    "anchor": "3.7; 4.2"
   },
   "misconception": "writing the decision rule after seeing the rate"
  },
  {
   "id": "d06-il-4",
   "type": "tf",
   "concept": "preference-data-labels",
   "level": "analysis",
   "difficulty": 2,
   "interleave": [
    "construct-validity"
   ],
   "prompt": "Interleave with Day 03: when an AI judge replaces human labelers, the construct of the preference data becomes 'this judge model, under this judging prompt, at this date'; that is a construct-validity statement, and the instrument is part of the construct.",
   "answer": true,
   "feedback": "The judge's choices are the labels, so the construct of 'preference' is whatever that judge, under that prompt, at that date, produces: a moving target with its own style and self-preference biases. Writing that gap sentence before quoting an RLAIF result is the construct-validity move; the upgrade is a human-validation subsample with intervals. The tempting wrong idea is that 'AI feedback' is a neutral stand-in for human preference.",
   "source": {
    "chapter": "04",
    "anchor": "3.6; 6.5",
    "src": [
     "SRC-PAPER-011"
    ]
   },
   "misconception": "treating AI feedback as a neutral stand-in for human preference"
  }
 ]
});
