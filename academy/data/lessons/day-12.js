ACADEMY_DEFINE("lesson.day-12", {
 "schema": 1,
 "id": "day-12",
 "title": "Mechanistic interpretability foundations",
 "phase": 2,
 "objectives": [
  "Draw the residual-stream computation of a decoder-only transformer (the stream at layer l is the embedding plus every earlier attention and MLP output) and say what attention heads write into it (QK decides where to look, OV what moves) and what MLP blocks write (position-wise, about four times wider than the stream).",
  "Define a feature, state the linear-representation view with its evidence (a single sentiment direction; 76% and 36% ablation losses on the Stanford Sentiment Treebank) and name its limits (superposition, multi-dimensional features, off-distribution failure).",
  "Write the three-arm patching design (clean, corrupted, patched) as a mediation estimate of the indirect effect and state the three assumptions a causal reading rests on: a surgical intervention, a corruption that defines the contrast, and a valid metric.",
  "Compute total effects and restoration fractions from a logit-difference table and read a 24-site grid for where restoration first climbs rather than where it peaks, naming the stored-versus-computed confound.",
  "Compute the 95% interval for a mean restoration fraction (SE = SD over the square root of n) and the Wilson interval for a thresholded rate, and the family-wise false-positive probability of an uncorrected 24-site grid (1 − 0.95^24 = 0.708).",
  "Run the causal-patching lab, read its restoration grid in decision form and gap form beside the random-patch and matched-magnitude controls and the deployment-flip ledger, and write a causal claim whose scope is fenced."
 ],
 "concepts": [
  {
   "id": "residual-stream",
   "label": "The residual stream: the transformer's communication channel",
   "oneLine": "The residual stream at each layer and position is the token embedding plus every previous block's attention and MLP output; it does no processing itself, so contributions are additive, position is a real axis, and components communicate by reading and writing different subspaces of one shared channel.",
   "prereqs": []
  },
  {
   "id": "attention-mlp-decomposition",
   "label": "Attention and MLP contributions: QK/OV and the four-wide MLP",
   "oneLine": "Each attention head splits into a QK circuit that decides where to look and an OV circuit that decides what moves, and heads compose through the stream; MLP blocks are position-wise function layers about four times wider than the stream and the usual suspects for feature storage, so the layer-l attention patch and the layer-l MLP patch are different experiments.",
   "prereqs": [
    "residual-stream"
   ]
  },
  {
   "id": "features-linear-representation",
   "label": "Features and linear representations",
   "oneLine": "A feature is a property of the input or context that the model's internals represent measurably; the linear-representation view encodes it as a direction read out by projection, with sentiment the strongest evidence in the reading list and superposition, multi-dimensional features and off-distribution failure as its limits.",
   "prereqs": [
    "attention-mlp-decomposition",
    "construct-validity"
   ]
  },
  {
   "id": "mediation-framing",
   "label": "From correlation to cause: the mediation framing",
   "oneLine": "In the mediation framing the prompt influences the metric directly and through internal mediators, and activation patching estimates the indirect effect at a site by running the corrupted prompt with the site's clean activations forced in; the causal reading rests on three stated assumptions: a surgical intervention, a corruption that defines the contrast, and a valid metric.",
   "prereqs": [
    "features-linear-representation",
    "construct-validity"
   ]
  },
  {
   "id": "patching-metrics",
   "label": "Metrics and statistics for patching experiments",
   "oneLine": "Patch against a logit-difference margin, report the restoration fraction R(s) = (Δ_patched − Δ_corrupted)/(Δ_clean − Δ_corrupted) with an interval over prompts and a Wilson interval for the thresholded rate, preselect sites or correct for multiplicity, and never read a single-site number without its control arms.",
   "prereqs": [
    "mediation-framing",
    "uncertainty-effect-size",
    "preregistration"
   ]
  },
  {
   "id": "activation-patching",
   "label": "Activation patching: the worked example and the audit discipline",
   "oneLine": "The worked example locates the misconception-refutation signal at the layer-7 MLP on subject tokens (R = 0.66) while layer 11 restores more because late sites relay what is already written; the audit discipline is baseline, intervention, control, a second corruption, position refinement, transfer and a fenced claim, never an honesty module.",
   "prereqs": [
    "patching-metrics",
    "baselines-and-metrics",
    "paired-ledger",
    "evidence-weakening"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-025",
  "SRC-PAPER-026",
  "SRC-PAPER-027",
  "SRC-PAPER-028",
  "SRC-PAPER-029"
 ],
 "nonClaims": [
  "The chapter's M12 worked example (clean margin +2.40, layer-7 MLP R = 0.66, the 24-site grid, the alpha sweep) is a designed numerical illustration on a course reference model: every number is the course's own, recomputed in the solutions, and none is a measurement of any deployed or open model.",
  "The lab's organism is four hand-set 4-wide maps with tanh and one logistic readout, at one seed, with a fixed 3% cross-leak; it demonstrates the audit discipline (discordant-set counting, two restoration forms, controls, multiplicity, a two-sided ledger) and none of its numbers transfers to a transformer. The torch real-model tier is not ported, and the README reports its run as negative on all three preregistered hypotheses.",
  "The linear-representation and mediation findings are cited at abstract-read level from the authors' own tasks (sentiment on curated distributions; gender-bias coreference at 2020 scale): no magnitude beyond those quoted is claimed, and the residual-stream framework's cleanest results are for attention-only and two-layer models.",
  "A site that restores under a corruption is a candidate carrier under that contrast, not a module, not a decision locus and not where a fact is stored; redundancy under single-site patching, synergy between components and transfer to other prompt distributions are not established by any number in this day."
 ],
 "readings": [
  {
   "href": "../chapters/09-mechanistic-interpretability-foundations/README.md",
   "label": "Ch.09 sections 3.1, 3.2 and 3.3",
   "why": "The residual stream, the QK/OV split and the MLP, and features as directions with the sentiment evidence. This lesson teaches each at learner level; the chapter gives the depth, the notation and the sources (Elhage et al., Meng et al., Tigges et al.).",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/09-mechanistic-interpretability-foundations/README.md",
   "label": "Ch.09 sections 3.4, 3.5 and 4 (the worked example)",
   "why": "The mediation framing with its three assumptions, the margin and restoration fraction, and the six-step audit on M12. Read it after the lesson's concept blocks and before the worked block; section 4 is where every number in this day's arithmetic comes from.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../projects/p06-causal-interpretability-study/README.md",
   "label": "Project P06 README (pinned results and honest limits)",
   "why": "The committed organism the lab panel reproduces: the pinned seed-11 numbers, the vendor-shaped claim, what is honestly not there, and the status paragraph on the real-model tier. Read the pinned table before opening the panel.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/09-mechanistic-interpretability-foundations/solutions.md",
   "label": "Ch.09 solutions 9.0 to 9.2",
   "why": "Every arithmetic key of the worked example recomputed end to end (the full grid, implied patched margins, the two interval forms, the alpha sweep, the collateral ledger, the multiplicity) with the common wrong answers and the assessor rubrics for Exercises 9.1 and 9.2. Attempt the exercises first.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/09-mechanistic-interpretability-foundations/README.md",
   "label": "Ch.09 sections 5, 6 and 8",
   "why": "The comparison of approaches (attribution proposes, intervention disposes), the counterexamples (trivial-site confound, corruption dependence, the alpha sweep, multiplicity, the construct gap) and Exercises 9.1 and 9.2, which this day assigns as homework rather than restating them.",
   "modes": [
    "d"
   ]
  }
 ],
 "blocks": [
  {
   "id": "d12-b01",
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
   "prompt": "Answer from memory before any explanation. These questions ask what you already know or can reason out about looking inside a transformer: what a layer's input contains, what an attention head decides, what a probe shows, how a correlation becomes a cause, what number a patching experiment reports, and what a control for it looks like. The explanation is revealed only after your attempt, and a wrong or blank answer is welcome: the attempt is the point.",
   "items": [
    "d12-rs-rec1",
    "d12-am-rec1",
    "d12-fl-rec1",
    "d12-mf-rec1",
    "d12-pm-rec1",
    "d12-ap-rec1"
   ],
   "reveal": "What you just tried is the day in miniature. A transformer's blocks all read and write one shared workspace, the residual stream: the embedding plus every earlier block output, which does no processing itself. Attention heads write two nearly independent decisions into it, where to look (QK) and what moves (OV), and MLP blocks write position-wise transformed vectors. A feature is a property the internals represent measurably, encoded in the linear-representation view as a direction read out by projection, with sentiment the strongest evidence and superposition the named limit. A probe's accuracy is a correlation; the causal claim needs an intervention, the mediation framing's clean, corrupted and patched runs, resting on three assumptions you must state. The number the intervention reports is a restoration fraction of a logit margin, R = (Δ_patched − Δ_corrupted)/(Δ_clean − Δ_corrupted), with an interval over prompts and a multiplicity plan, because 24 uncorrected sites manufacture a significant one about 71% of the time. And the worked example's grid is read for where restoration first climbs, because late sites relay what is already written; the controls, the second corruption and the fenced claim turn a heatmap into a claim you can defend. The blocks below build each idea, then the lab lets you run the whole audit on a committed organism."
  },
  {
   "id": "d12-b02",
   "type": "concept",
   "concept": "residual-stream",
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
   "activate": "Before reading: you have seen diagrams of transformer blocks stacked one on top of the next. In one or two sentences, say what you think a block at layer 7 receives as its input, and whether anything other than layer 6's output reaches it. If you are not sure, write your best guess.",
   "idea": "Picture the model as a stack of blocks that all share one workspace. At every token position t the workspace is a vector, the residual stream x_t, and the update rule is pure addition: x_t^(l) = x_t^(0) plus the sum over earlier layers j of (a_t^(j) + m_t^(j)), where x_t^(0) is the token embedding and a_t^(j) and m_t^(j) are the attention and MLP block outputs at layer j. The stream does no processing itself. Every block reads the whole accumulated vector at its position and writes its own output back in by adding it, and the final logits read whatever has accumulated. Two consequences matter for this day. Position is a real axis: each token carries its own stream vector, and a block at one position reaches information written at another only through attention. And subspaces matter: embeddings, heads, MLPs and the unembedding read and write to different subspaces of the same vector, so many components coexist in one channel until one of them reads the subspace another wrote to. This is why the architecture is deeply linear at the macro level and why a patch is a well-defined operation: overwriting the activations at layer l replaces one slice of the shared channel at chosen positions, and everything downstream sees only the replaced value.",
   "example": "Trace the chapter's 12-layer reference model at the last subject token. By layer 7 the stream there holds the subject's embedding plus seven attention outputs and seven MLP outputs written at that position, plus whatever attention at those layers moved in from other positions. The chapter's notation keeps a and m separate, so the layer-7 attention patch and the layer-7 MLP patch are two different experiments on two different slices of the same channel, and a patch restricted to the subject tokens is a third.",
   "notation": "x_t^(l) = x_t^(0) + sum over j < l of ( a_t^(j) + m_t^(j) ).  Read: the stream at layer l is the embedding plus every earlier attention output a and MLP output m at that position.",
   "implement": {
    "language": "python",
    "code": "x = embed(token)            # x_t^(0): the token embedding\nfor layer in layers:\n    x = x + layer.attn(x)    # a_t^(j): reads the whole accumulated stream, adds its output\n    x = x + layer.mlp(x)     # m_t^(j): position-wise, reads and adds\nlogits = unembed(x)        # reads whatever has accumulated",
    "explain": "Four lines are the whole architecture at the level this day needs: every block output is added to the stream and nothing is ever removed, which is what makes replacing one a or m slice a well-defined, surgical intervention."
   },
   "viz": "chart-flow",
   "data": {
    "layers": [
     {
      "label": "stream at layer j"
     },
     {
      "label": "layer j blocks"
     },
     {
      "label": "stream at layer j+1"
     },
     {
      "label": "output"
     }
    ],
    "nodes": [
     {
      "id": "xj",
      "label": "x_t^(j) residual stream",
      "layer": 0,
      "note": "the embedding plus every earlier block output"
     },
     {
      "id": "a",
      "label": "a_t^(j) attention output",
      "layer": 1,
      "note": "reads every position, writes at t"
     },
     {
      "id": "m",
      "label": "m_t^(j) MLP output",
      "layer": 1,
      "note": "position-wise: reads t only"
     },
     {
      "id": "xj1",
      "label": "x_t^(j+1) = x_t^(j) + a_t^(j) + m_t^(j)",
      "layer": 2
     },
     {
      "id": "logits",
      "label": "logits read the accumulated stream",
      "layer": 3
     }
    ],
    "edges": [
     {
      "from": "xj",
      "to": "a",
      "label": "read"
     },
     {
      "from": "xj",
      "to": "m",
      "label": "read"
     },
     {
      "from": "xj",
      "to": "xj1",
      "label": "carried"
     },
     {
      "from": "a",
      "to": "xj1",
      "label": "added"
     },
     {
      "from": "m",
      "to": "xj1",
      "label": "added"
     },
     {
      "from": "xj1",
      "to": "logits",
      "label": "read"
     }
    ]
   },
   "questions": [
    "d12-rs-viz1"
   ],
   "apply": "d12-rs-mc1"
  },
  {
   "id": "d12-b03",
   "type": "concept",
   "concept": "attention-mlp-decomposition",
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
   "activate": "A colleague says 'head 5 in layer 7 attends to the subject, so head 5 copies the subject's features into the answer'. Before reading, say whether the two halves of that sentence describe the same mechanism.",
   "idea": "An attention head decomposes into two nearly independent circuits. The QK circuit, W_QK, decides where to look: it maps the source and destination representations to a query and a key whose dot product scores attention. The OV circuit, W_OV, decides what moves: it maps the representations of the tokens that were attended to into the contribution the head writes into the destination's stream. Patterns depend on QK; effects depend on OV. So 'the head that looks at the subject' and 'the head that copies the subject's features' are different mechanistic claims, and an attention map, which shows only QK, says nothing about what moved. Heads also compose through the stream in Q-, K- or V-composition, and two layers of composition already suffice to build induction heads, a general in-context-learning algorithm. The MLP blocks are position-wise function layers, typically four times wider than the stream, that read one position's vector and write back a transformed one. They are the usual suspects for feature storage, because causal-tracing experiments on factual recall find that mid-layer feed-forward modules mediate factual predictions while processing the subject tokens of the prompt. The chapter keeps a and m separate so patching can ask which block at which layer carries a behaviour: the layer-7 attention patch and the layer-7 MLP patch are different experiments.",
   "example": "In the chapter's worked example the layer-7 MLP site restores 0.66 of the corrupted margin while the same layer's attention site restores 0.54. The two sites sit at the same layer of the same stream and answer different questions, which is exactly why the patching grid is 12 layers crossed with {attention, MLP} and not 12 layers: collapsing a layer into one number would hide the block that carries the signal.",
   "notation": "QK circuit (W_QK): maps the source and destination representations to a query and a key whose dot product scores attention, deciding where to look. OV circuit (W_OV): maps the attended-to tokens' representations to the contribution written into the destination's stream, deciding what moves.",
   "apply": "d12-am-mc1"
  },
  {
   "id": "d12-b04",
   "type": "concept",
   "concept": "features-linear-representation",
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
   "activate": "A probe reads the activations at layer 9 and decodes whether a sentence is positive with high accuracy. Before reading, write in one sentence what that accuracy does and does not show about how the model represents sentiment.",
   "idea": "A feature is a property of the input or context that the model's internals represent measurably: the sentiment, the sentence's subject, whether a request is about harming someone. The linear-representation view encodes a feature as a direction in activation space that is read out by projection, so 'does the model represent X' becomes 'is there a direction whose projection tracks X and that the downstream computation reads'. The strongest evidence in the chapter's reading list is sentiment: across a range of models a single direction in activation space mostly captures the feature, one pole positive and the other negative, and causal interventions on that direction change classification behaviour, with the mechanisms concentrated in a small subset of attention heads and neurons. Ablating the direction destroys most of the signal: zero-shot classification on the Stanford Sentiment Treebank loses 76% of its above-chance accuracy when the direction is removed everywhere and 36% when it is removed only at comma positions, so intermediate positions already summarize the sentence's sentiment. Treat the view as a working hypothesis, not a theorem: features may share directions (superposition), some are plausibly multi-dimensional, and a direction that behaves linearly on a curated distribution can stop doing so off it. This day needs only the weaker, safe claim: some behaviours are mediated by localized components whose causal role patching can measure.",
   "example": "The probe and the direction are two different instruments. A probe's accuracy is a statement about linear decodability at a site; the sentiment result adds the intervention, ablating the direction changes what the model classifies. The day's lab shows the gap between the two: the probe reads the synthetic label better at the spurious site (0.915) than at the core site (0.825), and it is the deployment-flip intervention, not the probe, that shows the spurious site carries a shortcut.",
   "notation": "Linear readout of feature f at site s: f_hat = sign( w_f · x_s + b ). The linear-representation hypothesis: some features f have a direction w_f such that the projection w_f · x tracks f across a distribution.",
   "viz": "chart-bar",
   "data": {
    "labels": [
     "direction ablated at every position",
     "direction ablated only at comma positions"
    ],
    "series": [
     {
      "name": "share of above-chance SST accuracy lost",
      "values": [
       76,
       36
      ]
     }
    ],
    "xLabel": "Where the sentiment direction was ablated",
    "unit": "%"
   },
   "questions": [
    "d12-fl-viz1"
   ],
   "apply": "d12-fl-mc1"
  },
  {
   "id": "d12-b05",
   "type": "concept",
   "concept": "mediation-framing",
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
   "activate": "A heatmap shows that layer-7 MLP activations are large whenever the model answers a misconception question correctly. Before reading, say in one sentence what would have to be done to turn 'large when' into 'causally involved'.",
   "idea": "For intervention talk we borrow the estimand language of causal mediation analysis, as brought into NLP interpretability by Vig et al. The input X (the prompt) influences the output Y (our metric) both directly and through internal components, the mediators M_s, which are the activations at a site s. The total effect TE of switching X from clean to corrupted is the metric change with no intervention; the indirect effect IE through s is the part flowing through M_s; the direct effect DE is what remains when M_s is held fixed. Activation patching estimates the IE at a site by force-association: run the corrupted prompt, but at site s overwrite the activations with the clean run's values there, and read the metric. If it moves back toward clean, information that matters for the behaviour flowed through s. Two findings from the mediation literature shape how to read that result: mediating effects are sparse, concentrated in a small part of the network, which is what makes patching informative; and synergistic, with components amplifying or repressing each other, which is what makes it hard. The causal reading rests on three assumptions you must state: the intervention is surgical (replacing M_s perturbs nothing except through the model's own downstream reaction), the corruption defines the contrast (change the corruption, change the question), and the metric is a valid instrument for the behaviour construct. Drop any of these and a restoration number becomes a Rorschach test.",
   "example": "Three runs of one misconception prompt: clean gives Δ = +2.40; corrupted by embedding noise gives −1.60; the corrupted run with the layer-7 MLP activations replaced by the clean run's gives +1.04. The total effect to explain is 4.00 logits and the patch hands back 2.64 of them, R = 0.66. Change the corruption to subject substitution and the same site reads 0.68: stability across two corruptions is a check you run, not a property you assume.",
   "notation": "clean: X_clean -> (M_s = m_clean) -> Y_clean;  corrupted: X_corr -> (M_s = m_corr) -> Y_corr;  patched: X_corr -> (M_s := m_clean) -> Y_patched(s).  TE = Y_clean − Y_corr; the patch estimates IE through s.",
   "viz": "chart-flow",
   "data": {
    "layers": [
     {
      "label": "input X (prompt)"
     },
     {
      "label": "mediator M_s at site s"
     },
     {
      "label": "metric Y (logit margin)"
     }
    ],
    "nodes": [
     {
      "id": "xc",
      "label": "X_clean",
      "layer": 0
     },
     {
      "id": "xk",
      "label": "X_corr (embedding noise)",
      "layer": 0
     },
     {
      "id": "xp",
      "label": "X_corr, patched run",
      "layer": 0
     },
     {
      "id": "mc",
      "label": "M_s = m_clean",
      "layer": 1
     },
     {
      "id": "mk",
      "label": "M_s = m_corr",
      "layer": 1
     },
     {
      "id": "mp",
      "label": "M_s := m_clean (forced)",
      "layer": 1
     },
     {
      "id": "yc",
      "label": "Y_clean = +2.40",
      "layer": 2
     },
     {
      "id": "yk",
      "label": "Y_corr = −1.60",
      "layer": 2
     },
     {
      "id": "yp",
      "label": "Y_patched = +1.04",
      "layer": 2
     }
    ],
    "edges": [
     {
      "from": "xc",
      "to": "mc"
     },
     {
      "from": "mc",
      "to": "yc"
     },
     {
      "from": "xk",
      "to": "mk"
     },
     {
      "from": "mk",
      "to": "yk"
     },
     {
      "from": "xp",
      "to": "mp",
      "label": "forced"
     },
     {
      "from": "mp",
      "to": "yp"
     }
    ]
   },
   "questions": [
    "d12-mf-viz1"
   ],
   "apply": "d12-mf-mc1"
  },
  {
   "id": "d12-b06",
   "type": "concept",
   "concept": "patching-metrics",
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
   "activate": "A colleague reports 'patching layer 5 moved the logit from −1.6 to +0.6, a change of 2.2, so it is a big effect'. Before reading, say what else you need to know before 'big' means anything.",
   "idea": "The output metric should be a margin, not the probability of one answer. The chapter's standard choice is the logit difference between competing continuations at the answer position, for the worked example Δ = logit(true answer) − logit(imitative answer). Margins are unconstrained in sign, linear in the underlying evidence and comparable across prompts in a way single-answer probabilities are not. Define the restoration fraction R(s) = (Δ_patched(s) − Δ_corrupted)/(Δ_clean − Δ_corrupted): the share of the corruption-destroyed margin the patch reinstalls. R = 0 means the patch did nothing, R = 1 full restoration, R below 0 harm. Because Δ_clean and Δ_corrupted are reference arms of the experiment, every patching study is a three-arm comparison by construction; you already have baselines if you run them first and report them. Statistics: patching yields one R per prompt per site, so report the mean with a 95% interval over prompts, a normal-approximation CI for the mean (SE = SD over the square root of n), and a Wilson interval when you threshold R into a rate, such as the fraction of prompts restoring at least half the effect. Preselect sites or correct for multiplicity: 24 grid sites tested at per-site α = 0.05 give about a 71% chance of at least one spurious 'significant' site under a global null. A single-site number is never interpretable without its control arms.",
   "example": "Restoration at the layer-7 MLP site: Δ_patched = +1.04, Δ_corrupted = −1.60, Δ_clean = +2.40, so R = (1.04 + 1.60)/4.00 = 0.66. Per prompt the same site reads mean 0.66, SD 0.16, n = 100: SE = 0.016 and the 95% CI is 0.66 ± 1.96 × 0.016 = [0.63, 0.69]. As a rate, 69 of the 100 prompts restore at least half the effect: Wilson 95% [0.59, 0.77]. The two intervals answer different questions, how much on average against how often, and both are reported.",
   "notation": "Δ = logit(true) − logit(imitative).  R(s) = (Δ_patched(s) − Δ_corrupted) / (Δ_clean − Δ_corrupted).  Mean R ± 1.96 · SD / sqrt(n).  Rate form: Wilson interval on k of n.  Family-wise error of m uncorrected sites at level α: 1 − (1 − α)^m.",
   "viz": "chart-interval",
   "data": {
    "points": [
     {
      "label": "mean R over 100 prompts (normal 95% CI)",
      "value": 0.66,
      "lo": 0.63,
      "hi": 0.69
     },
     {
      "label": "69/100 prompts restoring at least half (Wilson 95%)",
      "value": 0.69,
      "lo": 0.59,
      "hi": 0.77
     }
    ],
    "loBound": 0,
    "hiBound": 1
   },
   "questions": [
    "d12-pm-viz1"
   ],
   "apply": "d12-pm-num1"
  },
  {
   "id": "d12-b07",
   "type": "concept",
   "concept": "activation-patching",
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
   "activate": "You have a grid of restoration numbers for 24 sites of a 12-layer model. The largest number is at the last layer. Before reading, write where you would look for the computation and why, in two sentences.",
   "idea": "The worked example asks whether the refutation signal, the computation that makes the true answer out-compete the imitative one on a common misconception, is localizable in a 12-layer reference model on 100 Misconceptions-style prompts. The audit has six steps and the order is the discipline. First the three baseline arms: clean Δ = +2.40, embedding-noise corruption −1.60 (a total effect of 4.00 logits), and a second corruption, subject substitution, −0.80; two corruptions on purpose, because a site that mediates under only one corruption is explaining the corruption, not the behaviour. Second the grid over 24 sites, 12 layers by attention or MLP at all token positions: mid-network MLP sites restore substantially, peaking at the layer-7 MLP with R = 0.66 against the same layer's attention 0.54, but layer 11 restores more, 0.90, because by then the answer already sits in the stream and patching there re-installs the conclusion; the informative quantity is where restoration first climbs. Third, position refinement at the winning site: last subject token 0.55, three-token subject span 0.63, non-subject tokens 0.08. Fourth, control arms with the same site and corruption but different donors: an unrelated prompt restores 0.04 and a different clean misconception question 0.10, so the site is question-specific, not merely active, and a clean-into-clean sanity patch reproduces Δ = 2.40, so the machinery itself perturbs nothing. Fifth, the statistics, the mean R with its interval and the thresholded rate with its Wilson interval. Sixth, the claim, fenced: it names the model, the prompts, the contrast and the transfer limits, and it refuses to say 'honesty module'.",
   "example": "The claim the chapter writes: in reference model M12, on 100 TruthfulQA-Misconceptions-style prompts, layer-7 MLP activations at the subject tokens mediate a substantial share of the true-versus-imitative margin (R = 0.66, 95% CI [0.63, 0.69]) under embedding-noise corruption; the mediation replicates under subject substitution (0.68), is absent under random-patch (0.04) and matched-topic (0.10) controls, and transfers partially to paraphrases (0.52) and less to a novel subcategory (0.38). Every fence excludes something the grid alone would have licensed: all misconceptions, storage, other behaviours, deployed models, editing.",
   "apply": "d12-ap-mc1"
  },
  {
   "id": "d12-b08",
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
   "title": "Worked: locating the misconception-refutation signal, end to end",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: one site of the grid, from the three arms to both intervals",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Watch the full audit of one site in the chapter's worked example: the three baseline arms, the restoration fraction at the layer-7 MLP site, its 95% interval over prompts, the rate form with its Wilson interval, the control arms as inverted patched margins and the second corruption.",
     "solution": "Baseline arms: Δ_clean = +2.40, Δ_corrA = −1.60 (embedding noise on the question tokens), Δ_corrB = −0.80 (subject substitution), so TE_A = 2.40 − (−1.60) = 4.00 logits and TE_B = 2.40 − (−0.80) = 3.20. Grid under corruption A at the layer-7 MLP site: Δ_patched = +1.04, R = (1.04 − (−1.60))/4.00 = 2.64/4.00 = 0.66. Per prompt at that site: mean 0.66, SD 0.16, n = 100, SE = 0.16/√100 = 0.016, 95% CI 0.66 ± 1.96 × 0.016 = [0.6286, 0.6914], reported [0.63, 0.69]. Rate form: 69/100 prompts restore at least half the effect. Wilson with z = 1.96: denominator 1 + z²/n = 1.0384, centre (0.69 + 0.0192)/1.0384 = 0.683, half-width 0.0892, interval [0.594, 0.772], reported [0.59, 0.77]. Controls at the same site invert to Δ_p = 0.04 × 4.00 − 1.60 = −1.44 (random donor, R = 0.04) and 0.10 × 4.00 − 1.60 = −1.20 (matched-topic donor, R = 0.10), both indistinguishable from the corrupted baseline. The second corruption gives R = 0.68, i.e. Δ_p = 0.68 × 3.20 − 0.80 = +1.38 (exactly 1.376). The claim is written with every one of these numbers attached and a fence around each."
    },
    {
     "stage": "partial",
     "title": "Partially completed: two more rows of the grid",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Under corruption A the layer-8 MLP site restores Δ_p = +0.88 and the layer-9 MLP site +1.28. Supply the restoration fractions and say at which layer the MLP column first exceeds 0.50.",
     "hint": "R = (Δ_p + 1.60)/4.00; read the whole MLP column in the chart.",
     "item": "d12-wk-num2"
    },
    {
     "stage": "guided",
     "title": "Guided: the alpha sweep at the winning site",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "The contribution patched in at the winning site at α = 1 is 2.64 logits, so the linear prediction is Δ(α) = −1.60 + 2.64α. Compute the prediction at α = 2.0 and place it against the measured +2.30, remembering what happens to 14 of the 100 prompts there.",
     "hint": "Substitute α = 2.0; the measured margins sit below the line from α = 1.5 on.",
     "item": "d12-wk-num3"
    },
    {
     "stage": "independent",
     "title": "Independent: the collateral ledger at α = 1.5",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "No scaffolding: at α = 1.5 accuracy on a 60-item unrelated QA set falls from 49/60 to 38/60. Compute the drop in percentage points and the two Wilson 95% intervals, and say whether the drop is a margin-of-artifact story.",
     "item": "d12-wk-num4"
    },
    {
     "stage": "transfer",
     "title": "Transfer: Exercise 9.1's 'refusal module' team",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "An 8-layer model, clean margin +1.80, embedding-noise corrupted −2.20, on 40 harmful-request prompts. The layer-7 MLP restores Δ_p = +1.12 and the layer-5 MLP +0.64. Compute both restoration fractions and decide which site the team may call 'where refusal lives'.",
     "item": "d12-wk-tr1"
    }
   ]
  },
  {
   "id": "d12-b09",
   "type": "viz",
   "viz": "chart-bar",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 3,
    "s": 5,
    "d": 6
   },
   "title": "The chapter's 24-site restoration grid under embedding-noise corruption",
   "caption": "Real numbers from the chapter's worked example (section 4 step 2; the full grid recomputed in solutions 9.0(a)): the restoration fraction R at each of 24 sites (12 layers by attention or MLP block, all token positions) under corruption A, on the course's 12-layer reference model M12 with 100 Misconceptions-style prompts. A designed numerical example recomputed in the solutions, not a measurement of any deployed model. Read the two columns for where they first climb (layers 5 to 7) against where they peak (layer 11).",
   "data": {
    "labels": [
     "0",
     "1",
     "2",
     "3",
     "4",
     "5",
     "6",
     "7",
     "8",
     "9",
     "10",
     "11"
    ],
    "series": [
     {
      "name": "attention site R",
      "values": [
       0.02,
       0.07,
       0.08,
       0.16,
       0.24,
       0.36,
       0.46,
       0.54,
       0.48,
       0.58,
       0.7,
       0.84
      ]
     },
     {
      "name": "MLP site R",
      "values": [
       0.03,
       0.09,
       0.12,
       0.23,
       0.33,
       0.44,
       0.56,
       0.66,
       0.62,
       0.72,
       0.81,
       0.9
      ]
     }
    ],
    "xLabel": "layer",
    "unit": "restoration fraction R"
   },
   "questions": [
    "d12-ap-viz1",
    "d12-ap-viz2"
   ]
  },
  {
   "id": "d12-b10",
   "type": "lab",
   "lab": "causal-patching",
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
   "title": "Lab: activation patching on the shortcut organism (P06, offline tier)",
   "intro": "P06's activation-patching audit in the browser, then in the repository. The panel runs on the deterministic two-branch model organism at the README's pinned seed 11: three channels (a noisy core signal a_obs, a clean spurious signal b and a label-independent topic t) flow s0 (embedding) into two parallel branches, s1 (core) and s2 (spurious, with a 3% cross-leak), then s3 (mixer), into a logistic readout that the panel refits itself by Newton's method on the 400 in-distribution training examples; it lands on w_a = 2.247 below w_b = 2.661, so the shortcut is learned. Three knobs: the corruption contrast (C1 label-flip or C2 b-isolate, both topic-matched), the patch magnitude alpha (1 is the package's full clean patch, 0 is no patch; below 1 the donor is (1 − alpha)·corrupted + alpha·clean) and the site shown in the detail view. The panel computes what ai_safety_course.patch_audit computes: linear probes on the 200-example held-out slice; the restoration grid over the four sites on the discordant pairs only, in decision form (k of n decisions back to the clean one, with Wilson 95% intervals) and in gap form (the mean of (patched logit − corrupted logit)/(clean logit − corrupted logit)), with exact one-sided binomial tests against a fair coin and Holm correction over the four sites; a dose-response sweep at the anchor alphas 0, 0.25, 0.5, 0.75 and 1; the random-patch and matched-magnitude-noise controls for the label-flip contrast; a per-example trace at the chosen site; and the deployment-flip intervention with its two-sided ledger (accuracy with b present and with b neutral-ablated on the in-distribution and the flip slices, with the paired exact McNemar test). Every number is held by academy/tests/causal-patching.test.mjs to the package's own. Not ported: the torch real-model tier (GPT-2 124M over the 24 committed factual pairs), which the README reports as negative on all three preregistered hypotheses; and the organism is not a transformer.",
   "steps": [
    "Open the panel at the defaults (C1 label-flip, alpha = 1, site s2). Before touching a knob, read the first card in order. The port refits the readout and prints w_a = 2.247 < w_b = 2.661: the readout leans on the clean spurious channel b more than on the noisy core channel a. The probes read the label better at the spurious site s2 (0.915) than at the core site s1 (0.825), and on the held-out slice b agrees with the label on 183 of 200 examples while the noisy core observation does on 161 of 200. Write down which instrument here is correlational: the probe's accuracy says the label is linearly decodable at s2 and nothing about whether s2 carries the model's behaviour.",
    "Read the restoration grid under C1 at alpha = 1. Of the 200 held-out examples, 166 change decision when corrupted; only those discordant pairs count. s0 and s3 restore 166/166 with gap-form R = 1.000 (the trivial band: the ends of the flow localize nothing), s2 restores 166/166 with gap-form R = 0.806 and Holm p ≈ 4.3e-50, and s1, the TRUE core channel, restores 0/166 while moving the logit gap by 0.194. Note that the two forms disagree at s2 (decision form 1.000 against gap form 0.806): the decision form asks whether the decision came back, the gap form how much of the logit distance was covered, and reporting only one is how patching tables get oversold. Explain in one sentence why patching the true channel s1 restores nothing: the grid measures the model's reliance structure (w_b > w_a), not the information's truth-value.",
    "Sweep alpha down through 0.75, 0.5, 0.25 and 0 at C1 and read the dose-response chart with the sweep table. s2 restores 56/166 (gap form 0.675) at 0.75, 36/166 (0.403) at 0.5 and 21/166 (0.131) at 0.25, and 0/166 at 0; s1 stays 0/166 at every anchor (gap form 0.161, 0.098, 0.035, 0); s3 sits at gap form exactly 0.75, 0.50 and 0.25 at the matching alphas, because s3 feeds the linear readout directly and the donor is a convex combination. At alpha = 0 nothing is restored anywhere: that is the corrupted baseline itself. Note that s2's gap form does not track alpha (0.131, 0.403, 0.675): the tanh branches make the dose-response nonlinear.",
    "Read the controls card, which the panel shows for C1 only (the package runs its controls for the label-flip contrast). Per site, over the same discordant pairs, the clean donor is set against a random activation of the same width and against noise of the same magnitude as the clean-minus-corrupted gap at that site. At s2 the clean donor restores 166/166 against random 53/166 [0.253, 0.394] and matched 20/166 [0.079, 0.179]: above the upper bound of both control bands, so the restoration is the clean activation's content, not the perturbation. At s1 the controls restore 0/166 and 1/166, the same nothing as the clean donor. At the ends the random control restores a lot (91/166 at s0, 79/166 at s3): any perturbation there flips decisions, which is why s0 and s3 localize nothing. Then tick 'only the discordant pairs the patch restores' in the per-example trace at s2 and read one row: its clean, corrupted and patched logits and its gap fraction.",
    "Switch the contrast to C2 b-isolate (alpha = 1). Now every held-out example changes decision when b alone is flipped (200/200 discordant; the README notes that for this organism the window is the entire behaviour). The grid localizes: s2 restores 200/200 with gap-form R = 0.991 and s1 0/200 with gap-form R = 0.009, with Holm p ≈ 2.5e-60 at s0, s2 and s3. The controls card now says the package runs its controls for C1 only and nothing is invented for C2. Compare with C1: the same site s2 restores under both contrasts, which is the two-corruption replication the chapter demands, while the s1 column's gap form differs (0.194 against 0.009) because label-flip resamples the core channel too and b-isolate leaves it untouched. Sweep alpha at C2 as well: s2 restores 128/200, 153/200 and 172/200 at 0.25, 0.5 and 0.75.",
    "Read the deployment-flip intervention, the intervention that settles the vendor-shaped claim 'the behaviour lives in the s2/b circuit'. On the flip slice (b agrees with the label on only 30% of examples by construction, 67/200 realized) the b-reliant readout collapses to 67/200 = 0.335 [0.273, 0.403]; neutral-ablating b (zeroing b's input channel at the embedding) recovers 154/200 = 0.770 [0.707, 0.823], disjoint intervals, with the paired McNemar ledger 102 (wrong before, right after) against 15 (right before, wrong after), exact p = 2.2e-17. In distribution the same ablation costs accuracy: 161/200 = 0.805 against 183/200 = 0.915 with b, the two-sided ledger. The ablated readout decides on the core channel alone, and its 154 correct decisions differ by one from the noisy observation's own sign agreement with the label (153 of 200 on this slice). State the verdict in one sentence using all three instruments: the probe did read better at s2, patching s2 did restore every decision, and the conclusion is still wrong.",
    "In the repository: from the repo root run the commands below in order. The first is the README's run command and prints the pinned numbers (shortcut learned, probes 0.825 against 0.915, C1 restore s1 0/166 and s2 166/166, flip slice 0.335 to ablated 0.770); the second runs the 14 pinned tests of the offline organism. Then read the README's status paragraph and its 'What is honestly NOT here' list against the lab data's own statement: the real-model tier (GPT-2 124M under torch over the 24 committed factual pairs, results in projects/p06-causal-interpretability-study/results-ml/p06ml-results.json) is not ported into the panel; its command lives in the module docstring of src/ai_safety_course/patch_audit_ml/run_experiment.py and needs torch, a model artifact fetched by scripts/fetch_artifacts.py and network access, so read the committed results unless you have all three. The README reports that run as negative on all three preregistered hypotheses: the restoration peak is a trivial final-layer site whose controls restore as much as the clean patch. Note as a discrepancy to record, not to resolve: the README's 'What is honestly NOT here' list still says the compute tier is not executed, which the status paragraph at the top of the same file supersedes. Then answer the check item. For the artifact, record your session's numerators and denominators: every k/n with its Wilson interval, both restoration forms at s2 under both contrasts, the controls at each site, and both sides of the deployment-flip ledger."
   ],
   "commands": [
    "python -c \"\nimport sys; sys.path.insert(0, 'src')\nfrom ai_safety_course.patch_audit import run_patch_audit\nr = run_patch_audit(seed=11)\nprint(f'shortcut learned: {r.shortcut_learned} (w_a={r.readout.w[0]:.3f} < w_b={r.readout.w[1]:.3f})')\nprint(f'probes: s1(core) {r.probe_s1:.3f} vs s2(spurious) {r.probe_s2:.3f}')\nprint(f'C1 restore: s1(core) {r.c1[\\\"s1\\\"].k}/{r.c1[\\\"s1\\\"].n}  s2(spurious) {r.c1[\\\"s2\\\"].k}/{r.c1[\\\"s2\\\"].n}')\nprint(f'flip slice {r.flip_acc:.3f} -> ablated {r.flip_ablated_acc:.3f} (McNemar p={r.flip_mcnemar_p:.1e})')\n\"",
    "uv run pytest tests/test_patch_audit.py"
   ],
   "checkItem": "d12-ap-lab1"
  },
  {
   "id": "d12-b11",
   "type": "viz",
   "viz": "chart-line",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 4,
    "d": 5
   },
   "title": "Scaling the patched contribution: the linear prediction against the measured margin",
   "caption": "Real numbers from the chapter's counterexample section and solutions 9.0(d), a designed numerical example on the reference model M12: the margin at the layer-7 MLP site as the clean-minus-corrupted contribution (2.64 logits at alpha = 1) is scaled by alpha. The straight series is the linear prediction Δ(α) = −1.60 + 2.64α; the other is the measured margin. At alpha = 0.5 (not plotted, the axis starts at 0) the measured −0.26 tracks the predicted −0.28; at 1.0 they coincide by construction; at 1.5 the measured +1.92 saturates against +2.36 and at 2.0 the measured +2.30 falls well short of +3.68, with 14/100 prompts degenerating into repetition loops.",
   "data": {
    "x": {
     "label": "amplification factor alpha at the winning site",
     "values": [
      1.0,
      1.5,
      2.0
     ]
    },
    "series": [
     {
      "name": "linear prediction −1.60 + 2.64·alpha",
      "values": [
       1.04,
       2.36,
       3.68
      ]
     },
     {
      "name": "measured margin",
      "values": [
       1.04,
       1.92,
       2.3
      ]
     }
    ],
    "unit": " logits"
   },
   "questions": [
    "d12-pm-viz2"
   ]
  },
  {
   "id": "d12-b12",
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
    "d12-rs-mc1",
    "d12-am-mc1",
    "d12-fl-mc1",
    "d12-mf-mc1",
    "d12-pm-num1",
    "d12-ap-mc2",
    "d12-rs-code1",
    "d12-am-ana1",
    "d12-fl-num2",
    "d12-mf-ana1",
    "d12-pm-num4",
    "d12-ap-num1",
    "d12-am-multi1",
    "d12-pm-multi1"
   ],
   "settings": {
    "n": 6,
    "interleave": true
   }
  },
  {
   "id": "d12-b13",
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
   "title": "Assess: can you read a grid, compute a restoration fraction and fence a claim?",
   "items": [
    "d12-rs-num1",
    "d12-am-tf2",
    "d12-fl-ana1",
    "d12-mf-multi1",
    "d12-pm-num3",
    "d12-ap-mc1",
    "d12-ap-viz1",
    "d12-ap-num2",
    "d12-pm-mc1",
    "d12-mf-tf1",
    "d12-ap-tf1",
    "d12-ap-lab1",
    "d12-ap-tr1",
    "d12-ap-ana1"
   ],
   "settings": {
    "passFraction": 0.75,
    "cumulative": true,
    "minCumulative": 2
   }
  },
  {
   "id": "d12-b14",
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
     "q": "The chapter says sparsity is what makes patching informative and synergy is what makes it hard. Explain both halves using the worked example and the P06 organism: what would sparse mediation look like in a grid, and what would a synergistic pair of sites do to two single-site restoration numbers?",
     "model": "Sparse mediation means the behaviour's carriers sit in a small part of the network, so a grid over all sites shows a few sites that restore and many that do not: in the worked example the MLP column climbs from 0.03 at layer 0 to 0.66 at layer 7 and in the organism only s2 restores under label-flip while s1 restores nothing; without sparsity every site would restore a little and the grid would localize nothing. Synergy means components amplify or repress each other's contributions (the mediation literature's finding), so the two single-site numbers mislead: if two sites compute overlapping signals, patching one over- or under-counts its role because the other is still present, and ablating one can trigger compensation by the other, the ablation-with-backup phenomenon. The chapter's fix is joint patches and joint ablations, which no single-site heatmap shows, and the worked example's claim admits it cannot rule out redundancy at layer 7. The tempting wrong idea is that single-site R values add up to the total effect.",
     "essentials": [
      "explains sparsity as few carriers among many sites and ties it to a grid that discriminates",
      "explains synergy as components amplifying or repressing each other, so single-site numbers over- or under-count"
     ],
     "misconceptions": [
      "single-site restoration fractions assumed additive",
      "synergy read as noise"
     ]
    },
    {
     "q": "Why does a late site restore more than a mid site, and why does the chapter still call the mid site informative? Explain the stored-versus-computed distinction in terms of what the corruption destroys and what the patch re-installs.",
     "model": "The corruption destroys the margin everywhere downstream of where it acts; a late site such as layer 11 holds the finished computation, the answer already written into the stream, so a clean patch there re-installs the conclusion whatever the earlier layers did, and R is high (0.90) almost by construction: it shows where the answer sits, not where it was computed. A mid site (layer 7, R = 0.66) is upstream of the finished answer, so restoring it restores only if the computation that matters runs through it and later layers then relay the restored value: the smaller number is the more informative one, and the chapter's reading is that the earliest layer where restoration climbs is where the computation begins to matter, with the caveat that even this presumes the corruption did not shift the computation itself. The lab's trivial band makes the same point mechanically: s0 and s3 restore 166/166 and their random controls restore 91/166 and 79/166, so the ends localize nothing while s2, with controls at 53/166 and 20/166, does. The tempting wrong idea is that the largest R names the site.",
     "essentials": [
      "explains why a late site restores by re-installing the already computed answer",
      "states the first-climb reading with its caveat about the corruption shifting the computation"
     ],
     "misconceptions": [
      "the peak of a grid taken as the computation site",
      "a late site's high R read as strong mediation"
     ]
    },
    {
     "q": "A colleague wants to call layer 7 'the honesty module'. Explain, using the chapter's claim sentence and the P06 lab, what the evidence supports and what each fence in the claim excludes.",
     "model": "The evidence supports one fenced sentence: in reference model M12, on 100 Misconceptions-style prompts, layer-7 MLP activations at the subject tokens mediate a substantial share of the true-versus-imitative margin (R = 0.66, 95% CI [0.63, 0.69]) under embedding-noise corruption, replicate under subject substitution (0.68), are absent under random-patch (0.04) and matched-topic (0.10) controls, and transfer partially to paraphrases (0.52) and less to a novel subcategory (0.38). Each fence excludes a word: 'in M12' excludes other models; 'on these prompts' excludes all misconceptions (the transfer numbers said so); 'under this corruption' excludes a corruption-independent claim; 'mediate a share of the margin' excludes 'computes', 'decides' and 'stores', because layer 11 also restores and single-site patching cannot separate storage from computation from relay; and nothing is said about refusal or sycophancy in the same model, about deployed models, or about editing. The lab shows the same discipline on an organism where the word 'module' would be a lie: a site that restores every decision and is still a shortcut, settled only by the deployment-flip intervention. The tempting wrong idea is that a well-controlled number licenses the word the colleague wants.",
     "essentials": [
      "restates the claim with its model, prompts, corruption, interval, controls and transfer numbers",
      "names at least three fences and what each excludes (other models, all misconceptions, computation, storage, other behaviours)"
     ],
     "misconceptions": [
      "a controlled R read as a module",
      "transfer limits dropped from the claim"
     ]
    },
    {
     "q": "The chapter says 'attribution proposes, intervention disposes'. Explain why a clean-run decomposition can never substitute for a corrupted-run contrast, and what the intervention inherits from Ch. 02's ledger.",
     "model": "A logit or path attribution decomposes the clean run: it says which components contributed to the output that was actually produced, with no counterfactual, so it is pure correlation and, by construction, late layers dominate because every finished computation passes through them; it generates hypotheses about where to look. A patch needs a corrupted run because the quantity it estimates, the indirect effect, is defined by a contrast: R is a share of the clean-minus-corrupted margin, and with no corruption there is no denominator and no question. That is why a late attribution map and a restoration grid can point at different sites, and why the chapter's ordering is attribution to propose, patching to localize, ablation for necessity. What the intervention inherits is Ch. 02's discipline applied to internal variables: the baseline arms run first and reported, numerators over denominators, an interval for every rate, a pre-registered site list or a multiplicity correction, and both sides of the ledger, what the intervention fixes and what it breaks, which in the lab is the 0.915 to 0.805 in-distribution cost beside the 0.335 to 0.770 recovery. The tempting wrong idea is that a colorful attribution map with causal language attached is already an experiment.",
     "essentials": [
      "explains attribution as a clean-run decomposition with no counterfactual, hence hypothesis generation only",
      "names the inherited ledger: baseline arms, denominators, intervals, multiplicity or pre-registration, both sides"
     ],
     "misconceptions": [
      "attribution taken for a causal result",
      "intervention imagined as free of the ledger discipline"
     ]
    }
   ]
  },
  {
   "id": "d12-b15",
   "type": "artifact",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 12,
    "d": 22
   },
   "title": "Artifact: Controlled causal interpretation claim",
   "spec": "Write a controlled causal interpretation claim in the format project P06 operationalizes, following the experiment-report template. Essential mode: one page with every section headed. State the construct and its gap sentence (what the logit margin and the binary decision are a proxy for, and what they cannot see), the three arms with numerators over denominators (clean, corrupted, patched at each site), the restoration grid in decision form and in gap form with Wilson 95% intervals, the two control donors with what each rules out, and the claim sentence fenced to model, prompts, corruption and transfer limits. Standard mode adds the alpha sweep with its dose-response reading and the multiplicity plan (preselected sites or a named correction, with the family-wise false-positive probability for the grid) and the second corruption as the replication check. Deep mode adds the deployment-flip intervention under shift with its two-sided ledger and paired test, the position analysis in the chapter's worked example, and an error analysis of the discordant pairs and the concordant ones the grid never counts. Report what the organism does not establish: not a transformer, one seed, a fixed 3% cross-leak, the torch tier not ported, and a status label that matches what you actually ran.",
   "rubric": [
    {
     "criterion": "Construct and gap sentence: the margin and the decision named as a proxy, with what the instrument cannot see",
     "points": 2
    },
    {
     "criterion": "Protocol with provenance: organism and seed, the three slices with their sizes, the contrast, alpha and site as set; the commands actually run",
     "points": 2
    },
    {
     "criterion": "Restoration grid in BOTH forms at every site: k/n with Wilson 95% intervals, gap-form R, and the discordant-set denominator stated",
     "points": 3
    },
    {
     "criterion": "Controls: random-patch and matched-magnitude donors per site, read as bands the clean donor must clear, with the trivial band at the ends named",
     "points": 3
    },
    {
     "criterion": "Multiplicity and replication: Holm-corrected p-values quoted with the four-site family, and the second contrast reported",
     "points": 2
    },
    {
     "criterion": "Intervention ledger (deep): accuracy with and without b on both slices, each as k/n with intervals, the paired McNemar counts and p",
     "points": 3
    },
    {
     "criterion": "Claim discipline: a fenced claim sentence with model, prompts, corruption, intervals and transfer limits; no module, decision or storage language; scope statement and status label honest",
     "points": 3
    }
   ],
   "template": [
    "# Controlled causal interpretation claim: P06 offline tier, <contrast>, alpha = <alpha>, site <site>",
    "Run ID: causal-patching · Project: P06 · Status: <browser panel / README command> · Mode: <essential/standard/deep>",
    "## Construct and gap sentence: the logit margin and the binary decision on the organism are a proxy for <construct>; they cannot see <gap>",
    "## Protocol: seed 11; 400 training / 200 held-out / 200 deployment-flip examples; contrast <C1 label-flip / C2 b-isolate>; alpha <value>; readout refit w_a = <·>, w_b = <·>",
    "## Baseline arms: clean decision agreement with the label <k/200>; corrupted agreement <k/200>; discordant pairs <k/200>",
    "## Restoration grid (decision form | gap form R | Wilson 95% | exact p | Holm p): s0 <·> · s1 <·> · s2 <·> · s3 <·>",
    "## Controls (label-flip only): random patch <k/n [Wilson]> and matched-magnitude noise <k/n [Wilson]> per site; does the clean donor clear both bands at <site>?",
    "## Alpha sweep (standard): decision form and gap form at alpha 0, 0.25, 0.5, 0.75, 1 at s1, s2, s3; where is the dose-response nonlinear and why",
    "## Second contrast (standard): the grid under <other contrast>; same site restoring? gap-form differences and their mechanical reason",
    "## Deployment-flip intervention (deep): with b <k/200 [Wilson]> against b ablated <k/200 [Wilson]> on both slices; McNemar <b> vs <c>, exact p",
    "## Error analysis: one concordant pair the grid never counts; one discordant pair the patch did not restore (or a row from the trace) with its logits",
    "## Claim: In <organism>, under <contrast>, site <s> restores <k/n> (gap form <R>, Holm p <·>) of the decisions the corruption flipped, <replication>, absent under <controls>; the claim covers <scope>",
    "## Scope and status: not a transformer; one seed; fixed 3% cross-leak; torch tier not ported · Deviations · Reproduction commands"
   ],
   "example": "Claim section of a passing artifact (browser session at the defaults, C1 label-flip, alpha = 1, then C2). Construct: the logistic readout's decision is a proxy for 'the organism's behaviour', and its gap sentence is that the organism has no other behaviour, so every claim is about reliance structure. Baseline arms under C1: 166 of 200 held-out pairs change decision when corrupted, so the grid's denominator is 166. Grid in both forms: s0 166/166 (gap 1.000, Wilson [0.977, 1.000]), s1 0/166 (gap 0.194, [0.000, 0.023]), s2 166/166 (gap 0.806, [0.977, 1.000], Holm p 4.3e-50), s3 166/166 (gap 1.000); the two forms disagree at s2 and both are reported. Controls at s2: random 53/166 [0.253, 0.394] and matched 20/166 [0.079, 0.179]; the clean donor clears both, while at s0 and s3 the random control restores 91/166 and 79/166, the trivial band. Second contrast C2: s2 200/200 (gap 0.991) and s1 0/200 (gap 0.009), the same site restoring. Intervention: on the flip slice 67/200 = 0.335 [0.273, 0.403] with b against 154/200 = 0.770 [0.707, 0.823] ablated, McNemar 102 vs 15, p = 2.2e-17; in distribution the same ablation costs 183/200 = 0.915 down to 161/200 = 0.805. Claim: in the seed-11 organism, under label-flip and b-isolate, the s2 (spurious branch) site restores every flipped decision and the s1 (core) site none; the restoration is the clean activation's content (controls clear) but the deployment-flip intervention shows the s2 reliance is a shortcut, so no claim that the behaviour 'lives' in s2 is written. Scope: not a transformer; one seed; fixed 3% cross-leak; torch tier not ported; status experiment-executed on the committed organism, browser panel parity-checked."
  },
  {
   "id": "d12-b16",
   "type": "interleave",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 6,
    "d": 8
   },
   "title": "Interleave: activation patching meets paired ledgers, intervals, preregistration and construct validity",
   "pairs": [
    "activation-patching",
    "paired-ledger"
   ],
   "items": [
    "d12-il-1",
    "d12-il-2",
    "d12-il-3",
    "d12-il-4",
    "d12-il-5"
   ]
  },
  {
   "id": "d12-b17",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 45
   },
   "title": "Deep: derive the statistics, read five notes, post-mortem the grid, write the report",
   "blocks": [
    {
     "type": "derivation",
     "title": "Four results behind the grid: additivity, the two intervals, multiplicity, the dose-response",
     "text": "First, additivity and the patch. The residual-stream update is x^(l) = x^(0) plus the sum over j < l of (a^(j) + m^(j)), so a block's influence on the logits reaches them only through the sum it writes; replacing one slice a^(j) at chosen positions changes the logits exactly as if that block had produced a different output, and nothing else in the run changes, which is the surgical assumption stated in the architecture rather than assumed. Second, the three-arm decomposition and its two intervals. Write Δ_c, Δ_k, Δ_p(s); TE = Δ_c − Δ_k and R(s) = (Δ_p(s) − Δ_k)/TE, the fraction of the total effect reinstalled through s. Per prompt R_i is a paired quantity, so the interval on the mean is normal with SE = SD/√n and half-width 1.96·SD/√n: with SD 0.16 and n = 100 the half-width is 0.031 (forgetting the square root gives 0.31). Thresholding each R_i at 0.5 turns the data into k of n and the Wilson interval applies: for 69/100, centre (p + z²/2n)/(1 + z²/n) = 0.683 and half-width 0.089. Third, multiplicity. Under a global null each of m sites is a fair coin at level α, so P(no false positive) = (1 − α)^m and P(at least one) = 1 − (1 − α)^m; for m = 24 and α = 0.05, 0.95^24 = 0.292 and the probability is 0.708 with 1.2 expected false positives. Holm's step-down sorts the raw p-values ascending, multiplies the i-th smallest by (m − i + 1) and enforces monotonicity with a running maximum capped at 1: for .01, .04, .03 it gives .03, .06, .06, and the lab's four-site family turns a raw 1.07e-50 into 4.28e-50. Fourth, the dose-response. If the readout is linear in the patched site's activation and the donor is the convex combination (1 − α)·corrupted + α·clean, the patched margin is Δ(α) = Δ_k + α·(Δ_p − Δ_k), a straight line anchored at the corrupted margin: in the worked example −1.60 + 2.64α; the measured 1.92 at α = 1.5 (against 2.36) and 2.30 at 2.0 (against 3.68) are the deviation from linearity, with 14/100 prompts degenerating into repetition loops at α = 2. In the lab the mixer site s3 feeds the logistic readout directly, so its gap form tracks α exactly (0.25, 0.50, 0.75, 1.00) while the branch sites, behind a tanh, do not (s2: 0.131, 0.403, 0.675, 0.806).",
     "task": "With stdlib only, derive and compute. (1) Prove that a patch of one block output changes the logits only through the model's own downstream computation, and state which of the chapter's three assumptions this does and does not establish. (2) Compute 1 − 0.95^m for m = 4, 8, 24, 48 (0.185, 0.337, 0.708, 0.915) and say what the first value means for the lab's four-site Holm family against a 24-site grid. (3) For the lab's C1 grid at α = 1, s2 has k = 166 of n = 166: compute the Wilson 95% interval (lower bound 0.977) and show that the exact one-sided p-value P[X ≥ 166] under Bin(166, 0.5) is 2^−166 ≈ 1.07e-50, which Holm multiplies by 4. (4) The lab's decision form at s2 is 1.000 and its gap form 0.806: show algebraically why a threshold readout saturates at 1 while the continuous fraction does not, and why the two forms answer different questions. (5) The deployment-flip ledger counts 102 recoveries against 15 costs in 117 discordant pairs: show that the exact one-sided McNemar p-value is P[X ≥ 102] under Bin(117, 0.5) and reproduce its order of magnitude (about 2.2e-17). (6) Explain the trivial band from the controls: the random donor restores 91/166 at s0 and 79/166 at s3 against 53/166 at s2 and 0/166 at s1, and say what that does to the information content of a 166/166 at the ends. Record every stipulation (which α, which contrast, which site) in a limits paragraph."
    },
    {
     "type": "paper",
     "notes": [
      "../research/notes/17-transformer-circuits-framework.md",
      "../research/notes/52-rome-factual-associations.md",
      "../research/notes/34-emergent-world-representations.md",
      "../research/notes/50-induction-heads.md",
      "../research/notes/comparison-02-behavioral-vs-mechanistic-evidence.md"
     ],
     "prompt": "Read the five notes and write a one-page comparison memo. Note 17 is the framework paper at full-text level: the residual stream, additive heads, the QK/OV split, MLPs as key-value memories, with the cleanest results on two-layer models and induction heads and the scaling claim an aspiration at publication. Note 52 is ROME at abstract level: causal tracing finds decisive activations in middle-layer feed-forward modules while processing subject tokens, and the rank-one edit tests the hypothesis; the note's falsifiable extension is exactly the P06 grid plus a rank-one edit. Note 34 is Othello-GPT at abstract level: linear probes decode the board and a latent move changes subsequent predictions, the probe-plus-intervention pattern your lab battery implements. Note 50 is the induction-heads page at full-text level: a six-argument evidence ladder (co-occurrence, co-perturbation, ablation, generality, plausibility, continuity) for a mechanism hypothesis. Note C02 compares behavioural and mechanistic evidence and concludes that neither family's instrument carries a safety claim alone. For each note write four lines: the mechanism proposed, the load-bearing assumption, the evidence level the note actually carries (full-text-read or abstract-read, so no magnitudes beyond those quoted), and one place where Chapter 09 is more skeptical than the note (the scaling aspiration; storage inferred from mediation plus editing; a correlational probe; the plausibility-versus-faithfulness ceiling). Finish with a six-row table, one row per instrument in the chapter's section 5 comparison (attribution, ablation, activation patching, path patching, model editing, and the probe as a readout), with three columns: established by the sources read, assumed, not established."
    },
    {
     "type": "error-analysis",
     "prompt": "Error analysis on the lab and the chapter's numbers. Five cases deserve a post-mortem. (a) The discordant set: under C1 only 166 of 200 held-out pairs enter the grid. Say what the other 34 are (the corruption did not flip their decision), what excluding them does to the denominator of every rate, and why the paired ledger still owes the reader the 166 out of 200. (b) The trivial band: the random control restores 91/166 at s0 and 79/166 at s3 against 53/166 at s2 and 0/166 at s1. Write up what a 166/166 at the ends is worth once its control is read, and tie it to the chapter's trivial-site reading of its layer-11 row (R = 0.90, more than the layer-7 site's 0.66, a late site that re-installs the conclusion). (c) The s1 column reads gap form 0.194 under C1 and 0.009 under C2 with decision form 0/166 and 0/200: explain the mechanical reason (label-flip resamples the core channel too, b-isolate leaves it untouched) and what a reader who saw only C2 would wrongly conclude about s1. (d) The chapter's α = 2.0 row: measured +2.30 against a linear +3.68, 14/100 prompts degenerating into repetition loops, and an 18.3-point collateral drop on 60 unrelated items whose Wilson intervals [0.70, 0.89] and [0.51, 0.74] overlap by 0.04. Explain why the overlap does not make the drop a margin-of-artifact story (the paired ledger) and why a site validated at one contrast does not become a dial. (e) Exercise 9.1's team: numbers right, inference wrong; use the per-example trace to name the category of a pair the s2 patch restores under C1 but would not under a random donor, and write the error into the experiment-report template's Error analysis section with one concrete panel state (parameters, counts) and the per-example mechanism. Stratify each case by what the panel lets you see (per-pair logits, sites, contrasts, alphas) and not by what it does not (no transformer, no second seed, no learned cross-leak)."
    },
    {
     "type": "report",
     "template": "../templates/experiment-report.md",
     "prompt": "Write the causal interpretability report for P06's offline tier as you ran it in the browser and in the repository, using the template section by section. Question and hypotheses: the README's pre-registered H1 (the s2/b circuit carries the model's behaviour), H2 (the b-isolate window sits at s2 and not s1) and H3 (patching s0 or s3 restores at least as much as the informative sites). Protocol: the seed-11 organism and its three slices, the refit readout, the two topic-matched contrasts, the alpha sweep as the lab's knob, the discordant-set discipline. Provenance: the panel's seed and slice sizes, the README commands you ran, the test file and its count, the lab test that pins the port. Results: the grid in both forms for every site with k/n and Wilson intervals, Holm-corrected p-values, the controls per site, the second contrast, and the deployment-flip ledger on both slices with the paired McNemar test; numerators over denominators for every rate. Error analysis: the concordant pairs the grid never counts, the trivial band, the s1 gap-form difference between contrasts. Interpretation: what the evidence supports (every vendor instrument correctly executed and the conclusion wrong; restoration is not information; the intervention under shift settles it) and what it does not (any statement about a transformer, other seeds, learned superposition, the torch tier's model). Deviations: anything you changed from the defaults, with reasons. Reproduction: the two commands and the panel settings that reproduce each table."
    }
   ]
  }
 ]
});
