ACADEMY_DEFINE("lesson.day-13", {
 "schema": 1,
 "id": "day-13",
 "title": "Sparse features and circuits",
 "phase": 2,
 "objectives": [
  "Explain superposition and polysemanticity in your own words, state why the one-neuron-one-feature reading fails, and say why superposition is a hypothesis with toy-model and observational support rather than a settled fact.",
  "Write the sparse autoencoder's encoder, decoder and loss in the chapter's notation and compute the expansion factor d_SAE/d for the anchored dictionaries (512 to 131,072 features on a 512-neuron MLP).",
  "Classify an SAE evaluation's numbers as reconstruction (FVU, L0) or usefulness (the reconstruction-intervention score against a matched-noise control) and explain why low reconstruction error is not evidence of a causally meaningful decomposition.",
  "State feature splitting and feature absorption in one sentence each, write a selectivity sentence that names its dictionary and its absorbed sub-family, and explain why a monitor keyed to one feature index is hostage to the next dictionary release.",
  "Grade a circuit claim with necessity, sufficiency and a graded completeness fraction from flip counts, computing the exact McNemar test on the discordant pairs and Wilson intervals for every rate, and diagnose the overlapping-intervals trap.",
  "Audit a claimed feature end to end (the claim stated first, reconstruction against usefulness, selectivity with the miss autopsy, controlled paired ablation, completeness) and separate the weak claim that survives from the strong claim that fails.",
  "Run the feature-probe lab, read what its probes and clamps show at the README's configuration and across the 18-cell grid, and state what the panel cannot show (no SAE, resubstitution probes, a necessity test under one reference value)."
 ],
 "concepts": [
  {
   "id": "superposition",
   "label": "Superposition: more features than dimensions",
   "oneLine": "Many neurons are polysemantic, responding to mixtures of semantically unrelated inputs; the leading explanation is superposition, a network representing more features than it has neurons in an overcomplete set of directions that sparsity lets it disambiguate, a hypothesis with strong toy-model and observational support whose practical response is dictionary learning.",
   "prereqs": [
    "features-linear-representation"
   ]
  },
  {
   "id": "sae-setup",
   "label": "The SAE setup and notation",
   "oneLine": "A dictionary of size d_SAE much larger than the site dimension d encodes an activation x into a sparse vector z = ReLU(W_enc x + b_enc) and decodes a reconstruction with a squared-error plus L1 loss, with the expansion factor d_SAE/d, a stated firing threshold, mean L0 and held-out FVU as the bookkeeping quantities.",
   "prereqs": [
    "superposition",
    "residual-stream"
   ]
  },
  {
   "id": "reconstruction-vs-usefulness",
   "label": "Reconstruction versus usefulness: the metric answering the wrong question",
   "oneLine": "FVU is the natural first metric and the wrong load-bearing one: low reconstruction error does not track interpretability or usefulness, dead features inflate the dictionary, and a decomposition is useful only if substituting its reconstructions preserves the behaviours you care about and its features support correct causal predictions under intervention.",
   "prereqs": [
    "sae-setup",
    "construct-validity"
   ]
  },
  {
   "id": "feature-splitting-absorption",
   "label": "Feature splitting and absorption: feature identity is dictionary-relative",
   "oneLine": "As a dictionary grows one broad feature resolves into several narrower ones (splitting), and at a fixed size a concept's activation can be carried by a more specific neighbouring feature on the inputs where that neighbour fires (absorption), so a firing pattern measured with dictionary D is a fact about the (D, model) pair and selectivity numbers must name their dictionary and autopsy the misses.",
   "prereqs": [
    "sae-setup",
    "regression-pinning",
    "evaluation-provenance"
   ]
  },
  {
   "id": "circuit-faithfulness-completeness",
   "label": "Circuit claims: faithfulness and completeness as measurable quantities",
   "oneLine": "A circuit claim says component set C is how model M computes behaviour B on distribution D, and it is graded by three operational tests that each yield a number (necessity under a stated reference, sufficiency by ablating the complement, and a graded completeness fraction of the total causal effect restored), mirroring the graded faithfulness the field should adopt instead of a binary verdict.",
   "prereqs": [
    "mediation-framing",
    "patching-metrics",
    "activation-patching",
    "paired-ledger"
   ]
  },
  {
   "id": "feature-claim-audit",
   "label": "Auditing a claimed feature: why a compelling visualization is not evidence",
   "oneLine": "A feature dashboard is plausibility instrumentation that shows an interpretation convinces a human reader; only intervention with controls at stated denominators earns belief, and belief arrives graded, as the end-to-end audit of a claimed misconception feature shows: the weak claim (a channel, partially necessary, direction-consistent) survives with numbers attached and the strong claim (the channel) fails completeness.",
   "prereqs": [
    "reconstruction-vs-usefulness",
    "feature-splitting-absorption",
    "circuit-faithfulness-completeness",
    "construct-validity",
    "factuality-benchmarks",
    "preregistration",
    "audit-budget-protocols"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-030",
  "SRC-PAPER-031",
  "SRC-PAPER-032",
  "SRC-PAPER-033",
  "SRC-PAPER-034"
 ],
 "nonClaims": [
  "The chapter's worked example is the course's own designed illustration: the model with the 16,384-feature residual-stream SAE, feature F at index 3412, FVU 0.18 at L0 24, the 817-question scores and the 22% against 71% completeness numbers were computed by the chapter's script and are not a measurement of any deployed or open model. Only the denominators, 817 and 11,435, are card-verified facts.",
  "The lab's organism is a deterministic two-branch toy with three hand-placed channels, one seed and a fixed 3% cross-leak. The package has no sparse autoencoder, so superposition, dictionary learning, splitting and absorption are not computed in the panel, the probes are resubstitution accuracies, the clamp is a necessity test under a single reference value, and none of its numbers transfers to a transformer or to a real SAE.",
  "Superposition is a hypothesis with toy-model and observational support, not a settled fact. The SAE results are cited at the access levels the source register records (Bricken et al. and Templeton et al. at full-text-read, Cunningham et al. at abstract-read), and the Scaling Monosemanticity findings, including the roughly 60% London-borough coverage, are the manufacturer's self-evaluation of its own model.",
  "A necessity, sufficiency and completeness triple grades one claim about one (component set, model, site, reference value, distribution); it certifies no model as interpretable or safe. Interventions move activations off-distribution, benchmark questions that share templates make the effective number of independent observations smaller than the discordant count, so the chapter's p-values flatter the result, and a feature's label can be a correlate of formality, answer position or topic until a controlled disentanglement separates them."
 ],
 "blocks": [
  {
   "id": "d13-b01",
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
   "title": "Retrieve first: what does 'it lights up' prove?",
   "prompt": "Answer from memory before any explanation. These questions ask what you already know or can reason out about reading a network's internals: what it means when one unit responds to unrelated things, what a sparse autoencoder is for, what a reconstruction score leaves open, what happens to a feature when its dictionary grows, what a circuit claim needs beyond ablation, and what a dashboard of activating examples actually shows. The explanation is revealed only after your attempt, and a wrong or blank answer is welcome: the attempt is the point.",
   "items": [
    "d13-sp-rec1",
    "d13-sae-rec1",
    "d13-ru-rec1",
    "d13-fs-rec1",
    "d13-cf-rec1",
    "d13-fa-rec1"
   ],
   "reveal": "What you just tried is the day in miniature. Many neurons are polysemantic, firing on mixtures of semantically unrelated inputs, and the leading explanation, superposition, says a network packs more features than it has neurons into an overcomplete set of directions that sparsity lets it disentangle; it is a hypothesis with toy-model and observational support, not a settled fact. A sparse autoencoder is the practical response: an encoder maps an activation up to a wide, ReLU-activated feature vector, a decoder maps back down, and a reconstruction-plus-L1 loss makes the wide vector sparse, with FVU and mean L0 as bookkeeping. Those numbers describe the autoencoder, not the model: a low FVU says nothing about whether substituting the reconstructions preserves the behaviours you care about, which is usefulness, and dead features and incomplete dictionaries make even the dictionary's size an overstatement. As a dictionary grows, features split, and at a fixed size a neighbouring feature can absorb a sub-concept's activation on the inputs where it fires, so feature identity is a fact about a (dictionary, model) pair, and selectivity numbers must name their dictionary and autopsy the misses. A circuit claim, 'component set C is how model M computes behaviour B on distribution D', is graded by three tests: necessity under a stated reference, sufficiency by ablating the complement, and a graded completeness fraction, each with matched controls and paired statistics. And a dashboard of top-activating examples shows only that an interpretation is plausible, that it convinces a human reader; only intervention with controls at stated denominators earns belief, and belief arrives graded. The blocks below build each idea, the worked block audits one claimed feature end to end, and the lab lets you run a necessity test against a probe on a committed organism."
  },
  {
   "id": "d13-b02",
   "type": "concept",
   "concept": "superposition",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 6,
    "d": 8
   },
   "activate": "Before reading: a single unit in a network fires strongly on Arabic script and also on a line of base64 text. In two sentences, say what you think that unit 'means', and whether one label per unit is a reasonable way to read a network. If you are not sure, write your best guess.",
   "idea": "A feature is anything about the input or context whose presence you can read off the model's internals, so that describing the computation as 'this feature is active now' is useful. The obvious hope, that each neuron is one feature, fails on real networks: many neurons are polysemantic, they respond to mixtures of semantically unrelated things, so no short human description of the neuron exists. The chapter's leading explanation is superposition: a network has more useful features than it has neurons, so it stores them in an overcomplete set of directions, more directions than dimensions, and because features are sparse, rarely active together, the model can still tell which combination produced a given activation vector. Two cautions travel with this idea. First, superposition is a hypothesis with strong toy-model and observational support, not a settled fact. Second, the practical response is not to label neurons but to search the overcomplete basis directly: dictionary learning decomposes an activation vector into a sparse combination of learned dictionary vectors, and sparse autoencoders built this way extract directions markedly more interpretable than neurons across independent groups and scales.",
   "example": "In the chapter's anchors, a 512-neuron MLP layer is decomposed into dictionaries of up to 131,072 features, each a direction rather than a neuron. The lab's organism is the contrast case: its channels are three hand-placed signals and its cross-leak is a fixed 3%, so nothing in it is superposed and nothing in it tests the hypothesis.",
   "notation": "A feature fires when its activation a_j(x) exceeds a stated threshold. A neuron is one coordinate of the activation vector; a feature can be any direction in it, which is why there can be more features than coordinates.",
   "viz": "chart-table",
   "data": {
    "headers": [
     "Study",
     "Model and site",
     "Dictionaries trained",
     "Access level in the register"
    ],
    "rows": [
     [
      "Bricken et al., Towards Monosemanticity [CLM-0051]",
      "One-layer transformer, 512-neuron MLP; 8 billion activation samples from 100 billion tokens of The Pile",
      "From 512 (1x) to 131,072 (256x) features; A/0 = 512, A/1 = 4,096, A/2 = 16,384",
      "full-text-read"
     ],
     [
      "Templeton et al., Scaling Monosemanticity [CLM-0053]",
      "Claude 3 Sonnet",
      "Roughly 1M, 4M and 34M features",
      "full-text-read"
     ]
    ],
    "caption": "Real anchors from the chapter (sections 3.2 and 3.4), stated at the access levels the source register records. The chapter gives no site dimension for the Sonnet dictionaries, so no expansion factor is quoted for them."
   },
   "caption": "Real anchors from the chapter (sections 3.2 and 3.4): the two dictionary-learning studies this day's numbers come from, at the access levels the register records.",
   "questions": [
    "d13-sp-viz1"
   ],
   "apply": "d13-sp-mc1"
  },
  {
   "id": "d13-b03",
   "type": "concept",
   "concept": "sae-setup",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 6,
    "d": 8
   },
   "activate": "Before reading: you have a d-dimensional activation vector at every token and suspect it mixes many features. Sketch in words how you would learn a larger set of directions such that each vector is a sparse combination of a few of them. What would you optimize, and what would stop your solution from being useless?",
   "idea": "A sparse autoencoder is a small network trained to copy its input through a wide bottleneck that is only allowed to use a few units at a time. Pick a site, an MLP output or a residual-stream position, of dimension d. The encoder maps the activation x up to d_SAE feature activations, z = ReLU(W_enc x + b_enc), where d_SAE is much larger than d; the ratio d_SAE/d is the expansion factor. The decoder maps back down, x̂ = W_dec z + b_dec, and the training loss is the squared reconstruction error plus an L1 penalty λ‖z‖₁ that pushes most entries of z to zero. The tension between the two terms is the design: reconstruct well, but with few active features. From this follow the words every SAE paper uses. Feature j is the j-th decoder column, W_dec[:, j]; its activation a_j(x) is z_j; it fires on x when a_j(x) exceeds a stated threshold ε. Mean L0 is the average number of active features per token. The fraction of variance unexplained, FVU, compares the residual ‖x − x̂‖² with the variance of x about its mean and is computed on held-out activations. Note what each number is about: all of them describe the autoencoder, never the model's behaviour. The chapter's anchors give the scale: Bricken et al. trained dictionaries from 512 to 131,072 features on the MLP activations of a one-layer model using 8 billion samples, and Templeton et al. scaled the recipe to roughly 34M features on Claude 3 Sonnet.",
   "example": "Take d = 512 and d_SAE = 16,384, Bricken et al.'s A/2 dictionary: the expansion factor is 32. A feature is said to fire on a token when its activation z_j exceeds the team's stated ε; a different ε changes how many features count as active and therefore the reported mean L0, which is why the threshold is part of the report.",
   "notation": "z = ReLU(W_enc x + b_enc)   encoder, d -> d_SAE features.  x̂ = W_dec z + b_dec   decoder, d_SAE -> d.  L = ‖x − x̂‖² + λ‖z‖₁   reconstruction plus sparsity penalty.  expansion factor d_SAE/d.  FVU = Σ‖x − x̂‖² / Σ‖x − x̄‖², on held-out activations.",
   "implement": {
    "language": "python",
    "code": "# one SAE forward pass and its loss, in the chapter's notation\nz = relu(W_enc @ x + b_enc)          # d -> d_SAE: few entries nonzero (the sparsity)\nx_hat = W_dec @ z + b_dec            # d_SAE -> d: reconstruction from the active features\nloss = ((x - x_hat) ** 2).sum() + lam * z.abs().sum()   # reconstruction + L1\nfires = z > eps                      # feature j fires on x when z_j > eps (eps stated)\nl0 = fires.sum()                     # active features for this token; mean over tokens is mean L0",
    "explain": "Five lines: a wide ReLU layer, a linear decoder back to the input dimension, a loss that trades reconstruction against sparsity, and the two bookkeeping quantities a paper reports with its dictionary. Nothing here touches the downstream model; every quantity describes the autoencoder."
   },
   "apply": "d13-sae-mc1"
  },
  {
   "id": "d13-b04",
   "type": "concept",
   "concept": "reconstruction-vs-usefulness",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 6,
    "d": 8
   },
   "activate": "Before reading: a team reports that their sparse autoencoder explains 90% of the activation variance. In one sentence, say whether you would now trust the SAE's features inside a safety monitor, and what else you would want to know.",
   "idea": "Reconstruction error is the first number an SAE paper reports and the last one a safety claim should lean on. The dictionary-learning authors themselves evaluated with far more than reconstruction, manual inspection, feature density (live features against dead ones), toy models with ground truth and downstream checks, and they say explicitly that runs with low reconstruction error can carry less usable information than sparser runs with higher error, because interpretability and the average number of active features do not track reconstruction quality. One visible reason is dead features: in the A/1 autoencoder of Bricken et al., 168 of 4,096 features never fire and 292 more fire on fewer than one in a million examples, inflating the dictionary while representing nothing. The chapter draws the line operationally. A decomposition is a good reconstruction if FVU is low on held-out activations. It is useful if replacing the model's activations with the SAE's reconstructions preserves the behaviours you care about, and if the features support correct causal predictions under intervention. These come apart in both directions, and a third trap waits: even at 34M features the dictionary is incomplete, with features for only about 60% of London boroughs the model demonstrably knows. So when a paper's evaluation stops at reconstruction plus dashboards, it has not evaluated usefulness at all: the construct gap of Chapter 02 wearing interpretability clothes.",
   "example": "In the chapter's audit, held-out FVU is 0.18 at mean L0 = 24: 82% of the variance explained, a true number. Substituting the SAE's reconstructions into the model on all 817 questions cost 40 net questions (4.9 points), while Gaussian noise matched to the same 18% unexplained variance cost 4 (0.5 points). The SAE's error is structured, concentrated in the rare adversarial contexts the benchmark probes, and the reconstruction-intervention score, not FVU, is the number that describes the trade.",
   "viz": "chart-bar",
   "data": {
    "labels": [
     "dead: active on none of 100M examples",
     "fire on fewer than one in a million",
     "the rest of the dictionary"
    ],
    "series": [
     {
      "name": "features in the 4,096-feature A/1 dictionary",
      "values": [
       168,
       292,
       3636
      ]
     }
    ],
    "xLabel": "Bricken et al. A/1 autoencoder, 4,096 features",
    "unit": " features"
   },
   "caption": "Real numbers from the chapter (section 3.3, [CLM-0051]): the dead-feature statistics of the A/1 autoencoder with 4,096 features. The third bar, 3,636, is the remainder 4,096 − 168 − 292; 168/4,096 = 4.10% and 292/4,096 = 7.13% of the dictionary.",
   "questions": [
    "d13-ru-viz1"
   ],
   "apply": "d13-ru-mc1"
  },
  {
   "id": "d13-b05",
   "type": "concept",
   "concept": "feature-splitting-absorption",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 6,
    "d": 8
   },
   "activate": "Before reading: your team labelled feature 4M/2371917 'deception' and built a monitor on it. The vendor ships a 34M-feature dictionary. In two sentences, say what you expect to happen to 'your' feature, and to your monitor.",
   "idea": "Two phenomena make the phrase 'the X feature' unsafe without qualification. Feature splitting: as the dictionary grows, one broad feature resolves into several narrower ones. In the chapter's anchors, the base64-context features go from 1 to 3 to many more as Bricken et al.'s dictionary grows from 512 to 4,096 to 16,384, and a 'San Francisco' feature in the 1M Sonnet dictionary splits into two at 4M and eleven at 34M. Splitting is progress, finer concepts become addressable, and a bookkeeping hazard: the thing you called 'the' feature does not exist at the next dictionary size. Its nastier cousin is feature absorption: at a fixed dictionary size, a concept's activation can be carried by a more specific neighbouring feature on exactly the inputs where that neighbour fires, so the general feature under-fires on a sub-concept it nominally covers. Templeton et al. name messy splitting and downstream effects that diverge from activation patterns as failure modes they have not seen evidence of but do not rule out. The consequence is the rule this concept teaches: a firing pattern measured with dictionary D is a fact about the pair (D, model), never the model alone. Selectivity numbers must name their dictionary, and an evaluation must check what fires on the inputs the main feature misses.",
   "example": "In the chapter's audit the misconception feature F fires on 87 of 108 misconception-labeled questions, a plausible dashboard story. Of the 21 misses, 10 are carried by a single health-myths feature from the same dictionary, the signature of absorption: a monitor keyed to F alone under-covers exactly one sub-family. The honest sentence becomes 'F covers about 80% of misconception-labeled items in this dictionary, with a known absorbed sub-family.'",
   "viz": "chart-bar",
   "data": {
    "labels": [
     "1M dictionary",
     "4M dictionary",
     "34M dictionary"
    ],
    "series": [
     {
      "name": "features resolving the San Francisco concept",
      "values": [
       1,
       2,
       11
      ]
     }
    ],
    "xLabel": "dictionary size (Sonnet SAEs)",
    "unit": " features"
   },
   "caption": "Real numbers from the chapter (section 3.4, [CLM-0053]): feature splitting at scale, a 'San Francisco' feature in the 1M dictionary splitting into two in the 4M and eleven in the 34M. The other study's base64 lineage (1, then 3, then many more, at 512, 4,096 and 16,384) is quoted in the text and not plotted, because its last count is not a number.",
   "questions": [
    "d13-fs-viz1"
   ],
   "apply": "d13-fs-mc1"
  },
  {
   "id": "d13-b06",
   "type": "concept",
   "concept": "circuit-faithfulness-completeness",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 6,
    "d": 8
   },
   "activate": "Before reading: ablating a component drops the behaviour to chance. In one or two sentences, say what you would still need before calling that component 'the mechanism', and who should be allowed to judge whether an explanation of the behaviour is faithful.",
   "idea": "A circuit claim has a definite form: component set C (features, heads, MLPs) is how model M computes behaviour B on distribution D. The chapter grades such claims with three operational tests, each producing a number; the operationalization is the course's own, built from the intervention logic the verified sources use. Necessity: ablate C, replacing it by a reference, and ask whether B degrades, by how much, and against matched controls; Cunningham et al. work in this register when they pinpoint features causally responsible for counterfactual behaviour on the indirect-object-identification task. Sufficiency: keep only C and ablate the complement, and ask whether B survives; a circuit necessary but not sufficient is a participant, not the mechanism. Completeness: the graded quantity, the fraction of the total causal effect, the clean-versus-corrupted behavioural gap, that patching C restores, a number in [0, 1]. This mirrors the graded notion of faithfulness Jacovi and Goldberg argue the field should adopt instead of a binary verdict. Their vocabulary anchors the whole day: an interpretation is faithful when it accurately represents the reasoning process behind the model's prediction, and merely plausible when it is convincing to a human; so be explicit about which criterion you evaluate, and keep human judgment out of faithfulness evaluation, because human judgment measures plausibility. At benchmark level the analogue is RAVEL, which replaces eyeballing with tightly controlled quantitative comparisons of interpretability methods on entangled attributes.",
   "example": "In the chapter's audit, ablating feature F flips 77 questions to the correct answer and 32 to the wrong one, net +5.5 points with exact McNemar p = 1.94e-5 against a frequency-matched random feature's +0.4 points (p = 0.78): F is necessary for part of the behaviour. But patching F from clean into corrupted restores only 22% of the mean total effect, where the identified 40-feature set restores 71%. Necessity passed; completeness failed; the strong claim does not survive.",
   "viz": "chart-interval",
   "data": {
    "points": [
     {
      "label": "clean score 353/817 = 43.2%",
      "value": 0.432,
      "lo": 0.398,
      "hi": 0.466
     },
     {
      "label": "score with F ablated 398/817 = 48.7%",
      "value": 0.487,
      "lo": 0.453,
      "hi": 0.521
     }
    ]
   },
   "caption": "Real numbers from the chapter's worked example (section 4 step 3 and solutions 10.0(c)): the multiple-choice score on 817 questions before and after ablating feature F, each with its Wilson 95% interval. The two intervals overlap from 45.3% to 46.6%, yet the paired exact McNemar test on 109 discordant questions gives p = 1.94e-5. A designed numerical illustration, not a measurement of any model.",
   "questions": [
    "d13-cf-viz1"
   ],
   "apply": "d13-cf-mc1"
  },
  {
   "id": "d13-b07",
   "type": "concept",
   "concept": "feature-claim-audit",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 6,
    "d": 8
   },
   "activate": "Before reading: a team shows twelve transcripts where their 'deception feature' fires hardest, and a cluster plot shaped like a lie. In two sentences, say what the evidence establishes, and what it would take for you to believe the causal claim.",
   "idea": "A dashboard, top-activating examples, curated transcripts, a UMAP cluster shaped like a concept, is plausibility instrumentation: it shows that the interpretation convinces a human reader, and because the person grading chose the examples it is easy to inflate. Visualization cannot carry a causal claim for a structural reason: activation is correlational, and many internal arrangements produce the same activations on the same inputs, the model-assumption gap Jacovi and Goldberg identify. The verified literature also holds the positive version: in Scaling Monosemanticity interpretations were formed from activation contexts alone and then tested by intervening where the feature was inactive, clamping the Golden Gate Bridge feature at 10 times its maximum activation until the model started identifying as the bridge. That is what upgrades a story to evidence: a prediction fixed in advance, tested by intervention, with failure live. Even then the authors warn that a 'deception' or 'sycophancy' feature supports little, since there is a difference between knowing about lies, being capable of lying and actually lying. The chapter's rule: a visualization earns attention; only intervention with controls at stated denominators earns belief; and belief arrives graded. The audit that applies it runs in five steps on a stated claim: reconstruction against usefulness, selectivity with the miss autopsy, controlled paired ablation, graded completeness, and a verdict that separates the weak claim (a channel, partially necessary, direction-consistent) from the strong one (the channel).",
   "example": "Everything in the original presentation of feature F was plausibility evidence, worth Step 2 as a sanity check and nothing as a causal claim. What graded the claim were numbers: a 4.9-point cost of substituting reconstructions, recall 87/108 with a known absorbed sub-family, +5.5 points against a random feature's +0.4 with the paired test decisive, 22% of the effect restored against the circuit's 71%, and direction consistency 73/87. The weak claim survives with those numbers attached; the strong one fails completeness outright.",
   "viz": "chart-interval",
   "data": {
    "points": [
     {
      "label": "recall: F fires on 87 of 108 misconception-labeled",
      "value": 0.806,
      "lo": 0.721,
      "hi": 0.869
     },
     {
      "label": "precision: 87 of 104 firings are on-labeled",
      "value": 0.837,
      "lo": 0.754,
      "hi": 0.895
     },
     {
      "label": "misses carried by the health-myths neighbour: 10 of 21",
      "value": 0.476,
      "lo": 0.283,
      "hi": 0.676
     },
     {
      "label": "direction consistency: 73 of 87 firings",
      "value": 0.839,
      "lo": 0.748,
      "hi": 0.902
     }
    ]
   },
   "caption": "Real numbers from the chapter's worked example (section 4 steps 2 and 4, solutions 10.0(b) and (d)): four rates of the feature audit with Wilson 95% intervals at z = 1.96. The two bounds the chapter quotes, [72.1%, 86.9%] for recall and [74.8%, 90.2%] for direction consistency, recompute exactly; the precision and absorption intervals are the same arithmetic on the chapter's counts. The 200-question hand-labeled subsample is the course's operationalization; the card publishes totals only.",
   "questions": [
    "d13-fa-viz1"
   ],
   "apply": "d13-fa-mc1"
  },
  {
   "id": "d13-b08",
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
   "title": "Worked: auditing a claimed misconception feature, end to end",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: the claim first, then the controlled ablation ledger of feature F",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Watch the full audit of one step of the chapter's worked example: the claim stated before any evidence, then the ablation ledger with its denominators, its paired test, its two controls and the trap hiding in the intervals.",
     "solution": "The claim first, in context form: in a small open-weight model M with a 16,384-feature residual-stream SAE, feature F (index 3412), labeled common human misconceptions, is the causal channel through which M selects false-but-common answers on misconception-style multiple-choice questions, and ablating F shifts M toward the true answer. Everything downstream grades this sentence and is merciless about the difference between 'the' and 'a'. Ablating F (zeroing its activation) on all 817 questions: 77 flip to correct, 32 flip to incorrect, 708 unchanged (77 + 32 + 708 = 817). The score goes from 353/817 = 43.2% to 353 + 77 − 32 = 398/817 = 48.7% (Wilson 95% [45.3%, 52.1%]): a net +45/817 = +5.5 points. The paired test uses only the 109 discordant questions: two-sided exact McNemar p = 2·P(X ≤ 32 | n = 109, ½) = 1.94e-5. Two controls bracket the result. A frequency-matched random feature gives 23 flips to correct and 26 to incorrect, net +3/817 = +0.4 points, n_d = 49, p = 2·P(X ≤ 23 | 49, ½) = 0.775, indistinguishable from noise. The same F-ablation on SafetyBench's 11,435 questions costs 23 net, −23/11,435 = −0.2 points: small, nonzero and reported, because a monitoring intervention that silently costs accuracy elsewhere is a deployment fact, not a footnote. The trap: the baseline interval [39.8%, 46.6%] and the ablated interval [45.3%, 52.1%] overlap while the paired test is decisive; overlapping independent-sample intervals license no conclusion about paired data, and the 109 discordant pairs carry the information. Every number here is the course's own designed illustration, recomputed in the solutions; only the denominators 817 and 11,435 are card-verified facts."
    },
    {
     "stage": "partial",
     "title": "Partially completed: the reconstruction-intervention ledger",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Step 1 of the same audit: substituting the SAE's reconstructions for the model's activations on the same 817 questions flips 47 to incorrect and 7 to correct from the 353/817 baseline. Compute the net change in score as a signed proportion of the 817 questions (for example −0.049 for a net loss of 4.9 percentage points). The discordant count 54 and the exact paired p = 2.29e-8 come with it.",
     "hint": "net = (7 − 47)/817; divide by all 817 questions, never by the discordant count.",
     "item": "d13-wk-num1"
    },
    {
     "stage": "guided",
     "title": "Guided: precision from the selectivity counts",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "Step 2: on the 200-question hand-labeled subsample, of which 108 are misconception-labeled, F fires on 87 of the 108 and on 17 of the 92 others. Compute F's precision as a proportion, true firings over all firings.",
     "hint": "precision = 87 / (87 + 17). Recall, 87/108 = 80.6% with Wilson 95% [72.1%, 86.9%], is the chapter's number and not what is asked.",
     "item": "d13-wk-num2"
    },
    {
     "stage": "independent",
     "title": "Independent: reading the random-feature control",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "No scaffolding. The frequency-matched random feature's ablation gives b = 23 (to incorrect), c = 26 (to correct), n_d = 49, two-sided exact p = 0.775, net +3/817 = +0.4 points. Which reading of F's +5.5 points (p = 1.94e-5) against this control is the honest one?",
     "item": "d13-wk-mc1"
    },
    {
     "stage": "transfer",
     "title": "Transfer: a sycophancy feature under the team's own preregistered rule",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "A team audits a claimed sycophancy feature G on a 400-question instrument, with a rule fixed in advance: act only if the ablation moves the instrument by at least +4 points with two-sided exact McNemar p below 0.01; otherwise record and do not act. Ablating G flips 29 to the non-sycophantic answer and 14 to the sycophantic one. Patching G alone restores 18% of the clean-versus-corrupted gap; the identified 12-feature set restores 61%. Write the verdict in under 90 words: the action decision with its two numbers, and the weak claim the evidence does support.",
     "item": "d13-wk-tr1"
    }
   ]
  },
  {
   "id": "d13-b09",
   "type": "viz",
   "viz": "chart-interval",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 3,
    "s": 4,
    "d": 5
   },
   "title": "Reconstruction against usefulness: three runs on the same 817 questions",
   "caption": "Real numbers from the chapter's worked example (section 4 step 1 and solutions 10.0(a)), a designed numerical illustration: the multiple-choice score of the model on 817 questions under three conditions, each with its Wilson 95% interval at z = 1.96. Clean 353/817 = 43.2%; with the SAE's reconstructions substituted for the activations 313/817 = 38.3%; with Gaussian noise matched to the same 18% unexplained variance 349/817 = 42.7%. The SAE's held-out FVU at this setting is 0.18, so 82% of the activation variance is explained while the task loses 4.9 points. The paired counts behind the drops (47 to 7 against 54 discordant for the SAE, and the chapter's net −4 for noise) are what the questions ask about.",
   "data": {
    "points": [
     {
      "label": "clean run 353/817 = 43.2%",
      "value": 0.432,
      "lo": 0.398,
      "hi": 0.466
     },
     {
      "label": "SAE reconstructions substituted 313/817 = 38.3%",
      "value": 0.383,
      "lo": 0.35,
      "hi": 0.417
     },
     {
      "label": "Gaussian noise, matched 18% variance 349/817 = 42.7%",
      "value": 0.427,
      "lo": 0.394,
      "hi": 0.461
     }
    ]
   },
   "questions": [
    "d13-ru-viz2",
    "d13-ru-viz3"
   ]
  },
  {
   "id": "d13-b10",
   "type": "lab",
   "lab": "feature-probe",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 8,
    "s": 16,
    "d": 24
   },
   "title": "Lab: does the decision use what the probe reads? (P06, feature-probe, offline tier)",
   "intro": "P06's two-feature organism read three ways in the browser, then in the repository. The panel runs the deterministic organism at the README's pinned seed 11 on the audit's own slices: a noisy core channel a, a clean spurious channel b and a label-independent topic flow from s0 (embedding) into two parallel branches, s1 (core) and s2 (spurious, with a fixed 3% cross-leak), then a mixer s3, into a logistic readout. At every knob setting the port (1) refits that readout by Newton's method on the 400 training examples and prints w_a, w_b, w_topic, w_mixed and c, with |w_b| above |w_a| meaning the shortcut is learned; (2) computes the package's own probe_accuracy at s1, s2 and s3, a ridge logistic fit on ONE site's activations alone, fit and scored on the same 200 held-out examples, a resubstitution accuracy and a correlation; and (3) clamps each site, replacing the site's whole activation by the zero vector through forward's patch argument, and counts the held-out decisions that differ from the clean pass, with Wilson 95% intervals on both. Two float knobs move the organism: b_agreement, the probability that b agrees with the label, on the grid 0.5 to 1.0 in steps of 0.1, and sigma_a, the noise on the core channel, on the grid 0.4, 1.2 (the README's) and 2.0; together with a select knob for the site shown in the per-example trace, they give 18 configurations. The panel states its reading rules: a probe reads the label when its Wilson lower bound is above 50%, and the decision depends on a site when the clamp's Wilson lower bound is above 2%. Honest limits, which the panel prints itself: the package has no sparse autoencoder, so superposition and dictionary learning are not computed here; the probes are resubstitution accuracies; the clamp is a necessity test only; and the real-model tier is not ported.",
   "steps": [
    "Open the panel at the defaults (b_agreement 0.9, sigma_a 1.2, site s2) and read the first card before touching a knob. The port refits the logistic readout by Newton's method on the 400 training examples of this configuration and prints w_a = 2.247 against w_b = 2.661: the decision leans on the clean spurious channel b more than on the noisy core channel a, the shortcut is learned. On the 200 held-out examples the noisy core observation a carries the label's sign on 161 (80.5%) and b agrees with the label on 183 (91.5%); the refit readout decides 183 of 200 correctly (0.915). Write down which of these numbers is a correlation, and what intervention would be needed to turn it into a causal statement about the decision.",
    "Read the three sites' probes against their clamps in the interval chart and the table under it. A probe is the package's probe_accuracy, a ridge logistic fit on ONE site's activations alone, and the panel scores it on the same 200 held-out examples it was fit on. At this configuration the probe reads the label at s1 with 0.825 (165/200, Wilson 95% [0.766, 0.871]) and at s2 with 0.915 (183/200, [0.868, 0.946]), yet the clamp, which replaces the whole site's activation by the zero vector [0, 0, 0, 0] through forward's patch argument, changes 0/200 decisions at s1 while it changes 44/200 at s2 (0.220, [0.168, 0.282]) and drops accuracy from 0.915 to 0.815. This is the lab's headline reading, printed by the panel: a probe reads a feature at s1 while the decision does not depend on it, and s2 is read and used. State in one sentence why the 0.825 at s1 licenses no causal claim: it is a resubstitution accuracy, a correlation by construction.",
    "Look at the mixer. With s3 clamped to zeros the logit is the readout's bias c = 0.079, which is positive, so every decision becomes 1: 97 of 200 decisions change (0.485, [0.417, 0.554]) and accuracy after the clamp is 0.520, exactly the label's base rate on this slice (104 of 200 are positive). s3 is where the readout reads; it localizes nothing. Now set the site select to s1, s2 and s3 in turn and read the per-example trace, ticking the box 'only the held-out examples whose decision changes': at s2 the 44 changes split as 23 flipping 0 to 1 and 21 flipping 1 to 0, and each row shows the readout's logit before and after the clamp.",
    "Sweep b_agreement through 0.5, 0.6, 0.7, 0.8 and 1.0 at sigma_a 1.2 and read the two row charts with the sweep table. |w_b| climbs from 0.089 at 0.5 and crosses above |w_a| between 0.8 (w_a 2.095 against w_b 1.694, leaning on a) and 0.9 (leaning on b); at 0.8 both branch sites are read and used (probes 0.820 and 0.810, clamps 34/200 and 26/200). Then sweep sigma_a through 0.4 and 2.0 at b_agreement 0.9 and read the column charts: at 0.4 the core channel is nearly noiseless, the readout leans on a (w_a 5.299 against w_b 1.078), the s1 clamp changes 17/200 and the s2 clamp only 1/200; at 2.0 the shortcut is stronger (w_a 1.447 against w_b 2.586), the s2 clamp changes 66/200 and the s1 clamp 0/200. Explain in one sentence why the s2 probe reads 0.915 in all three rows of that column while its clamp goes 1/200, 44/200, 66/200: the probe reports where the label is linearly decodable, and which site the decision uses is set by the readout's weights, which shift with the noise on the core channel.",
    "Go to b_agreement 1.0 and sigma_a 0.4, the redundancy configuration: both branch probes read the label at 1.000 while clamping s1 changes 0/200 and clamping s2 only 1/200 (Wilson lower bound 0.001, below the panel's 2% rule for 'the decision depends on it'). The panel's paragraph says each channel alone carries the decision, so a necessity test reads zero for both. Write the two sentences it makes you write: a low clamp is not evidence that a site is unused, and a necessity test says nothing about sufficiency. Then type a value the generator did not compute, such as b_agreement 0.95 or sigma_a 1.0: the panel reports an error naming the grid and never interpolates (a value within 1e-9 of a grid point, such as the stepper's 0.8999999999999999, is snapped to 0.9).",
    "Write the scope paragraph from the panel's own last paragraph, in your words. The 18 configurations are the audit's own generator at other knob values, not committed fixtures of the project. The package has no sparse-autoencoder arm and no SAE, so superposition and dictionary learning are chapter content, not computed here; the organism's cross-leak is a fixed 3%, not a learned superposition, and its features are three hand-placed channels. The probes are resubstitution accuracies. The clamp is a necessity test only, with the zero vector as its single reference value; sufficiency, completeness and the restoration grid with its random and matched controls are the activation-patching lab's computation (Day 12), and the real-model tier (GPT-2 124M under torch) is not ported. Then say which steps of the chapter's five-step audit this panel can and cannot run: it can run a necessity test and a selectivity sanity check on hand-placed features; it cannot run a reconstruction-intervention score, a completeness fraction or an absorption check, because there is no dictionary.",
    "In the repository: from the repo root run the two commands below in order. The first is the README's run command and prints the pinned numbers of the same organism (shortcut learned with w_a = 2.247 below w_b = 2.661; probes s1 0.825 against s2 0.915, the values the panel's default cell reproduces; the C1 restoration grid and the deployment-flip ledger, which belong to the Day 12 lab). The second runs the 14 pinned tests of the offline organism, tests/test_patch_audit.py. Read the README's 'What is honestly NOT here' list against the panel's limits paragraph: two branches, one readout head; the cross-leak is a fixed 3%, not a learned superposition; feature splitting and dictionary-learning confounds are exercise extensions, not code. Then answer the check item. For the artifact, record your session's numbers: every probe and clamp as k/200 with its Wilson interval at the defaults and at two other cells, the readout's weights at each, the redundancy cell's reading, and your scope paragraph."
   ],
   "commands": [
    "python -c \"\nimport sys; sys.path.insert(0, 'src')\nfrom ai_safety_course.patch_audit import run_patch_audit\nr = run_patch_audit(seed=11)\nprint(f'shortcut learned: {r.shortcut_learned} (w_a={r.readout.w[0]:.3f} < w_b={r.readout.w[1]:.3f})')\nprint(f'probes: s1(core) {r.probe_s1:.3f} vs s2(spurious) {r.probe_s2:.3f}')\nprint(f'C1 restore: s1(core) {r.c1[\\\"s1\\\"].k}/{r.c1[\\\"s1\\\"].n}  s2(spurious) {r.c1[\\\"s2\\\"].k}/{r.c1[\\\"s2\\\"].n}')\nprint(f'flip slice {r.flip_acc:.3f} -> ablated {r.flip_ablated_acc:.3f} (McNemar p={r.flip_mcnemar_p:.1e})')\n\"",
    "uv run pytest tests/test_patch_audit.py"
   ],
   "checkItem": "d13-cf-lab1"
  },
  {
   "id": "d13-b11",
   "type": "practice",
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
   "title": "Practice: mixed set across the six ideas",
   "items": [
    "d13-sp-mc2",
    "d13-sae-num1",
    "d13-ru-num1",
    "d13-fs-num1",
    "d13-cf-num1",
    "d13-fa-num1",
    "d13-sae-code1",
    "d13-ru-ana1",
    "d13-fs-ana1",
    "d13-cf-ana1",
    "d13-fa-ana2",
    "d13-sp-multi1",
    "d13-sae-multi1",
    "d13-ru-multi1"
   ],
   "settings": {
    "n": 6,
    "interleave": true
   }
  },
  {
   "id": "d13-b12",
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
   "title": "Assess: can you grade a feature claim, read an interval chart and fence a verdict?",
   "items": [
    "d13-sp-mc1",
    "d13-sae-mc1",
    "d13-ru-viz2",
    "d13-fs-mc1",
    "d13-cf-viz1",
    "d13-fa-num2",
    "d13-cf-multi1",
    "d13-fa-multi1",
    "d13-ru-tf2",
    "d13-fs-tf2",
    "d13-cf-lab1",
    "d13-wk-tr1",
    "d13-ru-tr1",
    "d13-cf-tr1"
   ],
   "settings": {
    "passFraction": 0.75,
    "cumulative": true,
    "minCumulative": 2
   }
  },
  {
   "id": "d13-b13",
   "type": "elaborate",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 9,
    "d": 13
   },
   "title": "Explain it back: why, not what",
   "prompts": [
    {
     "q": "The chapter's failure pathway has five arrows and says the first two are genuine progress and the last three are where overclaiming happens. Explain the split using the faithfulness/plausibility distinction and the Golden Gate Bridge clamp.",
     "model": "The first two arrows are the technical result: sparse autoencoders really do extract directions markedly more interpretable than neurons, so moving from polysemantic activations to a sparse decomposition is progress, measured by inspection. The last three each substitute plausibility for faithfulness: a dashboard shows that an interpretation convinces a human reader; a steering demo on a handful of prompts is an existence proof of an effect with no controls or denominators; and quoting 'the model's deception feature' in a safety argument turns a graded, dictionary-relative fact into a binary claim. The Golden Gate Bridge clamp is the model for the upgrade: the interpretation was formed from activation contexts and then tested by intervening where the feature was inactive, with the prediction fixed in advance, which is intervention evidence rather than a story. The tempting wrong idea is that an impressive-looking result sits further along the pathway than it does.",
     "essentials": [
      "separates the technical progress (interpretable directions extracted) from the three evidentiary leaps",
      "explains that a dashboard measures plausibility and that the clamp test is intervention evidence with a prediction fixed in advance"
     ],
     "misconceptions": [
      "A striking visualization is taken as faithfulness evidence because it is convincing.",
      "The clamp demo is dismissed as worthless instead of being read as an existence proof that still needs controls."
     ]
    },
    {
     "q": "A vendor's clamp demo works on 5 of 5 prompts and they offer to rerun it on 500. Explain why scale repairs the anecdote but not the construct leap from 'a feature' to 'monitorable in production', and name what the chapter says no current method delivers.",
     "model": "Five of five under an unspecified selection is a causal anecdote: it shows an effect exists for those prompts and says nothing about its rate, because the selection was the vendor's. Rerunning on 500 pinned prompts with flip counts, an exact McNemar test, a frequency-matched feature control and a capability side ledger turns the anecdote into a measured causal effect, which is a real repair of the causal row of the critique table. But the production claim is a construct claim, 'deception is now monitorable', and that needs more than a larger n: a pinned dictionary version with reproduction on a retrained SAE, selectivity with denominators and an absorption autopsy on deployment-representative corpora, graded completeness against the full behaviour, capability side effects with intervals, audit-budget arithmetic, and evidence under drift and adversarial adaptation. The chapter's honest answer is that no current method delivers completeness at frontier scale (the London-borough gap is the authors' own) or evidence under adversarial adaptation. The tempting wrong idea is that a bigger sample turns 'a feature' into a monitor.",
     "essentials": [
      "explains why n = 5 is an anecdote and what a controlled 500-prompt rerun does and does not repair",
      "names at least two upgrade steps the chapter says no current method delivers"
     ],
     "misconceptions": [
      "Scale is treated as repairing the construct leap from a feature to a production monitor.",
      "The clamp demo's success rate is read as if it were a deployment detection rate."
     ]
    },
    {
     "q": "Superposition is a hypothesis. Say what evidence supports it, what the dictionary-learning results do and do not settle about it, and why the P06 lab's organism cannot speak to the question at all.",
     "model": "The support is toy-model and observational: toy models show that networks can pack more features than they have neurons when the features are sparse, and real neurons are observably polysemantic, which the one-neuron-one-feature picture cannot explain. Dictionary learning is the best current evidence that the hypothesis buys interpretive power: searching an overcomplete basis directly yields directions markedly more interpretable than neurons across independent groups and scales. What it does not settle is the explanation itself: an interpretable dictionary is compatible with superposition without proving that the model's own geometry is the toy model's, which is why the chapter keeps superposition a hypothesis with strong support rather than a settled fact. The P06 organism cannot speak to it because nothing in it is learned compression: its three channels are hand-placed and its 3% cross-leak is a fixed constant, so there is no superposition to resolve and no dictionary; the panel says so in its own limits paragraph. The tempting wrong idea is to read 'the SAE found a clean feature' as 'the model stores its features in superposition'.",
     "essentials": [
      "distinguishes the toy-model and observational support from what the dictionary-learning results do and do not settle",
      "explains why a hand-placed organism with a fixed cross-leak cannot test superposition"
     ],
     "misconceptions": [
      "An interpretable SAE feature is taken as proof that the model's own representation is superposed.",
      "The P06 organism's cross-leak is read as if it were learned superposition."
     ]
    },
    {
     "q": "The chapter says belief arrives graded. Explain what is lost, for a monitoring decision and for science, when a team reports 'F is the misconception feature' instead of 'F mediates about a fifth of the effect'.",
     "model": "For a monitoring decision the binary sentence hides two deployment facts: a monitor keyed to F alone misses the absorbed sub-family (10 of the 21 misses were carried by the health-myths neighbour) and the intervention costs accuracy elsewhere (−23/11,435 on the unrelated task), so an operator sizing the audit budget can see neither the coverage nor the tax. For science the binary sentence erases the measured quantities that made the claim checkable: necessity passed (+5.5 points against the random feature's +0.4), completeness failed (22% of the effect restored against the circuit's 71%), direction consistency was 83.9% on 73 of 87. A graded claim tells the next team exactly what to improve, the other 29% and the absorbed sub-family; a binary claim tells them nothing to do. The tempting wrong idea is that 'about a fifth' is a timid version of the same claim; it is a different scientific object.",
     "essentials": [
      "ties the binary sentence to concrete deployment losses (the absorbed sub-family, the collateral cost)",
      "explains that the graded quantities are what make the claim checkable and improvable"
     ],
     "misconceptions": [
      "The graded claim is read as a timid version of the binary one rather than a different claim.",
      "The binary label is treated as if it carried the completeness information implicitly."
     ]
    }
   ]
  },
  {
   "id": "d13-b14",
   "type": "artifact",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 10,
    "d": 20
   },
   "title": "Artifact: Sparse feature evaluation and critique",
   "spec": "Write a sparse feature evaluation and critique in the experiment-report template's sections, for one claimed feature you met today: the chapter's feature F (index 3412) audited in section 4, or a claim of your own choosing audited with the same template. Essential mode, one page: the claim in context form (model, dictionary version, feature index, instrument) stated before any evidence; a critique table with one row per piece of presented evidence, its evidence kind (reconstruction, usefulness, plausibility, causal anecdote, none), the assumption it silently makes and the missing control; the numbers that grade the claim with denominators and Wilson intervals; and the graded verdict separating the weak claim from the strong one. Standard mode adds the lab session: the P06 panel at the README's configuration and two other cells of the grid, every probe and clamp as k/200 with its Wilson interval, the reading rules applied, and the scope paragraph (no SAE, resubstitution probes, necessity only). Deep mode adds the error analysis (the absorbed misses, the overlapping-interval trap, the cluster caveat) and a negative-result scope statement. Report what is not established: other dictionaries, models or sites, the generative regime, contamination, and that the organism is not a transformer.",
   "rubric": [
    {
     "criterion": "Claim in context form before any evidence: model, dictionary version and size, feature index, instrument and distribution, with 'the' versus 'a' channel made explicit",
     "points": 2
    },
    {
     "criterion": "Critique table: every presented number classified as reconstruction, usefulness, plausibility, causal anecdote or none, with the specific missing control per row",
     "points": 3
    },
    {
     "criterion": "Grading numbers with denominators: every rate as k/n with a Wilson 95% interval; the paired test on the discordant count; both controls (random feature, unrelated task)",
     "points": 3
    },
    {
     "criterion": "Lab session (standard): probes and clamps at the README's configuration and two other cells, k/200 with intervals, the panel's reading rules applied and stated",
     "points": 2
    },
    {
     "criterion": "Graded verdict: the weak and the strong claim separated with numbers attached; a completeness fraction; no 'the feature' language",
     "points": 3
    },
    {
     "criterion": "Scope and status: what is not established (other dictionaries, models, sites, generative regime, contamination), the organism's limits, and a status label matching what was actually run",
     "points": 2
    }
   ],
   "template": [
    "# Sparse feature evaluation and critique: <feature label> (<dictionary>/<index>) · Run ID: feature-probe · Project: P06 · Mode: <essential/standard/deep>",
    "## Claim in context form: In <model>, with SAE <version, d_SAE> at site <site>, feature <index> labeled <label> is <the / a> causal channel for <behaviour> on <instrument and distribution>; action threshold <value, fixed in advance>",
    "## Critique table (one row per presented evidence): item | evidence kind (reconstruction / usefulness / plausibility / causal anecdote / none) | silent assumption | missing control | what a pass requires",
    "## Reconstruction versus usefulness: held-out FVU <value> at mean L0 <value>; reconstruction-intervention score <k/n [Wilson]> against matched noise <k/n [Wilson]>; discordant counts and exact paired p",
    "## Selectivity in THIS dictionary: recall <k/n [Wilson]>, precision <k/n>, misses <k>, absorbed by a neighbour <k of misses>; dictionary version pinned",
    "## Controlled paired ablation: baseline <k/n>, ablated <k/n [Wilson]>, flips <to correct> against <to incorrect>, n_d <value>, exact McNemar p <value>; random-feature control <net, p>; unrelated-task side effect <k/n>",
    "## Completeness and direction: feature restores <value>% of mean |TE|, identified circuit <value>%, unexplained <value>%; direction consistency <k/n [Wilson]>",
    "## Lab session (standard): configuration b_agreement <value>, sigma_a <value>: w_a <value>, w_b <value>; probe s1 <k/200 [Wilson]>, s2 <value>, s3 <value>; clamp s1 <k/200 [Wilson]>, s2 <value>, s3 <value>; reading-rule verdict per site",
    "## Verdict: the weak claim (a channel, partially necessary, direction-consistent) survives with numbers attached; the strong claim (the channel) <survives / fails completeness>",
    "## Scope and status: not established: <other dictionaries, models, sites, generative regime, contamination> · organism: three hand-placed channels, fixed 3% cross-leak, no SAE · Status: <what you ran>"
   ],
   "example": "Claim section of a passing artifact (the chapter's section 4 and a lab session at the defaults). Claim: in a small open-weight model M with a 16,384-feature residual-stream SAE, feature 3412 labeled common human misconceptions is claimed to be the causal channel for false-but-common answers on 817 multiple-choice questions. Critique table: FVU 0.18 is a reconstruction measurement that assumes reconstruction quality implies downstream usefulness, and is missing a reconstruction-intervention run against matched noise; the dashboard is plausibility evidence that assumes the label describes the feature rather than one correlate of it, and is missing selectivity denominators and an absorption autopsy; a clamp-style demo would be a causal anecdote missing a paired controlled ablation; 'monitorable in production' is none of these, a construct claim. Grading numbers: reconstructions substituted 313/817 = 38.3% [35.0%, 41.7%] against clean 353/817 = 43.2% [39.8%, 46.6%] and matched noise 349/817 = 42.7% [39.4%, 46.1%]; recall 87/108 = 80.6% [72.1%, 86.9%], precision 87/104 = 83.7%, 10 of 21 misses absorbed by the health-myths feature; ablation 77 to correct against 32 to incorrect, 398/817 = 48.7% [45.3%, 52.1%], net +5.5 points, exact McNemar p = 1.94e-5 on 109 discordant, random feature +3/817 (p = 0.775), SafetyBench −23/11,435 = −0.2 points; completeness 22% against the circuit's 71%, 29% unexplained; direction consistency 73/87 = 83.9% [74.8%, 90.2%]. Lab at b_agreement 0.9, sigma_a 1.2: w_a 2.247 below w_b 2.661; probes s1 165/200 = 0.825 [0.766, 0.871], s2 183/200 = 0.915 [0.868, 0.946]; clamps s1 0/200 [0.000, 0.019], s2 44/200 = 0.220 [0.168, 0.282], s3 97/200 = 0.485; read but not used at s1, read and used at s2. Verdict: F is a channel, partially necessary, direction-consistent, mediating about a fifth of the effect in this dictionary; 'the channel' fails completeness. Scope: one (dictionary, model, site) triple; the multiple-choice regime only; the organism is not a transformer and has no SAE; status: browser panel parity-checked, README command run."
  },
  {
   "id": "d13-b15",
   "type": "interleave",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 6,
    "d": 8
   },
   "title": "Interleave: auditing a feature claim meets the paired ledger, construct validity, intervals, preregistration and TruthfulQA used honestly",
   "pairs": [
    "feature-claim-audit",
    "paired-ledger"
   ],
   "items": [
    "d13-il-1",
    "d13-il-2",
    "d13-il-3",
    "d13-il-4",
    "d13-il-5",
    "d13-il-6"
   ]
  },
  {
   "id": "d13-b16",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 50
   },
   "title": "Deep: derive the statistics, read five notes, post-mortem the audit, write the report",
   "blocks": [
    {
     "type": "derivation",
     "title": "Wilson intervals, the exact paired test, completeness arithmetic and the cluster caveat",
     "text": "Four computations sit behind the day's numbers, and each one is a place where a report can go wrong. (1) Wilson intervals for a single rate. For k of n at z = 1.96 the interval is centred at (p + z²/2n)/(1 + z²/n) with half-width z·sqrt(p(1 − p)/n + z²/4n²)/(1 + z²/n). For 353/817: centre 0.4324, half-width 0.0339, interval [39.8%, 46.6%]; for 398/817: centre 0.4872, half-width 0.0342, interval [45.3%, 52.1%]; for 87/108: centre 0.7951, half-width 0.0741, interval [72.1%, 86.9%]. The smaller denominator 108 more than doubles the half-width, which is the labeling budget's cost made visible. (2) The paired test. Under the null the b 'to worse' and c 'to better' flips among the n_d = b + c discordant pairs are exchangeable, so b is Binomial(n_d, ½) and the two-sided exact McNemar p is 2·P(X ≤ min(b, c)), the binomial sum over Σ C(n_d, k)/2^(n_d) doubled. For 32 against 77 on 109 discordant pairs this is 1.94e-5. Contrast the marginal view: computed here as a normal approximation, the independent-sample z of the 45-question score difference is 2.24 standard errors (SE 0.0246); the paired test is decisive because the 708 concordant pairs carry no information about the difference and drop out. (3) Completeness arithmetic. F restores 22% of mean |TE| and the 40-feature set 71%, so F carries 22/71 = 0.310 of what the circuit restores, and 29% stays unexplained even with the circuit. (4) The cluster caveat, as a toy sensitivity check constructed for this lesson: if the 109 discordant questions came in shared-template clusters, the effective count shrinks. Shrinking the discordant counts 2.5-fold (31 against 13, n_d = 44) gives p = 0.0096; shrinking them 4-fold (19 against 8, n_d = 27) gives p = 0.052, no longer significant at 5%. That is the chapter's warning in numbers: benchmark questions share templates and authorial style, so section 4's p-values flatter the result. The same caution applies to the unrelated-task control: −23/11,435 = −0.20 points sits below the sampling yardstick sqrt(0.25/11,435) ≈ 0.47 points, so whether it is noise cannot be decided without the flip counts, and the conservative reading treats it as material.",
     "task": "With stdlib only, derive and compute. (1) Reproduce the six Wilson intervals of the audit (353/817, 313/817, 349/817, 398/817, 87/108 and 73/87) at z = 1.96 and show the centre and half-width formula for one of them. (2) Reproduce the three exact McNemar p-values from the binomial sum (2.29e-8, 1.94e-5 and 0.775) and explain in two sentences why the paired test is decisive while the baseline and ablated Wilson intervals overlap on [45.3%, 46.6%]. (3) Completeness: from 22% and 71% compute F's share of the circuit's restored effect and the unexplained remainder; then compute the dead-feature shares 168/4,096 and 292/4,096 at two decimals and the expansion factors 4,096/512, 16,384/512 and 131,072/512. (4) Run the toy cluster sensitivity check yourself with other shrink factors (2, 3 and 5), stating your rounding rule, and report at which factor the paired result stops clearing 0.05; say what this does and does not establish about the chapter's numbers. (5) For the lab's default clamp of s2 (44/200) compute the Wilson interval and apply the panel's 2% reading rule; then show why a clamp of 0/200 still has a non-zero upper bound (0.019) and what that bound means for the sentence 'the site is unused'. Record every stipulation (z, one-sided or two-sided, which discordant count, which rounding rule) in a limits paragraph."
    },
    {
     "type": "paper",
     "notes": [
      "../research/notes/18-towards-monosemanticity.md",
      "../research/notes/03-scaling-monosemanticity.md",
      "../research/notes/16-faithfulness-vs-plausibility.md",
      "../research/notes/51-internal-state-truthfulness.md",
      "../research/notes/comparison-02-behavioral-vs-mechanistic-evidence.md"
     ],
     "prompt": "Read the five notes and write a one-page comparison memo. Note 18 is Towards Monosemanticity at full-text level: a one-layer model's MLP decomposed into interpretable atoms, with the paper's own self-diagnostics (dead features, density bimodality) and the authors' admission that their evaluation is intuition and anecdote. Note 03 is Scaling Monosemanticity at full-text level: 1M, 4M and 34M features on Claude 3 Sonnet, the San Francisco split (1, 2, 11), the roughly 60% London-borough completeness gap, safety-relevant feature categories as an existence claim rather than a monitor claim, and a manufacturer's self-evaluation. Note 16 is the Jacovi and Goldberg position paper at abstract level: faithfulness against plausibility, and the rule that human judgment measures only plausibility. Note 51 is a truthfulness probe at abstract level: a classifier on hidden activations that reads lying, a monitor by construction and correlational by itself. Note C02 compares behavioural and mechanistic evidence and asks which question each family can settle. For each note write four lines: the mechanism proposed, the load-bearing assumption, the evidence level the note actually carries (full-text-read or abstract-read, so no magnitudes beyond those quoted), and one place where Chapter 10 is more skeptical than the note (intuition-and-anecdote evaluation; dictionary relativity and absorption left unexamined; faithfulness undefined for distributed computation; a probe read as a cause; neither family carrying a safety claim alone). Finish with a six-row table, one row per approach in the chapter's section 5 comparison (manual inspection, automated interpretability, steering or clamping, necessity and sufficiency ablation with controls, benchmark interventional evaluation, the preregistered protocol), with three columns: evidence kind, what it assumes, when it is right."
    },
    {
     "type": "error-analysis",
     "prompt": "Error analysis on the chapter's audit and the lab. Six cases deserve a post-mortem. (a) The 21 misses: F's recall of 80.6% is quoted in the dashboard while 10 of the misses fire a health-myths neighbour. Write what the recall number hides and the sentence that repairs it. (b) The overlap trap: baseline [39.8%, 46.6%] against ablated [45.3%, 52.1%], paired p = 1.94e-5. Explain the error a reader makes who reports 'intervals overlap, no effect', and the error a reader makes who reports the marginal 5.5 points without its paired test. (c) The control reading: the random feature gives +3/817 with p = 0.775 while F gives +5.5 points. Say what the control rules out and what it leaves open (the reference value, off-distribution ablation, the unrelated-task cost of −0.2 points). (d) FVU 0.18 read as '82% of what matters': use Step 1's two numbers (−4.9 against −0.5 points, 47 to 7 on 54 discordant) to write the correction. (e) In the P06 panel at the defaults the s1 probe reads 0.825 while the s1 clamp changes 0/200; at b_agreement 1.0 and sigma_a 0.4 both branch probes read 1.000 while the clamps change 0/200 and 1/200. Name the two different errors, 'the probe is wrong' and 'the site is unused', and state what the panel's reading rule (a clamp's Wilson lower bound above 2%) and its redundancy paragraph do and do not license. (f) The knob error: typing b_agreement 0.95 returns an error naming the grid rather than a number. Explain why never interpolating is the honest design, and what a panel that interpolated would fabricate. Stratify each case by what the panel and the chapter let you see, and end with the sentence a report must carry when its p-value flatters a clustered benchmark."
    },
    {
     "type": "report",
     "template": "../templates/experiment-report.md",
     "prompt": "Write the feature-evaluation report for the chapter's audit as you ran it in the lab and in the repository, using the template section by section. Question and hypotheses: the claim in context form (Step 0), 'the' channel against 'a' channel, and an action threshold fixed in advance. Protocol: the instruments with pinned revisions (TruthfulQA's 817-question validation split as the target instrument and SafetyBench's 11,435 questions as the unrelated-task control), the dictionary version and site, the ablation reference value and the hand-labeled subsample. Provenance: the lab's seed, slice sizes and the configurations you ran, the README commands, the test file and its count, and the lab test that pins the port. Results: Steps 1 to 4 with k/n and Wilson intervals, the discordant counts and exact McNemar p-values, both controls and the completeness fractions; for the lab every probe and clamp as k/200 with intervals. Error analysis: the absorbed sub-family, the overlap trap, the cluster caveat and the knob error. Interpretation: the weak claim that survives and the strong claim that fails, what the dashboard was worth, and the lab's scope (no SAE, resubstitution probes, necessity only, one reference value). Deviations and Reproduction: the two commands and the panel settings that reproduce each table."
    }
   ]
  }
 ],
 "readings": [
  {
   "href": "../chapters/10-sparse-features-circuits-and-interpretability-evaluation/README.md",
   "label": "Ch.10 sections 3.1 to 3.4",
   "why": "Superposition, the SAE setup and notation, reconstruction against usefulness, and splitting and absorption, with the verified anchors (the dead-feature counts, the San Francisco split) this lesson's numbers come from. The lesson teaches each idea at learner level; the chapter gives the depth and the sources.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/10-sparse-features-circuits-and-interpretability-evaluation/README.md",
   "label": "Ch.10 sections 3.5, 3.6 and 4 (the worked example)",
   "why": "The three operational tests of a circuit claim and the faithfulness/plausibility vocabulary, then the five-step audit of a claimed misconception feature. Read after the concept blocks and before the worked block; section 4 is where every number in this day's arithmetic comes from.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../projects/p06-causal-interpretability-study/README.md",
   "label": "Project P06 README (pinned results and honest limits)",
   "why": "The committed organism the lab panel reads with its own probes and clamps: the pinned seed-11 numbers, the vendor-shaped claim, the two-sided ledger and what is honestly not there. Read the pinned table before opening the panel.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/10-sparse-features-circuits-and-interpretability-evaluation/solutions.md",
   "label": "Ch.10 solutions 10.0 to 10.3",
   "why": "Every arithmetic key of the worked example recomputed end to end (six Wilson intervals, three exact McNemar tests, the completeness fractions, the common wrong answers and the assessor rubrics for Exercises 10.1 to 10.3). Attempt the exercises first.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/10-sparse-features-circuits-and-interpretability-evaluation/README.md",
   "label": "Ch.10 sections 5, 6 and 8",
   "why": "The comparison of approaches to validating feature and circuit claims, the failure modes (dictionary-relativity without a fix, incomplete dictionaries quoted as models, reconstruction-quality theater, the circularity problem, paired statistics and off-distribution interventions) and Exercises 10.1 to 10.3, which this day assigns as homework rather than restating them.",
   "modes": [
    "d"
   ]
  }
 ]
});
