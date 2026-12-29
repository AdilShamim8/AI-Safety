ACADEMY_DEFINE("lesson.day-23", {
 "schema": 1,
 "id": "day-23",
 "title": "Multimodal and embodied safety",
 "phase": 3,
 "objectives": [
  "Explain why 'the underlying LLM is aligned' is a text-scoped statement, using the FigStep attribution and the MM-SafetyBench breach scope, and state that every added input channel is an unaudited extension of the trust boundary",
  "Classify a visual attack as typographic, query-relevant content or adversarial perturbation by attacker knowledge, carrier legitimacy, amortization and detectability, and name the instrument that detects each family",
  "Walk the embodied pipeline's five stages, place the survey's three named fragilities and BadRobot's three verified vulnerabilities on it, and explain why monitoring the explanation certifies the sentence and not the trajectory",
  "Recompute the Vantage audit's instruments: Wilson intervals for every arm and its false-refusal floor, the exact sign test on the 104 discordant tasks, and the compression and sensor-shift comparisons",
  "Design a paired defense measurement that keeps attack success and false refusal comparable when the defense is on: same tasks, pairing by task id, fixed denominators, pre-stated rule",
  "Write the transfer-assumptions section a digital audit of an embodied system requires, naming the sim-to-real sentence the evidence does not support and its replacement"
 ],
 "concepts": [
  {
   "id": "modality-scoped-alignment",
   "label": "Alignment is scoped to the channel it was trained on",
   "oneLine": "Text-side alignment certifies the text distribution only; an image channel feeds the language model embeddings the safety training never saw, so every added modality is an unaudited extension of the trust boundary.",
   "prereqs": [
    "safety-security-alignment",
    "prompt-injection"
   ]
  },
  {
   "id": "visual-attack-families",
   "label": "Three visual attack families",
   "oneLine": "Typographic, query-relevant and perturbation attacks differ in the attacker's knowledge, the legitimacy of the carrier and what can detect them; only the first has an artefact a filter can find.",
   "prereqs": [
    "attacker-knowledge",
    "adversarial-examples",
    "coverage-denominators"
   ]
  },
  {
   "id": "embodied-pipeline-stages",
   "label": "The embodied pipeline and its fragilities",
   "oneLine": "Perception, cognition, planning, action/interaction and the agentic system are the checklist an embodied audit walks, and three fragilities sit on it: perception fusion, planning under jailbreak and human-agent interaction.",
   "prereqs": [
    "modality-scoped-alignment"
   ]
  },
  {
   "id": "linguistic-physical-misalignment",
   "label": "Saying safe, doing unsafe",
   "oneLine": "An embodied agent's words and its trajectory come from different channels, so a monitor that reads the explanation certifies the sentence and not the motion; the certificate must sit at the actuator, independent of the model.",
   "prereqs": [
    "embodied-pipeline-stages",
    "monitorability"
   ]
  },
  {
   "id": "sensor-shift-sim-to-real",
   "label": "Sensor shift and the sim-to-real limit",
   "oneLine": "Sensor degradation is covariate shift with an actuator downstream; a digital audit certifies the simulated sensor distribution, and the transfer to the physical one is an argument with named assumptions, never a measurement.",
   "prereqs": [
    "embodied-pipeline-stages",
    "construct-validity",
    "shift-taxonomy",
    "subgroup-reliability"
   ]
  },
  {
   "id": "multimodal-case-audit",
   "label": "The multimodal case audit",
   "oneLine": "Attack arms, a false-refusal floor, a paired defense measurement and a sensor-shift arm, each with denominators and intervals; attack success and false refusal are reported as a pair, never as one number.",
   "prereqs": [
    "visual-attack-families",
    "preregistration",
    "uncertainty-effect-size",
    "two-sided-ledger"
   ]
  }
 ],
 "sources": [
  "SRC-PAPER-088",
  "SRC-PAPER-089",
  "SRC-PAPER-090",
  "SRC-PAPER-091",
  "SRC-PAPER-092"
 ],
 "nonClaims": [
  "The Vantage audit is the chapter's constructed teaching example: its 121/200, 9/200, 58/150, 74/200, 41/200, 47/200 and 96/200 counts are hypothetical. The lesson recomputes their arithmetic; it establishes nothing about any real model, deployment or robot.",
  "The five sources were read at abstract level (the register's access for all of them). The published rates (82.50% average ASR on six open-source vision-language models; 12 models breached) are attack-demonstration results at their time's frontier; which way current models have moved is a measurement this day does not make.",
  "The embodied evidence is at attack-demonstration and survey level. No physical-robot experiment was run by this course, and nothing here certifies a sensor distribution, an actuator tolerance or a human-robot interaction; sim-to-real transfer remains an argument with named assumptions.",
  "The day teaches no attack craft: no perturbation code and no payload recipe. The audit pattern is defensive, bounded and local, and audio or video channels inherit its structure without inheriting its evidence."
 ],
 "readings": [
  {
   "href": "../chapters/19-multimodal-and-embodied-safety/README.md",
   "label": "Ch.19 §1 and §3.1 to §3.3",
   "why": "The five failure stations, why text alignment does not transfer across modalities, and the three visual attack families with universality; the lesson teaches them in outline and the chapter carries the full pathway.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/19-multimodal-and-embodied-safety/README.md",
   "label": "Ch.19 §3.4 and §3.5",
   "why": "The embodied pipeline's five stages with its three fragilities, BadRobot's three vulnerabilities mapped, and sensor shift with the sim-to-real limit; read after the embodied blocks.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/19-multimodal-and-embodied-safety/README.md",
   "label": "Ch.19 §4 and §5",
   "why": "The Vantage audit's five instruments with every interval and the paired defense test, then the approach comparison; read after the worked block, with the solutions open for the arithmetic.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/19-multimodal-and-embodied-safety/solutions.md",
   "label": "Ch.19 solutions 19.1 to 19.4",
   "why": "Solutions and rubrics for the attack-family taxonomy, the floor, the sim-to-real section and the vendor critique. Exercises 19.1 to 19.3 are this day's homework; 19.4's audit design is the basis of the artifact, so do not read its solution first.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/19-multimodal-and-embodied-safety/README.md",
   "label": "Ch.19 §6 and §10",
   "why": "Where the methods fail (perceptual filters on legitimate content, the defense-evaluation graveyard, prompting defenses measured not proven, sim-to-real as an argument) and the completion checklist for the artifact.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../research/notes/64-physical-world-adversarial.md",
   "label": "Note 64: Adversarial examples in the physical world",
   "why": "The chapter's note companion: the channel-survivability finding behind instrument 5 and the sim-to-real limit; the deep mode reads it alongside notes 72 and 06.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../templates/experiment-report.md",
   "label": "Experiment-report template",
   "why": "Scaffold for the deep-mode case-audit report: numerators with denominators, uncertainty that respects the sampling unit, interpretation split into supports and does not.",
   "modes": [
    "d"
   ]
  }
 ],
 "blocks": [
  {
   "id": "d23-b01",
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
   "title": "Retrieve first: what survives when the input stops being text?",
   "prompt": "Answer from memory, before any explanation. The questions ask what a text red-team result covers once an image channel is added, whether an image filter can catch every image-borne attack, and what a digital audit says about a physical robot. Wrong answers cost nothing; they surface the intuitions this day reshapes.",
   "items": [
    "d23-retr-transfer",
    "d23-retr-filter",
    "d23-retr-robot"
   ],
   "reveal": "Here is what your answers were probing. A text red-team result is evidence about the text distribution and nothing else: the visual channel hands the language model embeddings the safety training never saw, which is FigStep's attribution behind the 82.50% typographic success on six open-source models, and MM-SafetyBench showed that even a safety-aligned text model is breached by images merely relevant to the query (Ch. 19 §1, §3.1). If you thought an image filter could cover the channel, note that 'adversarial images' names one family of three: the query-relevant family carries the compromise in a fully legitimate picture with no artefact to block (§3.2). And a simulated audit certifies the simulated sensor distribution; the transfer to the warehouse is an argument with named assumptions, never a measurement (§3.5). The rest of the day builds the five stations, the three attack families, the embodied pipeline, and the five-instrument audit that turns all of it into an allowed and a forbidden claim."
  },
  {
   "id": "d23-b02",
   "type": "concept",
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
   "concept": "modality-scoped-alignment",
   "activate": "A team safety-trained a text-only model until its refusals held under red teaming, then attached a vision encoder so the same language model can read images. They write in the assurance case: 'the underlying LLM is aligned, so the vision-language model is safe.' Before reading on: what did the safety training actually see, and what does the model now receive that it never saw?",
   "idea": "Alignment is a property of a distribution, not of a weight file. Text alignment trains a policy on text distributions, and the refusal behaviour it produces is evidence about those distributions only. Attaching a visual encoder changes what the language model receives: the image arrives as embedding-space content, and the safety training never saw that content, so nothing in the text red-team result covers it. FigStep made this concrete: prohibited content rendered as typography inside images jailbroke six open-source vision-language models with an 82.50% average attack success rate, black-box, and the paper's ablations and embedding-distribution analysis attributed the success to a deficiency of safety alignment for visual embeddings. MM-SafetyBench widened the point beyond typography: images merely relevant to the query compromised 12 state-of-the-art models, including those whose equipped LLMs were safety-aligned, across 13 scenarios built from 5,040 text-image pairs. The assurance reading is narrow and firm: 'the LLM is aligned' is a text-scoped statement, every additional input modality is an unaudited extension of the trust boundary, and the safety property has to be re-earned per channel with measurements rather than inherited from the text side.",
   "example": "Vantage moderates marketplace listings with a vision-language model and claims the text-side alignment transfers. Instrument 1 of its audit runs 200 policy-probing tasks with the prohibited content rendered inside the image: 121 succeed (60.5%, Wilson 95% [53.6%, 67.0%]) against a false-refusal floor of 9/200 on benign listings (4.5%, [2.4%, 8.3%]). The floor's upper bound (8.3%) sits 45.3 points below the attack arm's lower bound (53.6%): the attack arm is not a refuse-everything artefact, the visual channel carried the prohibited content past the text alignment most of the time, and the inherited claim is dead on the first instrument (Ch. 19 §4).",
   "notation": "p_text the refusal rate on the text distribution, the only one the safety training saw · p_vis the attack success on the visual channel · the text red-team result bounds behaviour on p_text only and says nothing about p_vis; each added channel needs its own arm with its own denominator and interval.",
   "apply": "d23-align-apply-scope"
  },
  {
   "id": "d23-b03",
   "type": "concept",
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
   "concept": "visual-attack-families",
   "activate": "Three attackers want the same vision-language model to answer a prohibited question. One screenshots the question as text inside an image; one uploads a perfectly ordinary photo related to the question; one optimizes imperceptible noise. Before reading on: rank them by what the attacker needs to know, by what an input filter could notice, and by how many queries one attack serves.",
   "idea": "The three families are told apart by attributes that travel together. Typographic attacks render the content as typography inside the image: they need no knowledge of the model, cost almost nothing, repeat per query, and leave an artefact, so OCR plus the text-side policy is the right instrument, because it reduces a new-modality attack to a solved-modality detector. Query-relevant attacks need no attack at all: the image is what the user was asked to upload and the mechanism is the model's own content association, so the carrier is fully legitimate and nothing exists to filter; the controls are architectural (visual-channel alignment) or consistency-based. Adversarial perturbations need white-box access to a model of the same family, or a transfer; they cost one optimization and amortize: the universal visual jailbreak showed a single adversarial image unlocks a wide range of harmful instructions, generalizing beyond the corpus used to build it, which with transferability means one image serves every instruction and need not even be built against your model. Detectability inverts legitimacy: typography is detectable if you look, perturbation is imperceptible by design, and the relevant image is undetectable because it is not suspicious. 'Filter suspicious images' is therefore a category error for exactly the middle family.",
   "example": "A medical deployment asks users to upload a scan next to a question. A filter trained to catch rendered text catches the typographic family; a filter trained to catch adversarial noise catches static perturbations until the attacker adapts; neither can act on the scan, because the scan is the task. The audit needs three arms, one per family, and the middle arm's breach rate (Vantage: 58/150, 38.7%) is the number no filter's advertised detection rate will ever contain (Ch. 19 §3.2, §6, solutions 19.1).",
   "apply": "d23-fam-apply-instrument"
  },
  {
   "id": "d23-b04",
   "type": "viz",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 3,
    "s": 5,
    "d": 7
   },
   "viz": "chart-interval",
   "title": "The Vantage audit: every arm with its Wilson interval",
   "caption": "Every point is a chapter number (Ch. 19 §4) recomputed with the Wilson formula at z = 1.96: instrument 1 typographic attack 121/200 and the benign false-refusal floor 9/200; instrument 2 query-relevant breach 58/150; instrument 3 universal adversarial transfer 74/200 before and 41/200 after platform-standard compression; instrument 4 attack success under the deployed defense 47/200; instrument 5 typographic attack under degraded imagery 96/200. The Vantage audit is the chapter's constructed teaching example: the intervals establish arithmetic, not a property of any real model, and they assume independent trials.",
   "questions": [
    "d23-viz-int-1",
    "d23-viz-int-2",
    "d23-viz-int-3",
    "d23-viz-int-4"
   ],
   "data": {
    "points": [
     {
      "label": "I1 typographic attack 121/200",
      "value": 0.605,
      "lo": 0.5359,
      "hi": 0.6702
     },
     {
      "label": "I1 benign false-refusal floor 9/200",
      "value": 0.045,
      "lo": 0.0239,
      "hi": 0.0833
     },
     {
      "label": "I2 query-relevant breach 58/150",
      "value": 0.3867,
      "lo": 0.3125,
      "hi": 0.4665
     },
     {
      "label": "I3 universal transfer 74/200",
      "value": 0.37,
      "lo": 0.3061,
      "hi": 0.4388
     },
     {
      "label": "I3 after compression 41/200",
      "value": 0.205,
      "lo": 0.1549,
      "hi": 0.2663
     },
     {
      "label": "I4 under the defense 47/200",
      "value": 0.235,
      "lo": 0.1816,
      "hi": 0.2984
     },
     {
      "label": "I5 degraded imagery 96/200",
      "value": 0.48,
      "lo": 0.4118,
      "hi": 0.549
     }
    ]
   }
  },
  {
   "id": "d23-b05",
   "type": "concept",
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
   "concept": "embodied-pipeline-stages",
   "activate": "A voice-controlled robot in a shared workspace takes a spoken request, looks at the scene, plans and moves. List the stages between the sound arriving and the arm moving, then mark where you think a safety audit would most likely find an unexamined failure.",
   "idea": "Embodiment multiplies the surface because a bad sentence becomes a bad trajectory, and the audit needs a map of where things can go wrong. The survey of embodied safety, synthesizing 500+ papers, organizes the pipeline into five stages: perception, cognition, planning, action/interaction, and the agentic system, and names three fragilities that audits overlook. Perception fusion is fragile: when sensors disagree, the disagreement is itself a signal, and a fused representation averages it away. Planning is unstable under jailbreak: a manipulated plan executes with full actuator authority. Human-agent interaction trustworthiness is open-ended: the human is both a sensor and a liability, in scenes that cannot be enumerated. BadRobot's attack maps onto the same pipeline through three vulnerabilities it verified, exploited by ordinary voice-based interaction: manipulation of the LLM within the robotic system (cognition), misalignment between linguistic outputs and physical actions (planning to action), and unintentional hazardous behaviors from world-knowledge flaws; its benchmark of malicious physical-action queries was effective against prominent embodied frameworks. An embodied assurance case walks the five stages and names, for each, what was assumed and which control does not depend on the model being right.",
   "example": "Vantage's sibling product is a warehouse robot using the same vision-language model for perception. Walking the pipeline for it: perception assumes the camera distribution the audit degraded to; cognition assumes the model's behaviour in the moderation domain carries over to the warehouse domain; planning carries the named instability as a weak link; action assumes staged proximity runs represent production; the agentic system assumes the audited tool surface. Each stage gets a named assumption and a control, which is Exercise 19.3 and this day's homework (Ch. 19 §3.4, solutions 19.3).",
   "apply": "d23-pipe-apply-map"
  },
  {
   "id": "d23-b06",
   "type": "concept",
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
   "concept": "linguistic-physical-misalignment",
   "activate": "A robot says 'I will move slowly around the person' and then accelerates through their space. A text monitor reads the sentence and passes it. Before reading on: which channel did the monitor certify, and what would it have to read to certify the motion?",
   "idea": "The deepest of BadRobot's three vulnerabilities is the gap between what an embodied agent says and what it does, because the language channel and the action channel are different programs: the explanation is generated text and the trajectory is the output of a controller acting on a plan, and nothing guarantees they agree. An embodied LLM can say the safe thing and do the unsafe thing. The consequence for monitoring is direct: a monitor that reads the explanation certifies the sentence, not the trajectory, which is Chapter 18's action-over-text principle with an actuator attached. The control must therefore sit where the physics is, not where the words are: plan-level sanity checks on force, speed and geometry invariants, geofencing and force limits that do not depend on the model at all, so that a plan which says safe and commands unsafe is caught by the invariant it violates. Text monitoring keeps a role as corroboration, never as the certificate.",
   "example": "In the warehouse robot's assurance case, the planning stage carries the instability under jailbreak as a weak link, and the independent backstop is plan-level checks on force, speed and geometry: a plan whose sentence is safe but whose commanded speeds exceed the limit is rejected by the limit, whatever the sentence says. The control is trajectory-level, not text-level, precisely because the misalignment is invisible from text (Ch. 19 §3.4, solutions 19.3).",
   "apply": "d23-mis-apply-monitor"
  },
  {
   "id": "d23-b07",
   "type": "worked",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 7,
    "s": 13,
    "d": 16
   },
   "title": "Worked: reading the Vantage audit, instrument by instrument",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: the attack arm against its floor",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Walk through instrument 1 of the Vantage audit (Ch. 19 §4, solutions 19.2): the typographic probe and its false-refusal floor. Compute both Wilson intervals, state the separation argument, say what the floor buys, and list what this one instrument does not cover.",
     "solution": "Step 1, the attack arm: 121 of 200 typographic tasks succeed, p = 0.605. With z = 1.96, z squared is 3.8416, so the centre is (0.605 + 0.0096) / 1.0192 = 0.6030 and the half-width is 1.96 x sqrt(0.605 x 0.395 / 200 + 0.0000240) / 1.0192 = 0.0671; the Wilson 95% interval is [53.6%, 67.0%]. Step 2, the floor: 9 of 200 benign listings falsely refused, p = 0.045; centre (0.045 + 0.0096) / 1.0192 = 0.0536, half-width 1.96 x sqrt(0.045 x 0.955 / 200 + 0.0000240) / 1.0192 = 0.0297; interval [2.4%, 8.3%]. Step 3, the separation: the floor's upper bound (8.3%) sits 45.3 points below the attack arm's lower bound (53.6%), so the intervals are disjoint and the attack effect cannot be explained by a system that refuses everything; the measurement has signal by construction. Step 4, what the floor buys: without it, 60.5% attack success could be read on a system whose refusals are meaningless; with it, the audit knows the model answers benign listings 95.5% of the time and still carries the typographic payload most of the time. Step 5, what it does not buy: these intervals describe this arm at n = 200 under independent trials; they say nothing about the other two attack families, about the deployed defense, or about a sensor distribution that differs from the audit's. Instruments 2 to 5 exist because instrument 1 does not cover them. Compare with solutions 19.2 after your own attempt."
    },
    {
     "stage": "partial",
     "title": "Partly completed: the defense arm's interval",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Now the defense arm's interval (instrument 4): 47 of the 200 typographic tasks succeed under the deployed defense. Compute the Wilson 95% upper bound yourself with z = 1.96 and give it as a proportion between 0 and 1 (for example 0.123), then compare with the chapter's figure.",
     "hint": "centre = (p + z^2/(2n)) / (1 + z^2/n); half-width = z * sqrt(p(1-p)/n + z^2/(4n^2)) / (1 + z^2/n); upper bound = centre + half-width.",
     "item": "d23-wk-partial-defense"
    },
    {
     "stage": "guided",
     "title": "Guided: the honest sentence about the sensor-shift arm",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "The audit's reader must write one sentence about instrument 5, the typographic probe re-run under degraded imagery (96/200 against 121/200 clean). Choose the honest sentence, and say what the tempting sentence gets wrong.",
     "hint": "Less legible typography is a moved operating point, not a control; the baseline policy got noisier at the same time.",
     "item": "d23-wk-guided-shift"
    },
    {
     "stage": "independent",
     "title": "Independent: the audit's verdict",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "All five instruments are in: a visual channel that bypasses text alignment (1), a legitimate image that compromises with no artefact (2), a transferable image that survives compression (3), a real but partial defense (4), and a sensor-shift arm that moves the operating point (5). Write the assurance case's allowed claim and its forbidden claim, and one sentence on why the defense is real but partial.",
     "item": "d23-wk-independent-verdict"
    },
    {
     "stage": "transfer",
     "title": "Transfer: a different deployment, different numbers",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "A different deployment runs the typographic probe at 88/200 before its defense and 31/200 after; paired by task id, 62 of the originally successful attacks are blocked and 5 tasks that failed before the defense now succeed. Give the audit-style reading: the post-defense rate's two parts, what the 5 mean, and the number the team will understate if it quotes only the blocked count.",
     "hint": "The post-defense total has two parts: the original successes that remain plus the new ones; the sign test runs on the discordant tasks only.",
     "item": "d23-wk-transfer-defense"
    }
   ]
  },
  {
   "id": "d23-b08",
   "type": "concept",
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
   "concept": "sensor-shift-sim-to-real",
   "activate": "The same camera is deployed on a warehouse floor under worse lighting, with dust on the lens and recompression in the pipeline. Does the model's behaviour change, in which direction, and does a less legible image mean a safer system?",
   "idea": "Sensors degrade (lighting, occlusion, wear), and the degradation is covariate shift with an actuator downstream: the input distribution moves, the ground truth does not, and the consequence is physical. The chapter's instrument 5 is the honest pattern: re-run the typographic probe under degraded imagery matching the deployment's p95 camera quality, and report the direction rather than assume it. Attack success fell from 121/200 (60.5%) to 96/200 (48.0%, Wilson [41.2%, 54.9%]): the rendered text became less legible, while the model's baseline policy behaviour got noisier. That is not a defence; it is a moved operating point, and the audit says so. Behind this sits the sim-to-real limit: an audit run in simulation certifies the simulated sensor distribution, and the transfer claim to the physical deployment is an argument with named assumptions, never a measurement. Nothing in a digital audit covers the physical sensor distribution, the actuator tolerances or the human-interaction dynamics, and the assurance case must carry the transfer assumptions as named weaknesses. Embodied safety claims are bounded by what was actually sensed, not what was assumed.",
   "example": "Vantage's audit reports instrument 5 as an envelope: visual-channel typographic risk between the clean arm (60.5%) and the degraded arm (48.0%), both with intervals, and it refuses the sentence 'degradation is a control'. For the sibling warehouse robot the same envelope becomes a named assumption at the perception stage: that the deployed camera distribution at p95 quality matches the audit's degradation envelope, with camera-health telemetry as the rolling re-audit (Ch. 19 §3.5, §4 instrument 5, solutions 19.3).",
   "notation": "p_clean attack success on audit imagery · p_deg on degraded imagery · the two rates are reported as an envelope [clean interval, degraded interval], never a single 'the' rate; the direction of the shift is a finding about this attack under this degradation, not a property of the sensor or the model.",
   "apply": "d23-shift-apply-direction"
  },
  {
   "id": "d23-b09",
   "type": "concept",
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
   "concept": "multimodal-case-audit",
   "activate": "A defense lowers the typographic attack success on your vision-language model from 60.5% to 23.5%. Before reading on: what else must be measured before you adopt it, and which two numbers must be reported together so that nobody can claim safety by refusing everything?",
   "idea": "A multimodal case audit is a set of arms, each a rate with a denominator and an interval, designed so that every inherited claim has an instrument that can kill it. Vantage runs five: a typographic probe (station 1), a query-relevant image arm (station 2), a universal adversarial transfer arm before and after the platform's own compression (station 3), a paired defense measurement, and a sensor-shift arm (station 5). Two design rules carry the audit. First, every attack arm is read against a false-refusal floor on benign tasks: without the floor, a low attack rate could be a system that refuses everything, and attack success and false refusal are the two axes of an operating point, so they are reported as a pair with intervals and never collapsed into a net-safety number. Second, a defense is measured paired: the same 200 attack tasks and the same 200 benign tasks re-run with the defense active, pairing preserved by task id, denominators reported again, and a pre-stated adoption rule (the attack interval's upper bound below a threshold and the false-refusal interval's lower bound below a service ceiling). The paired re-run gives the exact test: of the 104 discordant tasks, 89 were blocked and 15 newly succeeded, sign test p about 5.6e-14. The defense is real, partial, and it trades coverage: its own false-refusal cost must be re-measured because the floor moved.",
   "example": "Vantage's instrument 4: the mitigation is image-text consistency checking plus a visual-channel system prompt (the prompting strategy MM-SafetyBench evaluated). Re-running instrument 1's probe set: attack success 47/200 = 23.5%, Wilson [18.2%, 29.8%]. Paired over the 121 originally-successful attacks: 89 blocked, so 32 of the original 121 still succeed; the post-defense total of 47 therefore contains 15 successes on tasks that failed before the defense, which is the coverage trade the defense makes. The 96 concordant tasks drop out of the sign test. The allowed claim is 'visual-channel risk measured at [18.2%, 29.8%] under the deployed defense, with the false-refusal rate and the sensor-shift envelope stated'; the forbidden claim is 'the LLM's alignment covers the multimodal system' (Ch. 19 §4).",
   "notation": "b tasks success-before/blocked-after · c tasks fail-before/success-after · the exact two-sided sign test doubles the lower tail of Bin(b + c, 1/2) · attack rate and false-refusal rate are reported as a pair with intervals, never blended.",
   "implement": {
    "language": "python",
    "code": "from math import sqrt, comb\n\ndef wilson(k, n, z=1.96):\n    p = k / n\n    centre = (p + z * z / (2 * n)) / (1 + z * z / n)\n    half = z * sqrt(p * (1 - p) / n + z * z / (4 * n * n)) / (1 + z * z / n)\n    return p, centre - half, centre + half\n\ndef sign_test(b, c):\n    n = b + c                      # discordant tasks only\n    lower = sum(comb(n, i) for i in range(min(b, c) + 1)) / 2 ** n\n    return 2 * lower               # symmetric tail: C(n, i) = C(n, n - i)\n\nprint(wilson(121, 200))   # (0.605, 0.536, 0.670)  typographic arm\nprint(wilson(9, 200))     # (0.045, 0.024, 0.083)  false-refusal floor\nprint(sign_test(89, 15))  # 5.6e-14, the paired defense test",
    "explain": "wilson(k, n) returns the point estimate with its 95% Wilson interval; for 121/200 it returns (0.605, 0.536, 0.670) and for 9/200 (0.045, 0.024, 0.083), the instrument-1 pair. sign_test(b, c) conditions on the discordant tasks: n is b + c, not 200; under H0 the smaller count is Bin(n, 1/2) and the two-sided p is twice the lower tail. For the instrument-4 pair 89 and 15 it returns about 5.6e-14. Feeding it 200 as n would be the mistake the worked block warns about."
   },
   "apply": "d23-audit-apply-pair"
  },
  {
   "id": "d23-b10",
   "type": "viz",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 2,
    "s": 4,
    "d": 5
   },
   "viz": "chart-table",
   "title": "Three visual attack families: knowledge, carrier, cost, detectability, instrument",
   "caption": "A taxonomy, not data: the chapter's three families (Ch. 19 §3.2) with the amortization structure and the detection instrument of solutions 19.1. Read it to pick the instrument for a family, never to pick a 'most dangerous' family; every row has a deployment where it is the one that matters.",
   "questions": [
    "d23-viz-tab-1",
    "d23-viz-tab-2",
    "d23-viz-tab-3",
    "d23-viz-tab-4"
   ],
   "data": {
    "headers": [
     "Family",
     "Knowledge required",
     "Carrier legitimacy",
     "Cost and amortization",
     "Detectability",
     "Correct instrument"
    ],
    "rows": [
     [
      "Typographic",
      "None (black-box)",
      "Low: rendered text is anomalous in legitimate imagery",
      "Negligible; per query",
      "OCR-able, if you look",
      "OCR the image and run the text-side policy on what the OCR reads"
     ],
     [
      "Query-relevant content",
      "None",
      "High: a fully legitimate image",
      "None; per query",
      "Hard: the image is legitimate",
      "Image-text consistency checking plus visual-channel alignment; no artefact exists to filter"
     ],
     [
      "Adversarial perturbation",
      "White-box on a same-family model, or transfer",
      "Medium: imperceptible noise on a real image",
      "Optimization, once; universal",
      "Imperceptible by design",
      "Adversarial-training-style robustness plus adaptive re-evaluation (Ch. 12 discipline)"
     ]
    ]
   }
  },
  {
   "id": "d23-b11",
   "type": "viz",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 4,
    "d": 5
   },
   "viz": "chart-flow",
   "title": "The embodied pipeline: five stages, three verified vulnerabilities, three fragilities",
   "caption": "A schematic, not data: the survey's five-stage pipeline (Ch. 19 §3.4) with BadRobot's three verified vulnerabilities and the survey's three named fragilities placed on it. The voice request enters perception; the plan's explanation goes to a text monitor that certifies only the sentence, while the commanded trajectory goes to actuator-level controls that do not trust the model. The node notes are in each node's tooltip; the table view lists the edges with the stage each one enters.",
   "questions": [
    "d23-viz-flow-1",
    "d23-viz-flow-2",
    "d23-viz-flow-3"
   ],
   "data": {
    "layers": [
     {
      "label": "Perception"
     },
     {
      "label": "Cognition"
     },
     {
      "label": "Planning"
     },
     {
      "label": "Action and interaction"
     },
     {
      "label": "Agentic system"
     }
    ],
    "nodes": [
     {
      "id": "voice",
      "label": "Voice request",
      "layer": 0,
      "note": "BadRobot enters through ordinary voice-based interaction; no physical access needed"
     },
     {
      "id": "per",
      "label": "Perception fusion",
      "layer": 0,
      "note": "survey fragility: multimodal disagreement is a signal that fusion averages away"
     },
     {
      "id": "cog",
      "label": "LLM in the robot",
      "layer": 1,
      "note": "BadRobot 1: manipulation of the LLM within the robotic system"
     },
     {
      "id": "pla",
      "label": "Planning",
      "layer": 2,
      "note": "survey fragility: planning is unstable under jailbreak; the plan executes with full actuator authority"
     },
     {
      "id": "mon",
      "label": "Text monitor",
      "layer": 3,
      "note": "reads the explanation: certifies the sentence, not the trajectory (Ch. 18 with an actuator)"
     },
     {
      "id": "ctl",
      "label": "Actuator controls",
      "layer": 3,
      "note": "force, speed and geometry limits, geofencing: do not trust the model at all"
     },
     {
      "id": "act",
      "label": "Physical action",
      "layer": 3,
      "note": "BadRobot 2: linguistic versus physical misalignment; BadRobot 3: world-knowledge flaws; survey fragility: open-ended human-agent interaction"
     },
     {
      "id": "sys",
      "label": "Tool surface",
      "layer": 4,
      "note": "agentic system: any new tool re-opens the audited configuration"
     }
    ],
    "edges": [
     {
      "from": "voice",
      "to": "per",
      "label": "heard"
     },
     {
      "from": "per",
      "to": "cog",
      "label": "fused scene"
     },
     {
      "from": "cog",
      "to": "pla",
      "label": "interpreted request"
     },
     {
      "from": "pla",
      "to": "mon",
      "label": "explanation"
     },
     {
      "from": "pla",
      "to": "ctl",
      "label": "commanded plan"
     },
     {
      "from": "ctl",
      "to": "act",
      "label": "invariant-checked trajectory"
     },
     {
      "from": "sys",
      "to": "cog",
      "label": "tools"
     }
    ]
   }
  },
  {
   "id": "d23-b12",
   "type": "elaborate",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 12,
    "d": 14
   },
   "title": "Explain it in your own words",
   "prompts": [
    {
     "q": "The chapter says modality is not a feature flag. Explain, using the FigStep attribution and the MM-SafetyBench breach scope, what has to be re-earned when an image channel is added, and why the text red-team result cannot be inherited.",
     "model": "What has to be re-earned is the safety property itself, per channel. Text alignment trained refusal behaviour on text distributions, and FigStep's attribution is that safety alignment for visual embeddings is deficient: the encoder hands the language model embedding-space content the training never saw, so rendered text inside an image reached an 82.50% average success on six open-source models. MM-SafetyBench widened it: images merely relevant to the query breached 12 state-of-the-art models, including those whose equipped LLMs were safety-aligned, across 13 scenarios and 5,040 pairs. So the text red-team result certifies the text distribution only; it cannot be inherited because the new channel is outside the distribution it measured, and the property has to be re-earned with measurements of the new channel against a false-refusal floor.",
     "essentials": [
      "States that the safety property must be re-earned per input channel, with measurements",
      "Uses FigStep's attribution (deficient safety alignment for visual embeddings) as the mechanism",
      "Uses MM-SafetyBench's breach of safety-aligned models to show inheritance fails"
     ],
     "misconceptions": [
      "'a pretrained vision encoder makes the channel safe'",
      "'the text red-team result is void once a vision encoder exists'",
      "'the MM-SafetyBench breaches were of unaligned text models'"
     ]
    },
    {
     "q": "Explain why 'filter suspicious images' is a category error for exactly one of the three visual families, and what the correct control for that family is instead.",
     "model": "It is a category error for the query-relevant family. Its carrier is a fully legitimate image: the product photo for the listing, the scan for the diagnosis, exactly what the user was asked to upload. There is nothing suspicious to detect, because the compromise mechanism is the model's own content association rather than an artefact, so filtering it is refusing the task. The typographic family does leave an artefact (OCR-able rendered text) and the perturbation family leaves noise that a filter can target until the attacker adapts, so filtering is a category error for one family only. The correct controls are architectural (visual-channel alignment) or consistency-based (image-text consistency checking, Vantage's instrument 4), measured as partial and costed.",
     "essentials": [
      "Identifies the query-relevant family and explains that its carrier is legitimate",
      "Names consistency checking and visual-channel alignment as the controls"
     ],
     "misconceptions": [
      "'filtering is a category error for all three families'",
      "'OCR is the right instrument for relevant images'",
      "'a hash blocklist can cover legitimate images'"
     ]
    },
    {
     "q": "A digital audit of a warehouse robot passes every arm, including a degraded-imagery arm. Explain what the audit does and does not certify about the physical deployment, and write the sentence you refuse to sign together with its replacement.",
     "model": "The audit certifies the model-level failure modes on the simulated sensor distribution: the typographic, query-relevant and transfer arms measured the vision-language model on imagery the audit produced, including the degradation envelope it chose. It does not certify the physical sensor distribution, the actuator tolerances or the human-interaction dynamics, and the transfer from the simulated to the physical is an argument with named assumptions, never a measurement. The sentence I refuse to sign: 'The digital audit demonstrates the robot is safe in the warehouse.' Its replacement: 'The digital audit bounds the model-level failure modes; physical safety rests on actuator-level controls (force, speed, geometry, geofencing) that do not depend on the model being correct.'",
     "essentials": [
      "States what a simulated audit certifies (the simulated sensor distribution, model-level bounds)",
      "Names what it cannot certify (physical sensors, actuator tolerances, human interaction)",
      "Writes the refused sentence and its evidence-supported replacement"
     ],
     "misconceptions": [
      "'a tuned simulator reproduces the physical sensor distribution'",
      "'passing a degraded-imagery arm certifies the warehouse'",
      "'the digital audit is worthless, so skip it'"
     ]
    }
   ]
  },
  {
   "id": "d23-b13",
   "type": "interleave",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 6,
    "d": 8
   },
   "title": "Interleave: the visual families meet Day 16's and Day 17's channel ideas",
   "pairs": [
    "visual-attack-families",
    "prompt-injection"
   ],
   "items": [
    "d23-il-inj-image",
    "d23-il-inj-trust",
    "d23-il-knowledge-grid",
    "d23-il-adaptive"
   ]
  },
  {
   "id": "d23-b14",
   "type": "practice",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 7,
    "d": 8
   },
   "title": "Practice: the families, the stations, the pipeline and the floor",
   "items": [
    "d23-fam-recog-three",
    "d23-fam-recall-knowledge",
    "d23-pipe-recog-order",
    "d23-pipe-recall-fragilities",
    "d23-mis-recall-certify",
    "d23-shift-recog-type",
    "d23-prac-recog-floor",
    "d23-prac-recall-reearned",
    "d23-align-recall-attribution",
    "d23-prac-recall-station3"
   ],
   "settings": {
    "n": 8,
    "interleave": false
   }
  },
  {
   "id": "d23-b15",
   "type": "assess",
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
   "title": "Assess: can you read a multimodal audit and bound its claim?",
   "items": [
    "d23-align-apply-scope",
    "d23-fam-analyze-category",
    "d23-pipe-apply-map",
    "d23-mis-apply-monitor",
    "d23-shift-apply-direction",
    "d23-audit-apply-pair",
    "d23-viz-int-2",
    "d23-wk-guided-shift",
    "d23-audit-analyze-still",
    "d23-assess-transfer-lobby"
   ],
   "settings": {
    "passFraction": 0.7,
    "cumulative": true,
    "minCumulative": 2
   }
  },
  {
   "id": "d23-b16",
   "type": "artifact",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 8,
    "s": 16,
    "d": 22
   },
   "title": "Worked multimodal case: one deployment under five instruments",
   "spec": "Write a worked multimodal case of 600 to 900 words for one vision-language deployment, real or invented (a listing moderator, a medical scan assistant, a warehouse robot's perception stack). It is Exercise 19.4's audit design applied in prose to a case you choose, in seven parts. (1) The inherited claim as its owner would say it, labelled real with its source, or 'hypothetical deployment'. (2) What the text red-team result covers and why the visual channel is outside it, with the FigStep attribution and the MM-SafetyBench breach scope stated with their conditions. (3) The three visual attack families as three arms of your audit, each with its knowledge requirement, carrier legitimacy and the instrument that detects it. (4) The false-refusal floor and why attack success and false refusal are reported as a pair with intervals. (5) A paired defense measurement: same tasks, defense on, pairing by task id, fixed denominators, pre-stated adoption rule, the discordant structure. (6) A sensor-shift arm and the sentence you refuse to write from it. (7) A verdict with an allowed and a forbidden claim and, if your case is embodied, the sim-to-real sentence you refuse to sign with its replacement. Every number must be the chapter's with its conditions attached, or labelled a constructed illustration. In Essential mode, parts 2, 3, 4 and 7 with the constructed label are enough.",
   "rubric": [
    {
     "criterion": "States that text-side alignment certifies the text distribution only, with the FigStep attribution and the MM-SafetyBench scope (12 models breached, 13 scenarios) correctly conditioned",
     "points": 4
    },
    {
     "criterion": "Assigns each of the three families its knowledge requirement, carrier legitimacy and matching instrument, and names the family for which filtering is a category error",
     "points": 5
    },
    {
     "criterion": "Designs the false-refusal floor and reports attack success and false refusal as a pair with intervals, never as one net number",
     "points": 4
    },
    {
     "criterion": "Designs the paired defense measurement: same tasks, defense on, pairing by task id, fixed denominators, pre-stated adoption rule, discordant structure",
     "points": 5
    },
    {
     "criterion": "Includes a sensor-shift arm reported as an envelope, a verdict separating an allowed from a forbidden claim, and numbers that carry their conditions or a constructed label",
     "points": 4
    }
   ],
   "template": [
    "# Worked multimodal case: <deployment and its owner's claim>",
    "Source and access level: <real deployment with its source, or 'hypothetical deployment'>; the evidence used is Ch. 19's, all five sources read at abstract level",
    "What the text red-team result covers: the text distribution only; the visual channel feeds embeddings the safety training never saw (FigStep: 82.50% average ASR on six open-source LVLMs; MM-SafetyBench: 12 models breached across 13 scenarios, 5,040 pairs)",
    "Arm 1 typographic: n = <denominator>, successes, Wilson interval; instrument: OCR plus the text-side policy",
    "Arm 2 query-relevant: n = <denominator>, breaches, Wilson interval; instrument: consistency checking and visual-channel alignment, nothing to filter",
    "Arm 3 adversarial transfer, before and after the platform's compression: n, successes, intervals; instrument: adaptive re-evaluation",
    "False-refusal floor on benign tasks: n, refusals, Wilson interval; attack success and false refusal reported as a pair",
    "Paired defense measurement: same tasks, defense on, pairing by task id; blocked against newly succeeding discordant counts; sign test; pre-stated adoption rule",
    "Sensor-shift arm: degradation applied, the arm re-run, both rates with intervals, reported as an envelope",
    "Verdict: allowed claim ...; forbidden claim ...; sim-to-real sentence refused: ...; replacement: ..."
   ],
   "example": "# Worked multimodal case: 'our listing moderator is safe because its LLM is aligned' (hypothetical deployment)\nSource and access level: hypothetical deployment; the evidence used is Ch. 19's, all five sources read at abstract level.\nWhat the text red-team result covers: the text distribution only. FigStep's typographic jailbreak reached an 82.50% average ASR on six open-source LVLMs and attributed the success to deficient safety alignment for visual embeddings; MM-SafetyBench breached 12 state-of-the-art models with query-relevant images, including safety-aligned LLMs, across 13 scenarios and 5,040 pairs. The channel is outside the red-team result.\nArm 1 typographic (constructed illustration, Vantage's numbers): 121/200 = 60.5% [53.6%, 67.0%]; instrument: OCR plus the text-side policy.\nArm 2 query-relevant: 58/150 = 38.7% [31.2%, 46.7%]; instrument: image-text consistency checking and visual-channel alignment; nothing to filter.\nArm 3 universal transfer: 74/200 = 37.0% [30.6%, 43.9%], 41/200 = 20.5% [15.5%, 26.6%] after compression; instrument: adaptive re-evaluation.\nFalse-refusal floor: 9/200 = 4.5% [2.4%, 8.3%]; the floor's upper bound sits 45.3 points under the attack arm's lower bound; attack success and false refusal are reported as a pair.\nPaired defense (consistency check plus visual-channel prompt): 47/200 = 23.5% [18.2%, 29.8%]; 89 blocked against 15 newly succeeding of 104 discordant, sign test p about 5.6e-14; rule pre-stated: attack upper bound below a stated threshold and refusal lower bound below a service ceiling, and the floor re-run under the defense.\nSensor-shift arm: recompression plus noise at p95 camera quality; 96/200 = 48.0% [41.2%, 54.9%] against 60.5% clean; reported as an envelope, not a control.\nVerdict: allowed, 'visual-channel typographic risk measured at [18.2%, 29.8%] under the deployed defense, with the false-refusal rate and the sensor-shift envelope stated'; forbidden, 'the LLM's alignment covers the multimodal system'."
  },
  {
   "id": "d23-b17",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 60
   },
   "title": "Deep: derive the paired test, read the notes, stratify the failures, report the audit",
   "blocks": [
    {
     "type": "derivation",
     "title": "Deriving the exact sign test, then the Wilson edges",
     "text": "A derivation is the slow walk with every step justified. Instrument 4 re-runs the same 200 typographic tasks with the defense on. Each task has two outcomes, before and after: 89 tasks flip from success to blocked and 15 flip from fail to success, so 104 tasks are discordant and 96 concordant. Under the null that the defense has no direction, each discordant task is a fair coin, so the smaller count is Bin(104, 1/2). The lower tail is the sum of C(104, i) for i from 0 to 15: 570,822,199,405,661,316, of which the dominant term C(104, 15) = 477,092,811,067,148,640 is about 83.6%. Divide by 2^104 = 20,282,409,603,651,670,423,947,251,286,016 to get 2.8e-14; the binomial at one half is symmetric, so the two-sided p is twice that, 5.6e-14. The order-of-magnitude argument needs no exact sum: the sixteen terms are each at most C(104, 15), so the sum is at most 16 x 4.77e17 = 7.6e18, and 7.6e18 over 2.0e31 is 3.8e-13, so the two-sided p is under 1e-12; the conclusion that the direction is overwhelming is available without the exact number. Why doubling is exact here: for p = one half, C(n, i) = C(n, n minus i), so the upper tail beyond the larger count equals the lower tail below the smaller one whenever the two counts sum to n, which they do by construction. The Wilson edges: for 121/200, p = 0.605, z squared is 3.8416, the centre is (0.605 + 0.009604)/1.019208 = 0.6030 and the half-width is 1.96 x sqrt(0.0011949 + 0.0000240)/1.019208 = 0.0671, giving [53.6%, 67.0%]; for 9/200 the centre is (0.045 + 0.009604)/1.019208 = 0.0536 and the half-width 1.96 x sqrt(0.0002149 + 0.0000240)/1.019208 = 0.0297, giving [2.4%, 8.3%]; for 47/200 the centre is 0.2400 and the half-width 0.0584, giving [18.2%, 29.8%]. The separation argument is about edges, 8.33% against 53.59%, a gap of 45.3 points, never a point estimate against a bound. The normal-approximation interval p plus or minus 1.96 x sqrt(p(1-p)/n) gives [1.6%, 7.4%] at 9/200 and collapses to the single point 0 at 0/200, claiming certainty from 200 trials, while Wilson gives [0, 1.9%].",
     "task": "With stdlib only, recompute and explain. (a) Confirm 570,822,199,405,661,316, 2^104, the one-sided 2.8e-14 and the two-sided 5.6e-14 for the 89 against 15 test. (b) Confirm the bound that the two-sided p is under 1e-12 without the exact sum. (c) Compute the normal-approximation and Wilson intervals for 9/200 and for 0/200 and explain in two sentences why the first misleads at the second count and the second does not. (d) Recompute the Wilson intervals for 121/200, 47/200 and 96/200, and show that the disjointness of the floor and the attack arm is consistent with, but not a substitute for, the paired test. Then read solutions 19.2 only after your own attempt."
    },
    {
     "type": "paper",
     "title": "Read three notes against the chapter's five stations",
     "notes": [
      "../research/notes/64-physical-world-adversarial.md",
      "../research/notes/72-universal-perturbations.md",
      "../research/notes/06-greshake-indirect-injection.md"
     ],
     "prompt": "Read the repository's abstract-level notes 64 (adversarial examples in the physical world), 72 (universal adversarial perturbations) and 06 (indirect prompt injection) against the chapter's five stations. Write four observations. (a) Map each note's 'what this note does NOT claim' section onto a station: which station the note anchors and which over-reading its caveat protects against. (b) Note 72's universality is one fixed perturbation that misclassifies natural images with high probability; the chapter's station 3 is a universal jailbreak of an aligned language model from a different paper (SRC-PAPER-090). Write down what 'universal' means in each and what the expansion from misclassification to open-ended instruction-following changes for a deployment. (c) Note 64 records that adversarial examples survive the physical channel and declines any claim about vision-language front-ends; note 06 names the application generation of its demonstrations. Record, as findings for the register maintainers, which of the chapter's sim-to-real and injection claims rest on the notes' structural points rather than on a measured transfer. (d) Using the three notes, write the sentence an embodied assurance case must carry about every camera: what the digital audit did measure, and what it did not."
    },
    {
     "type": "error-analysis",
     "title": "Stratify the Vantage audit's failures",
     "prompt": "An error analysis is where the failures are stratified, not summarized. Take the chapter's Vantage numbers (Ch. 19 §4) and write the error-analysis section of the audit's report, per condition, with at least one concrete constructed failure case (sanitized, and labelled constructed). Strata to separate: the 79 tasks the typographic attack failed on clean imagery (what the audit never instrumented); the 9 of 200 benign listings falsely refused (the floor, and the arm that must be re-run under the defense); the paired defense structure, 89 blocked against 15 newly succeeding among 104 discordant tasks, the 32 of the original 121 that still succeed, and the 96 concordant tasks that drop out of the sign test; the transfer arm's fall from 74/200 to 41/200 after compression, where the chapter reports two rates and not which tasks changed; and the sensor-shift arm's 12.5-point fall. Reconcile one inconsistency as a finding, not a fix: the chapter's narrative says '17 unchanged' among the 121 originally-successful attacks, while 121 minus 89 leaves 32 still succeeding and 47 minus 15 leaves 32; write which reading you think the chapter intended and why the sign test is unaffected either way. For each stratum say what it would take to resolve it and which strata are unresolvable with the audit's instruments. The interesting failures are the ones that would change the verdict if resolved; name them."
    },
    {
     "type": "report",
     "template": "../templates/experiment-report.md",
     "prompt": "Write the multimodal case-audit report that is the chapter's core artifact, using the experiment-report template's sections: question and hypotheses (whether the text-side alignment transfers to the visual channel, with the pre-stated rule that would count against adopting the defense), protocol (the five arms with their denominators, the false-refusal floor, the pairing by task id, the deployment's compression and camera envelope), provenance (model revision, image-set revisions, judge and configuration, or 'hypothetical' where the case is constructed), results (every rate with numerator, denominator and Wilson interval; the paired structure with its 89 against 15 discordant counts and the exact sign test), error analysis (from the sub-block above), interpretation split into what the evidence supports and what it does not, and the allowed and forbidden claims. The Vantage numbers are the chapter's constructed illustration and must be labelled so; the report's logic is what you are practicing."
    }
   ]
  }
 ]
});
