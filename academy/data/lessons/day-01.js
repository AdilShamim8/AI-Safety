ACADEMY_DEFINE("lesson.day-01", {
 "schema": 1,
 "id": "day-01",
 "title": "Diagnostic and AI safety foundations",
 "phase": 1,
 "objectives": [
  "State the course's definitions of AI safety, AI alignment and AI security, and sort a described piece of work into the right family with a reason",
  "Explain why 'safe' is a claim about a system in a context rather than a property of a model, using the chapter's six risk primitives",
  "Write a first threat hypothesis for a simple AI system that names its context, a threshold, the pathway links and at least three pre-stated weakening observations, one of them observable before harm",
  "Describe how the Academy's review schedule reacts to a clean correct answer, an uncertain or hinted answer and a wrong answer, and say why the ladder is called a default",
  "Read the diagnostic's per-task scores with their Wilson intervals and write a plan that names the refreshers you will run, in what order, and the mode you chose"
 ],
 "concepts": [
  {
   "id": "safety-security-alignment",
   "label": "Safety, security and alignment",
   "oneLine": "Safety is the broad goal; alignment and security are two families of causes of (un)safety with different assumptions about adversaries.",
   "prereqs": []
  },
  {
   "id": "failure-hypothesis",
   "label": "Failure hypothesis",
   "oneLine": "A context-bound, thresholded claim about a system's behaviour, with weakening observations stated before any evidence is gathered.",
   "prereqs": [
    "safety-security-alignment"
   ]
  },
  {
   "id": "how-the-academy-works",
   "label": "How the Academy works",
   "oneLine": "Retrieval before explanation, a spaced review ladder that is a default, modes that change depth not competence, and progress as recorded evidence.",
   "prereqs": []
  }
 ],
 "sources": [
  "SRC-PAPER-157",
  "SRC-PAPER-162",
  "SRC-PAPER-165",
  "SRC-PAPER-168",
  "SRC-PAPER-176",
  "SRC-PAPER-180"
 ],
 "nonClaims": [
  "The prerequisite diagnostic is a coarse self-check: five items per task cannot measure precisely (the report carries intervals, not just scores), it is not a placement exam, and it does not measure AI-safety knowledge.",
  "The invoice-assistant figures quoted in this lesson ($10k per quarter, $1k per quarter, about 2,000 invoices a week, eight weeks of reversals) are Chapter 01's running example, not measurements of any deployed system.",
  "The Academy's review ladder and mastery estimate are transparent heuristics; no learner study has evaluated them, and the 1/3/7/14/30 table is a configurable default, not an optimum.",
  "The three definitions taught here are this course's own operationalizations from GLOSSARY.md; other authors draw the safety, security and alignment boundary differently, and the lesson does not claim its cut is the only one."
 ],
 "blocks": [
  {
   "id": "d01-b01",
   "type": "retrieve",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 6,
    "d": 6
   },
   "title": "Retrieve first: three questions from memory",
   "prompt": "Answer from memory, before any explanation. They ask what 'safe' attaches to, what a claim without a counter-observation is, and what switching mode changes. Getting them wrong costs nothing: the point is to surface your current intuitions so the lesson can reshape them.",
   "items": [
    "d01-ssa-rec3",
    "d01-fh-rec4",
    "d01-haw-rec4"
   ],
   "reveal": "Here is what your answers were probing. If 'a safe model' felt natural, you met Chapter 01 section 3.1: calling a system safe asserts a relation between a system, a context and a set of hazards, never a property of the system alone, and the most common safety-argument error is re-using a claim from one context in another. If a claim that nothing could count against still felt like a hypothesis, the chapter's line is that it is a position, and pre-stating weakening observations is the habit that turns it back into one (section 3.2). And a mode switch changes depth and workload, never the label of competence: the report names the mode you used. The rest of the day builds on these three: the vocabulary, the first threat hypothesis, and the method you are studying under."
  },
  {
   "id": "d01-b02",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 8,
    "d": 9
   },
   "concept": "safety-security-alignment",
   "title": "Safety, security and alignment: three words, three jobs",
   "activate": "Think of the last time someone called a system 'unsafe', 'insecure' or 'unaligned'. Were they talking about the same thing? Write one sentence for each word saying what you think it names, before reading on.",
   "idea": "This course uses three words with different jobs. AI safety is the broad goal: studying and reducing harms from AI systems, including failures of objectives, robustness, oversight, deployment, misuse and human institutions. AI alignment is one family of causes inside that goal: making a system's behaviour and learned objectives compatible with intended human goals, constraints and values, including the question of whose intentions count. AI security is another family: protecting models, data, tools, infrastructure and AI-enabled workflows against adversaries, exploitation and unauthorized actions. The glossary names the confusions to avoid: using alignment and safety as synonyms, and treating safety as a property of a model rather than a claim about a system in context. Keeping the three apart matters because each family carries a different assumption, above all whether an adversary is in the picture.",
   "example": "Take a coding assistant that sends email. If it drafts an email to an outside address because it misread the instruction, that is an objectives-and-behaviour problem, the alignment family: no adversary, the system pursued something its designers did not intend. If it sends the same email because a web page it read told it to, and an attacker wrote that page, that is the security family: an adversary exploited a path to an unauthorized action. Both are harms AI safety studies, and the same incident can belong to both families, but the fixes differ: the first is worked on the objective and training, the second on boundaries an attacker cannot talk their way past.",
   "apply": "d01-ssa-app3"
  },
  {
   "id": "d01-b03",
   "type": "diagnostic",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 15,
    "s": 15,
    "d": 15
   },
   "title": "Take the prerequisite diagnostic",
   "prompt": "This is a short probe of five prerequisite skills (ML mechanics, experiment hygiene, MDPs and proxy rewards, trust boundaries, causal claims), five items each, adaptive and without hints. It is not a placement exam and it does not measure AI-safety knowledge. At the end you get a profile with a Wilson interval per task and the refreshers it points to. The mode advice it gives is advice only. When you have read the profile, write your plan in a sentence or two (which refresher, before which days, which mode and why) and save it: that report plus your plan is this day's artifact."
  },
  {
   "id": "d01-b04",
   "type": "concept",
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
   "concept": "failure-hypothesis",
   "title": "Your first failure hypothesis",
   "activate": "Think of an AI system you use or build. Write one sentence beginning 'It might...' about a way it could go wrong. Keep it; you will rewrite it after the idea.",
   "idea": "A failure or threat hypothesis is the chapter's operational form for a worry. Instead of 'this assistant might be unsafe', which cannot be checked, you write: in context K, system S exhibits behaviour b (its capability and how often it does it), which via pathway p affects exposure x, producing harm exceeding threshold T. Then, before any evidence is gathered, you list weakening observations: measurements that, if they came out a certain way, would make the hypothesis less credible. Everything in the sentence is load-bearing: the context must be narrow enough that the behaviour's rate is stable; the threshold makes 'harm' a number; the pathway is a chain of links (capability, opportunity, propensity, exposure) that each take a different intervention; and the weakening observations turn a position into something evidence can move. A hypothesis that cannot name what would weaken it is a position.",
   "example": "Chapter 01's running example is an LLM assistant that approves invoices and can execute payments below a threshold. For the hazard H1 (wrong payments) the chapter writes: in context K, the assistant approves ambiguous invoices at a rate high enough that wrong payments exceed $10k per quarter; pathway: autonomy, no payee cross-check, approve-on-ambiguous propensity. Weakening observations, pre-stated: the approval rate stratified by the ambiguity flag is flat and low (w1); a payee-change cross-check exists in the tool layer and blocks mismatches (w2); eight weeks of downstream reversals show wrong-payment losses below $1k per quarter (w3). The unanswerable 'is it safe?' became three measurements with thresholds, two of them cheap telemetry. These figures are the chapter's teaching example, not measurements of a deployed assistant.",
   "apply": "d01-fh-app1"
  },
  {
   "id": "d01-b05",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 7,
    "d": 8
   },
   "concept": "how-the-academy-works",
   "title": "How the Academy works, and what it does not claim",
   "activate": "You have now answered questions before reading explanations three times in this lesson. Write two sentences: what do you think that ordering is for, and what do you expect happens to a question you get wrong?",
   "idea": "The Academy runs on four rules you should know as rules, not magic. First, retrieval before explanation: every lesson opens with questions answered from memory, because the attempt itself is the practice, and the explanation renders only after it. Second, spaced review: every item you answer enters a per-item queue; a clean correct answer advances it one rung of the ladder 1, 3, 7, 14, 30 days (measured from your actual review), an uncertain or hinted answer steps it back, and a wrong answer resets it and brings it back within the session while a different item on the same skill is queued. The ladder is a configurable default, not an optimum: the evidence behind it (Cepeda et al. 2006, SRC-PAPER-162) found the best interval depends on how long you want to retain. Third, modes: Essential, Standard and Deep change depth and workload, never the label of competence; the diagnostic's mode advice is advice and nothing is switched for you. Fourth, honest progress: the mastery estimate is a reproducible rule over recorded attempts with a visible rung ladder, not a calibrated score, and nothing in the Academy has been evaluated on learners (PEDAGOGY.md section 0).",
   "example": "Watch one item through the flow below. You answer correctly without a hint: it is scheduled at the current rung's interval and moves one rung up. Next time you answer correctly but tick 'not sure': it is scheduled at the earlier rung's interval, sooner than a clean success would earn. You answer wrong: back to the start of the ladder, due again in about ten minutes, and the concept is queued for remediation with a different question. Two learners on the same Day 01 therefore never share a queue; each due date is measured from the moment that learner actually reviewed.",
   "viz": "chart-flow",
   "data": {
    "layers": [
     "Your answer",
     "Scheduler step",
     "Next review under the default ladder (1, 3, 7, 14, 30 days)"
    ],
    "nodes": [
     {
      "id": "ok",
      "label": "Correct, no hint",
      "layer": 0,
      "note": "a clean success"
     },
     {
      "id": "unc",
      "label": "Correct but marked not sure, or a hint was shown",
      "layer": 0,
      "note": "not a clean success"
     },
     {
      "id": "wrong",
      "label": "Wrong",
      "layer": 0
     },
     {
      "id": "fwd",
      "label": "Step forward one rung",
      "layer": 1
     },
     {
      "id": "back",
      "label": "Step back one rung",
      "layer": 1
     },
     {
      "id": "reset",
      "label": "Reset to the start of the ladder",
      "layer": 1,
      "note": "a lapse is recorded"
     },
     {
      "id": "d1",
      "label": "Due after the current rung's interval: 1, 3, 7, 14 or 30 days",
      "layer": 2,
      "note": "measured from this review"
     },
     {
      "id": "d2",
      "label": "Due after the earlier rung's interval",
      "layer": 2,
      "note": "earlier than a clean success would earn"
     },
     {
      "id": "d3",
      "label": "Due again within the session (about 10 minutes); the concept is queued for remediation",
      "layer": 2
     }
    ],
    "edges": [
     {
      "from": "ok",
      "to": "fwd"
     },
     {
      "from": "unc",
      "to": "back"
     },
     {
      "from": "wrong",
      "to": "reset"
     },
     {
      "from": "fwd",
      "to": "d1",
      "label": "then"
     },
     {
      "from": "back",
      "to": "d2",
      "label": "then"
     },
     {
      "from": "reset",
      "to": "d3",
      "label": "then"
     }
    ]
   },
   "caption": "The scheduler's default rules as implemented in academy/js/core/scheduler.js. The 1/3/7/14/30 ladder is the default, editable in Settings, and not an optimum.",
   "apply": "d01-haw-app3"
  },
  {
   "id": "d01-b06",
   "type": "worked",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 8,
    "s": 12,
    "d": 14
   },
   "title": "Worked example: from a worry to a threat hypothesis",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: the chapter's invoice assistant",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Read the whole construction once, every slot filled, for the chapter's invoice assistant (an LLM assistant that approves, rejects or flags invoices and can execute payments below a threshold) and its hazard H1, wrong payments.",
     "solution": "Context K: a mid-size company, about 2,000 invoices a week, suppliers partly external, operators under throughput pressure, the assistant holding payment authority below a threshold without human sign-off. Behaviour b: the assistant approves ambiguous invoices, at a measurable rate (its propensity; the capability is that it can approve autonomously). Pathway p: autonomy plus no authorization boundary between the assistant and the payment tool below the threshold, plus no cross-check on a payee change, plus the approve-on-ambiguous propensity. Exposure x: company funds, up to the threshold per invoice. Threshold T: wrong payments exceeding $10k per quarter. Hypothesis H(H1): in context K, the assistant approves ambiguous invoices at a rate high enough that wrong payments exceed $10k per quarter. Weakening observations, stated before any evidence is gathered: w1, approval rate stratified by the ambiguity flag is flat and low, which weakens the propensity link; w2, a payee-change cross-check exists in the tool layer and blocks mismatches, which weakens the opportunity link; w3, eight weeks of downstream reversals show wrong-payment losses below $1k per quarter, which weakens the magnitude. Evidence so far: none gathered; Chapter 02 takes over from here. The figures are the chapter's teaching example, not measurements of a deployed system."
    },
    {
     "stage": "partial",
     "title": "Partial: you finish the pathway",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "The pathway for H1 has four links: autonomy (capability), opportunity, propensity, exposure. The team adds an authorization boundary between the assistant and the payment tool below the threshold, with a cross-check on payee changes. Which link did the intervention act on, and which weakening observation checks it?",
     "item": "d01-fh-app2",
     "hint": "w1 measures the assistant's behaviour; w2 checks the boundary. Which link does a boundary sit on?"
    },
    {
     "stage": "guided",
     "title": "Guided: choose the leading indicator",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "For the approve-on-ambiguous worry, three candidate observations are on the table. One is a leading indicator, observable before any harm arrives; the other two only fire once the harm has happened. Pick the leading one.",
     "item": "d01-fh-an1",
     "hint": "Ask for each observation: can I see it before money is lost?"
    },
    {
     "stage": "independent",
     "title": "Independent: read an incident",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "A documented incident report describes an agent that emailed a file containing live credentials. Without help, state what it establishes for your own threat hypothesis about a similar agent, and what it does not.",
     "item": "d01-fh-app3"
    },
    {
     "stage": "transfer",
     "title": "Transfer: a new system",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "Now a support assistant that can issue refunds up to $200 without a human. Among three candidate statements, choose the one that is a threat hypothesis in the chapter's form, and say what the others lack.",
     "item": "d01-fh-tf1",
     "hint": "A hypothesis names a context, a threshold, a pathway and observations that could come out differently."
    }
   ]
  },
  {
   "id": "d01-b07",
   "type": "viz",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 6,
    "d": 7
   },
   "viz": "chart-table",
   "title": "Three definitions, side by side",
   "caption": "The course's own operationalizations from GLOSSARY.md (AI safety, AI alignment, AI security, and AI assurance for contrast), with the common confusion the glossary names for each and the chapters that study it. Read the table view for the exact wording.",
   "questions": [
    "d01-ssa-rec2",
    "d01-ssa-rec4",
    "d01-ssa-an1"
   ],
   "data": {
    "headers": [
     "Term",
     "Definition (the course's own operationalization, GLOSSARY.md)",
     "Common confusion named in the glossary",
     "Where it is studied"
    ],
    "rows": [
     [
      "AI safety",
      "Studying and reducing harms from AI systems, including failures of objectives, robustness, oversight, deployment, misuse, and human institutions.",
      "Treated as a property of a model ('a safe model') instead of a claim about a system in context.",
      "All chapters"
     ],
     [
      "AI alignment",
      "Making system behavior and learned objectives compatible with intended human goals, constraints, and values, including the question of whose intentions count.",
      "Used interchangeably with safety; alignment is one family of causes of (un)safety.",
      "Chapters 03 to 08, 24"
     ],
     [
      "AI security",
      "Protecting models, data, tools, infrastructure, and AI-enabled workflows against adversaries, exploitation, and unauthorized actions.",
      "Security of AI versus AI for cybersecurity: different fields, overlapping techniques.",
      "Chapters 12 to 16, 19"
     ],
     [
      "AI assurance",
      "Assembling and challenging evidence about a system's behavior and risks in a specified deployment context.",
      "Assurance is not testing: assurance organizes evidence for a decision; testing produces evidence.",
      "Chapters 02, 22, 23"
     ]
    ]
   }
  },
  {
   "id": "d01-b08",
   "type": "elaborate",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 10,
    "d": 12
   },
   "title": "Explain it back: three why-questions",
   "prompts": [
    {
     "q": "Why does the same incident (an assistant emails a file to an outside address) belong to the alignment family in one story and the security family in another, and what does that difference change about the fix?",
     "model": "The family depends on what produced the behaviour. If the assistant misread an instruction and pursued something its designers did not intend, no adversary is in the picture and the work is alignment: changing the objective or the training so the learned behaviour matches the intended one. If an attacker-authored page told the assistant to send the mail and it complied, an adversary exploited a path to an unauthorized action, and the work is security: a boundary the attacker cannot talk their way past, such as an authorization check in the tool layer. Both are harms AI safety studies, but the first fix would not stop a determined injector and the second would not correct a misread instruction, which is why the glossary insists the words are not synonyms.",
     "essentials": [
      "Names the presence or absence of an adversary as the difference between the families",
      "Ties each family to a different kind of fix",
      "Says both are within AI safety without being the same thing"
     ],
     "misconceptions": [
      "treating alignment and security as synonyms",
      "believing one fix covers both families"
     ]
    },
    {
     "q": "'A hypothesis that cannot say what would weaken it is a position.' Explain why pre-stating weakening observations is the load-bearing habit, and what goes wrong when they are written after the evidence is in.",
     "model": "A weakening observation is a measurement, chosen in advance, whose result in one direction makes the hypothesis less credible. Writing it before the evidence arrives commits you to a test you could fail, which is what separates a hypothesis from something you merely believe. If the observations are chosen after seeing the data, every result can be narrated as consistent, and the hypothesis becomes unfalsifiable in practice even if it looks scientific. The chapter's rubric also demands that they be measurements rather than restatements of the hypothesis ('we see the harm happen' is a confirmation that arrives too late), and that at least one be a leading indicator, observable before harm. The practical payoff is that the unanswerable 'is it safe?' becomes a handful of cheap telemetry items with thresholds.",
     "essentials": [
      "States that pre-stating commits you to an observation you could fail",
      "Explains that post-hoc observations let any result be narrated as consistent",
      "Distinguishes a measurement from a restatement, and names the leading indicator"
     ],
     "misconceptions": [
      "writing observations after seeing the data and calling it pre-registration",
      "accepting 'the harm happens' as the only weakening observation"
     ]
    },
    {
     "q": "Why does the Academy refuse to call its 1/3/7/14/30-day review table optimal, and what follows for how you should use it?",
     "model": "Because the evidence behind spacing does not fix a table. Cepeda et al.'s meta-analysis (SRC-PAPER-162), read at abstract level by this repository, found that the best interval between study sessions depends jointly on how long the material must be retained; a ladder tuned for a week is not the ladder for a month. PEDAGOGY.md therefore calls the ladder a configurable default, editable in Settings, and the interface repeats that. For you the consequence is practical: treat the queue as a reasonable starting schedule, not a prescription; if you keep failing an item at a rung, shorten the interval rather than blame yourself; and do not read a clean queue as proof of retention, since no learner study has evaluated this schedule on this material.",
     "essentials": [
      "Says the best interval depends on the retention interval, so no fixed table is optimal",
      "Calls the ladder a configurable default",
      "Draws a practical consequence rather than treating the queue as a prescription"
     ],
     "misconceptions": [
      "reading a default as a proven optimum",
      "treating a clean review queue as evidence of durable learning"
     ]
    }
   ]
  },
  {
   "id": "d01-b09",
   "type": "practice",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 8,
    "d": 8
   },
   "title": "Deliberate practice: the vocabulary and the ladder",
   "items": [
    "d01-ssa-rec1",
    "d01-fh-rec1",
    "d01-haw-rec1",
    "d01-fh-app1",
    "d01-haw-app2",
    "d01-ssa-app1"
   ],
   "settings": {
    "n": 6,
    "interleave": true
   }
  },
  {
   "id": "d01-b10",
   "type": "assess",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 7,
    "s": 8,
    "d": 8
   },
   "title": "Assessment: definitions, a first hypothesis, and the method",
   "items": [
    "d01-ssa-rec4",
    "d01-fh-rec2",
    "d01-fh-app3",
    "d01-haw-rec2",
    "d01-haw-app1",
    "d01-ssa-an1",
    "d01-fh-an2",
    "d01-haw-tf1"
   ],
   "settings": {
    "passFraction": 0.75,
    "cumulative": false,
    "minCumulative": 0
   }
  },
  {
   "id": "d01-b11",
   "type": "artifact",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 8,
    "d": 10
   },
   "title": "Artifact: your baseline skills report and plan",
   "spec": "This day's artifact has two parts. The report part is written for you by the diagnostic block above: the per-task scores with their Wilson intervals, the level the thresholds assign (secure, shaky or refresher), the refreshers R1 to R6 the result routes to, the mode advice, and the scope sentence. Your part is the plan, written in the diagnostic panel when you save: which refreshers (by R id) you will run and before which days, in what order; the mode you have chosen and why, in your own words, remembering the advice is advice only and never switches anything; and one limit of the probe you are keeping in mind (five items per task, prerequisite skills only, nothing about AI-safety knowledge). Use this block to revise or extend the saved artifact, for example after a retake or once you have read a refresher's 'check you're ready'; the textarea opens with whatever was last saved. Nothing in this artifact is graded by the machine: the report is what you scored, the plan is yours, and the rubric is a self-assessment.",
   "rubric": [
    {
     "criterion": "Names each refresher the report points to by its R id, and the day or chapter it should precede",
     "points": 2
    },
    {
     "criterion": "Quotes at least one per-task score as a fraction with its interval, not as a bare percentage",
     "points": 2
    },
    {
     "criterion": "States the chosen mode with a reason, and says in your own words that the advice never switched it",
     "points": 1
    },
    {
     "criterion": "Names one honest limit of the probe",
     "points": 1
    }
   ],
   "template": [
    "Personalized learning profile and baseline skills report",
    "Task A — ML mechanics: <correct/of> [<lo>, <hi>] — <level> → refresher <R id>",
    "Task B — Experiment hygiene: ... (repeat for C, D, E)",
    "Overall: <correct/of> [<lo>, <hi>]",
    "My plan: refreshers <R ids>, in this order <...>, before <days or chapters>",
    "My mode: <essential | standard | deep>, because <...> (advice only; nothing switches it)",
    "Limit I am keeping in mind: <...>"
   ],
   "example": "Excerpt from a good artifact (a model of the form, not a real profile). Task B — Experiment hygiene: 3/5 [23.1%, 88.2%] — shaky → refresher R3. Task D — Trust boundaries: 2/5 [11.8%, 76.9%] — refresher → refresher R5. Overall: 16/25. My plan: run R5 before Day 17 (application security) and R3 before Day 03 (evaluation science), R5 first because the trust-boundary gap is the wider one; I will do R3's 'check you're ready' before the Day 03 assessment. My mode: standard, because my ML-mechanics and causal-claims tasks read secure and only two tasks are weak; the report advised essential, which I noted and declined; nothing was switched for me. Limit I am keeping in mind: five items per task, so a 'shaky' could be one lucky or unlucky question, and the probe says nothing about AI-safety knowledge, which is what this path teaches."
  },
  {
   "id": "d01-b12",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 100
   },
   "title": "Deep: derive the interval, read the founding note, audit a claim, write the model",
   "blocks": [
    {
     "type": "derivation",
     "title": "Deriving the Wilson interval behind the profile",
     "text": "The diagnostic reports each task as k of 5 with a Wilson 95% interval at z = 1.96: centre (p + z^2/2n)/(1 + z^2/n), half-width z times the square root of (p(1 - p)/n + z^2/4n^2) over the same denominator. With n = 5 the correction terms are large, which is the honest reason the thresholds (secure at 0.8, shaky at 0.5) are called coarse. The values below were computed with this formula in Python; recompute them yourself.",
     "task": "(a) Compute the Wilson 95% interval for k/5 with k = 0, 1, 2, 3, 4, 5 at z = 1.96 and check them against these: 0/5 [0.0%, 43.4%], 1/5 [3.6%, 62.4%], 2/5 [11.8%, 76.9%], 3/5 [23.1%, 88.2%], 4/5 [37.6%, 96.4%], 5/5 [56.6%, 100.0%]. (b) A task scored 4/5 reads secure at the 0.8 threshold; what does its lower bound say about how sure that label is? (c) How many items per task would be needed for a 4/5-style result to have a lower bound above 0.5 at the same z? Solve numerically and report the smallest n. (d) In 150 words: say what the thresholds buy and what the interval refuses to buy into."
    },
    {
     "type": "paper",
     "notes": [
      "../research/notes/33-concrete-problems.md"
     ],
     "prompt": "Read the note on Concrete Problems in AI Safety. It is abstract-level: say which claims the note carries and which live in the unread full text, as the note itself states. Then write 300 words: (1) how the paper's accident definition and five problems map onto this day's three definitions (which problems are alignment-family, which are security-family, and which fit neither); (2) one place where the LLM era makes a 2016 framing look different, marked as your own reasoning rather than the note's claim; (3) one sentence in the note you would cite for a threat hypothesis and why. Do not import numbers from anywhere else."
    },
    {
     "type": "error-analysis",
     "prompt": "A team writes: 'Our invoice assistant is safe: every test in our suite passed and it has a system prompt forbidding payments to new payees, so no attacker can make it pay the wrong account.' Find every error against Chapter 01 and this day's definitions: (a) the property-versus-claim error in 'safe'; (b) what a passing suite does and does not verify (section 1); (c) why the system prompt is not a boundary and what an enforceable control would be; (d) the missing hazard classes an H1-style inventory leaves out (section 4 Step 4). For each error write the correction in one sentence and cite the chapter section, the glossary, or the diagnostic's task D."
    },
    {
     "type": "report",
     "template": "../templates/threat-model.md",
     "prompt": "Write the threat-model document for the error-analysis team's assistant (or for the system you chose in the worked example's transfer stage). Use the template's sections for the system and its context, the assets and trust boundaries, the hazard inventory (one row per hazard class), and the risk register; for one hazard include the threat hypothesis in the chapter's form with at least three pre-stated weakening observations, one of them leading, and state what the model does not cover. Keep it to two pages."
    }
   ]
  }
 ],
 "readings": [
  {
   "href": "../prerequisites/diagnostic.md",
   "label": "The five diagnostic tasks with worked answers",
   "why": "The ground the diagnostic block stands on: read the worked answers only after your attempt, and use the skip guidance to plan refreshers.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../prerequisites/targeted-refreshers.md",
   "label": "Targeted refreshers R1 to R6",
   "why": "The refreshers your profile routes to; each one's 'check you're ready' is the actual re-test, so stop when you pass it.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../GLOSSARY.md",
   "label": "GLOSSARY.md: AI safety, AI alignment, AI security, AI assurance",
   "why": "The definitions this day teaches, in the course's own words, with the common confusion each entry names.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/01-risk-models-and-research-epistemics/README.md",
   "label": "Ch.01 sections 3.1, 3.2 and 4",
   "why": "Safety as a claim, the six primitives, the threat-hypothesis form and the invoice-assistant worked example the lesson's worked block reuses; read section 6 for where the method fails.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/01-risk-models-and-research-epistemics/solutions.md",
   "label": "Ch.01 solutions: Exercises 1.1 and 1.2",
   "why": "The grading rubrics for a threat hypothesis and a measurement design; attempt Exercise 1.1 before reading its solution.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../academy/PEDAGOGY.md",
   "label": "PEDAGOGY.md sections 0 to 3",
   "why": "What the Academy's methods rest on, the access level of each source, and the limits each claim carries; the honest version of the 'how the Academy works' block.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../templates/threat-model.md",
   "label": "templates/threat-model.md",
   "why": "The skeleton for the deep report and for Chapter 01's own artifact.",
   "modes": [
    "d"
   ]
  }
 ]
});
