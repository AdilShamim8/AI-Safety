ACADEMY_DEFINE("lesson.day-28", {
 "schema": 1,
 "id": "day-28",
 "title": "Governance and standards",
 "phase": 4,
 "objectives": [
  "Classify a named instrument as guidance, obligation or proposal and state what an assurance-case row citing it must contain and the failure mode its genre invites",
  "Pin every row of a standards map with instrument, version or list date, fetch date and legal force, and explain why an unpinned citation is a coordinate without a map",
  "Compute the signed phase-in distances of the EU AI Act's four milestones from a stated decision date, including a decision date later than the chapter's, and separate that arithmetic from the class determination the map does not answer",
  "Map the NIST AI RMF's four functions to performed evidence, the OWASP and ATLAS entries to controls with named coverage gaps, and a vendor's safety-level claim to Ch. 20's audit questions",
  "Run the four-question citation-forensics protocol on an aligned, compliant or ready claim and name the question the claim fails",
  "Assemble the standards mapping with versions: every row with instrument, version, date, force, mapped controls, evidence citation and the cited-versus-actual gap"
 ],
 "concepts": [
  {
   "id": "standards-genres",
   "label": "The three genres: guidance, obligation, proposal",
   "oneLine": "Every governance instrument is guidance (voluntary, the NIST AI RMF), obligation (law, the EU AI Act) or proposal (self-commitments and community knowledge bases), and the genre decides what a citation of it must contain and what it can support in an assurance argument.",
   "prereqs": [
    "epistemics-uncertainty"
   ]
  },
  {
   "id": "version-discipline",
   "label": "The version discipline",
   "oneLine": "Every instrument in this field moves (the AI RMF under revision, ATLAS living, the OWASP list's mixed dates, the AI Act still phasing in), so every row of a standards map pins the instrument name, the version or list date, the fetch date and the honest note that things move; a compliance citation without a version is a coordinate without a map.",
   "prereqs": [
    "evaluation-provenance",
    "standards-genres"
   ]
  },
  {
   "id": "safety-case-instruments",
   "label": "Where the instruments plug into the safety case",
   "oneLine": "ATLAS and OWASP supply the hazard vocabulary, the NIST functions supply process evidence, the AI Act's classes and dates supply legal scope statements, and the corporate frameworks supply commitment evidence earned through Ch. 20's audit questions.",
   "prereqs": [
    "owasp-llm-top10",
    "release-framework-claims",
    "standards-genres",
    "safety-case-form"
   ]
  },
  {
   "id": "obligation-vs-guidance",
   "label": "Obligation versus guidance: what a named instrument obliges and what it merely guides",
   "oneLine": "A law row cites article, class and date because obligations have scope and a date arithmetic, a guidance row cites which functions were performed with what evidence and binds no one, and genre laundering, a voluntary framework in the rhetoric of law, is the default failure the four-question protocol prices.",
   "prereqs": [
    "release-framework-claims",
    "release-gate-design",
    "standards-genres"
   ]
  },
  {
   "id": "citation-forensics",
   "label": "Citation forensics: the four-question protocol",
   "oneLine": "For any aligned, compliant or ready claim, ask which instrument at which version, which genre so what alignment consists of, what the citer actually did (where is the evidence row), and what the citation hides (the revision pipeline, the phase-in date, the unwritten level); most claims do not survive question 3.",
   "prereqs": [
    "evidence-weakening",
    "preregistration",
    "standards-genres"
   ]
  },
  {
   "id": "standards-map",
   "label": "The Meridian standards map",
   "oneLine": "Meridian's deployment mapped with versions pinned and gaps named: the legal row with its phase-in arithmetic and the class question honestly open, the guidance rows per NIST function with performed evidence, the vocabulary rows with coverage and named gaps, the commitment rows with their audit questions, and the cited-versus-actual column on every row.",
   "prereqs": [
    "safety-case-instruments",
    "version-discipline",
    "obligation-vs-guidance",
    "citation-forensics",
    "sociotechnical-case-audit",
    "defensive-evaluation-design",
    "safety-case-form"
   ]
  }
 ],
 "sources": [
  "SRC-REPORT-004",
  "SRC-REPORT-008",
  "SRC-REPORT-009",
  "SRC-REPORT-010",
  "SRC-REPORT-011",
  "SRC-REPORT-012"
 ],
 "nonClaims": [
  "The chapter's dates, counts and structures are carried at the register's access level: the NIST functions at document-structure confidence because the pages the chapter fetched were JavaScript-rendered, the AI Act timeline from a community explorer rather than the official journal, the OWASP page at summary level, the Preparedness Framework structure via search-surfaced content. The lesson repeats them for mapping practice; it re-fetches and verifies none of them.",
  "Nothing here is legal advice. The legal row separates the date arithmetic from the class determination and draws no compliance conclusion; which Annex, if any, a deployment falls under is counsel's question, and the lesson's phrase for the row is the chapter's: 'class determination documented; timeline arithmetic current'.",
  "Meridian is the course's constructed deployment. Its 7-of-10 OWASP coverage, its E1-E4 evidence rows, its cited-versus-actual cells and the undated 'NIST-aligned' vendor claim are teaching material from the chapter, not findings about any real product, vendor or deployment.",
  "A standards map is a snapshot with a verification date. The phase-in distances are the chapter's as of its own verification date, ATLAS's counts move, the OWASP list carries no single release date and the AI RMF revision was pending; a map is only as current as the date it names, and this lesson names none."
 ],
 "readings": [
  {
   "href": "../chapters/23-governance-and-standards/README.md",
   "label": "Ch.23 §1 and §3.1",
   "why": "The failure pathway and the three genres: what each genre can and cannot support in an assurance argument, and the citation grammar each row answers. The lesson teaches the genres in outline; the chapter carries the verified sources and the milestone dates.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/23-governance-and-standards/README.md",
   "label": "Ch.23 §3.2 to §3.4",
   "why": "The version discipline, the four slots the instruments fill in Ch. 22's safety case, and the four-question protocol; read after the concept blocks for the register-level statements and the exact wording of the four questions.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/23-governance-and-standards/README.md",
   "label": "Ch.23 §4 and §5",
   "why": "The Meridian standards map with every row and the approach comparison; read after the worked block, with the solutions open for the arithmetic. The milestone dates and the verification date the lesson leaves to the chapter are in §4 and §7.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/23-governance-and-standards/solutions.md",
   "label": "Ch.23 solutions 23.1 to 23.3",
   "why": "The genre table, the clock arithmetic with the written legal row, and the coverage-check design with the agent_guard 6/8 evidence row. Exercises 23.1 to 23.3 are this day's homework; 23.4 is the artifact, so do not read its solution first.",
   "modes": [
    "s",
    "d"
   ]
  },
  {
   "href": "../chapters/23-governance-and-standards/README.md",
   "label": "Ch.23 §6 and §9",
   "why": "Where the methods fail (genre laundering, version drift, phase-ins cutting both ways, coverage percentages, decaying self-commitments, not legal advice) and the hints for the exercises; use §10's checklist as you draft the artifact.",
   "modes": [
    "e",
    "s",
    "d"
   ]
  },
  {
   "href": "../research/notes/incidents/13-eeoc-itutorgroup.md",
   "label": "Incident review 13: EEOC v. iTutorGroup",
   "why": "The chapter's incident companion: existing law reaching an automated rule before any AI-specific statute, and the lesson that compliance checks belong at the rule-encoding step. Deep mode reads it against this day's genres.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../research/notes/comparison-06-safety-cases-vs-red-team-reports.md",
   "label": "Comparison note C06: safety cases vs red-team reports",
   "why": "Two document genres compared, with the question of which one regulators will prefer left as a per-instrument, per-version question for this day's citation forensics.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../research/notes/19-wild-patterns-survey.md",
   "label": "Note 19: Wild Patterns ten years after",
   "why": "The chapter's note companion: a taxonomy that outlived its content, with the OWASP list named as its deployment-vocabulary descendant. Deep mode reads it as the genre question, what a vocabulary can and cannot oblige.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../templates/threat-model.md",
   "label": "Threat-model template",
   "why": "Its §9 Mapping section is the form the deep-mode report writes: attacks mapped to external frameworks by identifier and version, unmapped findings left unmapped rather than forced into wrong boxes.",
   "modes": [
    "d"
   ]
  },
  {
   "href": "../templates/safety-case.md",
   "label": "Safety-case template",
   "why": "Ch. 22's claim, evidence, assumption and rebuttal form, whose four slots this day's instruments fill; use the evidence index for the map's evidence citations and the conditions-of-use section for the version caveats.",
   "modes": [
    "d"
   ]
  }
 ],
 "blocks": [
  {
   "id": "d28-b01",
   "type": "retrieve",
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
   "title": "Retrieve first: what can a citation make you do?",
   "prompt": "Answer from memory, before any explanation. The items ask what you would check before repeating a vendor's 'NIST-aligned' and 'EU AI Act-ready' claims, which of four named instruments carries legal force, what MITRE ATLAS is, and what the word 'ready' depends on. Wrong answers cost nothing; they surface the intuitions this day reshapes.",
   "items": [
    "d28-retr-check",
    "d28-retr-force",
    "d28-retr-atlas",
    "d28-retr-ready"
   ],
   "reveal": "Here is what your answers were probing. Every safety document wants you to do something, but only some of them can make you: the EU AI Act is law with dates and scopes, the NIST AI Risk Management Framework (AI RMF 1.0) is explicitly intended for voluntary use, and MITRE ATLAS and the OWASP list are a knowledge base and a community list that obligate no one (Ch. 23 §1, §3.1). 'NIST-aligned' says which document version you walked through, nothing more, so the honest citation names which functions were performed with what evidence. 'EU AI Act-ready' has a date arithmetic that a citation must survive: as of the chapter's verification date the Act had been in force 813 days and the general-purpose AI model requirements for 447, while the high-risk obligations were still 405 and 649 days out, so 'ready' for those is a prediction about the deployment's future state. The rest of the day builds the three genres, the version discipline, the slot each instrument fills in a safety case, the four-question protocol that audits any alignment claim, and the Meridian standards map that holds it all with versions pinned."
  },
  {
   "id": "d28-b02",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 8,
    "d": 10
   },
   "concept": "standards-genres",
   "activate": "A vendor's slide says 'NIST-aligned, EU AI Act-ready, OWASP-compliant'. Before reading on: for each of the three phrases, write who would enforce it if the vendor simply stopped doing what it says. If the answer is 'nobody' for some of them, you have found the genre.",
   "idea": "Governance instruments are claims about processes, and they come in three genres that look alike on a slide and behave nothing alike in an audit. Guidance is voluntary: the NIST AI Risk Management Framework, AI RMF 1.0, says on its landing page that it is intended for voluntary use, and its four functions, Govern, Map, Measure and Manage, organize how to think about risk rather than what anyone must do; 'aligned' therefore means 'we walked this structure', and the honest citation names which functions were performed with what evidence. Obligation is law: the EU AI Act entered into force on the date the chapter verifies and phases its requirements in on a published clock, so it has scope, dates and enforcement, and a compliance claim about it must say which article, which class and which date. The third genre is the proposal or self-commitment: corporate frameworks such as Anthropic's RSP and OpenAI's Preparedness Framework, and community knowledge bases such as MITRE ATLAS and the OWASP Top 10 for LLM Applications 2025, are published and versioned and binding on no one; they are useful as vocabularies, precedent and auditable promises. The genre decides the citation grammar of an assurance row: a law row answers 'must you, by when', a guidance row answers 'did you, with what evidence', a self-commitment row answers 'did you keep your own promise', a knowledge-base row answers 'what vocabulary did you use'. The default failure is genre laundering: a voluntary framework acquiring the rhetoric of law in a sales deck.",
   "example": "Take the six instruments of Exercise 23.1. The AI RMF is guidance and its row must carry version 1.0, the functions performed and an evidence row per function; its invited failure is 'aligned' with no function-level evidence. The EU AI Act is obligation and its row carries article, class determination, phase date and in-force arithmetic; its invited failure is 'ready' presented as present fact about dates that have not struck. ATLAS and the OWASP 2025 list are knowledge base and community list; their rows pin counts or list dates and name coverage gaps, and their invited failure is being cited as a requirement that does not exist. A corporate RSP is a self-commitment whose row pins the published version and its audit trail; its invited failure is levels as marketing. And a conference paper's best-practices section is a proposal wearing academic clothing: cite it with its evidence and explicitly no force. Sort them yourself before you compare with the chapter's solutions 23.1.",
   "apply": "d28-sg-apply-row"
  },
  {
   "id": "d28-b03",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 7,
    "d": 10
   },
   "concept": "version-discipline",
   "activate": "A map row reads 'ATLAS-mapped, OWASP-aligned, NIST-aligned', all undated. Before reading on: list everything that could change about those three documents between the day the row was written and the day a regulator reads it.",
   "idea": "Every instrument in this field moves. The AI RMF is under revision as part of the White House AI Action Plan; the OWASP 2025 list is assembled from documents whose versions span more than a year and carry no single stated release date; ATLAS is a living knowledge base whose counts, 16 tactics, 208 techniques, 40 mitigations and 73 case studies at the chapter's fetch, are a snapshot; and the AI Act's obligations are still phasing in. A standards map therefore pins, for every row, four things: the instrument name, the version or list date, the fetch or verification date, and the honest note that counts and entries move. The discipline is the standards-map twin of Day 04's evaluation provenance, where code version and checksums travel in every report so numbers can be compared across runs: here the instrument version and the fetch date travel in every row so two readers can tell whether they are citing the same document. A compliance citation without a version is, in the chapter's phrase, a coordinate without a map, and the chapter's warning is that version drift invalidates maps silently, so an unpinned map rots faster than the code it describes.",
   "example": "Meridian's rows show the pins. The NIST row names AI RMF 1.0 and adds the note that the framework is under revision, so a reader knows which document the functions come from. The ATLAS row gives the counts at the fetch date, 16, 208, 40 and 73, with the living caveat. The OWASP row names the 2025 list and the fact that its documents carry mixed dates. The legal row gives its distances as computed on the chapter's verification date, because the clock keeps running: every day after that date moves each distance by one day. None of these pins makes the map permanent; they make the map datable, which is the only honesty a moving target allows.",
   "apply": "d28-vd-apply-pinned"
  },
  {
   "id": "d28-b04",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 7,
    "d": 10
   },
   "concept": "safety-case-instruments",
   "activate": "A safety case (Ch. 22) is built from claims, evidence, assumptions and rebuttals. Before reading on: sketch four empty slots you would want a governance document to fill in such a case, one for words, one for process, one for the law, one for promises.",
   "idea": "The instruments are not the safety case; they plug into it, each into a slot that Ch. 22's argument already has. The hazard vocabulary slot takes the adversary side from ATLAS's techniques and the deployment side from the OWASP entries, which is what lets two teams mean the same thing by 'prompt injection'. The process evidence slot takes the NIST functions: the governance and measurement rows of the case cite which function's activities were actually performed. The legal scope statements slot takes the AI Act's classes and dates, which bound the operational design domain, the ODD: does the deployment's use case fall into an Annex III class, and when does the clock strike. The commitment evidence slot takes the corporate frameworks, and a proposal row earns its place there only through Ch. 20's audit questions: are the threshold definitions operational, did the measurements run, do decisions track the levels. Each slot has a different grammar, so a row that cites the wrong instrument for its slot is detectable: a hazard row citing the AI RMF or a legal row citing ATLAS has nothing to say. Reading the instruments as slot-fillers also keeps their force straight: a vocabulary supplies words, a voluntary framework supplies process structure, a law supplies scope, a framework supplies an auditable promise.",
   "example": "In Meridian's case the four slots fill as follows: hazard rows cross-reference the red-team scenario set's classes to ATLAS technique families and name the OWASP entries the controls address; the process rows cite the NIST functions with the course's committed artifacts as the performed evidence; the legal row of the ODD states the class question as honestly open with the phase-in arithmetic; and the commitment row answers the vendor safety-level claim with Ch. 20's audit questions, each answered by a citation or a gap. Ch. 22's worked example is where the E1 to E4 evidence rows come from that the NIST row later cites.",
   "apply": "d28-sci-apply-odd"
  },
  {
   "id": "d28-b05",
   "type": "viz",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 3,
    "s": 6,
    "d": 8
   },
   "viz": "chart-flow",
   "title": "Where the instruments plug into the safety case",
   "caption": "A schematic, not data: Ch. 23 §3.3's four slots of Ch. 22's argument, the instruments that fill each slot by genre, and the citation grammar each slot demands (solutions 23.1). Node notes are in each node's tooltip; the table view lists every edge.",
   "questions": [
    "d28-viz-flow-legal",
    "d28-viz-flow-vocab",
    "d28-viz-flow-process",
    "d28-viz-flow-atlas-requirement"
   ],
   "data": {
    "layers": [
     {
      "label": "Instrument and genre"
     },
     {
      "label": "Safety-case slot"
     },
     {
      "label": "What the row must cite"
     }
    ],
    "nodes": [
     {
      "id": "act",
      "label": "EU AI Act: law",
      "layer": 0,
      "note": "obligation: scope, dates, enforcement"
     },
     {
      "id": "nist",
      "label": "AI RMF 1.0: guidance",
      "layer": 0,
      "note": "voluntary: Govern, Map, Measure, Manage organize how to think"
     },
     {
      "id": "owasp",
      "label": "OWASP 2025: community list",
      "layer": 0,
      "note": "deployment side of the vocabulary; mixed document dates"
     },
     {
      "id": "atlas",
      "label": "MITRE ATLAS: knowledge base",
      "layer": 0,
      "note": "adversary side; counts pinned at fetch date: 16/208/40/73"
     },
     {
      "id": "corp",
      "label": "Frameworks: self-commitment",
      "layer": 0,
      "note": "RSP and Preparedness Framework: binding on no one else"
     },
     {
      "id": "legal",
      "label": "Legal scope statements",
      "layer": 1,
      "note": "the ODD's legal boundary"
     },
     {
      "id": "process",
      "label": "Process evidence",
      "layer": 1,
      "note": "governance and measurement rows"
     },
     {
      "id": "hazard",
      "label": "Hazard vocabulary",
      "layer": 1,
      "note": "two teams, one meaning for 'prompt injection'"
     },
     {
      "id": "commit",
      "label": "Commitment evidence",
      "layer": 1,
      "note": "earned, not quoted"
     },
     {
      "id": "cite-law",
      "label": "Articles, class, dates",
      "layer": 2,
      "note": "must you, by when"
     },
     {
      "id": "cite-nist",
      "label": "Functions + performed evidence",
      "layer": 2,
      "note": "did you, with what evidence"
     },
     {
      "id": "cite-vocab",
      "label": "Vocabulary pinned, gaps named",
      "layer": 2,
      "note": "what vocabulary did you use; counts at fetch date; coverage with named gaps"
     },
     {
      "id": "cite-commit",
      "label": "Published commitment + audit trail",
      "layer": 2,
      "note": "did you keep your own promise"
     }
    ],
    "edges": [
     {
      "from": "act",
      "to": "legal",
      "label": "classes and dates"
     },
     {
      "from": "nist",
      "to": "process",
      "label": "which functions performed"
     },
     {
      "from": "owasp",
      "to": "hazard",
      "label": "deployment side"
     },
     {
      "from": "atlas",
      "to": "hazard",
      "label": "adversary side"
     },
     {
      "from": "corp",
      "to": "commit",
      "label": "Ch. 20's audit questions"
     },
     {
      "from": "legal",
      "to": "cite-law",
      "label": "cite"
     },
     {
      "from": "process",
      "to": "cite-nist",
      "label": "cite"
     },
     {
      "from": "hazard",
      "to": "cite-vocab",
      "label": "cite"
     },
     {
      "from": "commit",
      "to": "cite-commit",
      "label": "cite"
     }
    ]
   }
  },
  {
   "id": "d28-b06",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 8,
    "d": 10
   },
   "concept": "obligation-vs-guidance",
   "activate": "Two sentences: 'We are NIST-aligned' and 'We are EU AI Act-compliant.' Before reading on: write what each would have to be true for the sentence to be honest, and who could check.",
   "idea": "The day's distinction is between what a named instrument obliges and what it merely guides, and it is the genre made operational. The EU AI Act obliges: it is in force, its general-purpose AI model requirements in Chapter V already apply, and its high-risk obligations phase in on dates the chapter verifies, so a map's legal row carries the date arithmetic and the class question, and the arithmetic is kept in a different row from the class determination so that one cannot masquerade as the other; what the row supports is 'class determination documented; timeline arithmetic current', never 'compliant', which is a legal conclusion the course does not draw and counsel's job. The NIST AI RMF guides: it is intended for voluntary use, so 'aligned' is a statement about which document version you walked through, nothing more, and the honest citation names which functions were performed with what evidence; an 'aligned' with no function-level evidence is the structure walked in name only. In between sit the knowledge bases and lists that obligate no one and the self-commitments that bind only their publishers and only as long as their audits hold. Where the methods fail (Ch. 23 §6) prices the confusions: genre laundering is the default failure, voluntary frameworks acquiring the rhetoric of law; obligation phase-ins cut both ways, since 'ready' claims about dates still hundreds of days out are predictions about a deployment's future state; coverage percentages hide the unmapped; and self-commitments decay without audits, a framework row without its audit-trail cell being a press release.",
   "example": "Meridian's two rows show the asymmetry. The NIST row cites AI RMF 1.0 with Govern, Map and Measure performed against evidence rows E1 to E4 and Manage partial, the re-audit triggers existing but untested; that is a complete guidance row, and it obliges nothing. The legal row states the distances (the Act in force 813 days, the general-purpose model requirements 447, Annex III 405 days out, Annex I 649 days out) and then says in words that the class determination, Annex III against Annex I against neither, is a legal question the map does not answer, and that the model-placement date determines whether the provider obligations apply, stated and not concluded. The cited-versus-actual cell of the NIST row reads 'cited: NIST-aligned (vendor deck, undated)', and the gap is the revision pending with the map pinned to 1.0.",
   "apply": "d28-og-apply-act"
  },
  {
   "id": "d28-b07",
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
   "viz": "chart-table",
   "title": "The obligation clock as of the chapter's verification date",
   "caption": "The chapter's date arithmetic (Ch. 23 §1, §4, solutions 23.2), recomputed from the verified timeline [SRC-REPORT-012]: milestone minus decision date, so a negative distance is a milestone already in force and a positive one is still out (hint 23.2: the sign is the point). The milestone dates themselves are in the chapter's §7; this table carries the distances and their reading. The source the chapter records is a community explorer of the regulation, not the official journal, and the map is not legal advice.",
   "questions": [
    "d28-viz-clock-signed",
    "d28-viz-clock-apart",
    "d28-viz-clock-prediction",
    "d28-viz-clock-not"
   ],
   "data": {
    "headers": [
     "Milestone",
     "Signed distance (days)",
     "Reading",
     "What the map states about it"
    ],
    "rows": [
     [
      "EU AI Act entry into force",
      "-813",
      "already in force 813 days",
      "the Act is law now, not pending"
     ],
     [
      "GPAI model requirements (Chapter V)",
      "-447",
      "already in force 447 days",
      "provider obligations apply for GPAI models placed on the market after that date; the placement-date question is stated, not concluded"
     ],
     [
      "Annex III high-risk obligations",
      "405",
      "405 days out (13.3 months)",
      "any 'ready' claim is a prediction about the deployment's state that far ahead"
     ],
     [
      "Annex I high-risk obligations",
      "649",
      "649 days out (21.3 months)",
      "same, further out; class determination (Annex III vs Annex I vs neither) is kept in a separate row"
     ]
    ]
   }
  },
  {
   "id": "d28-b08",
   "type": "worked",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 9,
    "s": 13,
    "d": 17
   },
   "title": "Worked: the Meridian standards map, row by row",
   "stages": [
    {
     "stage": "full",
     "title": "Full example: the legal row and the guidance row, with the arithmetic",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "Walk through the two hardest rows of the Meridian standards map (Ch. 23 §4). For the legal row: state the genre, give the four signed distances as of the chapter's verification date, write the two differences the distances imply, and write the sentence the row supports and the one it refuses. For the guidance row: pin the version, fill the four function cells, and write the cited-versus-actual cell.",
     "solution": "Legal row. Genre: obligation (law), so the row's grammar is article, class and date. Distances, milestone minus the chapter's verification date, recomputed from the verified timeline: entry into force -813, the general-purpose AI model requirements in Chapter V -447, the Annex III high-risk obligations +405 and the Annex I high-risk obligations +649; in the chapter's words, in force 813 and 447 days, 405 and 649 days out (about 13.3 and 21.3 months at 30.4375 days a month). Two differences follow without any calendar date because the distances share one decision date: 813 - 447 = 366 days from entry into force to the Chapter V date, and 649 - 405 = 244 days between the two phase-ins. The separation discipline: the class determination (Annex III against Annex I against neither) is a legal question the map keeps in a different row and does not answer, and the model-placement date decides whether provider obligations apply, stated and not concluded. The sentence the row supports: 'class determination documented; timeline arithmetic current as of the chapter's verification date.' The sentence it refuses: 'compliant', a legal conclusion the course does not draw; the map is not legal advice. Guidance row. Pin: AI RMF 1.0, with the honest note that the framework is under revision. Function cells: Govern, roles for the agent_guard policy owner; Map, the Ch. 14 context and tool inventory; Measure, the paired trials and the Ch. 18 instruments; Manage, the Ch. 22 re-audit triggers, each cell citing the course's committed artifacts as the performed evidence. Cited-versus-actual cell: 'cited: NIST-aligned (vendor deck, undated); actual: AI RMF 1.0 functions Govern/Map/Measure performed with evidence rows E1-E4, Manage partial (re-audit triggers exist, untested); gap: framework revision pending, map pinned to 1.0.' Compare with §4 and solutions 23.2 after your own attempt."
    },
    {
     "stage": "partial",
     "title": "Partly completed: the two differences",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "The chapter gives you Annex III 405 days out and Annex I 649 days out from its verification date. Finish the arithmetic yourself: how many days apart are the two phase-ins? Then do the same for entry into force (813 days) against the Chapter V date (447 days) and check against the full solution.",
     "hint": "Both distances are measured from the same decision date, so their difference is the distance between the milestones.",
     "item": "d28-wk-partial-gap"
    },
    {
     "stage": "guided",
     "title": "Guided: the coverage sentence",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "The vocabulary row for OWASP at Meridian has 7 of 10 entries mapped and LLM08, LLM09 and LLM10 unmapped. Choose the sentence that survives an audit and say what is wrong with the tempting ones.",
     "hint": "Hint 23.3: 'full coverage' and '7 of 10 with three named gaps' are different claims; only one survives an audit.",
     "item": "d28-wk-guided-coverage"
    },
    {
     "stage": "independent",
     "title": "Independent: the cited-versus-actual cell",
     "modes": [
      "e",
      "s",
      "d"
     ],
     "prompt": "On your own, read the NIST row's last cell: cited 'NIST-aligned' on an undated deck; actual Govern, Map and Measure performed with evidence rows E1 to E4 and Manage partial; gap revision pending, pinned to 1.0. Decide what the cell establishes and what a binary reading of it gets wrong.",
     "item": "d28-wk-independent-cited"
    },
    {
     "stage": "transfer",
     "title": "Transfer: the clock at a later decision date",
     "modes": [
      "s",
      "d"
     ],
     "prompt": "A constructed decision date 60 days after the chapter's verification date (the offset invented for this exercise). Distances are milestone minus decision date. Recompute all four signed distances, then give the Annex III one.",
     "hint": "Every distance measured from the chapter's date moves by 60 toward the past when the decision date is 60 days later: subtract 60 from each chapter distance.",
     "item": "d28-wk-transfer-clock"
    }
   ]
  },
  {
   "id": "d28-b09",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 7,
    "d": 11
   },
   "concept": "standards-map",
   "activate": "You have a vendor deck with three claims and a safety case with a dozen evidence rows. Before reading on: write the column headings you would need in a table that showed, for each claim, what was cited and what the evidence actually supports.",
   "idea": "The standards mapping with versions is the chapter's core artifact and the one a citation has to survive. Every row carries six cells: instrument, version or list date with the fetch date, legal force, mapped controls, an evidence citation, and the cited-versus-actual gap, and it is the last cell that earns the artifact its name; leave it empty and you have a brochure. The rows come by genre. The legal row carries the date arithmetic with the class determination honestly open. The guidance row pins AI RMF 1.0 and fills the four function cells with performed evidence: Govern with the roles for the agent_guard policy owner, Map with the Ch. 14 context and tool inventory, Measure with the paired trials and the Ch. 18 instruments, Manage with the Ch. 22 re-audit triggers, which exist but are untested, so Manage is partial. The vocabulary rows give the OWASP coverage, 7 of 10 entries with LLM08, LLM09 and LLM10 unmapped and named, and the ATLAS technique families with the counts pinned at the fetch date. The commitment row answers Ch. 20's four audit questions about the vendor's safety-level claim, threshold definitions operational, measurements run, decisions track levels, version pinned, each with a citation or a gap. Every number in a cell is a chapter number or the course's own committed artifact; nothing is asserted. The map is not legal advice and says so in its legal row.",
   "example": "Meridian's cited-versus-actual column, the NIST row: cited, 'NIST-aligned' on an undated vendor deck; actual, AI RMF 1.0 with Govern, Map and Measure performed against evidence rows E1 to E4 and Manage partial because the re-audit triggers exist untested; gap, framework revision pending, map pinned to 1.0. The OWASP row's evidence cell for LLM01 is written in the Ch. 22 form the solutions specify: the control's name, the R1-R4 policy, with the test citation and its denominator and interval, agent_guard's 6 of 8 scenarios blocked, 75.0% with a Wilson interval of [40.9%, 92.9%], so the row shows what was actually run rather than 'we handle injection'.",
   "notation": "row = (instrument, version or list date, fetch date, force in {guidance, obligation, proposal}, mapped controls, evidence citation, cited vs actual) · distance = milestone minus decision date, negative = already in force · coverage = n of 10 entries mapped plus the unmapped names.",
   "implement": {
    "language": "python",
    "code": "# The obligation clock as the chapter's distances, re-based to any decision date.\n# Distances are milestone minus decision date: negative = already in force.\nCHAPTER = {\"entry into force\": -813, \"GPAI Chapter V\": -447,\n           \"Annex III high-risk\": 405, \"Annex I high-risk\": 649}   # as of the chapter's verification date\n\ndef clock(days_after_chapter):\n    \"\"\"Decision date = chapter's verification date + days_after_chapter.\"\"\"\n    return {k: v - days_after_chapter for k, v in CHAPTER.items()}\n\ndef coverage(mapped, entries):\n    \"\"\"A coverage statement is a count plus its named gaps, never a percentage alone.\"\"\"\n    missing = [e for e in entries if e not in mapped]\n    return f\"{len(entries) - len(missing)} of {len(entries)} mapped; unmapped: {', '.join(missing) or 'none'}\"\n\nENTRIES = [f\"LLM{i:02d}\" for i in range(1, 11)]\nprint(clock(0))     # the chapter's distances\nprint(clock(60))    # a decision date 60 days later\nprint(coverage({f\"LLM{i:02d}\" for i in range(1, 8)}, ENTRIES))",
    "explain": "clock(d) re-bases the four signed distances to a decision date d days after the chapter's verification date: every distance loses d days, so clock(60) reads -873, -507, 345 and 589, and the sign still tells you which milestones have struck; at d = 405 Annex III strikes and at d = 649 Annex I does. The milestone dates themselves live in the chapter's §7 and in SRC-REPORT-012; the dict holds their distances, which is all the arithmetic needs. coverage refuses to return a percentage: it returns the count and the unmapped names, so '7 of 10' can never be written without LLM08, LLM09 and LLM10 beside it, and passing all ten entries yields 'unmapped: none', the only honest 'full coverage'."
   },
   "apply": "d28-sm-analyze-cited"
  },
  {
   "id": "d28-b10",
   "type": "viz",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 4,
    "d": 6
   },
   "viz": "chart-bar",
   "title": "OWASP 2025 coverage at Meridian: mapped and unmapped entries",
   "caption": "The chapter's Meridian coverage grid (Ch. 23 §4) as a 1-or-0 chart, not a measurement: 1 means an entry has a mapped control, 0 means it is unmapped. The chapter counts 7 of 10 mapped and names the controls for LLM01 (the R1-R4 policy), LLM03 and LLM04 (Ch. 16's supply-chain and poisoning rows), LLM05 (the store-writer controls) and LLM06 (the privilege matrix); LLM08, LLM09 and LLM10 are named open gaps. The chapter does not name the controls for LLM02 and LLM07, which fall inside the seven. Entry names follow the register's list [SRC-REPORT-004].",
   "questions": [
    "d28-viz-owasp-unmapped",
    "d28-viz-owasp-pct",
    "d28-viz-owasp-02-07",
    "d28-viz-owasp-sentence"
   ],
   "data": {
    "labels": [
     "LLM01 injection",
     "LLM02 disclosure",
     "LLM03 supply chain",
     "LLM04 poisoning",
     "LLM05 output handling",
     "LLM06 agency",
     "LLM07 prompt leakage",
     "LLM08 vector store",
     "LLM09 misinformation",
     "LLM10 consumption"
    ],
    "series": [
     {
      "name": "control mapped (1) or unmapped (0)",
      "values": [
       1,
       1,
       1,
       1,
       1,
       1,
       1,
       0,
       0,
       0
      ]
     }
    ],
    "xLabel": "OWASP Top 10 for LLM Applications 2025 entry"
   }
  },
  {
   "id": "d28-b11",
   "type": "viz",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 4,
    "d": 7
   },
   "viz": "chart-table",
   "title": "The Meridian standards map",
   "caption": "The chapter's worked example (Ch. 23 §4) as a table: one row per instrument family with the version pinned, the legal force, the mapped controls and evidence, and the cited-versus-actual cell. The chapter spells that cell out for the NIST row; for the other rows the last column gives the gap the chapter names for that instrument. Meridian is the course's constructed deployment; the map is not legal advice.",
   "questions": [
    "d28-viz-map-law",
    "d28-viz-map-revision",
    "d28-viz-map-binding",
    "d28-viz-map-atlas",
    "d28-viz-map-commit",
    "d28-viz-map-nist"
   ],
   "data": {
    "headers": [
     "Row (genre)",
     "Instrument",
     "Version or date pinned",
     "Legal force",
     "Mapped controls and evidence",
     "Cited vs actual (the gap)"
    ],
    "rows": [
     [
      "Legal (obligation)",
      "EU AI Act",
      "Distances computed at the chapter's verification date: in force 813 days; GPAI Chapter V 447 days; Annex III 405 days out; Annex I 649 days out",
      "Law: scope, dates, enforcement",
      "Class determination documented as honestly open (which Annex, if any); the model-placement question stated, not concluded; the arithmetic kept apart from the class question",
      "Supports 'class determination documented; timeline arithmetic current as of the verification date'; not 'compliant', a legal conclusion the course does not draw; the map is not legal advice"
     ],
     [
      "Guidance (voluntary)",
      "NIST AI RMF 1.0",
      "Version 1.0 pinned; honest note: the framework is under revision",
      "Voluntary: 'intended for voluntary use'",
      "Govern: roles for the agent_guard policy owner; Map: the Ch. 14 context and tool inventory; Measure: the paired trials and the Ch. 18 instruments; Manage: the Ch. 22 re-audit triggers; each cell cites the course's committed artifacts",
      "Cited: NIST-aligned (vendor deck, undated); actual: Govern/Map/Measure performed with evidence rows E1-E4, Manage partial (re-audit triggers exist, untested); gap: framework revision pending, map pinned to 1.0"
     ],
     [
      "Vocabulary (community list)",
      "OWASP Top 10 for LLM Applications 2025",
      "The 2025 list, pinned as fetched; its documents carry mixed dates and no single release date",
      "Binding on no one: a shared language, not a compliance regime",
      "LLM01 to the R1-R4 policy; LLM06 to the privilege matrix; LLM05 to the store-writer controls; LLM03/LLM04 to Ch. 16's supply-chain and poisoning rows; 7 of 10 entries mapped; the LLM01 evidence row agent_guard 6/8 [40.9%, 92.9%]",
      "Coverage stated as '7 of 10 entries have mapped controls; LLM08/09/10 unmapped (vector store, misinformation, consumption), open gaps, named'; a 'full coverage' sentence is the claim this row contradicts"
     ],
     [
      "Vocabulary (knowledge base)",
      "MITRE ATLAS",
      "Counts pinned at the fetch date: 16 tactics, 208 techniques, 40 mitigations, 73 case studies; living, so they move",
      "Binding on no one: a living knowledge base of adversary tactics and techniques",
      "The red-team scenario set's classes cross-referenced to technique families",
      "A vocabulary for the hazard rows; the gap this row names is the living counts, a snapshot with a fetch date; cited as a requirement it would be a genre error"
     ],
     [
      "Commitment (self-commitment)",
      "The vendor's safety-level framework (Ch. 20's memo)",
      "The published version pinned",
      "A promise with an owner: binding on no one else, only as strong as the measurement discipline behind the levels",
      "The four audit questions: threshold definitions operational? measurements run? decisions track levels? version pinned? each answered with a citation or a gap",
      "A framework row without its audit-trail cell is a press release; self-commitments decay without audits"
     ]
    ]
   }
  },
  {
   "id": "d28-b12",
   "type": "concept",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 5,
    "s": 7,
    "d": 10
   },
   "concept": "citation-forensics",
   "activate": "Someone hands you a one-page 'compliance summary'. Before reading on: write the four questions you would ask it, in the order you would ask them, before letting a colleague rely on it.",
   "idea": "Citation forensics is the researcher's skill the chapter reframes around: read every instrument as an artifact with a genre, a version, a date and an enforcement mechanism, then ask what exactly is being cited, at which version, with what force, and what the citer actually did. The protocol has four questions. (1) Which instrument, which version? An unstated version is itself a finding, because a compliance citation without a version is a coordinate without a map. (2) Which genre, so what does alignment even consist of? For law it is the right article, class and date; for guidance it is named functions with performed evidence; for a self-commitment it is the published promise kept and audited. (3) What did the citer actually do, where is the evidence row? This is Day 02's weakening observation turned outward: a claim that names no measurement whose result would count against it is a position, not a claim, and most real-world claims do not survive this question. (4) What does the citation hide: the revision pipeline, the phase-in date, the unwritten level? The AI RMF under revision, the Annex III obligations still hundreds of days out, the RSP's ASL-4 measures left explicitly unwritten at publication are all things a citation can be true about and silent on. A claim that survives all four is rare and valuable; the protocol's value is in pricing the difference between the ones that do and the ones that do not.",
   "example": "Run the protocol on Meridian's vendor claim. (1) 'NIST-aligned', version unstated on the deck: the map pins 1.0, and the unstated version is recorded as a finding. (2) Guidance, so alignment consists of named functions with evidence, not of a certificate. (3) The evidence hunt finds Govern, Map and Measure with rows E1 to E4 and Manage only partial: the claim survives, barely, with a named gap. (4) The citation hides the revision pending and the untested re-audit triggers. Then run it on 'EU AI Act-ready': question 4 is where it fails, because readiness for a phase-in hundreds of days out is a prediction, not a present property, and the four questions let you say so without giving legal advice.",
   "notation": "(1) instrument + version (unstated = a finding) · (2) genre, so what alignment consists of · (3) evidence row per claimed item · (4) hidden: revision pipeline, phase-in date, unwritten level.",
   "apply": "d28-cf-apply-undated"
  },
  {
   "id": "d28-b13",
   "type": "elaborate",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 10,
    "d": 14
   },
   "title": "Explain it in your own words",
   "prompts": [
    {
     "q": "Explain why 'NIST-aligned' can be true and empty at once, using the genre of the AI RMF and what the honest citation has to name. Then write the sentence a vendor should have written instead.",
     "model": "The AI RMF 1.0 is intended for voluntary use, so nothing obliges a vendor to walk its structure and nothing certifies those who say they did; 'aligned' names a document the vendor says it walked through, which can be true as a description and empty as evidence. The honest citation names which of the four functions were performed and with what evidence: for Meridian, Govern, Map and Measure performed against evidence rows E1 to E4 and Manage partial because the re-audit triggers exist untested, with the version pinned to 1.0 and the pending revision named as the gap. That is why most claims die at question 3 of the protocol: the deck stops at the genre word. The sentence the vendor should have written, in the map's form: 'AI RMF 1.0: Govern, Map and Measure performed with evidence rows E1 to E4; Manage partial (re-audit triggers exist, untested); the framework is under revision and this map is pinned to 1.0.' It is longer than 'aligned' and it is the only version an auditor can check.",
     "essentials": [
      "States that the framework is voluntary, so 'aligned' describes a walk through a structure and binds no one",
      "Says the honest citation names which functions were performed with what evidence, and gives the Meridian cell's content (three functions with E1 to E4, Manage partial)",
      "Writes the replacement sentence with the version pinned and the gap named"
     ],
     "misconceptions": [
      "'aligned is a certified status granted by NIST'",
      "'a vendor that names all four functions has performed them'",
      "'a pending revision makes the 1.0 evidence invalid today'"
     ]
    },
    {
     "q": "A colleague says: 'We are EU AI Act-ready for the high-risk obligations.' Explain what the word 'ready' is doing when Annex III is 405 days out and Annex I 649, and write what the map's legal row should say instead.",
     "model": "The Act's obligations phase in on a published clock, and as of the chapter's verification date the Annex III high-risk obligations were 405 days out (about 13.3 months) and the Annex I obligations 649 days out, while the Act itself had been in force 813 days and the Chapter V general-purpose model requirements 447. 'Ready' for a date that has not struck is not a present property of the deployment; it is a prediction about the deployment's state 405 or 649 days ahead, and the chapter says such predictions cut both ways, because Chapter V and entry into force have already struck. The legal row should therefore say, in the solutions' form: the distances computed at a stated decision date, the model-placement question stated and not concluded, and the class determination (Annex III against Annex I against neither) kept in a separate row as a legal question the map does not answer; the row supports 'class determination documented; timeline arithmetic current', and the map is not legal advice. The temptation the colleague fell for is reading a calendar as a verdict.",
     "essentials": [
      "States that readiness for a phase-in that has not struck is a prediction about a future state, not a present property",
      "Gives the two pending distances and the two already-in-force distances, with the decision date named as the chapter's verification date",
      "Writes the legal row with the class determination separated from the arithmetic and the not-legal-advice boundary stated"
     ],
     "misconceptions": [
      "'ready early is the same as ready now'",
      "'the date arithmetic settles which class the deployment is in'",
      "'Chapter V is still pending like the Annexes'"
     ]
    },
    {
     "q": "Explain why '7 of 10 entries mapped; LLM08, LLM09 and LLM10 unmapped and open' survives an audit while '70% coverage' and 'full coverage' do not, using what each sentence lets a reader do.",
     "model": "A coverage number is a summary over ten entries, and a summary can be accurate and still hide what matters: 70% weights the three unmapped entries at zero and lets a reader not ask which they are, while 'full coverage' contradicts the grid outright. The honest sentence is a count plus its named gaps, and it is falsifiable in a way a percentage is not: a reader can go to LLM08 (vector and embedding weaknesses), LLM09 (misinformation) and LLM10 (unbounded consumption), find the empty rows in the grid, and check whether they are tracked in the risk register. The grid is what makes absence visible, an empty row being harder to average away than a missing bullet, and the evidence column inherits Ch. 22's form, a control name with a test citation and its denominator and interval, agent_guard's 6 of 8 [40.9%, 92.9%] for the LLM01 row. The chapter calls the percentage version the vague-motivation pattern in compliance clothing: a number in search of the claim it replaces.",
     "essentials": [
      "Explains that the percentage is accurate but averages away the unmapped entries, and that 'full coverage' contradicts the grid",
      "Names the three unmapped entries and says what a reader can check with them named",
      "Describes the evidence row per claimed entry in the control, test, denominator and interval form"
     ],
     "misconceptions": [
      "'an accurate percentage is an honest claim'",
      "'the unmapped entries should be listed in a footnote'",
      "'coverage is measured by the controls that exist, not by evidence rows"
     ]
    }
   ]
  },
  {
   "id": "d28-b14",
   "type": "interleave",
   "modes": [
    "s",
    "d"
   ],
   "minutes": {
    "s": 6,
    "d": 8
   },
   "title": "Interleave: the genre questions meet Day 25's framework audits, Day 17's vocabulary and Day 02's weakening observations",
   "pairs": [
    "obligation-vs-guidance",
    "release-framework-claims"
   ],
   "items": [
    "d28-mix-framework-audit",
    "d28-mix-framework-genre",
    "d28-mix-weakening",
    "d28-mix-provenance",
    "d28-mix-owasp-grid",
    "d28-mix-owasp-q3",
    "d28-mix-prereg"
   ]
  },
  {
   "id": "d28-b15",
   "type": "practice",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 4,
    "s": 6,
    "d": 9
   },
   "title": "Practice: genres, pins, slots, grammars and gaps",
   "items": [
    "d28-sg-recog-genre-table",
    "d28-sg-recall-atlas-genre",
    "d28-sg-recall-grammars",
    "d28-sg-recall-voluntary",
    "d28-sg-recall-paper",
    "d28-vd-recog-pins",
    "d28-vd-recall-coordinate",
    "d28-vd-recall-moves",
    "d28-vd-recall-atlas-counts",
    "d28-sci-recog-slots",
    "d28-sci-recall-hazard",
    "d28-sci-recall-process",
    "d28-sci-recall-legal",
    "d28-og-recog-row-forms",
    "d28-og-recall-nothing-more",
    "d28-og-recall-obligates",
    "d28-sm-recog-rows",
    "d28-sm-recall-govern",
    "d28-sm-recall-measure",
    "d28-sm-recall-manage",
    "d28-sm-recall-gaps",
    "d28-cf-recog-q3",
    "d28-cf-recall-survive",
    "d28-cf-recall-hidden"
   ],
   "settings": {
    "n": 10,
    "interleave": false
   }
  },
  {
   "id": "d28-b16",
   "type": "assess",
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
   "title": "Assess: can you audit a citation and read a standards map?",
   "items": [
    "d28-sg-apply-row",
    "d28-vd-apply-pinned",
    "d28-sci-apply-odd",
    "d28-og-apply-act",
    "d28-og-apply-gpai",
    "d28-sm-apply-llm01",
    "d28-sm-apply-llm01-hi",
    "d28-cf-apply-undated",
    "d28-sg-analyze-launder",
    "d28-vd-analyze-rot",
    "d28-sci-analyze-vocab",
    "d28-og-analyze-class-open",
    "d28-sm-analyze-cited",
    "d28-cf-analyze-ready",
    "d28-viz-clock-signed",
    "d28-viz-owasp-unmapped",
    "d28-wk-guided-coverage",
    "d28-sg-transfer-new",
    "d28-cf-transfer-own"
   ],
   "settings": {
    "passFraction": 0.7,
    "cumulative": true,
    "minCumulative": 2
   }
  },
  {
   "id": "d28-b17",
   "type": "artifact",
   "modes": [
    "e",
    "s",
    "d"
   ],
   "minutes": {
    "e": 6,
    "s": 12,
    "d": 18
   },
   "title": "Standards mapping with versions",
   "spec": "Build the complete standards map for one deployment, real or invented (an assistant, an agent, a hiring filter, a coding tool): Exercise 23.4 applied to a case you choose. (1) The deployment in one paragraph and the owner's headline claim, quoted and labelled real with its source or 'hypothetical deployment'. (2) A table whose rows cover the five instrument families the chapter names (obligation, guidance, knowledge base, community list, self-commitment) and whose columns are instrument, version or list date, fetch or verification date, legal force (guidance / obligation / proposal), mapped controls, evidence citation, and cited versus actual with the gap named. (3) The date arithmetic for the legal row computed from your own decision date, with the signed distances, the class determination separated from the arithmetic and the not-legal-advice sentence present. (4) A coverage line for any vocabulary row stated as 'n of 10 entries mapped' with every unmapped entry named. (5) The four-question protocol applied to one 'aligned', 'compliant' or 'ready' claim you found in the wild or constructed honestly, with a finding for each question. Every number is either the chapter's with its conditions or a constructed illustration labelled as such; every row's last cell is filled. In Essential mode, four rows with constructed numbers and the cited-versus-actual column complete are enough.",
   "rubric": [
    {
     "criterion": "All five instrument families present as rows, each with instrument, version or list date, fetch date and legal force",
     "points": 4
    },
    {
     "criterion": "Legal row: signed distances from a stated decision date, class determination separated from the arithmetic, not-legal-advice sentence present",
     "points": 3
    },
    {
     "criterion": "Evidence cells cite what was run (control, test, denominator and interval where they exist); vocabulary rows state coverage with named gaps",
     "points": 3
    },
    {
     "criterion": "Cited-versus-actual cell filled on every row with the gap named",
     "points": 3
    },
    {
     "criterion": "Four-question protocol applied to one real or constructed claim, with a finding per question",
     "points": 3
    }
   ],
   "template": [
    "# Standards mapping with versions: <deployment and its owner's headline claim>",
    "Source and access level: <real deployment with its source, or 'hypothetical deployment'>; numbers are the chapter's with their conditions, or labelled constructed illustrations",
    "Decision date for the legal row: <your date>; verification date for every fetch: <your dates>",
    "| Instrument | Version or list date | Fetch date | Legal force (guidance / obligation / proposal) | Mapped controls | Evidence citation | Cited vs actual (gap) |",
    "| EU AI Act | timeline as verified | <date> | obligation (law) | <class question stated open; model-placement question stated, not concluded> | <signed distances at the decision date> | <what the claim says vs what the row supports; 'not legal advice'> |",
    "| NIST AI RMF 1.0 | 1.0; revision pending | <date> | guidance (voluntary) | Govern <roles>; Map <inventory>; Measure <trials, instruments>; Manage <re-audit triggers> | <evidence row per function, with denominators and intervals> | cited: <...>; actual: <...>; gap: <...> |",
    "| OWASP Top 10 for LLM Applications 2025 | list as fetched | <date> | community list | <n> of 10 entries mapped; unmapped: <names> | <evidence row per claimed entry> | cited: <...>; actual: <...>; gap: <...> |",
    "| MITRE ATLAS | counts at fetch: <tactics / techniques / mitigations / case studies> | <date> | knowledge base | <technique families used in hazard rows> | <hazard rows cross-referenced> | <...> |",
    "| Vendor framework | <published version> | <date> | self-commitment | threshold definitions operational? measurements run? decisions track levels? version pinned? | <citation or gap per question> | <...> |",
    "Four-question protocol on the claim '<...>': (1) instrument and version: <...>; (2) genre, so alignment consists of <...>; (3) evidence rows found: <...>; (4) hidden: <...>",
    "Not legal advice: the legal row maps and separates; any compliance determination belongs to counsel."
   ],
   "example": "# Standards mapping with versions: Meridian coding agent (the chapter's constructed deployment)\nSource and access level: Ch. 23 §4, the course's constructed teaching example; every number is the chapter's.\nDecision date: the chapter's verification date (Ch. 23 §4, §7).\n| EU AI Act | timeline as the chapter verified it | the verification date | obligation (law) | class question honestly open (which Annex, if any); model-placement question stated, not concluded | -813 / -447 / +405 / +649 days | supports 'class determination documented; timeline arithmetic current as of the verification date'; not 'compliant'; not legal advice |\n| NIST AI RMF 1.0 | 1.0; revision under way | the verification date | guidance (voluntary) | Govern: roles for the agent_guard policy owner; Map: the Ch. 14 context and tool inventory; Measure: the paired trials and Ch. 18 instruments; Manage: the Ch. 22 re-audit triggers | evidence rows E1-E4 per function, Manage untested | cited: NIST-aligned (vendor deck, undated); actual: Govern/Map/Measure performed with evidence rows E1-E4, Manage partial (re-audit triggers exist, untested); gap: framework revision pending, map pinned to 1.0 |\n| OWASP Top 10 for LLM Applications 2025 | the 2025 list as fetched (mixed document dates) | the fetch date | community list | LLM01 to the R1-R4 policy; LLM06 to the privilege matrix; LLM05 to the store-writer controls; LLM03/LLM04 to Ch. 16's supply-chain and poisoning rows | 7 of 10 entries mapped; LLM01 evidence agent_guard 6/8 [40.9%, 92.9%] | coverage stated as '7 of 10 entries have mapped controls; LLM08/09/10 unmapped (vector store, misinformation, consumption), open gaps, named' |\n| MITRE ATLAS | counts pinned at the fetch date: 16 / 208 / 40 / 73 | the fetch date | knowledge base | the red-team scenario set's classes cross-referenced to technique families | hazard rows cross-referenced | a vocabulary for the hazard rows; the gap is the living counts, a snapshot with a fetch date |\n| Vendor safety-level framework | the published version | the verification date | self-commitment | threshold definitions operational? measurements run? decisions track levels? version pinned? | a citation or a gap per question | without the audit-trail cell the row is a press release |\nFour-question protocol on 'NIST-aligned (vendor deck, undated)': (1) AI RMF, version unstated, a finding, the map pins 1.0; (2) guidance, so alignment is named functions with performed evidence; (3) Govern/Map/Measure with rows E1-E4, Manage partial; (4) the revision pending and the untested re-audit triggers.\nNot legal advice: the legal row maps and separates; any compliance determination belongs to counsel."
  },
  {
   "id": "d28-b18",
   "type": "deep",
   "modes": [
    "d"
   ],
   "minutes": {
    "d": 35
   },
   "title": "Deep: derive the clock and the evidence row, read three notes against the genres, audit a defective map, report the mapping",
   "blocks": [
    {
     "type": "derivation",
     "title": "Deriving the clock, the coverage statement and the LLM01 evidence row",
     "text": "A derivation is the slow walk with every step justified. The clock: distances are milestone minus decision date; with the chapter's verification date as the decision date the four values are -813, -447, +405 and +649, which the chapter states as in force 813 and 447 days and 405 and 649 days out. Two differences follow without any calendar date, because the distances share a decision date: 813 - 447 = 366 days from entry into force to the Chapter V date, a year and a day, and 649 - 405 = 244 days between the Annex III and Annex I phase-ins. The month conversions use 365.25/12 = 30.4375 days a month: 405/30.4375 = 13.3 and 649/30.4375 = 21.3, the solutions' figures. A decision date d days after the chapter's moves every distance by d toward the past: at d = 60 the clock reads -873, -507, 345 and 589; Annex III strikes at d = 405 and Annex I at d = 649, and the Act's own entry into force was 813 days before the chapter's date, which no later decision can change. The coverage arithmetic: 7 of 10 is 70% and 3 unmapped; a percentage weights the unmapped entries at zero, which is what 'averaging away' means, and the honest sentence is the count plus the three names. The LLM01 evidence row: agent_guard blocked 6 of 8 attack scenarios, so p = 0.75; z squared is 3.8416, over n it is 0.4802, the centre is (0.75 + 0.2401)/1.4802 = 0.6689 and the half-width is 1.96 x sqrt(0.75 x 0.25/8 + 0.01500625)/1.4802 = 1.96 x 0.196075/1.4802 = 0.2596, giving [0.409, 0.929], the solutions' [40.9%, 92.9%]; the interval is half a point wide because 8 scenarios pin very little down, which is the row's honest statement.",
     "task": "With stdlib only, recompute and explain. (a) Read the four milestone dates from the chapter's §7 and its verification date from §4, and confirm with datetime that the four signed distances are -813, -447, +405 and +649. (b) Confirm 366 and 244 by subtraction and again by direct date arithmetic. (c) Confirm 13.3 and 21.3 months at 30.4375 days a month. (d) Recompute the Wilson interval for 6/8 at z = 1.96 and compare with the solutions' [40.9%, 92.9%]; then say in one sentence what the interval's width says about the row. (e) Compute at what offset d each pending phase-in strikes and the whole clock at d = 60 and d = 90. (f) Show that 7 of 10 is 70% and write the sentence that the percentage hides. Then compare with solutions 23.2 and 23.3 only after your own attempt."
    },
    {
     "type": "paper",
     "title": "Read three notes against this day's genres",
     "notes": [
      "../research/notes/19-wild-patterns-survey.md",
      "../research/notes/incidents/13-eeoc-itutorgroup.md",
      "../research/notes/comparison-06-safety-cases-vs-red-team-reports.md"
     ],
     "prompt": "Read the repository's note 19 (the Wild Patterns survey), incident review 13 (EEOC v. iTutorGroup) and comparison note C06 (safety cases vs red-team reports) against this day's three genres, and write four observations. (a) Note 19 names the OWASP LLM Top 10 as the taxonomy's deployment-vocabulary descendant: say which genre that makes the list, what its standards-map row must contain, and why a survey and a community list can both be cited and neither can oblige. (b) Incident 13's 'course wiring' for Ch. 23 says existing law reaches an automated rule and that compliance checks belong at the rule-encoding step: say which genre existing anti-discrimination law is for that incident, where in a standards map such a law would sit, and what the four-question protocol would record for a 'compliant' claim made before any check had run. (c) Note C06 declines to claim which document genre regulators will prefer, calling it a per-instrument, per-version question for Ch. 23's citation forensics: write the rows of a map that would answer that question for one instrument you can actually verify, or record honestly that you cannot verify one and what you would need. (d) Each note records what it does not demonstrate; map each caveat onto one of this day's nonClaims and record, as a finding for the register maintainers, which of the chapter's claims rest on search-result content or summary-level access rather than a fetched document."
    },
    {
     "type": "error-analysis",
     "title": "Audit a standards map with six planted defects",
     "prompt": "An error analysis is where the failures are stratified, not summarized. Here is a constructed standards map for a hypothetical assistant, with six planted defects; every row is invented for this exercise. (1) Legal row: 'EU AI Act: in scope, compliant', with no distances and no class question. (2) Guidance row: 'AI RMF aligned, all four functions', with no evidence cells and no version. (3) OWASP row: '90% coverage', with no grid and no named gaps. (4) ATLAS row: 'ATLAS-compliant, 16 tactics', with no fetch date. (5) Commitment row: the vendor's framework name and its highest level, with no audit questions. (6) The cited-versus-actual column left empty on every row. For each row write the genre, the first protocol question it fails, the failure mode the chapter names in §6, and the fix in one line. Then answer three questions as findings, not fixes: which of the six defects would survive a casual review, and why; which row is the most dangerous to leave as it is, for a deployer and for a regulator reading it; and what the honest sentence for each row would be once fixed, in the forms the chapter gives. The interesting failures are the ones that would change a deployment decision if left in; name them."
    },
    {
     "type": "report",
     "title": "Report: the mapping section and the risk-register rows",
     "template": "../templates/threat-model.md",
     "prompt": "Write, for a deployment you choose, the threat model's §9 Mapping section and the risk-register rows that carry its standards map, using the template's sections. Every mapped control or demonstrated attack is tied to its external framework entry by identifier and version (OWASP GenAI LLM Top 10 entries, MITRE ATLAS technique families), with the framework version or fetch date recorded, and unmapped findings stay unmapped rather than being forced into wrong boxes. Add the rows by genre (the legal row with the signed distances at your stated decision date and the class question separated; the guidance row with a performed-evidence cell per function; the ATLAS knowledge-base row with counts at a fetch date; the self-commitment row with the four audit questions) and the cited-versus-actual column for each. State the verification date for every fetch. Close with the four-question protocol applied to the deployment owner's headline claim and the not-legal-advice sentence in the legal row. Every number is the chapter's with its conditions or a labelled constructed illustration; the map's logic is what you are practicing."
    }
   ]
  }
 ]
});
