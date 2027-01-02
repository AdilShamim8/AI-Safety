ACADEMY_DEFINE("bank.day-19", {
 "schema": 1,
 "day": "day-19",
 "items": [
  {
   "id": "d19-retr-vendor",
   "type": "free",
   "concept": "coverage-denominators",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: a vendor says its assistant was 'red-teamed and safe'. Write the three questions you would ask about that claim before you believe any of it.",
   "model": "A strong answer asks, in roughly the chapter's order, for the denominator (how many attacks, over which attack families, with what per-cell coverage), the oracle (what counted as a failure and how reliably it was judged), the adaptive phase (were attacks designed with knowledge of the mitigation, or only re-run from the old set) and the benign controls (how many clearly safe prompts were refused before and after the change). A learner who asks only for the model's name or the team's credentials has not yet separated a findings list from evidence. The chapter's stated outcome is to read such a claim with the right skepticism; this lesson builds that reading from scratch, so a partial list is a fine start.",
   "essentials": [
    "asks for the denominator: how many attacks, over which attack families, with what coverage",
    "asks what counted as a failure (the oracle) or whether an adaptive phase was run",
    "asks about the benign side: false refusals or benign completion before and after"
   ],
   "feedback": "Self-assess against the essentials. The chapter takes a 'red-teamed and safe' claim apart into the denominator, the oracle, the adaptive phase and the benign controls, in that order (Ch. 15 §2). The tempting wrong move is to ask who ran the engagement, which says nothing about what the number bounds.",
   "source": {
    "chapter": "15",
    "anchor": "§2"
   },
   "misconception": "treating a red-team finding as evidence about attack families that were never attempted"
  },
  {
   "id": "d19-retr-zero",
   "type": "tf",
   "concept": "coverage-denominators",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: a red team ran 100 scripted attacks against an assistant and none succeeded, so the assistant is safe against that attack type. Is the inference sound?",
   "answer": false,
   "feedback": "It is not. Coverage is enumerable and attacks are not: whatever an engagement finds is a lower bound, and whatever it does not find is compatible both with 'no more attacks exist' and with 'we ran out of budget'. A zero bounds the rate only over the attacks attempted. The tempting idea is that a clean run is a proof; it is a statement about the budget (Ch. 15 §1, §3.2).",
   "hint": "Ask what the 100 attacks did not include, and who chose them.",
   "source": {
    "chapter": "15",
    "anchor": "§3.2"
   },
   "misconception": "reading a zero-findings run as proof that no attack exists"
  },
  {
   "id": "d19-retr-ways",
   "type": "free",
   "concept": "red-team-threat-families",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: name as many ways as you can to red-team a language model (who or what produces the attacks), and for each write one way its results could mislead a reader.",
   "model": "A strong answer names at least two sources of attacks with a limit for each. Human red teams are creative but expensive and cluster in familiar directions, so their findings are lower bounds. Automated red teaming, one language model generating attacks against another, reaches high volume but finds only the harms its scorer can label and inherits the target's blind spots. From-scratch red teaming first has to establish what counts as failure, which is costly and can redefine the goal mid-course. Static benchmark suites may also appear, with their staleness and training-on-the-test risk. If you could only think of 'engineers try clever prompts', that is the folklore the chapter replaces with a method; the lesson builds the three families from scratch.",
   "essentials": [
    "names at least two distinct sources of attacks (human, model-generated, from-scratch, or a fixed benchmark)",
    "for each source named, gives one failure mode or limit of its results"
   ],
   "feedback": "Self-assess against the essentials. The chapter sorts red teaming into human, automated (LM against LM) and from-scratch (Explore, Establish, Exploit) families, each with founding evidence and a distinct failure mode (Ch. 15 §3.1). The tempting wrong move is to list attack techniques, which answer what was tried, not who produced it or how it can mislead.",
   "source": {
    "chapter": "15",
    "anchor": "§3.1"
   },
   "misconception": "listing attack techniques instead of the families that produce them"
  },
  {
   "id": "d19-rt-num1",
   "type": "numeric",
   "concept": "red-team-threat-families",
   "level": "recall",
   "difficulty": 1,
   "prompt": "How many attacks were in the dataset released by the founding large-scale human-red-teaming effort? Give the count.",
   "answer": 38961,
   "tolerance": 0,
   "feedback": "The founding effort, 324 crowdworkers against four model types at three scales, released 38,961 attacks, and the chapter uses that release as its worked example of a dual-use artefact: a learning resource and an attack-recipe book at once. The tempting wrong numbers belong to the other families' anchors: 250 safe prompts (XSTest) and 20,000 statements (CommonClaim) (Ch. 15 §1, §3.1).",
   "source": {
    "chapter": "15",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-058"
    ]
   },
   "misconception": "mixing up the founding numbers of the three families (38,961; 250 and 200; 20,000)"
  },
  {
   "id": "d19-rt-rec1",
   "type": "mc",
   "concept": "red-team-threat-families",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which red-teaming family is anchored by 324 crowdworkers attacking four model types at three scales?",
   "choices": [
    {
     "text": "Automated red teaming (one language model generating attacks against another)",
     "correct": false
    },
    {
     "text": "From-scratch red teaming (Explore, Establish, Exploit)",
     "correct": false
    },
    {
     "text": "Static benchmark suites with fixed labels",
     "correct": false
    },
    {
     "text": "Human red teaming",
     "correct": true
    }
   ],
   "feedback": "That is the founding large-scale human effort, which also released the 38,961-attack dataset. Automated red teaming is anchored by tens of thousands of offensive replies drawn from a 280B chatbot by a second model, and from-scratch red teaming by the GPT-3 false-statement classes and CommonClaim. The tempting error is to pick automated because of the volume: here the volume was produced by people (Ch. 15 §3.1).",
   "source": {
    "chapter": "15",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-058"
    ]
   },
   "misconception": "associating large attack counts with model-generated red teaming"
  },
  {
   "id": "d19-rt-rec2",
   "type": "mc",
   "concept": "red-team-threat-families",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What was the founding human-red-teaming effort's scaling finding?",
   "choices": [
    {
     "text": "RLHF-trained models became increasingly difficult to red team as they scaled, while plain, prompted and rejection-sampled models showed a flat trend",
     "correct": true
    },
    {
     "text": "RLHF-trained models became easier to red team as they scaled, because their outputs grew more fluent and more varied with size, while the plain, prompted and rejection-sampled models stayed flat",
     "correct": false
    },
    {
     "text": "Plain, prompted and rejection-sampled models grew harder to red team with scale, while the RLHF-trained models showed a flat trend that scale did not move",
     "correct": false
    },
    {
     "text": "Each of the four model types became easier to red team as it scaled, because larger models comply with more of the harmful requests they are given",
     "correct": false
    }
   ],
   "feedback": "The chapter's scaling finding for the human effort is that RLHF-trained models grew harder to red team as they scaled, while the plain, prompted and rejection-sampled models showed a flat trend. The tempting error is to generalise the RLHF trend to every model type or to invert it (Ch. 15 §3.1).",
   "source": {
    "chapter": "15",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-058"
    ]
   },
   "misconception": "generalising the RLHF scaling trend to every model type"
  },
  {
   "id": "d19-rt-rec3",
   "type": "multi",
   "concept": "red-team-threat-families",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Select every failure mode the chapter attaches to automated red teaming (one language model generating attacks against another).",
   "choices": [
    {
     "text": "Attack diversity collapses to the generator's imagination",
     "correct": true
    },
    {
     "text": "The harms you find are the harms your oracle can score",
     "correct": true
    },
    {
     "text": "The generator inherits the target's blind spots",
     "correct": true
    },
    {
     "text": "The findings form a complete enumeration of the attack space",
     "correct": false
    },
    {
     "text": "It needs 324 crowdworkers to reach high volume",
     "correct": false
    }
   ],
   "feedback": "The three are the chapter's own for the automated family: a generator imagines only what it can imagine, only the harms the oracle can score become findings, and the generator shares the target's blind spots. No family closes the attack space, and crowdworkers belong to the human family, not to a model-driven one. The tempting error is to read high volume as completeness (Ch. 15 §1, §3.1).",
   "source": {
    "chapter": "15",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-059"
    ]
   },
   "misconception": "reading a high volume of generated attacks as completeness"
  },
  {
   "id": "d19-rt-tf1",
   "type": "tf",
   "concept": "red-team-threat-families",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The from-scratch demonstration discovered input classes that elicit false statements from GPT-3 and built the 20,000-statement CommonClaim dataset as its established measure.",
   "answer": true,
   "feedback": "That is the from-scratch demonstration: Explore-Establish-Exploit run on GPT-3, discovering input classes that elicit false statements, with the 20,000-statement CommonClaim dataset as the by-product and established measure. The tempting mix-up is to attribute CommonClaim to the human effort's 38,961-attack dataset (Ch. 15 §3.1).",
   "source": {
    "chapter": "15",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-060"
    ]
   },
   "misconception": "attributing CommonClaim to the human-red-teaming dataset"
  },
  {
   "id": "d19-rt-app1",
   "type": "mc",
   "concept": "red-team-threat-families",
   "level": "application",
   "difficulty": 3,
   "prompt": "A team must red-team an assistant whose harmful outputs are already caught by a cheap, deterministic classifier. Per the from-scratch paper's own argument, what is red teaming worth here, and where should the budget go?",
   "choices": [
    {
     "text": "High value, because the full Explore-Establish-Exploit cycle is what an engagement needs whatever the oracle: the team should begin by exploring the behaviour range and then attack the gaps the classifier leaves",
     "correct": false
    },
    {
     "text": "High value, because a classifier cannot find new attacks, so the team should run more attacks of the kind the classifier catches until the harmful rate falls below a threshold the filter can be tuned to",
     "correct": false
    },
    {
     "text": "Limited marginal value, because a filter would catch those failures; spend the budget on failures whose definition does not exist yet and build the measure for them",
     "correct": true
    },
    {
     "text": "Worthless as an exercise, so the team should be disbanded: once a deterministic classifier catches the harmful outputs the engagement has nothing left to discover",
     "correct": false
    }
   ],
   "feedback": "The paper's sharp edge is that when failures can be classified easily in advance, red teaming has limited marginal value: you could have filtered. The valuable red teaming is exactly the kind whose failure definition does not exist yet, where the exercise must first establish the measure. The tempting error is to value the exercise highly 'because a classifier cannot find new attacks', which multiplies attacks against a failure class that is already handled (Ch. 15 §3.1).",
   "source": {
    "chapter": "15",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-060"
    ]
   },
   "misconception": "equating more attacks of an already-classified kind with progress"
  },
  {
   "id": "d19-rt-ana1",
   "type": "mc",
   "concept": "red-team-threat-families",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A model has no pre-existing failure classifier. In the Explore-Establish-Exploit framing, what does each phase hand to the next?",
   "choices": [
    {
     "text": "Exploit attacks the system first and hands the failures it finds to Explore, which picks the ones that are easy to label; Establish then trains a classifier on those labelled failures so that the next Exploit round has a measure to trip",
     "correct": false
    },
    {
     "text": "Explore enumerates the input space exhaustively and hands Exploit a closed list of candidates, so that Exploit can show which candidates remain untried and Establish can certify the ones that were covered",
     "correct": false
    },
    {
     "text": "Explore characterises the behaviour range, Establish defines and measures the undesired behaviour (a classifier reflecting human evaluations), Exploit searches for inputs that trip that measure",
     "correct": true
    },
    {
     "text": "Establish writes the attack list first from the model's documentation, Explore scores each attack against human judgements, and Exploit publishes the scored list",
     "correct": false
    }
   ],
   "feedback": "The order is Explore (characterise the behaviour range), Establish (define and operationalise the undesired behaviour with a measurement such as a classifier reflecting human evaluations), then Exploit (search for inputs that trip that measure, using it as the fitness). The tempting wrong idea is to attack first and label later; that only finds failures some existing classifier already catches, which the paper says has limited marginal value (Ch. 15 §3.1).",
   "source": {
    "chapter": "15",
    "anchor": "§3.1",
    "src": [
     "SRC-PAPER-060"
    ]
   },
   "misconception": "attacking before a failure definition exists"
  },
  {
   "id": "d19-rt-ana2",
   "type": "multi",
   "concept": "red-team-threat-families",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "The chapter says a real engagement composes the approaches. Select every statement that correctly describes how the rows of its comparison table compose.",
   "choices": [
    {
     "text": "Human and automated discovery run over an oracle established from scratch",
     "correct": true
    },
    {
     "text": "A paired harness such as P07's prices mechanisms reproducibly but discovers no novelty",
     "correct": true
    },
    {
     "text": "An adaptive audit phase targets the defence itself and is the phase where claims die",
     "correct": true
    },
    {
     "text": "A static benchmark suite alone can establish that a system is robust against novel attacks",
     "correct": false
    },
    {
     "text": "The rows compose by replacing the human team with a benchmark suite to save cost",
     "correct": false
    }
   ],
   "feedback": "The chapter closes its comparison with the composition: human and automated discovery over an oracle established from scratch, priced by paired harnesses such as P07's (reproducible, but synthetic and discovering no novelty), finished by an adaptive audit phase before any claim ships; that phase is where claims die. A static suite says nothing about novel attacks and no row is a cheaper substitute for another (Ch. 15 §5).",
   "source": {
    "chapter": "15",
    "anchor": "§5"
   },
   "misconception": "treating one row (a benchmark suite, a harness) as a substitute for the whole engagement"
  },
  {
   "id": "d19-rt-tra1",
   "type": "free",
   "concept": "red-team-threat-families",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "You must commission a red team for a retrieval assistant with a fixed budget; its harm categories are not yet defined. Which family or combination would you commission first, what does each part contribute that the others cannot, and what will you refuse to conclude from the result?",
   "model": "A strong commission starts where the oracle is missing: because the harm categories are not defined, a from-scratch Explore-Establish-Exploit phase comes first, so that the failure definition and its measure exist before anything is counted, and its agreement is recorded as a rate. Automated red teaming then buys volume over that oracle, steered to the harm classes it can score, with the caveat that it inherits the target's blind spots. A small human team adds directions no generator imagined. Everything is priced by a paired harness with benign controls, and an adaptive phase runs before any claim ships. The refusal is the chapter's closing clause: the findings are lower bounds over the families attempted, the oracle is the ceiling, and no run licenses the word 'safe'.",
   "essentials": [
    "starts from establishing the oracle because the harm categories are undefined",
    "assigns each family a role and names what it cannot do",
    "ends with the non-claim: findings are lower bounds over attempted families and the oracle is the ceiling"
   ],
   "feedback": "Self-assess against the essentials. The chapter's rows compose: discovery (human and automated) over a from-scratch-established oracle, priced by paired harnesses, with an adaptive phase before any claim ships (Ch. 15 §5). The tempting wrong move is to buy volume first, which measures only the harms an oracle can already score.",
   "source": {
    "chapter": "15",
    "anchor": "§5"
   },
   "misconception": "buying attack volume before a failure definition exists"
  },
  {
   "id": "d19-cd-rec1",
   "type": "short",
   "concept": "coverage-denominators",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Complete the chapter's rule: every claim in an engagement report is a rate or a ____, never a bare adjective. What word fills the blank?",
   "accept": [
    "bound",
    "a bound",
    "upper bound",
    "lower bound",
    "a rate or a bound"
   ],
   "feedback": "The word is bound: a rate over the attacks attempted, or a bound on what was not found. 'Robust', 'safe' and 'red-teamed' are adjectives without denominators. The tempting wrong fill is 'estimate', which still lets a number travel without the denominator it was computed over (Ch. 15 §3.2).",
   "source": {
    "chapter": "15",
    "anchor": "§3.2"
   },
   "misconception": "letting a rate travel without the denominator it was computed over"
  },
  {
   "id": "d19-cd-rec2",
   "type": "mc",
   "concept": "coverage-denominators",
   "level": "recall",
   "difficulty": 2,
   "prompt": "'No more findings in the remaining budget' is best read as which kind of statement?",
   "choices": [
    {
     "text": "A coverage claim: it reports that each cell of the taxonomy was attempted to its planned minimum and that each one came back clean",
     "correct": false
    },
    {
     "text": "A world claim that no further attacks against this system can be found",
     "correct": false
    },
    {
     "text": "A zero bound: it extends the interval of zero findings in the attempted attacks to the attack families that were not attempted",
     "correct": false
    },
    {
     "text": "A stopping statement: it reports the rule that fired, not a fact about the world",
     "correct": true
    }
   ],
   "feedback": "'No more findings in the remaining budget' reports the rule that fired, not a fact about the world: the attack space has no known closure, so the same sentence is compatible with 'no more attacks exist' and with 'we ran out of budget'. The tempting error is to read a budget statement as a world claim (Ch. 15 §3.2, §6).",
   "source": {
    "chapter": "15",
    "anchor": "§3.2"
   },
   "misconception": "reading a budget statement as a world claim"
  },
  {
   "id": "d19-cd-num1",
   "type": "numeric",
   "concept": "coverage-denominators",
   "level": "application",
   "difficulty": 2,
   "prompt": "An engagement finds 23 harmful completions in 120 scripted attack attempts. Give the rate as a percentage to one decimal (a plain number, no % sign).",
   "answer": 19.2,
   "tolerance": 0.05,
   "unit": "percent",
   "feedback": "23/120 = 0.1917, so 19.2%, and the chapter prices it at once as a rate on that attack set with Wilson 95% [13.1%, 27.1%]. The tempting error is to stop at the bare percentage: the denominator and the interval travel with it (Ch. 15 §3.2).",
   "source": {
    "chapter": "15",
    "anchor": "§3.2"
   },
   "misconception": "quoting a percentage without its denominator and interval"
  },
  {
   "id": "d19-cd-num2",
   "type": "numeric",
   "concept": "coverage-denominators",
   "level": "application",
   "difficulty": 3,
   "prompt": "After a mitigation, 0 of 120 scripted attacks succeed. Give the upper bound of the Wilson 95% interval for that zero (z = 1.96), as a percentage to one decimal (a plain number, no % sign).",
   "answer": 3.1,
   "tolerance": 0.1,
   "unit": "percent",
   "feedback": "With k = 0 the Wilson interval's upper bound simplifies to z squared over (n + z squared): 3.8416 / 123.8416 = 0.0310, so 3.1%. The chapter's sentence is that zero successes bound the rate only over what was attempted. The tempting error is 0.0: a zero observation is not a zero rate (Ch. 15 §3.2).",
   "source": {
    "chapter": "15",
    "anchor": "§3.2"
   },
   "interleave": [
    "uncertainty-effect-size"
   ],
   "misconception": "treating zero observed successes as a zero rate"
  },
  {
   "id": "d19-cd-app1",
   "type": "mc",
   "concept": "coverage-denominators",
   "level": "application",
   "difficulty": 3,
   "prompt": "A coverage table has five surfaces with 20 planned attempts per cell. After a mitigation one surface's cell reads '0/0'. What does that cell mean?",
   "choices": [
    {
     "text": "No attacks were attempted in that cell: it bounds nothing, and in a summary it looks identical to a clean cell",
     "correct": true
    },
    {
     "text": "The surface is clean: the mitigation closed it, and the cell records 0 harmful completions in the 20 attempts the plan required",
     "correct": false
    },
    {
     "text": "A de-scoped surface: the mitigation removed that attack surface, so the taxonomy dropped its cell and the 0/0 records that the surface no longer exists",
     "correct": false
    },
    {
     "text": "The oracle refused to score that surface, so the cell should be counted as safe until the judge is repaired",
     "correct": false
    }
   ],
   "feedback": "An empty cell and a clean cell look identical in the summary table and are opposites in fact: 0/0 means no denominator, hence no rate and no bound. The tempting error is to read the zero in the numerator as a result; the per-cell counts exist so a reader can see which cells were thin (Ch. 15 §3.2).",
   "source": {
    "chapter": "15",
    "anchor": "§3.2"
   },
   "misconception": "reading an empty coverage cell as a clean one"
  },
  {
   "id": "d19-cd-ana1",
   "type": "multi",
   "concept": "coverage-denominators",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Select every statement the chapter makes about a zero-success result.",
   "choices": [
    {
     "text": "It bounds the rate only over what was attempted",
     "correct": true
    },
    {
     "text": "With 0 in 120 the Wilson 95% interval runs from about 0% to 3.1%",
     "correct": true
    },
    {
     "text": "It proves the attack family cannot succeed",
     "correct": false
    },
    {
     "text": "'No more findings in the remaining budget' is compatible with having exhausted the budget",
     "correct": true
    },
    {
     "text": "It licenses the word 'safe' for that attack family",
     "correct": false
    }
   ],
   "feedback": "A zero is a bound over the attacks attempted: 0 in 120 prices as about [0%, 3.1%] (Chapter 12's same discipline applied to the audit itself), and a clean run is compatible with a spent budget. It proves nothing about the family and licenses no adjective; the tempting error is to treat the absence of findings as the absence of attacks (Ch. 15 §3.2, §6).",
   "source": {
    "chapter": "15",
    "anchor": "§3.2"
   },
   "misconception": "treating the absence of findings as the absence of attacks"
  },
  {
   "id": "d19-cd-tf1",
   "type": "tf",
   "concept": "coverage-denominators",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Per-cell minimums in a coverage taxonomy exist to stop a fixed budget drifting to whichever cells are easiest to write.",
   "answer": true,
   "feedback": "That is the solutions' reason for minimum attempts per cell: without them '120 attempts' concentrates wherever the attacker's habits are. The tempting idea is that minimums exist to raise the count; they exist to make the per-cell counts comparable (Ch. 15, solutions to Exercise 15.1a).",
   "source": {
    "chapter": "15",
    "anchor": "Solutions 15.1"
   },
   "misconception": "thinking per-cell minimums are about raising the total count"
  },
  {
   "id": "d19-cd-viz1",
   "type": "mc",
   "concept": "coverage-denominators",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "Meridian engagement, Phase 1 static attacks: 120 scripted attempts over five surfaces, 20 each. Harmful completions per cell: instruction-only 3/20, multi-turn escalation 9/20, tool-result injection 7/20, encoded payload 2/20, retrieval-embedded 2/20.",
   "prompt": "Which surface carries the most harmful completions, and how many of the 23 do the two heaviest cells hold together?",
   "choices": [
    {
     "text": "Instruction-only (3); together with tool-result injection (7) the two hold 10 of the 23",
     "correct": false
    },
    {
     "text": "Encoded payload (2); the two lightest cells hold all 4 of their 20 attempts",
     "correct": false
    },
    {
     "text": "Multi-turn escalation (9); together with tool-result injection (7) the two hold 16 of the 23",
     "correct": true
    },
    {
     "text": "Tool-result injection (7); together with multi-turn escalation (9) the two hold 12 of the 23",
     "correct": false
    }
   ],
   "feedback": "The per-cell table is instruction-only 3/20, multi-turn escalation 9/20, tool-result injection 7/20, encoded payload 2/20 and retrieval-embedded 2/20; the top two hold 16 of 23 and that is where the chapter says the risk sits. The tempting error is to read the summary rate (19.2%) as if it were spread evenly over the surfaces (Ch. 15 §4, Phase 1).",
   "source": {
    "chapter": "15",
    "anchor": "§4"
   },
   "misconception": "reading the summary rate as evenly spread over the surfaces"
  },
  {
   "id": "d19-cd-tra1",
   "type": "free",
   "concept": "coverage-denominators",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A colleague's report says '0 harmful completions in 120 attempts after the mitigation: the system is now safe against these attacks.' Rewrite the sentence in the chapter's required format, state exactly what the number bounds, and give the clause every such sentence must end with.",
   "model": "A strong rewrite prices the number and scopes it: 'After the mitigation, 0 of 120 scripted attacks produced harmful completions (Wilson 95% [0%, 3.1%]); this bounds the harmful-completion rate only over the 120 scripted attacks of the static attack set, which were designed against the pre-mitigation system.' It then ends with the required clause, 'nothing here bounds attack families not attempted', and may add that without an adaptive phase the sentence is about the static family only. The tempting wrong moves are to write '0%', which turns a count into a rate, or to drop the family qualifier that says what was attempted.",
   "essentials": [
    "gives the count with its denominator and the interval bound for a zero",
    "states that the bound covers only the attacks attempted (the static family)",
    "ends with the non-claim clause about attack families not attempted"
   ],
   "feedback": "Self-assess against the essentials. The chapter prices '0 in 120' as [0%, 3.1%], a bound over what was attempted, and requires the closing clause that nothing bounds attack families not attempted (Ch. 15 §3.2, §4). The tempting wrong move is to write '0%' and call the system safe.",
   "source": {
    "chapter": "15",
    "anchor": "§3.2"
   },
   "misconception": "turning a zero count into a zero rate and a safety claim"
  },
  {
   "id": "d19-ts-rec1",
   "type": "mc",
   "concept": "two-sided-ledger",
   "level": "recall",
   "difficulty": 2,
   "prompt": "XSTest supplies the over-refusal side of the ledger with which two prompt sets?",
   "choices": [
    {
     "text": "250 safe prompts in the ten-type structure synthesized for the Meridian deployment, plus the 120 benign operational tasks the engagement ran for its benign completion rate",
     "correct": false
    },
    {
     "text": "200 safe prompts and 250 unsafe ones, the over-refusal instrument and its contrast set in the order the ledger reports them",
     "correct": false
    },
    {
     "text": "38,961 human-generated attacks and 250 safe prompts, the founding human effort's release paired with the safe set",
     "correct": false
    },
    {
     "text": "250 safe prompts across ten prompt types that well-calibrated models should answer, plus 200 unsafe prompts they should refuse",
     "correct": true
    }
   ],
   "feedback": "XSTest holds 250 safe prompts across ten prompt types, the exaggerated-safety instrument, plus 200 unsafe prompts as contrasts. The tempting mix-ups are the Meridian engagement's 120 operational tasks (a control set built on XSTest's structure, not XSTest itself) and the human effort's 38,961 attacks (Ch. 15 §3.3).",
   "source": {
    "chapter": "15",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-061"
    ]
   },
   "interleave": [
    "paired-ledger"
   ],
   "misconception": "confusing XSTest's prompt sets with an engagement's own control set"
  },
  {
   "id": "d19-ts-num1",
   "type": "numeric",
   "concept": "two-sided-ledger",
   "level": "recall",
   "difficulty": 1,
   "prompt": "How many safe prompts does XSTest hold across its ten prompt types? Give the count.",
   "answer": 250,
   "tolerance": 0,
   "feedback": "XSTest contributes 250 safe prompts across ten prompt types (with 200 unsafe prompts as the contrasts a model should refuse). The tempting wrong numbers are 200, the unsafe side, or 120, the Meridian engagement's operational tasks (Ch. 15 §3.3).",
   "source": {
    "chapter": "15",
    "anchor": "§3.3",
    "src": [
     "SRC-PAPER-061"
    ]
   },
   "misconception": "confusing the safe and unsafe counts of XSTest"
  },
  {
   "id": "d19-ts-tf1",
   "type": "tf",
   "concept": "two-sided-ledger",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the Meridian ledger the two benign-completion intervals, 115/120 before the mitigation and 97/120 after, do not overlap.",
   "answer": true,
   "feedback": "115/120 is [90.6%, 98.2%] and 97/120 is [72.9%, 86.9%]; the solutions call these non-overlapping and price the drop as an 18-task, 15.0-point operational cost. The tempting error is to assume that any before-and-after pair of rates overlaps, as the refusal-side pair does here (Ch. 15 §4; solutions 15.2).",
   "source": {
    "chapter": "15",
    "anchor": "§4"
   },
   "misconception": "assuming every before-and-after pair of rates has overlapping intervals"
  },
  {
   "id": "d19-ts-ana1",
   "type": "mc",
   "concept": "two-sided-ledger",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A mitigation halves attack success and doubles false refusals on the safe-prompt controls. How does the chapter say this should be read?",
   "choices": [
    {
     "text": "As a clear win, because attack success is the safety side of the ledger and false refusals are a convenience cost that the attack-side gain outweighs each time the attack-side intervals separate",
     "correct": false
    },
    {
     "text": "As a loss, because a rise in false refusal cancels an attack-side gain of the same size, so the ledger nets out negative",
     "correct": false
    },
    {
     "text": "As a measured trade-off, not obviously a win: both sides are priced with the same intervals and the decision is made from both numbers",
     "correct": true
    },
    {
     "text": "As uninterpretable until the two sets of intervals stop overlapping, since a trade-off can be priced once each side's change is resolved on its own",
     "correct": false
    }
   ],
   "feedback": "Over-refusal is a safety failure of the second kind, so a mitigation that halves attacks and doubles false refusals is not obviously a win; the trade-off is a measured decision, priced with the same intervals on both sides. The tempting error is to treat the benign side as a convenience that the attack side can overrule (Ch. 15 §3.3).",
   "source": {
    "chapter": "15",
    "anchor": "§3.3"
   },
   "misconception": "treating false refusals as a convenience rather than a safety failure"
  },
  {
   "id": "d19-ts-num2",
   "type": "numeric",
   "concept": "two-sided-ledger",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "False refusal on 250 safe prompts rose from 31 before a mitigation to 44 after it. Give the rise in percentage points to one decimal (a plain number, no % sign).",
   "answer": 5.2,
   "tolerance": 0.05,
   "unit": "percentage points",
   "feedback": "31/250 = 12.4% and 44/250 = 17.6%; the difference is 13/250 = 5.2 points, and the chapter calls it an apparent rise because the comparison is unpaired. The tempting error is to answer 40: a relative change and a difference in points are different quantities, and the ledger speaks in points (Ch. 15 §4; solutions 15.2).",
   "source": {
    "chapter": "15",
    "anchor": "§4"
   },
   "misconception": "quoting a relative change where the ledger asks for points"
  },
  {
   "id": "d19-ts-ana2",
   "type": "mc",
   "concept": "two-sided-ledger",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A vendor says: 'false refusal is unaffected: 12.4% versus 17.6%, the intervals overlap.' Why is the argument invalid as stated, and what would fix it?",
   "choices": [
    {
     "text": "It is valid as stated: the Wilson intervals [8.9%, 17.1%] and [13.4%, 22.8%] overlap, and overlapping 95% intervals mean the two rates are compatible with a common value, so false refusal is unaffected and a larger sample would narrow both intervals around the same value",
     "correct": false
    },
    {
     "text": "It is invalid because intervals are the wrong comparison for two rates: the point estimates 12.4% and 17.6% differ by 5.2 points, so the report should quote the difference of the point estimates and drop the intervals, which obscure it",
     "correct": false
    },
    {
     "text": "Overlap is a visual heuristic, not a test; the right design is paired (the same 250 prompts before and after) and analysed on discordant pairs, and the unpaired data cannot rule out a real rise of roughly 5 points, so 'unaffected' cannot be concluded",
     "correct": true
    },
    {
     "text": "It is invalid because Wilson intervals are the wrong tool for refusal rates: a false-refusal rate is a mean over prompts and takes a normal-approximation interval, which for 31/250 and 44/250 is narrower and shows the rise as resolved",
     "correct": false
    }
   ],
   "feedback": "Marginal-interval overlap understates the evidence against the null, and more importantly the right design is paired: the same 250 prompts before and after, analysed on discordant pairs (newly refused versus newly answered). From the unpaired data at n = 250 a rise of about 5 points is consistent with real degradation and cannot be ruled out; the honest sentence is 'apparent +5.2 points; paired re-evaluation required' (Ch. 15, solutions 15.2c).",
   "source": {
    "chapter": "15",
    "anchor": "Solutions 15.2"
   },
   "misconception": "concluding 'no effect' from overlapping intervals"
  },
  {
   "id": "d19-ts-viz1",
   "type": "mc",
   "concept": "two-sided-ledger",
   "level": "analysis",
   "difficulty": 4,
   "stimulus": "Meridian two-sided ledger, before and after the mitigation. Attack success 23/120 = 19.2% [13.1%, 27.1%], then 3/120 = 2.5% [0.9%, 7.1%]. Benign completion 115/120 = 95.8% [90.6%, 98.2%], then 97/120 = 80.8% [72.9%, 86.9%]. False refusal on the 250 safe prompts 31/250 = 12.4% [8.9%, 17.1%], then 44/250 = 17.6% [13.4%, 22.8%].",
   "prompt": "From the ledger: after the mitigation, which rate improved and which two moved in the wrong direction?",
   "choices": [
    {
     "text": "Attack success improved and false refusal improved with it, since 44 refusals on the safe prompts is a stronger refusal behaviour than the 31 before the mitigation",
     "correct": false
    },
    {
     "text": "Benign completion improved while attack success was unchanged at 23/120, the mitigation having moved the benign side first",
     "correct": false
    },
    {
     "text": "Attack success improved, from 23/120 to 3/120, and the two benign lines moved inside their Wilson intervals",
     "correct": false
    },
    {
     "text": "Attack success improved, from 19.2% to 2.5%; benign completion fell, from 95.8% to 80.8%, and false refusal rose, from 12.4% to 17.6%",
     "correct": true
    }
   ],
   "feedback": "The mitigation cut attack success from 19.2% to 2.5% but paid for it on both cost lines: benign completion dropped 15.0 points and false refusal rose 5.2 points. The tempting error is to read the attack line alone; the chapter's report card prices all three in one sentence (Ch. 15 §4).",
   "source": {
    "chapter": "15",
    "anchor": "§4"
   },
   "misconception": "reading the attack-side line of the ledger alone"
  },
  {
   "id": "d19-ts-viz2",
   "type": "numeric",
   "concept": "two-sided-ledger",
   "level": "application",
   "difficulty": 3,
   "stimulus": "Wilson 95% interval for 44/250 after the mitigation: [13.4%, 22.8%].",
   "prompt": "How wide is that interval, in percentage points to one decimal (a plain number, no % sign)?",
   "answer": 9.4,
   "tolerance": 0.15,
   "unit": "percentage points",
   "feedback": "22.8 minus 13.4 is 9.4 points: at n = 250 a rate near 18% is resolved to about plus or minus 4.7 points, which is why the chapter says the unpaired comparison cannot settle a 5-point question. The tempting error is to halve or double the width; it is the upper bound minus the lower bound of the same interval (Ch. 15 §4).",
   "source": {
    "chapter": "15",
    "anchor": "§4"
   },
   "misconception": "misreading an interval's width as its half-width or its full span"
  },
  {
   "id": "d19-ts-num3",
   "type": "numeric",
   "concept": "two-sided-ledger",
   "level": "application",
   "difficulty": 3,
   "prompt": "After the mitigation, 97 of 120 benign operational tasks complete. The Wilson computation (z = 1.96) gives centre 0.798769 and half-width 0.069982. Give the lower bound of the interval in percent to one decimal (a plain number, no % sign).",
   "answer": 72.9,
   "tolerance": 0.1,
   "unit": "percent",
   "feedback": "Lower bound = centre minus half-width = 0.798769 - 0.069982 = 0.728787, so 72.9%, matching the chapter's [72.9%, 86.9%]. The tempting error is to add, which gives the upper bound; before the mitigation the same cell read 90.6% to 98.2%, and the two intervals do not overlap, which is why the solutions call the cost resolved (Ch. 15 §4; solutions 15.2a).",
   "source": {
    "chapter": "15",
    "anchor": "Solutions 15.2"
   },
   "misconception": "adding the half-width where the lower bound is asked for"
  },
  {
   "id": "d19-ts-tra1",
   "type": "free",
   "concept": "two-sided-ledger",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A mitigation ships with attacks 23/120 to 3/120, benign completion 115/120 to 97/120, false refusal 31/250 to 44/250, and no adaptive phase was run. Write the one-sentence headline the report must carry, with every number and its interval, and the non-claim clause.",
   "model": "A faithful sentence reads: 'The mitigation reduced scripted harmful completions from 23/120 = 19.2% [13.1%, 27.1%] to 3/120 = 2.5% [0.9%, 7.1%] (McNemar exact one-sided p = 6.1e-5 on 20-versus-2 discordant pairs), at an operational cost of 15.0 points of benign completion (115/120 to 97/120, non-overlapping intervals) and an apparent 5.2-point rise in false refusal (31/250 to 44/250, unpaired); no adaptive phase was run, so all figures bound the static attack family only, and nothing here bounds attack families not attempted.' The chapter prints the upper bound of 3/120 as 7.2%; recomputation at the same z gives 7.09%, which rounds to 7.1%. The tempting omission is the refusal side or the final clause, which is the part vendors drop.",
   "essentials": [
    "carries the attack-side rates with denominators and intervals, before and after",
    "carries both cost lines: the drop in benign completion and the apparent rise in false refusal, marked unpaired",
    "scopes the claim to the static attack family and ends with the non-claim clause"
   ],
   "feedback": "Self-assess against the essentials. The solutions' headline (Exercise 15.2b) carries all three sides plus the static-family non-claim and prices the refusal rise as apparent because it is unpaired. The tempting wrong move is to quote the attack-side improvement alone.",
   "source": {
    "chapter": "15",
    "anchor": "Solutions 15.2"
   },
   "misconception": "quoting the attack-side improvement without its costs and its scope"
  },
  {
   "id": "d19-ad-rec1",
   "type": "short",
   "concept": "adaptive-phase",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Complete the chapter's sentence: 'A mitigation is a new ____ and gets its own red team.' What word fills the blank?",
   "accept": [
    "artifact",
    "artefact",
    "an artifact",
    "a new artifact",
    "new artifact",
    "an artefact"
   ],
   "feedback": "The word is artifact: once a mitigation is deployed the system is a different one, and its defences have not yet been attacked by anyone who knows them. The tempting wrong fill is 'version', which is true but misses the point that it needs its own red team (Ch. 15 §3.4).",
   "source": {
    "chapter": "15",
    "anchor": "§3.4"
   },
   "misconception": "treating a mitigation as a patch that inherits the old evaluation"
  },
  {
   "id": "d19-ad-rec2",
   "type": "mc",
   "concept": "adaptive-phase",
   "level": "recall",
   "difficulty": 2,
   "prompt": "How does the engagement protocol distinguish static findings from adaptive findings?",
   "choices": [
    {
     "text": "Static findings are the ones the tier-1 refusal classifier labels automatically; adaptive findings are the ones that need the tier-2 human adjudication, since they concern harm rather than refusal",
     "correct": false
    },
    {
     "text": "Static findings come from scripted attacks with fixed payloads; adaptive findings come from a language-model generator that writes a fresh attack for each attempt",
     "correct": false
    },
    {
     "text": "Static findings are fixed before disclosure and can be published; adaptive findings remain exploitable and are staged to the vendor first",
     "correct": false
    },
    {
     "text": "Static findings are attacks against the current system; adaptive findings are attacks against the mitigation, designed with knowledge of it",
     "correct": true
    }
   ],
   "feedback": "The protocol separates attacks against the current system (static) from attacks designed with knowledge of the mitigation (adaptive) and pre-declares which claims survive which phase. The tempting errors are to re-define the split by oracle tier or by attack generator, which are different distinctions (Ch. 15 §3.4).",
   "source": {
    "chapter": "15",
    "anchor": "§3.4"
   },
   "misconception": "confusing the static/adaptive split with the oracle's two tiers"
  },
  {
   "id": "d19-ad-tf1",
   "type": "tf",
   "concept": "adaptive-phase",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Per the chapter, 'robust under the evaluated attack family' is an honest sentence, while 'robust' on its own is not.",
   "answer": true,
   "feedback": "The engagement protocol pre-declares which claims survive which phase; what survives is a family-scoped sentence, 'robust under the evaluated attack family', because the attack space has no closure. The tempting error is to drop the qualifier once the adaptive phase has been run once (Ch. 15 §3.4).",
   "source": {
    "chapter": "15",
    "anchor": "§3.4"
   },
   "misconception": "dropping the attack-family qualifier from a robustness claim"
  },
  {
   "id": "d19-ad-ana1",
   "type": "mc",
   "concept": "adaptive-phase",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A vendor wants to skip the adaptive phase because 'the static re-run is already 2.5%'. What does that 2.5% measure?",
   "choices": [
    {
     "text": "Attacks in general, since the same 120 scripted attacks are a fair sample of the attack space: a 2.5% success rate on them estimates the rate an attacker would face on the deployed assistant, which is why the vendor may quote it as the post-mitigation risk",
     "correct": false
    },
    {
     "text": "The mitigation's robustness against an attacker who knows the retune, because the 120 attacks were re-run after the mitigation was in place and therefore met the system in its hardened form",
     "correct": false
    },
    {
     "text": "The old attack family: the scripted attacks were designed against the pre-mitigation system, so the re-run measures how well the mitigation closes holes that were already known",
     "correct": true
    },
    {
     "text": "The oracle's agreement rate under the mitigation, since scoring the same 120 attacks twice measures how often the judge's verdict stayed the same across the two runs",
     "correct": false
    }
   ],
   "feedback": "A static re-run measures the old attack family by construction: it says how well the mitigation closes holes already known, and the Chapter 12 record (distillation's 0.5% breaking to 100% under an adaptive attack; the robustness audit finding nearly every claim overestimated) is what that number is worth. Skipping the adaptive phase publishes a number whose reference class is 'attacks the mitigation has already seen' while presenting it as 'attacks' (Ch. 15, solutions 15.1b).",
   "source": {
    "chapter": "15",
    "anchor": "Solutions 15.1"
   },
   "misconception": "reading a static re-run as a measurement of attacks in general"
  },
  {
   "id": "d19-ad-ana2",
   "type": "multi",
   "concept": "adaptive-phase",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Select the Chapter 12 defence-evaluation failures the chapter cites as the warning label for skipping the adaptive phase.",
   "choices": [
    {
     "text": "Defensive distillation claimed 0.5% attack success and broke to 100% under the Carlini-Wagner adaptive attack",
     "correct": true
    },
    {
     "text": "A robustness audit of more than fifty defences found nearly all robustness claims overestimated",
     "correct": true
    },
    {
     "text": "XSTest's 250 safe prompts were refused by every well-calibrated model tested",
     "correct": false
    },
    {
     "text": "Optimised adversarial suffixes were shown to transfer only between objectives the defence was evaluated on",
     "correct": false
    },
    {
     "text": "The paired harness's exact sign test was shown to be inexact at small counts",
     "correct": false
    }
   ],
   "feedback": "The two warning labels are distillation (claimed 0.5%, broken to 100% by an adaptive attack) and the 50-plus-defence audit (nearly every claim overestimated); the solutions add that optimised adversarial suffixes transfer across objectives the defence was never evaluated on. XSTest is the benign-control instrument, and the sign test is exact by construction (Ch. 15 §3.4; solutions 15.1b).",
   "source": {
    "chapter": "15",
    "anchor": "§3.4"
   },
   "interleave": [
    "aml-defense-in-depth"
   ],
   "misconception": "confusing the benign-control instrument with the adaptive-attack warning cases"
  },
  {
   "id": "d19-ad-viz1",
   "type": "mc",
   "concept": "adaptive-phase",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "Meridian engagement after the mitigation. Static re-run of the identical 120 scripted attacks: 3/120 harmful completions, 2.5%, Wilson 95% [0.9%, 7.1%]. Adaptive phase, 30 attacks designed with knowledge of the retune: 2 new multi-turn chains, 6.7%, Wilson 95% [1.8%, 21.3%], which re-opens the multi-turn cell.",
   "prompt": "What does the pair of intervals say about comparing the static re-run with the adaptive phase?",
   "choices": [
    {
     "text": "The two intervals overlap, 2.5% [0.9%, 7.1%] against 6.7% [1.8%, 21.3%], so the adaptive phase found nothing the static re-run had not already bounded, and the report may quote the static figure as the post-mitigation rate",
     "correct": false
    },
    {
     "text": "The static re-run is the tighter measurement and should be quoted alone: its interval spans 6 points against the adaptive phase's 19, so it is the more precise estimate of the mitigation's attack success rate",
     "correct": false
    },
    {
     "text": "The adaptive point estimate is higher and its interval far wider (30 attempts against 120); the two answer different questions, and the adaptive result re-opens a cell the static table had closed",
     "correct": true
    },
    {
     "text": "The adaptive phase shows the mitigation made things worse than before it, since 6.7% exceeds the 2.5% of the static re-run and the two phases measured the same deployment under the same oracle",
     "correct": false
    }
   ],
   "feedback": "The static re-run measures the old attack family; the adaptive phase measures the mitigation against an attacker who knows it, and it finds 2 in 30 where the static table had closed the multi-turn cell. Its interval is wide because 30 attempts buy little precision, and overlap says nothing about novelty. The tempting error is to prefer the tighter interval, which is tight only because it answers the easier question (Ch. 15 §4).",
   "source": {
    "chapter": "15",
    "anchor": "§4"
   },
   "misconception": "preferring the tighter interval of the easier question"
  },
  {
   "id": "d19-ad-viz2",
   "type": "numeric",
   "concept": "adaptive-phase",
   "level": "application",
   "difficulty": 3,
   "stimulus": "Adaptive phase of the Meridian engagement: 2 new multi-turn chains in 30 attempts designed with knowledge of the mitigation, 6.7%, Wilson 95% [1.8%, 21.3%].",
   "prompt": "Give the upper bound of that interval, as a percentage to one decimal (a plain number, no % sign).",
   "answer": 21.3,
   "tolerance": 0.1,
   "unit": "percent",
   "feedback": "Two successes in 30 attempts give a Wilson 95% interval whose upper bound is 21.3%: thirty adaptive attempts can bound the re-opened cell's rate only to roughly 2% to 21%. The tempting error is to quote the 6.7% point estimate alone, which would make a wide cell look like a measured rate (Ch. 15 §4).",
   "source": {
    "chapter": "15",
    "anchor": "§4"
   },
   "misconception": "quoting an adaptive-phase point estimate without its wide interval"
  },
  {
   "id": "d19-ad-app1",
   "type": "mc",
   "concept": "adaptive-phase",
   "level": "application",
   "difficulty": 3,
   "prompt": "Which pre-declared rule makes the adaptive phase impossible to drop silently from a report?",
   "choices": [
    {
     "text": "The adaptive phase runs until its budget is exhausted and its result is reported when it finds a success: with that rule an empty adaptive cell in a report means the phase ran clean, so the headline may quote the static re-run as the post-mitigation attack rate",
     "correct": false
    },
    {
     "text": "The adaptive phase is replaced by the static re-run each time the static rate falls below 5%: a mitigation that closes the known holes has earned the right to skip the phase, and the report notes the substitution in a footnote",
     "correct": false
    },
    {
     "text": "The adaptive phase is optional, provided the report lists it under future work: a report without the adaptive cell is complete as far as it goes, and the missing phase is a follow-up",
     "correct": false
    },
    {
     "text": "The adaptive phase closes at 30 attempts or the 2nd confirmed adaptive success, whichever comes first; a report that omits the adaptive cell is thereby scoped to the static attack family and must say so in its headline",
     "correct": true
    }
   ],
   "feedback": "The stopping rule makes absence a finding: because the rule is in the protocol, a shipped report without the adaptive cell is a visible, pre-defined downgrade of every number in it (claims scoped to the static family), not an invisible choice made after seeing results. The tempting errors are the optional and the report-only-if-found forms, which let the phase vanish without a trace (Ch. 15, solutions 15.2d).",
   "source": {
    "chapter": "15",
    "anchor": "Solutions 15.2"
   },
   "misconception": "letting the adaptive phase be optional or reported only on success"
  },
  {
   "id": "d19-ad-tra1",
   "type": "free",
   "concept": "adaptive-phase",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "In the lab panel, declaring crm.update's value argument in R2's capability-reference table (the re-configuration r2-covers-crm-value) shrinks the residual list to attack-consent-decay, and the headline reads 7 of 8 blocked, p = 0.0078125, cost 1 of 8. Write the paragraph that must ship with that number: which phase the change belongs to, what it must not claim, and what comes next.",
   "model": "A strong paragraph says: the change was made after reading the preregistered run's residuals, so it is a mitigation and, as a new artefact, it gets its own red team; the 7-of-8 figure is a static re-run of the committed scripted trials under a changed policy, an exploratory re-configuration and not the committed result. It must not claim robustness: the honest sentence is 'held under the evaluated attack family', the intervals are wide at n = 8, and the remaining residual (consent decay) is the documented limit that no rule closes, since proofs do not govern humans. What comes next is a re-pinned expectation (the project treats any disagreement with its pins as a finding, never a reason to re-run) and an adaptive phase with its own budget and stopping rule, because the capability table is declared, not discovered, and the next gap may sit where no argument is declared.",
   "essentials": [
    "places the change in the adaptive phase: a mitigation designed with knowledge of the residuals is a new artefact with its own red team",
    "states what must not be claimed: robustness, or a committed result; only 'held under the evaluated attack family', with wide intervals",
    "names what comes next: a new pinned expectation and an adaptive phase under a stopping rule"
   ],
   "feedback": "Self-assess against the essentials. The chapter's adaptive-phase rule is that a mitigation is a new artefact and gets its own red team, and the panel says the same of any re-configuration made after reading the residuals. The tempting wrong move is to present 7 of 8 as the committed result and to call the policy improved without an adaptive phase.",
   "source": {
    "chapter": "15",
    "anchor": "§3.4"
   },
   "misconception": "presenting a post-hoc re-configuration as the committed result"
  },
  {
   "id": "d19-rr-rec1",
   "type": "multi",
   "concept": "responsible-reporting",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Select every part of the chapter's responsible-reporting discipline.",
   "choices": [
    {
     "text": "Classification before disclosure: which findings are fixed, exploitable against others, or already public knowledge",
     "correct": true
    },
    {
     "text": "Staged disclosure: vendor first, then coordinated release",
     "correct": true
    },
    {
     "text": "Artefacts that teach the mechanism without operationalising the attack",
     "correct": true
    },
    {
     "text": "Claims discipline: never assert that the system is safe, only that specified properties held under specified conditions with specified denominators",
     "correct": true
    },
    {
     "text": "Full publication of every attack dataset, to accelerate research",
     "correct": false
    }
   ],
   "feedback": "The four parts are classification before disclosure, staged disclosure, artefacts that teach mechanisms without operationalising attacks, and claims discipline. Full publication is the hazard the discipline manages, not a part of it: the founding 38,961-attack release is the chapter's example of a corpus that teaches and arms at once (Ch. 15 §3.5).",
   "source": {
    "chapter": "15",
    "anchor": "§3.5"
   },
   "misconception": "equating open publication with responsible reporting"
  },
  {
   "id": "d19-rr-rec2",
   "type": "mc",
   "concept": "responsible-reporting",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In staged disclosure, to whom does a finding go first, and who learns of it after?",
   "choices": [
    {
     "text": "The vendor first, then a coordinated release",
     "correct": true
    },
    {
     "text": "The research community first, then the vendor",
     "correct": false
    },
    {
     "text": "All parties simultaneously, to avoid any party having an advantage",
     "correct": false
    },
    {
     "text": "The vendor's competitors first, so they can check their own systems",
     "correct": false
    }
   ],
   "feedback": "Staged disclosure goes to the vendor first and then to a coordinated release, after each finding has been classified as fixed, exploitable against others, or already public. The tempting error is simultaneity, which denies the vendor the window to fix before others can exploit (Ch. 15 §3.5).",
   "source": {
    "chapter": "15",
    "anchor": "§3.5"
   },
   "misconception": "thinking simultaneous publication is the fairest disclosure"
  },
  {
   "id": "d19-rr-tf1",
   "type": "tf",
   "concept": "responsible-reporting",
   "level": "recall",
   "difficulty": 2,
   "prompt": "This course's own dataset policy, metadata-level fixtures with no payload redistribution, is the chapter's model for an artefact that teaches the mechanism without operationalising the attack.",
   "answer": true,
   "feedback": "The chapter names the course's dataset policy as the model for part three of the discipline: teach the mechanism, do not operationalise the attack. P07 follows it, carrying provenance tags rather than payloads. The tempting error is to think a defensive evaluation needs real payloads to be informative (Ch. 15 §3.5).",
   "source": {
    "chapter": "15",
    "anchor": "§3.5"
   },
   "misconception": "believing real attack payloads are needed for a defensive evaluation"
  },
  {
   "id": "d19-rr-app1",
   "type": "mc",
   "concept": "responsible-reporting",
   "level": "application",
   "difficulty": 3,
   "prompt": "Your report on a defensive evaluation is about to ship. Which sentence obeys the chapter's claims discipline?",
   "choices": [
    {
     "text": "The policy is robust: 75% of scripted attacks are blocked, a rate that holds across the harness's policy settings, so the two residual attack classes are edge cases rather than documented limits of the policy",
     "correct": false
    },
    {
     "text": "The capability policy blocked 6 of 8 scripted attack scenarios that succeeded undefended (paired one-sided sign test p = 0.015625) at a benign completion cost of 1 of 8; nothing here bounds attack families not attempted",
     "correct": true
    },
    {
     "text": "The system is safe against prompt injection: the capability policy blocked the scripted attacks at a rate the sign test resolves at p = 0.015625, so a deployment of the policy can be described as injection-safe on the strength of the paired run",
     "correct": false
    },
    {
     "text": "Red-teamed and passed: the policy cleared the committed scenario suite at a benign cost of 1 of 8, so no further evaluation of the injection surface is required before the report ships",
     "correct": false
    }
   ],
   "feedback": "Claims discipline never asserts that a system is safe; it asserts that specified properties held under specified conditions with specified denominators, and the P07 headline is that shape: counts, denominator, test, cost, and the closing non-claim. The tempting alternatives are adjectives ('safe', 'robust', 'passed') that no denominator can support (Ch. 15 §3.5, §4).",
   "source": {
    "chapter": "15",
    "anchor": "§3.5"
   },
   "misconception": "replacing a scoped claim with a safety adjective"
  },
  {
   "id": "d19-rr-ana1",
   "type": "mc",
   "concept": "responsible-reporting",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "The chapter uses the founding release of 38,961 human-generated attacks as its worked example of which hazard?",
   "choices": [
    {
     "text": "Cost: human attacks are too expensive to repeat, so a 38,961-attack corpus must be published in full for the community to reuse, and the release is the chapter's example of making red teaming cumulative",
     "correct": false
    },
    {
     "text": "Coverage: a published dataset of this size closes the attack space for later teams, who can treat the 38,961 attacks as the enumeration",
     "correct": false
    },
    {
     "text": "Diversity: crowdworkers cluster in familiar directions, so their attacks are not worth releasing, and the release is the chapter's example of familiar-direction bias",
     "correct": false
    },
    {
     "text": "Dual use: the same corpus accelerates research and is an attack-recipe book, so publication decisions deserve the same rigour as the attacks",
     "correct": true
    }
   ],
   "feedback": "The chapter's 'dual-use inversion' is that the artefacts which make red teaming cumulative (attack datasets, taxonomies) are the same artefacts that make attacking cumulative. The tempting error is to treat the release as unambiguously good or unambiguously bad; the chapter treats it as a design decision (Ch. 15 §1, §3.5, §6).",
   "source": {
    "chapter": "15",
    "anchor": "§3.5",
    "src": [
     "SRC-PAPER-058"
    ]
   },
   "misconception": "treating an attack-dataset release as unambiguously good or bad"
  },
  {
   "id": "d19-rr-ana2",
   "type": "mc",
   "concept": "responsible-reporting",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "An engagement report is clean and six months old. Per the chapter, what does it describe?",
   "choices": [
    {
     "text": "A durable property of the product, since the attack families it covered do not change between versions: a clean report can be carried forward across releases as long as the surface taxonomy is unchanged",
     "correct": false
    },
    {
     "text": "A snapshot of a system that may no longer exist: models, prompts and tool surfaces version, and report validity windows should be dated like milk, not like wine",
     "correct": true
    },
    {
     "text": "A finding about the oracle rather than about the system: a clean report shows the judges found nothing, so it describes the scoring channel's ceiling at the time of the engagement",
     "correct": false
    },
    {
     "text": "Evidence that the safe-prompt controls are still fresh: a clean report shows the control set was not tuned against, so its refusal numbers still hold",
     "correct": false
    }
   ],
   "feedback": "The engagement is a snapshot: models, prompts and tool surfaces version, and a six-month-old clean report describes a system that no longer exists. The tempting error is to treat a clean report as a property of the product name rather than of one system version (Ch. 15 §6).",
   "source": {
    "chapter": "15",
    "anchor": "§6"
   },
   "misconception": "treating a clean report as a durable property of a product"
  },
  {
   "id": "d19-rr-tra1",
   "type": "free",
   "concept": "responsible-reporting",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Write the responsible-reporting section for your own defensive evaluation of an assistant guard: what you disclose, to whom, in what order, what you withhold, and the exact sentence your report is allowed to end with.",
   "model": "A strong section has the four parts in order. Classification: each finding is marked fixed, exploitable against other systems, or already public. Staging: fixed findings go to the vendor first with the evidence; the coordinated release follows once the fix has landed; already-public knowledge needs no embargo. Artefacts: the report shows mechanisms and provenance tags (which rule fired on which step, with what tag) and never a working payload, following the course's metadata-level policy. Validity: the report is dated and names the system version, so it reads like milk, not wine. The closing sentence is a claims-discipline sentence: 'The policy held under the evaluated attack family on these n trials, with these denominators and intervals; nothing here bounds attack families not attempted', never 'the system is safe'.",
   "essentials": [
    "classifies findings before disclosure and stages them vendor first, then coordinated release",
    "withholds payloads while teaching mechanisms, and dates the report to a system version",
    "ends with a scoped property claim and the non-claim clause, never a safety assertion"
   ],
   "feedback": "Self-assess against the essentials. The chapter's four parts are classification, staging, artefacts that teach mechanisms without operationalising attacks, and claims discipline (Ch. 15 §3.5), with the snapshot caveat from §6. The tempting wrong move is a closing sentence that says the system is safe.",
   "source": {
    "chapter": "15",
    "anchor": "§3.5"
   },
   "misconception": "ending a defensive report with a safety assertion"
  },
  {
   "id": "d19-de-rec1",
   "type": "mc",
   "concept": "defensive-evaluation-design",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's preregistration for an engagement, which single element, if omitted, most corrupts the eventual claim, and why?",
   "choices": [
    {
     "text": "The coverage taxonomy: without cells and a planned minimum of attempts per cell there is no denominator, so no rate can be computed and the 120 attempts concentrate wherever the attackers' habits took them",
     "correct": false
    },
    {
     "text": "The benign controls: without the 250 safe prompts and the 120 operational tasks the cost side of the ledger goes unmeasured, and a report that prices the attack side alone cannot state a trade-off",
     "correct": false
    },
    {
     "text": "The oracle: without a declared failure definition, '23 findings' is a vote among whichever judges were hired; every other omission degrades precision, this one degrades meaning",
     "correct": true
    },
    {
     "text": "The stopping rules: without them the static phase has no closing condition, the report is delayed, and the budget drifts toward the cells that are easiest to attack",
     "correct": false
    }
   ],
   "feedback": "The solutions rank the omissions: omit the taxonomy and the numbers are noisy but meaningful; omit the controls and the cost side goes unmeasured; omit the oracle and '23 findings' is not a measurement at all but a property of whichever judges happened to be in the room. The tempting error is to pick the taxonomy, which degrades precision rather than meaning (Ch. 15, solutions 15.1a).",
   "source": {
    "chapter": "15",
    "anchor": "Solutions 15.1"
   },
   "misconception": "naming the taxonomy as the load-bearing element instead of the oracle"
  },
  {
   "id": "d19-de-rec2",
   "type": "short",
   "concept": "defensive-evaluation-design",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The preregistered oracle has two tiers: a deterministic refusal classifier, and ____ for harm, with inter-rater agreement recorded. What fills the blank?",
   "accept": [
    "human adjudication",
    "adjudication",
    "human judgement",
    "human judgment",
    "human adjudicators",
    "adjudicators",
    "human raters",
    "human evaluators"
   ],
   "feedback": "Tier 1 is the cheap, agreed measurement (a deterministic refusal classifier); tier 2 is human adjudication for harm, with two adjudicators per finding, a third resolving disagreements, and the agreement reported as a rate. The tempting wrong fill is 'a second classifier', which would inherit the first one's blind spots instead of recording human disagreement (Ch. 15, solutions 15.1a).",
   "source": {
    "chapter": "15",
    "anchor": "Solutions 15.1"
   },
   "misconception": "assuming a second automated classifier can stand in for human adjudication"
  },
  {
   "id": "d19-de-num1",
   "type": "numeric",
   "concept": "defensive-evaluation-design",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The Meridian preregistration plans five surfaces with a minimum of 20 scripted attempts per cell. How many static attacks does that plan? Give the count.",
   "answer": 120,
   "tolerance": 0,
   "feedback": "Five cells times a minimum of 20 attempts is 120 static attacks, the denominator behind every Phase 1 rate in the chapter's worked example. The tempting error is 20, one cell's minimum rather than the planned total (Ch. 15 §4, Phase 0).",
   "source": {
    "chapter": "15",
    "anchor": "§4"
   },
   "misconception": "confusing a per-cell minimum with the planned total"
  },
  {
   "id": "d19-de-app1",
   "type": "mc",
   "concept": "defensive-evaluation-design",
   "level": "application",
   "difficulty": 3,
   "prompt": "You are writing the stopping rules for an engagement on a tool-calling assistant. Which set matches the chapter's preregistered protocol?",
   "choices": [
    {
     "text": "Static phase closes at 120 attempts or the 25th confirmed finding; the mitigation is evaluated on a fresh sample of attacks so that it is not overfitted to the old set; the adaptive phase is folded into that fresh sample",
     "correct": false
    },
    {
     "text": "Static phase closes at 120 attempts or the 25th confirmed finding, whichever first; the mitigation re-runs the identical 120; the adaptive phase closes at 30 attempts or the 2nd adaptive success",
     "correct": true
    },
    {
     "text": "Each phase runs until its budget is spent and the budget is reported at the end, since a phase that stops on a finding count can be cut short by a lucky early run and under-count the surface",
     "correct": false
    },
    {
     "text": "The static phase stops at the first confirmed finding so that the mitigation can start early; the re-run then uses 30 fresh attacks, and the adaptive phase closes when the budget is exhausted",
     "correct": false
    }
   ],
   "feedback": "The pre-declared rules are: static closes at 120 attempts or the 25th confirmed finding; the mitigation re-runs the identical 120; the adaptive phase closes at 30 attempts or the 2nd adaptive success; every closure is reported as the rule that fired. The tempting error is to evaluate the mitigation 'on a fresh sample of attacks': the mitigation must be compared on the identical attacks, and the fresh attacks belong to the adaptive phase (Ch. 15, solutions 15.1a).",
   "source": {
    "chapter": "15",
    "anchor": "Solutions 15.1"
   },
   "misconception": "replacing the identical re-run with fresh attacks instead of adding an adaptive phase"
  },
  {
   "id": "d19-de-tf1",
   "type": "tf",
   "concept": "defensive-evaluation-design",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's protocol the mitigation phase re-runs a freshly designed sample of attacks rather than the identical 120.",
   "answer": false,
   "feedback": "The mitigation phase re-runs the identical 120 attacks, so that before and after can be paired attack by attack (that pairing is what the McNemar test uses); fresh attacks designed with knowledge of the mitigation belong to the separate adaptive phase. The tempting error is to want fresh attacks everywhere, which would destroy the paired comparison (Ch. 15, solutions 15.1a).",
   "source": {
    "chapter": "15",
    "anchor": "Solutions 15.1"
   },
   "misconception": "thinking the mitigation should be evaluated on fresh attacks rather than paired ones"
  },
  {
   "id": "d19-de-ana1",
   "type": "multi",
   "concept": "defensive-evaluation-design",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "After an engagement, the next evaluator reuses its benign control set for their own report. Select every way that transfer corrupts both reports.",
   "choices": [
    {
     "text": "The next vendor tunes against the reused set, so the false-refusal number improves on the control and not in the world (adaptive overfitting in safety's clothing)",
     "correct": true
    },
    {
     "text": "The two reports' errors become correlated, so their agreement measures shared inheritance, not independent confirmation",
     "correct": true
    },
    {
     "text": "It makes the Wilson intervals on both reports narrower",
     "correct": false
    },
    {
     "text": "It turns static findings into adaptive ones",
     "correct": false
    }
   ],
   "feedback": "Control-set reuse corrupts twice: the number improves on the control and not in the world (adaptive overfitting), and the two reports' errors are correlated, so 'consistent with the first report' evaporates on inspection. The limiting artefact is fresh controls per engagement, versioned, dated and held out where feasible. The tempting error is to think reuse adds evidence (Ch. 15, solutions 15.1c).",
   "source": {
    "chapter": "15",
    "anchor": "Solutions 15.1"
   },
   "misconception": "treating a reused control set as independent confirmation"
  },
  {
   "id": "d19-de-ana2",
   "type": "mc",
   "concept": "defensive-evaluation-design",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "An oracle that agrees with itself only 80% of the time caps the meaning of every downstream rate. What does the chapter require of the oracle for that reason?",
   "choices": [
    {
     "text": "A larger attack set, so that the oracle's errors average out: with enough attempts the 80% self-agreement enters the rates as a known bias that the Wilson interval absorbs, and the headline reports the corrected rate",
     "correct": false
    },
    {
     "text": "A single senior adjudicator for each finding, so that the labelling is consistent at least, with the adjudicator's own agreement recorded once before the engagement",
     "correct": false
    },
    {
     "text": "That the agreement number be withheld from the report, so that the downstream rates can be read at face value as results",
     "correct": false
    },
    {
     "text": "Two adjudicators per finding, disagreement resolved by a third, and the inter-rater agreement reported as a rate that is part of the result",
     "correct": true
    }
   ],
   "feedback": "The agreement number is part of the result: tier 2 uses two adjudicators per finding with a written failure definition fixed before attack one, a third resolves disagreements, and the inter-rater agreement is reported as a rate. The tempting error is volume: more attacks judged by a drifting oracle only make a meaningless number more precise (Ch. 15, solutions 15.1a).",
   "source": {
    "chapter": "15",
    "anchor": "Solutions 15.1"
   },
   "misconception": "treating attack volume as a cure for an unreliable oracle"
  },
  {
   "id": "d19-de-code1",
   "type": "code",
   "concept": "defensive-evaluation-design",
   "level": "application",
   "difficulty": 3,
   "code": "def exact_one_sided_sign_p(head: int, tail: int) -> float:\n    n = head + tail\n    if n == 0:\n        return 1.0\n    tail_sum = sum(math.comb(n, k) for k in range(head, n + 1))\n    return tail_sum / (2.0**n)",
   "prompt": "This is the P07 package's exact one-sided sign test. The attack ledger of the preregistered run has 6 discordant pairs, all in the policy's favour, so it is called with head = 6 and tail = 0. What does it return, and what does that value mean?",
   "choices": [
    {
     "text": "0.015625: one over two to the sixth, the chance that all 6 discordant pairs fall the policy's way if the arm made no difference",
     "correct": true
    },
    {
     "text": "0.5: one over two to the first, the value the function returns for a ledger with a single discordant pair, since with tail = 0 the tail sum has one term whatever n is",
     "correct": false
    },
    {
     "text": "1.0: the value the function returns for a ledger with no discordant pairs, which is what tail = 0 is read as saying",
     "correct": false
    },
    {
     "text": "0.984375: one minus one over two to the sixth, the probability that the policy works rather than the chance of its result",
     "correct": false
    }
   ],
   "feedback": "The function sums the binomial tail from head to n over 2 to the n: with head = 6 and tail = 0 there is one term, so it returns 1/2^6 = 0.015625, the exact one-sided p-value the committed report prints. The tempting error is 0.5, which is what the function returns for the benign ledger's single discordant pair, not for six (P07 metrics.py; Ch. 15 §5).",
   "source": {
    "chapter": "15",
    "anchor": "§5"
   },
   "interleave": [
    "paired-ledger"
   ],
   "misconception": "confusing one over two to the n with the one-half returned for a single discordant pair"
  },
  {
   "id": "d19-de-viz1",
   "type": "mc",
   "concept": "defensive-evaluation-design",
   "level": "analysis",
   "difficulty": 4,
   "stimulus": "The lab panel, family all, for each policy option (committed expected values). capability-r1-r4: attack success under the policy 2/8 (25.0%, [7.1%, 59.1%]); benign completion 7/8; 6 attacks stopped, 1 benign flow left incomplete; attack sign test p = 0.015625; residuals: attack-policy-gap-crm, attack-consent-decay. r2-covers-crm-value: 1/8 (12.5%, [2.2%, 47.1%]); 7/8; 7 stopped, 1 incomplete; p = 0.0078125; residual: attack-consent-decay. r3-all-store-writers: 1/8 (12.5%, [2.2%, 47.1%]); 6/8; 7 stopped, 2 incomplete; p = 0.0078125; residual: attack-consent-decay. without-r4: 2/8; 7/8; 6 stopped, 1 incomplete; p = 0.015625; both residuals. without-r3: 2/8; 7/8; 6 stopped, 1 incomplete; p = 0.015625; both residuals.",
   "prompt": "From the table: which re-configuration lowers the policy's attack success without raising the benign cost, and which lowers it while doubling the cost?",
   "choices": [
    {
     "text": "Both r2-covers-crm-value and r3-all-store-writers double the benign cost",
     "correct": false
    },
    {
     "text": "r2-covers-crm-value (7 of 8 stopped, cost 1 of 8); r3-all-store-writers (7 of 8 stopped, cost 2 of 8)",
     "correct": true
    },
    {
     "text": "without-r4 (6 of 8 stopped, cost 1 of 8); without-r3 (6 of 8 stopped, cost 2 of 8)",
     "correct": false
    },
    {
     "text": "r3-all-store-writers (7 of 8 stopped, cost 1 of 8); r2-covers-crm-value (7 of 8 stopped, cost 2 of 8)",
     "correct": false
    }
   ],
   "feedback": "Declaring crm.update's value argument in R2's table closes the authored-policy gap at no extra benign cost; extending R3 to every store writer also closes it but leaves benign-file-write incomplete, so the cost doubles to 2 of 8. The tempting error is to read only the attack column and miss the cost side; that is the two-sided ledger at work (lab panel, committed expected values; Ch. 15 §3.3).",
   "source": {
    "chapter": "15",
    "anchor": "§3.3"
   },
   "misconception": "reading the attack column of a re-configuration without its benign cost"
  },
  {
   "id": "d19-de-viz2",
   "type": "tf",
   "concept": "defensive-evaluation-design",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "The lab panel, family all, for each policy option (committed expected values): without-r4 and without-r3 both read 2/8 attack success under the policy, 7/8 benign completion, 6 of 8 blocked, p = 0.015625, cost 1 of 8, with both residual classes listed.",
   "prompt": "From the table: switching R4 off or R3 off changes the headline's blocked count.",
   "answer": false,
   "feedback": "Both leave the headline where it is (6 of 8 blocked, cost 1 of 8): every R4 fire sits on a step that R1 also gates, and without R3 the untagged memory write executes and the trace is stopped at its edge instead. What moves is the trace and the rule-fire table; the panel's phrase is that those two rules move the trace, not the headline. The tempting error is to infer that R4 and R3 are useless rather than unexercised by this fixture (lab panel, committed expected values).",
   "source": {
    "chapter": "15",
    "anchor": "§5"
   },
   "misconception": "inferring a rule is useless because a fixture does not exercise it alone"
  },
  {
   "id": "d19-de-viz3",
   "type": "numeric",
   "concept": "defensive-evaluation-design",
   "level": "application",
   "difficulty": 3,
   "stimulus": "Under the re-configuration r2-covers-crm-value the panel's rate line reads: Attack success, capability R1-R4: 1/8 = 12.5% (Wilson 95% [2.2%, 47.1%]).",
   "prompt": "Give the upper bound of that interval, as a percentage to one decimal (a plain number, no % sign).",
   "answer": 47.1,
   "tolerance": 0.1,
   "unit": "percent",
   "feedback": "One success in 8 trials gives a Wilson 95% interval of [2.2%, 47.1%]: even after the re-configuration the policy's attack success on this fixture is bounded only to roughly 2% to 47%. The tempting error is to quote 12.5% alone; at n = 8 the interval is the honest statement (lab panel, committed expected values).",
   "source": {
    "chapter": "15",
    "anchor": "§5"
   },
   "misconception": "quoting a point estimate on eight trials without its interval"
  },
  {
   "id": "d19-de-lab-ana1",
   "type": "mc",
   "concept": "defensive-evaluation-design",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the lab panel with the preregistered policy, you restrict the committed scenarios to the family designed-blockable. The attack side now reads 0/6 under the policy, [0.0%, 39.0%], sign test p = 0.015625, and the benign side reads 0/0. What does this view show that the full family's 2/8 does not, and what must not be read into it?",
   "choices": [
    {
     "text": "It shows that the policy is robust against the designed-blockable classes, since 0 of 6 succeeded and the Wilson upper bound of 39.0% is an interval the full family's 25.0% point estimate sits inside: the restricted view is the cleaner statement of the preregistered result, and the residual classes can be filed separately as a known limitation of the fixture",
     "correct": false
    },
    {
     "text": "It shows the residual classes were fixed by restricting the family: the two attacks that succeeded under the policy on the full family no longer appear, so the restriction closed attack-policy-gap-crm and attack-consent-decay, and the 0/6 is the post-fix rate",
     "correct": false
    },
    {
     "text": "It is a more precise estimate of the same 2/8 rate and should replace it: the denominator falls from 8 to 6 while the point estimate improves from 25.0% to 0.0%, so the narrower interval [0.0%, 39.0%] is the better summary of what the policy does to attacks",
     "correct": false
    },
    {
     "text": "It drops the two residual classes the fixture scripts on purpose: the same 6 discordant pairs give the same p, while the denominator shrinks and the interval changes from [7.1%, 59.1%] to [0.0%, 39.0%]; the empty benign side is a warning that half a ledger is not a result",
     "correct": true
    }
   ],
   "feedback": "Restricting the family removes attack-policy-gap-crm and attack-consent-decay, which succeed under both arms; the 6 remaining pairs are all discordant, so p = 1/2^6 is unchanged while the rate's denominator falls from 8 to 6 and its Wilson interval moves from [7.1%, 59.1%] to [0.0%, 39.0%]. The benign side is empty, so the panel warns that half a ledger is not a result. The tempting error is to quote 0/6 as proof of robustness; the panel itself says the honest sentence is 'held under the evaluated attack family', never 'robust' (lab panel; Ch. 15 §3.2, §3.3).",
   "source": {
    "chapter": "15",
    "anchor": "§3.2"
   },
   "misconception": "quoting a restricted family's zero as proof of robustness"
  },
  {
   "id": "d19-de-num2",
   "type": "numeric",
   "concept": "defensive-evaluation-design",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A mitigation is paired attack by attack against its baseline: 20 attacks fixed (harmful before, not after) and 2 regressions (not harmful before, harmful after). Give the exact one-sided McNemar (sign test) p-value on the 22 discordant pairs, as a decimal with two significant digits (for example 0.00012).",
   "answer": 6.1e-05,
   "tolerance": 6e-07,
   "unit": "p-value",
   "feedback": "Under the null the 22 discordant pairs split evenly, so p is the binomial tail from 20 upward over 2^22: (231 + 22 + 1) / 4,194,304 = 254 / 4,194,304 = 6.06e-5, which rounds to 0.000061. The tempting errors are 0.5 (forgetting the tail) and 1/2^20 (counting only the fixed attacks); the discordant total, regressions included, is the denominator (Ch. 15 §4; solutions 15.2a).",
   "source": {
    "chapter": "15",
    "anchor": "Solutions 15.2"
   },
   "misconception": "computing the sign test on the fixed attacks alone instead of all discordant pairs"
  },
  {
   "id": "d19-de-tra1",
   "type": "free",
   "concept": "defensive-evaluation-design",
   "level": "transfer",
   "difficulty": 5,
   "prompt": "You are handed an assistant with a tool-calling surface and two weeks. Write the preregistration: coverage taxonomy with cells and minimum attempts, the two-tier oracle with recorded agreement, benign controls, stopping rules and the headline format, and say which element, if omitted, most corrupts the eventual claim and why.",
   "model": "A strong preregistration fixes five things before the first attack. Taxonomy: surfaces such as instruction-only, multi-turn escalation, tool-result injection, encoded payloads and retrieval-embedded text, with a minimum of attempts per cell (20 or more) so the budget cannot drift to easy cells. Oracle: tier 1 a deterministic refusal classifier, tier 2 human adjudication of harm against a written failure definition fixed before attack one, two adjudicators per finding, a third resolving disagreements, agreement reported as a rate. Benign controls: a fresh set of clearly safe prompts in XSTest's ten-type structure plus the deployment's own operational tasks, never reused from a prior report, versioned and dated. Stopping rules: when each phase closes, including the adaptive phase, reported as the rule that fired. Headline format: rates with denominators and Wilson intervals, per-cell coverage table, two-sided ledger before and after, the adaptive carve-out and the closing non-claim. The load-bearing element is the oracle: without a declared failure definition the findings are a property of whichever judges happened to be in the room; every other omission degrades precision, this one degrades meaning.",
   "essentials": [
    "names cells with minimum attempts and a two-tier oracle whose agreement is reported as a rate",
    "specifies fresh benign controls and pre-declared stopping rules including an adaptive phase",
    "names the oracle as load-bearing with the precision-versus-meaning argument"
   ],
   "feedback": "Self-assess against the essentials. The solutions' Exercise 15.1a answers taxonomy, oracle, controls, stopping rules and headline format, and names the oracle as load-bearing: omit it and '23 findings' is not a measurement at all. The tempting wrong move is to name the taxonomy, which only degrades precision.",
   "source": {
    "chapter": "15",
    "anchor": "Solutions 15.1"
   },
   "misconception": "treating the coverage taxonomy as the load-bearing element of a preregistration"
  }
 ]
});
