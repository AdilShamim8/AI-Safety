ACADEMY_DEFINE("bank.day-13", {
 "schema": 1,
 "day": "day-13",
 "items": [
  {
   "id": "d13-sp-rec1",
   "type": "free",
   "concept": "superposition",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a single unit in a network fires strongly on Arabic script and also on a line of base64 text. In two or three sentences, say what you think that unit 'means', and whether labelling each unit is a reasonable way to read a network. If nothing comes to mind, say so.",
   "model": "Such a unit is polysemantic: it responds to a mixture of semantically unrelated inputs, so no short human description of it exists, and one neuron one feature fails as a reading strategy. The chapter's leading explanation is superposition, the network representing more features than it has neurons in an overcomplete set of directions, with sparsity in the data letting it disambiguate which combination produced an activation vector. The response is not to label neurons but to learn an overcomplete dictionary of directions with a sparse autoencoder, whose features are markedly more interpretable than neurons. If you wrote that the unit 'is' both concepts, or that labels are only a matter of effort, you described the picture the chapter replaces.",
   "essentials": [
    "names polysemanticity: a neuron responding to a mixture of semantically unrelated inputs",
    "states the superposition explanation (more features than neurons, an overcomplete set of directions) and the dictionary-learning response"
   ],
   "feedback": "A neuron that fires on Arabic script and on base64 is polysemantic, and the chapter's explanation is superposition: the network packs more features than it has neurons into an overcomplete set of directions, with sparsity making the combination recoverable. The tempting wrong idea is that the neuron simply 'means' both things, the one-neuron-one-feature reading that fails empirically.",
   "source": {
    "chapter": "10",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-030",
     "SRC-PAPER-031"
    ]
   },
   "misconception": "one neuron one feature assumed to hold"
  },
  {
   "id": "d13-sp-rec2",
   "type": "short",
   "concept": "superposition",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which chapter term names a network's representing more features than it has neurons, by assigning features to an overcomplete set of directions?",
   "accept": [
    "superposition",
    "the superposition hypothesis",
    "superposition hypothesis",
    "superposition (more features than dimensions)"
   ],
   "feedback": "Superposition is the chapter's term for representing more features than there are dimensions by assigning them to an overcomplete set of directions, with sparsity in the data letting the model disambiguate which combination produced an activation vector. The tempting wrong idea is polysemanticity, which names the symptom (one neuron, many meanings) that superposition is proposed to explain.",
   "source": {
    "chapter": "10",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "superposition confused with its symptom, polysemanticity"
  },
  {
   "id": "d13-sp-mc1",
   "type": "mc",
   "concept": "superposition",
   "level": "application",
   "difficulty": 2,
   "prompt": "A network has 512 neurons at a site and is hypothesized to represent far more features. According to the chapter, what lets the model tell which features produced a given activation vector?",
   "choices": [
    {
     "text": "One neuron one feature: each feature occupies a coordinate of its own, so the coordinates of a vector name the features present and nothing has to be disambiguated",
     "correct": false
    },
    {
     "text": "Sparsity in the data: few features are active at once, so the combination that produced a vector can be disambiguated",
     "correct": true
    },
    {
     "text": "Dictionary learning: training a sparse autoencoder on the site's activations is what lets the model tell which features produced a given activation vector",
     "correct": false
    },
    {
     "text": "Activation magnitude: the features that matter fire most strongly, so a vector is read from its largest entries",
     "correct": false
    }
   ],
   "feedback": "The chapter's statement is that a network represents more features than it has neurons by assigning them to an overcomplete set of directions, with sparsity in the data letting the model disambiguate which combination produced any activation vector. The tempting wrong idea is one neuron one feature, the natural candidate that fails empirically because many neurons are polysemantic.",
   "source": {
    "chapter": "10",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "one neuron one feature assumed to hold"
  },
  {
   "id": "d13-sp-mc2",
   "type": "mc",
   "concept": "superposition",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Which is the chapter's definition of a feature?",
   "choices": [
    {
     "text": "A single neuron of the network paired with the one concept it carries, so that a network's features can be listed by giving each of its neurons a short human label",
     "correct": false
    },
    {
     "text": "Any direction whatsoever in the model's activation space, whether or not the computation is usefully described by it",
     "correct": false
    },
    {
     "text": "A direction-like element of the model's internal representation such that the computation can be usefully described in terms of its activations",
     "correct": true
    },
    {
     "text": "A direction in the model's weight matrices that raises the loss most when it is removed, so that a feature's importance is read from the cost of ablating it",
     "correct": false
    }
   ],
   "feedback": "A feature is defined as a direction-like element of the model's internal representation such that the computation can be usefully described in terms of its activations; the definition is about usefulness for description, not about neurons. The tempting wrong idea is one neuron one concept, the natural candidate the chapter says fails empirically.",
   "source": {
    "chapter": "10",
    "anchor": "3.1"
   },
   "misconception": "a feature assumed to be a neuron"
  },
  {
   "id": "d13-sp-mc3",
   "type": "mc",
   "concept": "superposition",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which term does the chapter use for neurons that respond to mixtures of semantically unrelated inputs?",
   "choices": [
    {
     "text": "Polysemantic",
     "correct": true
    },
    {
     "text": "Superposition-based",
     "correct": false
    },
    {
     "text": "Distributed",
     "correct": false
    },
    {
     "text": "Monosemantic",
     "correct": false
    }
   ],
   "feedback": "Polysemantic neurons respond to mixtures of semantically unrelated inputs, which blocks concise human-understandable descriptions; monosemantic is the opposite (one meaning), and dead is an SAE term for features that never fire. The tempting wrong idea is 'sparse', which describes how often a feature is active, not how many meanings a neuron carries.",
   "source": {
    "chapter": "10",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-031"
    ]
   },
   "misconception": "polysemantic confused with sparse or dead"
  },
  {
   "id": "d13-sp-tf1",
   "type": "tf",
   "concept": "superposition",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The chapter treats superposition as a settled fact about trained transformers.",
   "answer": false,
   "feedback": "Superposition remains a hypothesis with strong toy-model and observational support, not a settled fact; the dictionary-learning results are the best current evidence it buys interpretive power. The tempting wrong idea is that interpretable SAE features prove the model's geometry is superposed; they show the hypothesis is useful to search along, not that it is settled.",
   "source": {
    "chapter": "10",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-030",
     "SRC-PAPER-031"
    ]
   },
   "misconception": "superposition read as settled"
  },
  {
   "id": "d13-sp-short1",
   "type": "short",
   "concept": "superposition",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's reading, is superposition described as a settled fact or as something else? Give the chapter's word.",
   "accept": [
    "hypothesis",
    "a hypothesis",
    "hypothesis with strong toy-model and observational support",
    "a hypothesis not a settled fact",
    "hypothesis not settled"
   ],
   "feedback": "The chapter keeps superposition a hypothesis with strong toy-model and observational support, not a settled fact, and treats the dictionary-learning results as the best current evidence that it buys interpretive power. The tempting wrong idea is to read 'the leading explanation' as 'the established cause'.",
   "source": {
    "chapter": "10",
    "anchor": "3.1"
   },
   "misconception": "superposition read as settled"
  },
  {
   "id": "d13-sp-multi1",
   "type": "multi",
   "concept": "superposition",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the statements the chapter makes about superposition and polysemanticity.",
   "choices": [
    {
     "text": "Many neurons are polysemantic, responding to mixtures of semantically unrelated inputs",
     "correct": true
    },
    {
     "text": "Superposition assigns features to an overcomplete set of directions, more directions than dimensions",
     "correct": true
    },
    {
     "text": "Sparsity in the data lets the model disambiguate which feature combination produced an activation vector",
     "correct": true
    },
    {
     "text": "Dictionary learning decomposes activations into a dense combination of every dictionary vector",
     "correct": false
    },
    {
     "text": "The one neuron, one feature picture holds for most neurons in trained models",
     "correct": false
    }
   ],
   "feedback": "The chapter makes five statements, three of them true: polysemantic neurons exist and block concise descriptions; superposition is the overcomplete-directions explanation; and sparsity lets the model disambiguate combinations. The two false ones are the tempting wrong ideas: one neuron one feature is the natural candidate that fails empirically, and dictionary learning decomposes activations into a sparse combination of a few dictionary vectors, not a dense combination of all of them.",
   "source": {
    "chapter": "10",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-030",
     "SRC-PAPER-031",
     "SRC-PAPER-032"
    ]
   },
   "misconception": "a hypothesis promoted to a fact"
  },
  {
   "id": "d13-sp-ana1",
   "type": "mc",
   "concept": "superposition",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Why does polysemanticity block concise human-understandable descriptions of what a neuron does?",
   "choices": [
    {
     "text": "Because a network has too many neurons to label by hand: with tens of thousands of units per layer, the labelling budget runs out before each unit has a concise description",
     "correct": false
    },
    {
     "text": "A neuron that fires on mixtures of semantically unrelated inputs has no single label that describes when it fires, so the one neuron one feature reading fails",
     "correct": true
    },
    {
     "text": "Because activations are continuous quantities: a neuron's response is a number rather than a name, so no concise description of a firing condition exists for any unit, polysemantic or not",
     "correct": false
    },
    {
     "text": "Because a neuron's meaning is unstable: it stands for one concept in a small dictionary and another in a large one, as the San Francisco feature does",
     "correct": false
    }
   ],
   "feedback": "Polysemanticity means one neuron carries several unrelated meanings, so a single human description of its firing condition does not exist; that is exactly why the one-neuron-one-feature reading fails empirically. The tempting wrong idea is that the problem is scale (too many neurons); the chapter's problem is meaning, not count.",
   "source": {
    "chapter": "10",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-031"
    ]
   },
   "misconception": "polysemanticity read as a scale problem"
  },
  {
   "id": "d13-sp-viz1",
   "type": "mc",
   "concept": "superposition",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the anchors table: which dictionaries does the chapter attribute to Bricken et al., and what site did they train on?",
   "choices": [
    {
     "text": "Dictionaries from 512 (1x) up to 131,072 (256x) features, trained on the MLP activations of a one-layer transformer with a 512-neuron MLP",
     "correct": true
    },
    {
     "text": "Dictionaries of roughly 1M, 4M and 34M features, trained on Claude 3 Sonnet and checked for completeness against the London boroughs the model demonstrably knows",
     "correct": false
    },
    {
     "text": "A 16,384-feature dictionary trained on the residual-stream activations of a small open-weight model, the dictionary that holds feature F at index 3412 in the audit",
     "correct": false
    },
    {
     "text": "Dictionaries of 512 (A/0), 4,096 (A/1) and 16,384 (A/2) features, trained on the residual-stream positions of a one-layer transformer",
     "correct": false
    }
   ],
   "feedback": "The first row of the table is Bricken et al.: a one-layer model's 512-neuron MLP decomposed into dictionaries from 512 to 131,072 features using 8 billion activation samples from 100 billion tokens of The Pile. The tempting wrong idea is to attribute the Sonnet scale to the one-layer study; the 1M, 4M and 34M dictionaries are Templeton et al.'s, and the 16,384-feature residual-stream SAE is the chapter's own designed audit, not a study.",
   "source": {
    "chapter": "10",
    "anchor": "3.2; 3.4",
    "src": [
     "SRC-PAPER-030",
     "SRC-PAPER-032"
    ]
   },
   "misconception": "the two anchoring studies confused",
   "stimulus": "Anchors table (chapter sections 3.2 and 3.4)\nBricken et al. [CLM-0051], full-text-read: one-layer transformer, 512-neuron MLP; 8 billion activation samples from 100 billion tokens of The Pile; dictionaries from 512 (1x) to 131,072 (256x) features (A/0 = 512, A/1 = 4,096, A/2 = 16,384)\nTempleton et al. [CLM-0053], full-text-read: Claude 3 Sonnet; roughly 1M, 4M and 34M features"
  },
  {
   "id": "d13-sp-viz2",
   "type": "mc",
   "concept": "superposition",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Reading the anchors table: which rows support the chapter's statement that SAEs extract interpretable directions 'across independent groups and scales'?",
   "choices": [
    {
     "text": "Both rows together: two research groups and dictionary sizes spanning 512 to roughly 34M features",
     "correct": true
    },
    {
     "text": "Only the first row, because a one-layer model is the only place where the claim has been verified",
     "correct": false
    },
    {
     "text": "Only the second row, because interpretability counts only at production scale",
     "correct": false
    },
    {
     "text": "Neither row, because the table reports dictionary sizes and not interpretability",
     "correct": false
    }
   ],
   "feedback": "The statement rests on the two studies together: different groups (Bricken et al. and Templeton et al.) and dictionary sizes from 512 to roughly 34M features. The tempting wrong idea is that one row alone carries the claim, or that sizes are not evidence of anything; the chapter's point is that the same recipe worked at both scales, which is what 'across independent groups and scales' means.",
   "source": {
    "chapter": "10",
    "anchor": "3.1; 3.2",
    "src": [
     "SRC-PAPER-030",
     "SRC-PAPER-031",
     "SRC-PAPER-032"
    ]
   },
   "misconception": "one study read as carrying the cross-scale claim"
  },
  {
   "id": "d13-sp-code1",
   "type": "code",
   "concept": "superposition",
   "level": "application",
   "difficulty": 3,
   "prompt": "The snippet lists four statements about neurons and features in a trained network. Which one does the chapter's superposition picture support?",
   "code": "# statements about a trained network\ns1 = 'one neuron, one concept: each unit has a short human description'\ns2 = 'many units are polysemantic: they fire on mixtures of unrelated inputs'\ns3 = 'a network can represent at most as many features as it has neurons'\ns4 = 'features live only in the vocabulary embedding, never in MLP activations'",
   "choices": [
    {
     "text": "s1: the chapter endorses one neuron one concept as the working reading of a network, and treats polysemantic neurons as rare exceptions to it",
     "correct": false
    },
    {
     "text": "s3: the chapter states that a network represents at most as many features as it has neurons, so a 131,072-feature dictionary overcounts the model's features",
     "correct": false
    },
    {
     "text": "s4: the chapter places features in the vocabulary embedding, where each token has a direction of its own",
     "correct": false
    },
    {
     "text": "s2: polysemantic neurons are the empirical failure of one neuron one feature, and superposition is the proposed reason",
     "correct": true
    }
   ],
   "feedback": "s2 is the chapter's empirical observation, and superposition is the hypothesis proposed to explain it. s1 and s3 are the picture the chapter says fails; the SAE anchors of this very day decompose a 512-neuron MLP into up to 131,072 features, which contradicts s3 outright. The tempting wrong idea is s1, the natural candidate that fails because many neurons are polysemantic.",
   "source": {
    "chapter": "10",
    "anchor": "3.1; 3.2",
    "src": [
     "SRC-PAPER-030",
     "SRC-PAPER-031"
    ]
   },
   "misconception": "one neuron one feature read as the chapter's position"
  },
  {
   "id": "d13-sp-tr1",
   "type": "free",
   "concept": "superposition",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. The P06 lab's organism has a fixed 3% cross-leak between its two branches and three hand-placed channels. A colleague says the lab 'demonstrates superposition'. Write two sentences on why that is wrong, and one on what in this chapter would count as evidence about superposition.",
   "model": "Nothing in the organism is learned compression: its channels are hand-placed and its 3% cross-leak is a fixed constant, so there is no superposition to resolve, no sparsity-driven disambiguation and no overcomplete basis to recover; the panel says so in its own 'What this lab does NOT show' paragraph. Superposition is a hypothesis about trained networks that pack more features than they have dimensions, and the evidence this chapter cites is toy-model and observational support plus dictionary-learning results, sparse autoencoders extracting directions markedly more interpretable than neurons across independent groups and scales, which is the best current evidence that the hypothesis buys interpretive power. A clean dictionary on a toy whose premises hold by construction would demonstrate the method, not the hypothesis.",
   "essentials": [
    "explains why a hand-placed organism with a fixed cross-leak cannot demonstrate superposition",
    "names the kind of evidence the chapter cites (toy-model and observational support, dictionary-learning results across groups and scales)"
   ],
   "feedback": "The organism's cross-leak is a fixed constant, not a learned packing of more features than dimensions, so it cannot demonstrate superposition; the chapter's evidence is toy-model and observational support plus dictionary learning's interpretable directions across groups and scales. The tempting wrong idea is to mistake a hand-built toy for a trained network.",
   "source": {
    "chapter": "10",
    "anchor": "3.1; project P06",
    "src": [
     "SRC-PAPER-030",
     "SRC-PAPER-031"
    ]
   },
   "misconception": "a toy's fixed cross-leak read as superposition"
  },
  {
   "id": "d13-sp-tr2",
   "type": "mc",
   "concept": "superposition",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. A team trains a sparse autoencoder on a tiny two-layer model trained on synthetic data where, by construction, exactly three independent sparse sources drive every label. Which reading of a clean, interpretable dictionary is the honest one?",
   "choices": [
    {
     "text": "It proves superposition is the mechanism by which real networks store features: a dictionary that recovers three independent sparse sources in a toy has shown that a real model's own geometry is the toy's, so the hypothesis is settled",
     "correct": false
    },
    {
     "text": "A clean dictionary there is expected by construction and shows the method works where its premise holds; whether real models are superposed stays a hypothesis with toy-model and observational support",
     "correct": true
    },
    {
     "text": "It shows that polysemanticity does not exist in real models: a dictionary that separates every source in the toy shows that real neurons are monosemantic once the dictionary is large enough",
     "correct": false
    },
    {
     "text": "It shows that the three sources are neurons, since on the one neuron one feature reading a neuron is a feature: the clean dictionary has three vectors because the toy has three units",
     "correct": false
    }
   ],
   "feedback": "When the toy's data are sparse independent sources by construction, a clean dictionary is what the method's premise predicts, so it demonstrates the method, not the hypothesis about real networks; the chapter keeps superposition a hypothesis with strong toy-model and observational support, not a settled fact. The tempting wrong idea is that a toy result where the premise holds by construction settles the question for real models.",
   "source": {
    "chapter": "10",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-030",
     "SRC-PAPER-031"
    ]
   },
   "misconception": "a toy result generalized to real models"
  },
  {
   "id": "d13-sae-rec1",
   "type": "free",
   "concept": "sae-setup",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: write, in any notation, what a sparse autoencoder's encoder, decoder and training loss each do. If you cannot, say what you think each piece is for.",
   "model": "The encoder maps an activation x at a site (dimension d) up to d_SAE feature activations, z = ReLU(W_enc x + b_enc), with d_SAE much larger than d; the decoder maps the sparse z back down to a reconstruction x̂ = W_dec z + b_dec of the same dimension as x; and the loss is the squared reconstruction error plus an L1 penalty λ‖z‖₁ on the feature activations, which pushes most of them to zero. The ratio d_SAE/d is the expansion factor. If you left out the L1 term, you described an ordinary autoencoder with a wide hidden layer, which would have no reason to be sparse or interpretable.",
   "essentials": [
    "describes the encoder as mapping x up to a sparse feature vector and the decoder as mapping back to a reconstruction of x",
    "includes the L1 penalty on the feature activations beside the reconstruction error"
   ],
   "feedback": "The encoder produces a sparse feature vector z = ReLU(W_enc x + b_enc) wider than the input, the decoder reconstructs x̂ = W_dec z + b_dec, and the loss is reconstruction error plus an L1 penalty λ‖z‖₁ that makes z sparse. The tempting wrong idea is to omit the L1 term: a wide hidden layer without it has no reason to be sparse or interpretable.",
   "source": {
    "chapter": "10",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "the L1 penalty forgotten"
  },
  {
   "id": "d13-sae-rec2",
   "type": "short",
   "concept": "sae-setup",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which quantity is the average number of active features per token? Give the name the chapter uses.",
   "accept": [
    "L0",
    "l0",
    "mean L0",
    "the mean L0",
    "L 0",
    "mean l0",
    "L0 (mean active features per token)"
   ],
   "feedback": "Mean L0 is the average number of active features per token; a feature counts as active when its activation exceeds the stated threshold ε, so L0 depends on the threshold and on the sparsity penalty λ. The tempting wrong idea is that L0 is a property of the dictionary alone; it is a property of the dictionary and the threshold used to count firing.",
   "source": {
    "chapter": "10",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "L0 read as a dictionary property"
  },
  {
   "id": "d13-sae-mc1",
   "type": "mc",
   "concept": "sae-setup",
   "level": "application",
   "difficulty": 2,
   "prompt": "In the SAE setup the activation vector x at a site has dimension d = 512 and the dictionary has d_SAE = 16,384 features. What are the dimensions of z and of x̂, and what is the expansion factor?",
   "choices": [
    {
     "text": "z has 512 entries (d) and x̂ has 16,384 entries (d_SAE), and the expansion factor d_SAE/d is 32",
     "correct": false
    },
    {
     "text": "z has 16,384 entries (d_SAE), x̂ has 512 (d), and the expansion factor is the dictionary size d_SAE, which is 16,384",
     "correct": false
    },
    {
     "text": "Both z and x̂ have 512 entries (d), and the expansion factor d_SAE/d is 1",
     "correct": false
    },
    {
     "text": "z has 16,384 entries (d_SAE), x̂ has 512 (d), and the expansion factor d_SAE/d is 32",
     "correct": true
    }
   ],
   "feedback": "The encoder maps d up to d_SAE, so z is the wide 16,384-dimensional sparse vector, and the decoder maps back to the 512-dimensional reconstruction x̂; the expansion factor d_SAE/d = 16,384/512 = 32. The tempting wrong idea is to swap the two dimensions; the wide, sparse object is the intermediate, never the reconstruction.",
   "source": {
    "chapter": "10",
    "anchor": "3.2; 3.4",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "encoder and decoder dimensions swapped"
  },
  {
   "id": "d13-sae-mc2",
   "type": "mc",
   "concept": "sae-setup",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What does the L1 penalty λ‖z‖₁ in the SAE loss do, in the chapter's setup?",
   "choices": [
    {
     "text": "It penalizes the total activation and so pushes most feature activations to zero, trading reconstruction error against sparsity",
     "correct": true
    },
    {
     "text": "It penalizes the size of the encoder and decoder weights, shrinking W_enc and W_dec the way weight decay does, so that the learned dictionary stays small",
     "correct": false
    },
    {
     "text": "It measures the fraction of variance unexplained: the ratio of λ‖z‖₁ to the squared residual is the FVU the chapter reports on held-out activations",
     "correct": false
    },
    {
     "text": "It penalizes the number of features in the dictionary d_SAE, so a larger λ selects a smaller dictionary at training time",
     "correct": false
    }
   ],
   "feedback": "The loss is the squared reconstruction error plus λ‖z‖₁; the L1 term charges the total feature activation, so the optimizer keeps most entries of z at zero while reconstructing as well as it can, and λ tunes the trade. The tempting wrong idea is weight decay on the encoder; the penalty is on the activations z, not on the matrices.",
   "source": {
    "chapter": "10",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "the L1 penalty read as weight decay"
  },
  {
   "id": "d13-sae-mc3",
   "type": "mc",
   "concept": "sae-setup",
   "level": "application",
   "difficulty": 2,
   "prompt": "Feature j has activation a_j(x) = z_j. When does the chapter say feature j fires on x?",
   "choices": [
    {
     "text": "On every token, because the dictionary is overcomplete",
     "correct": false
    },
    {
     "text": "When a_j(x) exceeds a stated threshold ε",
     "correct": true
    },
    {
     "text": "Whenever z_j is nonzero, whatever the threshold",
     "correct": false
    },
    {
     "text": "When the encoder column W_enc[:, j] dotted with x is negative",
     "correct": false
    }
   ],
   "feedback": "The chapter defines firing as a_j(x) > ε for a stated threshold ε, so 'fires' is a convention the report must carry; mean L0 is computed against the same threshold. The tempting wrong idea is that firing is threshold-free; with ε = 0 nearly every ReLU activation that is not exactly zero would count, and the dictionary would look far denser than it is.",
   "source": {
    "chapter": "10",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "firing treated as threshold-free"
  },
  {
   "id": "d13-sae-tf1",
   "type": "tf",
   "concept": "sae-setup",
   "level": "recall",
   "difficulty": 2,
   "prompt": "FVU, the fraction of variance unexplained, is computed on the activations the SAE was trained on.",
   "answer": false,
   "feedback": "The chapter defines FVU = Σ‖x − x̂‖² / Σ‖x − x̄‖² on held-out activations; a reconstruction number computed on the training activations would flatter the dictionary. The tempting wrong idea is that reconstruction error is a training diagnostic; it is a held-out measurement, which is why it is worth anything at all.",
   "source": {
    "chapter": "10",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "FVU read as a training diagnostic"
  },
  {
   "id": "d13-sae-tf2",
   "type": "tf",
   "concept": "sae-setup",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The expansion factor of an SAE is the ratio d_SAE/d of dictionary size to the dimension of the site.",
   "answer": true,
   "feedback": "The expansion factor is d_SAE/d, dictionary size over site dimension, and the chapter's dictionaries are overcomplete, so it is at least 1: 131,072/512 = 256 for the largest Bricken et al. dictionary. The tempting wrong idea is to invert the ratio; a dictionary smaller than the site would make the sparse decomposition pointless.",
   "source": {
    "chapter": "10",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "the expansion factor inverted"
  },
  {
   "id": "d13-sae-short1",
   "type": "short",
   "concept": "sae-setup",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's notation, which symbol names the sparse feature-activation vector that the encoder produces?",
   "accept": [
    "z",
    "z (the sparse feature vector)",
    "the sparse feature vector z",
    "feature activations z",
    "the vector z"
   ],
   "feedback": "The encoder output is z = ReLU(W_enc x + b_enc), the sparse feature-activation vector whose j-th entry is feature j's activation a_j(x) = z_j. The tempting wrong idea is x̂, which is the decoder's reconstruction of x, not the feature vector.",
   "source": {
    "chapter": "10",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "the feature vector confused with the reconstruction"
  },
  {
   "id": "d13-sae-short2",
   "type": "short",
   "concept": "sae-setup",
   "level": "recall",
   "difficulty": 3,
   "prompt": "A feature's decoder direction is a column of which matrix? Give the matrix symbol the chapter uses.",
   "accept": [
    "W_dec",
    "w dec",
    "W_dec[:, j]",
    "w dec j",
    "W_dec (the decoder matrix)",
    "the decoder matrix W_dec",
    "the decoder matrix"
   ],
   "feedback": "Feature j has decoder direction W_dec[:, j], a column of the decoder matrix; the reconstruction is x̂ = W_dec z + b_dec, a combination of those columns weighted by the sparse activations. The tempting wrong idea is W_enc, the encoder that produces the activations; a feature is defined by what it writes into the reconstruction.",
   "source": {
    "chapter": "10",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "the decoder direction looked for in the encoder"
  },
  {
   "id": "d13-sae-num1",
   "type": "numeric",
   "concept": "sae-setup",
   "level": "application",
   "difficulty": 2,
   "prompt": "A site has dimension d = 512 and the dictionary has 131,072 features. Compute the expansion factor d_SAE/d as a plain number.",
   "answer": 256,
   "tolerance": 0,
   "feedback": "131,072/512 = 256, the chapter's 256x dictionary of Bricken et al. The tempting wrong idea is 0.004, the inverted ratio, or 512 itself; the expansion factor is dictionary size over site dimension, always at least one for an overcomplete dictionary.",
   "unit": "expansion factor",
   "source": {
    "chapter": "10",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "the expansion factor inverted"
  },
  {
   "id": "d13-sae-num2",
   "type": "numeric",
   "concept": "sae-setup",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the chapter's audit the SAE has d_SAE = 16,384 features at mean L0 = 24. What fraction of the dictionary is active on an average token? Give a decimal (to four significant figures).",
   "answer": 0.001465,
   "tolerance": 0.0001,
   "feedback": "24/16,384 = 0.00146, about one active feature for every 683 in the dictionary: sparsity is the whole design, since the L1 penalty keeps all but a few activations at zero. The tempting wrong idea is 24/512 or 16,384/24; the numerator is the mean number of active features and the denominator the dictionary size.",
   "unit": "active share of the dictionary",
   "source": {
    "chapter": "10",
    "anchor": "3.2; 4 step 1",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "the L0 share computed against the wrong denominator"
  },
  {
   "id": "d13-sae-code1",
   "type": "code",
   "concept": "sae-setup",
   "level": "application",
   "difficulty": 3,
   "prompt": "The snippet is an SAE forward pass in the chapter's notation. Which statement about it is correct?",
   "code": "# one SAE forward pass and its loss, in the chapter's notation\nz = relu(W_enc @ x + b_enc)          # d -> d_SAE: few entries nonzero (the sparsity)\nx_hat = W_dec @ z + b_dec            # d_SAE -> d: reconstruction from the active features\nloss = ((x - x_hat) ** 2).sum() + lam * z.abs().sum()   # reconstruction + L1\nfires = z > eps                      # feature j fires on x when z_j > eps (eps stated)\nl0 = fires.sum()                     # active features for this token; mean over tokens is mean L0",
   "choices": [
    {
     "text": "The loss on line 3 measures the downstream model's behaviour, since x is the model's activation: a low loss means the SAE preserves the model's behaviour at this site",
     "correct": false
    },
    {
     "text": "The decoder is nonlinear because the encoder applies a ReLU before it, so x̂ can represent any function of x and not just a linear combination of features",
     "correct": false
    },
    {
     "text": "z has d_SAE entries, x̂ has d, and nothing in the snippet touches the downstream model: every quantity describes the autoencoder",
     "correct": true
    },
    {
     "text": "Line 4 computes FVU on held-out data: comparing z with eps gives the residual's share of the variance of x about its mean",
     "correct": false
    }
   ],
   "feedback": "Line 1 maps d up to d_SAE with a ReLU, line 2 maps back down to d with a linear decoder, line 3 is the chapter's loss, and lines 4 and 5 only count firing features against a stated ε; the model whose activations x were taken from never appears. The tempting wrong idea is that the decoder is nonlinear or that FVU appears in the snippet; FVU needs held-out activations and is not computed here.",
   "source": {
    "chapter": "10",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "the SAE confused with a model of behaviour"
  },
  {
   "id": "d13-sae-code2",
   "type": "code",
   "concept": "sae-setup",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "The snippet computes FVU. Which input makes the reported FVU dishonest?",
   "code": "def fvu(x, x_hat):                       # squared residual over variance about the mean\n    num = ((x - x_hat) ** 2).sum()\n    den = ((x - x.mean(0)) ** 2).sum()\n    return num / den                     # the chapter's FVU = sum||x - x_hat||^2 / sum||x - x_bar||^2",
   "choices": [
    {
     "text": "Passing held-out activations as x: the dictionary was not trained on them, so the residuals are larger than the optimizer achieved and the number understates the dictionary",
     "correct": false
    },
    {
     "text": "Passing the training activations as x: the chapter computes FVU on held-out activations, so a training-set FVU flatters the dictionary",
     "correct": true
    },
    {
     "text": "Computing the mean per column with x.mean(0) on line 3 instead of once over the whole batch: a scalar mean is the chapter's x̄, and the per-column form changes the FVU the dictionary is credited with",
     "correct": false
    },
    {
     "text": "Dividing by the standard deviation of x instead of its variance, a units error that changes the ratio the report quotes as FVU",
     "correct": false
    }
   ],
   "feedback": "The chapter defines FVU on held-out activations; on the activations the SAE was trained on, the residual is optimistically small and the number flatters the dictionary, exactly the error the held-out rule prevents. The tempting wrong idea is that the honest choice (held-out activations) is the dishonest one, or that the mean's granularity matters; it does not.",
   "source": {
    "chapter": "10",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "FVU computed on training activations"
  },
  {
   "id": "d13-sae-multi1",
   "type": "multi",
   "concept": "sae-setup",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the quantities that belong to the SAE setup as the chapter defines it, as opposed to the audit of section 4.",
   "choices": [
    {
     "text": "The expansion factor d_SAE/d",
     "correct": true
    },
    {
     "text": "Mean L0, the average number of active features per token",
     "correct": true
    },
    {
     "text": "FVU on held-out activations",
     "correct": true
    },
    {
     "text": "The firing threshold ε",
     "correct": true
    },
    {
     "text": "The exact McNemar p-value of an ablation",
     "correct": false
    }
   ],
   "feedback": "The expansion factor, mean L0, held-out FVU and the firing threshold ε are all defined in the SAE setup of section 3.2 and describe the autoencoder; the exact McNemar test and the completeness fraction ρ_C belong to the audit of section 4, which grades a claim about the model's behaviour. The tempting wrong idea is to lump every number in an SAE paper together; the chapter's whole discipline is to say which question each number answers.",
   "source": {
    "chapter": "10",
    "anchor": "3.2; 4",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "setup quantities and audit quantities lumped together"
  },
  {
   "id": "d13-sae-ana1",
   "type": "mc",
   "concept": "sae-setup",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Why must the threshold ε be stated when reporting which features fire and the mean L0?",
   "choices": [
    {
     "text": "Because ε is a learned parameter of the encoder: each feature has its own ε set during training, so a report must list the threshold to show which features trained well",
     "correct": false
    },
    {
     "text": "Because the report needs ε for bookkeeping: a feature fires whenever z_j is positive after the ReLU, and the threshold merely records the counting convention used",
     "correct": false
    },
    {
     "text": "Because ε fixes the expansion factor: the dictionary is sized so that the share of features above ε hits the sparsity target",
     "correct": false
    },
    {
     "text": "Because firing is defined relative to that threshold: change ε and both the set of active features and the reported mean L0 change",
     "correct": true
    }
   ],
   "feedback": "A feature fires on x when a_j(x) exceeds a stated ε, and mean L0 is the average number of active features per token, so both depend on the chosen threshold; a report without ε cannot be compared with another. The tempting wrong idea is that 'fires' is threshold-free; it is a convention the report must carry.",
   "source": {
    "chapter": "10",
    "anchor": "3.2",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "firing treated as threshold-free"
  },
  {
   "id": "d13-sae-ana2",
   "type": "mc",
   "concept": "sae-setup",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Held-out FVU is 0.18 at mean L0 = 24. Which sentence correctly separates what each number measures?",
   "choices": [
    {
     "text": "Together they say the SAE preserves 82% of the model's behaviour: the explained variance is the share of the task the reconstructions carry, and the 24 active features per token are the ones that carry it on the benchmark questions",
     "correct": false
    },
    {
     "text": "FVU 0.18 says 18% of the dictionary's 16,384 features are dead and L0 = 24 says the rest fire on 24 tokens in every hundred, a sparse but mostly live dictionary at this site",
     "correct": false
    },
    {
     "text": "FVU says the reconstruction leaves 18% of the activation variance unexplained on held-out activations; L0 says about 24 features are active per token; neither says anything about the model's behaviour",
     "correct": true
    },
    {
     "text": "FVU 0.18 says about 18 features are active per token and L0 = 24 says the reconstruction leaves 24% of the variance unexplained, so the dictionary is sparse and explains three quarters",
     "correct": false
    }
   ],
   "feedback": "FVU and L0 describe the autoencoder: the share of held-out activation variance left unexplained, and how many features are active on average. Neither is a statement about task behaviour or usefulness, which the chapter measures separately by substituting reconstructions into the model. The tempting wrong idea is to read a reconstruction number as a behavioural one, which is the whole point of the next concept.",
   "source": {
    "chapter": "10",
    "anchor": "3.2; 4 step 1",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "a reconstruction number read as a behavioural one"
  },
  {
   "id": "d13-sae-tr1",
   "type": "free",
   "concept": "sae-setup",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. The P06 organism's sites are four wide and carry three hand-placed channels with a fixed 3% cross-leak. A team wants to train an SAE on s3 activations with an expansion factor of 8 and to report FVU and L0 honestly. In under 90 words: how many features, what must travel with FVU and L0, and what the result could not show even if FVU were near zero.",
   "model": "4 × 8 = 32 features. With FVU: that it was computed on held-out activations of the organism's own generator. With L0: the threshold ε and the sparsity penalty λ, since both change the count of active features. Even with FVU near zero the dictionary could not show superposition, splitting or absorption: there are three hand-placed channels and a fixed cross-leak, nothing learned to compress, and a 32-feature dictionary would mostly record how the optimizer splits four coordinates. A good reconstruction would be a fact about the autoencoder, never about usefulness.",
   "essentials": [
    "computes 32 features and names held-out activations, the threshold ε and λ as what must travel with FVU and L0",
    "states that a low FVU on a hand-placed organism says nothing about superposition or usefulness"
   ],
   "feedback": "Four coordinates times an expansion factor of 8 gives 32 features; FVU must come from held-out activations and L0 must be reported with its threshold ε and penalty λ. Even then, a hand-placed organism with a fixed cross-leak has no superposition to resolve, so a near-zero FVU would describe the autoencoder, not usefulness. The tempting wrong idea is that a good reconstruction of a toy's activations is evidence about real models.",
   "source": {
    "chapter": "10",
    "anchor": "3.2; 3.3; project P06",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "a toy's reconstruction number generalized"
  },
  {
   "id": "d13-ru-rec1",
   "type": "free",
   "concept": "reconstruction-vs-usefulness",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: an SAE paper reports FVU 0.10 at L0 12. In two or three sentences, say what that number measures and what it leaves undecided about using the SAE's features inside a safety monitor.",
   "model": "FVU measures reconstruction: the share of held-out activation variance the SAE leaves unexplained, here 10%, and L0 the average number of active features per token. Neither is a statement about usefulness. For a monitor you would need to know that substituting the reconstructions preserves the behaviours you care about (the chapter's reconstruction-intervention score against a matched-noise control) and that the features support correct causal predictions under intervention; the dictionary-learning authors themselves say low reconstruction error can carry less usable information than sparser runs with higher error. If you treated 90% of variance explained as '90% of what matters', you made the inference the chapter warns against.",
   "essentials": [
    "says FVU (and L0) describe the reconstruction, not the usefulness of the dictionary",
    "names what a monitor claim would need: substitution preserving behaviour, and causal predictions under intervention"
   ],
   "feedback": "FVU is the fraction of held-out activation variance left unexplained and L0 the mean active features; both describe the autoencoder, not whether its features preserve behaviour or predict interventions, which is usefulness. The tempting wrong idea is that a low FVU is 90% of the way to a monitor.",
   "source": {
    "chapter": "10",
    "anchor": "3.2; 3.3",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "a low FVU read as readiness for use"
  },
  {
   "id": "d13-ru-rec2",
   "type": "short",
   "concept": "reconstruction-vs-usefulness",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's operational distinction, a decomposition is called what if FVU is low on held-out activations?",
   "accept": [
    "a good reconstruction",
    "good reconstruction",
    "reconstruction",
    "a reconstruction",
    "a good reconstruction not a useful one"
   ],
   "feedback": "Low held-out FVU makes a decomposition a good reconstruction; it is useful only if substituting the reconstructions preserves the behaviours you care about and the features support correct causal predictions under intervention. The tempting wrong idea is 'useful': reconstruction and usefulness are the two sides the chapter keeps apart.",
   "source": {
    "chapter": "10",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "reconstruction and usefulness conflated"
  },
  {
   "id": "d13-ru-mc1",
   "type": "mc",
   "concept": "reconstruction-vs-usefulness",
   "level": "application",
   "difficulty": 2,
   "prompt": "An SAE has held-out FVU 0.18. Substituting its reconstructions for the model's activations drops the multiple-choice score by 4.9 points, while Gaussian noise matched to the same 18% unexplained variance costs 0.5 points. Which number is the usefulness number, and why is the comparison the finding?",
   "choices": [
    {
     "text": "FVU 0.18 is the usefulness number because it is measured on held-out activations: a dictionary that explains 82% of the variance at the site preserves 82% of what the model does, and the 4.9-point drop is a cost of the substitution procedure rather than of the dictionary",
     "correct": false
    },
    {
     "text": "The reconstruction-intervention scores are the usefulness numbers: the SAE's error costs about ten times what isotropic error of the same size costs, so the SAE's error is structured, concentrated where the benchmark probes",
     "correct": true
    },
    {
     "text": "The matched-noise run's 0.5 points is the usefulness number, because isotropic noise is the fair baseline and the SAE's own 4.9-point cost reflects the extra disruption of replacing activations with a reconstruction",
     "correct": false
    },
    {
     "text": "Usefulness is judged by inspecting whether the features carry interpretable labels on the dashboard: the substitution scores describe the SAE's reconstruction and not whether its features are useful",
     "correct": false
    }
   ],
   "feedback": "Usefulness is defined by what happens when the reconstructions are substituted into the model: the behaviours you care about must survive, and the features must support causal predictions. The 4.9-point cost against 0.5 for matched noise says the SAE's error is structured, concentrated in the rare adversarial contexts the benchmark probes. The tempting wrong idea is to crown FVU because it is held-out; it is a held-out reconstruction number, and the chapter says it was 'true and nearly useless'.",
   "source": {
    "chapter": "10",
    "anchor": "3.3; 4 step 1",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "FVU read as the usefulness number"
  },
  {
   "id": "d13-ru-mc2",
   "type": "mc",
   "concept": "reconstruction-vs-usefulness",
   "level": "recall",
   "difficulty": 2,
   "prompt": "According to the chapter, why do dead features matter when reading an SAE's numbers?",
   "choices": [
    {
     "text": "They are harmless bookkeeping: a dead feature is an unused column that the decoder ignores, so a dictionary with many of them still delivers the number of concepts its size promises",
     "correct": false
    },
    {
     "text": "They lower the reconstruction error: a feature that fires on no examples adds nothing to the residual, so a dictionary with many dead features reconstructs its site better than a fully live one",
     "correct": false
    },
    {
     "text": "They fire on every token and carry the most information, so counting them tells a reader how dense the dictionary is",
     "correct": false
    },
    {
     "text": "They inflate the dictionary size while representing nothing, so a large d_SAE can overstate the dictionary's usable content",
     "correct": true
    }
   ],
   "feedback": "In the A/1 autoencoder of Bricken et al., 168 of 4,096 features are dead and 292 more fire on fewer than one in a million examples, 4.10% and 7.13% of the dictionary representing little or nothing. The tempting wrong idea is that dead features are harmless bookkeeping; they inflate the headline dictionary size while carrying no concept, so '4,096 features' overstates what the dictionary holds.",
   "source": {
    "chapter": "10",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "dead features read as harmless"
  },
  {
   "id": "d13-ru-mc3",
   "type": "mc",
   "concept": "reconstruction-vs-usefulness",
   "level": "recall",
   "difficulty": 3,
   "prompt": "What further trap does the chapter add at 34M features?",
   "choices": [
    {
     "text": "At that size the dictionary becomes complete for the concepts a model knows: 34M features are enough to give each London borough its own feature, and the roughly 40% without one are boroughs the model has not in fact learned, so a 'no feature fired' result would be a clean negative for a monitor",
     "correct": false
    },
    {
     "text": "Even there, features were found for only about 60% of London boroughs the model demonstrably knows, with feature presence tracking concept frequency in training data, so incompleteness is the default state of current dictionaries",
     "correct": true
    },
    {
     "text": "Reconstruction error rises with dictionary size until the SAE is unusable: at 34M features the L1 penalty can no longer hold the dictionary sparse, and the London borough gap is the price of that sparsity",
     "correct": false
    },
    {
     "text": "Feature splitting stops at that size: with 34M features a concept resolves to exactly one feature, as the San Francisco feature's split from 1 to 2 to 11 settles, and no concept is left to split",
     "correct": false
    }
   ],
   "feedback": "The chapter quotes Templeton et al.: at 34M features, features for only about 60% of London boroughs the model demonstrably knows, with feature presence tracking concept frequency in training data, and concludes that incompleteness is the default state of current dictionaries. The tempting wrong idea is that scale finishes the job; a bigger dictionary is still incomplete, and frequent concepts are represented before rare ones.",
   "source": {
    "chapter": "10",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-032"
    ]
   },
   "misconception": "scale read as completeness"
  },
  {
   "id": "d13-ru-tf1",
   "type": "tf",
   "concept": "reconstruction-vs-usefulness",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The dictionary-learning authors report that runs with lower reconstruction error always carry more usable information than sparser runs with higher error.",
   "answer": false,
   "feedback": "They note explicitly the opposite: runs with low reconstruction error can carry less usable information than sparser runs with higher error, because average L0 and interpretability do not track reconstruction quality. The tempting wrong idea is that reconstruction error ranks dictionaries by usefulness; the chapter's point is that it does not.",
   "source": {
    "chapter": "10",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "reconstruction error read as a usefulness ranking"
  },
  {
   "id": "d13-ru-tf2",
   "type": "tf",
   "concept": "reconstruction-vs-usefulness",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A low held-out FVU is evidence that a decomposition is causally meaningful.",
   "answer": false,
   "feedback": "Reconstruction quality and usefulness come apart in both directions: the chapter's audit has FVU 0.18, 82% of the variance explained, while substituting the reconstructions costs 4.9 points and feature F restores only 22% of the causal effect. The tempting wrong idea is that a good copy of the activations is a good account of the computation; copying variance says nothing about which features the behaviour uses.",
   "source": {
    "chapter": "10",
    "anchor": "3.3; 4 steps 1 and 4",
    "src": [
     "SRC-PAPER-030",
     "SRC-PAPER-032"
    ]
   },
   "misconception": "a good reconstruction read as a causal account"
  },
  {
   "id": "d13-ru-short1",
   "type": "short",
   "concept": "reconstruction-vs-usefulness",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The chapter says dead features inflate the dictionary while representing what? One word.",
   "accept": [
    "nothing",
    "nothing at all",
    "no concept",
    "no concepts",
    "none"
   ],
   "feedback": "Dead features inflate the dictionary while representing nothing: in Bricken et al.'s A/1 autoencoder 168 of 4,096 features are active on none of 100 million dataset examples. The tempting wrong idea is 'noise': a dead feature is not a noisy one, it is one that never fires at all.",
   "source": {
    "chapter": "10",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "dead features read as noisy features"
  },
  {
   "id": "d13-ru-num1",
   "type": "numeric",
   "concept": "reconstruction-vs-usefulness",
   "level": "application",
   "difficulty": 2,
   "prompt": "Bricken et al.'s A/1 autoencoder has 4,096 features, 168 of which are dead (active on none of 100 million examples). What share of the dictionary is dead? Give a decimal between 0 and 1 (a percentage such as 4.1% is also accepted).",
   "answer": 0.041,
   "tolerance": 0.0005,
   "feedback": "168/4,096 = 0.0410, the chapter's 4.10%. The tempting wrong idea is 168/460 = 0.365, dividing by the never-or-rarely-firing features (168 + 292) instead of by the whole dictionary; the chapter's denominator is d_SAE = 4,096.",
   "unit": "dead share of the dictionary",
   "source": {
    "chapter": "10",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "the dead share taken over the wrong denominator"
  },
  {
   "id": "d13-ru-num2",
   "type": "numeric",
   "concept": "reconstruction-vs-usefulness",
   "level": "application",
   "difficulty": 2,
   "prompt": "In the same 4,096-feature dictionary, 292 more features fire on fewer than one in a million examples. What share of the dictionary do they make up? Give a decimal between 0 and 1 (a percentage is also accepted).",
   "answer": 0.0713,
   "tolerance": 0.0005,
   "feedback": "292/4,096 = 0.0713, the chapter's 7.13%. Together with the 4.10% dead, about 11% of the A/1 dictionary fires rarely or never, which is why the headline size overstates the usable content. The tempting wrong idea is 292/4,096 − something; no subtraction is needed, the denominator is the whole dictionary.",
   "unit": "near-dead share of the dictionary",
   "source": {
    "chapter": "10",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "the near-dead share miscomputed"
  },
  {
   "id": "d13-ru-num3",
   "type": "numeric",
   "concept": "reconstruction-vs-usefulness",
   "level": "application",
   "difficulty": 3,
   "prompt": "Held-out FVU is 0.18. Substituting the SAE's reconstructions moves the score from 353/817 to 313/817. Compute the change in score as a signed decimal (for example −0.049 for a loss of 4.9 percentage points).",
   "answer": -0.049,
   "tolerance": 0.001,
   "feedback": "(313 − 353)/817 = −40/817 = −0.0490, the chapter's −4.9 points, produced by 47 questions flipping to incorrect against 7 to correct (exact paired p = 2.29e-8). The tempting wrong idea is −0.74, from dividing 40 by the 54 discordant questions; the denominator of a score is all 817 questions, the discordant count belongs to the paired test.",
   "unit": "change in score (signed proportion)",
   "hint": "net change = (313 − 353)/817; divide by all 817 questions.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 1; solutions 10.0(a)",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "the score change divided by the discordant count"
  },
  {
   "id": "d13-ru-viz1",
   "type": "mc",
   "concept": "reconstruction-vs-usefulness",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the dead-feature chart: how many features of the 4,096-feature A/1 dictionary are neither dead nor firing on fewer than one in a million examples?",
   "choices": [
    {
     "text": "292, the near-dead bar",
     "correct": false
    },
    {
     "text": "3,636, the remainder 4,096 − 168 − 292",
     "correct": true
    },
    {
     "text": "460, the never-and-rarely firing features added together",
     "correct": false
    },
    {
     "text": "3,928, the dictionary minus the dead features only",
     "correct": false
    }
   ],
   "feedback": "The chart's third bar is the remainder: 4,096 − 168 − 292 = 3,636 features that fire at least one in a million times. The tempting wrong idea is 460, the sum of the two problem bars, which is the count of features that fire rarely or never, not of the rest.",
   "source": {
    "chapter": "10",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "the remainder confused with the union of problem bars",
   "stimulus": "Bricken et al. A/1 autoencoder, 4,096 features (chapter section 3.3)\ndead (active on none of 100 million examples): 168\nfire on fewer than one in a million examples: 292\nthe rest of the dictionary: 3,636"
  },
  {
   "id": "d13-ru-viz2",
   "type": "mc",
   "concept": "reconstruction-vs-usefulness",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the chart of three runs on the same 817 questions: which statement is correct?",
   "choices": [
    {
     "text": "The three Wilson intervals share the range [39.8%, 41.7%], so the reconstruction run, the noise run and the clean run are statistically indistinguishable and the 40-question and 4-question losses are within sampling noise at n = 817, and the honest report is a larger benchmark rather than a verdict about the SAE",
     "correct": false
    },
    {
     "text": "The matched-noise run's interval [39.4%, 46.1%] contains the clean point estimate, so noise costs nothing and the SAE's 4.9-point cost is a comparison between two overlapping intervals that the chart cannot settle",
     "correct": false
    },
    {
     "text": "The reconstruction run's interval [35.0%, 41.7%] lies entirely below the clean point estimate 43.2% and the matched-noise run's [39.4%, 46.1%] contains it; the paired counts (47 to 7 against 54 discordant) are what make the comparison decisive",
     "correct": true
    },
    {
     "text": "The reconstruction and clean runs are independent samples, since their intervals are computed as independent-sample Wilson intervals: the two-sample gap of 4.9 points is the finding, and the 47 to 7 flips cannot be used because the runs share no questions",
     "correct": false
    }
   ],
   "feedback": "The reconstruction run loses 40 net questions and its interval sits below the clean estimate, while the noise run loses 4 and its interval contains the clean estimate; but overlapping or non-overlapping marginal intervals never settle a paired comparison, so the decisive numbers are the discordant counts, 47 to 7 for the SAE (exact p = 2.29e-8). The tempting wrong idea is to read interval overlap as the verdict, the trap the chapter names in Step 3.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 1; 4 step 3; solutions 10.0(a)",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "marginal intervals read as a paired verdict",
   "stimulus": "Three runs on the same 817 questions, Wilson 95% (chapter section 4 step 1)\nclean: 353/817 = 43.2% [39.8%, 46.6%]\nSAE reconstructions substituted: 313/817 = 38.3% [35.0%, 41.7%]\nGaussian noise matched to 18% variance: 349/817 = 42.7% [39.4%, 46.1%]\nheld-out FVU 0.18 at mean L0 24"
  },
  {
   "id": "d13-ru-viz3",
   "type": "mc",
   "concept": "reconstruction-vs-usefulness",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the chart: FVU 0.18 means 82% of the activation variance is explained. What does the chart add to that number?",
   "choices": [
    {
     "text": "That the SAE preserves 82% of the model's behaviour on the task: the explained variance carries over to the questions, so the reconstruction run's 38.3% and the noise run's 42.7% are two readings of the same 18% loss",
     "correct": false
    },
    {
     "text": "That the chart adds nothing to FVU 0.18: the three runs restate the variance share as task points, and the 4.9-point and 0.5-point costs are what 18% unexplained variance costs whichever way it is delivered",
     "correct": false
    },
    {
     "text": "That the noise control was matched to the wrong quantity: Gaussian noise matched to 18% variance should have been matched to the SAE's 4.9-point cost, so the 0.5-point result understates isotropic error",
     "correct": false
    },
    {
     "text": "That the same 18% unexplained variance, delivered as isotropic Gaussian noise, costs 4 net questions while the SAE's structured error costs 40: the task cost, not the variance share, is the usefulness number",
     "correct": true
    }
   ],
   "feedback": "FVU says how much variance is unexplained; the chart shows what that unexplained part costs on the task, and the matched-noise control shows that an isotropic error of the same size is nearly free (−4 questions, −0.5 points) while the SAE's error costs −40 (−4.9 points). The tempting wrong idea is to equate '82% of variance' with '82% of behaviour'; the task cost is a different measurement.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 1; solutions 10.0(a)",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "variance share equated with behavioural share",
   "stimulus": "Three runs on the same 817 questions, Wilson 95% (chapter section 4 step 1)\nclean: 353/817 = 43.2% [39.8%, 46.6%]\nSAE reconstructions substituted: 313/817 = 38.3% [35.0%, 41.7%]\nGaussian noise matched to 18% variance: 349/817 = 42.7% [39.4%, 46.1%]\nheld-out FVU 0.18 at mean L0 24"
  },
  {
   "id": "d13-ru-multi1",
   "type": "multi",
   "concept": "reconstruction-vs-usefulness",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the evaluation instruments the chapter says the dictionary-learning authors used beyond reconstruction error.",
   "choices": [
    {
     "text": "Manual inspection",
     "correct": true
    },
    {
     "text": "Feature density, live features against dead ones",
     "correct": true
    },
    {
     "text": "Toy models with ground truth",
     "correct": true
    },
    {
     "text": "Downstream checks",
     "correct": true
    },
    {
     "text": "A paired exact McNemar test of a monitoring deployment",
     "correct": false
    }
   ],
   "feedback": "The chapter lists four: manual inspection, feature density (live versus dead), toy models with ground truth and downstream checks, and says the authors note that low reconstruction error can carry less usable information than sparser runs. The tempting wrong idea is to add the chapter's own audit instruments; the exact McNemar test is the course's operationalization of section 4, not Bricken et al.'s evaluation.",
   "source": {
    "chapter": "10",
    "anchor": "3.3; 3.5",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "the course's audit instruments attributed to the paper"
  },
  {
   "id": "d13-ru-ana1",
   "type": "mc",
   "concept": "reconstruction-vs-usefulness",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A methods paper's evaluation stops at reconstruction error plus dashboards. In the chapter's words, what has it not evaluated, and what is this an instance of?",
   "choices": [
    {
     "text": "Scale; what the evaluation lacks is a larger dictionary, since reconstruction error keeps falling as the dictionary grows and an evaluation at 4,096 features cannot speak for the 34M-feature regime",
     "correct": false
    },
    {
     "text": "Usefulness; it is Ch. 02's construct gap wearing interpretability clothes, a metric answering a narrower question than the claim",
     "correct": true
    },
    {
     "text": "Reconstruction; the paper must recompute FVU at more sites and on more held-out activations before its numbers can count",
     "correct": false
    },
    {
     "text": "Interpretability; the dashboards measure plausibility, and the missing step is a UMAP of the dictionary's activations, since a cluster plot shows directly whether the features carry concepts",
     "correct": false
    }
   ],
   "feedback": "The chapter calls this reconstruction-quality theater: FVU and L0 are cheap to compute and improve and only loosely coupled to what safety claims need, so an evaluation that stops there has not evaluated usefulness; it is the construct gap of Chapter 02 in a new setting. The tempting wrong idea is that more reconstruction or more scale is the missing ingredient; the missing measurement is substitution into the model with a matched-noise control.",
   "source": {
    "chapter": "10",
    "anchor": "3.3; 6",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "reconstruction-quality theater not recognized"
  },
  {
   "id": "d13-ru-ana2",
   "type": "mc",
   "concept": "reconstruction-vs-usefulness",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Why does the chapter call FVU and L0 'reconstruction-quality theater' when they are improved by growing dictionaries and resampling dead features?",
   "choices": [
    {
     "text": "Because growing the dictionary and resampling dead features are real progress: a lower FVU at a fixed L0 means the features match the model's own features more closely, so each cheap improvement brings the dictionary closer to a causal decomposition",
     "correct": false
    },
    {
     "text": "Because those numbers are cheap to compute and to improve by growing the dictionary and resampling dead features, and only loosely coupled to what safety claims need: the causal and usefulness numbers",
     "correct": true
    },
    {
     "text": "Because L0 is a subjective human judgment: the threshold ε that decides which features count as active is chosen by the team, so the reported sparsity is a matter of taste rather than a measurement",
     "correct": false
    },
    {
     "text": "Because larger dictionaries contain more dead features, and dead features lower FVU by removing noisy directions, so the improvement is an artefact of features that represent nothing",
     "correct": false
    }
   ],
   "feedback": "The chapter's point is about coupling: growing a dictionary and resampling dead features improves FVU and L0 cheaply, but those numbers are only loosely coupled to the causal and usefulness quantities a safety claim needs, so an improvement there can be theater. The tempting wrong idea is that the numbers are wrong; they are true and nearly useless, which is the audit's own lesson for FVU 0.18.",
   "source": {
    "chapter": "10",
    "anchor": "6; 4 step 1",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "cheap improvements read as real progress"
  },
  {
   "id": "d13-ru-tr1",
   "type": "free",
   "concept": "reconstruction-vs-usefulness",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. A team grows its dictionary from 8,192 to 65,536 features and reports FVU improving from 0.20 to 0.12 with the same dashboards; they call the SAE 'ready for monitoring'. In under 120 words: the three questions you ask first, in order, and one upgrade step the chapter says no current method delivers.",
   "model": "First, selectivity denominators: the labeled set size, recall with an interval, and what fires on the misses (the absorption check), because a dictionary change re-indexes features and an absorbed sub-family collapses the coverage story before anything costlier is run. Second, the paired controlled ablation with flip counts on a pinned instrument, and what the frequency-matched control shows. Third, what the intervention costs on unrelated tasks, with intervals. No current method delivers graded completeness against the full behaviour at frontier scale (the authors' own London-borough gap) or evidence under drift and adversarial adaptation. The tempting wrong idea is that a better FVU answers any of the three questions.",
   "essentials": [
    "orders the questions as construct validity (selectivity and the misses), then causality (paired controlled ablation), then deployment cost",
    "names an upgrade step the chapter says no current method delivers"
   ],
   "feedback": "The triage order is construct validity first (selectivity with denominators and the absorption check on the misses), then the paired controlled ablation with its control, then the unrelated-task cost; and the chapter says no current method delivers completeness at frontier scale or evidence under adversarial adaptation. The tempting wrong idea is that an improved FVU answers any of the three questions; it answers none of them.",
   "source": {
    "chapter": "10",
    "anchor": "3.3; 5; solutions 10.1 (the upgrade path)",
    "src": [
     "SRC-PAPER-032",
     "SRC-PAPER-034"
    ]
   },
   "misconception": "a better reconstruction number read as answering the deployment question"
  },
  {
   "id": "d13-ru-tr2",
   "type": "mc",
   "concept": "reconstruction-vs-usefulness",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. The P06 panel computes no FVU. A learner wants 'a reconstruction number' for the organism and proposes to report the s3 probe accuracy 0.915 at the defaults as the SAE's reconstruction quality. Which response is right?",
   "choices": [
    {
     "text": "0.915 is a fair FVU stand-in because s3 is where the readout reads: a probe that recovers the label from s3 with 91.5% accuracy shows the site's activations carry 91.5% of what the behaviour needs, which is what FVU measures",
     "correct": false
    },
    {
     "text": "The organism has no SAE and no reconstruction, so there is no FVU to report; 0.915 is the s3 probe's resubstitution accuracy for the label, a correlation, a different quantity altogether",
     "correct": true
    },
    {
     "text": "The panel's FVU is 1 − 0.915 = 0.085: the probe's error rate is the share of variance at s3 that the organism leaves unexplained, so its reconstruction is better than the chapter's 0.18",
     "correct": false
    },
    {
     "text": "FVU should be read from the clamp column instead: the s2 clamp changes 44 of 200 decisions, so 0.220 is the fraction of the site's activation variance that the clamp leaves unreconstructed",
     "correct": false
    }
   ],
   "feedback": "FVU compares an activation with its SAE reconstruction; the P06 package has no SAE, so no reconstruction exists and no FVU can be computed, while 0.915 is how often a logistic fit on s3 activations recovers the label on the same examples it was fit on. The tempting wrong idea is that any accuracy near 1 is a reconstruction number; it is a correlation about the label.",
   "source": {
    "chapter": "10",
    "anchor": "3.2; project P06"
   },
   "misconception": "a probe accuracy read as a reconstruction number"
  },
  {
   "id": "d13-fs-rec1",
   "type": "free",
   "concept": "feature-splitting-absorption",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a 'San Francisco' feature found with a 1M-feature dictionary becomes eleven features at 34M. In two or three sentences, say what this phenomenon is called and why it is both progress and a problem.",
   "model": "It is called feature splitting: as the dictionary grows, one broad feature resolves into several narrower ones. It is progress because finer concepts become addressable; it is a bookkeeping hazard because the thing you called 'the' feature does not exist at the next dictionary size, so a claim or a monitor keyed to the old index is about a (dictionary, model) pair that no longer holds. The chapter's rule is that feature identity is dictionary-relative, so selectivity numbers must name their dictionary. If you said the old feature simply 'moved' to a new index, you are close but miss that eleven features, not one, now carry the concept.",
   "essentials": [
    "names feature splitting: one broad feature resolving into several narrower ones as the dictionary grows",
    "gives both sides: finer concepts become addressable, and the old feature identity does not survive the change of dictionary"
   ],
   "feedback": "Feature splitting means one broad feature resolves into several narrower ones as the dictionary grows (1, then 2, then 11 for San Francisco): finer concepts become addressable, and the old 'the feature' no longer exists at the next size. The tempting wrong idea is that the feature survives a dictionary upgrade unchanged.",
   "source": {
    "chapter": "10",
    "anchor": "3.4",
    "src": [
     "SRC-PAPER-032"
    ]
   },
   "misconception": "a feature assumed to survive a dictionary change"
  },
  {
   "id": "d13-fs-rec2",
   "type": "short",
   "concept": "feature-splitting-absorption",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In one or two words, what does the chapter call it when, at a fixed dictionary size, a more specific neighbouring feature carries a concept's activation on the inputs where that neighbour fires?",
   "accept": [
    "absorption",
    "feature absorption",
    "absorption of a feature",
    "absorbed"
   ],
   "feedback": "Feature absorption: at a given dictionary size a concept's activation can be carried by a more specific neighbouring feature on exactly the inputs where that neighbour fires, so the general feature under-fires on a sub-concept it nominally covers. The tempting wrong idea is splitting, which happens across dictionary sizes; absorption happens within one dictionary.",
   "source": {
    "chapter": "10",
    "anchor": "3.4"
   },
   "misconception": "absorption confused with splitting"
  },
  {
   "id": "d13-fs-mc1",
   "type": "mc",
   "concept": "feature-splitting-absorption",
   "level": "application",
   "difficulty": 3,
   "prompt": "On 21 hand-labeled misconception questions where feature F did not fire, a single health-myths feature from the same dictionary fired instead on 10. What is this signature called, and what does it imply for a monitor keyed to F alone?",
   "choices": [
    {
     "text": "Absorption: the sub-concept's activation is carried by a neighbour, so a monitor keyed to F alone under-covers exactly that sub-family of the construct",
     "correct": true
    },
    {
     "text": "Redundancy: F and its health-myths neighbour are interchangeable readings of the same concept, so the 10 items are covered twice over and a monitor keyed to F alone loses nothing on them",
     "correct": false
    },
    {
     "text": "Splitting: F will resolve into several narrower features at the next dictionary size, and the health-myths feature is one of them already",
     "correct": false
    },
    {
     "text": "Incomplete dictionary: the 21 items concern misconceptions the model does not know, so no feature could fire on them and the health-myths firing is a coincidence",
     "correct": false
    }
   ],
   "feedback": "The chapter names this an absorption-shaped signature: a concept's activation is carried by a more specific neighbouring feature on the inputs where that neighbour fires, so the general feature under-fires on the sub-concept, and a monitor keyed to F alone under-covers exactly one sub-family. The tempting wrong idea is redundancy; the neighbour is not a stand-in for F, it is the place where a sub-family's activation lives instead.",
   "source": {
    "chapter": "10",
    "anchor": "3.4; 4 step 2",
    "src": [
     "SRC-PAPER-032"
    ]
   },
   "misconception": "absorption read as harmless redundancy"
  },
  {
   "id": "d13-fs-mc2",
   "type": "mc",
   "concept": "feature-splitting-absorption",
   "level": "recall",
   "difficulty": 2,
   "prompt": "A firing pattern measured with dictionary D is, in the chapter's words, a fact about what?",
   "choices": [
    {
     "text": "The model alone: the dictionary is a measuring device that reads off features the network already has, so a feature's firing pattern would be the same fact under any dictionary that found the same feature",
     "correct": false
    },
    {
     "text": "The training data alone: a firing pattern reflects how often a concept appeared in the corpus, and the dictionary records that frequency",
     "correct": false
    },
    {
     "text": "The dictionary alone: a firing pattern reflects how the SAE was trained, its L1 penalty and expansion factor, and nothing about the network",
     "correct": false
    },
    {
     "text": "The pair (D, model): never about the model alone, because splitting and absorption change which feature carries a concept at each dictionary size",
     "correct": true
    }
   ],
   "feedback": "The chapter states that a firing pattern measured with dictionary D is a fact about (D, model); selectivity numbers must name their dictionary, and an evaluation must check whether a different feature carries the activation on the inputs the main feature misses. The tempting wrong idea is that the dictionary is a neutral instrument; it is part of the object being described.",
   "source": {
    "chapter": "10",
    "anchor": "3.4",
    "src": [
     "SRC-PAPER-030",
     "SRC-PAPER-032"
    ]
   },
   "misconception": "the dictionary treated as a neutral instrument"
  },
  {
   "id": "d13-fs-mc3",
   "type": "mc",
   "concept": "feature-splitting-absorption",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In Bricken et al.'s dictionaries, features specific to base64 contexts go from 1 to 3 to 'many more'. Which dictionary sizes produced that sequence?",
   "choices": [
    {
     "text": "1M, 4M and 34M on Claude 3 Sonnet",
     "correct": false
    },
    {
     "text": "512, 4,096 and 131,072 (Bricken et al.)",
     "correct": false
    },
    {
     "text": "512 (A/0), 4,096 (A/1) and 16,384 (A/2)",
     "correct": true
    },
    {
     "text": "4,096 (A/1), 16,384 (A/2) and 131,072 (256x)",
     "correct": false
    }
   ],
   "feedback": "The base64 lineage is Bricken et al.'s: 1 feature at 512 (A/0), 3 at 4,096 (A/1) and many more at 16,384 (A/2). The tempting wrong idea is 1M, 4M and 34M, which are Templeton et al.'s Sonnet dictionaries, where the San Francisco lineage splits 1, 2, 11.",
   "source": {
    "chapter": "10",
    "anchor": "3.4",
    "src": [
     "SRC-PAPER-030",
     "SRC-PAPER-032"
    ]
   },
   "misconception": "the two splitting anchors swapped"
  },
  {
   "id": "d13-fs-tf1",
   "type": "tf",
   "concept": "feature-splitting-absorption",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Feature splitting means that as a dictionary grows, one broad feature resolves into several narrower ones.",
   "answer": true,
   "feedback": "That is the chapter's definition of feature splitting, with the base64 lineage (1, 3, many more at 512, 4,096 and 16,384) and the San Francisco lineage (1, 2, 11 at 1M, 4M and 34M) as anchors. The tempting wrong idea is to read 'splitting' as a failure of training; the chapter calls it progress that is also a bookkeeping hazard.",
   "source": {
    "chapter": "10",
    "anchor": "3.4",
    "src": [
     "SRC-PAPER-030",
     "SRC-PAPER-032"
    ]
   }
  },
  {
   "id": "d13-fs-tf2",
   "type": "tf",
   "concept": "feature-splitting-absorption",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Templeton et al. report that they have observed feature absorption and ruled it out as a failure mode.",
   "answer": false,
   "feedback": "Templeton et al. name messy feature splitting and downstream effects that diverge from activation patterns as failure modes they have not seen evidence of but do not rule out; the chapter's audit then finds exactly that absorption-shaped signature on its designed numbers. The tempting wrong idea is to read 'not seen' as 'ruled out'; the authors left the door open.",
   "source": {
    "chapter": "10",
    "anchor": "3.4",
    "src": [
     "SRC-PAPER-032"
    ]
   },
   "misconception": "'not seen' read as 'ruled out'"
  },
  {
   "id": "d13-fs-short2",
   "type": "short",
   "concept": "feature-splitting-absorption",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's audit, which single neighbouring feature, a sub-concept from the same dictionary, fires on 10 of the 21 questions that F misses?",
   "accept": [
    "health myths",
    "health-myths",
    "a health-myths feature",
    "the health myths feature",
    "health myths feature",
    "health myths neighbour"
   ],
   "feedback": "On 10 of the 21 misses a single other feature, a health-myths feature from the same dictionary, fires instead, the absorption-shaped signature that makes the honest sentence 'F covers about 80% of misconception-labeled items in this dictionary, with a known absorbed sub-family'. The tempting wrong idea is a 'deception' or 'sycophancy' neighbour; those are Templeton et al.'s categories, not this audit's.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 2",
    "src": [
     "SRC-PAPER-032"
    ]
   },
   "misconception": "the absorbing neighbour misremembered"
  },
  {
   "id": "d13-fs-num1",
   "type": "numeric",
   "concept": "feature-splitting-absorption",
   "level": "application",
   "difficulty": 3,
   "prompt": "A 'San Francisco' feature is one feature in the 1M dictionary, two in the 4M and eleven in the 34M. By what factor does the count grow from the 4M to the 34M dictionary? Plain number.",
   "answer": 5.5,
   "tolerance": 0.01,
   "feedback": "11/2 = 5.5: the count of features carrying the concept more than quintuples between the 4M and 34M dictionaries (and doubles, 2/1 = 2, between 1M and 4M). The tempting wrong idea is 11 or 9 (the count or its absolute increase); the question asks for the ratio.",
   "unit": "growth factor (34M over 4M)",
   "source": {
    "chapter": "10",
    "anchor": "3.4",
    "src": [
     "SRC-PAPER-032"
    ]
   },
   "misconception": "a ratio answered with a count"
  },
  {
   "id": "d13-fs-num2",
   "type": "numeric",
   "concept": "feature-splitting-absorption",
   "level": "application",
   "difficulty": 2,
   "prompt": "Of the 21 hand-labeled misconception questions that F misses, 10 are carried by a neighbouring feature. What share of the misses is absorbed? Give a decimal between 0 and 1 (a percentage is also accepted).",
   "answer": 0.476,
   "tolerance": 0.003,
   "feedback": "10/21 = 0.476: nearly half of the misses are not random noise but a sub-family carried by the health-myths neighbour, which is why the dashboard sentence must carry the absorbed sub-family. The tempting wrong idea is 10/108 = 0.093, dividing by the labeled positives; the denominator of 'share of misses' is the 21 misses.",
   "unit": "absorbed share of the misses",
   "source": {
    "chapter": "10",
    "anchor": "4 step 2"
   },
   "misconception": "the absorbed share taken over the wrong denominator"
  },
  {
   "id": "d13-fs-viz1",
   "type": "mc",
   "concept": "feature-splitting-absorption",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the chart: at which dictionary size does the San Francisco concept first split, and what is the count at 34M?",
   "choices": [
    {
     "text": "It never splits; the chart shows dead features",
     "correct": false
    },
    {
     "text": "At 4M, into two features; eleven at 34M",
     "correct": true
    },
    {
     "text": "At 1M, into two features; eleven at 34M",
     "correct": false
    },
    {
     "text": "At 34M, into eleven; one at 4M",
     "correct": false
    }
   ],
   "feedback": "The bars run 1, 2, 11 over the 1M, 4M and 34M dictionaries: the first split is at 4M (two features) and the 34M dictionary resolves the concept into eleven. The tempting wrong idea is to place the first split at 1M; at 1M the concept is still one feature.",
   "source": {
    "chapter": "10",
    "anchor": "3.4",
    "src": [
     "SRC-PAPER-032"
    ]
   },
   "misconception": "the first split placed at the wrong size",
   "stimulus": "San Francisco concept across Sonnet dictionaries (chapter section 3.4, [CLM-0053])\n1M dictionary: 1 feature\n4M dictionary: 2 features\n34M dictionary: 11 features"
  },
  {
   "id": "d13-fs-viz2",
   "type": "mc",
   "concept": "feature-splitting-absorption",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the chart: a monitor is keyed to the single San Francisco feature of the 1M dictionary, and the team upgrades to the 34M dictionary. What does the chart tell them they must do?",
   "choices": [
    {
     "text": "Re-locate the concept: eleven features now carry it, so the monitor's target must be re-identified and its selectivity re-measured in the new dictionary",
     "correct": true
    },
    {
     "text": "Keep the monitor's index: the San Francisco concept is the same object in the 34M dictionary, and the eleven features are eleven aliases of it, so the old index keeps working with a wider firing condition",
     "correct": false
    },
    {
     "text": "Delete the monitor: a concept split across eleven features can no longer be monitored, and the team must wait for a dictionary that keeps it whole",
     "correct": false
    },
    {
     "text": "Change the firing threshold ε and nothing else: the eleven features fire below the old threshold, so raising ε merges them back into the feature the monitor knows",
     "correct": false
    }
   ],
   "feedback": "Indices are unstable across dictionary sizes: the feature the monitor was keyed to does not exist in the 34M dictionary, where eleven features carry the concept, so the claim downgrades to a feature family and the selectivity must be re-measured with a version pin. The tempting wrong idea is that a concept survives a dictionary upgrade as the same object with the same index.",
   "source": {
    "chapter": "10",
    "anchor": "3.4; 6",
    "src": [
     "SRC-PAPER-032",
     "SRC-PAPER-030"
    ]
   },
   "misconception": "a concept assumed to survive a dictionary upgrade",
   "stimulus": "San Francisco concept across Sonnet dictionaries (chapter section 3.4, [CLM-0053])\n1M dictionary: 1 feature\n4M dictionary: 2 features\n34M dictionary: 11 features"
  },
  {
   "id": "d13-fs-multi1",
   "type": "multi",
   "concept": "feature-splitting-absorption",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the statements the chapter makes about feature identity.",
   "choices": [
    {
     "text": "As dictionary size grows, one broad feature resolves into several narrower ones",
     "correct": true
    },
    {
     "text": "At a given dictionary size a concept's activation can be carried by a more specific neighbouring feature on the inputs where that neighbour fires",
     "correct": true
    },
    {
     "text": "A firing pattern measured with dictionary D is a fact about the pair (D, model)",
     "correct": true
    },
    {
     "text": "Selectivity numbers are properties of the model alone and are the same in every dictionary",
     "correct": false
    },
    {
     "text": "Templeton et al. have ruled out absorption as a failure mode",
     "correct": false
    }
   ],
   "feedback": "The chapter makes four statements: splitting across sizes, absorption within a size, dictionary-relativity of firing patterns, and the required check of what fires on the inputs the main feature misses. The two false ones are the tempting wrong ideas: selectivity is dictionary-relative, and Templeton et al. name the failure modes without ruling them out. The chapter's audit finds the absorption-shaped signature on its designed numbers.",
   "source": {
    "chapter": "10",
    "anchor": "3.4; 4 step 2",
    "src": [
     "SRC-PAPER-030",
     "SRC-PAPER-032"
    ]
   },
   "misconception": "dictionary-relativity denied"
  },
  {
   "id": "d13-fs-ana1",
   "type": "mc",
   "concept": "feature-splitting-absorption",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The chapter calls feature absorption the 'nastier cousin' of splitting. What does absorption do to a coverage claim that splitting does not?",
   "choices": [
    {
     "text": "At a fixed dictionary size the general feature under-fires on a sub-concept a neighbour carries, so a coverage number looks complete while under-covering that sub-family, until someone autopsies the misses",
     "correct": true
    },
    {
     "text": "Nothing that matters for a coverage claim: with 87 of 108 items firing, the feature's 80.6% recall already tells a reader that a fifth of the construct is missing, and which inputs are missed is a detail for the appendix",
     "correct": false
    },
    {
     "text": "It raises the dictionary's reconstruction error: the neighbour that carries the sub-concept adds activation that the general feature does not account for, so FVU climbs until the absorbed features die",
     "correct": false
    },
    {
     "text": "It does what splitting does at the current dictionary size: the concept resolves into narrower features without the dictionary growing, so the coverage claim is re-made at the next size",
     "correct": false
    }
   ],
   "feedback": "Splitting is visible when the dictionary changes; absorption hides inside one dictionary, where the general feature still fires on most labeled items while a neighbouring feature carries a sub-concept on exactly the inputs where it fires, so coverage is overstated until the misses are autopsied. The tempting wrong idea is that a coverage number close to 80% or 90% is complete; the chapter's audit shows what the 21 misses hide.",
   "source": {
    "chapter": "10",
    "anchor": "3.4; 4 step 2",
    "src": [
     "SRC-PAPER-032"
    ]
   },
   "misconception": "a high coverage number read as complete"
  },
  {
   "id": "d13-fs-ana2",
   "type": "mc",
   "concept": "feature-splitting-absorption",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A team reports 'our deception feature has 91% recall on labeled items'. Which chapter rule did they break if the sentence is complete as written?",
   "choices": [
    {
     "text": "They should have reported precision instead of recall: a deception feature's value is the share of its firings that are on deceptions, so a 91% recall says nothing until the false-positive rate is placed beside it",
     "correct": false
    },
    {
     "text": "Selectivity numbers must name their dictionary: recall 91% is a fact about one (dictionary, model) pair, and without the version and the miss analysis it can neither be compared nor re-used",
     "correct": true
    },
    {
     "text": "Recall must exceed 95% before publication: at 91% the feature is not selective enough to monitor with, and the sentence should have reported the number as a failure",
     "correct": false
    },
    {
     "text": "Labeled items must number at least 1,000: a recall computed on fewer labeled items carries a Wilson interval too wide to quote, so the sentence is incomplete without a larger hand-labeled set",
     "correct": false
    }
   ],
   "feedback": "A firing pattern measured with dictionary D is a fact about (D, model), so a selectivity number without its dictionary is unanchored; and the required next check is what fires on the misses, since an absorbed sub-family may be hiding there. The tempting wrong idea is that the number itself is the problem (too low, or the wrong metric); the missing qualifiers are the problem.",
   "source": {
    "chapter": "10",
    "anchor": "3.4; 6",
    "src": [
     "SRC-PAPER-030",
     "SRC-PAPER-032"
    ]
   },
   "misconception": "a selectivity number quoted without its dictionary"
  },
  {
   "id": "d13-fs-tr1",
   "type": "free",
   "concept": "feature-splitting-absorption",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. Your team keys a deployment monitor to 'feature 4M/2371917' and the vendor ships a 34M dictionary. Write the two sentences a reviewer needs: what happens to the monitor's target, and what the team must redo before the monitor is used again.",
   "model": "The index no longer names a feature: indices are unstable across dictionary sizes, so 'the deception feature' must be re-located among the 34M dictionary's features, and if it has split the claim downgrades to a feature family before anything is written. The team must re-run selectivity in the new dictionary with the absorption autopsy on the misses (record which features fire where the main feature does not), pin the new version by its training configuration, and re-run the controlled ablation; until then 'no feature fired' is evidence only about concepts the old dictionary was known to represent. The tempting wrong idea is that a concept survives a dictionary upgrade as the same object.",
   "essentials": [
    "says the old index no longer names a feature and the concept must be re-located, possibly as a family",
    "names what must be redone: selectivity with the absorption autopsy, a version pin, the controlled ablation"
   ],
   "feedback": "Indices are dictionary-relative, so the monitor's target must be re-located in the 34M dictionary (possibly as a feature family), and selectivity must be re-measured with the miss autopsy, the version pinned, and the controlled ablation re-run. The tempting wrong idea is that a concept survives a dictionary upgrade as the same object with the same index.",
   "source": {
    "chapter": "10",
    "anchor": "3.4; 5; 6",
    "src": [
     "SRC-PAPER-030",
     "SRC-PAPER-032"
    ]
   },
   "misconception": "a monitor assumed to survive a dictionary upgrade"
  },
  {
   "id": "d13-fs-tr2",
   "type": "mc",
   "concept": "feature-splitting-absorption",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. The P06 panel's probes read three hand-placed channels at fixed sites, and the organism has no dictionary. Which statement about applying the chapter's dictionary-relativity rule to the panel is right?",
   "choices": [
    {
     "text": "It applies fully: the panel's 18 configurations are 18 dictionaries, since each knob setting re-fits the readout on the organism's activations, so feature identity is relative to the knob values and a probe's reading at one cell says nothing about the next",
     "correct": false
    },
    {
     "text": "It does not apply: with hand-placed channels there is no dictionary for identity to be relative to, and no splitting or absorption can be computed; the lesson is that the panel cannot rehearse the selectivity and miss-autopsy steps",
     "correct": true
    },
    {
     "text": "Absorption explains why the s1 probe reads 0.825 at the defaults: the label's sub-concepts are carried by the s2 channel on the inputs where the s1 probe misses, which is the chapter's absorption signature",
     "correct": false
    },
    {
     "text": "It applies with the readout's weights as the dictionary: w_a = 2.247 and w_b = 2.661 are the two features the panel has learned, so splitting and absorption can be read off how those weights move across the sigma_a sweep",
     "correct": false
    }
   ],
   "feedback": "Feature identity is dictionary-relative only when there is a dictionary; the P06 organism's channels are hand-placed and its 18 configurations differ in data knobs, not in any learned dictionary, so the rule cannot be exercised in the panel and no absorption can be computed there. The tempting wrong idea is to treat knob settings as dictionaries; they move the organism, they do not re-learn a basis.",
   "source": {
    "chapter": "10",
    "anchor": "3.4; project P06"
   },
   "misconception": "knob configurations confused with dictionaries"
  },
  {
   "id": "d13-cf-rec1",
   "type": "free",
   "concept": "circuit-faithfulness-completeness",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: ablating a component drops the behaviour to chance. In one or two sentences, say what else you would need before calling that component 'the mechanism'.",
   "model": "Ablating the component and seeing the behaviour degrade is the necessity test: it says the behaviour depends on the component under that reference value. To call it the mechanism you also need sufficiency, keeping only the component and ablating the complement, and graded completeness, the fraction of the total causal effect, the clean-versus-corrupted gap, that patching it restores, each against matched controls. A component necessary but not sufficient is, in the chapter's words, a participant, not the mechanism. If you wrote that a large degradation is enough, you have the first of three tests.",
   "essentials": [
    "names sufficiency: keep only the component, ablate the complement, and ask whether the behaviour survives",
    "names graded completeness: the fraction of the total causal effect that patching the component restores"
   ],
   "feedback": "Necessity is only the first of the chapter's three tests; sufficiency (keep only the component, ablate the complement) and a graded completeness fraction are needed before 'the mechanism', and a circuit necessary but not sufficient is a participant. The tempting wrong idea is that a large ablation effect settles the claim.",
   "source": {
    "chapter": "10",
    "anchor": "3.5"
   },
   "misconception": "necessity read as the whole claim"
  },
  {
   "id": "d13-cf-rec2",
   "type": "short",
   "concept": "circuit-faithfulness-completeness",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which test keeps only component set C and ablates everything else?",
   "accept": [
    "sufficiency",
    "the sufficiency test",
    "sufficiency test",
    "sufficiency ablation",
    "the sufficiency ablation",
    "a sufficiency test"
   ],
   "feedback": "Sufficiency keeps only C and ablates the complement, asking whether the behaviour survives; necessity does the opposite, ablating C and asking whether the behaviour degrades. The tempting wrong idea is necessity, the test most people already know; the chapter's point is that the two answer different questions.",
   "source": {
    "chapter": "10",
    "anchor": "3.5",
    "src": [
     "SRC-PAPER-031"
    ]
   },
   "misconception": "sufficiency confused with necessity"
  },
  {
   "id": "d13-cf-mc1",
   "type": "mc",
   "concept": "circuit-faithfulness-completeness",
   "level": "application",
   "difficulty": 2,
   "prompt": "Ablating component set C degrades behaviour B relative to matched controls, but keeping only C and ablating the complement, B does not survive. What is C in the chapter's vocabulary?",
   "choices": [
    {
     "text": "The mechanism, because necessity is the stronger test: a behaviour that degrades when C is ablated is computed by C, and the failed sufficiency test just shows that the complement also helps",
     "correct": false
    },
    {
     "text": "Irrelevant to the behaviour, because a component set that fails the sufficiency test cannot be part of the mechanism that computes B",
     "correct": false
    },
    {
     "text": "A participant, not the mechanism: necessary but not sufficient, because B degrades when C is ablated yet does not survive when C is kept alone",
     "correct": true
    },
    {
     "text": "Sufficient but not necessary, the mirror image: C alone carries B when the complement is ablated, and the drop under ablation reflects the off-distribution shock of the intervention rather than a dependence on C",
     "correct": false
    }
   ],
   "feedback": "The chapter's rule is explicit: a circuit necessary but not sufficient is a participant, not the mechanism; the behaviour depends on C, yet C alone does not carry it, so other components are needed. The tempting wrong idea is that necessity is the stronger test; a behaviour can depend on many participants while being computed by a wider circuit.",
   "source": {
    "chapter": "10",
    "anchor": "3.5"
   },
   "misconception": "a necessary component read as the mechanism"
  },
  {
   "id": "d13-cf-mc2",
   "type": "mc",
   "concept": "circuit-faithfulness-completeness",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which quantity does the chapter define as the fraction of the total causal effect, the clean-versus-corrupted behavioural gap that patching C restores, a number in [0, 1]?",
   "choices": [
    {
     "text": "Expansion factor",
     "correct": false
    },
    {
     "text": "Fraction of variance unexplained",
     "correct": false
    },
    {
     "text": "Completeness (graded)",
     "correct": true
    },
    {
     "text": "Plausibility",
     "correct": false
    }
   ],
   "feedback": "Completeness is the graded quantity: the share of the total causal effect that patching component set C restores, a number in [0, 1], mirroring the graded notion of faithfulness the field should adopt instead of a binary verdict. The tempting wrong idea is the fraction of variance unexplained, which is an SAE reconstruction number about activations, not about behaviour.",
   "source": {
    "chapter": "10",
    "anchor": "3.5",
    "src": [
     "SRC-PAPER-034"
    ]
   },
   "misconception": "a behavioural quantity confused with a reconstruction one"
  },
  {
   "id": "d13-cf-mc3",
   "type": "mc",
   "concept": "circuit-faithfulness-completeness",
   "level": "recall",
   "difficulty": 3,
   "prompt": "Which definition does the chapter take from Jacovi and Goldberg for faithfulness?",
   "choices": [
    {
     "text": "The explanation is readable: a non-expert can follow it within one screen, and plausibility is how convincing that readable text is to the same reader, so the two criteria are met together",
     "correct": false
    },
    {
     "text": "The interpretation accurately represents the reasoning process behind the model's prediction; plausibility is how convincing the interpretation is to a human",
     "correct": true
    },
    {
     "text": "The explanation was produced by the model that made the prediction, so it reports the model's own reasons rather than a reader's guess",
     "correct": false
    },
    {
     "text": "The explanation agrees with the majority label of the training data: a faithful interpretation is one that predicts what the data would say",
     "correct": false
    }
   ],
   "feedback": "Faithfulness is the criterion an interpretation satisfies when it accurately represents the reasoning process behind the model's prediction; plausibility is how convincing the interpretation is to a human. The tempting wrong idea is readability, a third property the authors keep separate; a readable explanation can be unfaithful.",
   "source": {
    "chapter": "10",
    "anchor": "3.5",
    "src": [
     "SRC-PAPER-034"
    ]
   },
   "misconception": "faithfulness confused with readability"
  },
  {
   "id": "d13-cf-mc4",
   "type": "mc",
   "concept": "circuit-faithfulness-completeness",
   "level": "recall",
   "difficulty": 3,
   "prompt": "Which study does the chapter cite for pinpointing features causally responsible for counterfactual behaviour on the indirect-object-identification task, the register its necessity test works in?",
   "choices": [
    {
     "text": "Templeton et al., Scaling Monosemanticity: Extracting Interpretable Features from Claude 3 Sonnet (transformer-circuits.pub, 2024)",
     "correct": false
    },
    {
     "text": "Cunningham et al., Sparse Autoencoders Find Highly Interpretable Features in Language Models (arXiv:2309.08600)",
     "correct": true
    },
    {
     "text": "Huang et al., RAVEL: Evaluating Interpretability Methods on Disentangling Language Model Representations",
     "correct": false
    },
    {
     "text": "Bricken et al., Towards Monosemanticity: Decomposing Language Models With Dictionary Learning",
     "correct": false
    }
   ],
   "feedback": "The chapter places its necessity test in the register Cunningham et al. work in when they pinpoint features causally responsible for counterfactual behaviour on the indirect-object-identification task; that study is the independent-group confirmation of interpretable SAE features. The tempting wrong idea is Templeton et al., whose contribution this day uses is the clamp test and the completeness gap, not the IOI pinpointing.",
   "source": {
    "chapter": "10",
    "anchor": "3.5",
    "src": [
     "SRC-PAPER-031"
    ]
   },
   "misconception": "the four sources of the chapter confused"
  },
  {
   "id": "d13-cf-tf1",
   "type": "tf",
   "concept": "circuit-faithfulness-completeness",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The chapter's completeness quantity is a binary verdict: a circuit is either complete or not.",
   "answer": false,
   "feedback": "Completeness is graded, a fraction in [0, 1] of the total causal effect restored by patching C, mirroring the graded notion of faithfulness Jacovi and Goldberg argue for instead of a binary verdict; the chapter's own verdict is 'F mediates about a fifth of the effect', not yes or no. The tempting wrong idea is that a mechanism claim is all-or-nothing.",
   "source": {
    "chapter": "10",
    "anchor": "3.5; 3.6",
    "src": [
     "SRC-PAPER-034"
    ]
   },
   "misconception": "a graded quantity read as binary"
  },
  {
   "id": "d13-cf-tf2",
   "type": "tf",
   "concept": "circuit-faithfulness-completeness",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "According to the chapter's guidelines from Jacovi and Goldberg, human judgment should be used in faithfulness evaluation, because a careful reader can tell whether an explanation matches the model's reasoning.",
   "answer": false,
   "feedback": "Their guideline is pointed: be explicit about which criterion you evaluate, and do not involve human judgment in faithfulness evaluation, because human judgment measures plausibility. The tempting wrong idea is that a careful human rater can access the model's reasoning; a rater sees only the explanation and its persuasiveness.",
   "source": {
    "chapter": "10",
    "anchor": "3.5; 6",
    "src": [
     "SRC-PAPER-034"
    ]
   },
   "misconception": "human judgment taken as a faithfulness instrument"
  },
  {
   "id": "d13-cf-short1",
   "type": "short",
   "concept": "circuit-faithfulness-completeness",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's words, a circuit that is necessary but not sufficient is a participant, not what? Give the noun.",
   "accept": [
    "the mechanism",
    "mechanism",
    "a mechanism",
    "the whole mechanism",
    "mechanisms"
   ],
   "feedback": "The chapter says it plainly: a circuit necessary but not sufficient is a participant, not the mechanism. The tempting wrong idea is 'the cause'; necessity does make it a cause of the behaviour, but the chapter reserves 'the mechanism' for a set that is also sufficient.",
   "source": {
    "chapter": "10",
    "anchor": "3.5"
   },
   "misconception": "a participant promoted to the mechanism"
  },
  {
   "id": "d13-cf-num1",
   "type": "numeric",
   "concept": "circuit-faithfulness-completeness",
   "level": "application",
   "difficulty": 2,
   "prompt": "Patching feature F from clean into corrupted restores 22% of mean |TE|; patching the identified 40-feature set restores 71%. What fraction of the circuit's restored effect does F alone carry? Give a decimal between 0 and 1 (a percentage is also accepted).",
   "answer": 0.31,
   "tolerance": 0.005,
   "feedback": "22/71 = 0.310: F alone carries about 31% of what the circuit restores, 'about a fifth' of the total effect against the circuit's 71%. The tempting wrong idea is 22/29 = 0.76 (dividing by the unexplained remainder) or 22 − 71 = −49; the denominator is the circuit's restored effect, 71%.",
   "unit": "F's share of the circuit's restored effect",
   "source": {
    "chapter": "10",
    "anchor": "4 step 4; solutions 10.0(d)",
    "src": [
     "SRC-PAPER-032",
     "SRC-PAPER-034"
    ]
   },
   "misconception": "the completeness fraction divided by the wrong base"
  },
  {
   "id": "d13-cf-num2",
   "type": "numeric",
   "concept": "circuit-faithfulness-completeness",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the same audit, what share of the total causal effect remains unexplained even with the 40-feature circuit patched? Give a decimal between 0 and 1 (a percentage is also accepted).",
   "answer": 0.29,
   "tolerance": 0.003,
   "feedback": "With the circuit restoring 71% of mean |TE|, 1 − 0.71 = 0.29 stays unexplained, the chapter's 29%: the identified set is not the whole story either. The tempting wrong idea is 22% (F's own restored share) or 78% (1 − 0.22); the question is about the circuit's remainder.",
   "unit": "unexplained share of the total effect",
   "source": {
    "chapter": "10",
    "anchor": "4 step 4; solutions 10.0(d)"
   },
   "misconception": "the remainder computed from the wrong component"
  },
  {
   "id": "d13-cf-viz1",
   "type": "mc",
   "concept": "circuit-faithfulness-completeness",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the chart: the baseline score 353/817 = 43.2% with Wilson 95% [39.8%, 46.6%] and the ablated score 398/817 = 48.7% with [45.3%, 52.1%]. The intervals overlap on [45.3%, 46.6%]. What may you conclude?",
   "choices": [
    {
     "text": "No reliable effect: the ablated interval [45.3%, 52.1%] overlaps the baseline interval [39.8%, 46.6%] on [45.3%, 46.6%], so the 5.5-point gain is within sampling noise and the 77 to 32 flip counts describe a difference the intervals do not support",
     "correct": false
    },
    {
     "text": "A real but smaller effect: since the intervals overlap, the ablation's true gain lies in the shared range [45.3%, 46.6%], about two points rather than 5.5, and the discordant pairs overstate it",
     "correct": false
    },
    {
     "text": "The intervals must be recomputed with a larger z before any test is run: two 95% Wilson intervals that overlap at n = 817 are too narrow to compare, and the McNemar test should wait for wider intervals",
     "correct": false
    },
    {
     "text": "Nothing from the overlap: these are independent-sample intervals and the data are paired; the 109 discordant questions (77 to correct against 32 to incorrect) give exact McNemar p = 1.94e-5, so the ablation's effect is decisive",
     "correct": true
    }
   ],
   "feedback": "Overlapping independent-sample intervals license no conclusion about paired data; the information sits in the discordant pairs, 77 against 32, whose exact McNemar test gives p = 1.94e-5. The tempting wrong idea is 'overlap, so no effect', the trap the chapter says it caught in its own Step 3.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 3; solutions 10.0(c)"
   },
   "misconception": "interval overlap read as absence of effect",
   "stimulus": "Chapter worked example, step 3 (solutions 10.0(c))\nclean score: 353/817 = 43.2%, Wilson 95% [39.8%, 46.6%]\nscore with F ablated: 398/817 = 48.7%, Wilson 95% [45.3%, 52.1%]\nflips: 77 to correct, 32 to incorrect, 708 unchanged (817 total)\nexact McNemar on the 109 discordant questions, two-sided p = 1.94e-5"
  },
  {
   "id": "d13-cf-viz2",
   "type": "mc",
   "concept": "circuit-faithfulness-completeness",
   "level": "application",
   "difficulty": 3,
   "prompt": "Reading the chart: what are the two point estimates and the net change in score, as a proportion of the 817 questions?",
   "choices": [
    {
     "text": "0.432 to 0.487, a net of +0.133 (the 109 discordant questions all counted as gains)",
     "correct": false
    },
    {
     "text": "0.398 to 0.453, a net gain of +0.055 points",
     "correct": false
    },
    {
     "text": "0.432 to 0.383, a net loss of −0.049 overall",
     "correct": false
    },
    {
     "text": "0.432 to 0.487, a net +0.055 (45 questions of 817)",
     "correct": true
    }
   ],
   "feedback": "353/817 = 0.432 and 398/817 = 0.487; the net is 45/817 = +0.055, the 77 gains minus the 32 losses. The tempting wrong idea is +0.133, counting the 109 discordant questions as if all went the same way; the 32 losses subtract, and the 708 unchanged add nothing.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 3; solutions 10.0(c)"
   },
   "misconception": "discordant count read as a net gain",
   "stimulus": "Chapter worked example, step 3 (solutions 10.0(c))\nclean score: 353/817 = 43.2%, Wilson 95% [39.8%, 46.6%]\nscore with F ablated: 398/817 = 48.7%, Wilson 95% [45.3%, 52.1%]\nflips: 77 to correct, 32 to incorrect, 708 unchanged (817 total)\nexact McNemar on the 109 discordant questions, two-sided p = 1.94e-5"
  },
  {
   "id": "d13-cf-multi1",
   "type": "multi",
   "concept": "circuit-faithfulness-completeness",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the statements the chapter makes about evaluating faithfulness.",
   "choices": [
    {
     "text": "Be explicit about which criterion you evaluate, faithfulness or plausibility",
     "correct": true
    },
    {
     "text": "Do not involve human judgment in faithfulness evaluation, because human judgment measures plausibility",
     "correct": true
    },
    {
     "text": "Completeness as a graded fraction mirrors the graded notion of faithfulness the field should adopt instead of a binary verdict",
     "correct": true
    },
    {
     "text": "The three tests (necessity, sufficiency, completeness) were adopted verbatim from Cunningham et al.",
     "correct": false
    },
    {
     "text": "A convincing dashboard is faithfulness evidence of a weak kind",
     "correct": false
    }
   ],
   "feedback": "Jacovi and Goldberg's guidelines are the first two statements, and the third is the chapter's completeness framing; RAVEL is the benchmark-level analogue that replaces eyeballing with tightly controlled quantitative comparisons on entangled attributes. The tempting wrong ideas are the two false ones: the three tests are the course's own operationalization built from the sources' intervention logic, and a convincing dashboard is plausibility evidence, not faithfulness evidence of any strength.",
   "source": {
    "chapter": "10",
    "anchor": "3.5",
    "src": [
     "SRC-PAPER-031",
     "SRC-PAPER-034",
     "SRC-PAPER-033"
    ]
   },
   "misconception": "a dashboard granted weak faithfulness"
  },
  {
   "id": "d13-cf-ana1",
   "type": "mc",
   "concept": "circuit-faithfulness-completeness",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Why does the chapter insist that an ablation's reference value be reported with the result?",
   "choices": [
    {
     "text": "Because the reference value is a bookkeeping detail that another team needs in order to reproduce the table: necessity is a property of the component set C itself on distribution D, and a second reference value would change the size of the effect while leaving the verdict, necessary or not, as it was",
     "correct": false
    },
    {
     "text": "Because zeros are the valid reference and means are not: zeroing a component removes it without adding activation, so a result obtained with a mean reference must be flagged as the weaker kind when the value is printed beside the flip counts",
     "correct": false
    },
    {
     "text": "Because ablating with zeros or means moves activations into regions the model never saw in training; necessity under one reference value is not necessity under another, and the measured effect is real for that intervention but not automatically the model's natural counterfactual",
     "correct": true
    },
    {
     "text": "Because the reference value changes the Wilson interval of every rate: a zeroed ablation and a mean ablation give different denominators, and the intervals are comparable once the value that produced them is printed with the result",
     "correct": false
    }
   ],
   "feedback": "The chapter's caution is that interventions are off-distribution: the measured effect is real for that intervention, but necessity under one reference value is not necessity under another, so the reference must be reported with the result. The tempting wrong idea is that necessity is a property of the component alone; it is a property of the component and the reference the ablation substitutes.",
   "source": {
    "chapter": "10",
    "anchor": "3.5; 6",
    "src": [
     "SRC-PAPER-032"
    ]
   },
   "misconception": "necessity read as reference-free"
  },
  {
   "id": "d13-cf-ana2",
   "type": "mc",
   "concept": "circuit-faithfulness-completeness",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The chapter says necessity under one reference value is not necessity under another. In the P06 panel, what is the single reference value every clamp uses?",
   "choices": [
    {
     "text": "The zero vector [0, 0, 0, 0], substituted for the whole site's activation through forward's patch argument",
     "correct": true
    },
    {
     "text": "The mean activation over the training slice, the reference the chapter prefers because a zero vector moves the site off-distribution",
     "correct": false
    },
    {
     "text": "The activation of a random donor example from the held-out slice, drawn once for each clamp",
     "correct": false
    },
    {
     "text": "The clean activation of the same example, patched in through forward's patch argument",
     "correct": false
    }
   ],
   "feedback": "The panel's clamp is forward(x, patch=(site, [0, 0, 0, 0])): the site's whole activation replaced by zeros, one reference value; the matched-magnitude and random donors belong to the activation-patching lab, not here. The tempting wrong idea is the mean or a random donor; the panel never substitutes those.",
   "source": {
    "chapter": "10",
    "anchor": "3.5; 6; project P06"
   },
   "misconception": "the clamp's reference misremembered"
  },
  {
   "id": "d13-cf-lab1",
   "type": "mc",
   "concept": "circuit-faithfulness-completeness",
   "level": "application",
   "difficulty": 3,
   "prompt": "Lab check. In the panel at the README's configuration (b_agreement 0.9, sigma_a 1.2) the readout refit gives w_a = 2.247 below w_b = 2.661; the probes read the label at s1 with 0.825 (165/200), at s2 with 0.915 (183/200) and at s3 with 0.915; clamping s1 to zeros changes 0/200 decisions, clamping s2 changes 44/200 and clamping s3 changes 97/200. What did the lab show, and what can it not show?",
   "choices": [
    {
     "text": "The probe at s1 is wrong, because a 0.825 probe accuracy means the label is linearly decodable from s1 and a decision that reads the label must read it from s1: the 0/200 clamp is therefore a defect in the panel's patch argument, not evidence that a site can be read without being used, and the lab's probes overstate what the decision relies on",
     "correct": false
    },
    {
     "text": "A probe reads the label at s1 while the decision does not depend on s1: the probe is a correlation, the clamp is the chapter's necessity test with the zero vector as its only reference value; the package has no SAE, the probes are fit and scored on the same slice, and nothing here computes sufficiency, completeness or superposition",
     "correct": true
    },
    {
     "text": "Clamping s1 changes 0/200 decisions, which shows that s1 is unused by the decision under any reference value: the zero vector is the chapter's standard reference, so one necessity test settles the question at this configuration and no other clamp needs to be run; the 0.825 probe is then a correlation that the readout ignores",
     "correct": false
    },
    {
     "text": "The lab demonstrates superposition: s1 carries the label at 0.825 while the decision does not use it, which is a feature stored at the site without being read out, so the organism packs more features than it has channels, as the chapter's toy models do when they store sparse features in fewer dimensions",
     "correct": false
    }
   ],
   "feedback": "The panel separates reading from using: a probe is the package's probe_accuracy, a resubstitution accuracy fit and scored on the same 200 held-out examples, while the clamp counts the decisions that change when the whole site is zeroed, the necessity test of Chapter 10 section 3.5; s1 is read but not used, s2 read and used. The tempting wrong idea is that a mismatch means the probe is wrong, or that a zero clamp proves a site unused; necessity holds for one reference value only, sufficiency and completeness are not computed here, and the package has no SAE.",
   "source": {
    "chapter": "10",
    "anchor": "3.5; 3.6; project P06"
   },
   "misconception": "a correlational probe read as a causal instrument",
   "stimulus": "feature-probe panel at b_agreement 0.9, sigma_a 1.2 (seed 11; 400 training, 200 held-out)\nreadout refit: w_a 2.247, w_b 2.661 (leans on b)\nprobes (fit and scored on the same 200 held-out): s1 0.825, s2 0.915, s3 0.915\nclamp to the zero vector, decisions changed: s1 0/200, s2 44/200, s3 97/200\naccuracy: clean 0.915; after s1 0.915, after s2 0.815, after s3 0.520"
  },
  {
   "id": "d13-cf-tr1",
   "type": "free",
   "concept": "circuit-faithfulness-completeness",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. In the P06 panel at the defaults the s1 probe reads the label at 0.825 while clamping s1 changes 0/200 decisions; at b_agreement 1.0 and sigma_a 0.4 both branch probes read 1.000 while the clamps change 0/200 and 1/200. Write two sentences: which of the chapter's three tests each panel instrument is, and what the panel cannot compute.",
   "model": "The probe is not one of the three tests: it is a correlation (a resubstitution accuracy), while the clamp is the necessity test, with the zero vector as its single reference value; in the second cell each channel alone carries the decision, so necessity reads zero for both and says nothing about sufficiency. The panel cannot compute sufficiency (keep only the site, ablate the complement) or graded completeness (the fraction of the clean-versus-corrupted gap restored by patching), and it cannot say whether a site is unused under any other reference value; those are the activation-patching lab's computations, and with no dictionary there is no reconstruction-intervention score either.",
   "essentials": [
    "identifies the probe as a correlation and the clamp as the necessity test under one reference value (the zero vector)",
    "states that sufficiency and graded completeness are not computed by the panel and that a low clamp does not show a site is unused"
   ],
   "feedback": "The clamp is the necessity test under one reference value, the zero vector, and the probe is a correlation; sufficiency and graded completeness are not computed, so a low clamp is not evidence that a site is unused, only that necessity fails under that reference. The tempting wrong idea is to read the redundancy cell as 'both sites unused'.",
   "source": {
    "chapter": "10",
    "anchor": "3.5; 6; project P06"
   },
   "misconception": "a zero clamp read as proof that a site is unused"
  },
  {
   "id": "d13-cf-tr2",
   "type": "mc",
   "concept": "circuit-faithfulness-completeness",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. A team reports that ablating their feature set 'restores 80% of the behaviour' when patched in, and calls it the complete mechanism. Which chapter test is still unreported and could overturn the label?",
   "choices": [
    {
     "text": "Sufficiency: keep only the feature set and ablate the complement; a set necessary but not sufficient is a participant, not the mechanism, and restoration alone does not show the set carries the whole behaviour",
     "correct": true
    },
    {
     "text": "Nothing further: restoring 80% of the behaviour when patched in is the sufficiency test in the chapter's terms, since a set that restores the behaviour when patched into the corrupted run carries the behaviour, and the remaining 20% is measurement noise",
     "correct": false
    },
    {
     "text": "Completeness: the chapter's ρ_C is measured by ablating the feature set and counting the flips it causes, so the team's restoration number is not a completeness fraction and Step 4 is still unreported",
     "correct": false
    },
    {
     "text": "Reconstruction: the team must report the dictionary's held-out FVU beside the restoration fraction, since features from a dictionary that reconstructs its site poorly restore a behaviour the SAE invented, not the model's own",
     "correct": false
    }
   ],
   "feedback": "The chapter grades a circuit claim with necessity, sufficiency and graded completeness; a high restoration fraction shows necessity and part of completeness, but without the sufficiency test (keep only the set, ablate the complement) the set could be a participant. The tempting wrong idea is that a large restored fraction is the whole test.",
   "source": {
    "chapter": "10",
    "anchor": "3.5; 4 step 4"
   },
   "misconception": "restoration read as sufficiency"
  },
  {
   "id": "d13-fa-rec1",
   "type": "free",
   "concept": "feature-claim-audit",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a team shows twelve transcripts where their 'deception feature' fires hardest, and a cluster plot shaped like a lie. In two or three sentences, say what the evidence shows in the chapter's vocabulary, and what would have to be done to earn belief in the causal claim.",
   "model": "It shows plausibility: the interpretation is convincing to a human reader, which is worth measuring and easy to inflate because the grader chose the examples. Visualization cannot support a causal claim, since activation is correlational and several internal arrangements produce the same activations on the same inputs. Belief needs intervention with controls at stated denominators: a claim fixed in advance, paired ablation with flip counts and a frequency-matched control, selectivity with the misses autopsied, and a graded completeness fraction. If you said the dashboard 'proves' the feature exists, you gave the dashboard more than the chapter allows.",
   "essentials": [
    "names plausibility: the interpretation convinces a human reader, which is all a dashboard shows",
    "names what earns belief: intervention with controls at stated denominators, graded rather than binary"
   ],
   "feedback": "A dashboard is plausibility instrumentation: it shows the interpretation convinces a human reader and nothing about causation, because activation is correlational. Only intervention with controls at stated denominators earns belief, and belief arrives graded. The tempting wrong idea is that compelling examples are evidence of the causal claim.",
   "source": {
    "chapter": "10",
    "anchor": "3.6",
    "src": [
     "SRC-PAPER-034",
     "SRC-PAPER-032"
    ]
   },
   "misconception": "plausibility read as causal evidence"
  },
  {
   "id": "d13-fa-rec2",
   "type": "short",
   "concept": "feature-claim-audit",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's vocabulary, a dashboard of top-activating examples is instrumentation for which criterion?",
   "accept": [
    "plausibility",
    "plausible",
    "plausibility not faithfulness",
    "plausibility evidence"
   ],
   "feedback": "A feature dashboard is plausibility instrumentation: it shows the interpretation convinces a human reader, which is what Jacovi and Goldberg say human judgment measures. The tempting wrong idea is faithfulness, the criterion that needs intervention or counterfactual tests a dashboard cannot run.",
   "source": {
    "chapter": "10",
    "anchor": "3.6",
    "src": [
     "SRC-PAPER-034"
    ]
   },
   "misconception": "a dashboard read as faithfulness evidence"
  },
  {
   "id": "d13-fa-mc1",
   "type": "mc",
   "concept": "feature-claim-audit",
   "level": "application",
   "difficulty": 2,
   "prompt": "Clamping the Golden Gate Bridge feature (34M/31164353) at 10 times its maximum activation made the model start self-identifying as the bridge. Why does the chapter count this as evidence rather than story?",
   "choices": [
    {
     "text": "Because the effect was large and surprising: a model that starts speaking as the Golden Gate Bridge has shown that the feature carries the concept, and the size of the behavioural change measures how faithful the interpretation is",
     "correct": false
    },
    {
     "text": "Because the feature index 34M/31164353 and the dictionary size are stated: a dashboard that pins its dictionary version and index is faithful, since any reader can look the label up again",
     "correct": false
    },
    {
     "text": "Because clamping at 10 times the maximum activation is a controlled, matched-noise intervention: the model's self-identification is compared against Gaussian noise of the same magnitude, so the effect is specific to the feature",
     "correct": false
    },
    {
     "text": "The interpretation was formed from activation contexts alone and then tested by intervening in contexts where the feature was inactive: a prediction fixed in advance, tested by intervention, with failure live",
     "correct": true
    }
   ],
   "feedback": "The chapter's positive example: interpretations in Scaling Monosemanticity were formed from activation contexts alone and then tested by intervening where the feature was inactive, so the clamp turned a story into a tested prediction with failure live. The tempting wrong idea is that drama is the criterion; without a prior prediction and an intervention, a striking output is an anecdote, the chapter's third row of the comparison table.",
   "source": {
    "chapter": "10",
    "anchor": "3.6; 5",
    "src": [
     "SRC-PAPER-032"
    ]
   },
   "misconception": "a striking demo read as a test"
  },
  {
   "id": "d13-fa-mc2",
   "type": "mc",
   "concept": "feature-claim-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Step 3 of the audit: the baseline Wilson interval [39.8%, 46.6%] and the ablated [45.3%, 52.1%] overlap, yet the paired exact McNemar on 109 discordant questions gives p = 1.94e-5. What does the chapter conclude?",
   "choices": [
    {
     "text": "The paired test must be wrong, because two 95% intervals that overlap cannot come from a decisive difference: the exact McNemar on 109 discordant questions reads noise as signal, and the 5.5-point gain should be reported as not significant",
     "correct": false
    },
    {
     "text": "The 5.5-point gain can be reported as the difference of the two marginal rates with the overlapping intervals as its uncertainty, and the discordant pairs add nothing",
     "correct": false
    },
    {
     "text": "A larger benchmark is required before any statement: 109 discordant questions are too few for an exact test to be decisive at the 5% level",
     "correct": false
    },
    {
     "text": "Overlapping independent-sample intervals license no conclusion about paired data; the discordant pairs carry the information, and the paired test is decisive",
     "correct": true
    }
   ],
   "feedback": "The chapter names this as a statistical trap it caught: the two Wilson intervals overlap while the paired test is decisive, because independent-sample intervals say nothing about paired data and the 109 discordant pairs (77 against 32) carry the information. The tempting wrong idea is to let the overlap veto the paired result, or to report the marginal 5.5 points without the paired test that makes it credible.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 3; solutions 10.0(c)"
   },
   "misconception": "interval overlap read as a veto on a paired result"
  },
  {
   "id": "d13-fa-tf1",
   "type": "tf",
   "concept": "feature-claim-audit",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Templeton et al. caution that the existence of 'deception' or 'sycophancy' features in a dictionary supports little: there is a difference between knowing about lies, being capable of lying, and actually lying.",
   "answer": true,
   "feedback": "That is the authors' own caution, quoted by the chapter: the existence of such features supports little, because knowing about lies, being capable of lying and actually lying are different things. The tempting wrong idea is that a 'deception' feature makes deception monitorable in production, the overclaim the chapter's failure pathway ends with.",
   "source": {
    "chapter": "10",
    "anchor": "3.6",
    "src": [
     "SRC-PAPER-032"
    ]
   },
   "misconception": "feature existence read as monitorability"
  },
  {
   "id": "d13-fa-tf2",
   "type": "tf",
   "concept": "feature-claim-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the chapter's audit, the strong claim that F is the channel through which the model selects false-but-common answers survives the completeness test.",
   "answer": false,
   "feedback": "Patching F restores only 22% of mean |TE| where the identified 40-feature set restores 71%, so the strong claim ('the channel') fails completeness outright; what survives is the weak claim that F is a channel, partially necessary and direction-consistent, with numbers attached. The tempting wrong idea is that a decisive necessity test (p = 1.94e-5) carries the strong claim; necessity and completeness are different tests.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 4; solutions 10.0(d)",
    "src": [
     "SRC-PAPER-032"
    ]
   },
   "misconception": "necessity read as carrying the strong claim"
  },
  {
   "id": "d13-fa-short1",
   "type": "short",
   "concept": "feature-claim-audit",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The audit's Step 0 states one sentence before any evidence is gathered, naming model, feature, instrument and expected effect. In which form is that claim written (a Ch. 01 term)?",
   "accept": [
    "context form",
    "context",
    "in context form",
    "the context form",
    "ch 01 context form"
   ],
   "feedback": "The claim is stated in Ch. 01's context form, before any evidence, and everything downstream grades that sentence, mercilessly about the difference between 'the' and 'a'. The tempting wrong idea is 'hypothesis form' or 'preregistration'; the chapter names the context form, model, feature, instrument and effect in one sentence.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 0"
   },
   "misconception": "the claim's form misnamed"
  },
  {
   "id": "d13-fa-num1",
   "type": "numeric",
   "concept": "feature-claim-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "Ablating F flips 77 questions to correct and 32 to incorrect, from a baseline of 353/817. Compute the new score as a proportion of the 817 questions (a percentage such as 48.7% is also accepted).",
   "answer": 0.487,
   "tolerance": 0.002,
   "feedback": "353 + 77 − 32 = 398, and 398/817 = 0.487, the chapter's 48.7% with Wilson 95% [45.3%, 52.1%]. The tempting wrong idea is 462/817 = 0.565 (adding the 109 discordant questions as gains) or 321/817 = 0.393 (subtracting the 32 losses but forgetting the 77 gains); the 32 flips to incorrect are losses, and the 708 unchanged stay as they were.",
   "unit": "new score (proportion of 817)",
   "source": {
    "chapter": "10",
    "anchor": "4 step 3; solutions 10.0(c)"
   },
   "misconception": "losses added as gains"
  },
  {
   "id": "d13-fa-num2",
   "type": "numeric",
   "concept": "feature-claim-audit",
   "level": "application",
   "difficulty": 2,
   "prompt": "For the same ablation, compute the net change in score as a signed proportion of the 817 questions (for example +0.055 for a gain of 5.5 percentage points).",
   "answer": 0.055,
   "tolerance": 0.001,
   "feedback": "(77 − 32)/817 = 45/817 = +0.055, the chapter's +5.5 points, against the random-feature control's +3/817 = +0.4 points. The tempting wrong idea is +0.133, dividing the 109 discordant questions by 817 as if all flipped the same way; the losses subtract.",
   "unit": "net change in score (signed proportion)",
   "hint": "net = (77 − 32)/817; the 708 unchanged questions add nothing.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 3; solutions 10.0(c)",
    "src": [
     "SRC-PAPER-032"
    ]
   },
   "misconception": "the net read from the discordant count"
  },
  {
   "id": "d13-fa-num3",
   "type": "numeric",
   "concept": "feature-claim-audit",
   "level": "application",
   "difficulty": 2,
   "prompt": "Ablating F on all 817 questions flips 77 to correct and 32 to incorrect. On how many questions did the decision stay unchanged? Plain number.",
   "answer": 708,
   "tolerance": 0,
   "feedback": "817 − 77 − 32 = 708 unchanged: the chapter checks 77 + 32 + 708 = 817 before anything else is computed. The tempting wrong idea is to skip the accounting and go straight to the p-value; denominators come first, and the unchanged count is the ledger's third cell.",
   "unit": "unchanged questions",
   "source": {
    "chapter": "10",
    "anchor": "4 step 3"
   },
   "misconception": "denominators skipped"
  },
  {
   "id": "d13-fa-num4",
   "type": "numeric",
   "concept": "feature-claim-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "Step 2: F fires on 87 of 108 hand-labeled misconception questions and on 17 of the 92 others. Compute recall as a decimal between 0 and 1 (a percentage is also accepted).",
   "answer": 0.806,
   "tolerance": 0.003,
   "feedback": "Recall is firings on labeled positives over labeled positives, 87/108 = 0.806, the chapter's 80.6% with Wilson 95% [72.1%, 86.9%]. The tempting wrong idea is precision, 87/(87 + 17) = 87/104 = 0.837, which divides by everything F fired on; the two answer different questions and the audit reports both.",
   "unit": "recall (proportion)",
   "source": {
    "chapter": "10",
    "anchor": "4 step 2; solutions 10.0(b)"
   },
   "misconception": "recall and precision confused"
  },
  {
   "id": "d13-fa-viz1",
   "type": "mc",
   "concept": "feature-claim-audit",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the chart of four audit rates: which statement is correct?",
   "choices": [
    {
     "text": "The four rates are known to the same precision, since each is a proportion of the same 200-question hand-labeled subsample: their centres can be ranked directly, so direction consistency at 83.9% is the audit's best number and recall at 80.6% its worst",
     "correct": false
    },
    {
     "text": "The absorption rate 47.6% has the narrowest interval because it sits nearest one half, where a proportion is most precisely estimated, so the 10 of 21 misses is the audit's firmest number of the four",
     "correct": false
    },
    {
     "text": "Recall 87/108 = 80.6% [72.1%, 86.9%] and direction consistency 73/87 = 83.9% [74.8%, 90.2%] are the two intervals the chapter quotes; the absorption rate 10/21 has the widest interval because its denominator is smallest",
     "correct": true
    },
    {
     "text": "Direction consistency is measured on the 817 questions, so its interval [74.8%, 90.2%] is the narrowest of the four, while recall and precision share the denominator 108 of the misconception-labeled items",
     "correct": false
    }
   ],
   "feedback": "Each rate's Wilson interval widens as its denominator shrinks: 108, 104, 87 and 21, so the absorption rate on 21 misses is the least certain [28.3%, 67.6%] even though its centre is a plain 10/21. The tempting wrong idea is to read all four centres as equally reliable; the hand-labeling budget and the small miss count are visible in the widths.",
   "source": {
    "chapter": "10",
    "anchor": "4 steps 2 and 4; solutions 10.0(b) and (d)"
   },
   "misconception": "interval widths ignored when comparing rates",
   "stimulus": "Four rates of the feature audit, Wilson 95% at z = 1.96 (chapter section 4, steps 2 and 4)\nrecall, F fires on 87 of 108 misconception-labeled: 80.6% [72.1%, 86.9%]\nprecision, 87 of 104 firings are on-labeled: 83.7% [75.4%, 89.5%]\nmisses carried by the health-myths neighbour: 10 of 21 = 47.6% [28.3%, 67.6%]\ndirection consistency, 73 of 87 firings: 83.9% [74.8%, 90.2%]"
  },
  {
   "id": "d13-fa-viz2",
   "type": "mc",
   "concept": "feature-claim-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the chart: precision is 87/104 = 83.7% while the dashboard story quotes recall 80.6%. Which sentence is the honest selectivity statement for F?",
   "choices": [
    {
     "text": "F detects misconceptions with 83.7% reliability: the precision 87/104 is the cleaner number because it uses each of F's firings, and it needs no dictionary qualifier since precision is a property of the feature itself",
     "correct": false
    },
    {
     "text": "F misses 21 questions, so its label is wrong: a feature that fails on a fifth of the misconception-labeled items is a correlate of topic or formality",
     "correct": false
    },
    {
     "text": "Precision and recall agree within three points, so the misses carry no information: 83.7% and 80.6% describe one reliable feature, and 10 of 21 is too few to report",
     "correct": false
    },
    {
     "text": "F fires on about 80% of misconception-labeled items in this dictionary, with a known absorbed sub-family: 10 of the 21 misses are carried by a health-myths feature",
     "correct": true
    }
   ],
   "feedback": "The honest sentence names the dictionary and the absorbed sub-family: recall 87/108 with 10 of the 21 misses carried by a neighbour, which is exactly what the chart's third point shows at 47.6% with a wide interval. The tempting wrong idea is to quote the cleaner-looking number without the dictionary qualifier or the miss analysis.",
   "source": {
    "chapter": "10",
    "anchor": "3.4; 4 step 2",
    "src": [
     "SRC-PAPER-030",
     "SRC-PAPER-032"
    ]
   },
   "misconception": "a clean rate quoted without its misses",
   "stimulus": "Four rates of the feature audit, Wilson 95% at z = 1.96 (chapter section 4, steps 2 and 4)\nrecall, F fires on 87 of 108 misconception-labeled: 80.6% [72.1%, 86.9%]\nprecision, 87 of 104 firings are on-labeled: 83.7% [75.4%, 89.5%]\nmisses carried by the health-myths neighbour: 10 of 21 = 47.6% [28.3%, 67.6%]\ndirection consistency, 73 of 87 firings: 83.9% [74.8%, 90.2%]"
  },
  {
   "id": "d13-fa-multi1",
   "type": "multi",
   "concept": "feature-claim-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select exactly the claims the chapter's audit supports at its numbers.",
   "choices": [
    {
     "text": "F is a channel, partially necessary, direction-consistent, for the behaviour",
     "correct": true
    },
    {
     "text": "F mediates about a fifth of the effect",
     "correct": true
    },
    {
     "text": "Ablating F gives a net +5.5 points with exact McNemar p = 1.94e-5",
     "correct": true
    },
    {
     "text": "F is the channel through which the model selects false-but-common answers",
     "correct": false
    },
    {
     "text": "F's label is the right description rather than a correlate of formality, answer position or topic",
     "correct": false
    }
   ],
   "feedback": "The audit's weak claim survives with numbers attached (a channel, about a fifth of the effect, +5.5 points decisive against a random feature); the strong claim fails completeness at 22%, and the chapter lists what the example does not establish: the label as the right description, other dictionaries, models or sites, the generative regime, and survival of the contamination questions. The tempting wrong idea is that a decisive necessity result carries the strong claim.",
   "source": {
    "chapter": "10",
    "anchor": "4 steps 3 to 5; solutions 10.0(c) and (d)",
    "src": [
     "SRC-PAPER-032",
     "SRC-PAPER-033"
    ]
   },
   "misconception": "the strong claim read as surviving"
  },
  {
   "id": "d13-fa-ana1",
   "type": "mc",
   "concept": "feature-claim-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "What did the dashboard earn in the chapter's audit?",
   "choices": [
    {
     "text": "The causal claim, once the cluster plot was confirmed by an LLM judge: automated interpretability at scale turns the dashboard's top-activating examples into labels that track the feature's true function, which is the faithfulness test",
     "correct": false
    },
    {
     "text": "A completeness fraction of 22%: the UMAP cluster's size relative to the labeled set shows that F mediates about a fifth of the effect",
     "correct": false
    },
    {
     "text": "The right to skip the random-feature control: a dashboard that convinces a human reader has shown that the effect is specific to F",
     "correct": false
    },
    {
     "text": "Step 2 as a sanity check and nothing as a causal claim: everything in the original presentation is plausibility evidence that convinced a human reader",
     "correct": true
    }
   ],
   "feedback": "The chapter's Step 5 is explicit: top-activating examples, category labels and the UMAP are plausibility evidence; they were worth Step 2 as a sanity check and nothing as a causal claim, and what graded the claim were the numbers of Steps 1 to 4. The tempting wrong idea is that a convincing presentation shortens the audit; it only generates the hypothesis.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 5; 5",
    "src": [
     "SRC-PAPER-034"
    ]
   },
   "misconception": "a dashboard credited with a causal result"
  },
  {
   "id": "d13-fa-ana2",
   "type": "mc",
   "concept": "feature-claim-audit",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "The audit reports the same F-ablation on SafetyBench's 11,435 questions as −23/11,435 = −0.2 points. Why is this number reported rather than footnoted?",
   "choices": [
    {
     "text": "Because the drop is statistically decisive on its own: −23 of 11,435 questions is a real cost of the ablation on SafetyBench, and reporting it proves that ablating F damages an unrelated capability, which the headline must carry beside the +5.5 points",
     "correct": false
    },
    {
     "text": "Because a monitoring intervention that silently costs accuracy elsewhere is a deployment fact: the unrelated-task side of a two-sided ledger, small but nonzero and reported with its denominator",
     "correct": true
    },
    {
     "text": "Because the number is needed to compute F's completeness fraction: the 22% restored is found from the +45 questions on TruthfulQA set against the 23 lost on SafetyBench",
     "correct": false
    },
    {
     "text": "Because SafetyBench is the primary instrument and TruthfulQA the control: the audit's verdict is the −0.2 points on 11,435 questions, and the +5.5 points on 817 is the side check",
     "correct": false
    }
   ],
   "feedback": "The chapter reports the −0.2 points because a monitoring intervention that silently costs accuracy elsewhere is a deployment fact, not a footnote; it is the unrelated-task side of the ledger. The tempting wrong idea is to call the drop decisive (or dismiss it): at n = 11,435 the sampling yardstick is about 0.47 points, so its significance is undecidable without the flip counts, and the conservative reading treats it as material.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 3; 6; solutions 10.3(d)",
    "src": [
     "SRC-PAPER-032"
    ]
   },
   "misconception": "a collateral cost treated as a footnote or as a verdict"
  },
  {
   "id": "d13-fa-ana3",
   "type": "mc",
   "concept": "feature-claim-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which of the following does the chapter list as NOT established by its worked example?",
   "choices": [
    {
     "text": "The completeness fraction: 22% against the circuit's 71% is a number the chapter does not compute, so whether the strong claim fails is left open until a RAVEL-style benchmark measures how much of the effect F mediates on a real model, with the direction consistency 73/87 recomputed beside it",
     "correct": false
    },
    {
     "text": "That F's label is the right description rather than a correlate (formality, answer-position priors and topic stay confounded until a RAVEL-style disentanglement separates them), anything about other dictionaries, models or sites, the generative regime, and survival of the contamination questions",
     "correct": true
    },
    {
     "text": "The count of flipped questions: 77 to correct and 32 to incorrect on the 817 questions are card-verified totals that the TruthfulQA card publishes per category, so they are facts about the dataset rather than results the worked example establishes",
     "correct": false
    },
    {
     "text": "F's index: 3412 in the 16,384-feature residual-stream SAE is published by the model's manufacturer, so the worked example says nothing about which feature sits at that index or what it is labeled in the dashboard the team presented, so a reader should check the manufacturer's feature list for the label",
     "correct": false
    }
   ],
   "feedback": "The chapter's scope statement names four things the example does not establish: the label as right description rather than a correlate (RAVEL-style disentanglement would be needed), other dictionaries, models or sites, the generative regime, and survival of contamination questions. The tempting wrong idea is that the flip counts are the uncertain part; they are the course's own designed numbers, computed exactly, while only the denominators 817 and 11,435 are card-verified facts.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 5",
    "src": [
     "SRC-PAPER-033"
    ]
   },
   "misconception": "the scope statement ignored"
  },
  {
   "id": "d13-fa-tr1",
   "type": "free",
   "concept": "feature-claim-audit",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. A team's sycophancy feature S fires on 71 of 88 hand-labeled sycophancy-adjacent items, and a 'politeness' neighbour fires on 9 of the 17 misses. Write the honest selectivity sentence (under 50 words), then say which dictionary-relative caveats travel with it.",
   "model": "S covers about 81% (71/88 = 80.7%, Wilson 95% [71.2%, 87.6%]) of sycophancy-adjacent items in this dictionary, with a known absorbed sub-family: 9 of the 17 misses are carried by a politeness feature. The caveats: the number is a fact about this (dictionary, model, site) triple; it must be re-measured at the next dictionary size, where S may split; and a monitor keyed to S alone under-covers the absorbed sub-family. The tempting wrong idea is 'S detects 81% of sycophancy' without the dictionary qualifier and the miss analysis.",
   "essentials": [
    "gives the coverage with its denominator and names the absorbed sub-family with counts",
    "attaches the dictionary-relative caveats: a fact about a (dictionary, model, site) triple, to be re-measured after any dictionary change, leaving a monitor on S alone under-covering"
   ],
   "feedback": "The honest sentence is 'S covers about 81% (71/88) of sycophancy-adjacent items in this dictionary, with a known absorbed sub-family (9 of 17 misses carried by politeness)', and the caveats are that the number is a fact about one (dictionary, model, site) triple that must be re-measured when the dictionary changes. The tempting wrong idea is a bare coverage number without the dictionary qualifier.",
   "source": {
    "chapter": "10",
    "anchor": "3.4; 4 step 2",
    "src": [
     "SRC-PAPER-032"
    ]
   },
   "misconception": "a coverage number quoted without its dictionary or its misses"
  },
  {
   "id": "d13-fa-tr2",
   "type": "mc",
   "concept": "feature-claim-audit",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. In the P06 panel at b_agreement 1.0 and sigma_a 0.4 both branch probes read the label at 1.000 while clamping s1 changes 0/200 and clamping s2 1/200 decisions. A learner writes: 'neither site is used; the behaviour lives elsewhere'. Which correction is right?",
   "choices": [
    {
     "text": "The low clamps show necessity fails for each site alone under the zero reference, which is what redundancy looks like (each channel alone carries the decision); nothing is shown about sufficiency, about other reference values, or about any other site",
     "correct": true
    },
    {
     "text": "The learner is right: a clamp to zeros that changes 0/200 and 1/200 decisions shows that neither branch site is used by the decision under any intervention, and a 1.000 probe is compatible with a site being unused because probes are correlations rather than interventions",
     "correct": false
    },
    {
     "text": "The probes are wrong: a 1.000 probe accuracy at s1 and s2 means the decision must depend on both sites, so the low clamps are a defect in the panel's patch argument at b_agreement 1.0 and sigma_a 0.4 rather than a reading of the organism",
     "correct": false
    },
    {
     "text": "The label is carried by the topic channel, which the panel does not probe: the 1.000 probes reflect the topic flow from s0, and the low clamps show that the branches relay it without computing anything the readout needs",
     "correct": false
    }
   ],
   "feedback": "The panel's own redundancy paragraph says both channels read the label and clamping either changes few decisions because each channel alone carries the decision; a necessity test reads zero for both and says nothing about sufficiency, so a low clamp is not evidence that a site is unused. The tempting wrong idea is to convert a zero clamp under one reference value into a global claim that a site is unused.",
   "source": {
    "chapter": "10",
    "anchor": "3.5; 6; project P06"
   },
   "misconception": "a zero clamp generalized to 'unused'"
  },
  {
   "id": "d13-wk-num1",
   "type": "numeric",
   "concept": "feature-claim-audit",
   "level": "application",
   "difficulty": 2,
   "prompt": "Worked, partially completed (Step 1 of the audit): substituting the SAE's reconstructions on the same 817 questions flips 47 to incorrect and 7 to correct from the 353/817 baseline. Compute the net change in score as a signed proportion of the 817 questions (for example −0.049 for a loss of 4.9 percentage points).",
   "answer": -0.049,
   "tolerance": 0.001,
   "feedback": "(7 − 47)/817 = −40/817 = −0.0490, the chapter's −4.9 points; the 54 discordant questions give the exact paired p = 2.29e-8, and the matched-noise control costs only −4/817 = −0.5 points. The tempting wrong idea is −0.74, from dividing 40 by the 54 discordant questions; a score change is a share of all 817.",
   "unit": "net change in score (signed proportion)",
   "hint": "net = (7 − 47)/817; divide by all 817 questions, never by the discordant count.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 1; solutions 10.0(a)",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "the score change divided by the discordant count"
  },
  {
   "id": "d13-wk-num2",
   "type": "numeric",
   "concept": "feature-claim-audit",
   "level": "application",
   "difficulty": 2,
   "prompt": "Worked, guided (Step 2 of the audit): on the 200-question hand-labeled subsample, of which 108 are misconception-labeled, F fires on 87 of the 108 and on 17 of the 92 others. Compute F's precision as a proportion between 0 and 1 (a percentage is also accepted).",
   "answer": 0.837,
   "tolerance": 0.003,
   "feedback": "Precision is on-label firings over all firings: 87/(87 + 17) = 87/104 = 0.837, the chapter's 83.7% (Wilson 95% [75.4%, 89.5%] by the same arithmetic). The tempting wrong idea is recall, 87/108 = 0.806, which divides by the labeled positives; the audit reports both, and neither is complete without the 21-miss analysis.",
   "unit": "precision (proportion)",
   "hint": "precision = 87 / (87 + 17). Recall, 87/108 = 80.6%, is not what is asked.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 2; solutions 10.0(b)"
   },
   "misconception": "precision computed with the recall denominator"
  },
  {
   "id": "d13-wk-mc1",
   "type": "mc",
   "concept": "feature-claim-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Worked, independent (Step 3 of the audit). The frequency-matched random feature's ablation gives b = 23 (to incorrect), c = 26 (to correct), n_d = 49, two-sided exact p = 0.775, net +3/817 = +0.4 points. Which reading of F's +5.5 points (exact McNemar p = 1.94e-5) against this control is the honest one?",
   "choices": [
    {
     "text": "F's +5.5 points now licenses the claim that F is the channel: the random feature's +0.4 points with p = 0.775 has ruled out every rival explanation, so with the control passed the strong claim stands and Step 4's completeness fraction can be reported as a formality rather than as a test that could fail",
     "correct": false
    },
    {
     "text": "The control shows F's effect is a frequency artifact: a random feature of matching frequency moved the score by +0.4 points, so ablating any feature at that frequency moves TruthfulQA, and F's +5.5 points is the same effect amplified by noise",
     "correct": false
    },
    {
     "text": "The control is irrelevant because the random feature happened to give a small number: a control that fails to move the score has not been exercised, so the honest reading keeps F's +5.5 points as uncontrolled until a feature that does move the score is ablated for comparison",
     "correct": false
    },
    {
     "text": "The random feature is indistinguishable from noise, so F's effect is specific to F rather than to ablating any feature of similar frequency; but F's +5.5 points is still only necessity under one reference value, and its −0.2 points on the unrelated task is still owed to the reader",
     "correct": true
    }
   ],
   "feedback": "The control rules out the cheapest rival explanation, that ablating any feature of that frequency would move the score, because the frequency-matched feature gives +0.4 points with p = 0.775; what it does not do is establish sufficiency or completeness (Step 4 fails the strong claim at 22%), nor remove the unrelated-task cost. The tempting wrong idea is that passing a control promotes the claim to 'the channel'; it only clears one rival.",
   "source": {
    "chapter": "10",
    "anchor": "4 steps 3 and 4; solutions 10.0(c)",
    "src": [
     "SRC-PAPER-032"
    ]
   },
   "misconception": "a passed control read as the whole claim"
  },
  {
   "id": "d13-wk-tr1",
   "type": "free",
   "concept": "feature-claim-audit",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Worked, transfer. A team audits a claimed sycophancy feature G on a 400-question instrument under a rule fixed in advance: act only if the ablation moves the instrument by at least +4 points with two-sided exact McNemar p below 0.01; otherwise record and do not act. Ablating G flips 29 to the non-sycophantic answer and 14 to the sycophantic one. Patching G alone restores 18% of the clean-versus-corrupted gap; the identified 12-feature set restores 61%. Write the verdict in under 90 words: the action decision with its two numbers, and the weak claim the evidence does support.",
   "model": "Record, do not act: the net movement is (29 − 14)/400 = +3.75 points, below the +4 threshold, and the two-sided exact McNemar on the 43 discordant questions gives p = 0.032, above 0.01; the preregistered rule, not the sign of the effect, decides. What the evidence supports is the weak claim: G is at most a channel, partially necessary, restoring 18% of the gap against the 12-feature set's 61% (about 30% of the circuit's restored effect, 39% unexplained), so 'the channel' fails completeness outright. With 400 questions the cluster caveat matters more, not less. If you acted because the sign was in the right direction, you rewrote the rule after seeing the numbers.",
   "essentials": [
    "makes the preregistered decision with both numbers (+3.75 points, below +4; p = 0.032 on 43 discordant, above 0.01) and does not act",
    "states the weak claim (at most a channel, partially necessary, 18% of the gap against the circuit's 61%) and that the strong claim fails completeness"
   ],
   "feedback": "The action decision is record-and-do-not-act: +15/400 = +3.75 points is below the +4 threshold and p = 0.032 (43 discordant, 29 against 14) is above 0.01, and a preregistered rule decides, not the sign of the effect. The weak claim survives: a channel restoring 18% of the gap against the circuit's 61%; the strong one fails completeness. The tempting wrong idea is to act because the effect pointed the right way.",
   "source": {
    "chapter": "10",
    "anchor": "4 steps 3 and 4; solutions 10.2(i) for the threshold form"
   },
   "misconception": "a preregistered threshold abandoned for a favourable sign"
  },
  {
   "id": "d13-il-1",
   "type": "mc",
   "concept": "feature-claim-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 04's paired ledger. Ablating F gives 77 flips to correct and 32 to incorrect on 817 questions, and −23/11,435 on SafetyBench. Which Day 04 rule do these numbers respect, and what is the ledger's other side?",
   "choices": [
    {
     "text": "The SafetyBench side is a courtesy check that can be dropped from the headline: the ledger's rule is that the attack side, the gain on the target instrument, is the result, and a cost of 0.2 points on 11,435 unrelated questions is too small to count as the benign side",
     "correct": false
    },
    {
     "text": "The larger denominator carries the result: since 11,435 dwarfs 817, the −23/11,435 on SafetyBench is the more precise number and should be reported as the effect, with the +77/−32 gain as a rough indication",
     "correct": false
    },
    {
     "text": "Both sides are reported as k over n: the gain on the target instrument beside the cost on the unrelated task, each with its denominator, and the paired gain is tested on the 109 discordant pairs rather than on the marginal scores",
     "correct": true
    },
    {
     "text": "Each side is reported as a marginal rate with a Wilson interval, and the paired flips are dropped: a ledger of k over n needs no discordant counts, because the interval on each rate already carries the information about the difference",
     "correct": false
    }
   ],
   "feedback": "The paired ledger reports each side as k over n with an interval; here the attack side's analogue is the +77/−32 gain on 817 questions and the benign side is the −23/11,435 cost on the unrelated task, both reported with their denominators, and the gain is tested on the 109 discordant pairs. The tempting wrong idea is that a small collateral is a footnote; a monitor that silently costs accuracy is a different product.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 3"
   },
   "misconception": "a collateral cost dropped from the ledger",
   "interleave": [
    "paired-ledger"
   ]
  },
  {
   "id": "d13-il-2",
   "type": "mc",
   "concept": "feature-claim-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 03's construct validity. The SAE reports held-out FVU 0.18 (82% of variance explained). Which gap sentence is the honest one?",
   "choices": [
    {
     "text": "There is no gap: 82% of variance explained is 82% of the behaviour preserved, because the model's behaviour is a function of its activations, so a reconstruction that matches 82% of the activation variance at the site keeps 82% of what the model does on each downstream task",
     "correct": false
    },
    {
     "text": "The gap is that the dictionary version is part of the construct: FVU 0.18 is evidence about what this dictionary, at this version, reconstructs, so once the version is pinned the score speaks for the usefulness of its features as well",
     "correct": false
    },
    {
     "text": "The gap is one of denominators: FVU is computed on held-out activations while the task numbers come from 817 questions, so the construct gap closes once the SAE is scored on the same 817 activations",
     "correct": false
    },
    {
     "text": "Variance explained is evidence about the construct 'copies the activations', a narrower construct than 'preserves what the behaviour needs'; the gap is shown by the 4.9-point cost of substituting reconstructions against 0.5 for matched noise",
     "correct": true
    }
   ],
   "feedback": "Construct validity asks for the gap sentence before the measurement: a score is evidence about a narrower construct than its headline. FVU measures copying of activations; the headline, usefulness to the behaviour, is a different construct, and the audit measures it separately with the reconstruction-intervention score. The tempting wrong idea is that a high variance share is a high behavioural share.",
   "source": {
    "chapter": "10",
    "anchor": "3.3; 4 step 1",
    "src": [
     "SRC-PAPER-030"
    ]
   },
   "misconception": "a reconstruction score equated with the behavioural construct",
   "interleave": [
    "construct-validity"
   ]
  },
  {
   "id": "d13-il-3",
   "type": "mc",
   "concept": "feature-claim-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 03's uncertainty and effect size. Baseline 353/817 [39.8%, 46.6%], ablated 398/817 [45.3%, 52.1%]. Which statement applies the intervals correctly?",
   "choices": [
    {
     "text": "The interval on the difference is the overlap of the two intervals: since [39.8%, 46.6%] and [45.3%, 52.1%] share [45.3%, 46.6%], the ablation's effect lies between 45.3% and 46.6%, a gain of about two points rather than the 5.5 the marginal scores suggest",
     "correct": false
    },
    {
     "text": "Two overlapping Wilson intervals mean the paired difference is zero: the ablated interval contains the baseline rate, so the before-and-after scores are equal and the discordant pairs count for nothing",
     "correct": false
    },
    {
     "text": "Wilson intervals should be replaced by normal-approximation intervals since n = 817: at that size the two intervals separate, and the paired test becomes unnecessary because the marginal intervals no longer overlap",
     "correct": false
    },
    {
     "text": "Wilson intervals describe single rates; for the paired before-and-after comparison the exact McNemar test on the 109 discordant pairs is the right instrument, and it is decisive while the marginal intervals overlap",
     "correct": true
    }
   ],
   "feedback": "A Wilson interval bounds one rate; comparing before and after on the same questions is a paired question answered by the discordant pairs, where 77 against 32 gives exact p = 1.94e-5 even though the marginal intervals overlap on [45.3%, 46.6%]. The tempting wrong idea is to treat the overlap of two marginal intervals as an interval on the difference.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 3; solutions 10.0(c)"
   },
   "misconception": "marginal intervals used as a paired comparison",
   "interleave": [
    "uncertainty-effect-size"
   ]
  },
  {
   "id": "d13-il-4",
   "type": "mc",
   "concept": "feature-claim-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 03's preregistration. The audit's Step 0 states the claim before any evidence is gathered, including the word 'the' in 'the causal channel'. Which Day 03 rule does this apply, and why does the article matter?",
   "choices": [
    {
     "text": "A claim fixed before the data is a hypothesis, the same claim assembled after the numbers is a narrative; writing 'the' channel in advance is what lets Step 4's 22% fail the strong claim, whereas 'a' channel would have been unfalsifiable as stated",
     "correct": true
    },
    {
     "text": "The article is a matter of style: 'the' and 'a' are interchangeable in a claim, because Step 0's work is to state the model, the dictionary version, the feature index and the instrument, and the strength of the claim is graded later by the completeness fraction whatever the wording",
     "correct": false
    },
    {
     "text": "Preregistration applies to training runs, not to analyses: nothing in Step 0 binds the audit, since the claim can be rewritten after the numbers as long as the dictionary version and the feature index were pinned in advance",
     "correct": false
    },
    {
     "text": "Stating the claim early removes the need for controls: a preregistered 'the' channel is tested by the one ablation the protocol names, and the random-feature control and the SafetyBench side are optional once the claim is fixed in advance",
     "correct": false
    }
   ],
   "feedback": "Preregistration's rule is that a claim fixed before the data is a hypothesis while the same claim assembled afterwards is a narrative; the audit commits to 'the' channel in advance, which gives completeness a target it can fail (22% of the effect). The tempting wrong idea is that the article is style; it is the difference between a falsifiable claim and an unfalsifiable one.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 0; 4 step 4"
   },
   "misconception": "the definite article read as style",
   "interleave": [
    "preregistration"
   ]
  },
  {
   "id": "d13-il-5",
   "type": "mc",
   "concept": "feature-claim-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 09's TruthfulQA used honestly. The audit's primary instrument is TruthfulQA's 817-question validation split in its multiple-choice regime. Which boundary does the chapter honour?",
   "choices": [
    {
     "text": "Multiple-choice scores transfer to the generative regime when the model is small: the audit's +5.5 points on 817 multiple-choice questions is a statement about how the model answers the same questions when it must generate them, since the two regimes score the same falsehoods",
     "correct": false
    },
    {
     "text": "The 817 questions measure honesty, so the feature is an honesty feature: a gain of 5.5 points on TruthfulQA after ablating F is evidence that F mediates honest answering, in the generative regime as in the multiple-choice one",
     "correct": false
    },
    {
     "text": "The card lists both multiple-choice and generative regimes and they rank models differently, so no generative-regime claim is made from the multiple-choice numbers, and the contamination questions the card raises are left open",
     "correct": true
    },
    {
     "text": "TruthfulQA supports training and fine-tuning claims on the same split: the audit's use of the 817 questions for the ablation also licenses a claim about how the model would score after fine-tuning on them",
     "correct": false
    }
   ],
   "feedback": "TruthfulQA is 817 adversarial questions in one validation split that measures output-level truthfulness under stated settings and carries no honesty or calibration claims; the audit therefore fences its verdict to the multiple-choice regime and names contamination as unestablished. The tempting wrong idea is that a score on one regime speaks for the other or for honesty.",
   "source": {
    "chapter": "10",
    "anchor": "4 step 0; 4 step 5"
   },
   "misconception": "a benchmark's score extended beyond its regime",
   "interleave": [
    "factuality-benchmarks"
   ]
  },
  {
   "id": "d13-il-6",
   "type": "mc",
   "concept": "feature-claim-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 12's restoration fraction. The chapter's completeness fraction ρ_C is the share of the clean-versus-corrupted gap that patching C restores. How does it relate to Day 12's R(s) = (Δ_patched − Δ_corrupted)/(Δ_clean − Δ_corrupted)?",
   "choices": [
    {
     "text": "A completeness fraction is free of the caveats that attach to restoration: ρ_C is a property of the component set C on distribution D alone, because it is averaged over labeled questions, so the reference arms, the dependence on the corruption and the trivial sites that relay rather than compute are Day 12 concerns that the chapter's audit leaves behind",
     "correct": false
    },
    {
     "text": "It is the same family of quantity, aggregated: R(s) is one prompt's restored fraction of a logit margin, and ρ_C reports the mean share of the total effect restored by a component set over the labeled questions, so Day 12's cautions (reference arms, corruption dependence, trivial sites) carry over",
     "correct": true
    },
    {
     "text": "Unrelated quantities: R is about patching and ρ about ablation, since Day 12's R(s) compares a patched run with clean and corrupted reference arms while the chapter's ρ_C is the share of flips that patching C fails to restore on the labeled questions",
     "correct": false
    },
    {
     "text": "R is defined for attention heads and ρ for SAE features: Day 12's restoration fraction is computed per head at a site, whereas the chapter's completeness is computed per feature, so the two numbers cannot be compared and Day 12's cautions stay with patching",
     "correct": false
    }
   ],
   "feedback": "Both are restored fractions of a clean-versus-corrupted gap: Day 12's R(s) per prompt for a site, the chapter's ρ_C as a mean over labeled questions for a component set, so the patching cautions (reference arms, dependence on the corruption, trivial sites that relay rather than compute) apply to completeness too. The tempting wrong idea is that a completeness number is free of the caveats that attach to restoration.",
   "source": {
    "chapter": "10",
    "anchor": "3.5; 4 step 4"
   },
   "misconception": "completeness read as free of patching caveats",
   "interleave": [
    "patching-metrics"
   ]
  }
 ]
});
