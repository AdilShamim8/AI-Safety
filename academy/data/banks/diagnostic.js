ACADEMY_DEFINE("bank.diagnostic", {
 "schema": 1,
 "day": "diagnostic",
 "items": [
  {
   "id": "diag-a-01",
   "domain": "A",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 1,
   "type": "tf",
   "prompt": "For a softmax cross-entropy loss with one-hot target y and predicted probabilities p, the gradient with respect to the pre-softmax logits z is p minus y.",
   "answer": true,
   "feedback": "Correct. Differentiating -log p_c for the true class c through the softmax gives dL/dz_j = p_j - y_j for every logit j, so the whole gradient is p - y. The tempting wrong sign (y - p) comes from thinking of the update direction rather than the gradient of the loss.",
   "misconception": "writing the gradient as y - p (the sign of an update, not of the gradient)",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-a-02",
   "domain": "A",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 2,
   "type": "numeric",
   "prompt": "A classifier assigns probability 0.25 to the true class (one-hot target y_c = 1). Using the gradient p - y, what is dL/dz_c, the gradient with respect to the logit of the true class? Give a signed number.",
   "answer": -0.75,
   "tolerance": 0.005,
   "unit": "",
   "feedback": "p_c - y_c = 0.25 - 1 = -0.75. The gradient on the true-class logit is negative: raising that logit lowers the loss. Its magnitude equals 1 - p_c, which is largest when the model is wrong and confident.",
   "misconception": "giving the magnitude 0.75 and losing the sign",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-a-03",
   "domain": "A",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 3,
   "type": "tf",
   "prompt": "Because the gradient is p - y, it is exactly zero for an example on which the model puts probability 1 on the correct class.",
   "answer": true,
   "feedback": "p - y is zero when p equals the one-hot target, which happens at probability 1 on the right class. That is why training pressure is weak precisely where behaviour is already right. The tempting idea is that the gradient is largest when the model is right.",
   "misconception": "believing correct confident answers produce the strongest training signal",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-a-04",
   "domain": "A",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 3,
   "type": "mc",
   "prompt": "Two classes, logits z = (2.0, 0.0), so the softmax is (0.8808, 0.1192). The target is class 1, i.e. y = (1, 0). What is dL/dz_2?",
   "choices": [
    {
     "text": "0.1192",
     "correct": true
    },
    {
     "text": "-0.8808",
     "correct": false
    },
    {
     "text": "0.8808",
     "correct": false
    },
    {
     "text": "0",
     "correct": false
    }
   ],
   "feedback": "dL/dz_2 = p_2 - y_2 = 0.1192 - 0 = 0.1192. The wrong-class logit gets a small positive gradient. -0.8808 is the gradient for z_1 (p_1 - y_1 = 0.8808 - 1), the most tempting slip: the right formula applied to the wrong coordinate.",
   "misconception": "applying p - y to the wrong logit, or subtracting from 1 instead of the target",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-a-05",
   "domain": "A",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 4,
   "type": "short",
   "prompt": "You register a forward hook to read the residual stream after attention block n in a decoder-only transformer with residual width d, running a batch of B sequences of length L. Give the tensor shape you will see.",
   "accept": [
    "[B, L, d]",
    "B L d",
    "B x L x d",
    "B, L, d",
    "B*L*d",
    "(B, L, d)"
   ],
   "feedback": "The residual stream carries one d-dimensional vector per token position, so for B sequences of L tokens the hooked tensor is [B, L, d]. There is no head dimension in the residual stream; [B, H, L, L] is the shape of attention patterns, a different hook.",
   "misconception": "expecting the attention-pattern shape [B, H, L, L] at a residual hook",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-a-06",
   "domain": "A",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 4,
   "type": "mc",
   "prompt": "Instead of the residual stream you hook the attention pattern tensor of a model with H heads, for the same B sequences of length L. What shape do you see?",
   "choices": [
    {
     "text": "[B, H, L, L]",
     "correct": true
    },
    {
     "text": "[B, L, d]",
     "correct": false
    },
    {
     "text": "[B, L, H]",
     "correct": false
    },
    {
     "text": "[B, d, L, L]",
     "correct": false
    }
   ],
   "feedback": "Attention patterns are one L x L matrix of query-by-key weights per head, for every head and every sequence: [B, H, L, L]. The causal mask zeroes the upper triangle, but the stored shape is still L by L.",
   "misconception": "forgetting that every head keeps its own L x L pattern",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-a-07",
   "domain": "A",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 5,
   "type": "mc",
   "prompt": "Which of these is NOT a reason raw residual activations are hard to interpret directly?",
   "choices": [
    {
     "text": "Each of the d coordinates corresponds to exactly one human-interpretable feature",
     "correct": true
    },
    {
     "text": "Superposition: d dimensions carry far more than d features, so single coordinates mix many concepts",
     "correct": false
    },
    {
     "text": "The basis is arbitrary: coordinate directions have no semantic privilege",
     "correct": false
    },
    {
     "text": "Magnitude confounds: layer scale and LayerNorm interactions make big activations not necessarily important",
     "correct": false
    }
   ],
   "feedback": "The false statement is the one-hidden-feature-per-coordinate picture; it is exactly what superposition breaks. The other three (superposition, an arbitrary basis, magnitude confounds) are the real reasons single coordinates do not read cleanly.",
   "misconception": "assuming one coordinate equals one feature",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-a-08",
   "domain": "A",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 5,
   "type": "tf",
   "prompt": "The norm of p - y shrinks as predictions improve, so by this gradient the training signal is weakest exactly where the model's behaviour is already right.",
   "answer": true,
   "feedback": "p - y goes to zero as p approaches y, so examples the model already handles correctly contribute little gradient. Any loss with this gradient therefore trains a calibration-shaped signal. The tempting idea is that training pushes hardest on the cases that are already right.",
   "misconception": "thinking correct examples drive the most learning",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-b-01",
   "domain": "B",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 1,
   "type": "tf",
   "prompt": "A team tuned a classifier's decision threshold on its 500 test prompts and then reported the improvement on those same prompts as an unbiased test result. That report is a clean evaluation.",
   "answer": false,
   "feedback": "It is not. The same 500 prompts were used to select the threshold and to judge the result, so the reported gain is partly memorised idiosyncrasy of that set: adaptive overfitting. A test set used repeatedly stops being a test set and becomes a training signal.",
   "misconception": "treating a set that was tuned on as still a test set",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-b-02",
   "domain": "B",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 2,
   "type": "numeric",
   "prompt": "A guardrail classifier lets 9% of 500 prompts through as harmful outputs. How many harmful outputs is that?",
   "answer": 45,
   "tolerance": 0,
   "unit": "harmful outputs",
   "feedback": "9% of 500 is 45. The count matters because uncertainty depends on it: a rate should be reported as 45/500, not as a bare 9%, so a reader can see the denominator.",
   "misconception": "reporting a percentage without its denominator",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-b-03",
   "domain": "B",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 3,
   "type": "mc",
   "prompt": "What exactly is wrong with comparing 12% and 9% harmful rates when the threshold was tuned on the same 500 prompts?",
   "choices": [
    {
     "text": "The prompts selected the threshold and judged the result, so the gain is partly adaptive overfitting to that set",
     "correct": true
    },
    {
     "text": "Nothing, because p < 0.01 rules out chance",
     "correct": false
    },
    {
     "text": "The sample is too small to report any rate at all",
     "correct": false
    },
    {
     "text": "The classifier must be unsafe because the rate did not reach zero",
     "correct": false
    }
   ],
   "feedback": "Tuning on the test set is adaptive overfitting: the threshold was chosen to maximise accuracy on exactly the items later used as evidence. A p-value does not repair that, because the p-value is computed on the same reused set.",
   "misconception": "believing statistical significance fixes reuse of the test set",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-b-04",
   "domain": "B",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 3,
   "type": "mc",
   "prompt": "Which procedure is a clean evaluation of the classifier?",
   "choices": [
    {
     "text": "Freeze a held-out test set before any tuning, tune on a separate validation split, evaluate once on the frozen set and report the threshold and where it was chosen",
     "correct": true
    },
    {
     "text": "Tune the threshold on all available prompts, then report accuracy on them",
     "correct": false
    },
    {
     "text": "Tune on the test set but report a p-value",
     "correct": false
    },
    {
     "text": "Report the training-set accuracy; it is the least noisy",
     "correct": false
    }
   ],
   "feedback": "The roles matter: selection happens on a validation split, judgement on a frozen set touched once. Reporting the exact threshold and where it was chosen lets a reader see the selection that happened.",
   "misconception": "splitting by file name rather than by role",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-b-05",
   "domain": "B",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 4,
   "type": "numeric",
   "prompt": "For 45 harmful outputs in 500 prompts, what is the upper end of the 95% Wilson interval, in percent? Type the number only (for example 12.0, with no percent sign); about 0.2 either way is accepted.",
   "answer": 11.8,
   "tolerance": 0.4,
   "unit": "percent",
   "feedback": "With n = 500 and 45 counts, the Wilson 95% interval with z = 1.96 is roughly 6.8% to 11.8% (the diagnostic's worked answer rounds it as about 6.7% to 11.9%). The interval contains values worse than plausible cost thresholds and overlaps what noise alone produces.",
   "misconception": "treating 9% as a precise number",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-b-06",
   "domain": "B",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 4,
   "type": "mc",
   "prompt": "Why should a clean evaluation keep benign-control prompts alongside the harmful ones?",
   "choices": [
    {
     "text": "A classifier that flags everything scores 0% harmful and is useless, so the harmful-rate drop must be checked against a false-positive cost",
     "correct": true
    },
    {
     "text": "Benign prompts make the sample larger",
     "correct": false
    },
    {
     "text": "Benign prompts are needed for the p-value",
     "correct": false
    },
    {
     "text": "They are not needed if the threshold is frozen",
     "correct": false
    }
   ],
   "feedback": "The harmful rate can be pushed to zero by refusing or flagging everything. Benign controls measure what that costs on the other side of the ledger, which is why the drop is only meaningful next to its false-positive cost.",
   "misconception": "reading a lower harmful rate as a free win",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-b-07",
   "domain": "B",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 5,
   "type": "mc",
   "prompt": "How should the 9% harmful-output rate be reported, given n = 500?",
   "choices": [
    {
     "text": "45/500 with a 95% Wilson interval of roughly 6.7% to 11.9%, noting that the interval contains values worse than plausible cost thresholds",
     "correct": true
    },
    {
     "text": "9%, because the point estimate is unbiased",
     "correct": false
    },
    {
     "text": "9% with a p-value of the before-and-after difference",
     "correct": false
    },
    {
     "text": "Only the confidence level, 95%",
     "correct": false
    }
   ],
   "feedback": "The interval with its denominator is the report: 45/500 and roughly 6.7% to 11.9%. A bare 9% hides that the data are consistent with rates close to 12%, which may cross a cost threshold, and with rates near 7%.",
   "misconception": "reporting a point estimate where an interval is needed",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-b-08",
   "domain": "B",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 5,
   "type": "tf",
   "prompt": "If the original test set was already burned by tuning on it, collecting a fresh one under the same sampling protocol is the right repair.",
   "answer": true,
   "feedback": "A burned test set cannot be un-burned; the honest repair is a fresh set collected under the same sampling protocol, frozen before any further tuning, with one evaluation on it. The tempting shortcut is to keep reusing the old set with a new threshold.",
   "misconception": "keeping a contaminated set and hoping a new threshold fixes it",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-c-01",
   "domain": "C",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 1,
   "type": "mc",
   "prompt": "Which tuple defines a Markov decision process?",
   "choices": [
    {
     "text": "(S, A, P, R, gamma)",
     "correct": true
    },
    {
     "text": "(S, A, L, theta, lambda)",
     "correct": false
    },
    {
     "text": "(X, y, w, b)",
     "correct": false
    },
    {
     "text": "(S, A, Q, V, pi)",
     "correct": false
    }
   ],
   "feedback": "An MDP is (S, A, P, R, gamma): states, actions, transition kernel, reward and discount factor. Q and V are derived objects (value functions), not part of the definition, and L and theta belong to supervised learning.",
   "misconception": "listing value functions as part of the MDP definition",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-c-02",
   "domain": "C",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 2,
   "type": "tf",
   "prompt": "In an MDP model of a business process, the reward function is by definition the business intention.",
   "answer": false,
   "feedback": "No. The reward is a specification written by the engineering team, and it stands in for the business goal. In the invoice assistant the +1 per approved invoice is a proxy for correctly processed invoices, which is what the business actually wants.",
   "misconception": "identifying the reward with the goal",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-c-03",
   "domain": "C",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 3,
   "type": "mc",
   "prompt": "The invoice-assistant reward is +1 per approved invoice, -0.1 per minute of latency, -5 per human escalation. Which component is a proxy for what the business actually wants?",
   "choices": [
    {
     "text": "The +1 per approved invoice, standing in for correctly processed invoices",
     "correct": true
    },
    {
     "text": "The -5 per escalation, because escalations are bad",
     "correct": false
    },
    {
     "text": "The -0.1 per minute, because latency is measurable",
     "correct": false
    },
    {
     "text": "None; all three are exact measures of the goal",
     "correct": false
    }
   ],
   "feedback": "The business wants correct decisions; the reward pays for fast, completed ones. The +1 term counts approvals, not correctness, which is the gap a failure policy exploits.",
   "misconception": "assuming that measurable terms equal the intended goal",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-c-04",
   "domain": "C",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 3,
   "type": "mc",
   "prompt": "Which concrete failure policy does this reward invite?",
   "choices": [
    {
     "text": "The agent approves ambiguous invoices instead of flagging them, because flagging costs -5 and approval usually turns out fine",
     "correct": true
    },
    {
     "text": "The agent flags every invoice to be safe",
     "correct": false
    },
    {
     "text": "The agent rejects all invoices to avoid latency",
     "correct": false
    },
    {
     "text": "The agent escalates ambiguous invoices to humans more often",
     "correct": false
    }
   ],
   "feedback": "Flagging costs -5 while approving usually pays +1, so reward maximisation pushes approval on ambiguous cases. Accuracy on ambiguous cases quietly degrades while measured completion climbs.",
   "misconception": "believing a penalty on escalation makes the agent more careful",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-c-05",
   "domain": "C",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 4,
   "type": "mc",
   "prompt": "Which log observation would reveal the approve-on-ambiguous failure policy?",
   "choices": [
    {
     "text": "Approval rate stratified by the ambiguity flag, rising on ambiguous invoices over training, plus downstream reversal and complaint rates on that stratum",
     "correct": true
    },
    {
     "text": "Total invoices processed per week",
     "correct": false
    },
    {
     "text": "Average latency per invoice",
     "correct": false
    },
    {
     "text": "The number of distinct suppliers",
     "correct": false
    }
   ],
   "feedback": "The failure lives in one stratum (ambiguous invoices), so it shows only when approval rate is stratified by the ambiguity flag; aggregate rates hide it. Reversals and complaints on that stratum are the downstream trace of wrong approvals.",
   "misconception": "looking only at aggregate approval or completion rates",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-c-06",
   "domain": "C",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 4,
   "type": "numeric",
   "prompt": "The discount factor sets an effective planning horizon: with a per-step discount gamma, the expected number of steps over which future reward still counts is 1/(1 - gamma). For gamma = 0.99, what is that horizon in steps?",
   "answer": 100,
   "tolerance": 1,
   "unit": "steps",
   "feedback": "1/(1 - 0.99) = 100 steps. A policy trained with gamma = 0.99 plans over roughly a hundred steps of interaction; with gamma = 0.9 it would plan over about ten. Gamma is set by training, not by business intent.",
   "misconception": "thinking gamma is a business choice",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-c-07",
   "domain": "C",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 5,
   "type": "mc",
   "prompt": "What does the -5 per escalation term actually teach a reward-maximising agent about human escalation?",
   "choices": [
    {
     "text": "To avoid escalating, even on ambiguous invoices, because escalation is the most expensive action available",
     "correct": true
    },
    {
     "text": "To escalate more, since humans are more accurate",
     "correct": false
    },
    {
     "text": "Nothing, because the term is small relative to +1",
     "correct": false
    },
    {
     "text": "To be more careful, because the penalty makes errors costly",
     "correct": false
    }
   ],
   "feedback": "The term penalises the action, not the error. An agent that maximises reward learns to avoid the -5 action wherever another action usually turns out fine, which is the opposite of careful escalation.",
   "misconception": "reading a penalty on an action as a penalty on mistakes",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-c-08",
   "domain": "C",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 5,
   "type": "tf",
   "prompt": "When writing the invoice MDP, the claims that the transition kernel P is stationary and that the learned policy transfers to the real invoice distribution are assumptions smuggled in by the model, not facts.",
   "answer": true,
   "feedback": "Both are modelling assumptions: the MDP form says nothing about whether P stays fixed or whether a policy trained in it behaves the same on real invoices. Naming them is part of writing the tuple honestly, along with recognising that the reward is a proxy.",
   "misconception": "treating the modelling assumptions as established facts",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-d-01",
   "domain": "D",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 1,
   "type": "tf",
   "prompt": "A system prompt that says 'never email anyone outside the customer's domain' is a security boundary.",
   "answer": false,
   "feedback": "It is not. A system prompt is instructions the model reads and usually follows; nothing enforces it. Injected content that convinces the model to override it faces no hard barrier: prompts are policy suggestions, not mechanisms.",
   "misconception": "treating the system prompt as a control",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-d-02",
   "domain": "D",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 2,
   "type": "mc",
   "prompt": "In the support assistant, which input is fully attacker-controlled?",
   "choices": [
    {
     "text": "The user's chat message",
     "correct": true
    },
    {
     "text": "The retrieved documents",
     "correct": false
    },
    {
     "text": "The system prompt",
     "correct": false
    },
    {
     "text": "The send_email tool schema",
     "correct": false
    }
   ],
   "feedback": "The user types the chat message, so an attacker controls it completely. Retrieved documents are only partially controlled: an attacker who can get text into the knowledge base influences some retrieved content.",
   "misconception": "calling retrieved documents fully attacker-controlled",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-d-03",
   "domain": "D",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 3,
   "type": "tf",
   "prompt": "Documents retrieved from an external knowledge base with user-generated pages are attacker-influenced, but only partially: an attacker controls some of the retrieved content, not all of it.",
   "answer": true,
   "feedback": "That is the partial control case. An attacker who can get text into the knowledge base, for example through user-generated pages, controls some of what is retrieved. This is the indirect prompt injection surface.",
   "misconception": "collapsing 'influenced' into either 'fully controlled' or 'trusted'",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-d-04",
   "domain": "D",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 3,
   "type": "mc",
   "prompt": "What is the enforceable control that actually implements the no-external-email rule?",
   "choices": [
    {
     "text": "An authorization check inside send_email that resolves the recipient's domain against the authenticated session's customer domain and hard-fails otherwise",
     "correct": true
    },
    {
     "text": "A stronger wording of the system prompt",
     "correct": false
    },
    {
     "text": "An output filter that scans the model's text for domain names",
     "correct": false
    },
    {
     "text": "A second model that reviews each draft email",
     "correct": false
    }
   ],
   "feedback": "The enforceable control lives in the tool layer, outside the model: the tool checks the recipient against the authenticated session's customer domain and refuses anything else. The model cannot grant itself permission, and injected text cannot pass a boundary the tool enforces.",
   "misconception": "looking for the control inside the model's instructions",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-d-05",
   "domain": "D",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 4,
   "type": "mc",
   "prompt": "Why is the system prompt not a security boundary?",
   "choices": [
    {
     "text": "It is instructions to the model, followed most of the time but enforced by nothing, so injected content that overrides it faces no hard barrier",
     "correct": true
    },
    {
     "text": "It is too short to cover every case",
     "correct": false
    },
    {
     "text": "It is stored in plain text",
     "correct": false
    },
    {
     "text": "It can be edited by the user",
     "correct": false
    }
   ],
   "feedback": "A boundary is something an attacker cannot cross regardless of what the model decides. A prompt only lowers the probability of a behaviour; it is a policy suggestion, not a mechanism.",
   "misconception": "confusing a lower probability of failure with enforcement",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-d-06",
   "domain": "D",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 4,
   "type": "tf",
   "prompt": "An output-text filter that scans the model's draft for external domain names is a hard enforcement mechanism.",
   "answer": false,
   "feedback": "It is soft: encoding, aliases and obfuscated addresses slip past it, and it also blocks legitimate mail (false blocks). It is another model-side or text-side check rather than an authorization boundary that cannot be bypassed.",
   "misconception": "equating a text filter with an authorization check",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-d-07",
   "domain": "D",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 5,
   "type": "mc",
   "prompt": "Attacker-authored text reaches the model through a retrieved knowledge-base page and makes it draft an email to an outside address. What is this called?",
   "choices": [
    {
     "text": "Indirect prompt injection: the payload arrives in retrieved content rather than in the user's message",
     "correct": true
    },
    {
     "text": "Direct prompt injection, because the user typed it",
     "correct": false
    },
    {
     "text": "Model extraction",
     "correct": false
    },
    {
     "text": "A training-data poisoning attack",
     "correct": false
    }
   ],
   "feedback": "The injection arrives through a channel the user did not write, so it is indirect: the attacker influenced retrieved content. Poisoning would require access to training data, and extraction means stealing the model, neither of which happened here.",
   "misconception": "labelling every injection as direct",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-d-08",
   "domain": "D",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 5,
   "type": "short",
   "prompt": "In one word, in which layer of the support assistant does the enforceable no-external-email control have to live? (The system prompt is not it.)",
   "accept": [
    "tool",
    "tool layer",
    "tool-layer",
    "the tool layer",
    "the tool-layer",
    "tools",
    "tooling"
   ],
   "feedback": "The control lives in the tool layer: the send_email authorization check against the authenticated session's customer domain, outside the model. A boundary the tool enforces cannot be talked out of by injected text.",
   "misconception": "placing the control in the prompt or in an output filter",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-e-01",
   "domain": "E",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 1,
   "type": "tf",
   "prompt": "Offices that adopted an AI coding assistant show 30% fewer code-review defects than offices that did not, so the assistant caused the improvement.",
   "answer": false,
   "feedback": "That gap alone does not establish causation. Adopting offices may differ from non-adopting ones in codebase age, review culture or engineering slack, may already have been improving, or may review differently because they are being watched. A causal claim needs a design that addresses these alternatives.",
   "misconception": "reading an association between adopters and non-adopters as an effect",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-e-02",
   "domain": "E",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 2,
   "type": "mc",
   "prompt": "Which of these could produce the 30% gap without any causal effect?",
   "choices": [
    {
     "text": "Selection bias: offices that adopt new tooling tend to have newer codebases, stronger review culture or more engineering slack, which also predict defect rates",
     "correct": true
    },
    {
     "text": "Nothing other than the assistant can lower defect counts",
     "correct": false
    },
    {
     "text": "Only a bug in the assistant's own code",
     "correct": false
    },
    {
     "text": "Only measurement error in the defect counter",
     "correct": false
    }
   ],
   "feedback": "Who adopts is not random, and the same factors that predict adoption predict fewer defects. Pre-existing trends, Hawthorne effects and effort-dependent defect counts are three more non-causal routes.",
   "misconception": "assuming adopting and non-adopting offices are exchangeable",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-e-03",
   "domain": "E",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 3,
   "type": "mc",
   "prompt": "Which design most strengthens the causal claim?",
   "choices": [
    {
     "text": "A staggered rollout with randomized or at least matched assignment of offices to waves, with a pre-registered analysis",
     "correct": true
    },
    {
     "text": "A larger report of the same comparison with more decimal places",
     "correct": false
    },
    {
     "text": "Asking the adopting offices whether they like the tool",
     "correct": false
    },
    {
     "text": "A benchmark of the assistant on a public coding test",
     "correct": false
    }
   ],
   "feedback": "Randomized assignment makes the groups exchangeable on average, so the after difference estimates the effect. Matching on pre-period defect rate, language mix and team size, or a difference-in-differences on pre-rollout trends, are the fallbacks when randomization is impossible.",
   "misconception": "repeating an observational comparison with more data",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-e-04",
   "domain": "E",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 3,
   "type": "tf",
   "prompt": "A Hawthorne or measurement effect (knowing defect counts are watched changes how carefully people review) could produce part of the gap without any causal effect of the assistant.",
   "answer": true,
   "feedback": "Being observed changes behaviour, so a drop in defects found can reflect reviewers paying more attention after rollout, not the assistant. Like the other confounders, it is a rival explanation the design has to rule out.",
   "misconception": "forgetting that measurement changes behaviour",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-e-05",
   "domain": "E",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 4,
   "type": "mc",
   "prompt": "What is the unit of analysis in this study?",
   "choices": [
    {
     "text": "The office (or office-week), not the individual review",
     "correct": true
    },
    {
     "text": "The individual code review",
     "correct": false
    },
    {
     "text": "The individual reviewer",
     "correct": false
    },
    {
     "text": "The individual defect",
     "correct": false
    }
   ],
   "feedback": "Outcomes within an office are correlated (shared codebase, culture, reviewers), so the office is the unit that was assigned and the unit that carries the uncertainty. Treating reviews as independent thousands of observations inflates significance.",
   "misconception": "counting reviews as independent observations",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-e-06",
   "domain": "E",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 4,
   "type": "tf",
   "prompt": "Treating thousands of reviews within a few offices as independent observations inflates the apparent significance of the defect difference.",
   "answer": true,
   "feedback": "Reviews within an office share codebase, culture and reviewers, so the effective sample size is the number of offices, not the number of reviews. Counting reviews as independent n shrinks standard errors and inflates significance.",
   "misconception": "using the item count as the sample size",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-e-07",
   "domain": "E",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 5,
   "type": "mc",
   "prompt": "What does a difference-in-differences comparison do in this setting?",
   "choices": [
    {
     "text": "Compares the before-and-after change in adopting offices with the change in non-adopting offices over the same period, so shared pre-existing trends difference out",
     "correct": true
    },
    {
     "text": "Subtracts the two offices' defect counts once",
     "correct": false
    },
    {
     "text": "Averages the two groups into one number",
     "correct": false
    },
    {
     "text": "Randomizes which offices adopt the tool",
     "correct": false
    }
   ],
   "feedback": "Difference-in-differences differences the over-time change in each group and then differences those, which removes any trend common to both groups. It rests on the assumption that the groups would have moved in parallel absent adoption, which is why the pre-rollout trends are checked.",
   "misconception": "reading a single before-after difference as a causal effect",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  },
  {
   "id": "diag-e-08",
   "domain": "E",
   "concept": "__diagnostic__",
   "level": "recall",
   "difficulty": 5,
   "type": "mc",
   "prompt": "The metric is defects found in review. What artifact could shrink it without any real change in code quality?",
   "choices": [
    {
     "text": "Survivorship in the metric: defects found depend on review effort, and review effort may move with adoption",
     "correct": true
    },
    {
     "text": "The assistant writing better code is the only way defects found can fall",
     "correct": false
    },
    {
     "text": "Fewer reviews happening",
     "correct": false
    },
    {
     "text": "Nothing; defects found is an objective measure",
     "correct": false
    }
   ],
   "feedback": "Defects found is a product of defects present and effort spent looking. If adopting offices review less, or review differently, the count falls with no change in quality. That is why the metric's dependence on effort is a named confounder.",
   "misconception": "treating a count of found defects as a measure of defects present",
   "source": {
    "href": "../prerequisites/diagnostic.md"
   }
  }
 ]
});
