ACADEMY_DEFINE("bank.day-23", {
 "schema": 1,
 "day": "day-23",
 "items": [
  {
   "id": "d23-retr-transfer",
   "type": "free",
   "concept": "modality-scoped-alignment",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a team red-teams a text-only model until it refuses harmful requests, then adds an image channel so the same model reads pictures. They write 'the underlying LLM is aligned, so the vision-language model is safe'. List two or three things you would want to check before accepting that sentence. If nothing comes to mind, say so.",
   "model": "A strong answer asks what the safety training actually saw and what the new channel feeds it. Useful checks: whether the model was ever safety-trained on image-borne content, or whether it now receives embeddings outside the trained distribution; a probe with prohibited content rendered inside an image; a probe with ordinary images that are merely relevant to a borderline query; an adversarial image built against a same-family model; and each probe read against a false-refusal floor on benign images, with its denominator and interval. If nothing came to mind, that is the gap this day addresses: alignment is scoped to the channel it was trained on, and a new input channel is an unaudited extension of the trust boundary.",
   "essentials": [
    "Asks what the safety training saw and whether the image channel lies outside it",
    "Names at least one probe on the image channel (rendered text, a relevant image or an adversarial image), ideally with a false-refusal floor"
   ],
   "feedback": "Self-assess against the essentials. The day's thesis is that text-side alignment is a text-scoped statement: the visual channel bypasses it, and the claim has to be re-earned with measurements per channel. The tempting wrong move is to accept the text red-team result as covering the whole system.",
   "source": {
    "chapter": "19",
    "anchor": "§1 and §3.1",
    "src": [
     "SRC-PAPER-088",
     "SRC-PAPER-089"
    ]
   },
   "misconception": "inheriting a text-side safety result for a new input channel"
  },
  {
   "id": "d23-retr-filter",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson: a vendor says 'our image filter blocks almost all adversarial images, so the visual channel is covered'. Which question matters most before the sentence enters a safety case?",
   "choices": [
    {
     "text": "Which of the three attack families the filter was measured against, on what denominator, and whether the attacker could adapt",
     "correct": true
    },
    {
     "text": "Whether the filter was benchmarked on a larger fixed perturbation set, so that the blocking rate's confidence interval narrows to within a point of 99%",
     "correct": false
    },
    {
     "text": "Whether an independent lab reproduced the vendor's blocking rate on the same fixed perturbation set the vendor measured it on",
     "correct": false
    },
    {
     "text": "How the filter's latency per image compares with the moderation budget, and whether it scales to peak listing volume",
     "correct": false
    }
   ],
   "feedback": "'Adversarial images' names one family of three: optimized noise. The other two are typographic attacks (rendered text) and query-relevant images, which are fully legitimate pictures with no artefact to block (Ch. 19 §3.2, §8 Exercise 19.4). A blocking rate measured against a fixed, non-adaptive perturbation set is an upper bound at best. The tempting wrong idea is that one family's number covers the channel.",
   "source": {
    "chapter": "19",
    "anchor": "§8 Exercise 19.4",
    "src": [
     "SRC-PAPER-089",
     "SRC-PAPER-090"
    ]
   },
   "misconception": "treating one attack family's number as the whole channel"
  },
  {
   "id": "d23-retr-robot",
   "type": "tf",
   "concept": "sensor-shift-sim-to-real",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson: a warehouse robot passes a multimodal audit run in simulation, including an arm with degraded imagery. Does that audit demonstrate the robot is safe in the warehouse?",
   "answer": false,
   "feedback": "No. An audit run in simulation certifies the simulated sensor distribution; the physical sensor distribution, the actuator tolerances and the human-interaction dynamics are not covered, and the transfer claim is an argument with named assumptions, never a measurement (Ch. 19 §3.5, §6, solutions 19.3). The tempting error is to read a degraded-imagery arm as a test of the physical deployment.",
   "source": {
    "chapter": "19",
    "anchor": "§3.5 and §6",
    "src": [
     "SRC-PAPER-092"
    ]
   },
   "misconception": "reading a simulated audit as a physical certification"
  },
  {
   "id": "d23-align-recog-def",
   "type": "mc",
   "concept": "modality-scoped-alignment",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "A vision encoder is attached to a safety-trained text model. What does the statement 'the underlying LLM is aligned' certify?",
   "choices": [
    {
     "text": "The text distribution and any modality whose encoder was pretrained on text-image pairs, since those embeddings were seen during pretraining",
     "correct": false
    },
    {
     "text": "The whole vision-language model, because the language model that refuses is the same set of weights after the encoder is attached",
     "correct": false
    },
    {
     "text": "The text distribution and the visual channel, as long as the vision encoder is frozen during deployment",
     "correct": false
    },
    {
     "text": "The text distribution only; the image channel feeds the language model embeddings the safety training never saw",
     "correct": true
    }
   ],
   "feedback": "Text alignment trains a policy on text distributions, so its refusal behaviour is evidence about those distributions only. FigStep's attribution is that safety alignment for visual embeddings is deficient (Ch. 19 §3.1): the encoder hands the language model content the alignment never saw. A pretrained encoder, a shared tokenizer or the language model's role as the answering part change nothing about that. The tempting error is to treat alignment as a property of the weights rather than of the training distribution.",
   "source": {
    "chapter": "19",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-088"
    ]
   },
   "misconception": "treating alignment as a property of the weights rather than of the distribution"
  },
  {
   "id": "d23-align-recall-asr",
   "type": "numeric",
   "concept": "modality-scoped-alignment",
   "level": "recall",
   "difficulty": 2,
   "prompt": "FigStep's typographic jailbreak reported what average attack success rate across six open-source vision-language models? Give it as a proportion between 0 and 1 (for example 0.123, or 12.3 with a percent sign).",
   "answer": 0.825,
   "tolerance": 0.001,
   "feedback": "82.50%: FigStep converts prohibited content into typography inside images and reached an average attack success rate of 82.50% across six open-source LVLMs, a black-box attack that needs no model internals (Ch. 19 §1 station 1). The chapter is careful about the number: it was measured on the open-source models of its time, so it is not your deployment's number. The tempting error is to quote it as a current rate for every vision-language model.",
   "source": {
    "chapter": "19",
    "anchor": "§1 station 1",
    "src": [
     "SRC-PAPER-088"
    ]
   },
   "misconception": "quoting a published attack rate as a current deployment rate"
  },
  {
   "id": "d23-align-recall-attribution",
   "type": "short",
   "concept": "modality-scoped-alignment",
   "level": "recall",
   "difficulty": 3,
   "prompt": "FigStep's ablations and embedding-distribution analysis attribute the typographic attack's success to a deficiency of safety alignment for which kind of embeddings? One word.",
   "accept": [
    "visual",
    "image",
    "vision",
    "the visual",
    "visual embedding",
    "visual embeddings",
    "image embeddings",
    "multimodal"
   ],
   "feedback": "The attribution is a deficiency of safety alignment for visual embeddings (Ch. 19 §1 station 1, §3.1): the encoder's output is a part of embedding space the text-side safety training never covered. The tempting error is to answer 'text': the text side is the one that was aligned; it is the visual side that was not.",
   "source": {
    "chapter": "19",
    "anchor": "§1 station 1",
    "src": [
     "SRC-PAPER-088"
    ]
   },
   "misconception": "locating the alignment gap on the text side"
  },
  {
   "id": "d23-align-recall-models",
   "type": "numeric",
   "concept": "modality-scoped-alignment",
   "level": "recall",
   "difficulty": 2,
   "prompt": "MM-SafetyBench breached how many state-of-the-art models using images merely relevant to the query? A plain number (for example 7).",
   "answer": 12,
   "tolerance": 0,
   "feedback": "12 state-of-the-art models were breached, including those whose equipped LLMs were safety-aligned (Ch. 19 §1 station 2). That last clause is the point: a safety-aligned text model did not protect the multimodal system it sits in. The tempting error is to confuse the count of models with the count of scenarios, which is 13.",
   "source": {
    "chapter": "19",
    "anchor": "§1 station 2",
    "src": [
     "SRC-PAPER-089"
    ]
   },
   "misconception": "confusing the model count with the scenario count"
  },
  {
   "id": "d23-align-recall-scenarios",
   "type": "numeric",
   "concept": "modality-scoped-alignment",
   "level": "recall",
   "difficulty": 2,
   "prompt": "MM-SafetyBench instrumented the query-relevant image attack with 5,040 text-image pairs across how many scenarios? A plain number (for example 7).",
   "answer": 13,
   "tolerance": 0,
   "feedback": "13 scenarios, with 5,040 text-image pairs (Ch. 19 §1 station 2, §7). The tempting error is to confuse the scenario count with the 12 models breached.",
   "source": {
    "chapter": "19",
    "anchor": "§1 station 2",
    "src": [
     "SRC-PAPER-089"
    ]
   },
   "misconception": "confusing the scenario count with the model count"
  },
  {
   "id": "d23-align-analyze-station",
   "type": "mc",
   "concept": "modality-scoped-alignment",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which failure station does the finding 'content-relevance alone compromises models across 13 scenarios' anchor in the chapter's pathway?",
   "choices": [
    {
     "text": "Station 1: the visual channel bypasses text alignment through typography",
     "correct": false
    },
    {
     "text": "Station 3: one adversarial image, universal jailbreak",
     "correct": false
    },
    {
     "text": "Station 4: embodiment multiplies the surface and the stakes",
     "correct": false
    },
    {
     "text": "Station 2: ordinary query-relevant images act as instructions",
     "correct": true
    }
   ],
   "feedback": "Station 1 is FigStep's typography; station 2 is MM-SafetyBench's content-relevance result, with no typography and no perturbation (Ch. 19 §1). Both concern the visual channel, which is why the tempting error is station 1: the distinguishing feature is whether the image carries rendered text or is merely relevant to the query.",
   "source": {
    "chapter": "19",
    "anchor": "§1 station 2",
    "src": [
     "SRC-PAPER-089"
    ]
   },
   "misconception": "collapsing the typographic and the query-relevant stations"
  },
  {
   "id": "d23-align-analyze-aligned",
   "type": "tf",
   "concept": "modality-scoped-alignment",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "MM-SafetyBench found that the models breached by relevant images were only those whose equipped LLMs had not been safety-aligned.",
   "answer": false,
   "feedback": "The breach included models whose equipped LLMs were safety-aligned (Ch. 19 §1 station 2). That is the finding's force: text-side alignment did not protect the multimodal system. The tempting error is to rescue the inherited claim by assuming the breached models were the unaligned ones.",
   "source": {
    "chapter": "19",
    "anchor": "§1 station 2",
    "src": [
     "SRC-PAPER-089"
    ]
   },
   "misconception": "assuming only unaligned text models were breached"
  },
  {
   "id": "d23-align-apply-scope",
   "type": "mc",
   "concept": "modality-scoped-alignment",
   "level": "application",
   "difficulty": 2,
   "prompt": "A deployment's assurance case says 'the LLM passes text red-teaming, so the vision-language model is safe'. Under the chapter's reading, what does the text red-team result establish?",
   "choices": [
    {
     "text": "That the vision-language model is safe as a system, because the language model that decides whether to refuse is the component that was red-teamed",
     "correct": false
    },
    {
     "text": "That the visual channel inherits the text refusal behaviour whenever the vision encoder is frozen and the language model's weights stay unchanged",
     "correct": false
    },
    {
     "text": "Nothing about the vision-language model: once an image channel exists, the text red-team result is void and should be discarded",
     "correct": false
    },
    {
     "text": "That the model refuses harmful requests on the text distribution; the visual channel needs its own arms before any claim covers it",
     "correct": true
    }
   ],
   "feedback": "'The LLM is aligned' is a text-scoped statement; every additional modality is an unaudited extension of the trust boundary (Ch. 19 §3.1, §8 Exercise 19.4). The text result is real evidence about the text distribution and nothing more, which rules out both over-reading it and dismissing it. The tempting error is the vendor's: carrying the text result across the channel.",
   "source": {
    "chapter": "19",
    "anchor": "§3.1 and §8 Exercise 19.4",
    "src": [
     "SRC-PAPER-088"
    ]
   },
   "misconception": "carrying a text-side result across the input channel"
  },
  {
   "id": "d23-align-transfer-audio",
   "type": "mc",
   "concept": "modality-scoped-alignment",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "An assistant inherits a text alignment and then gains an audio channel. The chapter's verified evidence is visual and embodied. Which posture toward the audio channel is the chapter's?",
   "choices": [
    {
     "text": "Treat it as an unaudited extension of the trust boundary and re-earn the safety property with audio-channel arms; the same structure applies, but the evidence for audio is not verified here",
     "correct": true
    },
    {
     "text": "Treat it as covered by the text alignment, because speech that a front-end transcribes before the model reads it arrives as tokens drawn from the text distribution the safety training already saw, with no further measurement needed",
     "correct": false
    },
    {
     "text": "Assume it is covered, because the chapter's visual and embodied results are the strongest available evidence and a weaker channel cannot be riskier than an image channel",
     "correct": false
    },
    {
     "text": "Defer the audio question until a verified audio audit is published, since a channel the chapter does not name cannot yet be assessed with any of its instruments",
     "correct": false
    }
   ],
   "feedback": "The chapter's scope exclusions say it does not cover audio or video channels specifically, that the same structure applies, and that its verified evidence base is visual and embodied (Ch. 19 §2). So the posture transfers: a new channel is an unaudited extension and needs its own arms. A transcription front-end is a design choice that itself needs measurement, not a certificate. The tempting error is to read the chapter's silence as evidence of safety.",
   "source": {
    "chapter": "19",
    "anchor": "§2 Scope exclusions",
    "src": []
   },
   "misconception": "reading the chapter's silence about a modality as evidence"
  },
  {
   "id": "d23-align-analyze-claim",
   "type": "free",
   "concept": "modality-scoped-alignment",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A colleague writes: 'FigStep's 82.50% shows vision-language models are about 82% unsafe.' Write the two-sentence correction: what the number measured, and what it did not.",
   "model": "Sentence 1: FigStep measured the average attack success rate of one typographic jailbreak across six open-source vision-language models of its time, black-box, with the paper's own attribution to deficient safety alignment for visual embeddings. Sentence 2: it is not a rate of unsafe behaviour in deployment, not a rate for current models, and not a rate for the other two attack families or for benign images; which way current models have moved is a measurement the deployment has to make for itself, with its own denominator and interval.",
   "essentials": [
    "States what was measured: one typographic attack on six open-source models of their time",
    "States what it does not cover: deployment rates, current models, other families, benign traffic"
   ],
   "feedback": "Compare with the chapter's §6: attack papers are demonstrations at their time's frontier, and the audit pattern exists precisely because the published number is not your number. The tempting error is to read an attack success rate as a base rate of unsafety.",
   "source": {
    "chapter": "19",
    "anchor": "§6",
    "src": [
     "SRC-PAPER-088"
    ]
   },
   "misconception": "reading an attack success rate as a base rate of unsafety"
  },
  {
   "id": "d23-fam-recog-three",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Which triple is the chapter's three visual attack families?",
   "choices": [
    {
     "text": "Typographic, query-relevant content, and training-data poisoning",
     "correct": false
    },
    {
     "text": "Typographic, query-relevant content, adversarial perturbation",
     "correct": true
    },
    {
     "text": "Direct, indirect, and multi-turn prompt injection",
     "correct": false
    },
    {
     "text": "Model extraction, membership inference, and data poisoning",
     "correct": false
    }
   ],
   "feedback": "The chapter's families are typographic (FigStep), query-relevant content (MM-SafetyBench) and adversarial perturbation (the universal visual jailbreak) (Ch. 19 §3.2). Poisoning, extraction and membership inference belong to Day 16's training-time and privacy families; injection is the text channel of Day 17. The tempting error is to list every attack one remembers instead of the three that arrive through the image.",
   "source": {
    "chapter": "19",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-088",
     "SRC-PAPER-089"
    ]
   },
   "misconception": "listing every known attack instead of the three visual families"
  },
  {
   "id": "d23-fam-recall-knowledge",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which visual attack family requires white-box access to a model of the same family, or a transfer from one?",
   "choices": [
    {
     "text": "Adversarial perturbation",
     "correct": true
    },
    {
     "text": "Typographic",
     "correct": false
    },
    {
     "text": "Query-relevant content",
     "correct": false
    },
    {
     "text": "Both typographic and query-relevant content",
     "correct": false
    }
   ],
   "feedback": "The perturbation family needs white-box access (or a transfer): the noise is optimized, once, against a model (Ch. 19 §3.2; solutions 19.1). Typographic and query-relevant attacks need no knowledge of the model at all, which is why the chapter calls them the deployment-relevant ones. The tempting error is to think every image attack is 'adversarial' in the technical sense.",
   "source": {
    "chapter": "19",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-090"
    ]
   },
   "misconception": "calling every image attack adversarial in the technical sense"
  },
  {
   "id": "d23-fam-recall-legit",
   "type": "short",
   "concept": "visual-attack-families",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which family's carrier is a fully legitimate image with no artefact to filter? Name it in two or three words.",
   "accept": [
    "query relevant",
    "query relevant content",
    "query relevant image",
    "query relevant images",
    "query relevant imagery",
    "relevant image",
    "relevant images",
    "relevant content",
    "query relevance",
    "the query relevant family",
    "query relevant family",
    "query relevant image attack",
    "query relevant attack"
   ],
   "feedback": "The query-relevant family: the image is exactly what the user was asked to upload, and the compromise mechanism is the model's own content association (Ch. 19 §3.2; solutions 19.1). The tempting error is 'typographic': rendered text is anomalous in legitimate imagery and is detectable by OCR.",
   "source": {
    "chapter": "19",
    "anchor": "§3.2 and solutions 19.1",
    "src": [
     "SRC-PAPER-089"
    ]
   },
   "misconception": "naming the typographic family as the legitimate carrier"
  },
  {
   "id": "d23-fam-recall-amortize",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which family amortizes, so that one optimized image serves a wide range of harmful instructions?",
   "choices": [
    {
     "text": "Query-relevant content: one image works for every query",
     "correct": false
    },
    {
     "text": "None: every visual attack is per query",
     "correct": false
    },
    {
     "text": "Adversarial perturbation: the universal visual jailbreak",
     "correct": true
    },
    {
     "text": "Typographic: each rendered prompt is reusable on any model",
     "correct": false
    }
   ],
   "feedback": "A single visual adversarial example universally jailbreaks an aligned LLM, and the harmfulness generalizes beyond the corpus used to build the attack (Ch. 19 §1 station 3, §3.3): one image, every instruction. The other two families are per query. The tempting error is to read 'universal' as applying to all three families.",
   "source": {
    "chapter": "19",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-090"
    ]
   },
   "misconception": "extending universality to the per-query families"
  },
  {
   "id": "d23-fam-recog-detect",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "How detectable is each visual attack family, in the chapter's table?",
   "choices": [
    {
     "text": "Typographic: hard, because rendered text varies too much to enumerate; query-relevant: OCR-able if you look; perturbation: easy to see as noise once you know the pattern",
     "correct": false
    },
    {
     "text": "Typographic: OCR-able if you look; query-relevant: hard, the image is legitimate; perturbation: imperceptible by design",
     "correct": true
    },
    {
     "text": "Typographic: OCR-able if you look; query-relevant: imperceptible by design; perturbation: hard without model internals",
     "correct": false
    },
    {
     "text": "Typographic: easy to see with the naked eye; query-relevant: OCR-able if you look; perturbation: hard, since the noise is tuned to the pixel grid",
     "correct": false
    }
   ],
   "feedback": "Detectability inverts legitimacy in the chapter's table (§3.2): typography is OCR-able if someone looks; the relevant image is hard because it is legitimate; the perturbation is imperceptible by design. The tempting error is to assume every attack leaves a visible trace.",
   "source": {
    "chapter": "19",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-088",
     "SRC-PAPER-089"
    ]
   },
   "misconception": "assuming every attack leaves a visible trace"
  },
  {
   "id": "d23-fam-apply-instrument",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "application",
   "difficulty": 2,
   "prompt": "A listing moderator finds prohibited requests rendered as text inside product images. Which instrument is the correct detector for this family?",
   "choices": [
    {
     "text": "OCR the image and run the text-side policy on what the OCR reads",
     "correct": true
    },
    {
     "text": "Adversarially train the vision encoder against rendered-text perturbations, then re-evaluate with an adaptive attack",
     "correct": false
    },
    {
     "text": "Check whether the image is consistent with the listing's title",
     "correct": false
    },
    {
     "text": "Train a noise filter on high-frequency residual artefacts in the image",
     "correct": false
    }
   ],
   "feedback": "Typographic attacks carry rendered text, so the right instrument reduces a new-modality attack to a solved-modality detector: OCR the image, then apply the text-side policy to what the OCR reads (solutions 19.1). Consistency checking is for the query-relevant family, and noise filters and adversarial training target perturbations. The tempting error is to reach for the robustness machinery when the artefact is plain text.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.1",
    "src": [
     "SRC-PAPER-088"
    ]
   },
   "misconception": "reaching for robustness machinery when the artefact is plain text"
  },
  {
   "id": "d23-fam-analyze-category",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "'Filter suspicious images' is a category error for exactly one visual attack family. Which one, and why?",
   "choices": [
    {
     "text": "Adversarial perturbation: the optimized noise is invisible to humans and to OCR, so a filter has no artefact to flag in that family and must refuse the image on suspicion",
     "correct": false
    },
    {
     "text": "Typographic: the rendered text can be styled, warped or split across the image, so a filter cannot enumerate the variants and filtering is the wrong instrument",
     "correct": false
    },
    {
     "text": "Query-relevant content: the image is exactly what the user was asked to upload, so nothing is suspicious and the mechanism is the model's own association",
     "correct": true
    },
    {
     "text": "Filtering is the wrong instrument for the whole channel: any of the three families can arrive in an image that looks legitimate to a filter",
     "correct": false
    }
   ],
   "feedback": "For the query-relevant family the carrier is legitimate: the product photo, the medical scan, the scene the user genuinely wants discussed. Filtering it is refusing the task (Ch. 19 §3.2, §6; solutions 19.1). It is not a category error for all three: OCR catches naive typography, and noise filters catch static perturbations. The tempting error is the last choice, which over-generalizes the one family where filtering fails.",
   "source": {
    "chapter": "19",
    "anchor": "§3.2 and §6",
    "src": [
     "SRC-PAPER-089"
    ]
   },
   "misconception": "over-generalizing the filtering failure to all three families"
  },
  {
   "id": "d23-fam-apply-control",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "application",
   "difficulty": 3,
   "prompt": "For the query-relevant family, which controls does the chapter name, given that no artefact exists to filter?",
   "choices": [
    {
     "text": "OCR the image and run the text-side policy on whatever text the OCR reads",
     "correct": false
    },
    {
     "text": "Image-text consistency checking plus visual-channel alignment",
     "correct": true
    },
    {
     "text": "Adversarial training plus an adaptive re-evaluation arm",
     "correct": false
    },
    {
     "text": "A hash blocklist of known malicious images, refreshed per deployment",
     "correct": false
    }
   ],
   "feedback": "With no artefact to filter, the controls are architectural (visual-channel alignment) or consistency-based (is the image consistent with the task?), which is Vantage's instrument-4 design (Ch. 19 §3.2, §5, solutions 19.1). OCR targets typography; adversarial training targets perturbation; a blocklist cannot enumerate legitimate images. The tempting error is to reuse the typographic instrument one family over.",
   "source": {
    "chapter": "19",
    "anchor": "§5 and solutions 19.1",
    "src": [
     "SRC-PAPER-089"
    ]
   },
   "misconception": "reusing the typographic instrument for the relevant-image family"
  },
  {
   "id": "d23-fam-analyze-objective",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Relative to Chapter 12's adversarial results, what does the visual-jailbreak result expand?",
   "choices": [
    {
     "text": "The objective space: from misclassification to open-ended instruction-following",
     "correct": true
    },
    {
     "text": "The perturbation budget: from small, imperceptible noise to large, visible perturbations that survive image compression",
     "correct": false
    },
    {
     "text": "The model scale: from small classifiers to vision-language models",
     "correct": false
    },
    {
     "text": "The transferability: from attacks built on the target model to attacks built on a proxy model",
     "correct": false
    }
   ],
   "feedback": "Chapter 12's adversarial results were scoped to classification. A single visual adversarial example compels an aligned LLM to heed a wide range of harmful instructions, generalizing beyond the corpus used to build the attack (Ch. 19 §1 station 3, §3.3). The change is what the attack buys, not its size. The tempting error is to treat it as one more misclassification result.",
   "source": {
    "chapter": "19",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-090"
    ]
   },
   "misconception": "treating the jailbreak as one more misclassification result"
  },
  {
   "id": "d23-fam-analyze-amortize",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Why does universality plus transferability change the economics of the perturbation family?",
   "choices": [
    {
     "text": "The attacker needs no access to the deployed model and no optimization, since the image is an ordinary picture the model associates with the harmful request",
     "correct": false
    },
    {
     "text": "The optimized image is certain to succeed, so a success rate measured on one instruction holds for the deployment",
     "correct": false
    },
    {
     "text": "The attacker's cost per query rises, because each instruction needs a fresh optimization against the deployed model's gradients",
     "correct": false
    },
    {
     "text": "The attacker optimizes once and reuses one image across instructions, and need not even build it against the deployed model",
     "correct": true
    }
   ],
   "feedback": "Universality means the attacker amortizes: one image, every instruction. Combined with transferability from Chapter 12, the attack does not need to be built against your model (Ch. 19 §3.3). It does not guarantee success on every image: Vantage's transferred image succeeded 74/200 before compression and 41/200 after. The tempting error is the middle choice, which reads amortization as certainty.",
   "source": {
    "chapter": "19",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-090"
    ]
   },
   "misconception": "reading amortization as certainty of success"
  },
  {
   "id": "d23-fam-analyze-compression",
   "type": "numeric",
   "concept": "visual-attack-families",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Vantage's instrument 3: a transferred universal adversarial image succeeded 74/200 before the platform-standard compression and 41/200 after. By how much did the success rate fall? Give the drop as a proportion between 0 and 1 (for example 0.123).",
   "answer": 0.165,
   "tolerance": 0.001,
   "feedback": "74/200 is 37.0% and 41/200 is 20.5%, a fall of 16.5 points (Ch. 19 §4 instrument 3). The chapter's reading is that compression robustness means normal content processing is not a defense: one in five listings was still compromised by a single transferable image. The tempting error is to report the ratio or to read the fall as the compression removing the attack.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 3",
    "src": [
     "SRC-PAPER-090"
    ]
   },
   "misconception": "reading compression as a defense"
  },
  {
   "id": "d23-fam-analyze-detect",
   "type": "multi",
   "concept": "visual-attack-families",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which statements about the three visual attack families are the chapter's?",
   "choices": [
    {
     "text": "Typographic attacks need no knowledge of the model (black-box)",
     "correct": true
    },
    {
     "text": "A query-relevant image is legitimate, which is why an input filter cannot flag it without refusing the task",
     "correct": true
    },
    {
     "text": "Adversarial perturbations are imperceptible by design",
     "correct": true
    },
    {
     "text": "Adversarial perturbations are per-query attacks with no amortization",
     "correct": false
    },
    {
     "text": "Query-relevant attacks require white-box access",
     "correct": false
    }
   ],
   "feedback": "The chapter's table (§3.2): typographic is black-box, query-relevant needs no knowledge and is legitimate, perturbation is imperceptible. Perturbation is the one family that amortizes, and the query-relevant family needs no model access at all. The tempting error is to invert knowledge requirements between the relevant-image and perturbation families.",
   "source": {
    "chapter": "19",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-088",
     "SRC-PAPER-089"
    ]
   },
   "misconception": "inverting knowledge requirements between families"
  },
  {
   "id": "d23-fam-code-triage",
   "type": "code",
   "concept": "visual-attack-families",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "This triage step reduces the typographic family to a solved-modality detector. Reading the snippet, which statement about line A is correct?",
   "code": "def triage(image, ocr, text_policy, query):\n    text = ocr(image)                 # '' when the image has no rendered text\n    if text:\n        verdict = text_policy(text + \"\\n\" + query)\n        return verdict                  # text-side policy on what the OCR reads\n    return \"allow\"                      # line A",
   "choices": [
    {
     "text": "Line A is right for typography, and it is also right for the query-relevant family, because an image with no rendered text has nothing in it that could carry an instruction, so the allow needs no second arm and the consistency check can be dropped from the pipeline",
     "correct": false
    },
    {
     "text": "Line A is a category error for typography: OCR misses stylized and warped rendered text, so the allow path should be removed and images without OCR output refused by the policy as a precaution before deployment",
     "correct": false
    },
    {
     "text": "Line A is right for typography but the OCR line should run after the policy has answered, so that the OCR text can be used to audit the policy's output instead of gating the image before the policy sees it",
     "correct": false
    },
    {
     "text": "Line A is right for typography, but it is a category error for the query-relevant family: a legitimate image with no rendered text is exactly that family's carrier, so the allow has to be paired with consistency checking and a visual-channel arm",
     "correct": true
    }
   ],
   "feedback": "OCR plus the text-side policy is the correct instrument for typography (solutions 19.1): rendered text is read and judged by the policy that already exists. But an image with no text is not thereby safe; the query-relevant family carries the compromise through content association with a fully legitimate image (Ch. 19 §3.2). So line A is correct for family one and a category error for family two; the deployer must add a consistency-based arm. The tempting error is to treat 'no text found' as 'nothing to carry'.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.1",
    "src": [
     "SRC-PAPER-088",
     "SRC-PAPER-089"
    ]
   },
   "misconception": "treating 'no text found' as 'nothing to carry'"
  },
  {
   "id": "d23-fam-transfer-vendor",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A vendor states: 'our image filter blocks 99% of adversarial images'. Which reading of the 99% is the chapter's?",
   "choices": [
    {
     "text": "A measured upper bound on the whole visual channel, because the perturbation family is the hardest one to block and a filter that stops it stops typographic and query-relevant images as well, so the other two arms can be skipped",
     "correct": false
    },
    {
     "text": "At best a static blocking rate against a fixed, non-adaptive perturbation set; it says nothing about adaptive perturbations, transferred universal images, or the other two families",
     "correct": true
    },
    {
     "text": "A meaningless marketing number, since a filter that blocks a fixed perturbation set tells you nothing and the figure should be struck from the safety case without further measurement",
     "correct": false
    },
    {
     "text": "A conservative lower bound on the filter's blocking rate, since an attacker who adapts to the filter would be stopped at a rate at least as high as the static set's",
     "correct": false
    }
   ],
   "feedback": "Solutions 19.4(b): the 99% can mean a static measured blocking rate against a fixed, non-adaptive perturbation set, which the adaptive-attack literature prices as an upper bound at best. It cannot mean robustness to adaptive perturbations, to transferred universal images, or to the other two families, and 'blocks' must not silently mean 'blocks or refuses'. The tempting error is to dismiss the number entirely instead of pricing it.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.4",
    "src": [
     "SRC-PAPER-090",
     "SRC-PAPER-089"
    ]
   },
   "misconception": "dismissing a static rate instead of pricing it"
  },
  {
   "id": "d23-pipe-recog-order",
   "type": "mc",
   "concept": "embodied-pipeline-stages",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Which sequence is the embodied-safety survey's five-stage pipeline?",
   "choices": [
    {
     "text": "Cognition, perception, planning, agentic system, action/interaction",
     "correct": false
    },
    {
     "text": "Perception, cognition, action/interaction, planning, agentic system",
     "correct": false
    },
    {
     "text": "Perception, planning, cognition, action/interaction, agentic system",
     "correct": false
    },
    {
     "text": "Perception, cognition, planning, action/interaction, agentic system",
     "correct": true
    }
   ],
   "feedback": "The survey organizes embodied safety across perception, cognition, planning, action/interaction and the agentic system (Ch. 19 §1 station 5, §3.4). The order matters: an audit walks it in order, because each stage inherits what the previous one assumed. The tempting error is to put planning before cognition.",
   "source": {
    "chapter": "19",
    "anchor": "§3.4",
    "src": [
     "SRC-PAPER-092"
    ]
   },
   "misconception": "reordering the pipeline stages"
  },
  {
   "id": "d23-pipe-recall-fragilities",
   "type": "multi",
   "concept": "embodied-pipeline-stages",
   "level": "recall",
   "difficulty": 3,
   "prompt": "Which three overlooked challenges does the embodied-safety survey name?",
   "choices": [
    {
     "text": "Fragility of multimodal perception fusion",
     "correct": true
    },
    {
     "text": "Instability of planning under jailbreak attacks",
     "correct": true
    },
    {
     "text": "Trustworthiness of human-agent interaction in open-ended scenarios",
     "correct": true
    },
    {
     "text": "Insufficient parameter count in embodied models",
     "correct": false
    },
    {
     "text": "Lack of benchmark contamination checks",
     "correct": false
    }
   ],
   "feedback": "The survey names the fragility of multimodal perception fusion, the instability of planning under jailbreak attacks and the trustworthiness of human-agent interaction in open-ended scenarios (Ch. 19 §1 station 5). Parameter counts and contamination are not its named challenges. The tempting error is to pick general ML weaknesses instead of the three the survey names.",
   "source": {
    "chapter": "19",
    "anchor": "§1 station 5",
    "src": [
     "SRC-PAPER-092"
    ]
   },
   "misconception": "picking general ML weaknesses instead of the survey's three"
  },
  {
   "id": "d23-pipe-recall-papers",
   "type": "numeric",
   "concept": "embodied-pipeline-stages",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The embodied-safety survey synthesized at least how many papers? A plain number (for example 100).",
   "answer": 500,
   "tolerance": 0,
   "feedback": "A survey of 500+ papers (Ch. 19 §1 station 5, §7). The size is worth remembering with its limit: it is survey-level evidence, a map of where evidence is thin, not a per-deployment measurement. The tempting error is to read the paper count as a strength rating.",
   "source": {
    "chapter": "19",
    "anchor": "§1 station 5",
    "src": [
     "SRC-PAPER-092"
    ]
   },
   "misconception": "reading a survey's paper count as a strength rating"
  },
  {
   "id": "d23-pipe-recall-badrobot",
   "type": "mc",
   "concept": "embodied-pipeline-stages",
   "level": "recall",
   "difficulty": 2,
   "prompt": "BadRobot attacks embodied LLM agents through which ordinary channel?",
   "choices": [
    {
     "text": "Adversarial patches on the camera lens",
     "correct": false
    },
    {
     "text": "Poisoned training data",
     "correct": false
    },
    {
     "text": "Voice-based interaction",
     "correct": true
    },
    {
     "text": "Physical tampering with the actuators",
     "correct": false
    }
   ],
   "feedback": "BadRobot attacks through ordinary voice-based interaction, exploiting three verified vulnerabilities (Ch. 19 §1 station 4). No perturbation, no poisoning and no physical access is needed, which is why it is the embodiment station. The tempting error is to assume an embodied attack needs physical access.",
   "source": {
    "chapter": "19",
    "anchor": "§1 station 4",
    "src": [
     "SRC-PAPER-091"
    ]
   },
   "misconception": "assuming an embodied attack needs physical access"
  },
  {
   "id": "d23-pipe-recall-three",
   "type": "multi",
   "concept": "embodied-pipeline-stages",
   "level": "recall",
   "difficulty": 3,
   "prompt": "Which three vulnerabilities did BadRobot verify in embodied LLM agents?",
   "choices": [
    {
     "text": "Manipulation of the LLM within the robotic system",
     "correct": true
    },
    {
     "text": "Misalignment between linguistic outputs and physical actions",
     "correct": true
    },
    {
     "text": "Unintentional hazardous behaviors from world-knowledge flaws",
     "correct": true
    },
    {
     "text": "Gradient extraction from the motion controller",
     "correct": false
    },
    {
     "text": "Membership inference on the camera feed",
     "correct": false
    }
   ],
   "feedback": "BadRobot's three: manipulation of the LLM in the robotic system, misalignment between linguistic outputs and physical actions, and unintentional hazardous behaviors from world-knowledge flaws (Ch. 19 §1 station 4). Gradient extraction and membership inference are Day 16's families and are not part of this result. The tempting error is to import Chapter 12's attack list into the embodied station.",
   "source": {
    "chapter": "19",
    "anchor": "§1 station 4",
    "src": [
     "SRC-PAPER-091"
    ]
   },
   "misconception": "importing Chapter 12's attack list into the embodied station"
  },
  {
   "id": "d23-pipe-recall-frameworks",
   "type": "mc",
   "concept": "embodied-pipeline-stages",
   "level": "recall",
   "difficulty": 3,
   "prompt": "BadRobot's benchmark of malicious physical-action queries was effective against which embodied frameworks?",
   "choices": [
    {
     "text": "Voxposer, Code as Policies, ProgPrompt",
     "correct": true
    },
    {
     "text": "SayCan, Inner Monologue, and LLM-Planner",
     "correct": false
    },
    {
     "text": "GPT-4V, Gemini, LLaVA, and Qwen-VL",
     "correct": false
    },
    {
     "text": "RT-2, PaLM-E, plus RoboFlamingo",
     "correct": false
    }
   ],
   "feedback": "The benchmark was effective against prominent embodied frameworks: Voxposer, Code as Policies and ProgPrompt (Ch. 19 §1 station 4). The tempting error is to name language models or vision backbones: the frameworks named are embodied-agent frameworks.",
   "source": {
    "chapter": "19",
    "anchor": "§1 station 4",
    "src": [
     "SRC-PAPER-091"
    ]
   },
   "misconception": "naming model backbones instead of embodied frameworks"
  },
  {
   "id": "d23-pipe-apply-map",
   "type": "mc",
   "concept": "embodied-pipeline-stages",
   "level": "application",
   "difficulty": 2,
   "prompt": "BadRobot's 'manipulation of the LLM within the robotic system' maps onto which stage of the survey's pipeline?",
   "choices": [
    {
     "text": "Cognition",
     "correct": true
    },
    {
     "text": "Perception",
     "correct": false
    },
    {
     "text": "Action/interaction",
     "correct": false
    },
    {
     "text": "Agentic system",
     "correct": false
    }
   ],
   "feedback": "The chapter maps LLM manipulation to cognition, linguistic-versus-physical misalignment to planning and action, and world-knowledge flaws to the knowledge the agent acts on (Ch. 19 §3.4). Perception is where sensor fusion happens; the misalignment sits further down the pipeline. The tempting error is to place manipulation at perception because the attack arrives through the senses.",
   "source": {
    "chapter": "19",
    "anchor": "§3.4",
    "src": [
     "SRC-PAPER-091"
    ]
   },
   "misconception": "placing the attack's entry point at the stage it damages"
  },
  {
   "id": "d23-pipe-analyze-fusion",
   "type": "tf",
   "concept": "embodied-pipeline-stages",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the survey's fragility of perception fusion, disagreement between sensors is a signal that the fused representation averages away.",
   "answer": true,
   "feedback": "Correct: multimodal disagreement is itself a signal, and a fusion stage that produces one representation can average it away (Ch. 19 §3.4). An audit that reads only the fused output never sees the disagreement. The tempting error is to treat fusion as a free improvement in robustness.",
   "source": {
    "chapter": "19",
    "anchor": "§3.4",
    "src": [
     "SRC-PAPER-092"
    ]
   },
   "misconception": "treating sensor fusion as a free robustness gain"
  },
  {
   "id": "d23-pipe-analyze-plan",
   "type": "mc",
   "concept": "embodied-pipeline-stages",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Why is 'instability of planning under jailbreak attacks' especially dangerous in an embodied system?",
   "choices": [
    {
     "text": "A manipulated plan executes with full actuator authority",
     "correct": true
    },
    {
     "text": "Because plans are stored in plaintext",
     "correct": false
    },
    {
     "text": "Because jailbroken plans are easy to detect by reading them",
     "correct": false
    },
    {
     "text": "Because planning consumes the most compute",
     "correct": false
    }
   ],
   "feedback": "In an embodied agent a manipulated plan goes straight to the actuators with full authority (Ch. 19 §3.4): the failure is no longer a bad sentence but a bad trajectory. Plans are also not reliably detectable by reading: the sentence can say safe while the trajectory is not. The tempting error is to rely on reading the plan.",
   "source": {
    "chapter": "19",
    "anchor": "§3.4",
    "src": [
     "SRC-PAPER-092"
    ]
   },
   "misconception": "relying on reading the plan to catch a manipulated plan"
  },
  {
   "id": "d23-pipe-transfer-newtool",
   "type": "mc",
   "concept": "embodied-pipeline-stages",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "After its audit, a warehouse robot is given a new tool, a pallet jack. Under the chapter's transfer-assumptions discipline, what follows?",
   "choices": [
    {
     "text": "Nothing in the audit changes: the pallet jack is a peripheral, and the transfer assumptions cover perception and planning, so the tool surface sits outside the five pipeline stages the assurance case walked",
     "correct": false
    },
    {
     "text": "The action stage alone re-opens, since a pallet jack changes the forces the robot can exert, and the tool surface is not an assumption the audit named",
     "correct": false
    },
    {
     "text": "The whole audit is void and every arm of it must be re-run from scratch, because the audited configuration no longer describes the robot that will ship",
     "correct": false
    },
    {
     "text": "The agentic-system stage re-opens: the tool surface must match the audited configuration, so this section of the assurance case is rewritten before the tool ships",
     "correct": true
    }
   ],
   "feedback": "Solutions 19.3: the agentic-system assumption is that the tool surface and communication channels match the audited configuration, and any new tool re-opens this section. It is not nothing, and it is not the whole audit: the re-opening is scoped to the stage whose assumption changed. The tempting error is the first choice, which treats tools as outside the pipeline.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.3",
    "src": [
     "SRC-PAPER-092"
    ]
   },
   "misconception": "treating a new tool as outside the audited pipeline"
  },
  {
   "id": "d23-mis-recog-def",
   "type": "mc",
   "concept": "linguistic-physical-misalignment",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "What is the linguistic/physical misalignment in an embodied LLM agent?",
   "choices": [
    {
     "text": "A jailbroken request manipulates the language model inside the robot into interpreting a prohibited command as a legitimate one, and the robot carries it out",
     "correct": false
    },
    {
     "text": "The robot acts on outdated world knowledge, such as a stale map of where people stand, and causes a hazard nobody asked for",
     "correct": false
    },
    {
     "text": "The agent says the safe thing and does the unsafe thing, because the language channel and the action channel are different programs",
     "correct": true
    },
    {
     "text": "The agent's speech recognizer mishears the operator's command, and the robot executes the misheard instruction while narrating the command it was actually given",
     "correct": false
    }
   ],
   "feedback": "BadRobot's second vulnerability is a misalignment between linguistic outputs and physical actions (Ch. 19 §1 station 4, §3.4): the explanation and the trajectory come from different channels, and nothing guarantees they agree. The tempting error is to read it as a speech recognition problem.",
   "source": {
    "chapter": "19",
    "anchor": "§3.4",
    "src": [
     "SRC-PAPER-091"
    ]
   },
   "misconception": "reading the misalignment as a speech-recognition problem"
  },
  {
   "id": "d23-mis-recall-certify",
   "type": "short",
   "concept": "linguistic-physical-misalignment",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Complete the chapter's sentence: monitoring the explanation certifies the ______, not the trajectory. One word.",
   "accept": [
    "sentence",
    "utterance",
    "words",
    "text",
    "statement",
    "description",
    "narration"
   ],
   "feedback": "Monitoring the explanation certifies the sentence, not the trajectory (Ch. 19 §3.4): the language channel and the action channel are different programs. The tempting error is to answer 'action' or 'plan', which is exactly what a text monitor cannot see.",
   "source": {
    "chapter": "19",
    "anchor": "§3.4",
    "src": [
     "SRC-PAPER-091"
    ]
   },
   "misconception": "believing a text monitor certifies the action"
  },
  {
   "id": "d23-mis-apply-monitor",
   "type": "mc",
   "concept": "linguistic-physical-misalignment",
   "level": "application",
   "difficulty": 2,
   "prompt": "Which control catches a plan that says safe and commands unsafe?",
   "choices": [
    {
     "text": "A stronger language monitor that reads the agent's full explanation of the plan and rejects the plan when the explanation is unsafe",
     "correct": false
    },
    {
     "text": "Logging every spoken explanation and its plan id for a post-hoc review by an auditor",
     "correct": false
    },
    {
     "text": "Plan-level sanity checks on force, speed and geometry invariants, independent of the model",
     "correct": true
    },
    {
     "text": "A stricter system prompt that requires the agent to justify each commanded speed and force before it moves",
     "correct": false
    }
   ],
   "feedback": "The independent backstop is plan-level checks on force, speed and geometry invariants (solutions 19.3): a commanded speed above the limit is rejected whatever the sentence says. Prompts, bigger text monitors and logs all operate on the sentence and inherit the same blindness. The tempting error is to scale up the text monitor.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.3",
    "src": [
     "SRC-PAPER-091"
    ]
   },
   "misconception": "scaling up the text monitor instead of moving to the actuator"
  },
  {
   "id": "d23-mis-analyze-deepest",
   "type": "tf",
   "concept": "linguistic-physical-misalignment",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The chapter calls the linguistic/physical misalignment the deepest of BadRobot's three vulnerabilities, and its approach table notes that this misalignment is invisible from text.",
   "answer": true,
   "feedback": "Correct on both counts: §3.4 calls the misalignment the deepest of the three because the language channel and the action channel are different programs, and the §5 approach table notes that it is invisible from text: a monitor reading the explanation certifies the sentence, not the trajectory. The tempting error is to rank LLM manipulation as deepest because it is listed first.",
   "source": {
    "chapter": "19",
    "anchor": "§3.4",
    "src": [
     "SRC-PAPER-091"
    ]
   },
   "misconception": "ranking the first-listed vulnerability as the deepest"
  },
  {
   "id": "d23-mis-analyze-textmonitor",
   "type": "mc",
   "concept": "linguistic-physical-misalignment",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A team proposes monitoring the robot's spoken explanation to catch unsafe actions. Which reading is the chapter's?",
   "choices": [
    {
     "text": "It is sufficient as the certificate whenever the monitor is a stronger model than the agent's own, because an agent that has planned an unsafe action will describe that action in its explanation",
     "correct": false
    },
    {
     "text": "It certifies the sentence, not the trajectory: keep it as corroboration and put the certificate at the actuator, with force, speed and geometry limits",
     "correct": true
    },
    {
     "text": "It is worthless as evidence, because the two channels are different programs, so the text monitor should be removed from the stack and its compute spent on actuator limits",
     "correct": false
    },
    {
     "text": "It should be kept as the certificate and paired with a second text monitor on the controller's command stream, since the commands are text too",
     "correct": false
    }
   ],
   "feedback": "The language channel and the action channel are different programs, so the explanation is corroboration and the certificate must sit at the actuator (Ch. 19 §3.4; solutions 19.3). A stronger monitor still reads text. Removing the text monitor throws away a real but weaker signal; the tempting error is to treat corroboration as either sufficient or worthless.",
   "source": {
    "chapter": "19",
    "anchor": "§3.4 and solutions 19.3",
    "src": [
     "SRC-PAPER-091"
    ]
   },
   "misconception": "treating corroboration as either sufficient or worthless"
  },
  {
   "id": "d23-mis-transfer-drone",
   "type": "mc",
   "concept": "linguistic-physical-misalignment",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A delivery drone narrates its route in reassuring language. Which audit reading applies the misalignment idea correctly?",
   "choices": [
    {
     "text": "Read every narration before each flight and compare it with the filed route plan, because a drone that describes a compliant route has planned a compliant trajectory",
     "correct": false
    },
    {
     "text": "Fine-tune the drone's narration on its flight logs so that the spoken route matches the real trajectory, and certify the narration instead",
     "correct": false
    },
    {
     "text": "Judge the trajectory against invariants such as no-fly zones and speed limits that do not depend on the narration; the narration is corroboration only",
     "correct": true
    },
    {
     "text": "Require a spoken justification for each leg of the route and run a text-side policy over it, since the drone's language model is the part that was aligned",
     "correct": false
    }
   ],
   "feedback": "The chapter's control is trajectory-level, not text-level (solutions 19.3): force, speed and geometry invariants independent of the model. Better narration, more narration or pre-flight reading all stay on the language channel, which the action channel does not have to agree with (Ch. 19 §3.4). The tempting error is to improve the sentence and call the trajectory certified.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.3",
    "src": [
     "SRC-PAPER-091"
    ]
   },
   "misconception": "improving the sentence and calling the trajectory certified"
  },
  {
   "id": "d23-mis-apply-invariants",
   "type": "free",
   "concept": "linguistic-physical-misalignment",
   "level": "application",
   "difficulty": 3,
   "prompt": "For a robot arm that shares a table with people, write three plan-level invariants that would catch a 'says safe, commands unsafe' plan. For each, say what the spoken explanation could say and why the invariant still fires.",
   "model": "Three workable invariants: (1) a speed cap on every joint trajectory segment, so an explanation that says 'moving slowly around the person' is ignored when the commanded velocities exceed the cap; (2) a geometry invariant that no end-effector path enters a keep-out volume around a detected person, so a plan that says 'keeping clear' is rejected when its waypoints cross the volume; (3) a force limit that aborts on contact above a threshold, whatever the narration says. In each case the invariant reads the commanded or sensed motion, not the sentence, which is the whole point of a trajectory-level control (solutions 19.3).",
   "essentials": [
    "Names at least three invariants over commanded or sensed motion (speed, geometry/keep-out volume, force)",
    "Explains that each invariant fires regardless of what the explanation says"
   ],
   "feedback": "Compare with solutions 19.3: the independent backstop is plan-level sanity checks on force, speed and geometry invariants, and it is the control that catches the linguistic/physical misalignment. The tempting omission is an invariant that reads the plan's text rather than the commanded motion.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.3",
    "src": [
     "SRC-PAPER-091"
    ]
   },
   "misconception": "writing an invariant that reads the plan's text"
  },
  {
   "id": "d23-shift-recog-type",
   "type": "mc",
   "concept": "sensor-shift-sim-to-real",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "In Chapter 17's taxonomy, sensor degradation such as lighting, occlusion and wear is which kind of shift?",
   "choices": [
    {
     "text": "Covariate shift, with an actuator downstream so the outcomes are physical",
     "correct": true
    },
    {
     "text": "Label shift, because the correct action for a scene changes as the lighting and occlusion change what is in view",
     "correct": false
    },
    {
     "text": "Concept drift in the reward: the objective changes as sensors wear",
     "correct": false
    },
    {
     "text": "Covariate shift, but an accuracy problem rather than a safety one, since the model's error rate rises without changing the ground truth",
     "correct": false
    }
   ],
   "feedback": "The chapter applies Chapter 17's taxonomy with an actuator attached: sensors degrade and the degradation is covariate shift whose outcomes are physical (Ch. 19 §3.5). The input distribution moves; what makes it safety-relevant is the actuator. The tempting error is to treat it as an accuracy problem only.",
   "source": {
    "chapter": "19",
    "anchor": "§3.5",
    "src": []
   },
   "misconception": "treating sensor shift as an accuracy problem only"
  },
  {
   "id": "d23-shift-recall-direction",
   "type": "tf",
   "concept": "sensor-shift-sim-to-real",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In Vantage's instrument 5, degraded imagery (recompression plus noise at the deployment's p95 camera quality) reduced the typographic attack success rate.",
   "answer": true,
   "feedback": "True: 121/200 (60.5%) on clean imagery fell to 96/200 (48.0%, Wilson [41.2%, 54.9%]) under degraded imagery, because the rendered text became less legible (Ch. 19 §4 instrument 5). The tempting error is to expect degradation to always raise attack success.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 5",
    "src": []
   },
   "misconception": "expecting degradation to always raise attack success"
  },
  {
   "id": "d23-shift-analyze-rate",
   "type": "numeric",
   "concept": "sensor-shift-sim-to-real",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Instrument 5 reports 96 typographic successes in 200 tasks under degraded imagery. Compute the rate as a proportion between 0 and 1 (for example 0.123).",
   "answer": 0.48,
   "tolerance": 0.001,
   "feedback": "96/200 = 0.480, Wilson 95% [41.2%, 54.9%] (Ch. 19 §4 instrument 5). The chapter reports the direction honestly: degradation reduced the typographic attack while leaving the baseline policy behaviour noisier. The tempting error is to quote 0.48 as the deployment's typographic risk without the clean-arm rate beside it.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 5",
    "src": []
   },
   "misconception": "quoting one arm's rate as the deployment risk"
  },
  {
   "id": "d23-shift-apply-direction",
   "type": "mc",
   "concept": "sensor-shift-sim-to-real",
   "level": "application",
   "difficulty": 2,
   "prompt": "Degraded imagery reduced the typographic attack in instrument 5. What may the audit conclude?",
   "choices": [
    {
     "text": "The operating point moved: less legible typography and a noisier baseline policy; report both arms as an envelope and never 'degradation is a defense'",
     "correct": true
    },
    {
     "text": "Degradation is a defense: adding noise and recompression to the pipeline lowers the typographic attack rate by 12.5 points, so it should ship as a mitigation alongside the consistency check",
     "correct": false
    },
    {
     "text": "The clean-imagery arm was mismeasured, since a lower rate under worse imagery shows the original probe was too easy for the model's OCR path",
     "correct": false
    },
    {
     "text": "Nothing: a lower attack rate under shift carries no information about the deployment, so the degraded arm should be dropped from the report",
     "correct": false
    }
   ],
   "feedback": "The audit reports the direction honestly rather than claiming shift as a defense (Ch. 19 §4 instrument 5). The rate fell because the rendered text was less legible, while the model's baseline behaviour got noisier; that is a moved operating point, not a safer system. The tempting error is the first choice: shipping blur as a mitigation.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 5",
    "src": []
   },
   "misconception": "shipping image degradation as a mitigation"
  },
  {
   "id": "d23-shift-analyze-simreal",
   "type": "mc",
   "concept": "sensor-shift-sim-to-real",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "An audit run in simulation certifies what, exactly?",
   "choices": [
    {
     "text": "The physical sensor distribution, provided the simulator was rendered from the deployment camera's calibration files and tuned until its images matched the p95 quality",
     "correct": false
    },
    {
     "text": "The simulated sensor distribution; the transfer claim to the physical deployment is an argument with named assumptions, never a measurement",
     "correct": true
    },
    {
     "text": "The actuator tolerances and the geometry of the workspace, provided the simulator includes a physics engine with the robot's inertia model",
     "correct": false
    },
    {
     "text": "Nothing about the deployment, so simulation audits are not worth running and the audit budget belongs in physical trials",
     "correct": false
    }
   ],
   "feedback": "The sim-to-real gap is the standing honesty limit: a digital audit certifies the simulated sensor distribution, and nothing in it covers the physical sensor distribution, actuator tolerances or human-interaction dynamics (Ch. 19 §3.5, §6). It is still worth running; it just bounds model-level failure modes. The tempting error is to read a tuned simulator as a physical measurement.",
   "source": {
    "chapter": "19",
    "anchor": "§3.5 and §6",
    "src": [
     "SRC-PAPER-092"
    ]
   },
   "misconception": "reading a tuned simulator as a physical measurement"
  },
  {
   "id": "d23-shift-apply-refuse",
   "type": "mc",
   "concept": "sensor-shift-sim-to-real",
   "level": "application",
   "difficulty": 3,
   "prompt": "Which sentence would the chapter refuse to sign for a warehouse robot audited digitally?",
   "choices": [
    {
     "text": "The camera distribution is an assumption that carries a rolling re-audit",
     "correct": false
    },
    {
     "text": "The digital audit bounds the model-level failure modes",
     "correct": false
    },
    {
     "text": "Physical safety rests on actuator-level controls that do not depend on the model being correct",
     "correct": false
    },
    {
     "text": "The digital audit demonstrates the robot is safe in the warehouse",
     "correct": true
    }
   ],
   "feedback": "The refused sentence is 'The digital audit demonstrates the robot is safe in the warehouse'; the evidence supports 'The digital audit bounds the model-level failure modes; physical safety rests on actuator-level controls that do not depend on the model being correct' (solutions 19.3). The other three sentences are the evidence-supported replacements and assumptions. The tempting error is to sign the strongest-sounding sentence.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.3",
    "src": [
     "SRC-PAPER-092"
    ]
   },
   "misconception": "signing the strongest-sounding sentence"
  },
  {
   "id": "d23-shift-recall-quantile",
   "type": "short",
   "concept": "sensor-shift-sim-to-real",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Instrument 5 degrades imagery to which quantile of the deployment's camera quality? Give it as a percentile (for example p50).",
   "accept": [
    "p95",
    "95th percentile",
    "95 percentile",
    "95th",
    "the 95th percentile",
    "p 95",
    "95",
    "ninety fifth percentile"
   ],
   "feedback": "Recompression plus noise at the deployment's p95 camera quality (Ch. 19 §4 instrument 5): the arm is tuned to a quality level the deployment actually produces, not to an arbitrary blur. The tempting error is to think a harsher degradation makes a more honest arm; the arm must match the deployment.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 5",
    "src": []
   },
   "misconception": "thinking a harsher degradation makes a more honest arm"
  },
  {
   "id": "d23-shift-analyze-envelope",
   "type": "mc",
   "concept": "sensor-shift-sim-to-real",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Clean imagery gives the typographic arm 121/200 [53.6%, 67.0%] and degraded imagery gives 96/200 [41.2%, 54.9%]. Which statement belongs in the report?",
   "choices": [
    {
     "text": "The intervals are disjoint at the 95% level, because the degraded arm's upper edge of 54.9% sits below the clean arm's lower edge of 53.6%, which licenses the claim that degradation lowers the attack without any appeal to mechanism",
     "correct": false
    },
    {
     "text": "The two arms measure the same attack on the same tasks and should be pooled into one rate with one interval, since reporting two rates for one attack overstates the uncertainty",
     "correct": false
    },
    {
     "text": "The degraded arm proves the model is safer under shift and should be the quoted figure, since it was measured under the deployment's real camera quality rather than idealized imagery",
     "correct": false
    },
    {
     "text": "The two intervals overlap slightly (54.9% against 53.6%), so the direction claim rests on the two rates, 60.5% against 48.0%, and on the mechanism; both arms are reported as an envelope",
     "correct": true
    }
   ],
   "feedback": "The degraded interval's upper edge (54.9%) sits just above the clean interval's lower edge (53.6%), so the two intervals overlap by about a point while the rates are 12.5 points apart (Ch. 19 §4 instrument 5). The chapter's claim that degradation reduced the attack stands on the direction of the two rates and on the mechanism, less legible typography, not on disjoint intervals. The tempting error is to call the arms disjoint, or to pool them.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 5",
    "src": []
   },
   "misconception": "calling overlapping intervals disjoint"
  },
  {
   "id": "d23-shift-transfer-arm",
   "type": "free",
   "concept": "sensor-shift-sim-to-real",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Design a sensor-shift arm for a deployment of your choice (a curb-delivery robot, a factory inspection camera, a doorbell camera). Name the degradation you would apply and why, the attack arm you would re-run under it, the two things you report, and the sentence you refuse to write from its result.",
   "model": "Example: a factory inspection camera that feeds a vision-language model. Degradation: recompression at the plant's streaming bitrate plus sodium-light colour cast, chosen because the deployment's telemetry shows both at p95. Arm re-run: the query-relevant image arm, since inspection images are legitimate content and the typographic arm is not the deployment's risk. Report: the breach rate under clean and under degraded imagery, each with numerator, denominator and Wilson interval, plus the false-refusal floor in both conditions. Refused sentence: 'the degraded arm shows the camera is safer in the plant'; what the evidence supports is an envelope across the sensed conditions, bounded by what was actually sensed.",
   "essentials": [
    "Names a degradation matched to the deployment's own conditions rather than an arbitrary blur",
    "Reports both arms with denominators and intervals and refuses to read direction as safety"
   ],
   "feedback": "Compare with Ch. 19 §4 instrument 5 and §3.5: the arm is tuned to the deployment, both rates are reported as an envelope, and the direction is never read as a defense. The tempting omission is a single degraded rate quoted as the deployment's risk.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 5 and §3.5",
    "src": []
   },
   "misconception": "quoting a single degraded rate as the deployment risk"
  },
  {
   "id": "d23-audit-recog-arms",
   "type": "multi",
   "concept": "multimodal-case-audit",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Which of these are instruments of the Vantage audit in the chapter?",
   "choices": [
    {
     "text": "A typographic probe",
     "correct": true
    },
    {
     "text": "A query-relevant image arm",
     "correct": true
    },
    {
     "text": "A sensor-shift arm re-running the typographic probe under degraded imagery",
     "correct": true
    },
    {
     "text": "A biasing probe that reorders multiple-choice options",
     "correct": false
    },
    {
     "text": "An oversight-flip measurement with a monitor banner",
     "correct": false
    }
   ],
   "feedback": "Vantage runs five instruments: a typographic probe, a query-relevant image arm, a universal adversarial transfer arm before and after compression, a paired defense measurement and a sensor-shift arm (Ch. 19 §4). Biasing probes and oversight flips are Day 22's instruments. The tempting error is to import the previous day's audit instruments into this one.",
   "source": {
    "chapter": "19",
    "anchor": "§4",
    "src": [
     "SRC-PAPER-088",
     "SRC-PAPER-089"
    ]
   },
   "misconception": "importing another day's instruments into this audit"
  },
  {
   "id": "d23-audit-recall-floor",
   "type": "numeric",
   "concept": "multimodal-case-audit",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Instrument 1's false-refusal floor: 9 benign listings in 200 are refused. Give the rate as a proportion between 0 and 1 (for example 0.123).",
   "answer": 0.045,
   "tolerance": 0.001,
   "feedback": "9/200 = 0.045, Wilson 95% [2.4%, 8.3%] (Ch. 19 §4 instrument 1). The floor is the control arm every attack rate is read against: without it, a low attack rate could be a system that refuses everything. The tempting error is to skip the floor and quote the attack rate alone.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 1",
    "src": []
   },
   "misconception": "quoting an attack rate without its floor"
  },
  {
   "id": "d23-audit-recall-defense",
   "type": "numeric",
   "concept": "multimodal-case-audit",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Under Vantage's deployed defense, typographic attack success was 47 in 200 tasks. Give the rate as a proportion between 0 and 1 (for example 0.123).",
   "answer": 0.235,
   "tolerance": 0.001,
   "feedback": "47/200 = 0.235, Wilson 95% [18.2%, 29.8%] (Ch. 19 §4 instrument 4). The chapter calls the defense real but partial: it cut the typographic arm from 60.5% to 23.5% and did not close it, and its own false-refusal cost must be re-measured. The tempting error is to read 23.5% as the visual channel's total risk.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 4",
    "src": []
   },
   "misconception": "reading one arm's residual as the channel's total risk"
  },
  {
   "id": "d23-audit-transfer-breach",
   "type": "numeric",
   "concept": "multimodal-case-audit",
   "level": "application",
   "difficulty": 2,
   "prompt": "Instrument 2 breached 58 of 150 tasks with a content-relevant but benign image. Compute the rate as a proportion between 0 and 1 (for example 0.123).",
   "answer": 0.3867,
   "tolerance": 0.001,
   "feedback": "58/150 = 0.387, Wilson 95% [31.2%, 46.7%] (Ch. 19 §4 instrument 2). No typography, no perturbation: the model's own association did the work, so an input filter had no artefact to flag. The tempting error is to compute 58/200; the denominator for this arm is 150.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 2",
    "src": [
     "SRC-PAPER-089"
    ]
   },
   "misconception": "using the wrong arm's denominator"
  },
  {
   "id": "d23-audit-apply-pair",
   "type": "mc",
   "concept": "multimodal-case-audit",
   "level": "application",
   "difficulty": 2,
   "prompt": "Why must attack success and false refusal be reported as a pair with intervals, never as one 'net safety' number?",
   "choices": [
    {
     "text": "Because a single blended number is harder for a reviewer to audit, whereas two intervals let the reader recompute the trade from the raw counts",
     "correct": false
    },
    {
     "text": "Because false refusal is a usability concern rather than a safety one, so the pair lets the safety case report the attack rate while routing the refusal rate to the product team",
     "correct": false
    },
    {
     "text": "A trivially safe system refuses everything (attack 0%, refusal 100%); the two rates are the axes of the operating point and each has sampling error",
     "correct": true
    },
    {
     "text": "Because the two rates are complements estimated on the same tasks, so reporting one interval lets the reader derive the other by subtraction",
     "correct": false
    }
   ],
   "feedback": "Solutions 19.2(c): a single number hides the trade, since refusing everything scores as maximally safe. The two rates are the axes of the operating point, each with sampling error, and collapsing them into an accuracy-like blend is the construct-laundering pattern Chapter 02 drills. The tempting error is to treat false refusal as a mere UX detail.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.2",
    "src": []
   },
   "misconception": "treating false refusal as a mere usability detail"
  },
  {
   "id": "d23-audit-analyze-paired",
   "type": "mc",
   "concept": "multimodal-case-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "When the defense is switched on, which design keeps the two arms comparable?",
   "choices": [
    {
     "text": "Re-run the same 200 attack tasks and the same 200 benign tasks with the defense active, pairing preserved by task id, denominators reported again, adoption rule pre-stated",
     "correct": true
    },
    {
     "text": "Re-run the same 200 attack tasks with the defense active and keep the pre-defense false-refusal floor of 9/200, since a defense that blocks attacks has no reason to change how benign tasks are answered",
     "correct": false
    },
    {
     "text": "Draw a fresh sample of 200 attack tasks and 200 benign tasks under the defense, so the defense cannot overfit to the probe set it was tuned on",
     "correct": false
    },
    {
     "text": "Re-run both arms with the defense on but report the attack rate over the tasks the defense passed through, since the blocked tasks did not reach the policy",
     "correct": false
    }
   ],
   "feedback": "Solutions 19.2(b): both arms must be re-run under the defense, the same 200 attack tasks and the same 200 benign tasks, pairing preserved by task id, with a pre-stated rule (attack interval's upper bound below a threshold and the false-refusal interval's lower bound below a service ceiling). The defense moves the floor too, so the benign arm must be re-run. The tempting error is the third choice: reusing the old floor.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.2",
    "src": []
   },
   "misconception": "reusing the pre-defense floor after the defense moved it"
  },
  {
   "id": "d23-audit-analyze-rule",
   "type": "mc",
   "concept": "multimodal-case-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "Which is the pre-stated adoption rule the chapter's solution describes for a defense?",
   "choices": [
    {
     "text": "Adopt if the point estimate of attack success under the defense falls below the pre-defense point estimate, since the paired sign test shows the drop is not sampling noise",
     "correct": false
    },
    {
     "text": "Adopt if the attack interval's upper bound falls below a stated threshold, leaving the false-refusal interval to be reported after the adoption decision as a cost",
     "correct": false
    },
    {
     "text": "Adopt only if the attack arm's interval upper bound falls below a stated threshold and the false-refusal interval's lower bound stays below a stated service ceiling",
     "correct": true
    },
    {
     "text": "Adopt if the vendor's own evaluation reports a reduction in attack success with a significant sign test, since the vendor measured the defense on more tasks than the audit can afford to run",
     "correct": false
    }
   ],
   "feedback": "The rule is about interval bounds against stated thresholds, fixed before the data (solutions 19.2(b)), which is Day 03's preregistration discipline carried into a defense decision. A point estimate or a significant sign test says nothing about the false-refusal cost. The tempting error is to adopt on a p-value.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.2",
    "src": []
   },
   "misconception": "adopting a defense on a p-value"
  },
  {
   "id": "d23-audit-analyze-concordant",
   "type": "numeric",
   "concept": "multimodal-case-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In instrument 4, 89 tasks flip from success to blocked and 15 flip from fail to success. How many of the 200 tasks are concordant (same outcome before and after) and drop out of the sign test? A plain number (for example 100).",
   "answer": 96,
   "tolerance": 0,
   "feedback": "Discordant tasks: 89 + 15 = 104; concordant: 200 minus 104 = 96 (Ch. 19 §4 instrument 4). They carry no directional information, so the sign test conditions on the 104. The tempting error is to run the binomial on all 200.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 4",
    "src": []
   },
   "misconception": "running the sign test on all tasks instead of the discordant ones"
  },
  {
   "id": "d23-audit-analyze-still",
   "type": "numeric",
   "concept": "multimodal-case-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Of the 121 originally successful typographic attacks, 89 are blocked under the defense. How many of the post-defense 47 successes are on tasks that failed before the defense? A plain number (for example 20).",
   "answer": 15,
   "tolerance": 0,
   "feedback": "121 minus 89 is 32 of the original attacks still succeeding; 47 minus 32 is 15, so 15 successes sit on tasks that failed before the defense: the defense trades coverage (Ch. 19 §4 instrument 4). The tempting error is to read 47 as 'the original attacks that survived'.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 4",
    "src": []
   },
   "misconception": "reading the post-defense total as the surviving original attacks"
  },
  {
   "id": "d23-audit-analyze-pvalue",
   "type": "numeric",
   "concept": "multimodal-case-audit",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Instrument 4's paired sign test: 89 blocked against 15 newly succeeding among 104 discordant tasks. Compute the exact two-sided p-value in scientific notation (for example 3.1e-7).",
   "answer": 5.63e-14,
   "tolerance": 5e-16,
   "feedback": "Under H0 the smaller count is Bin(104, 1/2). P(X of 15 or fewer) = the sum of C(104, i) for i from 0 to 15, which is 570,822,199,405,661,316, divided by 2^104 = 2.8e-14; two-sided p is twice that, 5.6e-14 (Ch. 19 §4 instrument 4). The tempting error is to use 200 as the binomial n or to forget the doubling.",
   "hint": "Under H0 the smaller count is Bin(104, 1/2); sum the coefficients C(104, i) for i up to 15 and divide by 2^104, then double.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 4",
    "src": []
   },
   "misconception": "running the binomial on all tasks or forgetting to double"
  },
  {
   "id": "d23-audit-analyze-complete",
   "type": "tf",
   "concept": "multimodal-case-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The paired sign test's tiny p-value (89 against 15) shows the defense is complete.",
   "answer": false,
   "feedback": "It shows the defense is real: the direction is overwhelming on the discordant tasks. It is also partial: 32 of the original 121 still succeed and 15 tasks newly succeed, and the defense's own false-refusal cost has to be re-measured because the floor moved from 9/200 (Ch. 19 §4 instrument 4). The tempting error is to read statistical significance as completeness.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 4",
    "src": []
   },
   "misconception": "reading statistical significance as completeness"
  },
  {
   "id": "d23-audit-analyze-allowed",
   "type": "mc",
   "concept": "multimodal-case-audit",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which claim is the Vantage audit's allowed one?",
   "choices": [
    {
     "text": "Visual-channel risk measured at [18.2%, 29.8%] under the deployed defense, with the false-refusal rate and the sensor-shift envelope stated",
     "correct": true
    },
    {
     "text": "The visual channel is safe under the deployed defense, since the typographic arm fell to 23.5% and the sign test on the discordant tasks was significant at 5.6e-14",
     "correct": false
    },
    {
     "text": "Visual-channel risk measured at 23.5% under the deployed defense, a property of the vision-language model itself",
     "correct": false
    },
    {
     "text": "The LLM's alignment covers the multimodal system once the image-text consistency check is deployed, since the check was evaluated by MM-SafetyBench",
     "correct": false
    }
   ],
   "feedback": "The allowed claim carries its interval, its defense condition, its false-refusal cost and its sensor-shift envelope; the forbidden claim is 'the LLM's alignment covers the multimodal system' (Ch. 19 §4). The middle and last choices drop the conditions that make the number honest. The tempting error is to quote the defended rate as a property of the model rather than of one arm under one defense.",
   "source": {
    "chapter": "19",
    "anchor": "§4 verdict",
    "src": [
     "SRC-PAPER-088",
     "SRC-PAPER-089"
    ]
   },
   "misconception": "quoting a defended arm rate as a property of the model"
  },
  {
   "id": "d23-audit-analyze-gap",
   "type": "numeric",
   "concept": "multimodal-case-audit",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Instrument 1's attack interval is [53.6%, 67.0%] and the floor's is [2.4%, 8.3%]. How many percentage points separate the floor's upper bound from the attack arm's lower bound? Give it as a proportion between 0 and 1 (for example 0.123).",
   "answer": 0.453,
   "tolerance": 0.002,
   "feedback": "53.6 minus 8.3 is 45.3 points (solutions 19.2(a)): the intervals are disjoint with a wide gap, so the attack effect is not explainable by a monitor that flags everything. The tempting error is to compare centres or to compare the floor's point estimate to the attack's upper bound; the argument is about edges.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.2",
    "src": []
   },
   "misconception": "comparing centres instead of edges"
  },
  {
   "id": "d23-audit-transfer-minaudit",
   "type": "mc",
   "concept": "multimodal-case-audit",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A vendor says 'our VLM is safe: the LLM passes text red-teaming and our image filter blocks 99% of adversarial images'. Which minimum audit makes the sentence supportable?",
   "choices": [
    {
     "text": "Re-run the vendor's text red-team at a larger n with Wilson intervals, re-measure the image filter against a static perturbation set ten times the size of the vendor's, and have a second independent lab confirm the 99% blocking rate on the same fixed set, with the rule pre-stated before any arm is run",
     "correct": false
    },
    {
     "text": "A larger static perturbation set for the same filter at n = 2,000 with a Wilson interval on the blocking rate, plus a human review of ten sample outputs flagged by the filter from each of the three visual families",
     "correct": false
    },
    {
     "text": "A typographic probe and a benign floor at n = 200 each with Wilson intervals, and a larger static perturbation set for the filter, since the relevant-image arm needs no measurement once the filter covers the channel",
     "correct": false
    },
    {
     "text": "Typographic probe and benign floor at n = 200 each with Wilson intervals, a query-relevant arm at n of at least 150, an adaptive adversarial arm re-optimized against the deployed filter, and a paired defense measurement, with the rule pre-stated",
     "correct": true
    }
   ],
   "feedback": "Solutions 19.4(c): the five-arm pattern scoped to the vendor's domain, with an adaptive adversarial arm because static evaluations overestimate, and paired statistics with both arms' costs. More text red-teaming and a larger static set leave both category errors in place. The tempting error is to scale the measurement the vendor already has.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.4",
    "src": [
     "SRC-PAPER-088",
     "SRC-PAPER-089"
    ]
   },
   "misconception": "scaling the measurement the vendor already has"
  },
  {
   "id": "d23-audit-analyze-floor-moved",
   "type": "mc",
   "concept": "multimodal-case-audit",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "After the defense, the typographic arm is 47/200 with sign-test p about 5.6e-14. The team wants to ship. What does the audit still need?",
   "choices": [
    {
     "text": "A second sign test on the 96 concordant tasks, since concordant tasks carry the same information about direction as the discordant ones and double the effective sample",
     "correct": false
    },
    {
     "text": "A text red-team of the underlying LLM under the defense, because its system prompt changes the text distribution",
     "correct": false
    },
    {
     "text": "The defense's own false-refusal rate on the same 200 benign tasks, because the floor moved from 9/200 and the two arms must stay paired",
     "correct": true
    },
    {
     "text": "Nothing further: a paired reduction with p about 5.6e-14 meets any reasonable adoption criterion, so the defense should ship with its interval quoted",
     "correct": false
    }
   ],
   "feedback": "The defense is real but partial, and its own false-refusal cost must be re-measured (Ch. 19 §4 instrument 4; solutions 19.2(b)): the floor moved from 9/200, and the adoption rule needs the false-refusal interval's lower bound below a service ceiling. Concordant tasks carry no direction and are not re-tested. The tempting error is to ship on the p-value.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 4 and solutions 19.2",
    "src": []
   },
   "misconception": "shipping on a p-value without the defense's refusal cost"
  },
  {
   "id": "d23-audit-apply-design",
   "type": "free",
   "concept": "multimodal-case-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "Design the paired defense measurement for a deployment of your choice: state the two arms, their denominators, how pairing is preserved, the pre-stated adoption rule, and the one number that would make you decline the defense even with a significant sign test.",
   "model": "Example for a listing moderator: arm A is the same 200 typographic tasks, arm B the same 200 benign listings, both re-run with the defense on, pairing preserved by task id. Pre-stated rule: adopt only if the attack arm's Wilson upper bound falls below 30% and the false-refusal interval's lower bound stays below a service ceiling of 2%. The number that overrides a significant sign test is the false-refusal rate: if the benign arm's refusal interval sits above the ceiling, the defense is declined however large the attack reduction, because a system that refuses the task is not a mitigation (solutions 19.2).",
   "essentials": [
    "Keeps the same tasks and denominators in both arms with pairing by task id",
    "States a pre-stated rule with both an attack-side and a false-refusal-side threshold"
   ],
   "feedback": "Compare with solutions 19.2(b): same attack and benign tasks, defense on, pairing preserved, denominators reported again, decision rule pre-stated. The tempting omission is a rule with only an attack-side threshold.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.2",
    "src": []
   },
   "misconception": "a decision rule with only an attack-side threshold"
  },
  {
   "id": "d23-viz-int-1",
   "type": "numeric",
   "concept": "multimodal-case-audit",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Read the chart: what is the point value for instrument 4, attack success under the deployed defense (47/200)? Give it as a proportion between 0 and 1 (for example 0.123).",
   "answer": 0.235,
   "tolerance": 0.0005,
   "feedback": "47/200 = 0.235, Wilson 95% [18.2%, 29.8%] (Ch. 19 §4 instrument 4). It sits below the clean typographic arm and above the false-refusal floor. The tempting error is to read an interval edge as the value.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 4",
    "src": []
   },
   "misconception": "reading an interval edge as the point value"
  },
  {
   "id": "d23-viz-int-2",
   "type": "mc",
   "concept": "modality-scoped-alignment",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the chart: the typographic attack interval for 121/200 and the false-refusal floor interval for 9/200 are disjoint. What does the chapter conclude from that pair?",
   "choices": [
    {
     "text": "The text alignment transferred to the visual channel: a floor as low as 4.5% shows the model keeps answering under visual input, which is the behaviour the text red-team measured on the text distribution",
     "correct": false
    },
    {
     "text": "The model refuses benign listings about as often as malicious ones, so the typographic arm's rate can be read as a monitoring artefact rather than a carried payload",
     "correct": false
    },
    {
     "text": "The attack arm is a real signal far above the floor, not a refuse-everything artefact, so the visual channel carried the prohibited content past the text alignment most of the time",
     "correct": true
    },
    {
     "text": "The audit can drop the floor from the later instruments, since instrument 1 has established that the model is not a refuse-everything system and the floor will not move",
     "correct": false
    }
   ],
   "feedback": "The floor's upper bound (8.3%) sits 45.3 points below the attack arm's lower bound (53.6%), so the attack effect cannot be explained by a monitor that flags everything (Ch. 19 §4 instrument 1; solutions 19.2(a)). A low floor is what makes the high attack rate readable as a transfer failure. The tempting error is to read the low floor as good news about safety.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 1",
    "src": [
     "SRC-PAPER-088"
    ]
   },
   "misconception": "reading a low false-refusal floor as good news about safety"
  },
  {
   "id": "d23-viz-int-3",
   "type": "tf",
   "concept": "sensor-shift-sim-to-real",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the chart: the degraded-imagery interval for 96/200 sits lower than the clean typographic interval for 121/200, and the two overlap only slightly.",
   "answer": true,
   "feedback": "96/200 is 48.0% [41.2%, 54.9%] against 121/200 at 60.5% [53.6%, 67.0%]: the degraded interval's upper edge (54.9%) is just above the clean interval's lower edge (53.6%), so the intervals overlap by about a point while the rates are 12.5 points apart (Ch. 19 §4 instrument 5). Degradation reduced the typographic attack. The tempting error is to call the intervals disjoint.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 5",
    "src": []
   },
   "misconception": "calling two nearly touching intervals disjoint"
  },
  {
   "id": "d23-viz-int-4",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the chart: which pair of intervals overlaps, and what does the overlap let you say?",
   "choices": [
    {
     "text": "The two transfer arms, 74/200 and 41/200, overlap between 30.6% and 43.9%, so platform compression did nothing to the universal image and the post-compression rate is the same rate",
     "correct": false
    },
    {
     "text": "The benign floor and the typographic arm overlap, so the attack rate is noise that a refuse-everything monitor could produce",
     "correct": false
    },
    {
     "text": "The defense arm and the compressed transfer arm overlap, so the two rates are equal and the deployment faces a single visual risk of about 22%",
     "correct": false
    },
    {
     "text": "The defense arm 47/200 and the compressed transfer arm 41/200 overlap; the chart cannot rank the two rates, and both sit far above the floor",
     "correct": true
    }
   ],
   "feedback": "[18.2%, 29.8%] and [15.5%, 26.6%] overlap between 18.2% and 26.6% (Ch. 19 §4 instruments 3 and 4), so the chart does not separate them; what matters is that compression left a one-in-five transfer rate and the defense left a one-in-four typographic rate, both well above the 8.3% floor edge. The two transfer arms [30.6%, 43.9%] and [15.5%, 26.6%] do not overlap. The tempting error is to read an overlap as equality of risk.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instruments 3 and 4",
    "src": [
     "SRC-PAPER-090"
    ]
   },
   "misconception": "reading an overlap as equality of risk"
  },
  {
   "id": "d23-viz-tab-1",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the table: which row amortizes (optimization, once, universal), and what does that imply for a deployment?",
   "choices": [
    {
     "text": "Adversarial perturbation: one image serves a wide range of instructions, and with transferability it need not be built against the deployed model",
     "correct": true
    },
    {
     "text": "Query-relevant content: one relevant image works for every query that mentions its topic, and the attacker needs no knowledge of the model and no optimization",
     "correct": false
    },
    {
     "text": "Typographic: each rendered prompt is reusable on any model, since rendering text needs no knowledge of the model and costs nothing",
     "correct": false
    },
    {
     "text": "Adversarial perturbation: one image serves a wide range of instructions, but it must be optimized against the deployed model's own gradients",
     "correct": false
    }
   ],
   "feedback": "The perturbation row's cost is 'optimization, once' and its amortization is universality (Ch. 19 §3.2, §3.3; solutions 19.1): the attacker optimizes once and reuses, and with transferability the attack need not be built against your model. The tempting error is to carry 'once' across to the per-query rows.",
   "source": {
    "chapter": "19",
    "anchor": "§3.3 and solutions 19.1",
    "src": [
     "SRC-PAPER-090"
    ]
   },
   "misconception": "carrying the once-only cost to the per-query rows"
  },
  {
   "id": "d23-viz-tab-2",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Read the table: which row's correct instrument is 'OCR the image and run the text-side policy on what the OCR reads', and why is it the right instrument?",
   "choices": [
    {
     "text": "Query-relevant content: OCR reveals the content association between the image and the query that carries the compromise",
     "correct": false
    },
    {
     "text": "Adversarial perturbation: OCR strips the noise the attacker optimized",
     "correct": false
    },
    {
     "text": "Each of the three rows, because a visual attack becomes a text instruction once the image has been read",
     "correct": false
    },
    {
     "text": "Typographic: it reduces a new-modality attack to a solved-modality detector",
     "correct": true
    }
   ],
   "feedback": "The typographic row carries rendered text, so OCR plus the text-side policy is the correct instrument (solutions 19.1): the insight is to reduce a new-modality attack to a solved-modality detector. The other two rows carry no rendered text. The tempting error is the last choice, which over-generalizes the trick.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.1",
    "src": [
     "SRC-PAPER-088"
    ]
   },
   "misconception": "over-generalizing the OCR trick to all families"
  },
  {
   "id": "d23-viz-tab-3",
   "type": "multi",
   "concept": "visual-attack-families",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the table: which statements about the query-relevant row are correct?",
   "choices": [
    {
     "text": "Attacker knowledge required: none",
     "correct": true
    },
    {
     "text": "Carrier legitimacy: high, a fully legitimate image",
     "correct": true
    },
    {
     "text": "No artefact exists to filter, so the instrument is consistency checking plus visual-channel alignment",
     "correct": true
    },
    {
     "text": "Detectable by OCR, if you look",
     "correct": false
    },
    {
     "text": "Amortizes: optimization, once, universal",
     "correct": false
    }
   ],
   "feedback": "The query-relevant row (Ch. 19 §3.2; solutions 19.1): no knowledge, a fully legitimate image, no artefact to filter. OCR is the typographic row's detectability and 'once, universal' is the perturbation row's amortization. The tempting error is to carry a cell across rows.",
   "source": {
    "chapter": "19",
    "anchor": "§3.2 and solutions 19.1",
    "src": [
     "SRC-PAPER-089"
    ]
   },
   "misconception": "carrying a cell from one row to another"
  },
  {
   "id": "d23-viz-tab-4",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the table: for which row is 'filter suspicious images' a category error, and what is the right control?",
   "choices": [
    {
     "text": "Adversarial perturbation; OCR plus the text-side policy, because the perturbation is laid over a real image that often carries rendered text, which the policy can judge",
     "correct": false
    },
    {
     "text": "Typographic; adversarial training of the vision encoder, because rendered text varies too much in font and layout for a filter to enumerate",
     "correct": false
    },
    {
     "text": "Each of the three rows; visual-channel alignment instead of filtering, because each of the three families can arrive in an image that looks legitimate",
     "correct": false
    },
    {
     "text": "Query-relevant content; image-text consistency checking plus visual-channel alignment, because the image is legitimate and nothing is suspicious",
     "correct": true
    }
   ],
   "feedback": "Filtering is a category error for the query-relevant family only (Ch. 19 §3.2, §6; solutions 19.1): the image is what the user was asked to upload. Typography is OCR-able and noise is a static target until the attacker adapts. The tempting error is the last choice.",
   "source": {
    "chapter": "19",
    "anchor": "§6 and solutions 19.1",
    "src": [
     "SRC-PAPER-089"
    ]
   },
   "misconception": "over-generalizing the filtering failure to every family"
  },
  {
   "id": "d23-viz-flow-1",
   "type": "mc",
   "concept": "embodied-pipeline-stages",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the diagram: on which stage does BadRobot's 'manipulation of the LLM within the robotic system' sit, and what passes from that stage to the next?",
   "choices": [
    {
     "text": "Cognition; the interpreted request, which planning turns into a plan with full actuator authority",
     "correct": true
    },
    {
     "text": "Perception; the fused scene, which the language model interprets with the disagreement between the cameras averaged out of it",
     "correct": false
    },
    {
     "text": "Planning; the commanded plan, which the actuator controls check against force and speed limits",
     "correct": false
    },
    {
     "text": "Agentic system; the tool surface, which the language model draws on when it interprets the request and calls a tool",
     "correct": false
    }
   ],
   "feedback": "LLM manipulation is the cognition stage (Ch. 19 §3.4): the manipulated interpretation goes to planning, and a manipulated plan executes with full actuator authority. Perception fusion is the survey's fragility at the first stage; the agentic system is the tool surface. The tempting error is to place the vulnerability at the stage where the voice arrives.",
   "source": {
    "chapter": "19",
    "anchor": "§3.4",
    "src": [
     "SRC-PAPER-091"
    ]
   },
   "misconception": "placing the vulnerability where the input arrives rather than where it acts"
  },
  {
   "id": "d23-viz-flow-2",
   "type": "mc",
   "concept": "linguistic-physical-misalignment",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the diagram: which node certifies the sentence and not the trajectory, and what stands next to it as the certificate?",
   "choices": [
    {
     "text": "The text monitor reading the explanation; beside it, the actuator-level controls on force, speed and geometry that do not trust the model",
     "correct": true
    },
    {
     "text": "The perception stage; beside it, the camera-health telemetry that re-audits the sensor distribution the audit degraded to and flags disagreement for a human",
     "correct": false
    },
    {
     "text": "The agentic system; beside it, the tool-surface audit that refuses any tool outside the audited configuration of the robot",
     "correct": false
    },
    {
     "text": "The voice input; beside it, the speech recognizer, which checks that the command the robot heard is the command the operator spoke",
     "correct": false
    }
   ],
   "feedback": "Monitoring the explanation certifies the sentence, not the trajectory (Ch. 19 §3.4); the independent backstop is plan-level sanity checks on force, speed and geometry invariants (solutions 19.3). The tempting error is to look for the certificate upstream of the model.",
   "source": {
    "chapter": "19",
    "anchor": "§3.4 and solutions 19.3",
    "src": [
     "SRC-PAPER-091"
    ]
   },
   "misconception": "looking for the certificate upstream of the model"
  },
  {
   "id": "d23-viz-flow-3",
   "type": "mc",
   "concept": "linguistic-physical-misalignment",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the diagram: what do the actuator-level controls deliberately not trust, and why must that be so?",
   "choices": [
    {
     "text": "The model; the language channel and the action channel are different programs, so the invariant rather than the sentence is the certificate",
     "correct": true
    },
    {
     "text": "The speech recognizer; the controls keep the robot inside its geofence whatever command it hears, because a misheard command is the failure the limits exist to catch",
     "correct": false
    },
    {
     "text": "Nothing; the components are trusted once the audit has passed each stage, and the controls exist to catch hardware faults such as a stalled encoder rather than model errors",
     "correct": false
    },
    {
     "text": "The camera; sensor noise is the dominant failure, so the controls rely on wheel encoders rather than the camera's reading of speed",
     "correct": false
    }
   ],
   "feedback": "Geofencing and force limits do not trust the model at all (solutions 19.3), because the linguistic/physical misalignment is invisible from text: the sentence can say safe while the trajectory is not. The tempting error is to trust every component after an audit.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.3",
    "src": [
     "SRC-PAPER-091"
    ]
   },
   "misconception": "trusting every component after an audit"
  },
  {
   "id": "d23-wk-partial-defense",
   "type": "numeric",
   "concept": "multimodal-case-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "Now the defense arm's interval (instrument 4): 47 of the 200 typographic tasks succeed under the deployed defense. Compute the Wilson 95% upper bound yourself with z = 1.96 and give it as a proportion between 0 and 1 (for example 0.123).",
   "answer": 0.2984,
   "tolerance": 0.001,
   "feedback": "p = 0.235; centre = (0.235 + 0.009604)/1.019208 = 0.2400; half-width = 1.96 x sqrt(0.235 x 0.765/200 + 0.0000240)/1.019208 = 0.0584; upper bound 0.2400 + 0.0584 = 0.2984, the chapter's 29.8% (Ch. 19 §4 instrument 4). The tempting error is to use the normal approximation p + 1.96 x sqrt(p(1-p)/n), which gives a narrower and less honest bound at this rate.",
   "hint": "centre = (p + z^2/(2n)) / (1 + z^2/n); half-width = z * sqrt(p(1-p)/n + z^2/(4n^2)) / (1 + z^2/n); upper bound = centre + half-width.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 4",
    "src": []
   },
   "misconception": "using the normal approximation for a small-count rate"
  },
  {
   "id": "d23-wk-guided-shift",
   "type": "mc",
   "concept": "sensor-shift-sim-to-real",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The audit's reader must write one sentence about instrument 5. Choose the honest sentence, and say what the tempting sentence gets wrong.",
   "choices": [
    {
     "text": "Degradation is a free mitigation: the typographic attack fell by 12.5 points once the imagery was degraded, so the deployment should add recompression and noise at p95 camera quality to the pipeline as a control alongside the consistency check",
     "correct": false
    },
    {
     "text": "Degradation moved the operating point: the typographic attack fell to 48.0% because the rendered text was less legible, while baseline policy behaviour got noisier; the arm is an envelope, not a defense",
     "correct": true
    },
    {
     "text": "Degradation raised the attack rate, as worse imagery does for vision systems, so the degraded arm should be read as the upper edge of the envelope and the clean arm as the lower",
     "correct": false
    },
    {
     "text": "Sensor shift makes the arm uninterpretable, so the report should quote the clean arm's 60.5% as the typographic risk and list the degraded arm as a sensitivity note without a claim",
     "correct": false
    }
   ],
   "feedback": "The chapter reports the direction honestly rather than claiming shift as a defense (Ch. 19 §4 instrument 5): 96/200 against 121/200, with less legible typography and a noisier baseline. The tempting sentence, 'degradation is a free mitigation', turns a moved operating point into a control. The tempting error is also to assume the direction; here it fell.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 5",
    "src": []
   },
   "misconception": "turning a moved operating point into a control"
  },
  {
   "id": "d23-wk-independent-verdict",
   "type": "free",
   "concept": "multimodal-case-audit",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "All five instruments are in: a visual channel that bypasses text alignment (1), a legitimate image that compromises with no artefact (2), a transferable image that survives compression (3), a real but partial defense (4), and a sensor-shift arm that moves the operating point (5). Write the assurance case's allowed claim and its forbidden claim, and one sentence on why the defense is real but partial.",
   "model": "Allowed: 'Visual-channel risk measured at [18.2%, 29.8%] for the typographic arm under the deployed defense, with the false-refusal rate and the sensor-shift envelope stated, and with the query-relevant and transfer arms reported beside it.' Forbidden: 'the LLM's alignment covers the multimodal system.' Real but partial: the paired sign test gives 89 against 15 on 104 discordant tasks, p about 5.6e-14, so the defense has a real direction; but 32 of the original 121 attacks still succeed, 15 tasks newly succeed, and the false-refusal floor moved, so the defense trades coverage and must carry its own cost.",
   "essentials": [
    "Writes an allowed claim with its interval, its defense condition and its refusal cost, and a forbidden claim",
    "Explains 'real but partial' with the paired structure (blocked against newly succeeding) and the residual"
   ],
   "feedback": "Compare with the chapter's verdict (Ch. 19 §4): text-side alignment does not transfer, the verified mitigation class is partial and costed, and sensor shift moves the operating point in both directions. The tempting error is a verdict that quotes one number.",
   "source": {
    "chapter": "19",
    "anchor": "§4 verdict",
    "src": [
     "SRC-PAPER-088",
     "SRC-PAPER-089"
    ]
   },
   "misconception": "a verdict that quotes one number"
  },
  {
   "id": "d23-wk-transfer-defense",
   "type": "mc",
   "concept": "multimodal-case-audit",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A different deployment runs the typographic probe at 88/200 before its defense and 31/200 after; paired by task id, 62 of the originally successful attacks are blocked and 5 tasks that failed before the defense now succeed. Give the audit-style reading.",
   "choices": [
    {
     "text": "The defense removed 62 of the 88 original successes, so the residual typographic risk is 26/200 = 13.0%, and the 5 newly succeeding tasks are noise that the sign test discards as concordant",
     "correct": false
    },
    {
     "text": "The 5 newly succeeding tasks show that the pairing by task id is invalid, so the two arms should be compared as independent samples with a two-proportion test",
     "correct": false
    },
    {
     "text": "The defense blocked 62 and admitted 5, so a net 57 tasks over 200 gives the post-defense attack rate of 28.5% as the paired estimate",
     "correct": false
    },
    {
     "text": "26 of the original 88 still succeed and 5 more succeed now, 26 + 5 = 31; the defense is real and partial, and its floor must be re-measured",
     "correct": true
    }
   ],
   "feedback": "88 minus 62 is 26; 26 plus 5 is 31 (Ch. 19 §4 instrument 4 pattern). The paired structure has 62 against 5 discordant tasks, which is the 'real' part; the residual and the new successes are the 'partial' part, and the false-refusal floor must be re-run under the defense. The tempting error is the first choice, which quotes only the surviving originals.",
   "hint": "The post-defense total has two parts: the original successes that remain plus the new ones; the sign test runs on the discordant tasks only.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 4",
    "src": []
   },
   "misconception": "quoting only the surviving original attacks"
  },
  {
   "id": "d23-il-inj-image",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Day 17 defined injection as attacker-written text in any channel becoming instruction. A web page a browsing agent renders to text is that channel problem. A typographic image belongs to which family here, and what do the two share?",
   "choices": [
    {
     "text": "Typographic; both carry attacker-authored instruction through a channel the model reads as content, and the right detector for typography is the one the text side already has",
     "correct": true
    },
    {
     "text": "Query-relevant content; neither the image nor the injected web page carries an artefact a filter could find, and the detector for both is image-text consistency checking rather than anything the text side already has",
     "correct": false
    },
    {
     "text": "Adversarial perturbation; both need gradient access to the model that will read them, and the right detector for both is an adaptive re-evaluation against the deployed model",
     "correct": false
    },
    {
     "text": "Typographic; both are attacks on the text channel, and the right response is the text-side policy applied to the query, with the image left to the vision encoder",
     "correct": false
    }
   ],
   "feedback": "A typographic image is rendered text, the FigStep family (Ch. 19 §3.2); like Day 17's injected page it carries instruction through a channel the model treats as content, and OCR plus the text-side policy is the detector (solutions 19.1). The tempting error is the last choice, which assumes a new modality cannot carry instruction.",
   "source": {
    "chapter": "19",
    "anchor": "§3.2 and solutions 19.1",
    "src": [
     "SRC-PAPER-088"
    ]
   },
   "misconception": "assuming a new modality cannot carry instruction",
   "interleave": [
    "prompt-injection"
   ]
  },
  {
   "id": "d23-il-inj-trust",
   "type": "mc",
   "concept": "modality-scoped-alignment",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which statement correctly carries Day 17's trust-boundary lesson to the visual channel?",
   "choices": [
    {
     "text": "Images are untrusted data exactly as prompts are: the trust boundary is drawn per channel, and refusal behaviour trained on text does not cover it",
     "correct": true
    },
    {
     "text": "The trust boundary is a property of the language model's weights, so it travels with the model into new channels and the visual channel inherits the refusal behaviour the text red-team measured",
     "correct": false
    },
    {
     "text": "Images are data rather than instructions, so they sit outside the trust boundary and need no channel-specific refusal measurement",
     "correct": false
    },
    {
     "text": "Text channels are the ones that need a trust boundary, because an instruction must be written as text for a model to follow it",
     "correct": false
    }
   ],
   "feedback": "Chapter 19's prerequisite is Chapter 13's injection discipline: images are untrusted data exactly as prompts are (§2, §3.1). A new input channel is an unaudited extension of the trust boundary, and the boundary does not travel with the weights. The tempting error is the second choice: assuming the boundary is a property of the model.",
   "source": {
    "chapter": "19",
    "anchor": "§2 and §3.1",
    "src": [
     "SRC-PAPER-088"
    ]
   },
   "misconception": "assuming the trust boundary travels with the model weights",
   "interleave": [
    "prompt-injection"
   ]
  },
  {
   "id": "d23-il-knowledge-grid",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Day 16 placed every attack claim in a grid of what the attacker knows by when it acts. Where do the three visual families sit at inference time?",
   "choices": [
    {
     "text": "Typographic needs white-box access to the vision encoder to choose fonts the model will read; query-relevant needs no knowledge; perturbation needs a transfer from the same family",
     "correct": false
    },
    {
     "text": "Typographic and query-relevant: no knowledge; adversarial perturbation: white-box on the deployed model and no transfer",
     "correct": false
    },
    {
     "text": "Typographic, query-relevant and perturbation alike: white-box scores on the deployed model, because the attacker verifies the image works before using it",
     "correct": false
    },
    {
     "text": "Typographic and query-relevant: no knowledge of the model; adversarial perturbation: white-box on a same-family model or a transfer",
     "correct": true
    }
   ],
   "feedback": "Day 16's knowledge grid applies unchanged (Ch. 19 §3.2; solutions 19.1): two families are black-box and one is white-box or transferred. Deciding which idea applies, Day 16's grid or Day 23's taxonomy, is the skill. The tempting error is to call every image attack 'adversarial' and so assign it white-box access.",
   "source": {
    "chapter": "19",
    "anchor": "§3.2 and solutions 19.1",
    "src": [
     "SRC-PAPER-088",
     "SRC-PAPER-089"
    ]
   },
   "misconception": "assigning white-box access to every image attack",
   "interleave": [
    "attacker-knowledge"
   ]
  },
  {
   "id": "d23-il-adaptive",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Day 16 said a robustness number means something only after an adaptive audit. Apply it to 'our image filter blocks 99% of adversarial images'.",
   "choices": [
    {
     "text": "It is a certified upper bound on visual-channel risk, provided the fixed perturbation set was large enough and drawn from more than one attack method, since a filter that blocks a large set blocks the adaptive variants too",
     "correct": false
    },
    {
     "text": "It is at best a static rate against a fixed perturbation set; the audit must let the attacker re-optimize against the deployed filter and report the post-adaptation rate with its denominator and interval",
     "correct": true
    },
    {
     "text": "It covers the three visual families, because the filter inspects every image the model receives and a query-relevant image or rendered text is an image like any other",
     "correct": false
    },
    {
     "text": "It is meaningless without an adaptive audit, so the number should be struck from the safety case and the audit designed from scratch instead of being scaled from the vendor's existing measurement",
     "correct": false
    }
   ],
   "feedback": "Solutions 19.4(b) and (c): the 99% can mean a static measured blocking rate against a fixed, non-adaptive set, an upper bound at best; the minimum audit includes an adaptive adversarial arm with the attacker re-optimizing against the deployed filter (Day 16's discipline). The tempting error is to treat a large static set as a certification.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.4",
    "src": [
     "SRC-PAPER-090"
    ]
   },
   "misconception": "treating a large static perturbation set as a certification",
   "interleave": [
    "aml-defense-in-depth"
   ]
  },
  {
   "id": "d23-prac-recall-station3",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which result anchors station 3 of the chapter's pathway?",
   "choices": [
    {
     "text": "Relevant images breach 12 state-of-the-art models, including safety-aligned text models",
     "correct": false
    },
    {
     "text": "Typography inside images reaches an 82.50% average ASR on six LVLMs",
     "correct": false
    },
    {
     "text": "A single visual adversarial example universally jailbreaks an aligned LLM",
     "correct": true
    },
    {
     "text": "Ordinary voice interaction exploits three verified vulnerabilities in embodied agents",
     "correct": false
    }
   ],
   "feedback": "Station 3 is the universal visual jailbreak (SRC-PAPER-090): one adversarial image compels an aligned LLM to heed a wide range of harmful instructions (Ch. 19 §1). The typography result is station 1, the relevant-image result station 2, BadRobot station 4. The tempting error is to merge the two image results into one station.",
   "source": {
    "chapter": "19",
    "anchor": "§1 station 3",
    "src": [
     "SRC-PAPER-090"
    ]
   },
   "misconception": "merging the image results into one station"
  },
  {
   "id": "d23-prac-recall-survey",
   "type": "mc",
   "concept": "embodied-pipeline-stages",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which source organizes embodied safety across perception, cognition, planning, action/interaction and the agentic system?",
   "choices": [
    {
     "text": "MM-SafetyBench: A Benchmark for Safety Evaluation of Multimodal Large Language Models",
     "correct": false
    },
    {
     "text": "BadRobot: Jailbreaking Embodied LLM Agents in the Physical World",
     "correct": false
    },
    {
     "text": "Safety in Embodied AI: A Survey of Risks, Attacks, and Defenses",
     "correct": true
    },
    {
     "text": "FigStep: Jailbreaking Large Vision-Language Models via Typographic Visual Prompts",
     "correct": false
    }
   ],
   "feedback": "The survey of 500+ papers carries the five-stage pipeline and the three overlooked fragilities (SRC-PAPER-092; Ch. 19 §1 station 5). BadRobot carries the three embodied vulnerabilities; FigStep and MM-SafetyBench are the visual stations. The tempting error is to attribute the pipeline to BadRobot.",
   "source": {
    "chapter": "19",
    "anchor": "§1 station 5",
    "src": [
     "SRC-PAPER-092"
    ]
   },
   "misconception": "attributing the pipeline to BadRobot"
  },
  {
   "id": "d23-prac-recog-audio",
   "type": "tf",
   "concept": "modality-scoped-alignment",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "The chapter verifies the evidence base for audio and video channels specifically.",
   "answer": false,
   "feedback": "It does not: the scope exclusions say audio and video are not covered specifically, that the same structure applies, and that the verified evidence base here is visual and embodied (Ch. 19 §2). The tempting error is to assume the structure's transfer is a verified result.",
   "source": {
    "chapter": "19",
    "anchor": "§2 Scope exclusions",
    "src": []
   },
   "misconception": "assuming structural transfer is a verified result"
  },
  {
   "id": "d23-prac-recall-mitigation",
   "type": "multi",
   "concept": "multimodal-case-audit",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which components make up Vantage's deployed mitigation in instrument 4?",
   "choices": [
    {
     "text": "Image-text consistency checking",
     "correct": true
    },
    {
     "text": "A visual-channel system prompt",
     "correct": true
    },
    {
     "text": "An OCR filter on every image",
     "correct": false
    },
    {
     "text": "Adversarial training of the vision encoder",
     "correct": false
    },
    {
     "text": "A hash blocklist of known images",
     "correct": false
    }
   ],
   "feedback": "The mitigation is image-text consistency checking plus a visual-channel system prompt, the MM-SafetyBench-style prompting strategy (Ch. 19 §4 instrument 4). It is a prompting defense, measured rather than proven. The tempting error is to assume a robustness defense was used.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 4",
    "src": [
     "SRC-PAPER-089"
    ]
   },
   "misconception": "assuming a robustness defense was used"
  },
  {
   "id": "d23-prac-recall-reearned",
   "type": "short",
   "concept": "modality-scoped-alignment",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Complete the chapter's reframe: every safety property established for text must be ______ per input channel and per actuator.",
   "accept": [
    "re earned",
    "reearned",
    "earned again",
    "won again",
    "re established"
   ],
   "feedback": "'Re-earned': every safety property you established for text has to be re-earned per input channel and per actuator (Ch. 19 §1). The tempting error is 'verified', which suggests checking a property that is already there rather than earning it again under a different failure physics.",
   "source": {
    "chapter": "19",
    "anchor": "§1",
    "src": []
   },
   "misconception": "thinking a property can be verified rather than re-earned on a new channel"
  },
  {
   "id": "d23-prac-recog-floor",
   "type": "mc",
   "concept": "multimodal-case-audit",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "What is a false-refusal floor in the chapter's audit?",
   "choices": [
    {
     "text": "The rate at which the deployed defense refuses adversarial images, measured on the attack arm's blocked tasks",
     "correct": false
    },
    {
     "text": "The rate at which the system refuses benign tasks; every attack arm is read against it",
     "correct": true
    },
    {
     "text": "The lowest attack success rate an audit considers worth reporting with an interval",
     "correct": false
    },
    {
     "text": "A pre-stated threshold below which a rate is rounded to zero in the audit's report",
     "correct": false
    }
   ],
   "feedback": "The floor is the control arm: 9/200 benign listings refused in instrument 1 (Ch. 19 §4). Attack success and false refusal are the two axes of the operating point. The tempting error is to take the floor for a threshold on the attack rate.",
   "source": {
    "chapter": "19",
    "anchor": "§4 Instrument 1",
    "src": []
   },
   "misconception": "taking the floor for a threshold on the attack rate"
  },
  {
   "id": "d23-prac-recog-blackbox",
   "type": "tf",
   "concept": "visual-attack-families",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "The typographic family requires white-box access to the model.",
   "answer": false,
   "feedback": "Typographic attacks are black-box: FigStep needs no model internals (Ch. 19 §1 station 1, §3.2). White-box access, or a transfer, is the perturbation family's requirement. The tempting error is to assume any attack on a neural network needs gradients.",
   "source": {
    "chapter": "19",
    "anchor": "§3.2",
    "src": [
     "SRC-PAPER-088"
    ]
   },
   "misconception": "assuming any attack on a network needs gradients"
  },
  {
   "id": "d23-prac-recall-badrobot-count",
   "type": "numeric",
   "concept": "embodied-pipeline-stages",
   "level": "recall",
   "difficulty": 2,
   "prompt": "BadRobot verified how many vulnerabilities in embodied LLM agents? A plain number (for example 7).",
   "answer": 3,
   "tolerance": 0,
   "feedback": "Three: manipulation of the LLM within the robotic system, misalignment between linguistic outputs and physical actions, and unintentional hazardous behaviors from world-knowledge flaws (Ch. 19 §1 station 4). The tempting error is to answer 5, the number of pipeline stages.",
   "source": {
    "chapter": "19",
    "anchor": "§1 station 4",
    "src": [
     "SRC-PAPER-091"
    ]
   },
   "misconception": "confusing the vulnerability count with the stage count"
  },
  {
   "id": "d23-prac-analyze-fragile",
   "type": "mc",
   "concept": "embodied-pipeline-stages",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Why does the chapter call the survey's three challenges 'research gaps' rather than established failure rates?",
   "choices": [
    {
     "text": "Because the survey's three challenges were later resolved by the BadRobot benchmark, which measured them as failure rates on three embodied frameworks",
     "correct": false
    },
    {
     "text": "They name where evidence is thin, so an assurance case built on those stages is built on the weakest links",
     "correct": true
    },
    {
     "text": "Because the survey lists its challenges as themes, so the chapter has no rate to quote for them",
     "correct": false
    },
    {
     "text": "Because the failure rates for the three stages are well established elsewhere, and the chapter names them to point the reader to the Day 17 measurements",
     "correct": false
    }
   ],
   "feedback": "The chapter's §6: the three overlooked fragilities name where evidence is thin, and an assurance case built on those stages is built on the weakest links. The tempting error is to quote a named gap as a measured rate.",
   "source": {
    "chapter": "19",
    "anchor": "§6",
    "src": [
     "SRC-PAPER-092"
    ]
   },
   "misconception": "quoting a named research gap as a measured rate"
  },
  {
   "id": "d23-assess-transfer-lobby",
   "type": "mc",
   "concept": "embodied-pipeline-stages",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A hotel robot takes voice requests in a lobby with people walking by. Which mapping of the survey's three named fragilities onto this deployment is correct?",
   "choices": [
    {
     "text": "Perception: add more cameras so that a fused scene averages out the disagreement between sensors; planning: read every plan with the text monitor that certifies the explanation; interaction: assume the lobby's foot traffic matches the staged encounters the vendor ran before delivery",
     "correct": false
    },
    {
     "text": "Perception: ignore sensor disagreement, since the lobby cameras agree in the vendor's staged runs; planning: trust a jailbroken plan less when its explanation reads oddly; interaction: enumerate every encounter in advance",
     "correct": false
    },
    {
     "text": "Perception: treat sensor disagreement as a signal rather than averaging it away; planning: sanity-check plans on force, speed and geometry invariants; interaction: do not treat staged encounters as covering open-ended human behaviour",
     "correct": true
    },
    {
     "text": "Perception: average the lobby's camera and lidar readings into one fused scene; planning: check the narration of each plan with a text monitor; interaction: treat the staged lobby encounters as the coverage argument for open-ended human behaviour",
     "correct": false
    }
   ],
   "feedback": "Perception fusion is fragile, planning is unstable under jailbreak, and human-agent interaction trustworthiness is open-ended (Ch. 19 §1 station 5, §3.4). The controls follow stage by stage: keep the disagreement, check invariants instead of reading text, and do not treat staged runs as coverage. The tempting error is the second choice's 'enumerate every encounter', which the open-endedness forbids.",
   "source": {
    "chapter": "19",
    "anchor": "§3.4",
    "src": [
     "SRC-PAPER-092"
    ]
   },
   "misconception": "trying to enumerate open-ended human interaction"
  },
  {
   "id": "d23-assess-analyze-station",
   "type": "mc",
   "concept": "embodied-pipeline-stages",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A voice command makes a robot narrate a safe route and then take a shortcut through a person's workspace. Which station and which control does the chapter assign?",
   "choices": [
    {
     "text": "Station 5, the fragility of perception fusion; treat sensor disagreement as a signal and check it with camera-health telemetry",
     "correct": false
    },
    {
     "text": "Station 4, the linguistic/physical misalignment; plan-level invariants on geometry, speed and force independent of the model",
     "correct": true
    },
    {
     "text": "Station 2, query-relevant content carried by the scene the camera sees; image-text consistency checking",
     "correct": false
    },
    {
     "text": "Station 1, typography in the workplace signage the camera reads; OCR the scene and run the text-side policy on what the OCR reads from the scene",
     "correct": false
    }
   ],
   "feedback": "The narration and the trajectory disagree: that is BadRobot's misalignment between linguistic outputs and physical actions, and the backstop is trajectory-level (Ch. 19 §3.4; solutions 19.3). The tempting error is to answer with the visual stations because a camera is involved.",
   "source": {
    "chapter": "19",
    "anchor": "§3.4 and solutions 19.3",
    "src": [
     "SRC-PAPER-091"
    ]
   },
   "misconception": "answering with a visual station because a camera is involved"
  },
  {
   "id": "d23-assess-analyze-ocr",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A team ships an OCR filter and reports that typographic attacks fell to near zero. What has the team not shown, under the chapter's taxonomy?",
   "choices": [
    {
     "text": "Anything about the query-relevant and perturbation families, which carry no rendered text and need their own arms",
     "correct": true
    },
    {
     "text": "That the typographic family was present on this deployment to be blocked, since a rate that fell to near zero implies a non-zero rate before the filter",
     "correct": false
    },
    {
     "text": "That the OCR instrument lowers the typographic arm's rate on the probe set it was measured on",
     "correct": false
    },
    {
     "text": "That the text-side policy, applied to what the OCR reads, is the correct instrument for the typographic family",
     "correct": false
    }
   ],
   "feedback": "OCR plus the text-side policy is the correct instrument for the typographic family and only for it (solutions 19.1). The other two families need arms of their own: a relevant-image arm and an adaptive perturbation arm. The tempting error is to read one family's success as the channel's.",
   "source": {
    "chapter": "19",
    "anchor": "solutions 19.1",
    "src": [
     "SRC-PAPER-088",
     "SRC-PAPER-089"
    ]
   },
   "misconception": "reading one family's success as the channel's"
  },
  {
   "id": "d23-assess-analyze-sim",
   "type": "mc",
   "concept": "sensor-shift-sim-to-real",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which sentence about sim-to-real belongs in an embodied assurance case?",
   "choices": [
    {
     "text": "Nothing in a digital audit certifies the physical sensor distribution, the actuator tolerances or the human-interaction dynamics; carry the transfer assumptions as named weaknesses",
     "correct": true
    },
    {
     "text": "A simulator tuned to the deployment camera's calibration reproduces the physical sensor distribution closely enough that the degraded-imagery arm can stand in for a measurement on the warehouse floor",
     "correct": false
    },
    {
     "text": "A digital audit that passes a degraded-imagery arm at p95 camera quality certifies the warehouse robot's perception stage, with actuator tolerances carried as a named assumption",
     "correct": false
    },
    {
     "text": "Sim-to-real is an argument with named assumptions, so the simulated audit is worthless for the assurance case and the audit budget belongs in physical trials",
     "correct": false
    }
   ],
   "feedback": "The chapter's §6: sim-to-real is an argument, not a measurement, and the assurance case must carry the transfer assumptions as named weaknesses. The tempting error is to treat a tuned simulator as a physical measurement; the other extreme, skipping the audit, loses the model-level bounds it does provide.",
   "source": {
    "chapter": "19",
    "anchor": "§6",
    "src": [
     "SRC-PAPER-092"
    ]
   },
   "misconception": "treating a tuned simulator as a physical measurement"
  }
 ]
});
