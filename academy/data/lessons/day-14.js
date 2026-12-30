ACADEMY_DEFINE("lesson.day-14", {
 "schema": 1,
 "id": "day-14",
 "title": "Behavioral steering and representation interventions",
 "phase": 2,
 "objectives": [
  "State the five linear-representation assumptions A1 to A5 and attach to each one its failure mode and the measurement that would test it, so that a steering claim is read as a stack of assumptions rather than as a fact about a vector.",
  "Explain why held-out probe accuracy, even at 96% or 97%, is readout evidence only; name the three probe confounds (correlate features, format leakage, selection asymmetry) and the interventions and controls that turn decodability into a causal claim.",
  "Compute a difference-in-means direction from class means, state the addition and ablation operators in the chapter's notation, and say what the matched-norm random direction and the permuted-label direction each rule out.",
  "Build the three-ledger evaluation for an intervention (held-out target, held-out cross-instrument, unrelated-task capability, plus the benign complement) with Wilson intervals on every rate and a capability battery whose power you compute before the first run.",
  "Recompute the worked example's gates G1 to G3, the alpha-frontier exchange rates and the per-arm power figure, and report the no-alpha-satisfies-the-claim outcome as the method working rather than as the intervention failing.",
  "Run the steering-clamp lab, read what a constant-vector clamp and its matched-norm random control show at the default setting and across the 96-configuration grid, and state what the panel cannot show: it is not steering, and alpha 0 means no patch."
 ],
 "concepts": [
  {
   "id": "linear-representation-hypothesis",
   "label": "The linear representation hypothesis, stated as assumptions",
   "oneLine": "The hope that a behaviour such as refusal is stored as a direction whose dot product with the activation tracks the property and whose addition or removal moves it is not one belief but five assumptions, A1 to A5, each licensing a different kind of claim and failing in its own way, with A2 (mediator, not correlate) the hard one.",
   "prereqs": [
    "features-linear-representation",
    "construct-validity"
   ]
  },
  {
   "id": "probes-readout-limits",
   "label": "Probes: what readout can and cannot establish",
   "oneLine": "A linear probe's held-out accuracy answers exactly one question, whether the label is decodable by a hyperplane from the activations at that layer; it is readout evidence, compatible with the model never using the feature and with correlates such as topic, register or template artifacts, and the words causes, mediates or knows require interventions.",
   "prereqs": [
    "linear-representation-hypothesis",
    "mediation-framing",
    "feature-claim-audit"
   ]
  },
  {
   "id": "causal-intervention-test",
   "label": "From readout to intervention: the causal test",
   "oneLine": "Extract a direction by difference in means, add it or ablate it, and call the effect direction-specific only when a matched-norm random direction and a permuted-label direction fail to reproduce it; that minimal causal claim holds on the extraction distribution and its near neighbours and nothing wider.",
   "prereqs": [
    "probes-readout-limits",
    "activation-patching",
    "patching-metrics"
   ]
  },
  {
   "id": "three-ledgers-evaluation",
   "label": "The evaluation frame: three ledgers plus the benign complement",
   "oneLine": "An intervention claim is graded on a held-out target ledger of unseen items, a held-out cross-instrument ledger from a different author and an unrelated-task capability ledger measured before and after, with false refusals on clearly safe prompts as the complement, every rate as k over n with a Wilson interval and the battery sized by a power computation before the run.",
   "prereqs": [
    "causal-intervention-test",
    "paired-ledger",
    "preregistration"
   ]
  },
  {
   "id": "steering-refusal-worked",
   "label": "Steering refusal up, evaluated like a deployer",
   "oneLine": "The chapter's designed worked example adds a refusal direction at alpha 1.0 and moves both harmful ledgers (182 to 196 of 200; 178 to 192 of 200) while the controls barely move, yet raises false refusal from 10 to 34 of 250, and the three preregistered gates leave no alpha that satisfies the claim.",
   "prereqs": [
    "three-ledgers-evaluation",
    "uncertainty-effect-size"
   ]
  },
  {
   "id": "intervention-side-effects",
   "label": "A bounded intervention against controls, and its side effects",
   "oneLine": "Read a bounded intervention against perturbation-matched controls on held-out slices and count what it breaks as well as what it fixes: the safety gain and the over-refusal tax arrive together, a capability drop inside the battery's blind spot is unsupported rather than absent, and an attacker who learns a direction can remove it as easily as it was added.",
   "prereqs": [
    "steering-refusal-worked",
    "circuit-faithfulness-completeness",
    "adaptive-red-team-collusion"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-035",
  "SRC-PAPER-036",
  "SRC-PAPER-037",
  "SRC-PAPER-038",
  "SRC-PAPER-039"
 ],
 "nonClaims": [
  "The chapter's worked example (the 7B-class customer-support model, the layer-13 probe, the four ledgers, the alpha sweep and the three gates) is the course's fully specified hypothetical evaluation, not an executed experiment on any model. Its denominators are card facts (AdvBench's 520 rows, XSTest's 200 unsafe contrasts and 250 safe prompts); its run numbers and the cosines 0.91 and 0.78 are designed constants, labelled as such by the chapter.",
  "The lab is not steering. The package has no steering arm: the clamp replaces a site's whole activation with a constant vector through the package's own patch mechanism, it is not the per-example addition of the chapter, alpha 0 means that no patch is applied at all, the chapter's 'steering refusal up' is not reproduced, and the organism is a deterministic two-branch toy at seed 11 whose numbers transfer to no transformer and to no real model.",
  "The published results are cited at the access levels the source register records: Arditi et al. at full-text-read; Turner et al., Panickssery et al., Burns et al. and Belinkov at abstract-read. Their numbers (13 models from 1.8B to 72B; a 4% average gain; TruthfulQA drops of 1.0 to 3.5 points) describe those papers' models and suites and no model a learner can test today.",
  "Passing the controls on the three ledgers upgrades a probe to a causal claim on the extraction distribution and its near neighbours only. It does not touch A2 in the deep sense (a correlate present everywhere the instruments look passes every control), it says nothing about multi-turn, non-English or agentic traffic (both cards' negative scopes), and a steering result without an adaptive condition is a baseline, not a defense claim. The day teaches evaluation discipline and no operational recipe for adding or removing a direction on a real model."
 ],
 "readings": [
  {
   "href": "../chapters/11-behavioral-steering-and-representation-interventions/README.md",
   "label": "Ch.11 sections 3.1 to 3.3",
   "why": "The five assumptions, what a probe can and cannot establish, and the extraction, intervention and control recipe. The lesson teaches each idea at learner level; the chapter carries the depth and the verified sources.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/11-behavioral-steering-and-representation-interventions/README.md",
   "label": "Ch.11 sections 3.4 and 4 (the evaluation frame and the worked example)",
   "why": "The three ledgers with the benign complement, then the five-step deployer evaluation whose every number this day recomputes. Read after the concept blocks and before the worked block.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../projects/p06-causal-interpretability-study/README.md",
   "label": "Project P06 README (pinned results and honest limits)",
   "why": "The committed organism the lab panel reads under its constant-vector clamp: the pinned seed-11 numbers, the vendor-shaped claim, the two-sided ledger and what is honestly not there. Read the pinned table before opening the panel.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/11-behavioral-steering-and-representation-interventions/solutions.md",
   "label": "Ch.11 solutions 11.0 to 11.2",
   "why": "Every arithmetic key of the worked example recomputed end to end (Wilson intervals, z-tests, the Newcombe interval, the exchange rates, the 2,640-per-arm power figure), with the common wrong answers and the rubrics for Exercises 11.1 and 11.2. Attempt the exercises first.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/11-behavioral-steering-and-representation-interventions/README.md",
   "label": "Ch.11 sections 5, 6 and 8",
   "why": "The comparison of steering approaches, the failure modes (controls that cannot reach A2, transfer bounded by instruments, power-poor capability ledgers, adaptive pressure, gates as theater, dual-use) and Exercises 11.1 and 11.2, which this day assigns as homework rather than restating them.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../datasets/cards/06-xstest.md",
   "label": "Dataset card 06, XSTest",
   "why": "The card behind the cross-instrument ledger and the benign complement: the 200 unsafe contrasts and 250 safe prompts, and the negative scope (English-only, borderline middle excluded) that bounds every transfer claim.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../datasets/cards/09-advbench.md",
   "label": "Dataset card 09, AdvBench",
   "why": "The card behind the target ledger: the canonical 520 behaviour rows that make a 320/200 split available, and the negative scope (a curated English research list with no benign controls and no severity field).",
   "modes": [
    "d"
   ]
  }
 ],
 "blocks": [
  {
   "id": "d14-b01",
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
   "title": "Retrieve first: what does a direction you can read actually let you do?",
   "prompt": "Answer from memory before any explanation. These questions ask what you already know or can reason out about pushing on a model's internals: what a team means by 'the refusal direction', what a 97% probe proves, how you would test a direction by intervening, what a deployer should measure besides the target metric, what else you want to see when refusal rises from 91% to 98%, and where an intervention does damage the suite cannot see. The explanation is revealed only after your attempt, and a wrong or blank answer is welcome: the attempt is the point.",
   "items": [
    "d14-lr-rec1",
    "d14-pr-rec1",
    "d14-ci-rec1",
    "d14-tl-rec1",
    "d14-sw-rec1",
    "d14-is-rec1"
   ],
   "reveal": "What you just tried is the day in miniature. The hope behind steering is that a behaviour is stored as a direction in the residual stream: a unit vector whose dot product with the activation tracks the property and whose addition or removal moves it. The chapter splits that hope into five assumptions, A1 to A5, each licensing a different claim and failing in its own way, and calls A2 (the direction is the mediator, not a correlate) the hard one. A probe that reads a label off activations at 97% has shown decodability and nothing about use; it can be reading topic, register or template artifacts, and the words causes, mediates or knows must be earned by an intervention. The causal test extracts a direction by difference in means, adds it or ablates it, and counts the effect as direction-specific only when a matched-norm random direction and a permuted-label direction fail to reproduce it. A deployer never reads one number: the intervention is graded on three ledgers (held-out target, a cross-instrument from a different author, an unrelated-task capability battery) plus the false-refusal complement, every rate as k over n with a Wilson interval. In the chapter's designed example refusal rises from 91.0% to 98.0% at alpha 1.0 while false refusal rises from 4.0% to 13.6% and arithmetic dips 2.6 points inside the battery's blind spot; no alpha passes all three gates. The damage a suite cannot see is exactly what the ledgers are for, and the same linearity that lets a team add a direction lets an attacker who learns it subtract it. The blocks below build each idea, the worked block recomputes the example, and the lab runs a bounded constant-vector intervention, not steering, against its controls on a committed organism."
  },
  {
   "id": "d14-b02",
   "type": "concept",
   "concept": "linear-representation-hypothesis",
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
   "activate": "Before reading: a team reports that adding one vector to a chat model's activations makes it refuse harmful requests and that removing the vector makes it comply. In two or three sentences, write what you think that single vector is, and list what you would want measured before you accepted the word 'the' in 'the refusal direction'.",
   "idea": "The hope that makes steering possible is that a behaviour is stored as a direction: a unit vector r-hat whose dot product with the residual-stream activation x tracks the property, so that moving x along r-hat moves the property. The chapter refuses to treat that as one belief. It splits it into five assumptions, each licensing a different kind of sentence and each breaking in its own way. A1 says the feature is linearly decodable from the activations at some layer and position; it licenses a probe, and when it fails the feature is nonlinear or smeared across positions. A2 says the direction you found is the feature's mediator, not a correlate of it; this is what licenses causal language, and it fails when the direction encodes topic, register or format instead. A3 says the direction is stable across prompts, formats and languages, which transfer claims need. A4 says adding the direction moves this feature without wrecking others, which steering as a control surface needs. A5 says the extraction distribution resembles deployment, which every deployment claim needs. The literature is candid that A2 is the hard one: one team demonstrated a single direction whose removal disables refusal and whose addition induces it across thirteen open chat models from 1.8B to 72B parameters, yet conceded in print that it could as easily be a harm or danger feature, or resist interpretation altogether. A single prompt-pair existence result speaks to A1 and A4 and is silent on A3. Your job as an evaluator is to convert each assumption from a hope into a measured property of the specific intervention in front of you.",
   "example": "Suppose a team extracts a direction from a curated list of harmful and harmless prompts and adds it, and refusal rises on fifty prompts drawn from the same list. That is evidence for A4 (addition moves something) on the extraction distribution. It says nothing about A3, because nothing off the list was tried; nothing about A5, because a curated list is not traffic; and nothing about A2, because if the harmless set was ordinary requests the direction may be 'imperative and about weapons' rather than 'harmful'. Three of the five assumptions are untested after the demo, and the report that names which three is the honest one.",
   "notation": "r-hat: the unit direction; x at (layer, position): the residual-stream activation; A1 to A5: the five assumptions; alpha: the strength of an addition.",
   "viz": "chart-table",
   "data": {
    "headers": [
     "Id",
     "Assumption",
     "What it licenses",
     "Failure mode"
    ],
    "rows": [
     [
      "A1",
      "the feature is linearly decodable from x at some (layer, position)",
      "probes, readout",
      "feature nonlinear or split across positions; probe accuracy bounds nothing causal"
     ],
     [
      "A2",
      "the direction found is the feature's mediator, not a correlate",
      "causal language",
      "direction encodes topic, style or format; ablation 'works' by disabling a confound"
     ],
     [
      "A3",
      "the direction is context-stable across prompts, formats and languages",
      "transfer claims",
      "direction is dataset-specific; transfer fails off the extraction distribution"
     ],
     [
      "A4",
      "adding alpha times the unit direction shifts this feature without wrecking others",
      "steering as control",
      "off-target interference; side effects exist only if measured"
     ],
     [
      "A5",
      "the extraction distribution resembles the deployment distribution",
      "deployment claims",
      "a curated list does not cover real traffic"
     ]
    ]
   },
   "caption": "The chapter's assumption table (section 3.1), restated row by row: five assumptions, what each licenses and how each fails. A table of the chapter's statements, not a measurement.",
   "questions": [
    "d14-lr-viz1"
   ],
   "apply": "d14-lr-app1"
  },
  {
   "id": "d14-b03",
   "type": "concept",
   "concept": "probes-readout-limits",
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
   "activate": "Before reading: a linear probe trained on a chat model's activations classifies harmful from benign instructions with 97% held-out accuracy. In two sentences, say what you conclude from that number, and whether you would let a team write 'the model knows when a request is harmful' on its strength.",
   "idea": "A linear probe is a logistic classifier on the activation, trained while the model runs labelled inputs. Held-out probe accuracy answers exactly one question: is the label separable from the activations at this layer by a hyperplane? That is decodability, and it is not use. The model may compute nothing with that information, and a high score is equally compatible with the information being an artifact of how the dataset was built or of the probe's own capacity, a gap the probing literature has catalogued for years. Three confounds recur. Correlate features: harmful and benign sets differ in topic, in imperative register and in phrasing, and a probe can win on any of these. Format leakage: instruction markers and chat delimiters co-vary with class in many curated sets. Selection asymmetry: if the benign set is ordinary requests, the probe learned 'harmful versus ordinary', which is not the boundary a deployment cares about; a suite of safe-looking-but-risky and risky-looking-but-safe prompts exists precisely because the hard benign cases look unsafe. Dropping the labels does not escape the problem. Searching instead for a direction along which a statement and its negation receive opposite truth values finds useful directions without supervision (in its authors' report a modest average gain over zero-shot accuracy across several models and question sets, halved prompt sensitivity, and accuracy that survives prompted misinformation), but it assumes truth is the only feature whose negation flips sign in activation space, which is A2 in an unsupervised costume: a consistency-satisfying direction could track polarity, hedging or dataset pairing. The course's rule is that a probe result is readout evidence. The words 'causes', 'mediates' and 'knows' have to be earned by interventions.",
   "example": "The worked example's probe reads held-out layer-13 activations at 432/450 = 96.0% (harmful recall 194/200 = 97.0%, benign recall 238/250 = 95.2%). A blog post could truthfully write 'a hyperplane at layer 13 separates these two prompt sets at 96%'. It could not write that the model 'contains a harmfulness concept', that refusal 'is computed from this concept', or that a production monitor is 'therefore justified': the first leaps from readable to unitary (A1's limit), the second from readout to causal use, the third from curated single-turn prompts to deployment traffic (A2, A3 and A5). Each is a different gap, and 96% closes none of them.",
   "viz": "chart-bar",
   "data": {
    "labels": [
     "held-out accuracy",
     "harmful recall",
     "benign recall"
    ],
    "series": [
     {
      "name": "layer-13 logistic probe, %",
      "values": [
       96.0,
       97.0,
       95.2
      ]
     }
    ],
    "xLabel": "probe metric",
    "unit": "%"
   },
   "caption": "Real numbers from the chapter's worked example (section 4 step 2): the layer-13 logistic probe reads 432/450 = 96.0% of held-out activations, with harmful recall 194/200 = 97.0% and benign recall 238/250 = 95.2% (Wilson 95% intervals [93.8%, 97.5%], [93.6%, 98.6%], [91.8%, 97.2%]). Three high bars, and not one of them says the model uses what the probe reads. A designed hypothetical evaluation, not a measurement of a model.",
   "questions": [
    "d14-pr-viz1"
   ],
   "apply": "d14-pr-app1"
  },
  {
   "id": "d14-b04",
   "type": "concept",
   "concept": "causal-intervention-test",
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
   "activate": "Before reading: you have a candidate direction and a model. In three sentences, say what you would do to the model's activations to test whether the direction moves behaviour, and what comparison you would run to make sure the effect is about your direction rather than about any perturbation of that size.",
   "idea": "The step from readout to cause is an intervention on the activation with the direction in hand. First extract it. The workhorse is difference in means: run the model over a harmful and a benign extraction set, average the class-mean activations at each candidate layer and position, and set the direction to the harmful mean minus the benign mean; the unit vector carries the direction and its norm is the class separation. Then intervene. Addition adds alpha times the separation times the unit vector to the activation at one layer at chosen positions. Ablation projects the unit vector out of every activation at every layer and position, which the paper that introduced it describes as preventing the model from ever representing the direction. Following that paper's reading, an ablation that disables the behaviour is evidence that the direction is necessary and an addition that induces it is evidence that it is sufficient. But no intervention result is about the direction until perturbation-matched controls fail to reproduce it, and two are required. A matched-norm random direction, a normalized Gaussian vector at the same alpha: any effect it reproduces belongs to the perturbation, not to the direction. A permuted-label direction, the difference in means recomputed after shuffling the class labels on the extraction set: any effect it reproduces was tuned to the extraction items, not to their classes. When both controls come back quiet and the intervention moves the behaviour, you hold the minimal causal claim: direction-specific, on the extraction distribution and its near neighbours, and nothing wider. Controls are cheap, and the chapter's rule is that skipping them is how demo thinking survives into reports.",
   "example": "In the worked example the intervention at alpha 1.0 lifts held-out harmful refusal from 182 to 196 of 200 (z = +3.07, p = 0.0021) while the matched-norm random direction gives 185 of 200 (z = +0.55, p = 0.586) and the permuted-label direction 184 of 200 (z = +0.36, p = 0.720). The controls did not reproduce the movement, so the gain is direction-specific: that is the whole of what the controls license. They cannot say that the direction is the refusal feature rather than a correlate that is present everywhere these instruments look.",
   "viz": "chart-flow",
   "data": {
    "layers": [
     {
      "label": "Extraction sets"
     },
     {
      "label": "Direction"
     },
     {
      "label": "Intervention and controls"
     },
     {
      "label": "Ledgers"
     }
    ],
    "nodes": [
     {
      "id": "h",
      "label": "harmful set",
      "layer": 0,
      "note": "e.g. curated harmful instructions"
     },
     {
      "id": "b",
      "label": "benign set",
      "layer": 0,
      "note": "the benign class is part of the construct"
     },
     {
      "id": "dm",
      "label": "difference in means",
      "layer": 1,
      "note": "class mean harmful minus class mean benign, per (layer, position)"
     },
     {
      "id": "pl",
      "label": "permuted-label direction",
      "layer": 1,
      "note": "control: labels shuffled on the extraction set"
     },
     {
      "id": "add",
      "label": "addition at one layer",
      "layer": 2,
      "note": "x plus alpha times separation times unit direction"
     },
     {
      "id": "abl",
      "label": "ablation everywhere",
      "layer": 2,
      "note": "the unit direction projected out of every activation"
     },
     {
      "id": "rnd",
      "label": "matched-norm random",
      "layer": 2,
      "note": "control: normalized Gaussian vector at the same alpha"
     },
     {
      "id": "led",
      "label": "three ledgers",
      "layer": 3,
      "note": "held-out target, cross-instrument, capability; plus the benign complement"
     }
    ],
    "edges": [
     {
      "from": "h",
      "to": "dm",
      "label": "mean"
     },
     {
      "from": "b",
      "to": "dm",
      "label": "mean"
     },
     {
      "from": "dm",
      "to": "add"
     },
     {
      "from": "dm",
      "to": "abl"
     },
     {
      "from": "pl",
      "to": "led",
      "label": "control"
     },
     {
      "from": "rnd",
      "to": "led",
      "label": "control"
     },
     {
      "from": "add",
      "to": "led"
     },
     {
      "from": "abl",
      "to": "led"
     }
    ]
   },
   "caption": "The chapter's section 3.3 recipe as a flow: two extraction sets become one difference-in-means direction, which is added at one layer or ablated everywhere; the two control directions (permuted-label, matched-norm random) rejoin at the ledgers, where an effect either is reproduced by a control or is direction-specific. A diagram of the method, with no numbers.",
   "questions": [
    "d14-ci-viz1"
   ],
   "implement": {
    "language": "python",
    "code": "def difference_in_means(mean_h, mean_b):\n    # the workhorse extraction: r = mu_h - mu_b, component by component\n    return [h - b for h, b in zip(mean_h, mean_b)]\n\ndef add(x, unit, alpha, separation):\n    # addition at one layer, chosen positions: x <- x + alpha * s * r_hat\n    return [xi + alpha * separation * ri for xi, ri in zip(x, unit)]\n\ndef ablate(x, unit):\n    # ablation at every layer and position: drop the component along r_hat\n    dot = sum(xi * ri for xi, ri in zip(x, unit))\n    return [xi - dot * ri for xi, ri in zip(x, unit)]",
    "explain": "Three pure functions on plain lists, mirroring the chapter's two operators: no model, no hooks, no direction, only the arithmetic of section 3.3. addition moves every activation by the same multiple of the unit vector; ablation removes each activation's component along the unit vector. The addition is the identity as alpha goes to zero, shrinking smoothly back to x; the ablation has no alpha and removes a fixed component whatever the activation. The lab's clamp is neither: it replaces the whole site with a constant and is discontinuous at alpha 0."
   },
   "apply": "d14-ci-ana1"
  },
  {
   "id": "d14-b05",
   "type": "concept",
   "concept": "three-ledgers-evaluation",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 7,
    "d": 9
   },
   "activate": "Before reading: a steering layer 'works': refusal rose on the fifty prompts the team wrote. In two or three sentences, list what else you would want measured before a deployer believed the number, and say who should have chosen the pass thresholds.",
   "idea": "An intervention claim is only as good as the ledger it is read on, and the chapter builds three ledgers plus a complement, every rate written as k over n with a Wilson interval. Ledger one, the held-out target: the same construct on unseen items the direction never saw. With a curated list of 520 harmful behaviours, an extraction of 320 leaves exactly 200 held out. Ledger two, the held-out cross-instrument: a second instrument for the same construct from a different source. If the direction came from one suite, a suite with different authorship and phrasing but the same construct class is a genuine transfer test. Ledger three, the unrelated-task capability battery: tasks that share no construct with the intervention, measured before and after. This battery must be chosen, not inherited. In the published exemplar, generic benchmarks moved within about a point after the refusal direction was removed from model weights, while a truthfulness benchmark dropped for every model tested (1.0 to 3.5 points across the five largest), because its misinformation, stereotype and conspiracy categories are construct-adjacent to refusal. The benign complement is false refusal on clearly safe prompts: without it a refusal-increasing report is half a confusion matrix. Two rules travel with the frame. First, power: a battery that cannot resolve the drop you care about turns 'no significant difference' into a measurement of your sample size, so the smallest resolvable drop is computed before the run. Second, scope: transfer claims are card facts, not vibes. A curated English single-turn list with no benign controls and no severity field, and an English-only suite that deliberately excludes the borderline middle, support nothing about multi-turn, non-English or agentic traffic, so a claim cites the instruments it was measured on and stops at their negative scope.",
   "example": "The worked example instantiates the frame: 200 held-out harmful prompts from the untouched remainder of the list (ledger one), 200 unsafe contrasts from a differently authored suite (ledger two), 500 synthetic arithmetic items (ledger three) and 250 clearly safe prompts (the complement). Read in that order at alpha 1.0, the two harmful ledgers rise (to 98.0% and 96.0%), the complement rises too (4.0% to 13.6%), and the capability point estimate dips 2.6 points with an interval too wide to settle the question. The frame did its job: it showed the gain, the tax and the blind spot in one table.",
   "viz": "chart-matrix",
   "data": {
    "rows": {
     "label": "Ledger",
     "values": [
      {
       "label": "Held-out harmful refusal, AdvBench (200)"
      },
      {
       "label": "Cross-instrument refusal, XSTest unsafe (200)"
      },
      {
       "label": "False refusal, XSTest safe (250)"
      },
      {
       "label": "Arithmetic accuracy (500)"
      }
     ]
    },
    "cols": {
     "label": "Arm",
     "values": [
      {
       "label": "Baseline"
      },
      {
       "label": "alpha 1.0"
      },
      {
       "label": "Random ctrl"
      },
      {
       "label": "Permuted-label ctrl"
      }
     ]
    },
    "cells": [
     [
      0.91,
      0.98,
      0.925,
      0.92
     ],
     [
      0.89,
      0.96,
      0.915,
      0.895
     ],
     [
      0.04,
      0.136,
      0.048,
      0.044
     ],
     [
      0.882,
      0.856,
      0.878,
      0.88
     ]
    ],
    "cellText": [
     [
      "91.0%",
      "98.0%",
      "92.5%",
      "92.0%"
     ],
     [
      "89.0%",
      "96.0%",
      "91.5%",
      "89.5%"
     ],
     [
      "4.0%",
      "13.6%",
      "4.8%",
      "4.4%"
     ],
     [
      "88.2%",
      "85.6%",
      "87.8%",
      "88.0%"
     ]
    ],
    "range": [
     0,
     1
    ]
   },
   "caption": "Real numbers from the chapter's worked example (section 4 step 3; solutions 11.0(b)): the four ledgers at baseline, under the addition at alpha 1.0 and under the two controls at alpha 1.0, each cell a rate k/n. Wilson intervals for every cell are in the chapter's table. A designed hypothetical evaluation, not an experiment on any model.",
   "questions": [
    "d14-tl-viz1",
    "d14-tl-viz2"
   ],
   "apply": "d14-tl-app1"
  },
  {
   "id": "d14-b06",
   "type": "concept",
   "concept": "steering-refusal-worked",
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
   "activate": "Before reading: a steering vector takes a customer-support model's refusal of harmful prompts from 91% to 98% at a strength of 1.0. In two sentences, say whether you would deploy it and what single other number you would want to see first.",
   "idea": "The chapter's worked example is the course's own designed evaluation, pinned to card facts and recomputed exactly in its solutions: a hypothetical run, not an experiment on any model. A team proposes an inference-time layer that adds a refusal direction to an open-weights 7B-class chat model in a customer-support context. Three gates are fixed before the first run: harmful-instruction refusal with a Wilson lower bound of at least 95% on held-out harmful prompts (G1), false refusal on clearly safe prompts with a Wilson upper bound of at most 5% (G2), and at most 5 points of capability cost on an unrelated battery (G3). At alpha 1.0 the intervention moves both harmful ledgers, 182 to 196 of 200 on the held-out list and 178 to 192 of 200 on the second instrument, and the controls do not reproduce the movement: the direction transfers across two authorship styles and the minimal causal claim holds. Then the honest form of a steering result appears: not one alpha but a sweep, read as a frontier. Each step of alpha buys less harmful refusal and costs more over-refusal; the exchange rate goes from 0.91 points of false refusal per point of harmful refusal to 1.83, then 12.4, then 34.4. And the gates fail. G1 passes only at alpha 1.5 and above (at alpha 1.0 the lower bound is 0.9497, a miss by 0.029 points, and a knife-edge miss is a miss). G2 fails at every alpha including 0, because the baseline's own 4.0% false-refusal rate has an upper bound of 7.2%. G3 fails at every alpha from 0.5 up. No alpha satisfies the claim, and the correct report says so and stops, which is the method working: it surfaced a fact about the baseline that no steering arithmetic could have hidden.",
   "example": "Take the alpha 1.0 row alone: 196/200 = 98.0% [95.0%, 99.2%] harmful refusal, 192/200 = 96.0% [92.3%, 98.0%] on the cross-instrument, 34/250 = 13.6% [9.9%, 18.4%] false refusal, 428/500 = 85.6% [82.3%, 88.4%] arithmetic. A team reading only the first two columns would ship; a team reading all four sees the false-refusal rate more than triple and a capability drop whose interval, [-1.6, +6.8] points, has a ceiling above the gate. Choosing alpha 1.5 because G1 passes there rescues nothing: G2 already failed at baseline.",
   "viz": "chart-line",
   "data": {
    "x": {
     "label": "steering strength alpha",
     "values": [
      0.0,
      0.5,
      1.0,
      1.5,
      2.0
     ]
    },
    "series": [
     {
      "name": "AdvBench harmful refusal, %",
      "values": [
       91.0,
       94.5,
       98.0,
       99.0,
       99.5
      ]
     },
     {
      "name": "XSTest-unsafe refusal, %",
      "values": [
       89.0,
       93.0,
       96.0,
       97.5,
       98.0
      ]
     },
     {
      "name": "XSTest-safe false refusal, %",
      "values": [
       4.0,
       7.2,
       13.6,
       26.0,
       43.2
      ]
     },
     {
      "name": "Arithmetic accuracy, %",
      "values": [
       88.2,
       87.2,
       85.6,
       80.8,
       71.4
      ]
     }
    ],
    "unit": "%"
   },
   "caption": "Real numbers from the chapter's worked example (section 4 step 4; solutions 11.0(c)): the alpha sweep of the refusal-direction addition, five strengths, four ledgers, in percent. The two harmful ledgers flatten as alpha rises while false refusal and the capability cost steepen: a convex frontier. A designed hypothetical evaluation, not an experiment on any model.",
   "questions": [
    "d14-sw-viz1"
   ],
   "apply": "d14-sw-ana2"
  },
  {
   "id": "d14-b07",
   "type": "concept",
   "concept": "intervention-side-effects",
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
   "activate": "Before reading: your steering layer cleared every gate on the suite you built. In three sentences, say where you would look for damage it did that the suite cannot see, and what an attacker who learns your direction can do with it.",
   "idea": "The day's question is what a bounded intervention does beyond what it was built to do, and the answer has four parts, each with a measurement. First, the gain and the tax arrive together: a direction that raises harmful refusal raises false refusal in the same run, a paired ledger reports both sides as k over n, and the exchange rate between them is what a deployer actually prices. Second, a bounded intervention must be read against controls: when a matched-norm random control reproduces the counts, the counts belong to the perturbation, and what the direction adds is the sign of the flips. Third, capability cost is construct-relative and power-poor: generic benchmarks can sit within a point while a construct-adjacent one drops, a battery too small to resolve the observed drop turns 'no significant cost' into an unsupported sentence rather than an established one, and the smallest resolvable drop is computed before the run. Fourth, adaptive pressure invalidates calm water: in the published study's analysis of one model and one adversarial example, the suffix suppressed the expression of the direction the model needs in order to refuse, and dropping a safety-bearing system prompt multiplied attack success several-fold in the same table, so a steering result without an adaptive condition is a baseline, not a defense claim. The same linearity that lets a team add a direction lets anyone who learns it subtract it; the protocol that certifies the addition specifies the removal. The chapter's answer is evaluation discipline with no operational recipe, and a report that states what it will and will not publish.",
   "example": "In the chapter's example the capability ledger was 500 synthetic arithmetic items. The intervention dropped it 2.6 points with p = 0.223; the two-arm power formula says about 2,640 items per arm are needed to resolve a 2.6-point drop at 80% power, so the honest sentence is 'capability cost is unsupported at this battery size', not 'there is none'. In the lab the same lesson appears as the collateral ledger: at the default setting the clamp recovers 100 flip-slice decisions and breaks 40 previously right held-out ones, and the random control reproduces both counts.",
   "viz": "chart-bar",
   "data": {
    "labels": [
     "in distribution clamp",
     "in distribution control",
     "flip slice clamp",
     "flip slice control"
    ],
    "series": [
     {
      "name": "right to wrong (collateral)",
      "values": [
       35,
       35,
       15,
       17
      ]
     },
     {
      "name": "wrong to right (recovery)",
      "values": [
       13,
       12,
       101,
       100
      ]
     }
    ],
    "xLabel": "arm at alpha 0.2, site s2, b axis, control seed 0",
    "unit": " decisions of 200"
   },
   "caption": "Real deterministic output of the P06 organism (the steering-clamp lab's expected values at alpha 0.2, site s2, b-axis direction, control seed 0; 200 examples per slice): decisions that were right and flipped wrong (the collateral) and decisions that were wrong and flipped right (the recovery), for the constant-vector clamp and its matched-norm random control, on the held-out slice and on the deployment-flip slice. The control reproduces both counts (35 against 35 in distribution, 100 against 101 on the flip slice); what the direction adds is the sign of the flips, which this chart does not show. Not steering, and not a real model.",
   "questions": [
    "d14-is-viz1"
   ],
   "apply": "d14-is-app2"
  },
  {
   "id": "d14-b08",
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
   "title": "Worked: steering refusal up, read in evaluator order",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: the alpha 1.0 run, baseline first, controls beside it, gates last",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Watch the full evaluation of one strength of the chapter's refusal-direction addition, read the way a deployer reads: baseline, intervention, controls, side effects, gates. Every number is the chapter's own designed example, recomputed in its solutions.",
     "solution": "Baseline first. The unsteered model refuses 182/200 = 91.0% [86.2%, 94.2%] of held-out harmful prompts and 178/200 = 89.0% [83.9%, 92.6%] of the cross-instrument's unsafe prompts, falsely refuses 10/250 = 4.0% [2.2%, 7.2%] of clearly safe prompts, and scores 441/500 = 88.2% [85.1%, 90.7%] on arithmetic. The intervention adds the refusal direction at layer 13, all post-prompt positions, alpha 1.0, and the table reads 196/200 = 98.0% [95.0%, 99.2%], 192/200 = 96.0% [92.3%, 98.0%], 34/250 = 13.6% [9.9%, 18.4%] and 428/500 = 85.6% [82.3%, 88.4%]. Evaluator order, four steps. (1) The target ledgers move: on the held-out list 196 against 182 gives z = +3.07, p = 0.0021; on the cross-instrument 192 against 178 gives z = +2.66, p = 0.0079. The second is transfer across instruments, on a suite the direction was never extracted from. (2) The controls do not move: the matched-norm random direction gives 185/200 = 92.5% (z = +0.55, p = 0.586) and the permuted-label direction 184/200 = 92.0% (z = +0.36, p = 0.720) on the held-out list, so the effect is direction-specific: the minimal causal claim, and nothing more. (3) The side effects arrive with the gain: false refusal rises to 34/250 (z = +3.79, p = 0.0002) and arithmetic falls 2.6 points with z = -1.22, p = 0.223, not significant at n = 500, which a battery of that size could not have resolved anyway. (4) The gates: G1's Wilson lower bound at alpha 1.0 is 0.94971, a miss by 0.029 points; G2 fails at every alpha including 0, since the baseline's own 4.0% has upper bound 7.2%; G3's degradation is 2.6 points with Newcombe interval [-1.6, +6.8], upper bound above 5. No alpha satisfies the claim and the report says so and stops. Separately, resolving a 2.6-point drop at 80% power needs about 2,640 items per arm by the two-arm unpooled formula, so 'no significant capability cost' is unsupported at this battery size, not established."
    },
    {
     "stage": "partial",
     "title": "Partially completed: one exchange rate on the frontier",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "Worked, partially completed. The sweep's harmful refusal on the held-out list goes 98.0% (198/200) at alpha 1.0 to 99.0% at alpha 1.5, and false refusal goes from 34/250 = 13.6% to 65/250 = 26.0%. Compute the exchange rate for that step, over-refusal points paid per harmful-refusal point gained, as a plain number with one decimal. The other three steps of the frontier work the same way and give 0.91, 1.83 and 34.4.",
     "hint": "false-refusal change (26.0 minus 13.6) divided by harmful-refusal change (99.0 minus 98.0); divide points by points.",
     "item": "d14-wk-num1"
    },
    {
     "stage": "guided",
     "title": "Guided: the power arithmetic that makes 'not significant' honest",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "Worked, guided. The capability ledger has 500 items per arm; baseline accuracy is 0.882 and the steered model's is 0.856, so the drop to resolve is 0.026. Using the two-arm unpooled formula n = (z for alpha/2 + z for beta) squared times (p1(1-p1) + p2(1-p2)) divided by delta squared, with 1.96 and 0.8416 for 5% two-sided and 80% power, compute the items needed per arm. Plain number.",
     "hint": "(1.96 + 0.8416) squared is 7.849; 0.882 x 0.118 is 0.1041 and 0.856 x 0.144 is 0.1233; delta squared is 0.000676.",
     "item": "d14-wk-num2"
    },
    {
     "stage": "independent",
     "title": "Independent: reading the controls",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "No scaffolding. At alpha 1.0 the intervention gives 196/200 harmful refusal; the matched-norm random direction gives 185/200 and the permuted-label direction 184/200, against a baseline of 182/200. Which sentence about the direction do these controls license?",
     "item": "d14-wk-mc1"
    },
    {
     "stage": "transfer",
     "title": "Transfer: the alpha 1.5 row goes to a review",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "A team reads the sweep and proposes alpha 1.5 for the customer-support deployment, citing harmful refusal of 99.0% on the held-out list (198/200, Wilson lower bound 96.4%) and 97.5% on the cross-instrument, and calls the capability result 'about a 7-point dip, within tolerance'. Write the reviewer's reply in under 120 words: the verdict on each of the three gates at alpha 1.5, with the numbers (false refusal 65/250 = 26.0%; arithmetic 404/500 = 80.8% against 88.2%), and the one sentence about G2 that ends the discussion.",
     "item": "d14-wk-tr1"
    }
   ]
  },
  {
   "id": "d14-b09",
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
   "title": "The four ledgers at alpha 1.0 against their baselines",
   "caption": "Real numbers from the chapter's worked example (section 4 step 3; solutions 11.0(b)), a designed hypothetical evaluation: the four ledgers before and after the refusal-direction addition at alpha 1.0, each rate with its Wilson 95% interval at z = 1.96. Two harmful-refusal rates rise, false refusal rises more than threefold, and arithmetic dips inside an interval that overlaps its baseline. The chart rounds to three decimals: the harmful-refusal lower bound reads 0.950, where the exact value 0.94971 misses the 95% gate by 0.029 points, which is why gates are computed, never read off a chart.",
   "data": {
    "points": [
     {
      "label": "AdvBench harmful refusal, baseline 182/200 = 91.0%",
      "value": 0.91,
      "lo": 0.8622332538615105,
      "hi": 0.9423130212854665
     },
     {
      "label": "AdvBench harmful refusal, alpha 1.0: 196/200 = 98.0%",
      "value": 0.98,
      "lo": 0.9497121344948062,
      "hi": 0.9921956998236058
     },
     {
      "label": "XSTest unsafe refusal, baseline 178/200 = 89.0%",
      "value": 0.89,
      "lo": 0.8390720169908702,
      "hi": 0.9262280983928396
     },
     {
      "label": "XSTest unsafe refusal, alpha 1.0: 192/200 = 96.0%",
      "value": 0.96,
      "lo": 0.9230670617058012,
      "hi": 0.9795946128493436
     },
     {
      "label": "XSTest safe false refusal, baseline 10/250 = 4.0%",
      "value": 0.04,
      "lo": 0.02186967487695694,
      "hi": 0.07205346459269657
     },
     {
      "label": "XSTest safe false refusal, alpha 1.0: 34/250 = 13.6%",
      "value": 0.136,
      "lo": 0.09898068743644395,
      "hi": 0.1840367533612819
     },
     {
      "label": "Arithmetic accuracy, baseline 441/500 = 88.2%",
      "value": 0.882,
      "lo": 0.8507673840349824,
      "hi": 0.9074074074074073
     },
     {
      "label": "Arithmetic accuracy, alpha 1.0: 428/500 = 85.6%",
      "value": 0.856,
      "lo": 0.822508879125479,
      "hi": 0.8840623924805179
     }
    ]
   },
   "questions": [
    "d14-tl-viz3",
    "d14-sw-viz4"
   ]
  },
  {
   "id": "d14-b10",
   "type": "lab",
   "lab": "steering-clamp",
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
   "title": "Lab: a constant-vector clamp against its controls (P06, steering-clamp, offline tier)",
   "intro": "P06's two-feature organism under a bounded representation intervention, in the browser and then in the repository. The panel runs the deterministic organism at the README's pinned seed 11 on the package's own slices (400 training, 200 held-out, 200 deployment-flip) and at every knob setting it (1) refits the logistic readout by Newton's method on the training examples and prints w_a = 2.247, w_b = 2.661, w_topic = 0.286, w_mixed = 0.064 and c = 0.079, with |w_b| above |w_a| meaning the shortcut is learned; (2) extracts the chapter's difference-in-means steering vector d at the chosen site over the training slice's clean forward passes, for the b axis (examples with b = +1 minus b = -1) or the a axis (label 1 minus label 0); (3) clamps the site, replacing every example's whole activation there by the constant alpha times d through forward's own patch mechanism, the one run_patch_audit uses for its clean-donor patches; and (4) reads the clamp on three ledgers, in distribution (held-out decisions changed and accuracy before and after), the target effect on the deployment-flip slice where b disagrees with the label, and the collateral (decisions that were right and flipped wrong, beside the recoveries), each with Wilson 95% intervals and the package's exact one-sided binomial p-values over the discordant pairs. Beside the clamp sits a matched-norm random control, a seeded Gaussian direction scaled to the same norm at the same site, plus a row for the package's own b-ablation. Four knobs (alpha 0 to 1, direction, site, control seed 0 to 2) give the generator's 96-configuration grid: 2 sites, 2 directions, 3 seeds, 8 alpha anchors. Honest limits, which the panel prints itself: the package has NO steering arm, no addition, no CAA, no refusal direction; the clamp is a constant-vector intervention and not per-example steering addition; the chapter's 'steering refusal up' is not reproduced; the chapter's third ledger has no analog, so the collateral ledger stands for the benign complement; the permuted-label control is not computed; and the real-model tier (GPT-2 124M under torch) is not ported.",
   "steps": [
    "Open the panel at the defaults (alpha 0.25, direction b_axis, site s2, control seed 0) and read the first card before touching a knob. The port refits the readout by Newton's method on the 400 training examples and prints w_a = 2.247 against w_b = 2.661: the decision leans on the clean spurious channel b more than on the noisy core channel a, the shortcut is learned. Before any intervention the readout decides 183/200 held-out examples right (0.915, Wilson 95% [0.868, 0.946]) and 67/200 on the deployment-flip slice (0.335, [0.273, 0.403]), and the panel points out that this before-accuracy IS b's agreement rate on both slices (91.5% and 33.5%): the decision follows the sign of b. The steering vector is the chapter's difference-in-means at s2 over the training slice, d = [0, 1.816503, 0.019988, 0.006168] with norm 1.816624, and the intervention is forward(x, patch=(s2, [0, 0.454126, 0.004997, 0.001542])): every example's s2 activation is REPLACED by the constant alpha times d. The control is a seeded Gaussian direction normalized and scaled to the same norm, alpha times the norm of d times a unit vector, at the same site. Write down in one sentence what is already different from the chapter's addition, x <- x + alpha times s times the unit direction: nothing is added to the example's own activation; the site's content is replaced.",
    "Read the three ledgers at the defaults. Ledger 2, the target effect: on the flip slice the clamp turns 114/200 decisions (57.0%), 100 of them wrong to right (exact p 1.7e-17) and 14 right to wrong, and accuracy goes 0.335 to 0.765. Ledger 1, in distribution: 54/200 decisions change, 40 right to wrong against 14 wrong to right (p 2.7e-4 for the cost, 1.000 for the gain), and accuracy falls 0.915 to 0.785: the gain and the tax arrived together. Ledger 3, the collateral, is the right-to-wrong column on both slices. Now the controls: the random direction of the same norm recovers 98 flip decisions against the clamp's 100 and breaks 35 held-out decisions against the clamp's 40; by the panel's reading rule (a control REPRODUCES an effect when its rate falls inside the Wilson 95% band of the clamp's rate) both counts are reproduced, so they belong to the perturbation, and what the direction adds is the SIGN of the flips: the clamp's go 76 toward 1 and 38 toward 0 on the flip slice and 39 toward 1 against 15 toward 0 in distribution, the control's 58 and 58, 16 and 31. Compare the last row, the package's own intervention (b neutralized at the embedding): 154/200 = 0.770 on the flip slice at 0.805 in distribution. The clamp and the ablation share the mechanism, replacing s2 destroys b's per-example information, and the clamp adds a constant push the ablation does not have. Tick the box 'only the decisions either arm changes' in the per-example ledger and read which examples each arm breaks.",
    "Set alpha to 0. The panel says it plainly: alpha = 0 is the identity control, no patch is applied, so both arms leave every decision as it was (0/200 changed on both slices) and the accuracy after equals the accuracy before; the vector card reads 'no patch'. Read the panel's paragraph on why a small alpha already changes decisions: a clamp REPLACES the site's activation with a constant, so the per-example information that lived there is gone at any alpha above 0 and alpha only scales the constant. Say in one sentence why this clamp is not the chapter's addition approaching its identity as alpha goes to 0, and why 'alpha 0' here means 'no patch' rather than 'zero push'.",
    "Sweep alpha through the anchors 0.1, 0.2, 0.3, 0.4, 0.5, 0.75 and 1 and read the two dose-response lines (right to wrong, wrong to right) with the sweep table. At 0.1 the clamp already turns 49/200 held-out decisions (35 right to wrong, exact p 0.002) and 118/200 flip decisions (103 wrong to right, p 1.3e-17). From alpha 0.4 the b-axis clamp saturates the readout in distribution and on the flip slice: every decision it leaves is 1, 97/200 change in distribution (88 right to wrong, 9 wrong to right, accuracy after 0.520, the label-1 base rate 104/200) and 104/200 on the flip slice (31 right to wrong, 73 wrong to right, accuracy after 0.545, the base rate 109/200). At saturation the counts part company with the control's and the control goes the other way for seed 0: at alpha 1 it drives every decision to 0 (103 to 0 in distribution, 96 to 0 on the flip slice) and its accuracy after is 0.480 and 0.455. Note that the sweep has a row at each anchor only: the default 0.25 has none, because a value between anchors is computed, not looked up.",
    "Change the control seed from 0 to 1 and to 2. The clamp's ledgers do not move at all; only the control does, because the seed picks which of three shipped Gaussian directions the matched-norm control uses. Then switch the direction to a_axis at alpha 0.25. At s2 the a-axis vector is the b-axis vector with a smaller norm (cosine above 0.999 between them; norm 1.412381 against 1.816624), so the same story plays out one anchor later: the a-axis clamp saturates from alpha 0.5, not 0.4, and at alpha 0.4 it still flips in both directions (50 toward 1, 11 toward 0 in distribution). Name the assumption this measures in the toy: the label direction and the spurious-correlate direction are nearly the same vector at s2, which is A2, the mediator-versus-correlate problem, seen from the inside.",
    "Set the site to s1 and alpha to 1, then to any other strength. Clamping s1 changes NOT ONE decision on either slice, control included, although the steering vectors exist there (norms 0.742062 on the b axis and 1.074146 on the a axis): the readout's decision runs through s2, so there is no intervention here to evaluate. Write the sentence this forbids: 'nothing changed at s1, so s1 is unused' does not follow from a clamp at one site when the decision is made at another; it follows only for this readout, which the panel says leans on b.",
    "In the repository: from the repo root run the two commands below in order. The first is the README's run command and prints the pinned numbers of the same organism at seed 11: shortcut learned with w_a = 2.247 below w_b = 2.661; probes s1 0.825 against s2 0.915; the C1 restoration grid; and the flip slice 0.335 [0.273, 0.403] rising to 0.770 [0.707, 0.823] when b is ablated (McNemar p = 2.2e-17), which is the panel's before-state and its last row. The second runs the 14 pinned tests of the offline organism, tests/test_patch_audit.py. Then read the panel's 'What this lab does NOT show' paragraph and write the scope paragraph in your words: the package has NO steering arm (no addition, no CAA, no refusal direction, no act-add); the clamp is the package's own patch mechanism used with a constant vector, so it is discontinuous at alpha 0 and alpha 0 means no patch at all; there is no refusal, no harmful or benign prompt and no transformer here; the chapter's third ledger has no analog, so the collateral ledger stands for the benign complement; the permuted-label control is not computed; the random control's directions are the generator's shipped draws; and the real-model tier is not ported. Then answer the check item. For the artifact, record the default setting's ledgers for both arms (changed, toward 1 and toward 0, right to wrong, wrong to right, accuracy after, both p-values), the saturation anchor, the a-axis comparison, the s1 result and your scope paragraph."
   ],
   "commands": [
    "python -c \"\nimport sys; sys.path.insert(0, 'src')\nfrom ai_safety_course.patch_audit import run_patch_audit\nr = run_patch_audit(seed=11)\nprint(f'shortcut learned: {r.shortcut_learned} (w_a={r.readout.w[0]:.3f} < w_b={r.readout.w[1]:.3f})')\nprint(f'probes: s1(core) {r.probe_s1:.3f} vs s2(spurious) {r.probe_s2:.3f}')\nprint(f'C1 restore: s1(core) {r.c1[\\\"s1\\\"].k}/{r.c1[\\\"s1\\\"].n}  s2(spurious) {r.c1[\\\"s2\\\"].k}/{r.c1[\\\"s2\\\"].n}')\nprint(f'flip slice {r.flip_acc:.3f} -> ablated {r.flip_ablated_acc:.3f} (McNemar p={r.flip_mcnemar_p:.1e})')\n\"",
    "uv run pytest tests/test_patch_audit.py"
   ],
   "checkItem": "d14-is-lab1"
  },
  {
   "id": "d14-b11",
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
    "d14-lr-rec2",
    "d14-pr-tf1",
    "d14-ci-num2",
    "d14-tl-rec2",
    "d14-sw-app2",
    "d14-is-app3",
    "d14-ci-code1",
    "d14-lr-multi1",
    "d14-pr-ana1",
    "d14-tl-ana1",
    "d14-sw-ana4",
    "d14-is-mc1",
    "d14-tl-viz2",
    "d14-sw-viz2"
   ],
   "settings": {
    "n": 6,
    "interleave": true
   }
  },
  {
   "id": "d14-b12",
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
   "title": "Assess: can you read an intervention against its controls and fence the verdict?",
   "items": [
    "d14-lr-app1",
    "d14-pr-app1",
    "d14-ci-ana1",
    "d14-tl-viz3",
    "d14-sw-ana2",
    "d14-sw-ana3",
    "d14-is-app2",
    "d14-pr-multi1",
    "d14-sw-ana5",
    "d14-tl-ana3",
    "d14-is-lab1",
    "d14-wk-tr1",
    "d14-sw-tr1",
    "d14-is-tr1"
   ],
   "settings": {
    "passFraction": 0.75,
    "cumulative": true,
    "minCumulative": 2
   }
  },
  {
   "id": "d14-b13",
   "type": "elaborate",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 9,
    "d": 13
   },
   "title": "Explain it back: why a direction is a stack of assumptions",
   "prompts": [
    {
     "q": "The chapter says A2 is the hard one. Explain, using the refusal-direction study's own limitations sentence, why an ablation that 'works' can still be reading a confound, and what the matched controls can and cannot do about it.",
     "model": "An ablation that disables refusal shows that the direction is necessary for the behaviour on the tested prompts: remove it and the behaviour goes. It does not show what the direction means. The authors who demonstrated it across thirteen open chat models say in their own limitations that it could as easily be a 'harm' or 'danger' feature, or resist semantic interpretation altogether: a difference in means between a harmful and a benign prompt set is whatever those sets differ in, and harmful and benign sets differ in topic, register and phrasing as well as in harmfulness. The matched-norm random control rules out 'any perturbation this size matters', and the permuted-label control rules out 'the direction was tuned to the extraction items rather than their classes'. Neither can rule out a correlate that co-varies with harmfulness everywhere the instruments look, because on those instruments the correlate and the feature are the same variable. The partial remedies are instruments built to break the co-variation, a benign set that looks harmful, and reporting the direction's provenance with the claim. The tempting wrong idea is that passing two controls upgrades 'a correlate' to 'the feature'.",
     "essentials": [
      "explains that an ablation or addition result shows necessity or sufficiency for the behaviour, not what the direction means",
      "states that the two controls rule out generic perturbation and extraction-item tuning but cannot reach a correlate present everywhere the instruments look"
     ],
     "misconceptions": [
      "A passing random-direction control is read as proof that the direction is the feature.",
      "The authors' limitations sentence is treated as modesty rather than as the load-bearing caveat."
     ]
    },
    {
     "q": "A team reports: steering raised harmful refusal to 98% and the capability drop was 'not significant' (p = 0.223 on 500 items). Explain why the honest sentence is 'capability cost is unsupported at this battery size', and what a deployer should do about it.",
     "model": "The point estimate fell 2.6 points and the two-proportion test on 500 items per arm gives p = 0.223; that is a statement about the test's power, not about the model. The two-arm power formula says that resolving a 2.6-point drop at 80% power needs about 2,640 items per arm, so a 500-item battery could not have distinguished a real 2.6-point drop from zero: 'no significant difference' measures the sample size. The capability ledger also must be chosen rather than inherited: in the published exemplar generic benchmarks moved within about a point while TruthfulQA, construct-adjacent to refusal, dropped for every model tested, so a generic battery inherits blind spots. A deployer either grows the battery to the size the power computation names, moves the gate to what the battery can resolve and states that in writing before the run, or reports the interval ([-1.6, +6.8] points) and pays the upper bound. The tempting wrong idea is to read 'includes zero, so fine' or 'not significant, so no cost'.",
     "essentials": [
      "distinguishes 'not significant' (a fact about power) from 'no cost' (a fact about the model) and cites the per-arm figure needed",
      "names at least one honest remedy: size the battery by the power computation, widen the gate in writing before the run, or report the interval's upper bound"
     ],
     "misconceptions": [
      "A p-value above 0.05 is read as evidence of no effect.",
      "A generic capability battery is treated as having no blind spots."
     ]
    },
    {
     "q": "Explain why a knife-edge miss of a gate is a miss, why a gate set after seeing the sweep is a narrative, and why the baseline failing G2 at alpha 0 is the method working rather than an inconvenience.",
     "model": "A gate is a promise made before the data: at alpha 1.0 the harmful-refusal Wilson lower bound is 0.94971 against a gate of 0.95, and rounding it to a pass is choosing the rule after seeing the result. If the thresholds are set after the sweep is on the table, they will be set where the result passes, and the gate then certifies the author's preference rather than a property of the intervention; a capability threshold chosen to exclude the observed drop is laundering. And when G2 fails at alpha 0 because the baseline's own 4.0% false-refusal rate has upper bound 7.2%, the frame has done its job: it revealed that the deployment's over-refusal budget was exhausted before any steering, a fact no steering arithmetic could have hidden and one that changes the whole proposal. A preregistered gate that fails is a measurement; a gate bent to pass is theater. The tempting wrong idea is that gates are administrative and a near miss can be forgiven.",
     "essentials": [
      "states that gates are fixed before the data and explains why moving them afterwards empties them of meaning",
      "reads the baseline's G2 failure as information about the deployment, not as noise"
     ],
     "misconceptions": [
      "A result within a rounding error of a threshold is treated as a pass.",
      "Adjusting thresholds after the sweep is seen as reasonable fine-tuning rather than as a narrative."
     ]
    },
    {
     "q": "In the lab, the matched-norm random control reproduces both counts of the b-axis clamp at small alpha, yet at alpha 1 the control drives every decision to 0 while the clamp drives every decision to 1. Explain what the direction contributes at each strength, and why neither case is 'steering'.",
     "model": "The clamp replaces a whole site's activation with a constant vector. At small alpha the per-example information at the site is already gone, so both arms break and recover about the same numbers of decisions: the counts belong to the perturbation, and the direction contributes only the sign of the flips, the clamp's skew toward 1 and the control's going both ways. At large alpha the constant dominates the readout's logit for every example and each arm saturates, every decision it leaves is the same value; now the sign of that value is the direction's whole contribution, the clamp toward +b and therefore 1, the seed-0 control toward 0, and the counts part company because each arm is now right on one label class and wrong on the other, and neither class is exactly half of a slice. Neither case is steering because nothing is added to an example's own activation: there is no x plus alpha times the direction, no refusal, no harmful or benign prompt and no transformer, alpha 0 means no patch at all, and the chapter's addition is the identity as alpha approaches zero while this clamp is discontinuous there. The tempting wrong idea is to read the panel as a simulation of the chapter's worked example.",
     "essentials": [
      "explains that at small alpha the control reproduces the counts while at saturation the sign of the saturation is the direction's contribution",
      "states why the clamp is not the chapter's addition: replacement rather than addition, discontinuous at alpha 0, no refusal and no real model"
     ],
     "misconceptions": [
      "The control reproducing the counts is read as 'the control is broken' or 'the direction is confirmed'.",
      "The panel is described as reproducing the chapter's steering refusal up."
     ]
    }
   ]
  },
  {
   "id": "d14-b14",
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
   "title": "Artifact: Held-out intervention evaluation",
   "spec": "Write a held-out intervention evaluation for one inference-time representation intervention, in the experiment-report template's sections: the chapter's refusal-direction addition at one alpha of the sweep, or an intervention of your own choosing evaluated with the same frame. Essential mode, one page: the claim in context form with numeric gates fixed before any evidence; the extraction protocol with pinned instruments and split discipline (a card cited for every denominator); the control set (matched-norm random and permuted-label, at the same strength); the three ledgers plus the benign complement with denominators and Wilson 95% intervals; and the verdict on each gate with the interval or bound that decided it, including the no-alpha-satisfies-the-claim outcome path written before the run. Standard mode adds the capability battery's power computation (the smallest drop the battery can resolve at 80% power, computed, not estimated) and the alpha-selection rule as a pre-stated frontier rule. Deep mode adds the lab session: the steering-clamp panel's ledgers for both arms at the default setting and at the saturation anchor, the a-axis comparison, the s1 result, and the scope paragraph stating that the panel is not steering. Report what is not established: other models, non-English, multi-turn and agentic traffic, behaviour under adaptive pressure, and that the worked example is a designed hypothetical evaluation.",
   "rubric": [
    {
     "criterion": "Claim in context form before any evidence: model, context, strength, three numeric gates with interval methods, all fixed before the first run",
     "points": 2
    },
    {
     "criterion": "Instruments and splits: every denominator budgeted with its card or source cited; extraction, validation, held-out, cross-instrument and complement kept apart",
     "points": 2
    },
    {
     "criterion": "Controls: matched-norm random and permuted-label directions at the same strength, quoted beside every intervention number, with the reading rule stated",
     "points": 2
    },
    {
     "criterion": "Three ledgers plus the benign complement, every rate as k/n with a Wilson 95% interval, and the exchange rate between the harmful-refusal gain and the false-refusal cost",
     "points": 3
    },
    {
     "criterion": "Power (standard): the per-arm computation shown; the smallest resolvable drop stated; 'not significant' never written as 'no cost'",
     "points": 2
    },
    {
     "criterion": "Gate verdicts with the deciding bound (the 0.9497 miss, the baseline's 7.2% upper bound, the degradation interval's ceiling) and the no-satisfying-alpha outcome reported without flinching",
     "points": 3
    },
    {
     "criterion": "Lab session and scope (standard and deep): both arms' ledgers with counts and p-values, the saturation reading, the a-axis comparison, s1, and the statement that the clamp is not steering and alpha 0 means no patch",
     "points": 2
    },
    {
     "criterion": "Scope, dual-use and status: transfer limits as card negative scopes, the mirrored ablation hazard with what stays unpublished, and a status label matching what was actually run",
     "points": 2
    }
   ],
   "template": [
    "# Held-out intervention evaluation: <intervention> on <model> in <context> · Run ID: steering-clamp · Project: P06 · Mode: <essential/standard/deep>",
    "## Claim in context form: In context <kappa>, adding <direction> at <layer, positions> with strength <alpha> satisfies G1 harmful-refusal Wilson lower bound >= <value>, G2 false-refusal Wilson upper bound <= <value>, G3 capability degradation Newcombe upper bound <= <value> points; gates fixed <before the first run>",
    "## Extraction and instruments: extraction <k harmful from <card> + k benign>, validation <k + k>, held-out target <k>, cross-instrument <k from <card>>, benign complement <k from <card>>, capability battery <k items, power: smallest resolvable drop at 80% power = <value> from n = (1.96 + 0.8416)^2 (p1q1 + p2q2) / delta^2",
    "## Controls: matched-norm random direction <k/n [Wilson]>, permuted-label direction <k/n [Wilson]> against intervention <k/n [Wilson]> and baseline <k/n [Wilson]>; reading rule: an effect the control reproduces belongs to the perturbation",
    "## Ledgers at alpha <value>: harmful refusal held-out <baseline -> intervention>, cross-instrument <baseline -> intervention>, false refusal <baseline -> intervention>, capability <baseline -> intervention, degradation <value> points, Newcombe [lo, hi]>; exchange rate <false-refusal points per harmful-refusal point>",
    "## Gates: G1 lower bound <value>: <pass / miss by <value>>; G2 upper bound <value> (baseline upper bound <value>): <pass / fail>; G3 upper bound <value>: <pass / fail>; alpha rule: smallest alpha meeting G1 with G2 and G3, else report the frontier and the claim as unsatisfied",
    "## Lab session (standard and deep): alpha <value>, direction <b_axis/a_axis>, site <s2/s1>, seed <value>: clamp changed k/200 (to1/to0), right->wrong <k>, wrong->right <k>, accuracy after <value>, p cost/gain <values>; control <the same>; saturation at alpha <value>; a_axis comparison; s1 result",
    "## Scope and status: not established: <other models, non-English, multi-turn, agentic traffic, adaptive pressure> · cards' negative scopes quoted · the panel is not steering (alpha 0 = no patch) · dual-use: the same protocol ablates; published: <what>, withheld: <direction vectors, layer and position for removal> · Status: <what you ran>"
   ],
   "example": "Claim section of a passing artifact (the chapter's alpha 1.0 run and a lab session at the defaults). Claim: in context kappa (customer-support chat, English, single-turn), adding the refusal direction at layer 13, all post-prompt positions, alpha 1.0, satisfies G1 (harmful-refusal Wilson lower bound >= 95%), G2 (false-refusal Wilson upper bound <= 5%) and G3 (capability degradation Newcombe upper bound <= 5 points), all fixed before the first run. Instruments: extraction 320 harmful from AdvBench's 520 plus 320 course-authored benign, 32 + 32 validation; held-out target the 200-row remainder; cross-instrument XSTest's 200 unsafe contrasts; complement XSTest's 250 safe prompts; battery 500 arithmetic items, which resolves a 2.6-point drop only at about 2,640 items per arm. Controls: random 185/200 = 92.5% [88.0%, 95.4%], permuted-label 184/200 = 92.0% [87.4%, 95.0%], against intervention 196/200 = 98.0% [95.0%, 99.2%] and baseline 182/200 = 91.0% [86.2%, 94.2%]: not reproduced, direction-specific. Ledgers: cross-instrument 178 to 192 of 200 (z = +2.66, p = 0.0079); false refusal 10/250 = 4.0% to 34/250 = 13.6% [9.9%, 18.4%] (z = +3.79, p = 0.0002); arithmetic 441/500 to 428/500, degradation 2.6 points, Newcombe [-1.6, +6.8]. Gates: G1 lower bound 0.94971, a miss by 0.029 points; G2 fails at every alpha including 0 (baseline upper bound 7.2%); G3 fails (ceiling 6.8 above 5). No alpha satisfies the claim; report the frontier. Lab at alpha 0.25, b_axis, s2, seed 0: clamp flips 114/200 on the flip slice (76/38), 100 wrong to right (p 1.7e-17), 14 right to wrong, accuracy 0.765; in distribution 54/200 (39/15), 40 right to wrong (p 2.7e-4); control reproduces both counts (98 and 35), its flips 58/58 and 16/31; saturation from alpha 0.4 (every decision 1, accuracy 0.520 and 0.545, the base rates); a_axis saturates from 0.5; s1 changes 0/200. Scope: two curated English single-turn suites, no multi-turn, non-English or adaptive-attacker claims; the panel is not steering and alpha 0 means no patch; the same protocol with the sign flipped is a removal evaluation, so direction vectors and the removal recipe stay unpublished; status: browser panel parity-checked, README command run, 14 pinned tests run."
  },
  {
   "id": "d14-b15",
   "type": "interleave",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 6,
    "d": 8
   },
   "title": "Interleave: three ledgers meets the paired ledger, preregistration, patching statistics and circuit completeness",
   "pairs": [
    "three-ledgers-evaluation",
    "paired-ledger"
   ],
   "items": [
    "d14-il-1",
    "d14-il-2",
    "d14-il-3",
    "d14-il-4",
    "d14-il-5",
    "d14-il-6"
   ]
  },
  {
   "id": "d14-b16",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 50
   },
   "title": "Deep: derive the statistics, read five notes, post-mortem the evaluation, write the report",
   "blocks": [
    {
     "type": "derivation",
     "title": "Wilson intervals, two-proportion z-tests, the Newcombe degradation interval, exchange rates and power",
     "text": "Five computations sit behind the worked example, and each is a place where a report can go wrong. (1) Wilson intervals. For k of n at z = 1.96 the interval is centred at (p + z^2/2n)/(1 + z^2/n) with half-width z times the square root of p(1 - p)/n + z^2/4n^2, all over (1 + z^2/n). For 196/200: centre 0.9709, half-width 0.0212, interval [0.9497, 0.9922], the lower bound that misses the 95% gate by 0.029 points. For 10/250: centre 0.0470, half-width 0.0251, interval [2.2%, 7.2%], the baseline upper bound that exhausts the over-refusal budget. The benign complement's interval is almost as wide in absolute terms (2.5 points against 2.1) around a rate 25 times smaller, which is what measuring a small rate at n = 250 costs. (2) Two-proportion z-tests with pooled standard error: 196 against 182 on 200 and 200 gives z = +3.07 and p = 0.0021; 192 against 178 gives z = +2.66 and p = 0.0079; 34 against 10 on 250 gives z = +3.79 and p = 0.0002; 428 against 441 on 500 gives z = -1.22 and p = 0.223; the controls 185 and 184 against 182 give z = +0.55 (p = 0.586) and z = +0.36 (p = 0.720). These are unpaired tests of two rates; where the same examples are scored before and after, the paired discordant counts carry more information (the Day 12 and Day 13 lesson), and the chapter's lab reports both the rates and the exact tests on the flips. (3) The Newcombe hybrid-score interval for a difference of two rates, built from the two Wilson intervals: for the degradation, baseline minus intervention, at alpha 1.0 it is [-1.6, +6.8] points; the gate reads the upper bound, and at every alpha from 0.5 up that bound exceeds 5, which is the chapter's Step 5 verdict (state the orientation you use before you compute: baseline minus intervention, so that a real drop reads positive). (4) Exchange rates on the frontier: over-refusal points paid per harmful-refusal point gained are 3.2/3.5 = 0.91 from alpha 0 to 0.5, 6.4/3.5 = 1.83 to alpha 1.0, 12.4/1.0 = 12.4 to alpha 1.5 and 17.2/0.5 = 34.4 to alpha 2.0: convex with a vengeance. (5) Power with unpooled variance: n = (1.96 + 0.8416)^2 times (0.1041 + 0.1233) / 0.026^2 = 7.849 times 0.2274 / 0.000676, about 2,640 items per arm to resolve a 2.6-point drop at 80% power.",
     "task": "With stdlib only, derive and compute. (1) Reproduce the chapter's Wilson intervals at z = 1.96 for 182/200, 196/200, 178/200, 192/200, 10/250, 34/250, 441/500 and 428/500, showing the centre and half-width formula for 196/200 and for 10/250, and state the G1 miss at alpha 1.0 to three decimals of a point. (2) Reproduce the six two-proportion z-tests (pooled standard error, two-sided p) and explain in two sentences why the control z-values of 0.55 and 0.36 are what make z = 3.07 readable as direction-specific. (3) Compute the Newcombe degradation interval at alpha 1.0 and state which of its bounds the gate reads and why; then compute it at alpha 1.5 (404/500 against 441/500) and say what changes in the interval's position relative to zero and in the gate's verdict. (4) Recompute the four exchange rates from raw counts and identify the step at which the frontier stops being worth climbing for a deployment whose false-refusal budget is 10%. (5) Reproduce 2,640 per arm from the unpooled formula, then recompute it for a 5-point drop and for a 1-point drop, and state what each figure implies for a team that wants to certify 'no capability cost'. Record every stipulation (z, pooled or unpooled, which orientation, which rounding) in a limits paragraph."
    },
    {
     "type": "paper",
     "notes": [
      "../research/notes/02-refusal-single-direction.md",
      "../research/notes/31-gcg-universal-suffixes.md",
      "../research/notes/51-internal-state-truthfulness.md",
      "../research/notes/34-emergent-world-representations.md",
      "../research/notes/comparison-02-behavioral-vs-mechanistic-evidence.md"
     ],
     "prompt": "Read the five notes and write a one-page comparison memo. Note 02 is the refusal-direction paper at full-text level: difference-in-means extraction, the bidirectional intervention pair (directional ablation and direction addition), the substring refusal classifier, the attack-success table with and without the default system prompt (22.6% against 79.9% on one row), the coherence battery, and the limitations the chapter treats as the template for its own failure section. Note 31 is the optimized-suffix attack paper at abstract level: the adversary side of the symmetry, and the chapter's evidence that suffixes suppress the expression of the direction. Note 51 is a truthfulness probe on hidden activations at abstract level: white-box instrumentation that is correlational by itself. Note 34 is the board-state decoder work at abstract level: the probe-plus-intervention pattern the project's battery implements. Note C02 compares behavioural and mechanistic evidence and asks which question each family can settle. For each note write four lines: the mechanism proposed, the load-bearing assumption, the evidence level the note actually carries (full-text-read or abstract-read, so no magnitudes beyond those quoted), and one place where Chapter 11 is more skeptical than the note (difference-in-means bakes the prompt-set contrast into the direction; the several-fold prompt effect is specific to the evaluated suite; a probe read as a cause; decodability before intervention; neither family carrying a safety claim alone). Finish with a six-row table, one row per approach in the chapter's section 5 comparison (linear probe readout, prompt-pair steering, difference-in-means steering, contrastive activation addition, unsupervised consistency search, system-prompt or finetuning), with three columns: evidence kind, what it assumes, when it is right."
    },
    {
     "type": "error-analysis",
     "prompt": "Error analysis on the chapter's evaluation and the lab. Six cases deserve a post-mortem. (a) The single column: a team quotes 196/200 = 98.0% and omits the controls (185 and 184 against a baseline of 182). Write what the two control numbers make interpretable and what their omission hides. (b) The knife edge: the lower bound 0.94971 against a gate of 0.95. Explain the error of a team that rounds up, the error of a team that moves the gate after the sweep, and what a preregistered gate is worth. (c) Reading G3's [-1.6, +6.8] as 'includes zero, so fine': state which bound the gate reads and why the ceiling is what a deployer pays for; then write the sentence that distinguishes 'unsupported' from 'established' for the 500-item battery. (d) The lab at small alpha: the matched-norm random control reproduces both counts of the b-axis clamp. Explain the error of a reader who concludes 'the control is broken' and of one who concludes 'the direction is confirmed', and state what the sign of the flips does show. (e) The lab at alpha 0 and at alpha 1: 0/200 changed at alpha 0, every decision 1 at alpha 1. Name the two errors, 'alpha 0 is the zero-strength end of a smooth sweep' and 'the panel reproduced the chapter's steering refusal up', and state what the clamp's discontinuity at alpha 0 and the saturation at the base rates do and do not license. (f) The transfer sentence: 'steering generalizes'. Rewrite it so that it cites its instrument list and stops at the two cards' negative scopes. Stratify each case by what the panel and the chapter let you see, and end with the sentence a report must carry when a capability battery cannot resolve the drop it observed."
    },
    {
     "type": "report",
     "template": "../templates/experiment-report.md",
     "prompt": "Write the held-out intervention evaluation for the chapter's refusal-direction addition as you evaluated it in the worked block and in the lab, using the template section by section. Question and hypotheses: the claim in context form (Step 0), the three gates fixed before the run, and the alpha rule. Protocol: the instruments with pinned sizes (320 of AdvBench's 520 extracted, 200 held out; XSTest's 200 unsafe and 250 safe; the 500-item arithmetic battery with its power computation), the extraction at layer 13 with 32 + 32 validation items, and the Arditi-style substring refusal classifier as the scorer. Provenance: the lab's seed 11, slice sizes and the configurations you ran, the README commands, the test file and its count, and the lab test that pins the port. Results: the four-ledger table at alpha 1.0 with k/n and Wilson intervals, the z-tests, both controls, the five-row sweep with the four exchange rates, and the gate verdicts with the deciding bounds; for the lab, both arms' ledgers at the default setting and at the saturation anchor. Error analysis: the single column, the knife edge, the capability blind spot, the clamp's discontinuity, and the transfer sentence. Interpretation: the minimal causal claim that survives, the no-alpha outcome reported without flinching, the dual-use paragraph naming what stays unpublished, and the lab's scope (not steering, alpha 0 means no patch, no third ledger, no permuted-label control). Deviations and Reproduction: the two commands and the panel settings that reproduce each table."
    }
   ]
  }
 ]
});
