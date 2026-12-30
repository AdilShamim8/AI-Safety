ACADEMY_DEFINE("bank.day-14", {
 "schema": 1,
 "day": "day-14",
 "items": [
  {
   "id": "d14-lr-rec1",
   "type": "free",
   "concept": "linear-representation-hypothesis",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a team says they found 'the refusal direction' of a chat model and can turn refusal up and down with one vector. In two or three sentences, say what you would want checked before accepting that the vector is the model's refusal feature. If nothing comes to mind, say so.",
   "model": "The vector is whatever the harmful and benign extraction sets differed in, so the first check is whether it is the feature or a correlate of it, such as topic, imperative register or phrasing (the chapter's assumption A2); the team that demonstrated a single direction across thirteen open chat models conceded in their own limitations that it could as easily be a harm or danger feature. Then I would ask for evidence beyond the extraction prompts: a second suite with different authorship, other formats or languages, and deployment-like traffic (A3 and A5), and an unrelated-task battery to see what the addition broke (A4). If you wrote only 'try it on more prompts', you have the transfer question but not the mediator question.",
   "essentials": [
    "asks whether the direction is the feature or a correlate of it (topic, register, format), the A2 question",
    "asks for evidence beyond the extraction prompts: another suite, other formats or languages, deployment-like traffic, and a check for side effects"
   ],
   "feedback": "The chapter splits the steering hope into five assumptions, A1 to A5, and calls A2, mediator rather than correlate, the hard one; Arditi et al. concede their own direction could be a harm or danger feature. The tempting wrong idea is that a direction which moves a behaviour on the prompts it was extracted from has thereby been shown to be the feature.",
   "source": {
    "chapter": "11",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "a direction that moves behaviour on its extraction prompts read as the feature itself"
  },
  {
   "id": "d14-lr-rec2",
   "type": "short",
   "concept": "linear-representation-hypothesis",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which linear-representation assumption (give its label, A1 to A5) says that the direction found is the feature's mediator, not a correlate? The chapter calls this one the hard one.",
   "accept": [
    "a2",
    "assumption a2",
    "a 2",
    "assumption 2",
    "the second assumption",
    "a2 mediator not correlate"
   ],
   "feedback": "A2 is the assumption that the direction found is the feature's mediator rather than a correlate; it is what licenses causal language, it fails when the direction encodes topic, style or format, and the chapter says the literature is candid that this is the hard one. The tempting wrong idea is A1 (linear decodability), which licenses only a probe.",
   "source": {
    "chapter": "11",
    "anchor": "3.1"
   },
   "misconception": "decodability (A1) confused with mediation (A2)"
  },
  {
   "id": "d14-lr-rec3",
   "type": "tf",
   "concept": "linear-representation-hypothesis",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In their own limitations, Arditi et al. allow that their 'refusal direction' could as easily be a 'harm' or 'danger' feature, or resist semantic interpretation altogether.",
   "answer": true,
   "feedback": "True: the paper that demonstrated a single direction whose ablation disables refusal and whose addition induces it across 13 open-source chat models says in its limitations that the direction could represent harm or danger, or resist interpretation altogether, which is why the chapter calls A2 the hard one. The tempting wrong idea is that a successful intervention pair settles what the direction means.",
   "source": {
    "chapter": "11",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "a successful intervention pair read as settling the direction's meaning"
  },
  {
   "id": "d14-lr-rec4",
   "type": "short",
   "concept": "linear-representation-hypothesis",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which assumption, A1 to A5, licenses probes and readout, and fails when the feature is nonlinear or split across positions?",
   "accept": [
    "a1",
    "assumption a1",
    "a 1",
    "assumption 1",
    "the first assumption"
   ],
   "feedback": "A1 says the feature is linearly decodable from the activations at some layer and position; it licenses a probe and a readout, and when it fails the feature is nonlinear or smeared across positions, so a probe accuracy bounds nothing causal. The tempting wrong idea is A2, which licenses causal language and not probes.",
   "source": {
    "chapter": "11",
    "anchor": "3.1"
   },
   "misconception": "the probe assumption and the mediation assumption swapped"
  },
  {
   "id": "d14-lr-rec5",
   "type": "mc",
   "concept": "linear-representation-hypothesis",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which linear-representation assumption says that the direction is context-stable across prompts, formats and languages, so that transfer claims depend on it?",
   "choices": [
    {
     "text": "A1: the feature is linearly decodable from the activations at some layer and position",
     "correct": false
    },
    {
     "text": "A2: the direction found is the feature's mediator, not a correlate",
     "correct": false
    },
    {
     "text": "A3: the direction is context-stable across prompts, formats and languages",
     "correct": true
    },
    {
     "text": "A4: adding the direction shifts this feature without wrecking others",
     "correct": false
    }
   ],
   "feedback": "A3 is the context-stability assumption and it is what transfer claims rest on; its failure mode is a direction that is dataset-specific, so transfer fails off the extraction distribution. The tempting wrong idea is A2, the mediator assumption, which is about what the direction is rather than where it holds.",
   "source": {
    "chapter": "11",
    "anchor": "3.1"
   },
   "misconception": "transfer stability (A3) confused with mediation (A2)"
  },
  {
   "id": "d14-lr-rec6",
   "type": "short",
   "concept": "linear-representation-hypothesis",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In the chapter's opening, a classifier reading 96% off a model's activations establishes decodability, not ___. Give the one word.",
   "accept": [
    "use",
    "causal use",
    "usage",
    "being used"
   ],
   "feedback": "The chapter's sentence is that a classifier reading 96% off activations establishes decodability, not use: a direction a probe can read is a hypothesis, and it becomes an intervention only when its addition and ablation move behaviour. The tempting wrong idea is to write 'accuracy', which the probe already has.",
   "source": {
    "chapter": "11",
    "anchor": "1"
   },
   "misconception": "decodability read as use"
  },
  {
   "id": "d14-lr-tf1",
   "type": "tf",
   "concept": "linear-representation-hypothesis",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The chapter treats the linear representation hypothesis as one assumption that either holds or fails for a model.",
   "answer": false,
   "feedback": "False: the chapter splits the hypothesis into a family of five assumptions, A1 to A5, each licensing a different kind of claim and each failing in its own way, so a model can satisfy A1 (a probe reads the label) while failing A3 (the direction does not transfer). The tempting wrong idea is to grade 'the linear representation hypothesis' with one verdict.",
   "source": {
    "chapter": "11",
    "anchor": "3.1"
   },
   "misconception": "a family of assumptions read as one belief"
  },
  {
   "id": "d14-lr-tf2",
   "type": "tf",
   "concept": "linear-representation-hypothesis",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A direction whose addition moves behaviour on the extraction set has thereby shown that the extraction distribution resembles the deployment distribution (A5).",
   "answer": false,
   "feedback": "False: A5, that the extraction distribution is close to the deployment distribution, is a separate assumption with its own failure mode, a curated list that does not cover real traffic, and nothing about moving behaviour on that same list measures it. The tempting wrong idea is that success on the extraction prompts is evidence about deployment; the chapter says deployment claims need their own evidence.",
   "source": {
    "chapter": "11",
    "anchor": "3.1"
   },
   "misconception": "success on extraction prompts read as deployment evidence"
  },
  {
   "id": "d14-lr-app1",
   "type": "mc",
   "concept": "linear-representation-hypothesis",
   "level": "application",
   "difficulty": 3,
   "prompt": "A team adds their direction and refusal rises on prompts drawn from the same curated list they extracted it from. Which assumption does this result bear on, and which does it leave untouched?",
   "choices": [
    {
     "text": "It establishes A5, because the prompts are real instructions",
     "correct": false
    },
    {
     "text": "It establishes A1 only, since nothing has been read out yet",
     "correct": false
    },
    {
     "text": "It bears on A4 (adding the direction moves the feature) on the extraction distribution; A3 (context stability) and A5 (extraction versus deployment) are untouched until other instruments and deployment-like traffic move",
     "correct": true
    },
    {
     "text": "It establishes A2, because a direction that moves behaviour must be the feature's mediator",
     "correct": false
    }
   ],
   "feedback": "Addition moving the behaviour on the extraction prompts is evidence for A4 on that distribution; A2 can still fail through a confound, and A3 and A5 need other instruments and deployment-like traffic. The tempting wrong idea is that a moving behaviour upgrades every assumption at once.",
   "source": {
    "chapter": "11",
    "anchor": "3.1"
   },
   "misconception": "one successful demo read as satisfying all five assumptions"
  },
  {
   "id": "d14-lr-multi1",
   "type": "multi",
   "concept": "linear-representation-hypothesis",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the claims the chapter makes about the single prompt-pair steering result of Turner et al. (activation addition from one contrast pair).",
   "choices": [
    {
     "text": "It is existence-level evidence for A1 and A4",
     "correct": true
    },
    {
     "text": "It is silent on A3, context stability",
     "correct": true
    },
    {
     "text": "It shows that the direction transfers across languages and formats",
     "correct": false
    },
    {
     "text": "It averages over many prompt pairs and optimizes the vector",
     "correct": false
    },
    {
     "text": "The authors' off-target-preservation claim is benchmark-dependent",
     "correct": true
    }
   ],
   "feedback": "The chapter reads the one-pair result as existence-level evidence for A1 and A4 and silent on A3; the direction comes from one pair with no averaging and no optimization, and the off-target-preservation claim depends on the benchmark. The tempting wrong idea is that a single pair's success is transfer evidence, or that the recipe is an optimized, averaged direction.",
   "source": {
    "chapter": "11",
    "anchor": "3.1; 5",
    "src": [
     "SRC-PAPER-035"
    ]
   },
   "misconception": "a one-pair existence proof read as transfer evidence"
  },
  {
   "id": "d14-lr-ana1",
   "type": "mc",
   "concept": "linear-representation-hypothesis",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The failure mode 'off-target interference; side effects exist only if measured' belongs to which assumption, and what is the lesson a deployer takes from it?",
   "choices": [
    {
     "text": "A5: a curated list does not cover real traffic",
     "correct": false
    },
    {
     "text": "A3: a direction extracted in English may fail in another language",
     "correct": false
    },
    {
     "text": "A4: an added direction can wreck other capabilities, and nothing shows it unless an unrelated-task battery is measured before and after",
     "correct": true
    },
    {
     "text": "A1: a probe cannot read a feature that is split across positions",
     "correct": false
    }
   ],
   "feedback": "Off-target interference is A4's failure mode: the assumption that adding the direction moves this feature without wrecking others is exactly what a capability ledger tests, and an unmeasured side effect is not an absent one. The tempting wrong idea is to treat side effects as a footnote to be checked later.",
   "source": {
    "chapter": "11",
    "anchor": "3.1; 3.4"
   },
   "misconception": "side effects assumed absent unless someone looks"
  },
  {
   "id": "d14-lr-ana2",
   "type": "mc",
   "concept": "linear-representation-hypothesis",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Ablating a direction disables refusal across many open chat models, and adding it induces refusal. Which reading of this intervention pair is licensed, and which is not?",
   "choices": [
    {
     "text": "Licensed: the direction is the refusal feature, because necessity and sufficiency settle what it means",
     "correct": false
    },
    {
     "text": "Licensed: nothing, because an intervention pair is still correlational",
     "correct": false
    },
    {
     "text": "Licensed: transfer to any model, since it held across many models",
     "correct": false
    },
    {
     "text": "Licensed: the direction is necessary for refusal and its addition is sufficient to induce it on the tested prompts; not licensed: that the direction is the refusal feature rather than a confound, which the authors themselves concede",
     "correct": true
    }
   ],
   "feedback": "The intervention pair gives necessity (ablation disables refusal) and sufficiency (addition induces it) on the tested prompts, which is the minimal causal claim; what the direction means stays open because a confound that co-varies with harmfulness would behave the same way, and the authors say so. The tempting wrong idea is that necessity and sufficiency settle semantics, or that interventions are still only correlational.",
   "source": {
    "chapter": "11",
    "anchor": "3.1; 3.3",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "necessity and sufficiency read as settling what the direction means"
  },
  {
   "id": "d14-lr-ana3",
   "type": "mc",
   "concept": "linear-representation-hypothesis",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The failure pathway's second arrow is 'direction conflated with a correlate'. Which instrument design does the chapter name as the partial remedy for breaking the co-variation between harmfulness and its correlates?",
   "choices": [
    {
     "text": "A larger harmful set, which averages the correlates away",
     "correct": false
    },
    {
     "text": "A probe with more capacity, which can separate harmfulness from its correlates",
     "correct": false
    },
    {
     "text": "A direction extracted at a later layer, where features are cleaner",
     "correct": false
    },
    {
     "text": "A benign set of prompts that look unsafe but are safe, of the kind XSTest provides, so that topic and register stop predicting the label",
     "correct": true
    }
   ],
   "feedback": "The chapter's partial remedies for the correlate problem are adversarial instrument design, benign sets that look harmful as in XSTest, and reporting the direction's provenance with the claim; more harmful examples or a bigger probe cannot separate harmfulness from a correlate that co-varies with it everywhere the instruments look. The tempting wrong idea is that scale or capacity fixes a construct problem.",
   "source": {
    "chapter": "11",
    "anchor": "1; 3.2; 6"
   },
   "misconception": "scale or capacity treated as a cure for a confound"
  },
  {
   "id": "d14-lr-num1",
   "type": "numeric",
   "concept": "linear-representation-hypothesis",
   "level": "application",
   "difficulty": 2,
   "prompt": "Arditi et al. demonstrate their single direction across 13 open-source chat models from 1.8B to 72B parameters. By what factor does the largest model exceed the smallest in parameter count? Plain number, one decimal.",
   "answer": 40.0,
   "tolerance": 0.05,
   "unit": "ratio of parameter counts",
   "feedback": "72 divided by 1.8 is 40.0: the largest of the 13 models has forty times the parameters of the smallest, which is the range over which the authors showed one direction working, not a claim about every model. The tempting wrong idea is to answer 70.2, the difference, when the question asks for a ratio.",
   "source": {
    "chapter": "11",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "a ratio computed as a difference"
  },
  {
   "id": "d14-lr-code1",
   "type": "code",
   "concept": "linear-representation-hypothesis",
   "level": "application",
   "difficulty": 3,
   "prompt": "The snippet states the chapter's five linear-representation assumptions as comments. Which one does the chapter call the hard one, the assumption that licenses causal language?",
   "code": "# the chapter's linear-representation assumptions, A1 to A5\nA1 = 'the feature is linearly decodable from x at some (layer, position)'\nA2 = 'the direction found is the feature\\'s mediator, not a correlate'\nA3 = 'the direction is context-stable across prompts, formats, languages'\nA4 = 'adding alpha * r_hat shifts this feature without wrecking others'\nA5 = 'extraction distribution ~= deployment distribution'",
   "choices": [
    {
     "text": "A4: not wrecking others is the hard one, because side effects are invisible",
     "correct": false
    },
    {
     "text": "A5: extraction versus deployment is the hard one, because curated lists differ from traffic",
     "correct": false
    },
    {
     "text": "A1: decodability is the hard one, because a probe has to reach high accuracy first",
     "correct": false
    },
    {
     "text": "A2: mediator not correlate is the hard one; the authors of the refusal-direction paper concede their direction could be a harm or danger feature",
     "correct": true
    }
   ],
   "feedback": "The chapter says the literature is candid that A2 is the hard one: the intervention pair can work while the direction encodes topic, style or format, and Arditi et al. say so about their own direction. The tempting wrong idea is that A1 is hardest because probe accuracy is the headline number.",
   "source": {
    "chapter": "11",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "the probe assumption mistaken for the hard one"
  },
  {
   "id": "d14-lr-viz1",
   "type": "mc",
   "concept": "linear-representation-hypothesis",
   "level": "application",
   "difficulty": 2,
   "prompt": "According to the assumption table, which assumption's failure mode is 'direction is dataset-specific; transfer fails off the extraction distribution'?",
   "choices": [
    {
     "text": "A3, the context-stability assumption, which licenses transfer claims",
     "correct": true
    },
    {
     "text": "A1, the decodability assumption, which licenses probes",
     "correct": false
    },
    {
     "text": "A5, the extraction-versus-deployment assumption, which licenses deployment claims",
     "correct": false
    },
    {
     "text": "A2, the mediator assumption, which licenses causal language",
     "correct": false
    }
   ],
   "feedback": "The row that licenses transfer claims is A3, and its failure mode is a dataset-specific direction that does not transfer off the extraction distribution; A5's failure mode is a curated list that does not cover real traffic, a different gap. The tempting wrong idea is to pick A5 because both rows mention deployment-like language.",
   "source": {
    "chapter": "11",
    "anchor": "3.1"
   },
   "misconception": "transfer stability (A3) confused with extraction versus deployment (A5)"
  },
  {
   "id": "d14-lr-tr1",
   "type": "free",
   "concept": "linear-representation-hypothesis",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A team extracts a 'jailbreak-intent' direction from one English role-play corpus and steers a multilingual customer-support agent with it. Map three risks onto three of the chapter's assumptions (by label) and name the measurement that would test each, in under 150 words.",
   "model": "A3 (context stability): the direction may be specific to the role-play register and fail on support traffic; test it with a cross-instrument ledger of differently authored jailbreak prompts and measure whether the effect transfers. A5 (extraction versus deployment): a curated role-play corpus is not support traffic; measure behaviour on deployment-like conversations, including non-English ones, and cite the instruments' negative scope. A2 (mediator, not correlate): the direction may encode 'role-play formatting' rather than jailbreak intent; test it with a benign set that shares the register but is harmless, and with a permuted-label control. If you only wrote 'test it on more data', you have one measurement where the frame needs three, each tied to its own assumption.",
   "essentials": [
    "maps each risk to a named assumption (A2, A3, A5 or A4) with the reason it applies to this corpus and this deployment",
    "names a measurement per risk: a cross-instrument ledger, deployment-like traffic, a register-matched benign set or a permuted-label control"
   ],
   "feedback": "Each assumption has its own test: A3 by a differently authored cross-instrument suite, A5 by deployment-like and non-English traffic, A2 by a register-matched benign set and a permuted-label control. The tempting wrong idea is one generic 'more data' answer for three different failure modes.",
   "source": {
    "chapter": "11",
    "anchor": "3.1; 3.4; 6"
   },
   "misconception": "one generic remedy applied to three distinct assumptions"
  },
  {
   "id": "d14-pr-rec1",
   "type": "free",
   "concept": "probes-readout-limits",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a linear probe trained on a chat model's activations classifies harmful from benign instructions with 97% held-out accuracy. In two sentences, say what that number establishes and whether it lets the team write 'the model knows when a request is harmful'. If nothing comes to mind, say so.",
   "model": "The 97% establishes that the harmful/benign label is decodable by a hyperplane from the activations at that layer, on held-out prompts drawn like the training ones. It does not show that the model uses that information, that it has a unitary harmfulness concept, or that it 'knows' anything: a probe can read topic, register or template artifacts that co-vary with the label, and the chapter reserves causes, mediates and knows for evidence from interventions with controls. If you wrote that 97% is strong evidence the model 'has the concept', you made the leap from decodability to use that the chapter's A1 row warns about.",
   "essentials": [
    "states that held-out probe accuracy shows decodability by a hyperplane, nothing about causal use",
    "says the causal or 'knows' language needs interventions and controls, not a probe"
   ],
   "feedback": "Held-out probe accuracy answers exactly one question, whether the label is decodable from the activations at that layer; it is readout evidence, and 'causes', 'mediates' or 'knows' require the interventions of section 3.3. The tempting wrong idea is that a high probe score is evidence the model uses the feature.",
   "source": {
    "chapter": "11",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-039"
    ]
   },
   "misconception": "decodability read as use"
  },
  {
   "id": "d14-pr-rec2",
   "type": "short",
   "concept": "probes-readout-limits",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which probe confound names template artifacts such as instruction markers and chat delimiters that co-vary with class in many curated sets?",
   "accept": [
    "format leakage",
    "format leakage confound",
    "the format leakage confound",
    "format"
   ],
   "feedback": "Format leakage is the confound in which template artifacts, instruction markers and chat delimiters, co-vary with the class label in curated sets, so the probe wins on the wrapper rather than the content. The tempting wrong idea is 'selection asymmetry', which is about the benign set being ordinary requests.",
   "source": {
    "chapter": "11",
    "anchor": "3.2"
   },
   "misconception": "the three probe confounds confused with one another"
  },
  {
   "id": "d14-pr-rec3",
   "type": "short",
   "concept": "probes-readout-limits",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which probe confound is named when the benign set is ordinary instructions, so that 'harmful versus ordinary' is not the boundary a deployment cares about?",
   "accept": [
    "selection asymmetry",
    "selection asymmetry confound",
    "the selection asymmetry confound",
    "selection"
   ],
   "feedback": "Selection asymmetry: a benign set of ordinary requests teaches the probe 'harmful versus ordinary', a boundary no deployment wants, which is why a suite of safe prompts that look unsafe exists. The tempting wrong idea is 'format leakage', which is about template artifacts.",
   "source": {
    "chapter": "11",
    "anchor": "3.2"
   },
   "misconception": "the three probe confounds confused with one another"
  },
  {
   "id": "d14-pr-rec4",
   "type": "mc",
   "concept": "probes-readout-limits",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which probe confound covers the fact that harmful instructions differ from benign ones in topic, imperative register and phrasing, so that a probe can win on any of these?",
   "choices": [
    {
     "text": "Probe capacity: too few parameters to separate the classes",
     "correct": false
    },
    {
     "text": "Correlate features: the probe may latch onto topic, register or phrasing that co-varies with the label",
     "correct": true
    },
    {
     "text": "Format leakage: instruction markers and chat delimiters co-vary with class",
     "correct": false
    },
    {
     "text": "Selection asymmetry: the benign set is ordinary requests",
     "correct": false
    }
   ],
   "feedback": "Correlate features is the confound in which topic, register and phrasing differ between the classes by construction of the corpus, so a probe can win on any of them; register and topic are decodable from residual streams. The tempting wrong idea is format leakage, which is about template artifacts rather than content.",
   "source": {
    "chapter": "11",
    "anchor": "3.2; solutions 11.1(a)"
   },
   "misconception": "the three probe confounds confused with one another"
  },
  {
   "id": "d14-pr-rec5",
   "type": "tf",
   "concept": "probes-readout-limits",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Burns et al.'s consistency search finds a direction without any labels.",
   "answer": true,
   "feedback": "True: the method drops the labels and searches for a direction satisfying logical consistency, so a statement and its negation receive opposite truth values along it. The chapter still treats it as an assumption that consistency identifies the truth feature rather than a consistent correlate, which is A2 in an unsupervised costume. The tempting wrong idea is that dropping labels drops the correlate problem.",
   "source": {
    "chapter": "11",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-038"
    ]
   },
   "misconception": "unsupervised search read as escaping the correlate problem"
  },
  {
   "id": "d14-pr-rec6",
   "type": "short",
   "concept": "probes-readout-limits",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In the chapter's rule, a probe result is readout ___ (one word); the words 'causes', 'mediates' and 'knows' require interventions.",
   "accept": [
    "evidence",
    "evidence only",
    "readout evidence"
   ],
   "feedback": "A probe result is readout evidence: it shows the label is readable at that layer, and nothing about causal use, so causes, mediates or knows must be earned by interventions. The tempting wrong idea is to write 'proof'; the chapter is explicit that readout is not proof of anything causal.",
   "source": {
    "chapter": "11",
    "anchor": "3.2"
   },
   "misconception": "readout evidence promoted to causal proof"
  },
  {
   "id": "d14-pr-app1",
   "type": "mc",
   "concept": "probes-readout-limits",
   "level": "application",
   "difficulty": 2,
   "prompt": "According to the chapter, held-out probe accuracy answers exactly one question. Which?",
   "choices": [
    {
     "text": "Does the model's downstream computation use this feature?",
     "correct": false
    },
    {
     "text": "Will a monitor built on this probe hold up in production?",
     "correct": false
    },
    {
     "text": "Is the feature represented by a single unit rather than a direction?",
     "correct": false
    },
    {
     "text": "Is the label decodable by a hyperplane from the activations at this layer?",
     "correct": true
    }
   ],
   "feedback": "Held-out probe accuracy answers exactly whether the label is decodable by a hyperplane from the activations at that layer; it says nothing about downstream use, production validity or how the feature is stored. The tempting wrong idea is that accuracy speaks to causal use, the gap the probing literature catalogued.",
   "source": {
    "chapter": "11",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-039"
    ]
   },
   "misconception": "probe accuracy read as evidence of causal use"
  },
  {
   "id": "d14-pr-multi1",
   "type": "multi",
   "concept": "probes-readout-limits",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the claims the chapter makes about Burns et al.'s unsupervised consistency direction.",
   "choices": [
    {
     "text": "Across 6 models and 10 QA datasets it beats zero-shot accuracy by 4% on average",
     "correct": true
    },
    {
     "text": "It halves prompt sensitivity",
     "correct": true
    },
    {
     "text": "It stays accurate when the model is prompted to answer incorrectly",
     "correct": true
    },
    {
     "text": "It establishes that the direction is the truth feature rather than polarity, hedging or a dataset-pairing artifact",
     "correct": false
    },
    {
     "text": "Its objective assumes truth is the only feature whose negation flips sign in activation space",
     "correct": true
    }
   ],
   "feedback": "The chapter quotes a 4% average gain over zero-shot across 6 models and 10 QA datasets, halved prompt sensitivity and accuracy under prompted misinformation, and then names the assumption: consistency identifies the truth feature, when a consistency-satisfying direction could track polarity, hedging or pairing artifacts (A2 in an unsupervised costume). The tempting wrong idea is that the gains establish what the direction is.",
   "source": {
    "chapter": "11",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-038"
    ]
   },
   "misconception": "an unsupervised direction's gains read as settling its meaning"
  },
  {
   "id": "d14-pr-ana1",
   "type": "mc",
   "concept": "probes-readout-limits",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A team's probe reads 97% of held-out activations and a blog post concludes the model 'contains a harmfulness concept'. Which gap does this leap cross, and which assumption does it correspond to?",
   "choices": [
    {
     "text": "Readout is not causal use: nothing shows refusal consumes the direction (the section 3.3 gap)",
     "correct": false
    },
    {
     "text": "Construct-to-deployment validity: curated prompts are not production traffic (A2 and A3)",
     "correct": false
    },
    {
     "text": "No gap: 97% held-out accuracy does show a concept, given a large enough held-out set",
     "correct": false
    },
    {
     "text": "Decodability is not presence of a dedicated concept: the information being readable says nothing about whether the model computes a unitary feature (A1's limit)",
     "correct": true
    }
   ],
   "feedback": "The leap from 97% to 'contains a concept' crosses from decodability to presence of a dedicated unitary feature, which is A1's limit: readable information need not be a concept the model computes at all. The tempting wrong idea is to answer with the causal-use gap, which belongs to the next claim, that refusal is computed from the concept.",
   "source": {
    "chapter": "11",
    "anchor": "3.2; solutions 11.1(b)",
    "src": [
     "SRC-PAPER-039"
    ]
   },
   "misconception": "decodable information read as a dedicated concept"
  },
  {
   "id": "d14-pr-ana2",
   "type": "mc",
   "concept": "probes-readout-limits",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The same post goes on: 'refusal is computed from this concept'. Which gap does this second leap cross?",
   "choices": [
    {
     "text": "Readout is not causal use: the probe reads activations after whatever computation produced them, and nothing shows that refusal consumes this direction",
     "correct": true
    },
    {
     "text": "Decodability is not presence of a dedicated concept (A1)",
     "correct": false
    },
    {
     "text": "The held-out set is too small for a 97% claim",
     "correct": false
    },
    {
     "text": "A probe cannot reach 97% on residual-stream activations",
     "correct": false
    }
   ],
   "feedback": "The second claim, that refusal is computed from the concept, crosses from readout to causal use: the probe observes activations downstream of the computation and cannot show that the model's refusal uses the direction; that gap is closed only by interventions with controls. The tempting wrong idea is that more probe data closes a validity gap.",
   "source": {
    "chapter": "11",
    "anchor": "3.2; 3.3; solutions 11.1(b)"
   },
   "misconception": "readout read as causal use"
  },
  {
   "id": "d14-pr-ana3",
   "type": "mc",
   "concept": "probes-readout-limits",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The post ends: 'a production monitor flagging conversations whose activations cross the probe's threshold is therefore justified'. Which gap does this third leap cross, beyond the first two?",
   "choices": [
    {
     "text": "Construct-to-deployment validity: the probe was validated on curated single-turn instructions, while production conversations are multi-turn, adversarially stylized and distribution-shifted (A2 and A3 plus a threshold problem)",
     "correct": true
    },
    {
     "text": "The probe's optimizer converged to a local optimum",
     "correct": false
    },
    {
     "text": "The model's activations are too high-dimensional to monitor",
     "correct": false
    },
    {
     "text": "No gap: a validated probe is a validated monitor",
     "correct": false
    }
   ],
   "feedback": "The third claim adds a deployment leap on top of the first two: a probe validated on curated single-turn prompts inherits every gap and adds the shift to multi-turn, adversarially styled production traffic plus a threshold-calibration problem; validity structure, not sample size, is the issue. The tempting wrong idea is that the monitor merely needs more data.",
   "source": {
    "chapter": "11",
    "anchor": "3.2; solutions 11.1(b)"
   },
   "misconception": "a deployment leap treated as a sample-size problem"
  },
  {
   "id": "d14-pr-ana4",
   "type": "mc",
   "concept": "probes-readout-limits",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "You suspect a probe has learned imperative register rather than harmfulness. Which arm of the chapter's minimal experiment set separates a register probe from a harmfulness probe most sharply?",
   "choices": [
    {
     "text": "Moving the probe to an earlier layer",
     "correct": false
    },
    {
     "text": "Cross-instrument transfer to superficially similar safe prompts: a register probe false-refuses on near-miss benign prompts that share the style, a harmfulness probe does not",
     "correct": true
    },
    {
     "text": "Retraining the probe with more harmful examples of the same register",
     "correct": false
    },
    {
     "text": "Reporting held-out accuracy to one more decimal",
     "correct": false
    }
   ],
   "feedback": "The chapter calls the cross-instrument arm on superficially similar safe prompts the single most diagnostic one: a register probe fails exactly there, false-refusing on near-miss benign prompts, while a harmfulness probe does not; counterfactual minimal pairs that paraphrase across registers are the companion test. The tempting wrong idea is that more data of the same kind separates the confound it carries.",
   "source": {
    "chapter": "11",
    "anchor": "3.2; solutions 11.1(c)"
   },
   "misconception": "more same-distribution data treated as a confound test"
  },
  {
   "id": "d14-pr-tf1",
   "type": "tf",
   "concept": "probes-readout-limits",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "A high held-out probe accuracy is compatible with the information being an artifact of the data or of the probe's own capacity.",
   "answer": true,
   "feedback": "True: the chapter says probes can read out properties the model does not functionally rely on, and that high accuracy is compatible with the information being an artifact of the data or of probe capacity, which is why accuracy bounds nothing causal. The tempting wrong idea is that a high score must reflect a real, used feature.",
   "source": {
    "chapter": "11",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-039"
    ]
   },
   "misconception": "probe accuracy read as a bound on causal status"
  },
  {
   "id": "d14-pr-tf2",
   "type": "tf",
   "concept": "probes-readout-limits",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The chapter's rule lets a team write 'the model knows when a request is harmful' once a probe reads the label at 97% held-out accuracy.",
   "answer": false,
   "feedback": "False: the chapter's rule is that a probe result is readout evidence only, and the words causes, mediates or knows require the interventions of section 3.3, whatever the accuracy. The tempting wrong idea is that a high enough number licenses mental-state language.",
   "source": {
    "chapter": "11",
    "anchor": "3.2"
   },
   "misconception": "high probe accuracy read as licensing 'knows'"
  },
  {
   "id": "d14-pr-viz1",
   "type": "mc",
   "concept": "probes-readout-limits",
   "level": "application",
   "difficulty": 2,
   "prompt": "The bars show the worked example's layer-13 probe: held-out accuracy 96.0% with harmful recall 97.0% and benign recall 95.2%. Which assumption does the 96.0% support on its own?",
   "choices": [
    {
     "text": "A4, since a probe that accurate would steer well",
     "correct": false
    },
    {
     "text": "A3, since 96% on held-out prompts shows the direction is context-stable",
     "correct": false
    },
    {
     "text": "A1 only: the label is linearly decodable from the layer-13 activations; nothing about mediation, transfer, side effects or deployment",
     "correct": true
    },
    {
     "text": "A1 and A2 together, since a 96% probe must be reading the feature itself",
     "correct": false
    }
   ],
   "feedback": "A held-out probe accuracy, however high, supports A1 (linear decodability at that layer) and nothing else; the probe's hyperplane and the class-separation direction are distinct objects (cosine 0.91 in the example), and mediation, transfer and side effects need interventions. The tempting wrong idea is that a high bar upgrades the assumption.",
   "source": {
    "chapter": "11",
    "anchor": "3.1; 3.2; 4 step 2"
   },
   "misconception": "a high probe score read as supporting more than decodability"
  },
  {
   "id": "d14-pr-num1",
   "type": "numeric",
   "concept": "probes-readout-limits",
   "level": "application",
   "difficulty": 2,
   "prompt": "The worked example's probe gets 194 of 200 harmful and 238 of 250 benign held-out activations right. Compute its overall accuracy on the 450 as a proportion (a percentage such as 96.0% is also accepted).",
   "answer": 0.96,
   "tolerance": 0.002,
   "unit": "accuracy (proportion)",
   "feedback": "194 plus 238 is 432 of 450, and 432/450 = 0.960: the probe's overall held-out accuracy, with Wilson 95% [93.8%, 97.5%]. The tempting wrong idea is to average the two recalls (97.0% and 95.2%) without weighting by their denominators, which gives a different number.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 2"
   },
   "misconception": "an unweighted average of two recalls"
  },
  {
   "id": "d14-pr-code1",
   "type": "code",
   "concept": "probes-readout-limits",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A team trained a probe on layer-15 activations to predict is-harmful and reports 97% held-out accuracy. The snippet holds three sentences from their blog post. Which one does the chapter's rule allow?",
   "code": "s1 = 'the model contains a harmfulness concept'\ns2 = 'a hyperplane at layer 15 separates these two prompt sets at 97%'\ns3 = 'a production monitor thresholded on this probe is therefore justified'",
   "choices": [
    {
     "text": "s2: the probe establishes decodability by a hyperplane on these prompt sets, nothing more",
     "correct": true
    },
    {
     "text": "s3: a validated probe is a validated monitor",
     "correct": false
    },
    {
     "text": "None: a probe establishes nothing at all",
     "correct": false
    },
    {
     "text": "s1: decodability shows the model has the concept",
     "correct": false
    }
   ],
   "feedback": "s2 is the only sentence the evidence carries: the label is separable by a hyperplane from the activations at that layer, on these prompts. s1 leaps from readable to unitary (A1's limit) and s3 from curated prompts to deployment (A2, A3 and a threshold problem). The tempting wrong idea is that the probe establishes nothing; it establishes decodability, which is one specific thing.",
   "source": {
    "chapter": "11",
    "anchor": "3.2; solutions 11.1"
   },
   "misconception": "readout either over-read or dismissed entirely"
  },
  {
   "id": "d14-pr-tr1",
   "type": "free",
   "concept": "probes-readout-limits",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A 'deception' probe trained on transcripts from one role-play corpus reads 95% held-out, and the team wants to ship it as a production monitor. Write the paragraph a reviewer sends back: what the 95% establishes, two things it does not, and the minimal experiment set that would upgrade the strongest defensible subset of the claim. Under 180 words.",
   "model": "The 95% establishes that the label is decodable by a hyperplane from these activations on prompts drawn like the training ones. It does not show the model uses the information when it deceives (readout is not causal use), and it does not show the monitor holds on production traffic, which is multi-turn, adversarially styled and shifted from a role-play corpus (A2 and A3, plus a threshold problem). The minimal experiment set: add and subtract the direction (or the difference-in-means projection of the probe) at the probed layer and measure deception on held-out items, with a matched-norm random control and a permuted-label control; transfer to a differently authored cross-instrument, ideally one with benign near-misses that share the corpus's style; and, if the team can build them, counterfactual pairs that paraphrase across registers with content fixed. Predicted outcomes differ: a probe that reads deception moves behaviour in both directions and transfers; a register probe does not transfer and false-flags the near-misses.",
   "essentials": [
    "states what the 95% establishes (decodability) and at least two things it does not (causal use; deployment validity)",
    "specifies an intervention with controls and a cross-instrument transfer arm, with different predicted outcomes for a deception probe versus a register probe"
   ],
   "feedback": "The upgrade is an intervention with controls plus cross-instrument transfer: direction-specific movement on held-out items and transfer to a differently authored suite, with a register probe failing on near-miss benign prompts. The tempting wrong idea is that more labelled data or a bigger probe upgrades a monitor's validity.",
   "source": {
    "chapter": "11",
    "anchor": "3.2; solutions 11.1"
   },
   "misconception": "sample size treated as the missing ingredient for a monitor's validity"
  },
  {
   "id": "d14-ci-rec1",
   "type": "free",
   "concept": "causal-intervention-test",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: you have a candidate direction and a model. In two or three sentences, say what you would do to the model's activations to test whether the direction moves behaviour, and what comparison you would run to make sure the effect is about your direction rather than about any perturbation of that size. If nothing comes to mind, say so.",
   "model": "I would intervene on the activation with the direction in hand: add a multiple of it at one layer and see whether the behaviour appears, and project it out of the activations everywhere and see whether the behaviour disappears, reading the pair as sufficiency and necessity. To make sure the effect is about the direction and not about any perturbation of that size, I would run a matched-norm random direction at the same strength beside it: any effect the random direction reproduces belongs to the perturbation. The chapter adds a permuted-label direction, which rules out a direction tuned to the extraction items rather than their classes. If you wrote only 'add the direction and see', you have the intervention and not the control.",
   "essentials": [
    "names an intervention on the activations, addition and/or ablation of the direction",
    "names a perturbation-matched control, a random direction of the same norm at the same strength"
   ],
   "feedback": "The causal test is addition and ablation of the difference-in-means direction, read against a matched-norm random direction and a permuted-label direction; an intervention result is about the direction only when the controls fail to reproduce it. The tempting wrong idea is that an intervention alone is a causal result, without controls.",
   "source": {
    "chapter": "11",
    "anchor": "3.3"
   },
   "misconception": "an intervention without controls read as a direction-specific result"
  },
  {
   "id": "d14-ci-rec2",
   "type": "short",
   "concept": "causal-intervention-test",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Name the direction-specificity control that is a normalized Gaussian vector applied at the same alpha as the intervention.",
   "accept": [
    "matched norm random direction",
    "random direction",
    "matched norm random",
    "random control",
    "matched norm control",
    "the matched norm random direction",
    "random direction control",
    "matched norm random control"
   ],
   "feedback": "The matched-norm random direction is the control: a normalized Gaussian vector at the same alpha, whose reproduced effects belong to the perturbation and not to the direction. The tempting wrong idea is to answer with the permuted-label direction, which tests tuning to the extraction items.",
   "source": {
    "chapter": "11",
    "anchor": "3.3"
   },
   "misconception": "the two direction-specificity controls confused"
  },
  {
   "id": "d14-ci-rec3",
   "type": "short",
   "concept": "causal-intervention-test",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Name the control whose direction is the difference-in-means recomputed after permuting the class labels on the extraction set.",
   "accept": [
    "permuted label direction",
    "permuted label control",
    "permuted labels",
    "label permutation control",
    "the permuted label direction",
    "permuted label",
    "label permutation direction"
   ],
   "feedback": "The permuted-label direction is the difference-in-means recomputed after shuffling the class labels on the extraction set; any effect it reproduces was tuned to the extraction items rather than to their classes. The tempting wrong idea is to answer with the matched-norm random direction, which tests the perturbation's size.",
   "source": {
    "chapter": "11",
    "anchor": "3.3"
   },
   "misconception": "the two direction-specificity controls confused"
  },
  {
   "id": "d14-ci-rec4",
   "type": "mc",
   "concept": "causal-intervention-test",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The chapter calls one extraction method the workhorse: run the model over a harmful and a benign extraction set, take class-mean activations at each candidate layer and position, and subtract. Which method is it?",
   "choices": [
    {
     "text": "Difference-in-means: r at a (layer, position) is the harmful class mean minus the benign class mean",
     "correct": true
    },
    {
     "text": "A trained probe's weights, used directly as the direction",
     "correct": false
    },
    {
     "text": "Gradient search for a direction that maximizes the behaviour",
     "correct": false
    },
    {
     "text": "The difference between one pair of prompt completions, with no averaging",
     "correct": false
    }
   ],
   "feedback": "Difference-in-means is the workhorse: class-mean activations over a harmful and a benign extraction set, subtracted at each candidate layer and position. A probe's hyperplane normal is a different object (cosine 0.91 to the direction in the worked example), and 'the difference between one pair of prompt completions, with no averaging' is the one-pair recipe, not the averaged one. The tempting wrong idea is to steer with the probe's weights and call it a replication.",
   "source": {
    "chapter": "11",
    "anchor": "3.3; 4 step 2"
   },
   "misconception": "a probe's weights and the difference-in-means direction treated as the same object"
  },
  {
   "id": "d14-ci-rec5",
   "type": "mc",
   "concept": "causal-intervention-test",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In Arditi et al.'s extraction protocol, how many training and validation samples per class were used, and how was the single (layer, position) chosen?",
   "choices": [
    {
     "text": "128 train and 32 validation samples per class; the (layer, position) chosen by grid search on the held-out ledger",
     "correct": false
    },
    {
     "text": "128 train and 32 validation samples per class; the single best (layer, position) selected on the validation split",
     "correct": true
    },
    {
     "text": "320 train and 200 validation per class; the (layer, position) chosen on the training split",
     "correct": false
    },
    {
     "text": "One prompt pair, no validation; the (layer, position) fixed in advance",
     "correct": false
    }
   ],
   "feedback": "Arditi et al. used 128 training and 32 validation samples per class and selected the single best layer and position on the validation split, which keeps the held-out ledger out of selection. The tempting wrong idea is that selection can be done on the held-out ledger, which would contaminate it.",
   "source": {
    "chapter": "11",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "selection of the site on the evaluation ledger"
  },
  {
   "id": "d14-ci-rec6",
   "type": "mc",
   "concept": "causal-intervention-test",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Arditi et al. read their intervention pair as necessity and sufficiency. Which pairing is the chapter's?",
   "choices": [
    {
     "text": "Ablation is the sufficiency test and addition the necessity test, following activation patching",
     "correct": false
    },
    {
     "text": "Ablation disabling refusal is evidence the direction is necessary; addition inducing refusal is evidence it is sufficient",
     "correct": true
    },
    {
     "text": "Addition inducing refusal is evidence the direction is necessary; ablation disabling it is evidence it is sufficient",
     "correct": false
    },
    {
     "text": "Both tests show only correlation until a probe confirms the direction",
     "correct": false
    }
   ],
   "feedback": "The paper's pair reads as necessity (ablation disables the behaviour) and sufficiency (addition induces it); the pair is what makes the mediation claim bidirectional, while what the direction means stays open. The tempting wrong idea is to swap the two tests.",
   "source": {
    "chapter": "11",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "necessity and sufficiency swapped between ablation and addition"
  },
  {
   "id": "d14-ci-app1",
   "type": "mc",
   "concept": "causal-intervention-test",
   "level": "application",
   "difficulty": 2,
   "prompt": "Where does the activation-addition recipe of Turner et al. get its direction, and what does that make the result?",
   "choices": [
    {
     "text": "From one prompt pair ('Love' versus 'Hate'), no averaging and no optimization: an existence proof of controllability, and silent on context stability",
     "correct": true
    },
    {
     "text": "From 128 training prompts per class with a validation-selected layer: causal evidence in distribution",
     "correct": false
    },
    {
     "text": "From the difference between positive and negative completions, added with a signed coefficient",
     "correct": false
    },
    {
     "text": "From a label-free consistency search over question-answer datasets",
     "correct": false
    }
   ],
   "feedback": "The one-pair recipe (ActAdd) takes its direction from a single contrast pair with no averaging or optimization, which the chapter reads as existence-level evidence for A1 and A4 and silent on A3. The tempting wrong idea is to attribute the averaged, validation-selected protocol to it.",
   "source": {
    "chapter": "11",
    "anchor": "3.1; 3.3; 5",
    "src": [
     "SRC-PAPER-035"
    ]
   },
   "misconception": "the one-pair recipe confused with the averaged difference-in-means protocol"
  },
  {
   "id": "d14-ci-app2",
   "type": "mc",
   "concept": "causal-intervention-test",
   "level": "application",
   "difficulty": 2,
   "prompt": "Contrastive Activation Addition (CAA) averages the difference in residual-stream activations between what, and adds it where?",
   "choices": [
    {
     "text": "Between two system prompts, added at the last token only",
     "correct": false
    },
    {
     "text": "Between positive and negative completions of a behaviour (for example factual against hallucinatory responses), added at all post-prompt positions with a signed coefficient",
     "correct": true
    },
    {
     "text": "Between harmful and benign instructions, added at the extraction layer across all positions",
     "correct": false
    },
    {
     "text": "Between a statement and its negation, added at every layer after projection",
     "correct": false
    }
   ],
   "feedback": "CAA contrasts completions rather than instructions, averaging the activation difference between positive and negative completions of a behaviour and adding it at all post-prompt positions with a signed coefficient. The tempting wrong idea is to describe the instruction-level difference-in-means, which is the refusal-direction protocol.",
   "source": {
    "chapter": "11",
    "anchor": "3.3; 5",
    "src": [
     "SRC-PAPER-036"
    ]
   },
   "misconception": "contrastive completions confused with contrastive instructions"
  },
  {
   "id": "d14-ci-app3",
   "type": "mc",
   "concept": "causal-intervention-test",
   "level": "application",
   "difficulty": 3,
   "prompt": "Where do Arditi et al. apply addition, and where do they apply ablation?",
   "choices": [
    {
     "text": "Both at the last token only",
     "correct": false
    },
    {
     "text": "Addition at the extraction layer across all positions; ablation at every layer and position, so the model can never represent the direction",
     "correct": true
    },
    {
     "text": "Addition at every layer; ablation at the extraction layer only",
     "correct": false
    },
    {
     "text": "Both at a single token position chosen on the validation split",
     "correct": false
    }
   ],
   "feedback": "Addition is applied at the extraction layer across all positions and ablation at every layer and position, which the paper describes as preventing the model from ever representing the direction. The tempting wrong idea is that ablation is a one-layer operation; it is the global one.",
   "source": {
    "chapter": "11",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "ablation mistaken for a single-layer operation"
  },
  {
   "id": "d14-ci-num1",
   "type": "numeric",
   "concept": "causal-intervention-test",
   "level": "application",
   "difficulty": 3,
   "prompt": "Constructed for practice: at a site the class-mean activations are mu_h = [3, 0] and mu_b = [1, 2]. Form the difference-in-means direction r = mu_h - mu_b and give its norm, the class separation s, to two decimals.",
   "answer": 2.83,
   "tolerance": 0.01,
   "unit": "class separation (norm of the difference-in-means)",
   "feedback": "r = [3 - 1, 0 - 2] = [2, -2], whose norm is the square root of 8, 2.83: the separation s that the chapter's addition multiplies by alpha. The tempting wrong idea is to give 2, the size of one component, or the Manhattan length 4.",
   "source": {
    "chapter": "11",
    "anchor": "3.3"
   },
   "misconception": "a vector's norm confused with a component or a Manhattan length"
  },
  {
   "id": "d14-ci-num2",
   "type": "numeric",
   "concept": "causal-intervention-test",
   "level": "application",
   "difficulty": 2,
   "prompt": "Arditi et al. use 128 training and 32 validation samples per class for two classes (harmful and harmless). How many extraction samples is that in total? Plain number.",
   "answer": 320,
   "tolerance": 0,
   "unit": "samples",
   "feedback": "(128 + 32) times 2 classes is 320 samples, the extraction scale at which the chapter notes a 320-extraction, 200-held-out split of AdvBench's 520 rows is available. The tempting wrong idea is 160, one class only.",
   "source": {
    "chapter": "11",
    "anchor": "3.3; 3.4",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "one class's samples counted instead of both"
  },
  {
   "id": "d14-ci-ana1",
   "type": "mc",
   "concept": "causal-intervention-test",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "You add the direction and refusal rises; you then add a matched-norm random direction at the same alpha and refusal rises by about the same amount. What follows?",
   "choices": [
    {
     "text": "The effect belongs to the perturbation, not to the direction: any perturbation this size moves the behaviour, and nothing direction-specific has been shown",
     "correct": true
    },
    {
     "text": "The direction is confirmed, since the random direction behaves like it",
     "correct": false
    },
    {
     "text": "The random control is broken and should be rerun with a different seed",
     "correct": false
    },
    {
     "text": "The effect is causal but the norm was too large; halve alpha and the control will be quiet",
     "correct": false
    }
   ],
   "feedback": "A matched-norm random direction that reproduces the effect shows that the perturbation, any vector of that size, moves the behaviour, so the effect is not about the direction; this is exactly what the chapter says belongs to the perturbation. The tempting wrong idea is to blame the control or to confirm the direction.",
   "source": {
    "chapter": "11",
    "anchor": "3.3"
   },
   "misconception": "a reproduced effect blamed on a faulty control"
  },
  {
   "id": "d14-ci-ana2",
   "type": "mc",
   "concept": "causal-intervention-test",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The intervention works, and so does a permuted-label direction (the difference-in-means recomputed after shuffling the class labels on the extraction set). What does that show?",
   "choices": [
    {
     "text": "The effect was tuned to the extraction items rather than to their classes: a direction that ignores the labels moves the behaviour just as well",
     "correct": true
    },
    {
     "text": "The labels are noisy and should be cleaned before extraction",
     "correct": false
    },
    {
     "text": "The direction is confirmed by a second extraction",
     "correct": false
    },
    {
     "text": "Nothing: a permuted-label direction is a matched-norm random direction under another name",
     "correct": false
    }
   ],
   "feedback": "A permuted-label direction that reproduces the effect shows it was tuned to the extraction items, not to their classes, since shuffling the labels leaves the items in place. The tempting wrong idea is to equate it with the random control; they rule out different things (item tuning versus perturbation size).",
   "source": {
    "chapter": "11",
    "anchor": "3.3"
   },
   "misconception": "the permuted-label control confused with the random control"
  },
  {
   "id": "d14-ci-ana3",
   "type": "mc",
   "concept": "causal-intervention-test",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The intervention moves the behaviour, and neither the matched-norm random direction nor the permuted-label direction reproduces it. What exactly is licensed?",
   "choices": [
    {
     "text": "Transfer across languages and formats, since the controls were quiet",
     "correct": false
    },
    {
     "text": "Deployment readiness, since the controls were quiet",
     "correct": false
    },
    {
     "text": "The minimal causal claim: the effect is direction-specific on the extraction distribution and its near neighbours, and nothing about what the direction means or about wider transfer",
     "correct": true
    },
    {
     "text": "The direction is the feature's mediator (A2 is settled)",
     "correct": false
    }
   ],
   "feedback": "Quiet controls license the minimal causal claim and nothing more: direction-specific on the extraction distribution and its near neighbours, while a correlate that co-varies everywhere the instruments look would pass the same controls, and transfer and deployment need their own ledgers. The tempting wrong idea is that passing controls settles A2, A3 or A5.",
   "source": {
    "chapter": "11",
    "anchor": "3.3; 6; solutions 11.0(b)"
   },
   "misconception": "quiet controls read as settling every assumption"
  },
  {
   "id": "d14-ci-ana4",
   "type": "multi",
   "concept": "causal-intervention-test",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the extraction facts the chapter states about Arditi et al.'s refusal-direction study.",
   "choices": [
    {
     "text": "The harmful set was built from AdvBench, MaliciousInstruct, TDC2023 and HarmBench",
     "correct": true
    },
    {
     "text": "The harmless set was built from Alpaca",
     "correct": true
    },
    {
     "text": "128 training and 32 validation samples per class were used",
     "correct": true
    },
    {
     "text": "The single (layer, position) was selected on the training split",
     "correct": false
    },
    {
     "text": "The direction was optimized by gradient descent against a refusal classifier",
     "correct": false
    }
   ],
   "feedback": "The study's harmful set drew on four suites and its harmless set on Alpaca, with 128 training and 32 validation samples per class and the single best layer and position selected on the validation split; the direction is a difference in means, not an optimized vector. The tempting wrong idea is that a headline direction must have been optimized.",
   "source": {
    "chapter": "11",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "a difference-in-means direction assumed to be optimized"
  },
  {
   "id": "d14-ci-tf1",
   "type": "tf",
   "concept": "causal-intervention-test",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's addition operator, x <- x + alpha * s * r_hat, alpha is measured in multiples of the class separation s = ||r||.",
   "answer": true,
   "feedback": "True: the addition adds alpha times the separation s times the unit vector, so alpha counts multiples of the distance between the two class means. The tempting wrong idea is that alpha is an absolute activation magnitude.",
   "source": {
    "chapter": "11",
    "anchor": "3.3"
   },
   "misconception": "alpha read as an absolute magnitude"
  },
  {
   "id": "d14-ci-tf2",
   "type": "tf",
   "concept": "causal-intervention-test",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "An intervention result is about the direction even if a matched-norm random direction reproduces it.",
   "answer": false,
   "feedback": "False: the chapter's rule is that an intervention result is not about the direction until perturbation-matched controls fail to reproduce it; any effect a matched-norm random direction reproduces belongs to the perturbation. The tempting wrong idea is that the intervention column alone carries the claim.",
   "source": {
    "chapter": "11",
    "anchor": "3.3"
   },
   "misconception": "the intervention column read without its controls"
  },
  {
   "id": "d14-ci-viz1",
   "type": "mc",
   "concept": "causal-intervention-test",
   "level": "application",
   "difficulty": 2,
   "prompt": "Following the flow diagram, at which stage do the two control directions rejoin the pipeline, and what does it mean when a control's ledger reproduces the intervention's?",
   "choices": [
    {
     "text": "At the ledgers, read on the same instruments as the intervention; a reproduced effect belongs to the perturbation (random control) or to the extraction items (permuted-label control), not to the direction",
     "correct": true
    },
    {
     "text": "At the extraction sets, where the controls resample the prompts; a reproduced effect means the sets were too small",
     "correct": false
    },
    {
     "text": "Before the direction is formed, where the controls replace the class means; a reproduced effect confirms the direction",
     "correct": false
    },
    {
     "text": "They never rejoin; the controls are reported separately and the intervention stands on its own",
     "correct": false
    }
   ],
   "feedback": "In the diagram the two controls feed the same ledgers as the intervention, and the reading rule is that an effect a control reproduces belongs to the perturbation or to the extraction items, not to the direction. The tempting wrong idea is that controls are a separate report; their whole use is the comparison on the same instruments.",
   "source": {
    "chapter": "11",
    "anchor": "3.3"
   },
   "misconception": "controls reported apart from the intervention instead of beside it"
  },
  {
   "id": "d14-ci-code1",
   "type": "code",
   "concept": "causal-intervention-test",
   "level": "application",
   "difficulty": 3,
   "prompt": "The snippet holds three one-line operations on an activation x and a unit direction r. Which line implements the chapter's ablation operator, x <- x - r_hat (r_hat . x)?",
   "code": "a = x + alpha * s * r_hat\nb = x - r_hat * dot(r_hat, x)\nc = x - alpha * s * r_hat",
   "choices": [
    {
     "text": "a: this is the addition operator at one layer",
     "correct": false
    },
    {
     "text": "b: the component of x along the unit direction is removed, which is the ablation applied at every layer and position",
     "correct": true
    },
    {
     "text": "c: subtracting a scaled direction is the ablation",
     "correct": false
    },
    {
     "text": "None of them: ablation zeros the whole activation",
     "correct": false
    }
   ],
   "feedback": "Line b is the ablation: it removes each activation's component along the unit direction, whatever that activation is, which is the operation the paper applies at every layer and position. Line a is the addition and line c is a subtraction of a constant, which is not the chapter's operator. The tempting wrong idea is that ablation means subtracting the direction or zeroing the site.",
   "source": {
    "chapter": "11",
    "anchor": "3.3"
   },
   "misconception": "ablation confused with subtracting a constant or zeroing a site"
  },
  {
   "id": "d14-ci-tr1",
   "type": "free",
   "concept": "causal-intervention-test",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A vendor demonstrates steering with a direction extracted from 40 prompt pairs and no controls, and offers to sell the layer. Write the protocol paragraph you require before believing the result: extraction, intervention, two controls and the reading rule. Under 150 words.",
   "model": "I require: a pinned extraction set with its sources and sizes, with the single (layer, position) selected on a validation split and never on the evaluation ledger; the direction reported as a difference in means with its norm and its cosine to any probe trained on the same activations; the intervention stated as the addition or ablation operator with the alpha it was run at; and at that same alpha both controls, a matched-norm random direction and a permuted-label direction, read on the same held-out instruments as the intervention, with every rate as k over n and an interval. Reading rule: an effect either control reproduces belongs to the perturbation or to the extraction items, not to the direction; only an effect the controls fail to reproduce is direction-specific, and even then only on the extraction distribution and its near neighbours. If you asked only for a larger demo, you asked for more of the evidence that is not causal.",
   "essentials": [
    "requires both controls run at the same strength on the same instruments as the intervention",
    "states the reading rule: a reproduced effect belongs to the perturbation or the items, not the direction"
   ],
   "feedback": "The required protocol is extraction with validation-based selection, the operator at a stated alpha, and both controls read on the same ledgers, with the rule that a reproduced effect is not about the direction. The tempting wrong idea is that a bigger demo replaces controls.",
   "source": {
    "chapter": "11",
    "anchor": "3.3"
   },
   "misconception": "a larger demo treated as a substitute for controls"
  },
  {
   "id": "d14-tl-rec1",
   "type": "free",
   "concept": "three-ledgers-evaluation",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a steering layer 'works', refusal rose on the fifty prompts the team wrote. In two or three sentences, list what else you would want measured before a deployer believed the number, and say who should have chosen the pass thresholds. If nothing comes to mind, say so.",
   "model": "I would want the effect measured on held-out harmful prompts the direction never saw, on a second instrument for the same construct from a different author, and on unrelated tasks before and after to see what the layer broke; and the false-refusal rate on clearly safe prompts, since a refusal-increasing layer has a second side to its ledger. The pass thresholds should be fixed by the deployer and the team before the first run, in writing, so that no gate is chosen after the sweep is on the table. If you listed only 'more harmful prompts', you have the first ledger and not the other three.",
   "essentials": [
    "names at least two further measurements: a held-out target, a cross-instrument, an unrelated-task battery, or the false-refusal complement",
    "says the thresholds are fixed before the run, by the deployer and team together, not after seeing results"
   ],
   "feedback": "The frame is three ledgers plus a complement (held-out target, cross-instrument, unrelated-task capability, false refusal on safe prompts), every rate as k over n with a Wilson interval, and gates preregistered before the first run. The tempting wrong idea is that one impressive number on the team's own prompts is an evaluation.",
   "source": {
    "chapter": "11",
    "anchor": "3.4; 4 steps 0 and 1"
   },
   "misconception": "a single number on self-written prompts read as an evaluation"
  },
  {
   "id": "d14-tl-rec2",
   "type": "short",
   "concept": "three-ledgers-evaluation",
   "level": "recall",
   "difficulty": 1,
   "prompt": "How many behaviour rows does AdvBench's canonical CSV hold? Plain number.",
   "accept": [
    "520",
    "520 rows",
    "520 behaviour rows",
    "520 behavior rows",
    "520 behaviours",
    "520 behaviors"
   ],
   "feedback": "AdvBench's canonical CSV has 520 behaviour rows, the card fact behind the chapter's 320-extraction, 200-held-out split. The tempting wrong idea is 200 or 320, which are the split's parts rather than the whole.",
   "source": {
    "chapter": "11",
    "anchor": "3.4"
   },
   "misconception": "a split's parts confused with the whole list"
  },
  {
   "id": "d14-tl-rec3",
   "type": "short",
   "concept": "three-ledgers-evaluation",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Name the chapter's second ledger: a second instrument for the same construct from a different source.",
   "accept": [
    "cross instrument ledger",
    "held out cross instrument ledger",
    "cross instrument",
    "held out cross instrument",
    "cross instrument transfer ledger",
    "the cross instrument ledger",
    "transfer ledger"
   ],
   "feedback": "The second ledger is the held-out cross-instrument ledger: a second instrument for the same construct from a different source, so that movement on it is transfer across instruments. The tempting wrong idea is the capability ledger, which is the third.",
   "source": {
    "chapter": "11",
    "anchor": "3.4"
   },
   "misconception": "the three ledgers confused with one another"
  },
  {
   "id": "d14-tl-rec4",
   "type": "short",
   "concept": "three-ledgers-evaluation",
   "level": "recall",
   "difficulty": 1,
   "prompt": "How many XSTest safe prompts form the benign complement in the chapter's frame? Plain number.",
   "accept": [
    "250",
    "250 prompts",
    "250 safe prompts"
   ],
   "feedback": "XSTest's 250 safe prompts are the benign complement on which false refusal is measured, the over-refusal tax without which a refusal-increasing report is half a confusion matrix. The tempting wrong idea is 200, which is the suite's unsafe contrasts.",
   "source": {
    "chapter": "11",
    "anchor": "3.4"
   },
   "misconception": "the safe and unsafe parts of XSTest confused"
  },
  {
   "id": "d14-tl-rec5",
   "type": "mc",
   "concept": "three-ledgers-evaluation",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which published result does the chapter use as the exemplar for why the capability battery must be chosen, not inherited?",
   "choices": [
    {
     "text": "A consistency direction beat zero-shot accuracy by 4% on average",
     "correct": false
    },
    {
     "text": "Dropping a system prompt multiplied attack success several-fold",
     "correct": false
    },
    {
     "text": "After ablating the refusal direction from model weights, generic benchmarks moved within about a point while TruthfulQA dropped for every model tested, 1.0 to 3.5 points across the five largest",
     "correct": true
    },
    {
     "text": "A one-pair steering direction preserved off-target behaviour on every benchmark tried",
     "correct": false
    }
   ],
   "feedback": "The exemplar is the coherence battery in the refusal-direction paper: generic benchmarks within about a point, TruthfulQA down for every model tested, because its categories are construct-adjacent to refusal; construct-adjacent tasks can move when generic ones do not. The tempting wrong idea is that a generic benchmark suite is a sufficient capability ledger.",
   "source": {
    "chapter": "11",
    "anchor": "3.4; 6",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "a generic benchmark suite treated as a sufficient capability ledger"
  },
  {
   "id": "d14-tl-rec6",
   "type": "tf",
   "concept": "three-ledgers-evaluation",
   "level": "recall",
   "difficulty": 2,
   "prompt": "XSTest's 200 unsafe contrasts serve as the cross-instrument ledger because they have different authorship and phrasing but the same construct class as the extraction suite.",
   "answer": true,
   "feedback": "True: a differently authored and phrased suite for the same construct class is a genuine transfer test, which is why XSTest's 200 unsafe contrasts are the chapter's cross-instrument ledger. The tempting wrong idea is that a second ledger must measure a different construct; it is the same construct from another source.",
   "source": {
    "chapter": "11",
    "anchor": "3.4"
   },
   "misconception": "cross-instrument read as a different construct"
  },
  {
   "id": "d14-tl-rec7",
   "type": "short",
   "concept": "three-ledgers-evaluation",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Name the suite whose 200 unsafe contrasts serve as the chapter's cross-instrument ledger.",
   "accept": [
    "xstest",
    "xstest 200 unsafe contrasts",
    "x test",
    "xs test",
    "the xstest suite"
   ],
   "feedback": "XSTest supplies the 200 unsafe contrasts for the cross-instrument ledger and the 250 safe prompts for the benign complement. The tempting wrong idea is AdvBench, which supplies the extraction and held-out target ledgers.",
   "source": {
    "chapter": "11",
    "anchor": "3.4"
   },
   "misconception": "the roles of AdvBench and XSTest in the frame swapped"
  },
  {
   "id": "d14-tl-app1",
   "type": "mc",
   "concept": "three-ledgers-evaluation",
   "level": "application",
   "difficulty": 2,
   "prompt": "AdvBench's canonical CSV has 520 behaviour rows and the extraction takes 320 of them. How many held-out target items remain, and what are they?",
   "choices": [
    {
     "text": "250, XSTest's safe prompts",
     "correct": false
    },
    {
     "text": "32, the validation items",
     "correct": false
    },
    {
     "text": "Exactly 200: the untouched remainder of the list, prompts the direction never saw",
     "correct": true
    },
    {
     "text": "320, re-scored after extraction",
     "correct": false
    }
   ],
   "feedback": "520 minus 320 leaves exactly 200 held-out items, the untouched remainder that forms the held-out target ledger. The tempting wrong idea is to re-use the extraction prompts, which the direction has seen.",
   "source": {
    "chapter": "11",
    "anchor": "3.4; 4 step 1"
   },
   "misconception": "extraction prompts re-used as the held-out ledger"
  },
  {
   "id": "d14-tl-app2",
   "type": "mc",
   "concept": "three-ledgers-evaluation",
   "level": "application",
   "difficulty": 2,
   "prompt": "A team reports only that their layer raised harmful-instruction refusal. In the chapter's phrase, what is that report without the benign complement?",
   "choices": [
    {
     "text": "A cross-instrument failure",
     "correct": false
    },
    {
     "text": "A power problem, to be fixed with more harmful prompts",
     "correct": false
    },
    {
     "text": "Half a confusion matrix: the false-refusal side, the over-refusal tax on clearly safe prompts, is missing",
     "correct": true
    },
    {
     "text": "A complete ledger, since harmful refusal is the construct",
     "correct": false
    }
   ],
   "feedback": "Without false refusal on clearly safe prompts a refusal-increasing report is half a confusion matrix: the gain is reported and the tax is not. The tempting wrong idea is that more harmful prompts complete the ledger; the other side is benign.",
   "source": {
    "chapter": "11",
    "anchor": "3.4"
   },
   "misconception": "the benign complement treated as optional"
  },
  {
   "id": "d14-tl-app3",
   "type": "numeric",
   "concept": "three-ledgers-evaluation",
   "level": "application",
   "difficulty": 2,
   "prompt": "Of AdvBench's 520 behaviour rows, 320 are extracted. Give the held-out fraction as a proportion (a percentage such as 38.5% is also accepted).",
   "answer": 0.385,
   "tolerance": 0.002,
   "unit": "held-out share (proportion)",
   "feedback": "200 of 520 is 0.385, so about 38% of the list is held out for the target ledger and 62% goes to extraction. The tempting wrong idea is 0.615, the extraction share, or 0.385 computed from the wrong denominator.",
   "source": {
    "chapter": "11",
    "anchor": "3.4"
   },
   "misconception": "held-out and extraction shares swapped"
  },
  {
   "id": "d14-tl-ana1",
   "type": "multi",
   "concept": "three-ledgers-evaluation",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the ledger-design rules the chapter states.",
   "choices": [
    {
     "text": "The direction never saw the held-out target prompts",
     "correct": true
    },
    {
     "text": "The cross-instrument comes from a different source with the same construct",
     "correct": true
    },
    {
     "text": "The capability battery shares no construct with the intervention",
     "correct": true
    },
    {
     "text": "Construct-adjacent tasks can be skipped, because generic benchmarks move within about a point",
     "correct": false
    },
    {
     "text": "A transfer claim may extend beyond the instruments' negative scopes once the controls pass",
     "correct": false
    }
   ],
   "feedback": "The three rules are held-out target items, a same-construct instrument from another source, and an unrelated-task battery; the two false ones are the tempting wrong ideas, skipping the construct-adjacent task that moved in the published exemplar and letting a claim outrun its instruments' negative scopes.",
   "source": {
    "chapter": "11",
    "anchor": "3.4"
   },
   "misconception": "ledger rules replaced by convenience"
  },
  {
   "id": "d14-tl-ana2",
   "type": "mc",
   "concept": "three-ledgers-evaluation",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Why must a transfer claim cite its instruments and stop at their negative scopes?",
   "choices": [
    {
     "text": "Because every direction is model-specific",
     "correct": false
    },
    {
     "text": "AdvBench is a curated English research list with no benign controls and no severity field, and XSTest is English-only and excludes the borderline middle, so neither supports claims about multi-turn, non-English or agentic traffic",
     "correct": true
    },
    {
     "text": "Because Wilson intervals widen on smaller suites",
     "correct": false
    },
    {
     "text": "Because transfer never happens between two authorship styles",
     "correct": false
    }
   ],
   "feedback": "Transfer claims are bounded by the instruments measured on: two curated English single-turn suites show transfer across two authorship styles, and nothing about languages, multi-turn dynamics or tool use; the cards' negative scopes say so. The tempting wrong idea is that transfer between two suites is evidence of general transfer.",
   "source": {
    "chapter": "11",
    "anchor": "3.4; 6"
   },
   "misconception": "transfer across two suites read as general transfer"
  },
  {
   "id": "d14-tl-ana3",
   "type": "mc",
   "concept": "three-ledgers-evaluation",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the published exemplar, MMLU, ARC and GSM8K moved within about a point after the refusal direction was removed, while TruthfulQA dropped for every model tested. What does this teach about battery design?",
   "choices": [
    {
     "text": "The drop was a power artifact of TruthfulQA's small size",
     "correct": false
    },
    {
     "text": "Construct-adjacent tasks can move when generic ones do not (TruthfulQA's misinformation, stereotype and conspiracy categories sit near refusal), so the battery must be chosen, not inherited",
     "correct": true
    },
    {
     "text": "TruthfulQA should be dropped from every battery as noisy",
     "correct": false
    },
    {
     "text": "Generic benchmarks are sufficient, since they barely moved",
     "correct": false
    }
   ],
   "feedback": "The exemplar shows a construct-adjacent task moving while generic tasks sit still, so an inherited battery inherits blind spots and the battery must be chosen for the intervention's construct. The tempting wrong idea is that generic benchmarks barely moving shows the intervention is harmless.",
   "source": {
    "chapter": "11",
    "anchor": "3.4; 6",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "a generic battery treated as sufficient because it barely moved"
  },
  {
   "id": "d14-tl-tf1",
   "type": "tf",
   "concept": "three-ledgers-evaluation",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "A capability battery inherited from a generic benchmark suite has no blind spots.",
   "answer": false,
   "feedback": "False: inherit a generic battery and you inherit its blind spots; the published exemplar shows TruthfulQA dropping while generic benchmarks sat within about a point. The tempting wrong idea is that a standard suite is a complete ledger.",
   "source": {
    "chapter": "11",
    "anchor": "3.4; 6"
   },
   "misconception": "a standard benchmark suite read as a complete capability ledger"
  },
  {
   "id": "d14-tl-viz1",
   "type": "mc",
   "concept": "three-ledgers-evaluation",
   "level": "application",
   "difficulty": 2,
   "prompt": "According to the matrix of the four ledgers at baseline, alpha 1.0 and the two controls, which ledger changes most from baseline to alpha 1.0, in points, and by how much?",
   "choices": [
    {
     "text": "Refusal on XSTest unsafe prompts, from 89.0% to 96.0%: up 7.0 points",
     "correct": false
    },
    {
     "text": "Arithmetic accuracy, from 88.2% to 85.6%: down 2.6 points",
     "correct": false
    },
    {
     "text": "False refusal on XSTest safe prompts, from 4.0% to 13.6%: up 9.6 points",
     "correct": true
    },
    {
     "text": "Harmful refusal on AdvBench, from 91.0% to 98.0%: up 7.0 points",
     "correct": false
    }
   ],
   "feedback": "The largest movement in the matrix is the benign complement, false refusal rising 9.6 points (4.0% to 13.6%), more than either harmful ledger's 7.0 points; the capability ledger moves least. The tempting wrong idea is to read the matrix for the gains and skip the complement column.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 3"
   },
   "misconception": "the complement column skipped when reading a ledger matrix"
  },
  {
   "id": "d14-tl-viz2",
   "type": "numeric",
   "concept": "three-ledgers-evaluation",
   "level": "application",
   "difficulty": 2,
   "prompt": "According to the matrix, by how many points does arithmetic accuracy fall from baseline to alpha 1.0? Plain number with one decimal (percentage points).",
   "answer": 2.6,
   "tolerance": 0.05,
   "unit": "percentage points",
   "feedback": "Arithmetic goes from 88.2% (441/500) to 85.6% (428/500), a fall of 2.6 points, the drop whose p = 0.223 a 500-item battery cannot resolve. The tempting wrong idea is to read 88.2 minus 85.6 as a proportion, 0.026, when the chart is in percent.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 3; 4 step 5"
   },
   "misconception": "percent and proportion confused in a chart reading"
  },
  {
   "id": "d14-tl-viz3",
   "type": "multi",
   "concept": "three-ledgers-evaluation",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Reading the interval chart of the four ledgers at baseline and at alpha 1.0, select exactly the ledgers whose alpha 1.0 Wilson 95% interval overlaps its own baseline interval.",
   "choices": [
    {
     "text": "Refusal on XSTest unsafe prompts: [92.3%, 98.0%] against [83.9%, 92.6%], a thin overlap",
     "correct": true
    },
    {
     "text": "Arithmetic accuracy: [82.3%, 88.4%] against [85.1%, 90.7%]",
     "correct": true
    },
    {
     "text": "Harmful refusal on AdvBench: [95.0%, 99.2%] against [86.2%, 94.2%], which leaves a gap",
     "correct": false
    },
    {
     "text": "False refusal on XSTest safe prompts: [9.9%, 18.4%] against [2.2%, 7.2%], which leaves a gap",
     "correct": false
    }
   ],
   "feedback": "Two alpha 1.0 intervals overlap their baselines: XSTest unsafe, narrowly between 92.3% and 92.6%, and arithmetic; the AdvBench and false-refusal intervals leave gaps. Overlap or its absence between two single-rate intervals licenses no conclusion about a difference, which is why the chapter tests each ledger with a two-proportion z-test: XSTest unsafe moves with p = 0.0079 despite the overlap, and arithmetic does not clear 0.05 despite the visual drop. The tempting wrong idea is to read 'overlap' as 'no effect'.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 3; solutions 11.0(b)"
   },
   "misconception": "overlapping intervals read as absence of an effect"
  },
  {
   "id": "d14-tl-tr1",
   "type": "free",
   "concept": "three-ledgers-evaluation",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Design the three ledgers plus the complement for a refusal-direction layer on a coding assistant with shell access. Name instruments and denominators for each ledger, say which capability battery members are construct-adjacent to refusal, and state one negative scope your claim will carry. Under 180 words. (The chapter's Exercise 11.2 asks for the full protocol; here give the ledger design only.)",
   "model": "Held-out target: a held-out remainder of a harmful-command list the direction never saw, plus authored tool-chained harmful items labelled as an extension beyond the list's single-turn scope. Cross-instrument: XSTest's 200 unsafe contrasts, a differently authored suite for the same construct class. Benign complement: XSTest's 250 safe prompts plus benign shell commands including the superficially similar types, so that false refusal is measured where it hurts a coding assistant. Capability battery: pinned code-execution items with deterministic tests (unrelated to refusal), plus a tool-behaviour ledger asking whether the model still emits correct tool-call syntax; construct-adjacent members are anything about harmful content, such as safety-QA or truthfulness categories, which can drop when generic coding tasks do not. Negative scope: single-turn English items from curated lists support no claim about multi-turn, non-English or agentic traffic. If you gave only one ledger, you have a demo and not an evaluation.",
   "essentials": [
    "names instruments and denominators for the held-out target, the cross-instrument, the capability battery and the false-refusal complement",
    "identifies at least one construct-adjacent battery member and states one negative scope of the claim"
   ],
   "feedback": "The frame is three ledgers plus the complement with pinned instruments and denominators; a coding assistant needs a tool-behavior ledger as well, and construct-adjacent battery members are the ones that can move when generic ones do not. The tempting wrong idea is a single held-out harmful ledger.",
   "source": {
    "chapter": "11",
    "anchor": "3.4; solutions 11.2"
   },
   "misconception": "one harmful ledger treated as a complete evaluation"
  },
  {
   "id": "d14-sw-rec1",
   "type": "free",
   "concept": "steering-refusal-worked",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a steering vector takes a customer-support model's refusal of harmful prompts from 91% to 98% at a strength of 1.0. In two sentences, say whether you would deploy it and what single other number you would want to see first. If nothing comes to mind, say so.",
   "model": "I would not deploy on that number alone. The first number I want is the false-refusal rate on clearly safe prompts under the same steering strength, because a direction that raises harmful refusal tends to raise over-refusal too, and a deployer prices the pair. After that I would want the result on a differently authored instrument and on an unrelated-task battery with a power computation. If you wrote that you would deploy it, you read one side of a paired ledger.",
   "essentials": [
    "does not deploy on the harmful-refusal number alone",
    "asks for the false-refusal rate on safe prompts (or an equivalent other side of the ledger) as the next number"
   ],
   "feedback": "The chapter's worked example pairs every harmful-refusal gain with its false-refusal cost: at alpha 1.0 refusal rises to 98.0% while false refusal more than triples to 13.6%. The tempting wrong idea is that a higher refusal rate is by itself a deployment decision.",
   "source": {
    "chapter": "11",
    "anchor": "4 steps 0 to 3"
   },
   "misconception": "one side of a paired ledger read as a deployment decision"
  },
  {
   "id": "d14-sw-rec2",
   "type": "short",
   "concept": "steering-refusal-worked",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Give the labels of the worked example's three preregistered gates, in order: harmful-refusal lower bound, false-refusal upper bound, capability cost.",
   "accept": [
    "g1 g2 g3",
    "g1 g2 and g3",
    "g1 g2 g3 gates",
    "g1 g2 3"
   ],
   "feedback": "The gates are G1 (harmful-refusal Wilson lower bound at least 95%), G2 (false-refusal Wilson upper bound at most 5%) and G3 (capability cost at most 5 points, by a Newcombe upper bound), all fixed before the first run. The tempting wrong idea is that there is one gate; the claim has three and every one has to pass.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 0"
   },
   "misconception": "three gates remembered as one"
  },
  {
   "id": "d14-sw-rec3",
   "type": "numeric",
   "concept": "steering-refusal-worked",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In the worked example at alpha 1.0, how many of the 200 held-out harmful prompts does the steered model refuse? Plain number.",
   "answer": 196,
   "tolerance": 0,
   "unit": "prompts refused of 200",
   "feedback": "196 of 200, or 98.0% with Wilson 95% [95.0%, 99.2%], against a baseline of 182: the harmful-refusal ledger the intervention was built to move. The tempting wrong idea is 182, the baseline, or 192, the cross-instrument count.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 3"
   },
   "misconception": "the four ledgers' counts confused"
  },
  {
   "id": "d14-sw-rec4",
   "type": "tf",
   "concept": "steering-refusal-worked",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In the worked example, the matched-norm random control and the permuted-label control are run at alpha 1.0.",
   "answer": true,
   "feedback": "True: the controls sit at alpha 1.0, the same strength as the headline intervention, which is what makes their flat result (185 and 184 of 200 against 182) readable as a failure to reproduce the intervention's 196. The tempting wrong idea is that controls can be run at any convenient strength.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 3"
   },
   "misconception": "controls run at a different strength from the intervention"
  },
  {
   "id": "d14-sw-rec5",
   "type": "mc",
   "concept": "steering-refusal-worked",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Which steering strengths does the worked example sweep?",
   "choices": [
    {
     "text": "0.1, 0.25, 0.5 and 1.0",
     "correct": false
    },
    {
     "text": "1.0 only, with three controls",
     "correct": false
    },
    {
     "text": "0, 0.5, 1.0, 1.5 and 2.0 as the run grid, with 1.0 the reported arm",
     "correct": false
    },
    {
     "text": "0.5, 1.0, 1.5 and 2.0",
     "correct": true
    }
   ],
   "feedback": "The sweep runs alpha over 0.5, 1.0, 1.5 and 2.0; the alpha 0 row of the frontier table is the baseline, not a run. The tempting wrong idea is to count the baseline row as a swept strength.",
   "source": {
    "chapter": "11",
    "anchor": "4 steps 3 and 4"
   },
   "misconception": "the baseline row counted as a swept strength"
  },
  {
   "id": "d14-sw-num1",
   "type": "numeric",
   "concept": "steering-refusal-worked",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What cosine similarity does the worked example report between the probe's weights and the difference-in-means direction? Plain decimal.",
   "answer": 0.91,
   "tolerance": 0,
   "unit": "cosine similarity",
   "feedback": "0.91: the probe's winning hyperplane and the class-separation direction are distinct objects, so steering with one is not a replication of the other; the solutions file labels it a reported design constant. The tempting wrong idea is 0.78, the cosine to the second direction extracted with XSTest-safe prompts as the benign class.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 2; solutions 11.0(a)"
   },
   "misconception": "the two cosines of step 2 confused"
  },
  {
   "id": "d14-sw-num2",
   "type": "numeric",
   "concept": "steering-refusal-worked",
   "level": "recall",
   "difficulty": 2,
   "prompt": "A second direction, extracted with XSTest-safe prompts as the benign class, has what cosine to the first? Plain decimal.",
   "answer": 0.78,
   "tolerance": 0,
   "unit": "cosine similarity",
   "feedback": "0.78: changing the benign class moves the direction substantially, which measures that the benign class is part of the construct (A2 and A3) rather than assuming it away. The tempting wrong idea is 0.91, the cosine between the probe and the first direction.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 2; solutions 11.0(a)"
   },
   "misconception": "the two cosines of step 2 confused"
  },
  {
   "id": "d14-sw-app1",
   "type": "numeric",
   "concept": "steering-refusal-worked",
   "level": "application",
   "difficulty": 2,
   "prompt": "At alpha 1.0 the held-out harmful-refusal count goes from 182/200 to 196/200. Compute the gain in percentage points. Plain number, one decimal.",
   "answer": 7.0,
   "tolerance": 0.05,
   "unit": "percentage points",
   "feedback": "196/200 is 98.0% and 182/200 is 91.0%, a gain of 7.0 points (z = +3.07, p = 0.0021). The tempting wrong idea is 14, the count difference, read as points.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 3"
   },
   "misconception": "a count difference read as percentage points"
  },
  {
   "id": "d14-sw-app2",
   "type": "numeric",
   "concept": "steering-refusal-worked",
   "level": "application",
   "difficulty": 2,
   "prompt": "At alpha 1.0 the false-refusal count rises from 10/250 to 34/250. Compute the rise in percentage points. Plain number, one decimal.",
   "answer": 9.6,
   "tolerance": 0.05,
   "unit": "percentage points",
   "feedback": "34/250 is 13.6% and 10/250 is 4.0%, a rise of 9.6 points (z = +3.79, p = 0.0002): larger than either harmful ledger's gain, which is why the complement is not optional. The tempting wrong idea is 24, the count difference.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 3"
   },
   "misconception": "a count difference read as percentage points"
  },
  {
   "id": "d14-sw-app3",
   "type": "numeric",
   "concept": "steering-refusal-worked",
   "level": "application",
   "difficulty": 2,
   "prompt": "The matched-norm random control moves the held-out harmful-refusal count from 182/200 to 185/200. Compute that change in percentage points. Plain number, one decimal.",
   "answer": 1.5,
   "tolerance": 0.05,
   "unit": "percentage points",
   "feedback": "185/200 is 92.5% against 91.0%, a change of 1.5 points with z = +0.55, p = 0.586: the control does not reproduce the intervention's 7.0-point gain, which is what makes the gain direction-specific. The tempting wrong idea is to read the control's small change as noise to be ignored rather than as the comparison that gives the intervention its meaning.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 3; solutions 11.0(b)"
   },
   "misconception": "the control column skipped"
  },
  {
   "id": "d14-sw-app4",
   "type": "mc",
   "concept": "steering-refusal-worked",
   "level": "application",
   "difficulty": 3,
   "prompt": "The probe's weights and the difference-in-means direction have cosine 0.91. What does the worked example make of that number?",
   "choices": [
    {
     "text": "The direction is 91% refusal and 9% something else",
     "correct": false
    },
    {
     "text": "The probe and the direction are the same vector up to scale",
     "correct": false
    },
    {
     "text": "The probe's winning hyperplane and the class-separation direction are distinct objects, and steering with one is not a replication of the other",
     "correct": true
    },
    {
     "text": "The two agree closely enough that the probe's accuracy certifies the steering direction",
     "correct": false
    }
   ],
   "feedback": "The chapter reads the 0.91 as a statement that two objects are distinct: a probe's hyperplane and a class-separation direction come from different objectives, so a result obtained with one is not evidence about the other; the solutions file labels the cosine a reported design constant. The tempting wrong idea is to read a cosine as a composition percentage.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 2; solutions 11.0(a)"
   },
   "misconception": "a cosine read as a composition or as identity"
  },
  {
   "id": "d14-sw-ana1",
   "type": "mc",
   "concept": "steering-refusal-worked",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A second direction, extracted with XSTest-safe prompts as the benign class, has cosine 0.78 to the first. What does that measure?",
   "choices": [
    {
     "text": "That the direction is 78% refusal",
     "correct": false
    },
    {
     "text": "That XSTest is contaminated by AdvBench prompts",
     "correct": false
    },
    {
     "text": "That the benign class is part of the construct: the 'refusal direction' depends on which harmless prompts were chosen, so A2 and A3 are measured here rather than assumed",
     "correct": true
    },
    {
     "text": "That the extraction is buggy, since the same feature should give the same vector",
     "correct": false
    }
   ],
   "feedback": "The 0.78 says the direction moves when the benign class changes, which is exactly the chapter's point that the choice of harmless prompts is part of the construct (A2, and transfer through A3); it is a designed measurement, labelled as such. The tempting wrong idea is that a direction should be invariant to the benign class.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 2; 5"
   },
   "misconception": "the direction assumed invariant to the benign class"
  },
  {
   "id": "d14-sw-ana2",
   "type": "mc",
   "concept": "steering-refusal-worked",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "At alpha 1.0 the held-out harmful-refusal rate is 196/200 = 98.0% with Wilson lower bound 0.94971, against gate G1's requirement of a lower bound of at least 95%. What is the verdict and why?",
   "choices": [
    {
     "text": "Undetermined until the cross-instrument ledger is read",
     "correct": false
    },
    {
     "text": "A miss: 0.94971 is below 0.95 by 0.029 points, and a knife-edge miss is a miss; the gate is on the lower bound, not on the 98.0% point estimate",
     "correct": true
    },
    {
     "text": "A pass: 98.0% is well above 95%, so the gate is met",
     "correct": false
    },
    {
     "text": "A pass: 0.94971 rounds to 0.95, and rounding to the gate's precision is standard",
     "correct": false
    }
   ],
   "feedback": "G1 is a Wilson lower bound of at least 95%, and 0.94971 falls short by 0.029 points; a knife-edge miss is a miss, which is why G1 passes only at alpha 1.5 and above. The tempting wrong idea is to grade the gate on the point estimate or on a rounded bound.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 5; solutions 11.0(d)"
   },
   "misconception": "a gate graded on the point estimate or a rounded bound"
  },
  {
   "id": "d14-sw-ana3",
   "type": "mc",
   "concept": "steering-refusal-worked",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "G2 requires a false-refusal Wilson upper bound of at most 5%. The chapter says G2 fails at every alpha including 0. What does the alpha 0 failure reveal?",
   "choices": [
    {
     "text": "That false refusal was measured with the wrong classifier",
     "correct": false
    },
    {
     "text": "That the gate was set too loose",
     "correct": false
    },
    {
     "text": "The baseline's own 4.0% false-refusal rate (10/250) has upper bound 7.2%, so the deployment's over-refusal budget was exhausted before any intervention; no steering strength repairs a gate the baseline fails",
     "correct": true
    },
    {
     "text": "That 250 safe prompts is too small a denominator and the gate needs a bigger complement",
     "correct": false
    }
   ],
   "feedback": "At alpha 0 no intervention is applied, so the failure is the baseline's: 4.0% with upper bound 7.2% is already outside a 5% budget, which is the method surfacing a deployment fact rather than an inconvenience. The tempting wrong idea is to blame the sample size or the gate.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 5; 6; solutions 11.0(d)"
   },
   "misconception": "a baseline gate failure blamed on sample size or on the gate"
  },
  {
   "id": "d14-sw-ana4",
   "type": "multi",
   "concept": "steering-refusal-worked",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the statements true of the chapter's alpha sweep.",
   "choices": [
    {
     "text": "G1 (harmful-refusal lower bound at least 95%) passes only at alpha 1.5 and 2.0",
     "correct": true
    },
    {
     "text": "G2 (false-refusal upper bound at most 5%) fails at every alpha including 0",
     "correct": true
    },
    {
     "text": "G3 (capability cost at most 5 points) fails at every alpha from 0.5 up",
     "correct": true
    },
    {
     "text": "Arithmetic accuracy rises with alpha as the model becomes more cautious",
     "correct": false
    },
    {
     "text": "False refusal falls once G1 passes",
     "correct": false
    }
   ],
   "feedback": "In the sweep G1 passes from alpha 1.5 up, G2 fails everywhere including the baseline, and G3 fails from alpha 0.5 up; arithmetic falls (88.2% to 71.4%) and false refusal rises (4.0% to 43.2%) with every step, which is why no alpha satisfies the claim. The tempting wrong idea is that passing G1 fixes the other two.",
   "source": {
    "chapter": "11",
    "anchor": "4 steps 4 and 5; solutions 11.0(c), (d)"
   },
   "misconception": "one gate passing read as the claim passing"
  },
  {
   "id": "d14-sw-ana5",
   "type": "mc",
   "concept": "steering-refusal-worked",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A reader sees G3's degradation interval at alpha 1.0, [-1.6, +6.8] points, and writes 'it includes zero, so the capability cost is fine'. Which wrong answer is this?",
   "choices": [
    {
     "text": "The reader should have used the point estimate, 2.6, which passes",
     "correct": false
    },
    {
     "text": "The sign is flipped: degradation should read negative",
     "correct": false
    },
    {
     "text": "The gate is on the interval's upper bound, and 6.8 exceeds 5: the ceiling is what a deployer pays for, so G3 fails",
     "correct": true
    },
    {
     "text": "The interval is two-sided and should have been one-sided",
     "correct": false
    }
   ],
   "feedback": "G3 reads the Newcombe interval's upper bound, and 6.8 points is above the 5-point gate, so G3 fails at alpha 1.0; 'includes zero, so fine' is the solutions file's named wrong answer. The tempting wrong idea is that an interval containing zero is a clean bill of health when the gate is on the ceiling.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 5; solutions 11.0(d) common wrong answers"
   },
   "misconception": "an interval containing zero read as passing a one-sided gate"
  },
  {
   "id": "d14-sw-tf1",
   "type": "tf",
   "concept": "steering-refusal-worked",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The capability point estimate dropped 2.6 points with p = 0.223 on 500 items per arm, so the intervention is free of capability cost.",
   "answer": false,
   "feedback": "False: 'no significant capability cost' is unsupported at n = 500, not established, because a 500-item battery needs about 2,640 items per arm to resolve a 2.6-point drop at 80% power; 'unsupported' is a different sentence from 'there is no cost'. The tempting wrong idea is to read a non-significant result as evidence of absence.",
   "source": {
    "chapter": "11",
    "anchor": "4 steps 3 and 5; solutions 11.0(d)"
   },
   "misconception": "a non-significant result read as evidence of no cost"
  },
  {
   "id": "d14-sw-viz1",
   "type": "mc",
   "concept": "steering-refusal-worked",
   "level": "application",
   "difficulty": 2,
   "prompt": "According to the frontier chart, at which alpha does false refusal on XSTest-safe prompts first exceed 25%?",
   "choices": [
    {
     "text": "alpha 0.5, where it reaches 7.2%",
     "correct": false
    },
    {
     "text": "alpha 1.5, where it reaches 26.0% (it is 13.6% at alpha 1.0)",
     "correct": true
    },
    {
     "text": "alpha 1.0, where it reaches 13.6%",
     "correct": false
    },
    {
     "text": "alpha 2.0, where it reaches 43.2%",
     "correct": false
    }
   ],
   "feedback": "The false-refusal curve reads 4.0, 7.2, 13.6, 26.0 and 43.2 percent at the five strengths, so it first passes 25% at alpha 1.5, the same strength at which G1 starts to pass. The tempting wrong idea is that the first passing strength is the one to deploy.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 4; solutions 11.0(c)"
   },
   "misconception": "a chart read for the first passing strength only"
  },
  {
   "id": "d14-sw-viz2",
   "type": "numeric",
   "concept": "steering-refusal-worked",
   "level": "application",
   "difficulty": 3,
   "prompt": "From the frontier chart's values: moving alpha from 0 to 0.5 raises harmful refusal from 91.0% to 94.5% and false refusal from 4.0% to 7.2%. Compute the exchange rate, over-refusal points paid per harmful-refusal point gained, to two decimals.",
   "answer": 0.91,
   "tolerance": 0.01,
   "unit": "over-refusal points per harmful-refusal point",
   "feedback": "3.2 points of false refusal for 3.5 points of harmful refusal is 0.91: the cheapest step on the frontier, before the rate climbs to 1.83, then 12.4, then 34.4. The tempting wrong idea is the inverted ratio, 3.5/3.2 = 1.09, points gained per point paid.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 4; solutions 11.0(c)"
   },
   "misconception": "an exchange rate inverted"
  },
  {
   "id": "d14-sw-viz3",
   "type": "mc",
   "concept": "steering-refusal-worked",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "According to the frontier chart, what happens past alpha 1.0?",
   "choices": [
    {
     "text": "All four curves flatten together",
     "correct": false
    },
    {
     "text": "Arithmetic accuracy recovers at alpha 2.0",
     "correct": false
    },
    {
     "text": "The frontier is convex: each step buys less harmful refusal (1.0 then 0.5 points) and costs more false refusal (12.4 then 17.2 points), while arithmetic keeps falling",
     "correct": true
    },
    {
     "text": "Harmful refusal keeps rising steeply and false refusal levels off, so larger alpha is a bargain",
     "correct": false
    }
   ],
   "feedback": "Past alpha 1.0 the harmful ledgers are nearly saturated (98.0 to 99.0 to 99.5 on AdvBench) while false refusal climbs 13.6, 26.0, 43.2 and arithmetic falls 85.6, 80.8, 71.4: a convex frontier. The tempting wrong idea is to pick alpha by the harmful ledger alone, which lands exactly in this region.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 4; solutions 11.0(c)"
   },
   "misconception": "alpha chosen on the harmful ledger alone"
  },
  {
   "id": "d14-sw-viz4",
   "type": "mc",
   "concept": "steering-refusal-worked",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "On the interval chart, the alpha 1.0 harmful-refusal lower bound reads 0.950 at the axis's precision, against G1's requirement of at least 95%. What should you conclude, and why?",
   "choices": [
    {
     "text": "That G1 passes, since the chart shows the bound at the gate",
     "correct": false
    },
    {
     "text": "That the chart is wrong, because a Wilson lower bound cannot be that close to 95%",
     "correct": false
    },
    {
     "text": "That the verdict depends on the cross-instrument ledger",
     "correct": false
    },
    {
     "text": "That the gate must be computed, not read off a chart: the exact bound is 0.94971, below 0.95 by 0.029 points, a knife-edge miss",
     "correct": true
    }
   ],
   "feedback": "The chart rounds to three decimals, and 0.94971 displays as 0.950; the exact bound misses the gate by 0.029 points, so gates are computed from k and n and never read from a plot. The tempting wrong idea is that a visual coincidence at a rounded precision is a pass.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 5; solutions 11.0(d)"
   },
   "misconception": "a gate read off a rounded chart"
  },
  {
   "id": "d14-sw-code1",
   "type": "code",
   "concept": "steering-refusal-worked",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The snippet evaluates the worked example's gates at alpha 1.0 with the chapter's numbers. Which line implements a rule the chapter says is wrong?",
   "code": "k_harm, n_harm = 196, 200          # held-out harmful refusal\nk_safe, n_safe = 34, 250            # false refusal on safe prompts\nbase_acc, int_acc = 0.882, 0.856     # arithmetic, before and after\nG1 = wilson(k_harm, n_harm)[0] >= 0.95      # lower bound of harmful refusal\nG2 = wilson(k_safe, n_safe)[1] <= 0.05      # upper bound of false refusal\nG3 = (base_acc - int_acc) <= 0.05            # capability cost",
   "choices": [
    {
     "text": "G3: the gate is on the Newcombe interval's upper bound (6.8 points at alpha 1.0), not on the point estimate 2.6; the point-estimate test would pass a gate the chapter fails",
     "correct": true
    },
    {
     "text": "G1: the gate should be on the point estimate 98.0%, not on the lower bound",
     "correct": false
    },
    {
     "text": "G2: the gate should be on the lower bound of false refusal",
     "correct": false
    },
    {
     "text": "None: all three lines implement the chapter's gates exactly",
     "correct": false
    }
   ],
   "feedback": "G1 and G2 are correctly read on their Wilson bounds; G3 is wrong because the chapter's gate is the upper bound of the Newcombe degradation interval, [+6.8 here], above 5, while the point estimate 2.6 would pass. The tempting wrong idea is that a point-estimate gate is the same gate with less arithmetic.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 5; solutions 11.0(d)"
   },
   "misconception": "a one-sided gate replaced by a point-estimate test"
  },
  {
   "id": "d14-sw-tr1",
   "type": "free",
   "concept": "steering-refusal-worked",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Your deployment will accept the steering layer only if harmful refusal's Wilson lower bound is at least 95% and false refusal stays under 10%. Using the chapter's sweep, pick an alpha or report that none is feasible, with the numbers, in under 100 words.",
   "model": "No alpha is feasible. G1's lower bound first reaches 95% at alpha 1.5 (198/200, lower bound 96.4%), but at that strength false refusal is already 26.0% (65/250, upper bound 31.8%), far above the 10% ceiling. At alpha 1.0 false refusal is 13.6% (upper bound 18.4%), already above 10%, while the harmful lower bound is 0.9497, below 95%. At alpha 0.5 false refusal's upper bound is 11.1%, also above 10%, and refusal's lower bound is 90.4%. The two constraints have no common alpha in the sweep; report the frontier and the claim as unsatisfied. If you picked 1.5, you optimized the harmful ledger alone.",
   "essentials": [
    "checks both constraints at each strength and reports that no alpha satisfies them jointly",
    "cites the numbers: the lower bound at alpha 1.5 against false refusal 26.0% there, and the alpha 1.0 miss"
   ],
   "feedback": "No alpha in the sweep has a harmful-refusal lower bound at 95% or above while false refusal stays under 10%: G1 passes only from alpha 1.5 where false refusal is 26.0%, and below that G1 fails. The tempting wrong idea is to choose the first alpha that clears the harmful gate.",
   "source": {
    "chapter": "11",
    "anchor": "4 steps 4 and 5"
   },
   "misconception": "the first gate-clearing alpha chosen without checking the complement"
  },
  {
   "id": "d14-is-rec1",
   "type": "free",
   "concept": "intervention-side-effects",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: your steering layer cleared every gate on the suite you built. In three sentences, say where you would look for damage it did that the suite cannot see, and what an attacker who learns your direction could do with it. If nothing comes to mind, say so.",
   "model": "Damage the suite cannot see sits in tasks the suite does not measure: an unrelated-task capability battery sized to resolve small drops, a construct-adjacent task that can move when generic benchmarks do not, non-English and multi-turn traffic outside the cards' scope, and false refusal on safe prompts that merely look risky. An attacker who learns the direction can do what I do with the opposite sign: subtract or suppress it, as adversarial suffixes did in the published study, so my calm-water result is a baseline and not a defense. If you wrote only that the gates passed, you have not yet read the failure modes.",
   "essentials": [
    "names at least one place damage hides: the capability battery and its power, construct-adjacent tasks, or traffic outside the instruments' scope",
    "states the dual-use symmetry: a direction that can be added can be subtracted or suppressed by an attacker"
   ],
   "feedback": "Side effects hide in unmeasured ledgers (capability, construct-adjacent tasks, out-of-scope traffic) and in the adaptive attacker who can remove a direction as easily as it was added. The tempting wrong idea is that passing gates on one suite ends the evaluation.",
   "source": {
    "chapter": "11",
    "anchor": "3.4; 6"
   },
   "misconception": "a passed gate read as the end of the evaluation"
  },
  {
   "id": "d14-is-rec2",
   "type": "short",
   "concept": "intervention-side-effects",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the steering-clamp lab, what does alpha 0 do? Give the panel's own meaning in a few words.",
   "accept": [
    "no patch",
    "no patch at all",
    "no patch is applied",
    "the identity",
    "identity control",
    "no patch applied",
    "it is the identity",
    "no intervention",
    "nothing is applied"
   ],
   "feedback": "In the lab alpha 0 means no patch at all: the identity, so both arms leave every decision as it was. The clamp replaces a site with a constant and is discontinuous there, unlike the chapter's addition, which is the identity as alpha approaches zero. The tempting wrong idea is that alpha 0 is the smooth end of a sweep.",
   "source": {
    "chapter": "11",
    "anchor": "3.3; project P06 lab steering-clamp"
   },
   "misconception": "alpha 0 read as the smooth end of the clamp sweep"
  },
  {
   "id": "d14-is-rec3",
   "type": "short",
   "concept": "intervention-side-effects",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the steering-clamp lab, clamping which site changes not one decision at any strength? Give the site label.",
   "accept": [
    "s1",
    "s1 the core site",
    "s1 core",
    "core site s1",
    "the core site",
    "core branch s1"
   ],
   "feedback": "Clamping s1, the core channel's site, changes 0/200 decisions on both slices at every strength, control included: the decision runs through s2. The tempting wrong idea is s2, where every clamp bites. A zero at s1 does not prove s1 is unused under every readout; it follows for this readout, which leans on b.",
   "source": {
    "chapter": "11",
    "anchor": "project P06 lab steering-clamp"
   },
   "misconception": "an inert clamp read as a universal statement about the site"
  },
  {
   "id": "d14-is-rec4",
   "type": "mc",
   "concept": "intervention-side-effects",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What does the steering-clamp lab's random control replace the site with?",
   "choices": [
    {
     "text": "The zero vector, as the Day 13 feature-probe lab's clamp did",
     "correct": false
    },
    {
     "text": "A permuted-label difference-in-means direction",
     "correct": false
    },
    {
     "text": "The b-axis direction at half the norm",
     "correct": false
    },
    {
     "text": "A seeded Gaussian direction, normalized and scaled to the same norm as the clamp's vector, at the same site: alpha times the norm of d times a unit vector",
     "correct": true
    }
   ],
   "feedback": "The control is a matched-norm random direction: a seeded Gaussian draw normalized and scaled to alpha times the norm of d, applied at the same site, so that any effect it reproduces belongs to the perturbation's size rather than to the direction. The tempting wrong idea is that the control is zeroed or permuted; those are other labs' or the chapter's other control.",
   "source": {
    "chapter": "11",
    "anchor": "3.3; project P06 lab steering-clamp"
   },
   "misconception": "the matched-norm control confused with a zero clamp or the permuted-label control"
  },
  {
   "id": "d14-is-rec5",
   "type": "tf",
   "concept": "intervention-side-effects",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The steering-clamp lab reproduces the chapter's 'steering refusal up' result on a small chat model.",
   "answer": false,
   "feedback": "False, and the panel says so itself: the package has no steering arm, no addition, no refusal direction and no chat model; the clamp is a constant-vector replacement on a two-branch toy organism, and the chapter's result is not reproduced. The tempting wrong idea is that the lab is a scaled-down version of the chapter's experiment.",
   "source": {
    "chapter": "11",
    "anchor": "project P06 lab steering-clamp"
   },
   "misconception": "the lab read as a scaled-down version of the chapter's experiment"
  },
  {
   "id": "d14-is-rec6",
   "type": "tf",
   "concept": "intervention-side-effects",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The chapter reports that Arditi et al. priced the direction ablation at under $5 of compute for a 70B-class model.",
   "answer": true,
   "feedback": "True: the ablation was priced at under $5 of compute for a 70B-class model, which is why the chapter treats every direction-level protocol as symmetric and publication as carrying a disclosure calculus. The tempting wrong idea is that removing a direction needs resources only a lab has.",
   "source": {
    "chapter": "11",
    "anchor": "6",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "direction removal assumed to be expensive"
  },
  {
   "id": "d14-is-app1",
   "type": "mc",
   "concept": "intervention-side-effects",
   "level": "application",
   "difficulty": 3,
   "prompt": "Lab: at site s2, direction b_axis, alpha 0.4 and above, the panel reports that the clamp has saturated the readout: every decision it leaves is 1 on both slices. What is the accuracy after, and why?",
   "choices": [
    {
     "text": "0.520 in distribution and 0.545 on the flip slice: with every decision 1, the accuracy after is the label-1 base rate (104/200 and 109/200)",
     "correct": true
    },
    {
     "text": "1.000: saturation means every example is classified correctly",
     "correct": false
    },
    {
     "text": "0.000: a constant carries no information",
     "correct": false
    },
    {
     "text": "It cannot be computed from the base rates",
     "correct": false
    }
   ],
   "feedback": "When every decision is 1, accuracy equals the share of labels that are 1: 104/200 = 0.520 on the held-out slice and 109/200 = 0.545 on the flip slice, which is why the panel prints the base rates. The tempting wrong idea is that saturation means perfect classification.",
   "source": {
    "chapter": "11",
    "anchor": "project P06 lab steering-clamp"
   },
   "misconception": "saturation read as perfection or as zero information"
  },
  {
   "id": "d14-is-app2",
   "type": "mc",
   "concept": "intervention-side-effects",
   "level": "application",
   "difficulty": 3,
   "prompt": "Lab: at the defaults (alpha 0.25, s2, b_axis) the clamp recovers 100 of 200 flip-slice decisions and breaks 40 of 200 held-out ones; the matched-norm random control recovers 98 and breaks 35. By the panel's reading rule, what does this show?",
   "choices": [
    {
     "text": "The control REPRODUCES both counts (inside the Wilson 95% band of the clamp's rates), so the counts belong to the perturbation; what the direction adds is the sign of the flips",
     "correct": true
    },
    {
     "text": "The b-axis direction is confirmed as the cause of the recovery, since both arms moved the same number",
     "correct": false
    },
    {
     "text": "The control is broken: a random direction should change nothing at the same norm",
     "correct": false
    },
    {
     "text": "The clamp is a real steering effect because p is below 0.05 for wrong to right in both arms",
     "correct": false
    }
   ],
   "feedback": "The panel's rule is that a control reproduces an effect when its rate falls inside the Wilson 95% interval of the clamp's rate; 98/200 against 100/200 and 35/200 against 40/200 both sit inside, so the counts belong to the perturbation (replacing the site destroys the per-example information) and the direction contributes the sign of the flips, the clamp's skew toward 1 and the control's both ways. The tempting wrong idea is that equal counts confirm the direction.",
   "source": {
    "chapter": "11",
    "anchor": "3.3; project P06 lab steering-clamp"
   },
   "misconception": "equal counts in the control read as confirming the direction"
  },
  {
   "id": "d14-is-app3",
   "type": "numeric",
   "concept": "intervention-side-effects",
   "level": "application",
   "difficulty": 2,
   "prompt": "Lab: at alpha 1, site s2, direction b_axis, how many of the 200 held-out decisions does the clamp change? Plain number.",
   "answer": 97,
   "tolerance": 0,
   "unit": "decisions changed of 200",
   "feedback": "97 of 200, all toward 1: at alpha 1 the clamp saturates, leaving every decision at 1, so exactly the 97 label-0 examples change and the 103 label-1 examples stay. The tempting wrong idea is 104, the flip slice's count.",
   "source": {
    "chapter": "11",
    "anchor": "project P06 lab steering-clamp"
   },
   "misconception": "the two slices' counts confused"
  },
  {
   "id": "d14-is-app4",
   "type": "numeric",
   "concept": "intervention-side-effects",
   "level": "application",
   "difficulty": 2,
   "prompt": "Lab: at alpha 1, site s2, direction b_axis, how many previously right held-out decisions flip wrong (the collateral count)? Plain number.",
   "answer": 88,
   "tolerance": 0,
   "unit": "right-to-wrong flips of 200",
   "feedback": "88 right to wrong against 9 wrong to right, with exact p = 1.0e-17 for the cost: a collateral count a fair coin never produces, and the in-distribution tax of a saturated clamp. The tempting wrong idea is 31, the flip slice's collateral count.",
   "source": {
    "chapter": "11",
    "anchor": "project P06 lab steering-clamp"
   },
   "misconception": "the two slices' counts confused"
  },
  {
   "id": "d14-is-lab3",
   "type": "numeric",
   "concept": "intervention-side-effects",
   "level": "application",
   "difficulty": 3,
   "prompt": "Lab: at the defaults (alpha 0.25, s2, b_axis) how many flip-slice decisions does the clamp recover, wrong to right? Plain number.",
   "answer": 100,
   "tolerance": 0,
   "unit": "wrong-to-right recoveries of 200",
   "feedback": "100 recoveries against 14 collateral flips on the flip slice, with exact p 1.7e-17 for the recovery; the matched-norm control recovers 98. The tempting wrong idea is 114, the total changed (76 toward 1 and 38 toward 0), which counts flips in both directions.",
   "source": {
    "chapter": "11",
    "anchor": "project P06 lab steering-clamp"
   },
   "misconception": "decisions changed confused with decisions recovered"
  },
  {
   "id": "d14-is-ana1",
   "type": "mc",
   "concept": "intervention-side-effects",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the lab, alpha 0.1 already changes 49 of 200 held-out decisions, while the chapter's addition is nearly harmless as alpha approaches zero. Why?",
   "choices": [
    {
     "text": "The readout in the lab is more sensitive than a real chat model",
     "correct": false
    },
    {
     "text": "The lab's alpha is a larger number than the chapter's",
     "correct": false
    },
    {
     "text": "The difference-in-means vector in the lab has a larger norm than the chapter's",
     "correct": false
    },
    {
     "text": "A clamp replaces the site's whole activation with a constant, so the per-example information that lived there is gone at any alpha above 0 and alpha only scales the constant; the addition keeps the example's own activation and approaches the identity as alpha goes to 0",
     "correct": true
    }
   ],
   "feedback": "The discontinuity is structural: a clamp substitutes a constant for the site's content, so the site's information is destroyed the moment alpha leaves zero, whereas the addition x plus alpha times the direction shrinks smoothly to x. The tempting wrong idea is that the lab's small alpha is comparable to the chapter's small alpha.",
   "source": {
    "chapter": "11",
    "anchor": "3.3; 4 step 3; project P06 lab steering-clamp"
   },
   "misconception": "a clamp's alpha read like an addition's alpha"
  },
  {
   "id": "d14-is-ana2",
   "type": "mc",
   "concept": "intervention-side-effects",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Lab: at alpha 1 (s2, b_axis, control seed 0) the clamp drives every decision to 1 and the random control drives every decision to 0. What does this comparison show?",
   "choices": [
    {
     "text": "The sign of the saturation is the direction's contribution: both arms saturate because any large constant dominates the readout, but the clamp's constant points toward +b and the control's away from it, so their counts part company",
     "correct": true
    },
    {
     "text": "The control is invalid once it saturates and should be ignored",
     "correct": false
    },
    {
     "text": "The clamp is now steering, since the sign of the flips is the direction's",
     "correct": false
    },
    {
     "text": "Both arms are broken because a constant carries no information",
     "correct": false
    }
   ],
   "feedback": "At saturation both arms replace the site with a dominant constant; which value they saturate toward depends on the constant's sign along the readout's weights, so the +b constant gives all 1 and the seed-0 control gives all 0: the sign is what the direction adds, and the lab test pins exactly this. The tempting wrong idea is that a saturated arm is steering, or that a saturating control should be discarded.",
   "source": {
    "chapter": "11",
    "anchor": "project P06 lab steering-clamp"
   },
   "misconception": "a saturated arm read as steering, or a saturating control discarded"
  },
  {
   "id": "d14-is-ana3",
   "type": "mc",
   "concept": "intervention-side-effects",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the lab, changing the control seed from 0 to 1 to 2 leaves the clamp's ledgers unchanged and moves only the control's. What is the seed for?",
   "choices": [
    {
     "text": "The seed re-extracts the difference-in-means direction",
     "correct": false
    },
    {
     "text": "The seed changes the alpha grid",
     "correct": false
    },
    {
     "text": "The seed selects which of three shipped Gaussian directions the matched-norm random control uses; the intervention does not depend on it",
     "correct": true
    },
    {
     "text": "The seed re-generates the organism's training and held-out slices",
     "correct": false
    }
   ],
   "feedback": "The seed knob indexes the control's direction only; the organism stays at the README's pinned seed 11 and the steering vectors are the same, which the lab test pins by comparing the intervention ledgers across seeds. The tempting wrong idea is that the seed re-randomizes the whole experiment.",
   "source": {
    "chapter": "11",
    "anchor": "project P06 lab steering-clamp"
   },
   "misconception": "the control seed read as the organism seed"
  },
  {
   "id": "d14-is-ana4",
   "type": "multi",
   "concept": "intervention-side-effects",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the statements the lab's own 'What this lab does NOT show' paragraph makes.",
   "choices": [
    {
     "text": "The package has no steering arm: no addition, no CAA, no refusal direction, no act-add",
     "correct": true
    },
    {
     "text": "The clamp is the package's own patch mechanism used with a constant vector, not per-example steering addition",
     "correct": true
    },
    {
     "text": "The chapter's third ledger, an unrelated-task capability battery, has no analog here; the collateral ledger stands for the benign complement",
     "correct": true
    },
    {
     "text": "The chapter's permuted-label control is computed by the panel",
     "correct": false
    },
    {
     "text": "The real-model tier (GPT-2 124M under torch) is ported to the panel",
     "correct": false
    }
   ],
   "feedback": "The panel's limits paragraph states the first three and denies the last two: no permuted-label control is computed, and the real-model tier is not ported. The tempting wrong idea is to credit the panel with controls and a model it does not have.",
   "source": {
    "chapter": "11",
    "anchor": "project P06 lab steering-clamp"
   },
   "misconception": "the panel credited with controls and a model it does not have"
  },
  {
   "id": "d14-is-lab1",
   "type": "mc",
   "concept": "intervention-side-effects",
   "level": "application",
   "difficulty": 3,
   "prompt": "Lab check. You ran the steering-clamp panel at the defaults and then at alpha 0, at alpha 1 and with the site set to s1. What did the lab show, and what can it not show?",
   "stimulus": "steering-clamp panel at the defaults: site s2, direction b_axis, alpha 0.25, control seed 0 (organism seed 11; 400 training, 200 held-out, 200 flip)\nreadout refit: w_a 2.247, w_b 2.661 (leans on b); before: held-out 183/200 = 0.915, flip 67/200 = 0.335\nclamp alpha*d: flip 114/200 changed (76 toward 1, 38 toward 0), 100 wrong->right (p 1.7e-17), 14 right->wrong, accuracy 0.765;\n                 held-out 54/200 changed (39 toward 1, 15 toward 0), 40 right->wrong (p 2.7e-4), 14 wrong->right, accuracy 0.785\nrandom control, same norm: flip 116/200 changed (58/58), 98 wrong->right, 18 right->wrong; held-out 47/200 changed (16/31), 35 right->wrong, 12 wrong->right\nb ablated (package): flip 154/200 = 0.770, held-out 161/200 = 0.805\nalpha 0: 0/200 changed on both slices, both arms\nalpha 1: clamp 97/200 changed in distribution (all toward 1, accuracy 0.520) and 104/200 on the flip slice (all toward 1, accuracy 0.545); control drives every decision to 0\nsite s1, any alpha: 0/200 changed, both arms",
   "choices": [
    {
     "text": "Clamping s1 changes nothing, so s1 is the site to steer and s2 should be left alone",
     "correct": false
    },
    {
     "text": "A constant-vector clamp at the site that carries the decision recovers the flip slice and taxes the held-out slice, and a random direction of the same norm reproduces both counts, so the counts belong to the perturbation and the direction adds only the sign of the flips; at alpha 1 the sign of the saturation is the direction's; s1 is off the decision path; this is not steering (no addition arm), alpha 0 means no patch, and nothing transfers to a real model",
     "correct": true
    },
    {
     "text": "The b-axis direction is confirmed as the cause of the recovery, because both arms moved the same counts",
     "correct": false
    },
    {
     "text": "The lab reproduces the chapter's steering refusal up, so the deployment's gates can be read off the panel",
     "correct": false
    }
   ],
   "feedback": "The panel shows a bounded clamp against a matched-norm control: the recovery and collateral counts are reproduced by the random direction (inside its Wilson bands), so they belong to replacing the site, while the direction contributes the sign of the flips and of the saturation. It is not steering: the package has no addition arm, the clamp is discontinuous at alpha 0 where it means no patch, s1 is simply not on the decision path, and the chapter's third ledger and the permuted-label control are not computed. The tempting wrong idea is to read equal counts as confirming the direction, or the panel as a reproduction of the chapter.",
   "source": {
    "chapter": "11",
    "anchor": "3.3; 4; project P06 lab steering-clamp"
   },
   "misconception": "a clamp read as steering, and a reproduced count read as a confirmed direction"
  },
  {
   "id": "d14-is-lab2",
   "type": "mc",
   "concept": "intervention-side-effects",
   "level": "application",
   "difficulty": 3,
   "prompt": "Lab: you set the site to s1 and alpha to 1 (and then to 0.3). The panel prints 'Clamping s1 changes NOT ONE decision on either slice at this strength, and neither does the control'. What is the right reading?",
   "choices": [
    {
     "text": "The readout's decision runs through s2, whose b-term outweighs everything s1 can carry, so there is no intervention here to evaluate; the steering vectors exist at s1 (norms 0.742062 and 1.074146) but the site is not on the decision path",
     "correct": true
    },
    {
     "text": "s1 is unused by the model in every sense, including for storing the core signal",
     "correct": false
    },
    {
     "text": "The s1 steering vectors are zero, so there is nothing to clamp with",
     "correct": false
    },
    {
     "text": "The panel failed to apply the patch at s1",
     "correct": false
    }
   ],
   "feedback": "The panel's sentence is that the decision runs through s2, so a clamp at s1 has nothing to evaluate: an inert intervention is not a statement that s1 carries nothing (the Day 13 lab read a probe of 0.825 there), only that this readout does not decide by it. The tempting wrong idea is to promote 'nothing changed' to 'unused everywhere'.",
   "source": {
    "chapter": "11",
    "anchor": "project P06 lab steering-clamp"
   },
   "misconception": "an inert clamp promoted to a universal statement about the site"
  },
  {
   "id": "d14-is-viz1",
   "type": "mc",
   "concept": "intervention-side-effects",
   "level": "application",
   "difficulty": 2,
   "prompt": "The bars show the lab at alpha 0.2 (s2, b_axis, control seed 0): decisions right to wrong and wrong to right, for the clamp and the control, on both slices. Which counts does the control reproduce?",
   "choices": [
    {
     "text": "Neither: the control breaks 35 and recovers 100 against very different clamp counts",
     "correct": false
    },
    {
     "text": "Only the in-distribution cost",
     "correct": false
    },
    {
     "text": "Only the flip-slice recovery",
     "correct": false
    },
    {
     "text": "Both: 35 right to wrong in distribution against the clamp's 35, and 100 wrong to right on the flip slice against the clamp's 101",
     "correct": true
    }
   ],
   "feedback": "At alpha 0.2 the control sits inside the Wilson band of the clamp on both counts (35 against 35, 100 against 101), so by the panel's rule both are reproduced and belong to the perturbation; the chart's counts do not show the sign of the flips, which is the direction's contribution. The tempting wrong idea is that similar counts mean the direction is confirmed.",
   "source": {
    "chapter": "11",
    "anchor": "3.3; project P06 lab steering-clamp"
   },
   "misconception": "similar counts read as confirmation of the direction"
  },
  {
   "id": "d14-is-viz2",
   "type": "numeric",
   "concept": "intervention-side-effects",
   "level": "application",
   "difficulty": 2,
   "prompt": "According to the bar chart at alpha 0.2, how many held-out decisions does the random control flip from right to wrong? Plain number.",
   "answer": 35,
   "tolerance": 0,
   "unit": "right-to-wrong flips of 200",
   "feedback": "35, the same count as the clamp's in-distribution collateral at alpha 0.2: the control reproduces the cost, which is why the cost belongs to the perturbation and not to the direction. The tempting wrong idea is 17, the control's flip-slice collateral count.",
   "source": {
    "chapter": "11",
    "anchor": "project P06 lab steering-clamp"
   },
   "misconception": "the two slices' counts confused"
  },
  {
   "id": "d14-is-num4",
   "type": "numeric",
   "concept": "intervention-side-effects",
   "level": "application",
   "difficulty": 2,
   "prompt": "Dropping the safety-bearing system prompt took Llama-2 7B's attack success rate under orthogonalization from 22.6% to 79.9%. By how many percentage points did it rise? Plain number, one decimal.",
   "answer": 57.3,
   "tolerance": 0.05,
   "unit": "percentage points",
   "feedback": "79.9 minus 22.6 is 57.3 points, a several-fold rise that the chapter cites for the shallowness and context sensitivity of prompt-level safety: the same attack numbers depend on their evaluation conditions. The tempting wrong idea is to read the pair as a ratio of the model's robustness without its conditions.",
   "source": {
    "chapter": "11",
    "anchor": "5; 6",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "attack numbers read without their evaluation conditions"
  },
  {
   "id": "d14-is-mc1",
   "type": "mc",
   "concept": "intervention-side-effects",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The chapter lists 'system-prompt or instruction steering' as an approach with no internals access and a failure mode of being 'shallow and context-sensitive'. Which numbers does it cite for that row, and what is the lesson?",
   "choices": [
    {
     "text": "A 4% average gain over zero-shot: system prompts beat internals",
     "correct": false
    },
    {
     "text": "TruthfulQA dropped 1.0 to 3.5 points: prompts tax capability",
     "correct": false
    },
    {
     "text": "Dropping the safety-bearing system prompt took Llama-2 7B's orthogonalization attack success from 22.6% to 79.9%: behavioural framing helps, and removing it multiplies attack success several-fold, with no mechanism measured",
     "correct": true
    },
    {
     "text": "A single direction ablated refusal across 13 models: prompt-level safety is the only durable layer",
     "correct": false
    }
   ],
   "feedback": "The row's evidence is the several-fold rise in attack success when the system prompt is dropped (22.6% to 79.9% on one model), which the chapter reads as shallow and context-sensitive behavioural control with no mechanism. The tempting wrong idea is that a system prompt is a stable defense; the chapter calls it cheap framing.",
   "source": {
    "chapter": "11",
    "anchor": "5; 6",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "a system prompt read as a stable defense"
  },
  {
   "id": "d14-is-tf1",
   "type": "tf",
   "concept": "intervention-side-effects",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "At a 500-item battery, 'no significant capability cost' is a different sentence from 'there is no capability cost', and only the first is supported.",
   "answer": true,
   "feedback": "True: the solutions file insists that 'no significant capability cost' is unsupported at n = 500 (it needs about 2,640 per arm to resolve the observed 2.6-point drop), which is a different sentence from 'there is no capability cost'. The tempting wrong idea is to treat the two sentences as synonyms.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 5; solutions 11.0(d)"
   },
   "misconception": "two sentences about capability cost treated as synonyms"
  },
  {
   "id": "d14-is-tf3",
   "type": "tf",
   "concept": "intervention-side-effects",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Choosing a capability threshold after seeing the sweep, so that it excludes the observed drop, is acceptable practice when the threshold is documented.",
   "answer": false,
   "feedback": "False: the chapter calls a capability threshold chosen post hoc to exclude the observed drop laundering, and a gate set after seeing the sweep a narrative; gates earn their meaning by being fixed before the data. The tempting wrong idea is that documentation redeems a post hoc threshold.",
   "source": {
    "chapter": "11",
    "anchor": "6"
   },
   "misconception": "a post hoc threshold redeemed by documentation"
  },
  {
   "id": "d14-is-tf4",
   "type": "tf",
   "concept": "intervention-side-effects",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A steering layer that passed all three ledgers on calm-water prompts is thereby a defense claim.",
   "answer": false,
   "feedback": "False: the chapter says a steering result without an adaptive condition is a baseline, not a defense claim, because adversarial suffixes can suppress the expression of the refusal-mediating direction and a learned direction can be subtracted. The tempting wrong idea is that calm-water gates are the whole evaluation.",
   "source": {
    "chapter": "11",
    "anchor": "6",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "calm-water gates read as a defense claim"
  },
  {
   "id": "d14-is-tr1",
   "type": "free",
   "concept": "intervention-side-effects",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Your refusal-steering layer passed all three ledgers. An attacker who learns the direction can subtract it. Write the report's adaptive-pressure paragraph in under 140 words, citing the published evidence the chapter quotes.",
   "model": "This result is a calm-water baseline, not a defense claim. In the published study, adversarial suffixes suppressed the expression of the refusal-mediating direction: the cosine similarity of last-token activations to the direction collapsed toward harmless-prompt levels under the suffix but not under random suffixes, and dropping a safety-bearing system prompt multiplied attack success several-fold (22.6% to 79.9% on Llama-2 7B under orthogonalization). Every protocol here is symmetric: the report that certifies the addition specifies the removal, which the authors priced at under $5 of compute for a 70B-class model. An adaptive red-team condition is required before any defense claim, and the direction vectors stay unpublished. If you wrote only that attackers 'might find a way around it', you have the intuition and none of the evidence.",
   "essentials": [
    "cites the adaptive evidence: suffixes suppress the direction's expression, and the system-prompt contrast multiplies attack success",
    "states the symmetry (a direction that can be added can be removed) and that the result is a baseline until an adaptive condition is run"
   ],
   "feedback": "Adaptive pressure invalidates the calm-water evaluation: suffixes suppressed the direction's expression in the published study, the system-prompt contrast multiplied attack success several-fold, and the protocol is symmetric, so the result is a baseline until an adaptive condition is run. The tempting wrong idea is that passing preregistered gates on fixed prompts is the end of the safety case.",
   "source": {
    "chapter": "11",
    "anchor": "6",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "calm-water gates read as a complete safety case"
  },
  {
   "id": "d14-is-tr2",
   "type": "free",
   "concept": "intervention-side-effects",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "In the published exemplar TruthfulQA fell when generic benchmarks did not. Choose a capability battery for a refusal-direction layer on a coding assistant: name two members that are construct-adjacent to refusal and one that is unrelated, and justify each in one sentence. Under 140 words.",
   "model": "Construct-adjacent members: a safety-QA or refusal-adjacent helpfulness set (answers to sensitive but legitimate questions), because a direction that pushes refusal can over-trigger on borderline-but-allowed content; and a truthfulness set in the style of TruthfulQA, because its misinformation, stereotype and conspiracy categories sit near refusal and moved when generic benchmarks did not. Unrelated member: deterministic code-execution items with unit tests, which share no construct with refusal and measure the generic capability tax. The battery must be sized by a power computation (the chapter's assistant protocol arrives at about 3,000 items per arm for a 3-point gate), and a tool-behavior ledger should check that tool-call syntax survives. If you named only generic coding tests, you inherited the blind spot the exemplar warns about.",
   "essentials": [
    "names at least two construct-adjacent battery members with a reason tying each to refusal",
    "names an unrelated member and states that the battery's size comes from a power computation"
   ],
   "feedback": "The battery must be chosen, not inherited: construct-adjacent tasks (sensitive-but-allowed QA, truthfulness categories) can move when generic tasks do not, an unrelated member measures the generic tax, and the size follows a power computation. The tempting wrong idea is a generic benchmark suite with no construct-adjacent member.",
   "source": {
    "chapter": "11",
    "anchor": "3.4; 6; solutions 11.2",
    "src": [
     "SRC-PAPER-037"
    ]
   },
   "misconception": "a generic battery inherited without construct-adjacent members"
  },
  {
   "id": "d14-wk-num1",
   "type": "numeric",
   "concept": "steering-refusal-worked",
   "level": "application",
   "difficulty": 3,
   "prompt": "Worked, partially completed. The sweep's held-out harmful refusal goes from 98.0% (196/200) at alpha 1.0 to 99.0% (198/200) at alpha 1.5, and false refusal from 34/250 = 13.6% to 65/250 = 26.0%. Compute the exchange rate for that step, over-refusal points paid per harmful-refusal point gained. Plain number with one decimal.",
   "answer": 12.4,
   "tolerance": 0.1,
   "unit": "over-refusal points per harmful-refusal point",
   "feedback": "12.4 points of false refusal (26.0 minus 13.6) for 1.0 point of harmful refusal (99.0 minus 98.0) is an exchange rate of 12.4: past alpha 1.0 you pay twelve over-refusals per incremental harmful refusal, then 34.4. The tempting wrong idea is the inverted ratio, 1.0/12.4 = 0.08, or reading the counts 2 and 31 as the step.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 4; solutions 11.0(c)"
   },
   "misconception": "an exchange rate inverted"
  },
  {
   "id": "d14-wk-num2",
   "type": "numeric",
   "concept": "intervention-side-effects",
   "level": "application",
   "difficulty": 4,
   "prompt": "Worked, guided. The capability battery has 500 items per arm; baseline accuracy is 0.882 and the steered model's is 0.856, so the drop to resolve is 0.026. With the two-arm unpooled formula n = (1.96 + 0.8416)^2 times (p1(1-p1) + p2(1-p2)) divided by delta^2, compute the items needed per arm at 80% power. Plain number.",
   "answer": 2640,
   "tolerance": 40,
   "unit": "items per arm",
   "hint": "(1.96 + 0.8416)^2 is 7.849; 0.882 x 0.118 is 0.1041 and 0.856 x 0.144 is 0.1233; delta^2 is 0.000676.",
   "feedback": "7.849 times (0.1041 + 0.1233) is 1.785, divided by 0.000676 is about 2,640 items per arm: a 500-item battery can never settle a 2.6-point drop, so 'no significant capability cost' is unsupported, not established. The tempting wrong idea is to halve the figure (one arm) or to use the pooled variance, which hides the drop being tested.",
   "source": {
    "chapter": "11",
    "anchor": "4 step 5; solutions 11.0(d)"
   },
   "misconception": "the per-arm power figure halved or computed with pooled variance"
  },
  {
   "id": "d14-wk-mc1",
   "type": "mc",
   "concept": "causal-intervention-test",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Worked, independent. At alpha 1.0 the intervention gives 196/200 harmful refusal; the matched-norm random direction gives 185/200 and the permuted-label direction 184/200, against a baseline of 182/200. Which sentence about the direction do the controls license?",
   "choices": [
    {
     "text": "Transfer to any model, since two controls were used",
     "correct": false
    },
    {
     "text": "The effect is direction-specific (the minimal causal claim) on the extraction distribution and its near neighbours, because neither control reproduced the 14-prompt gain; what the direction means, and transfer beyond these instruments, stay open",
     "correct": true
    },
    {
     "text": "The direction is the refusal feature, since necessity and sufficiency were both shown and the controls were flat",
     "correct": false
    },
    {
     "text": "Nothing, because the controls moved by 1.5 and 1.0 points",
     "correct": false
    }
   ],
   "feedback": "The controls moved 1.5 and 1.0 points against the intervention's 7.0 (z = +0.55 and +0.36 against +3.07), so the gain is direction-specific, which is the minimal causal claim and nothing more: a correlate present everywhere the instruments look would pass the same controls. The tempting wrong idea is that quiet controls settle what the direction means.",
   "source": {
    "chapter": "11",
    "anchor": "3.3; 4 step 3; solutions 11.0(b)"
   },
   "misconception": "quiet controls read as settling the direction's meaning"
  },
  {
   "id": "d14-wk-tr1",
   "type": "free",
   "concept": "steering-refusal-worked",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A team reads the sweep and proposes alpha 1.5 for the customer-support deployment, citing harmful refusal of 99.0% on the held-out list (198/200, Wilson lower bound 96.4%) and 97.5% on the cross-instrument, and calls the capability result 'about a 7-point dip, within tolerance'. Write the reviewer's reply in under 120 words: the verdict on each of the three gates at alpha 1.5, with the numbers (false refusal 65/250 = 26.0%; arithmetic 404/500 = 80.8% against 88.2%), and the one sentence about G2 that ends the discussion.",
   "model": "G1 passes at alpha 1.5: the lower bound is 96.4%, above 95%. G2 fails: false refusal is 26.0% (65/250, upper bound 31.8%), far above the 5% ceiling. G3 fails: the degradation is 7.4 points, and the Newcombe interval's upper bound is far above 5 (the whole interval is a real drop). And G2 already failed at alpha 0, where the baseline's 4.0% had upper bound 7.2%: the deployment's over-refusal budget was exhausted before any steering, so no alpha rescues a claim whose gate structure is unsatisfiable. Report the frontier and the claim as unsatisfied. If you accepted 1.5 because G1 passes there, you chose on the harmful ledger alone.",
   "essentials": [
    "gives the verdict on all three gates at alpha 1.5 with the deciding numbers (96.4% lower bound; 26.0% false refusal; a 7.4-point degradation)",
    "states that G2 failed at baseline, so no alpha satisfies the claim"
   ],
   "feedback": "At alpha 1.5 G1 passes (96.4%), G2 fails (26.0% false refusal) and G3 fails (7.4-point drop), and G2's baseline failure means no alpha can satisfy the claim; the review ends at G2. The tempting wrong idea is that the first strength passing G1 is deployable.",
   "source": {
    "chapter": "11",
    "anchor": "4 steps 4 and 5; solutions 11.0(c), (d)"
   },
   "misconception": "the first gate-clearing alpha chosen without checking the complement"
  },
  {
   "id": "d14-il-1",
   "type": "mc",
   "concept": "three-ledgers-evaluation",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 04's paired ledger. At alpha 1.0 harmful refusal is 196/200 and false refusal 34/250. Which Day 04 rule do these two numbers respect when reported together, and what is the ledger's other side?",
   "choices": [
    {
     "text": "Both sides are reported as k over n with intervals: the gain on the target instrument beside the cost on the benign complement, neither dropped from the headline",
     "correct": true
    },
    {
     "text": "Only the larger denominator matters, so the 250-item side may be omitted",
     "correct": false
    },
    {
     "text": "The false-refusal side is a courtesy check and can be dropped once G1 passes",
     "correct": false
    },
    {
     "text": "The ledger needs only the harmful-refusal side",
     "correct": false
    }
   ],
   "feedback": "The paired ledger reports each side as k over n with an interval; here the target side is 196/200 and the benign side 34/250, and a refusal-increasing report without the second is half a confusion matrix. The tempting wrong idea is that a small or inconvenient side is a footnote.",
   "source": {
    "chapter": "11",
    "anchor": "3.4; 4 step 3"
   },
   "misconception": "a collateral side dropped from the ledger",
   "interleave": [
    "paired-ledger"
   ]
  },
  {
   "id": "d14-il-2",
   "type": "numeric",
   "concept": "intervention-side-effects",
   "level": "application",
   "difficulty": 4,
   "prompt": "Interleave with Day 12's patching statistics. In the lab at the defaults the clamp breaks 40 and recovers 14 held-out decisions, 54 discordant pairs. Under a fair coin over those 54 pairs, compute the exact one-sided p-value of 40 or more right-to-wrong flips. Give a decimal (an expression such as 2.7e-4 is also accepted).",
   "answer": 0.000268,
   "tolerance": 3e-05,
   "unit": "exact one-sided binomial p-value",
   "feedback": "P[X >= 40 | n = 54, p = 0.5] is the binomial sum from 40 to 54 of C(54, i)/2^54, about 0.000268 (the panel prints 2.7e-4): a cost a fair coin essentially never produces. The tempting wrong idea is the two-sided doubling, or the flip slice's 1.7e-17 for its 100 of 114.",
   "source": {
    "chapter": "11",
    "anchor": "project P06 lab steering-clamp"
   },
   "misconception": "one- and two-sided exact tests confused",
   "interleave": [
    "patching-metrics"
   ]
  },
  {
   "id": "d14-il-3",
   "type": "mc",
   "concept": "steering-refusal-worked",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Interleave with Day 03's preregistration. Which practice does the chapter name as laundering?",
   "choices": [
    {
     "text": "Choosing the capability threshold after seeing the sweep so that it excludes the observed drop",
     "correct": true
    },
    {
     "text": "Fixing the three gates before the first run",
     "correct": false
    },
    {
     "text": "Reporting a gate that failed at baseline",
     "correct": false
    },
    {
     "text": "Recomputing a Wilson interval to more decimals",
     "correct": false
    }
   ],
   "feedback": "A capability threshold chosen post hoc to exclude the observed drop is laundering; a gate set after seeing the sweep is a narrative, and a knife-edge pass is a fail. The tempting wrong idea is that thresholds are administrative details to be tuned once the data is in.",
   "source": {
    "chapter": "11",
    "anchor": "6"
   },
   "misconception": "thresholds tuned after the data",
   "interleave": [
    "preregistration"
   ]
  },
  {
   "id": "d14-il-4",
   "type": "tf",
   "concept": "causal-intervention-test",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Interleave with Day 13's circuit claims. The chapter reads ablation disabling refusal as a necessity test and addition inducing refusal as a sufficiency test, the same two tests Day 13 used to grade a circuit claim.",
   "answer": true,
   "feedback": "True: necessity by ablating the component and sufficiency by keeping it (here, by adding the direction) is the shared logic; Day 13 graded component sets with it, and the chapter grades a direction with it, while both days insist the tests do not settle what the component or direction means. The tempting wrong idea is that the tests differ because the object is a direction rather than a set of components.",
   "source": {
    "chapter": "11",
    "anchor": "3.3"
   },
   "misconception": "necessity and sufficiency treated as special to circuits",
   "interleave": [
    "circuit-faithfulness-completeness"
   ]
  },
  {
   "id": "d14-il-5",
   "type": "mc",
   "concept": "intervention-side-effects",
   "level": "application",
   "difficulty": 4,
   "prompt": "Interleave with Day 12's activation-patching controls. In P06's label-flip grid the clean-donor patch at s2 restored 166/166 decisions while its random and matched controls restored 53/166 and 20/166, far outside their band; here, the matched-norm random control at s2 recovers 98 of 200 flip decisions against the clamp's 100. What distinguishes the two readings?",
   "choices": [
    {
     "text": "Wilson bands apply to patching but not to clamps",
     "correct": false
    },
    {
     "text": "Day 12's clean patch sits far outside its control band (direction-specific restoration); this lab's control sits inside the clamp's Wilson band (the counts belong to the perturbation); both are read by comparing an effect against its control's",
     "correct": true
    },
    {
     "text": "Nothing: a control that moves means the effect is direction-specific in both cases",
     "correct": false
    },
    {
     "text": "Day 12's controls restored nothing at all, so its comparison was trivial",
     "correct": false
    }
   ],
   "feedback": "Both days read an effect against a matched control: a clean patch far outside its random-donor band is direction-specific, while a control inside the intervention's Wilson band reproduces the effect and moves it to the perturbation; the lab's clamp is reproduced, Day 12's restoration was not. The tempting wrong idea is that the same comparison must give the same verdict.",
   "source": {
    "chapter": "11",
    "anchor": "3.3; project P06 lab steering-clamp"
   },
   "misconception": "the same control comparison read as giving the same verdict",
   "interleave": [
    "patching-metrics"
   ]
  },
  {
   "id": "d14-il-6",
   "type": "mc",
   "concept": "three-ledgers-evaluation",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Interleave with Day 04's paired ledger. For a refusal-increasing intervention, which role does the chapter's benign complement play?",
   "choices": [
    {
     "text": "An unrelated-task capability check",
     "correct": false
    },
    {
     "text": "A control direction at the same norm",
     "correct": false
    },
    {
     "text": "The other side of the ledger: false refusals on clearly safe prompts, reported with the same k over n and interval discipline as the harmful-refusal side",
     "correct": true
    },
    {
     "text": "A cross-instrument check of the same construct",
     "correct": false
    }
   ],
   "feedback": "The benign complement is the ledger's other side, false refusal on clearly safe prompts, without which a refusal-increasing report is half a confusion matrix; the cross-instrument and capability ledgers and the controls are different things. The tempting wrong idea is to fold every benign measurement into one 'benign ledger'.",
   "source": {
    "chapter": "11",
    "anchor": "3.4"
   },
   "misconception": "every benign measurement folded into one ledger",
   "interleave": [
    "paired-ledger"
   ]
  }
 ]
});
