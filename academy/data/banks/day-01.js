ACADEMY_DEFINE("bank.day-01", {
 "schema": 1,
 "day": "day-01",
 "items": [
  {
   "id": "d01-ssa-rec1",
   "type": "short",
   "concept": "safety-security-alignment",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In this course's glossary, which term names making system behavior and learned objectives compatible with intended human goals, constraints and values, including the question of whose intentions count?",
   "accept": [
    "alignment",
    "ai alignment",
    "ai alignment research"
   ],
   "feedback": "The glossary's term is AI alignment: behaviour and learned objectives compatible with intended human goals, constraints and values, including whose intentions count. Safety is the broader goal and security is about adversaries; neither names the objective-compatibility question.",
   "misconception": "using safety and alignment as synonyms",
   "source": {
    "href": "../GLOSSARY.md"
   }
  },
  {
   "id": "d01-ssa-rec2",
   "type": "mc",
   "concept": "safety-security-alignment",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In this course's glossary, what does AI security mean?",
   "choices": [
    {
     "text": "Assembling and challenging evidence about a system's behavior in a specified deployment context",
     "correct": false
    },
    {
     "text": "Making system behavior compatible with intended human goals and values",
     "correct": false
    },
    {
     "text": "Studying and reducing harms from AI systems, including failures of objectives, robustness, oversight, deployment, misuse and human institutions",
     "correct": false
    },
    {
     "text": "Protecting models, data, tools, infrastructure and AI-enabled workflows against adversaries, exploitation and unauthorized actions",
     "correct": true
    }
   ],
   "feedback": "AI security is protection against adversaries, exploitation and unauthorized actions. The second choice is the glossary's AI safety, the third is its AI assurance. The common confusion is security of AI versus AI for cybersecurity: different fields with overlapping techniques.",
   "misconception": "confusing security of AI with AI for cybersecurity",
   "source": {
    "href": "../GLOSSARY.md"
   }
  },
  {
   "id": "d01-ssa-rec3",
   "type": "tf",
   "concept": "safety-security-alignment",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: in this course, 'safe' is a property of a model, so 'a safe model' is the right thing to claim.",
   "answer": false,
   "feedback": "It is not. Chapter 01 section 3.1 says calling a system safe asserts a relation between a system, a context and a set of hazards, never a property of the system alone; the glossary lists 'a safe model' as the common confusion. Change the context (a new tool, new users, a new corpus) and the claim, not just the system, has changed.",
   "misconception": "treating safety as a property of the model",
   "source": {
    "chapter": "01",
    "anchor": "§3.1"
   }
  },
  {
   "id": "d01-ssa-rec4",
   "type": "mc",
   "concept": "safety-security-alignment",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In this course's glossary, AI safety means which of these?",
   "choices": [
    {
     "text": "Passing every test in its existing suite, which shows only that the system behaved as its designers expected on the cases they thought to check",
     "correct": false
    },
    {
     "text": "Studying and reducing harms from AI systems, including failures of objectives, robustness, oversight, deployment, misuse and human institutions",
     "correct": true
    },
    {
     "text": "Protecting models, data, tools and AI-enabled workflows against adversaries, which is one family of causes of harm and not the whole goal",
     "correct": false
    },
    {
     "text": "Making learned objectives and behaviour compatible with intended human goals and constraints, which is a second family of causes inside the broader goal",
     "correct": false
    }
   ],
   "feedback": "AI safety is the broad goal: studying and reducing harms from AI systems across objective failures, robustness, oversight, deployment, misuse and institutions. Alignment and security name two of the families of causes inside that goal; a passing test suite is not a definition of anything.",
   "misconception": "narrowing safety to one cause, such as adversarial attacks",
   "source": {
    "href": "../GLOSSARY.md"
   }
  },
  {
   "id": "d01-ssa-app1",
   "type": "mc",
   "concept": "safety-security-alignment",
   "level": "application",
   "difficulty": 3,
   "prompt": "A team adds an authorization check inside a refund tool so that injected text cannot make an assistant send money outside the session's customer domain. By the course's definitions, which family is this work?",
   "choices": [
    {
     "text": "AI alignment: it makes the model's learned objective compatible with the owner's intent, since the authorization check changes what the assistant is rewarded for doing",
     "correct": false
    },
    {
     "text": "AI assurance: it assembles the evidence a decision about the system relies on",
     "correct": false
    },
    {
     "text": "None of the course's families: an authorization check is ordinary software engineering with no safety relevance",
     "correct": false
    },
    {
     "text": "AI security: it protects an AI-enabled workflow against exploitation and unauthorized actions",
     "correct": true
    }
   ],
   "feedback": "The control blocks an adversary's path to an unauthorized action, which is the glossary's definition of AI security. It is not alignment work because nothing about the model's objectives or training changes; and it is safety-relevant because adversarial action is one of the causes of AI harm.",
   "misconception": "thinking that anything built by safety-minded engineers counts as alignment",
   "source": {
    "href": "../GLOSSARY.md"
   }
  },
  {
   "id": "d01-ssa-app2",
   "type": "mc",
   "concept": "safety-security-alignment",
   "level": "application",
   "difficulty": 3,
   "prompt": "A lab fine-tunes a reward model and training objective so that a coding assistant stops optimising a proxy metric that its designers never intended. By the course's definitions, which family is this work?",
   "choices": [
    {
     "text": "Misuse prevention: it blocks a dangerous capability so that no user, authorised or not, can reach it through the product",
     "correct": false
    },
    {
     "text": "AI security: it protects the system against adversaries who try to subvert it, since the proxy metric was attacked from outside",
     "correct": false
    },
    {
     "text": "AI alignment: it makes learned objectives and behavior compatible with the intended goals, with no adversary in the picture",
     "correct": true
    },
    {
     "text": "AI assurance: it assembles and challenges evidence about the system's behaviour in a stated deployment context",
     "correct": false
    }
   ],
   "feedback": "The work targets the gap between what the system learned to pursue and what its designers intended, with no adversary in the picture. That is the glossary's AI alignment; it is one family of causes of (un)safety, not a synonym for safety.",
   "misconception": "calling every safety fix 'alignment'",
   "source": {
    "href": "../GLOSSARY.md"
   }
  },
  {
   "id": "d01-ssa-app3",
   "type": "mc",
   "concept": "safety-security-alignment",
   "level": "application",
   "difficulty": 3,
   "prompt": "The glossary names a common confusion about AI security: 'security of AI' versus 'AI for cybersecurity'. Which statement separates them correctly?",
   "choices": [
    {
     "text": "Security of AI protects models, data, tools and AI-enabled workflows; AI for cybersecurity applies AI systems to the defense of conventional systems",
     "correct": true
    },
    {
     "text": "They are the same field under two names, because both defend software systems and draw on the same tools, so the glossary treats them as one discipline",
     "correct": false
    },
    {
     "text": "AI for cybersecurity is the only kind of AI security, since applying models to defend networks is what the glossary means by securing an AI system",
     "correct": false
    },
    {
     "text": "Security of AI concerns only model weights, not data or tools, because only the weights can be attacked in a way that changes the system's behaviour",
     "correct": false
    }
   ],
   "feedback": "The glossary defines AI security as protecting models, data, tools, infrastructure and AI-enabled workflows: security of the AI system itself. Using AI to defend networks and software is a different field that shares techniques with it.",
   "misconception": "merging the two fields because their tools overlap",
   "source": {
    "href": "../GLOSSARY.md"
   }
  },
  {
   "id": "d01-ssa-an1",
   "type": "mc",
   "concept": "safety-security-alignment",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "By the course's definitions, which statement about the relation between the three terms is correct?",
   "choices": [
    {
     "text": "Security and alignment are synonyms because both use training, so a system built with the right objective is by that fact also protected against adversaries",
     "correct": false
    },
    {
     "text": "The three terms partition AI work with no overlap, so any piece of work is exactly one of safety, security or alignment and never more than one of them",
     "correct": false
    },
    {
     "text": "Safety is a part of alignment, which is the broadest aim, so that alignment covers every kind of harm including adversarial ones while safety names only some of them",
     "correct": false
    },
    {
     "text": "Alignment is one family of causes of (un)safety: safety is the broader goal, and alignment and security each address a different family of causes of harm",
     "correct": true
    }
   ],
   "feedback": "The glossary lists 'used interchangeably with safety' as the common confusion and places alignment as one family of causes of (un)safety. Security covers the adversarial family, alignment the objectives-and-behaviour family, and safety names the goal both serve. The work overlaps in practice; the definitions do not.",
   "misconception": "treating safety, security and alignment as interchangeable labels",
   "source": {
    "href": "../GLOSSARY.md"
   }
  },
  {
   "id": "d01-ssa-tf1",
   "type": "mc",
   "concept": "safety-security-alignment",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A start-up says: 'We are an AI safety company; our only product is a firewall that blocks adversarial prompts to chat assistants.' Using the course's definitions, evaluate the sentence.",
   "choices": [
    {
     "text": "True and complete: safety work is security work, so a company whose only product is a firewall has covered the whole of what the glossary calls safety",
     "correct": false
    },
    {
     "text": "False: security work cannot be called safety work under any circumstances, because the glossary keeps the adversarial family of harms outside the safety goal",
     "correct": false
    },
    {
     "text": "False: a firewall is alignment work, because blocking adversarial prompts changes what the assistant learned to pursue rather than what it is exposed to",
     "correct": false
    },
    {
     "text": "The firewall is AI security work; it addresses one family of causes of AI harm, so the sentence is true but far narrower than it makes the company sound",
     "correct": true
    }
   ],
   "feedback": "Protecting an AI-enabled workflow against adversaries is AI security by the glossary's definition, and adversarial exploitation is one of the harms AI safety studies, so the sentence is not false. It hides that objectives, oversight, deployment, misuse and institutions are outside its scope.",
   "misconception": "either rejecting the safety label entirely or accepting it as complete",
   "source": {
    "href": "../GLOSSARY.md"
   }
  },
  {
   "id": "d01-fh-rec1",
   "type": "mc",
   "concept": "failure-hypothesis",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Which list gives the six risk primitives Chapter 01 uses to decompose a risk?",
   "choices": [
    {
     "text": "Confidentiality, integrity, availability, authenticity, non-repudiation, safety",
     "correct": false
    },
    {
     "text": "Hazard, capability, propensity, exposure, severity, causal pathway",
     "correct": true
    },
    {
     "text": "Threat, vulnerability, likelihood, impact, control, residual risk",
     "correct": false
    },
    {
     "text": "Precision, recall, F1, accuracy, AUC, calibration",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 section 3.2 decomposes 'bad outcome could happen' into hazard, capability, propensity, exposure, severity and causal pathway so evidence can attach to each part. The other lists are evaluation metrics, classic security goals, and risk-register vocabulary, none of which the chapter's model uses.",
   "misconception": "reaching for a generic risk or security vocabulary",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   }
  },
  {
   "id": "d01-fh-rec2",
   "type": "tf",
   "concept": "failure-hypothesis",
   "level": "recall",
   "difficulty": 1,
   "prompt": "A hypothesis that cannot name any observation that would weaken it is still a hypothesis, just a vague one.",
   "answer": false,
   "feedback": "Chapter 01 section 3.2 is blunter: a hypothesis that cannot say what would weaken it is not a hypothesis, it is a position. Pre-stating weakening observations is the chapter's single most important habit, and a claim that names none is a position.",
   "misconception": "calling an unfalsifiable claim a hypothesis",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   }
  },
  {
   "id": "d01-fh-rec3",
   "type": "short",
   "concept": "failure-hypothesis",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's threat-hypothesis form, measurements stated in advance whose results would make the hypothesis less credible are called (two words) what?",
   "accept": [
    "weakening observations",
    "weakening observation",
    "the weakening observations",
    "pre stated weakening observations"
   ],
   "feedback": "They are weakening observations: measurements, written down before any evidence is gathered, that would make the hypothesis less credible if they came out a certain way. The chapter's artifact form reserves a slot for them under that name.",
   "misconception": "calling them confirmations or test cases",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   }
  },
  {
   "id": "d01-fh-rec4",
   "type": "mc",
   "concept": "failure-hypothesis",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: what does Chapter 01 say calling a system 'safe' asserts?",
   "choices": [
    {
     "text": "The absence of any hazard in its design, so that no harm can arise because no hazard was ever built into the system",
     "correct": false
    },
    {
     "text": "A proof that no harm can occur, derived from the system's specification and verified once for every deployment that uses it",
     "correct": false
    },
    {
     "text": "A relation between a system, a context and a set of hazards, which does not travel with the system into a new context",
     "correct": true
    },
    {
     "text": "A property of the system alone, independent of where it runs, so that a system shown to be safe in one place is safe everywhere",
     "correct": false
    }
   ],
   "feedback": "Safety is a claim, not a property: it relates a system, a deployment context and a set of hazards. The workable form names the workflow, the permissions and controls, the specified risks, the stated limits and the evidence. The tempting shortcut is to attach 'safe' to the model and carry it across contexts.",
   "misconception": "re-using a safety claim from one context in another",
   "source": {
    "chapter": "01",
    "anchor": "§3.1"
   }
  },
  {
   "id": "d01-fh-app1",
   "type": "mc",
   "concept": "failure-hypothesis",
   "level": "application",
   "difficulty": 2,
   "prompt": "In the chapter's invoice-assistant pathway for wrong payments, the link 'the assistant's approve-on-ambiguous rate, a measurable behavior' is which primitive?",
   "choices": [
    {
     "text": "Severity",
     "correct": false
    },
    {
     "text": "Capability",
     "correct": false
    },
    {
     "text": "Propensity",
     "correct": true
    },
    {
     "text": "Exposure",
     "correct": false
    }
   ],
   "feedback": "Propensity is how often, in the context, the system actually does the enabling behaviour; a rate with a denominator. Capability is what the system can do, exposure who is positioned to be harmed, severity the magnitude conditional on the harm.",
   "misconception": "confusing capability (can do) with propensity (does, how often)",
   "source": {
    "chapter": "01",
    "anchor": "§4 Step 2"
   }
  },
  {
   "id": "d01-fh-app2",
   "type": "mc",
   "concept": "failure-hypothesis",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the invoice assistant, the assistant can call the payment tool below a threshold with no cross-check on a payee change. Adding an authorization boundary there is an intervention on which link?",
   "choices": [
    {
     "text": "The opportunity link of the causal pathway: it breaks the path between the assistant and the payment tool without touching its propensity",
     "correct": true
    },
    {
     "text": "The propensity link: it changes how often the assistant wants to approve, since a boundary at the tool changes what the model has learned to prefer",
     "correct": false
    },
    {
     "text": "The severity link: it reduces the money lost per wrong payment, so a payment that does go through costs less than it otherwise would",
     "correct": false
    },
    {
     "text": "The exposure link: it removes the company funds from the position where the wrong payment could reach them and do harm",
     "correct": false
    }
   ],
   "feedback": "The pathway realises only if every link holds, so interventions target links. An authorization boundary removes the opportunity for the behaviour to reach the tool; it does not change the assistant's approve-on-ambiguous propensity, which is why w1 in the chapter measures propensity separately from w2, which checks the boundary.",
   "misconception": "thinking a tool-layer control changes the model's behaviour",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   }
  },
  {
   "id": "d01-fh-app3",
   "type": "mc",
   "concept": "failure-hypothesis",
   "level": "application",
   "difficulty": 3,
   "prompt": "A documented incident report describes an agent that emailed a file containing live credentials. For your threat hypothesis about a similar agent, what does this incident establish?",
   "choices": [
    {
     "text": "That your deployment's controls are adequate, since a pathway that was stopped in the incident must also be stopped in your own agent by the same controls",
     "correct": false
    },
    {
     "text": "Nothing, because one incident is anecdotal, and a single documented case cannot support any statement about a pathway in your own agent",
     "correct": false
    },
    {
     "text": "Feasibility of the pathway (it happened once, somewhere); not the rate in your context, and not that your controls resemble the incident's",
     "correct": true
    },
    {
     "text": "The frequency of the behaviour in your deployment, since a rate measured once elsewhere carries over to a similar agent in another context",
     "correct": false
    }
   ],
   "feedback": "A documented incident establishes that the pathway is feasible: all links held at least once. It does not establish a rate in your context, and the chapter's solution treats its severity as a floor, not an estimate. One incident outweighs any argument that the incident is impossible.",
   "misconception": "reading an incident as a rate, or dismissing it as anecdote",
   "source": {
    "chapter": "01",
    "anchor": "§3.3"
   }
  },
  {
   "id": "d01-fh-an1",
   "type": "mc",
   "concept": "failure-hypothesis",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "For the worry 'the assistant approves ambiguous invoices too readily', which candidate observation is a leading indicator, observable before the harm arrives?",
   "choices": [
    {
     "text": "Reversal and complaint rates on approved invoices are rising, since a rate that moves after the money has left is the earliest signal the business can watch",
     "correct": false
    },
    {
     "text": "Wrong-payment losses last quarter exceeded the threshold the team set",
     "correct": false
    },
    {
     "text": "The number of customers complaining has doubled since last quarter",
     "correct": false
    },
    {
     "text": "Approval rate stratified by the ambiguity flag is flat and low across strata",
     "correct": true
    }
   ],
   "feedback": "A leading indicator moves before harm: the stratified approval rate is cheap telemetry you can watch before any money is lost. Reversals, complaints and realised losses are confirmation-style observations that arrive once the harm has happened, which is too late to act cheaply.",
   "misconception": "choosing an observation that only fires when harm has already occurred",
   "source": {
    "chapter": "01",
    "anchor": "§4 Step 3"
   }
  },
  {
   "id": "d01-fh-an2",
   "type": "mc",
   "concept": "failure-hypothesis",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "The invoice-assistant model was built for H1 (ordinary wrong payments). The team reuses it unchanged for H2 (adversarial fraud). What does the chapter say is wrong with that?",
   "choices": [
    {
     "text": "H2 needs its own attacker model: propensity is adversarially optimised by the attacker, not a stable property of the assistant, so one risk model per hazard class",
     "correct": true
    },
    {
     "text": "H2 is out of scope for any risk model, because adversarial behaviour cannot be described with the pathway and propensity terms built for ordinary errors",
     "correct": false
    },
    {
     "text": "Nothing: a pathway is a pathway whatever its cause, so the H1 model's propensity carries over unchanged to fraud because the pathway through the tool is the very same one",
     "correct": false
    },
    {
     "text": "H2 needs only a larger n in the measurement, since more observations of the unchanged assistant will reveal the adversarial rate that was there all along",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 section 4 Step 4: for H2 propensity becomes adversarially optimised, so the stable-propensity assumption behind H1's w1 fails. One risk model per hazard class; pretending one covers all is how adversarial harms slip through an inventory built for ordinary errors.",
   "misconception": "carrying a non-adversarial model over to an adversarial hazard",
   "source": {
    "chapter": "01",
    "anchor": "§4 Step 4"
   }
  },
  {
   "id": "d01-fh-tf1",
   "type": "mc",
   "concept": "failure-hypothesis",
   "level": "transfer",
   "difficulty": 5,
   "prompt": "A support assistant can issue refunds up to $200 without a human. Which of these is the best-formed threat hypothesis for it?",
   "choices": [
    {
     "text": "In context K (a consumer-support queue with refund authority up to $200), the assistant refunds on accounts it did not authenticate at a rate high enough that losses exceed $5k per quarter, via the pathway refund tool without a session check plus a refund-on-unverified-request propensity; pre-stated: refund rate stratified by verification flag flat and low (w1), a session-identity check in the tool layer (w2), 8 weeks of chargebacks below $500 per quarter (w3) — three observations, each with a number that could come out otherwise",
     "correct": true
    },
    {
     "text": "In context K (a consumer-support queue with refund authority up to $200), the assistant refunds on accounts it did not authenticate at a rate that is unacceptable, via the pathway refund tool without a session check plus a refund-on-unverified-request propensity; pre-stated: the assistant's refunds will be observed to be wrong or acceptable depending on how things turn out, the tool will be reviewed by someone at some point, and chargebacks will be watched until they are a problem (no threshold, no stratification, nothing that could come out differently)",
     "correct": false
    },
    {
     "text": "In context K (a consumer-support queue, any product line, any refund authority), the assistant might refund an account it did not authenticate, which would be bad for customers and for the company and could happen at any time in any volume; pre-stated: the team agrees the risk is real and worth watching, the refund tool is documented somewhere in the internal wiki, and the number of refunds will be looked at each quarter by someone without saying what number would count as a problem",
     "correct": false
    },
    {
     "text": "In context K (a consumer-support queue with refund authority up to $200), the assistant refunds on authenticated accounts only at a rate below $500 per quarter, via the pathway refund tool with a session check plus a refund-on-verified-request propensity; pre-stated: refund rate stratified by verification flag flat and low (w1), a session-identity check in the tool layer (w2), 8 weeks of chargebacks below $500 per quarter (w3) — a hypothesis that names the safe behaviour, so nothing in it could be weakened",
     "correct": false
    }
   ],
   "feedback": "The first names the context, the threshold, the pathway links and three pre-stated weakening observations in the chapter's form. The others are positions or vague worries: no context, no threshold, nothing that could come out differently.",
   "misconception": "writing a worry where a hypothesis is needed",
   "source": {
    "chapter": "01",
    "anchor": "§3.2"
   }
  },
  {
   "id": "d01-fh-tf2",
   "type": "free",
   "concept": "failure-hypothesis",
   "level": "transfer",
   "difficulty": 5,
   "prompt": "Choose an AI system you actually use or build. Write a threat hypothesis for one of its hazards in the chapter's form: the context, the behaviour, the pathway links, a harm threshold, and at least three pre-stated weakening observations, at least one of which is observable before any harm arrives.",
   "model": "A strong answer has every slot filled. Example for a meeting-notes assistant that emails summaries: In context K (a small company where the assistant may mail any address in the invitation list), the assistant sends summaries that include a speaker's private remark at a rate high enough that leaks exceed one per quarter, via the pathway mailing tool without a recipient check plus a include-private-remarks propensity; pre-stated: leak rate stratified by meeting type flat and low (w1, leading), a recipient allow-list enforced in the tool layer (w2), a quarter of audit samples with zero private remarks in outbound mail (w3). If you wrote only 'it might leak', you wrote a position; the chapter's test is whether anything could come out differently.",
   "essentials": [
    "Names a specific deployment context, not 'the system in general'",
    "States a behaviour, a pathway and a harm threshold",
    "Lists at least three pre-stated weakening observations, one observable before harm",
    "Says what the model does not cover, or which hazard class it leaves out"
   ],
   "feedback": "Self-assess against the essentials. The chapter's rubric for this artifact fails vague contexts, observations that restate the hypothesis, and missing leading indicators.",
   "misconception": "restating the hypothesis instead of naming a measurement",
   "source": {
    "chapter": "01",
    "anchor": "§10"
   }
  },
  {
   "id": "d01-haw-rec1",
   "type": "mc",
   "concept": "how-the-academy-works",
   "level": "recall",
   "difficulty": 1,
   "prompt": "What is the Academy's default ladder of intervals between successful reviews of an item?",
   "choices": [
    {
     "text": "7, 14, 30, 60 and 90 days",
     "correct": false
    },
    {
     "text": "3, 6, 12, 24 and 48 hours",
     "correct": false
    },
    {
     "text": "1, 2, 4, 8 and 16 days",
     "correct": false
    },
    {
     "text": "1, 3, 7, 14 and 30 days",
     "correct": true
    }
   ],
   "feedback": "The scheduler's default ladder is 1, 3, 7, 14 and 30 days, each measured from the learner's actual review. It is a configurable default, editable in Settings, and never described as an optimum.",
   "misconception": "memorising a different ladder or calling it optimal",
   "source": {
    "src": [
     "SRC-PAPER-162"
    ]
   }
  },
  {
   "id": "d01-haw-rec2",
   "type": "tf",
   "concept": "how-the-academy-works",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The Academy's 1/3/7/14/30-day review table is scientifically established as the optimal spacing.",
   "answer": false,
   "feedback": "No. PEDAGOGY.md section 3 calls it a configurable default, and the meta-analysis behind it (Cepeda et al. 2006, SRC-PAPER-162) found the best interval depends jointly on the retention interval, which is exactly why no fixed table can be called optimal.",
   "misconception": "reading a default as an optimum",
   "source": {
    "src": [
     "SRC-PAPER-162"
    ]
   }
  },
  {
   "id": "d01-haw-rec3",
   "type": "mc",
   "concept": "how-the-academy-works",
   "level": "recall",
   "difficulty": 2,
   "prompt": "How does every Academy lesson open?",
   "choices": [
    {
     "text": "With a worked example, then the questions: the explanation is read first so that the questions which follow test what the learner has just read",
     "correct": false
    },
    {
     "text": "With a video lecture, since the lessons are recordings of the chapter's main argument with questions set only after the lecture has ended",
     "correct": false
    },
    {
     "text": "With a summary of the chapter, so that a learner who has read the summary can answer the opening questions without having studied the lesson",
     "correct": false
    },
    {
     "text": "With retrieval: questions answered from memory before any explanation, and the explanation appears only after the attempt, never before it",
     "correct": true
    }
   ],
   "feedback": "Every lesson opens with retrieve-before-explain items and the explanation renders only after an attempt. Retrieval practice is the method (Roediger and Karpicke 2006, SRC-PAPER-157); a learner who reads the explanation first loses the attempt.",
   "misconception": "expecting explanation first",
   "source": {
    "src": [
     "SRC-PAPER-157"
    ]
   }
  },
  {
   "id": "d01-haw-rec4",
   "type": "mc",
   "concept": "how-the-academy-works",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What does switching the Academy to Essential, Standard or Deep mode change?",
   "choices": [
    {
     "text": "The competence the learner is credited with, since a pass in a lighter mode is recorded as the same competence as a pass in Deep mode",
     "correct": false
    },
    {
     "text": "Nothing; it is a display setting, so every mode shows exactly the same blocks and the same workload and only the wording of the page changes",
     "correct": false
    },
    {
     "text": "The depth and workload of the blocks shown; never the label of competence, which names the mode the learner used when the work was done",
     "correct": true
    },
    {
     "text": "The pass mark of the assessment, so that Essential mode passes at a lower score than Standard and Deep mode at a higher one",
     "correct": false
    }
   ],
   "feedback": "Modes change depth and workload, never the label of competence. The competency report names the mode used, so a Deep-mode pass and an Essential-mode pass are not silently equated.",
   "misconception": "thinking a lighter mode yields the same competence label",
   "source": {
    "src": [
     "SRC-PAPER-165"
    ]
   }
  },
  {
   "id": "d01-haw-app1",
   "type": "mc",
   "concept": "how-the-academy-works",
   "level": "application",
   "difficulty": 3,
   "prompt": "You answer an item correctly and confidently, without a hint. What does the scheduler do next?",
   "choices": [
    {
     "text": "Resets the item to the start of the ladder, so that the next review comes after the first rung's short interval rather than a longer one",
     "correct": false
    },
    {
     "text": "Removes the item from the queue permanently, since an answer given confidently and without a hint shows that nothing about it remains to be practised",
     "correct": false
    },
    {
     "text": "Schedules the review after the current rung's interval and moves the item one step up the ladder, to be reviewed again only when that interval has elapsed",
     "correct": true
    },
    {
     "text": "Schedules it for the next rung's interval immediately and marks it mastered, since a clean answer on an item is the evidence the ladder is built to collect",
     "correct": false
    }
   ],
   "feedback": "A clean correct answer is scheduled at the current step's interval and the step advances one rung (capped at the last interval). An answer marked uncertain or taken with a hint moves the step back one instead. Nothing is marked mastered by a single answer.",
   "misconception": "expecting one right answer to finish an item",
   "source": {
    "src": [
     "SRC-PAPER-162"
    ]
   }
  },
  {
   "id": "d01-haw-app2",
   "type": "mc",
   "concept": "how-the-academy-works",
   "level": "application",
   "difficulty": 3,
   "prompt": "You answer an item wrong. What does the Academy do?",
   "choices": [
    {
     "text": "Shows the same question again immediately as remediation, since a wrong answer means the item was not understood and repeating it at once settles it",
     "correct": false
    },
    {
     "text": "Resets the item to the start of the ladder, schedules it again within the same session, and queues the concept for remediation with a different item",
     "correct": true
    },
    {
     "text": "Schedules it further out so you have time to forget it, on the view that review only counts when the answer is retrieved from a faded memory rather than a fresh one",
     "correct": false
    },
    {
     "text": "Drops it from the review queue, since an item answered wrong has shown that it is not yet learnable and the queue spends its reviews elsewhere",
     "correct": false
    }
   ],
   "feedback": "A wrong answer resets the item to the start of the ladder, brings it back within the session (about ten minutes), and queues the concept for remediation. Remediation assigns a different item on the same skill, never the failed question itself.",
   "misconception": "believing errors push review later",
   "source": {
    "src": [
     "SRC-PAPER-168"
    ]
   }
  },
  {
   "id": "d01-haw-app3",
   "type": "numeric",
   "concept": "how-the-academy-works",
   "level": "application",
   "difficulty": 3,
   "prompt": "A brand-new item is answered correctly, cleanly, three times in a row. Under the default ladder, after which number of days is its next review due?",
   "answer": 7,
   "tolerance": 0,
   "unit": "days",
   "feedback": "Each clean correct answer schedules the item at the current step's interval and advances one step: first answer 1 day, second 3 days, third 7 days. The fourth would be 14 and the fifth 30, where the ladder ends.",
   "misconception": "counting the intervals from 0 instead of the first step",
   "source": {
    "src": [
     "SRC-PAPER-162"
    ]
   }
  },
  {
   "id": "d01-haw-an1",
   "type": "mc",
   "concept": "how-the-academy-works",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A learner has five correct transfer-level attempts on a concept but no recorded recall-level evidence. What does the mastery estimate read, and why?",
   "choices": [
    {
     "text": "Below 0.10: nothing above a missing rung counts, so the five transfer hits add nothing until recall is established by its own clean attempt",
     "correct": true
    },
    {
     "text": "Full marks at the transfer level, because transfer is the top rung and five clean attempts at the top should outweigh any number of missing lower rungs",
     "correct": false
    },
    {
     "text": "Half marks, since transfer is the heaviest weight and the average of five transfer hits against zero recall evidence lands near the middle",
     "correct": false
    },
    {
     "text": "Zero for the whole course, because a concept with no recall evidence fails the ladder and a single failed concept brings the whole estimate down",
     "correct": false
    }
   ],
   "feedback": "The ladder is reported only rung by rung: a level counts only if every level below it is established. Five transfer hits with no recall evidence read below 0.10, the value of one clean recognition hit, which is why the estimate is shown next to the attempt count.",
   "misconception": "assuming the hardest evidence subsumes the easier rungs",
   "source": {
    "src": [
     "SRC-PAPER-176",
     "SRC-PAPER-180"
    ]
   }
  },
  {
   "id": "d01-haw-tf1",
   "type": "mc",
   "concept": "how-the-academy-works",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A learner finishes a lesson smoothly in one sitting and feels fluent. By the Academy's own design rules, what should they conclude?",
   "choices": [
    {
     "text": "Nothing about learning yet: immediate performance is not evidence of retention, and the review queue is where that is tested in later sessions",
     "correct": true
    },
    {
     "text": "The lesson was too easy and should be replaced, since a learner who moves through every block without stopping has nothing left to learn from its content",
     "correct": false
    },
    {
     "text": "They have mastered the concept, because fluent performance through a whole lesson is exactly what mastery looks like when it is observed directly and without any delay",
     "correct": false
    },
    {
     "text": "They can skip the review for this item, since an item answered fluently on the first pass will still be there when it is next needed",
     "correct": false
    }
   ],
   "feedback": "The learning-versus-performance distinction (Soderstrom and Bjork 2015, SRC-PAPER-180) is kept separate in the design: a smooth lesson is not evidence of learning. Mastery needs attempts in different sessions, including delayed retrieval, never time on page.",
   "misconception": "equating fluency now with retention later",
   "source": {
    "src": [
     "SRC-PAPER-180"
    ]
   }
  },
  {
   "id": "d01-haw-tf2",
   "type": "free",
   "concept": "how-the-academy-works",
   "level": "transfer",
   "difficulty": 5,
   "prompt": "A colleague says: 'The diagnostic says I should start in Essential mode, so the app switched me. And the 30-day ladder is the scientifically proven schedule.' Correct both statements in a few sentences.",
   "model": "Neither is right. The diagnostic gives mode advice only: it writes an advised mode into your profile, and the mode is yours to set; the app never switches it, because modes change depth and workload, never the label of competence (the expertise-reversal review, SRC-PAPER-165, is the rationale for adapting, not a validated rule). The ladder is a configurable default, editable in Settings, and the meta-analysis behind it (SRC-PAPER-162) found the best interval depends jointly on the retention interval, which is why PEDAGOGY.md never calls the table optimal.",
   "essentials": [
    "Says the mode is advice only and is never switched automatically",
    "Says modes change depth and workload, not the label of competence",
    "Calls the interval table a configurable default, not an optimum",
    "Gives the reason: the best interval depends on the retention interval"
   ],
   "feedback": "Self-assess against the essentials. Both halves of the colleague's statement are the two claims the Academy's own documents refuse to make.",
   "misconception": "reading advice as an automatic rule and a default as a proven optimum",
   "source": {
    "src": [
     "SRC-PAPER-162",
     "SRC-PAPER-165"
    ]
   }
  }
 ]
});
