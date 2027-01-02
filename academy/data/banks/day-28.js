ACADEMY_DEFINE("bank.day-28", {
 "schema": 1,
 "day": "day-28",
 "items": [
  {
   "id": "d28-retr-check",
   "type": "free",
   "concept": "obligation-vs-guidance",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a vendor's deck says 'NIST-aligned and EU AI Act-ready'. List three or four things you would check before repeating either claim to your own team. If nothing comes to mind, say so.",
   "model": "A strong answer checks what the citation is made of rather than whether the words appear. Useful checks: which document and which version is being cited (the NIST AI RMF was at 1.0 and under revision; an undated 'aligned' cites nothing specific); what kind of document it is, since a voluntary framework guides and a law obliges; what the vendor actually did, meaning which functions were performed with what evidence rows; what the citation hides, such as a pending revision, a phase-in date that has not struck or an unwritten level; and for the law, which class the deployment falls under and from which date. If nothing came to mind, that is the gap this day addresses: an alignment claim is an artifact to be audited with four questions, not a sentence to be repeated.",
   "essentials": [
    "Names the version of the cited instrument as something to check",
    "Names the evidence of what the citer actually did (functions performed, tests run), not the claim's wording",
    "Distinguishes a voluntary framework from a law, or names a hidden item (revision, phase-in date, unwritten level)"
   ],
   "feedback": "Self-assess against the essentials. The day's four-question protocol asks which instrument at which version, which genre, what the citer actually did, and what the citation hides (Ch. 23 §3.4). The tempting wrong move is to check that the words 'NIST' and 'AI Act' appear and stop there.",
   "source": {
    "chapter": "23",
    "anchor": "§1 and §3.4",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-012"
    ]
   },
   "misconception": "treating an alignment claim as a sentence to repeat rather than an artifact to audit"
  },
  {
   "id": "d28-retr-force",
   "type": "mc",
   "concept": "standards-genres",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson: which of these four instruments carries legal force for a deployer?",
   "choices": [
    {
     "text": "MITRE ATLAS",
     "correct": false
    },
    {
     "text": "the OWASP Top 10 for LLM Applications 2025",
     "correct": false
    },
    {
     "text": "the EU AI Act",
     "correct": true
    },
    {
     "text": "the NIST AI Risk Management Framework (AI RMF 1.0)",
     "correct": false
    }
   ],
   "feedback": "The EU AI Act is the obligation genre: it entered into force on the date the chapter verifies and phases its requirements in on a published clock, so it has scope, dates and enforcement (Ch. 23 §3.1). The AI RMF is intended for voluntary use, and ATLAS and the OWASP list are a knowledge base and a community list that obligate no one. The tempting error is to grant legal force to whatever has an official-looking website.",
   "source": {
    "chapter": "23",
    "anchor": "§1 and §3.1",
    "src": [
     "SRC-REPORT-012",
     "SRC-REPORT-010",
     "SRC-REPORT-011",
     "SRC-REPORT-004"
    ]
   },
   "misconception": "granting legal force to any instrument with an official-looking publisher"
  },
  {
   "id": "d28-retr-atlas",
   "type": "tf",
   "concept": "standards-genres",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson: MITRE ATLAS is a standard that deployers of AI systems must comply with.",
   "answer": false,
   "feedback": "ATLAS is a living knowledge base of adversary tactics and techniques for AI systems, built from real-world attacks and red-team demonstrations; it tells you what adversaries do and it obligates no one (Ch. 23 §1, §3.1). Its use in a safety case is as hazard vocabulary. The tempting error is to read 'MITRE' and a numbered matrix as a compliance regime.",
   "source": {
    "chapter": "23",
    "anchor": "§1 and §3.1",
    "src": [
     "SRC-REPORT-011"
    ]
   },
   "misconception": "reading a curated knowledge base as a compliance regime"
  },
  {
   "id": "d28-retr-ready",
   "type": "free",
   "concept": "obligation-vs-guidance",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Before the lesson, from memory: a team calls itself 'EU AI Act-ready' for the high-risk obligations. What does the word 'ready' depend on? Write two or three dependencies.",
   "model": "A strong answer makes 'ready' depend on dates and classes rather than on the team's confidence. Dependencies: which obligations are meant, since the Act phases in, its entry into force, the general-purpose AI model requirements in Chapter V and the high-risk obligations for Annex III and Annex I systems applying on different dates; the decision date, because readiness for an obligation still hundreds of days out is a prediction about the deployment's future state, not a present property; the class determination, meaning whether the deployment's use case falls under an Annex at all, a legal question that belongs to counsel; and for provider obligations, when the underlying model was placed on the market. If only 'we follow the rules' came to mind, that is the gap this day addresses: the map keeps the date arithmetic and the class determination in separate rows.",
   "essentials": [
    "Names the phase-in dates or the decision date as a dependency of 'ready'",
    "Names the class determination (which class or Annex the use case falls under) as a separate, legal question",
    "States that readiness for a date not yet struck is a prediction, not a present property"
   ],
   "feedback": "Self-assess against the essentials. The Act's obligations have a date arithmetic a citation must survive, and the map separates the class determination from it (Ch. 23 §1, §4, solutions 23.2). The tempting error is to read 'ready' as a present property of the team.",
   "source": {
    "chapter": "23",
    "anchor": "§1 and §4",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "reading 'ready' as a present property of the team"
  },
  {
   "id": "d28-sg-recog-genre-table",
   "type": "mc",
   "concept": "standards-genres",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "In the chapter's approach comparison (Ch. 23 §5), the NIST AI RMF 1.0 row's genre is written as ...",
   "choices": [
    {
     "text": "obligation (law)",
     "correct": false
    },
    {
     "text": "self-commitment (voluntary)",
     "correct": false
    },
    {
     "text": "knowledge base (a NIST taxonomy)",
     "correct": false
    },
    {
     "text": "guidance (voluntary)",
     "correct": true
    }
   ],
   "feedback": "The table lists the AI RMF as guidance (voluntary) [SRC-REPORT-010], and that genre is why 'aligned' has to be backed by function-level evidence rather than by a certificate (Ch. 23 §5). The tempting error is to file it under obligation because NIST is a government body.",
   "source": {
    "chapter": "23",
    "anchor": "§5 and §3.1",
    "src": [
     "SRC-REPORT-010"
    ]
   },
   "misconception": "filing a voluntary government framework under obligation because of its publisher"
  },
  {
   "id": "d28-sg-recall-atlas-genre",
   "type": "mc",
   "concept": "standards-genres",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In the chapter's approach comparison (Ch. 23 §5), MITRE ATLAS's genre is listed as ...",
   "choices": [
    {
     "text": "community list",
     "correct": false
    },
    {
     "text": "knowledge base",
     "correct": true
    },
    {
     "text": "obligation (law)",
     "correct": false
    },
    {
     "text": "guidance (voluntary)",
     "correct": false
    }
   ],
   "feedback": "ATLAS is a knowledge base: a living collection of adversary tactics and techniques whose counts are pinned at the fetch date (Ch. 23 §5; SRC-REPORT-011). Its row gives the vocabulary for hazard rows, and its failure mode is being cited as a requirement that does not exist. The tempting error is to confuse it with the OWASP list, the community list on the deployment side.",
   "source": {
    "chapter": "23",
    "anchor": "§5 and §3.1",
    "src": [
     "SRC-REPORT-011"
    ]
   },
   "misconception": "confusing ATLAS with the OWASP community list"
  },
  {
   "id": "d28-sg-recall-grammars",
   "type": "multi",
   "concept": "standards-genres",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which three citation grammars match the solutions' one-line summary (Ch. 23 solutions 23.1)?",
   "choices": [
    {
     "text": "Law rows answer 'must you, by when'",
     "correct": true
    },
    {
     "text": "Guidance rows answer 'did you, with what evidence'",
     "correct": true
    },
    {
     "text": "Self-commitment rows answer 'did you keep your own promise'",
     "correct": true
    },
    {
     "text": "Guidance rows answer 'must you, by when'",
     "correct": false
    },
    {
     "text": "Knowledge-base rows answer 'did you keep your own promise'",
     "correct": false
    }
   ],
   "feedback": "Law rows answer must-you-by-when, guidance rows did-you-with-what-evidence, self-commitment rows did-you-keep-your-own-promise; knowledge-base rows ask what vocabulary you used and proposal rows what the evidence suggests (Ch. 23 §3.1, solutions 23.1). The tempting error is to give the guidance row the law's grammar, the genre-laundering move.",
   "source": {
    "chapter": "23",
    "anchor": "§3.1 and solutions 23.1",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-012",
     "SRC-REPORT-008"
    ]
   },
   "misconception": "giving a guidance row the law's grammar"
  },
  {
   "id": "d28-sg-recall-voluntary",
   "type": "short",
   "concept": "standards-genres",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The chapter quotes the NIST landing page for the AI RMF's status in three words: 'intended for ___ ___'. Give the two missing words.",
   "accept": [
    "voluntary use",
    "for voluntary use",
    "intended for voluntary use"
   ],
   "feedback": "The page says the framework is intended for voluntary use, page-verified by the chapter (Ch. 23 §1, §3.1; SRC-REPORT-010). That phrase is the whole genre: nothing obliges anyone to walk the structure, so 'aligned' is a statement about which version you walked through. The tempting error is to read 'NIST' as a regulator.",
   "source": {
    "chapter": "23",
    "anchor": "§1 and §3.1",
    "src": [
     "SRC-REPORT-010"
    ]
   },
   "misconception": "reading NIST as a regulator rather than a framework publisher",
   "hint": "The opposite of compulsory."
  },
  {
   "id": "d28-sg-recall-paper",
   "type": "mc",
   "concept": "standards-genres",
   "level": "recall",
   "difficulty": 2,
   "prompt": "A conference paper's best-practices section appears in an assurance row. The chapter's hint names its genre as ...",
   "choices": [
    {
     "text": "self-commitment, because the authors follow it",
     "correct": false
    },
    {
     "text": "proposal (academic): evidence, no force",
     "correct": true
    },
    {
     "text": "guidance, because it is published",
     "correct": false
    },
    {
     "text": "obligation, because it is peer reviewed",
     "correct": false
    }
   ],
   "feedback": "The paper's section is the proposal genre wearing academic clothing: it carries evidence and no force, and its row cites it with the evidence it provides and explicitly no force (Ch. 23 §9 hint 23.1, solutions 23.1). The tempting error is to borrow it as if it were a standard because it has a bibliography.",
   "source": {
    "chapter": "23",
    "anchor": "§9 hint 23.1 and solutions 23.1"
   },
   "misconception": "borrowing a paper's recommendations as if they were a standard"
  },
  {
   "id": "d28-sg-apply-row",
   "type": "mc",
   "concept": "standards-genres",
   "level": "application",
   "difficulty": 2,
   "prompt": "You are writing an assurance-case row that cites the EU AI Act for a deployment. Following the solutions' genre table (Ch. 23 solutions 23.1), what must the row contain?",
   "choices": [
    {
     "text": "Version 1.0 and the functions performed, with an evidence row for each",
     "correct": false
    },
    {
     "text": "Counts pinned at the fetch date and the technique families used",
     "correct": false
    },
    {
     "text": "Published version, level logic and audit trail",
     "correct": false
    },
    {
     "text": "Article, class determination, phase date and in-force arithmetic",
     "correct": true
    }
   ],
   "feedback": "The law row's required contents are article, class determination, phase date and in-force arithmetic (Ch. 23 §3.1, solutions 23.1): obligations have dates, scopes and enforcement, so the claim must state which article, which class and which date. The other three options are the row contents for the AI RMF, for ATLAS and for a corporate RSP. The tempting error is to write 'the deployment is in scope of the AI Act' with no date arithmetic, which reads as a present fact about a clock still running.",
   "source": {
    "chapter": "23",
    "anchor": "§3.1 and solutions 23.1",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "writing 'in scope' with no date arithmetic"
  },
  {
   "id": "d28-sg-analyze-launder",
   "type": "mc",
   "concept": "standards-genres",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A sales deck presents 'NIST AI RMF aligned' in the same breath as 'EU AI Act compliant'. Which analysis is the chapter's?",
   "choices": [
    {
     "text": "Genre laundering: the voluntary framework is borrowing the rhetoric of law; 'aligned' can only mean the structure was walked, and the honest citation names which functions were performed with what evidence",
     "correct": true
    },
    {
     "text": "Two claims of one kind: each names an official document, so the honest citation is the same for both, the version walked and the article or function cited with its evidence row, and a deck that names both has already priced the difference",
     "correct": false
    },
    {
     "text": "Genre laundering in reverse: the law is borrowing the rhetoric of the voluntary framework, since 'compliant' means the articles were read, and the honest citation names which articles were consulted",
     "correct": false
    },
    {
     "text": "A version problem rather than a genre problem: the two claims differ in which document version each names, so the analysis pins AI RMF 1.0 and the Act's phase dates and the rhetoric needs no pricing",
     "correct": false
    }
   ],
   "feedback": "Genre laundering is the default failure the chapter names: voluntary frameworks acquire the rhetoric of law in sales decks, and the four-question protocol exists to price the difference (Ch. 23 §3.1, §6). 'NIST-aligned' is a statement about which document version you walked through, nothing more. The tempting error is to treat the two phrases as the same kind of claim because they share a slide.",
   "source": {
    "chapter": "23",
    "anchor": "§1, §3.1 and §6",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-012"
    ]
   },
   "misconception": "treating alignment and compliance as the same kind of claim"
  },
  {
   "id": "d28-sg-analyze-six",
   "type": "multi",
   "concept": "standards-genres",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Exercise 23.1 sorts six instruments. Which of these pairings of instrument and invited failure are the solutions'?",
   "choices": [
    {
     "text": "EU AI Act: 'ready' presented as present fact about dates still out",
     "correct": true
    },
    {
     "text": "Corporate RSP: levels as marketing, memo overrides quietly",
     "correct": true
    },
    {
     "text": "OWASP 2025: a coverage percentage that averages away unmapped entries",
     "correct": true
    },
    {
     "text": "AI RMF: cited as a requirement that obligates no one",
     "correct": false
    },
    {
     "text": "Paper's best-practices section: levels as marketing",
     "correct": false
    }
   ],
   "feedback": "Solutions 23.1: the Act's row invites 'ready' as a prediction presented as present fact; the RSP's invites levels as marketing and quiet memo overrides; the OWASP list's invites a coverage percentage that averages away unmapped entries. The AI RMF's invited failure is 'aligned' with no function-level evidence, and the paper's is being borrowed as a standard because it has a bibliography. The tempting error is to match failures to instruments by familiarity rather than by genre.",
   "source": {
    "chapter": "23",
    "anchor": "solutions 23.1",
    "src": [
     "SRC-REPORT-012",
     "SRC-REPORT-008",
     "SRC-REPORT-004"
    ]
   },
   "misconception": "matching failure modes to instruments by familiarity rather than by genre"
  },
  {
   "id": "d28-sg-code-force",
   "type": "code",
   "concept": "standards-genres",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "This helper labels each instrument's legal force for a standards map. Reading the snippet, which statement is correct?",
   "code": "def legal_force(instrument):\n    # inferred from where the document is hosted\n    host = instrument[\"url\"].split(\"/\")[2]\n    if host.endswith(\".gov\") or \"europa.eu\" in host:\n        return \"obligation (law)\"\n    return \"proposal\"",
   "choices": [
    {
     "text": "Correct: the test matches the chapter's rows, because a document a government body hosts carries that body's authority, so the AI RMF row is rightly labelled obligation and the publisher-hosted lists such as ATLAS and OWASP alone fall through to proposal",
     "correct": false
    },
    {
     "text": "Wrong at the string level: the chapter's AI Act source sits on a community explorer host the test misses, so the fix is to add that host to the government branch and the helper is then right for every row",
     "correct": false
    },
    {
     "text": "Wrong: force is a property of the instrument, read from the document itself; the AI RMF is hosted by NIST and states it is intended for voluntary use, so the helper would mislabel the framework as law",
     "correct": true
    },
    {
     "text": "Wrong proxy, right idea: the helper should test whether the publisher is a recognized standards body, so the NIST and MITRE rows would read obligation (law) and OWASP stay a proposal",
     "correct": false
    }
   ],
   "feedback": "A host is not a genre. The AI RMF lives on a government site and is intended for voluntary use, so the snippet's test mislabels it as obligation; legal force comes from the instrument's own statement or its adoption as law and is recorded per row (Ch. 23 §3.1, §3.2). The tempting error is to infer force from an official-looking domain.",
   "source": {
    "chapter": "23",
    "anchor": "§3.1 and §3.2",
    "src": [
     "SRC-REPORT-010"
    ]
   },
   "misconception": "inferring legal force from the publisher's domain"
  },
  {
   "id": "d28-sg-transfer-new",
   "type": "mc",
   "concept": "standards-genres",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Constructed for this exercise, not a claim about any real instrument: a national regulator publishes a draft 'AI assurance handbook' for public consultation, stating that nothing in it applies until it is adopted. Where does it go in a standards map today, and what does its row contain?",
   "choices": [
    {
     "text": "Obligation genre from the day of publication: the row cites the regulator as enforcer, the draft's date and its scope, because a document that says it applies on adoption has already fixed who must comply and when",
     "correct": false
    },
    {
     "text": "Guidance genre with the AI RMF's grammar: the row pins the draft version and cites which functions were performed with what evidence",
     "correct": false
    },
    {
     "text": "Self-commitment genre: the row pins the draft version and the consultation's audit trail, since a regulator that publishes a draft has promised its own future rule and keeps it as long as its audits hold",
     "correct": false
    },
    {
     "text": "Proposal genre today: cite the draft version, the evidence it provides, and explicitly that it has no force; re-determine the genre on adoption",
     "correct": true
    }
   ],
   "feedback": "Genre is read from what the instrument does to the citer, not from who published it: a consultation draft binds no one, so its row is a proposal row with the evidence it provides and no force, and the genre is re-determined when a version is adopted, naming that version and date (Ch. 23 §3.1, §6). The tempting error is to grant a regulator's draft the force of law on publication.",
   "source": {
    "chapter": "23",
    "anchor": "§3.1 and §6"
   },
   "misconception": "granting a regulator's consultation draft the force of law"
  },
  {
   "id": "d28-vd-recog-pins",
   "type": "mc",
   "concept": "version-discipline",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "The standards map pins, for every row (Ch. 23 §3.2): ...",
   "choices": [
    {
     "text": "instrument name, legal force, mapped controls, the evidence citation and the cited-versus-actual gap, the cells the Meridian rows carry",
     "correct": false
    },
    {
     "text": "instrument name, publisher and the URL fetched, since a document's address identifies it and its counts and entries can be looked up there when a reader needs them",
     "correct": false
    },
    {
     "text": "instrument name, version or list date, fetch/verification date, and the honest note that counts and entries move",
     "correct": true
    },
    {
     "text": "instrument name and year of first publication, since the publication date fixes which document a citation names",
     "correct": false
    }
   ],
   "feedback": "The four pins are instrument name, version or list date, fetch or verification date, and the honest note that counts and entries move (Ch. 23 §3.2). Every instrument in the field is moving, so a row without them is undatable. The tempting error is to pin only the instrument's name.",
   "source": {
    "chapter": "23",
    "anchor": "§3.2"
   },
   "misconception": "pinning only the instrument's name"
  },
  {
   "id": "d28-vd-recall-coordinate",
   "type": "short",
   "concept": "version-discipline",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Finish the chapter's sentence (Ch. 23 §3.2): 'A compliance citation without a version is a ______ without a map.' Give the missing word.",
   "accept": [
    "coordinate",
    "a coordinate",
    "the coordinate",
    "co-ordinate",
    "coordinates"
   ],
   "feedback": "A compliance citation without a version is a coordinate without a map (Ch. 23 §3.2): the words name a point, but without the document version there is no map to locate it on. The tempting error is to treat the instrument's name as sufficient identification.",
   "source": {
    "chapter": "23",
    "anchor": "§3.2"
   },
   "misconception": "treating the instrument's name as sufficient identification",
   "hint": "A position on a map."
  },
  {
   "id": "d28-vd-recall-moves",
   "type": "multi",
   "concept": "version-discipline",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which of these does §3.2 name as ways the instruments move, so that their rows need the honest note?",
   "choices": [
    {
     "text": "The AI RMF under revision",
     "correct": true
    },
    {
     "text": "The OWASP 2025 list carrying documents across a span of more than a year",
     "correct": true
    },
    {
     "text": "ATLAS living, its counts a snapshot with a fetch date",
     "correct": true
    },
    {
     "text": "The AI Act's phases still phasing in",
     "correct": true
    },
    {
     "text": "The AI RMF's voluntary status, which the chapter says changes with every fetch",
     "correct": false
    }
   ],
   "feedback": "All four of the chapter's instruments move: the framework is under revision, the list is assembled from dated documents, the knowledge base is living, and the law is still phasing in (Ch. 23 §3.2). The tempting error is to assume a published document is fixed; the fixed thing is the version you pinned.",
   "source": {
    "chapter": "23",
    "anchor": "§3.2",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-004",
     "SRC-REPORT-011",
     "SRC-REPORT-012"
    ]
   },
   "misconception": "assuming a published instrument is a fixed object"
  },
  {
   "id": "d28-vd-recall-atlas-counts",
   "type": "numeric",
   "concept": "version-discipline",
   "level": "recall",
   "difficulty": 2,
   "prompt": "How many techniques does the chapter pin for MITRE ATLAS at its fetch date?",
   "answer": 208,
   "tolerance": 0,
   "feedback": "The chapter pins 16 tactics, 208 techniques, 40 mitigations and 73 case studies, a snapshot with a fetch date because ATLAS is living (Ch. 23 §1, §3.2; SRC-REPORT-011). The tempting error is to quote the counts as a property of ATLAS rather than of one fetch.",
   "source": {
    "chapter": "23",
    "anchor": "§1 and §3.2",
    "src": [
     "SRC-REPORT-011"
    ]
   },
   "misconception": "quoting living counts as a property of the knowledge base rather than of one fetch",
   "unit": "techniques"
  },
  {
   "id": "d28-vd-recall-owasp-dates",
   "type": "mc",
   "concept": "version-discipline",
   "level": "recall",
   "difficulty": 2,
   "prompt": "What does the chapter say about the OWASP Top 10 for LLM Applications 2025 list's dates?",
   "choices": [
    {
     "text": "It has one release date, the 2025 edition date, which every row cites as the list's version, with the document dates recorded as the entries' revision history",
     "correct": false
    },
    {
     "text": "It carries no version and cannot be pinned, so the map's OWASP row records the list as undated and the coverage sentence carries no list reference",
     "correct": false
    },
    {
     "text": "Its documents span more than a year, with no single stated release date, so the list is pinned as fetched",
     "correct": true
    },
    {
     "text": "It is reissued on a fixed annual schedule, so the row pins the edition year it follows",
     "correct": false
    }
   ],
   "feedback": "The 2025 list is compiled from documents dated across more than a year with no single stated release date for the list (Ch. 23 §1, §3.2; SRC-REPORT-004); the version discipline needed is to pin the list's mixed document dates as fetched. The tempting error is to invent a release date to make the row look tidy.",
   "source": {
    "chapter": "23",
    "anchor": "§1, §3.2 and §5",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "inventing a single release date for a list with mixed document dates"
  },
  {
   "id": "d28-vd-apply-pinned",
   "type": "mc",
   "concept": "version-discipline",
   "level": "application",
   "difficulty": 3,
   "prompt": "A map row reads 'ATLAS-mapped, 2025', with no counts and no fetch date. Following §3.2, what is missing?",
   "choices": [
    {
     "text": "The counts pinned at the fetch date and the verification date, with the living caveat",
     "correct": true
    },
    {
     "text": "Nothing beyond the technique identifiers: tactic and technique names are stable across fetches, so the counts need no pin and the year is the version",
     "correct": false
    },
    {
     "text": "The ATLAS release number, since a knowledge base is pinned by its edition",
     "correct": false
    },
    {
     "text": "The day and month that complete the fetch date the row already gives as 2025, since a year is a fetch date at coarse resolution and the counts follow from it",
     "correct": false
    }
   ],
   "feedback": "ATLAS is living, so its counts are a snapshot with a fetch date; a row pins the instrument name, the version or list date, the fetch date and the note that the counts move (Ch. 23 §3.2). A bare year is not a fetch date. The tempting error is to treat a living knowledge base as if its counts were stable.",
   "source": {
    "chapter": "23",
    "anchor": "§3.2 and §4",
    "src": [
     "SRC-REPORT-011"
    ]
   },
   "misconception": "treating a living knowledge base's counts as stable"
  },
  {
   "id": "d28-vd-analyze-rot",
   "type": "mc",
   "concept": "version-discipline",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "'An unpinned map rots faster than the code it describes.' Why, in the chapter's account?",
   "choices": [
    {
     "text": "Because the instruments change more often than the code: the AI RMF, ATLAS and the OWASP list are revised more frequently than Meridian ships, so a map written against last year's documents describes a world that no longer exists",
     "correct": false
    },
    {
     "text": "Because a careful reader notices drift from the wording: a citation of 'NIST-aligned' reads differently once the AI RMF is revised, so the rot is that the map's prose was not re-read after each revision",
     "correct": false
    },
    {
     "text": "Version drift invalidates maps silently: a revision, a new list or a moved count changes the referent without changing the words, and only the pinned version and fetch date let a reader detect it",
     "correct": true
    },
    {
     "text": "Because unpinned maps go unreviewed: a map without a verification date has no trigger for re-audit, so the rot is the missing review schedule rather than anything in the citations themselves",
     "correct": false
    }
   ],
   "feedback": "Version drift is silent: the AI RMF revision, ATLAS's living counts and OWASP's mixed dates change what a citation refers to while the citation's words stay the same (Ch. 23 §6). A pinned version and fetch date make the drift detectable; nothing else does. The tempting error is to think a careful reader can spot drift without the pins.",
   "source": {
    "chapter": "23",
    "anchor": "§6 and §3.2",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-011",
     "SRC-REPORT-004"
    ]
   },
   "misconception": "thinking a careful reader can detect version drift without the pins"
  },
  {
   "id": "d28-vd-analyze-omit-counts",
   "type": "tf",
   "concept": "version-discipline",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Because ATLAS is a living knowledge base, a standards map should cite it without counts so the numbers never go stale.",
   "answer": false,
   "feedback": "The discipline is the opposite: pin the counts at the fetch date with the honest note that they move, because an undated count cannot be checked against anything while a dated one can (Ch. 23 §3.2, §4). The tempting error is to confuse 'no number' with 'no staleness'.",
   "source": {
    "chapter": "23",
    "anchor": "§3.2 and §4",
    "src": [
     "SRC-REPORT-011"
    ]
   },
   "misconception": "confusing 'no number' with 'no staleness'"
  },
  {
   "id": "d28-vd-apply-coverage-pct",
   "type": "numeric",
   "concept": "version-discipline",
   "level": "application",
   "difficulty": 2,
   "prompt": "Meridian's OWASP row states 7 of 10 entries mapped. A colleague rewrites it as a coverage percentage. What percentage does the arithmetic give, to the nearest whole number?",
   "answer": 70,
   "tolerance": 0,
   "feedback": "7 of 10 is 70%, and the rewrite is incomplete: the chapter says '7 of 10' is honest only with the three named gaps beside it, LLM08, LLM09 and LLM10 unmapped (Ch. 23 §4, §6). A percentage averages the unmapped entries away. The tempting error is to treat the number as the claim.",
   "source": {
    "chapter": "23",
    "anchor": "§4 and §6",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "treating a coverage percentage as the claim",
   "unit": "%"
  },
  {
   "id": "d28-vd-transfer-refetch",
   "type": "free",
   "concept": "version-discipline",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Your team's standards map was verified 90 days after the chapter's. Transfer the version discipline: for each of the chapter's four moving instruments, write what you would re-fetch before reusing any chapter number, and what you would do with the old values.",
   "model": "A strong answer re-fetches every moving thing and keeps the old values as a dated record rather than deleting them. AI RMF: check whether the revision has landed and under which version number; if it has, the map's function cells are re-read against the new text and the old 1.0 row is kept as the version the evidence was performed under. OWASP: check whether a list newer than the 2025 edition exists and pin the list as fetched, since even the 2025 list has no single release date. ATLAS: re-fetch the four counts and record the new fetch date next to the old 16/208/40/73, because the knowledge base is living. AI Act: the milestone dates are only re-checked if the timeline page has changed, but every phase-in distance must be recomputed from your own decision date, 90 days later than the chapter's, so each distance moves 90 days toward the past (the Act's entry into force from -813 to -903, Annex III from 405 to 315). The map is a snapshot with a verification date; a reused chapter number without a new fetch is a coordinate copied from someone else's map.",
   "essentials": [
    "Re-fetches the AI RMF revision status, the OWASP list version and the ATLAS counts, and records a new fetch date",
    "Recomputes the AI Act distances from the team's own decision date rather than reusing the chapter's",
    "Keeps the old values as a dated record instead of discarding them"
   ],
   "feedback": "Self-assess against the essentials. The pins (name, version or list date, fetch date, the note that things move) exist so a later reader can tell which snapshot a row describes; drift is silent and the distances move with the decision date (Ch. 23 §3.2, §6). The tempting error is to copy the chapter's numbers as if the verification date did not matter.",
   "source": {
    "chapter": "23",
    "anchor": "§3.2 and §6",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-004",
     "SRC-REPORT-011",
     "SRC-REPORT-012"
    ]
   },
   "misconception": "copying chapter numbers as if the verification date did not matter"
  },
  {
   "id": "d28-sci-recog-slots",
   "type": "mc",
   "concept": "safety-case-instruments",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Which set lists the four argument slots of Ch. 22's safety case that Ch. 23 §3.3 fills by genre?",
   "choices": [
    {
     "text": "Hazard vocabulary, process evidence, legal scope statements, commitment evidence",
     "correct": true
    },
    {
     "text": "The NIST functions, Govern, Map, Measure and Manage, which the case's governance and measurement rows cite as performed",
     "correct": false
    },
    {
     "text": "Claims, evidence, assumptions and rebuttals, the Ch. 22 form's own elements",
     "correct": false
    },
    {
     "text": "Threshold definitions operational, measurements run, decisions track levels, version pinned, Ch. 20's four audit questions",
     "correct": false
    }
   ],
   "feedback": "The four slots are hazard vocabulary, process evidence, legal scope statements and commitment evidence, filled by ATLAS and OWASP, the NIST functions, the AI Act's classes and dates, and the corporate frameworks respectively (Ch. 23 §3.3). The tempting error is to confuse the slots with the NIST functions or with the case's own claim-evidence structure.",
   "source": {
    "chapter": "23",
    "anchor": "§3.3"
   },
   "misconception": "confusing the instrument slots with the NIST functions or the claim-evidence structure"
  },
  {
   "id": "d28-sci-recall-hazard",
   "type": "mc",
   "concept": "safety-case-instruments",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The hazard vocabulary slot is filled by ...",
   "choices": [
    {
     "text": "the NIST functions, whose Govern, Map, Measure and Manage structure names the hazards a deployment must manage",
     "correct": false
    },
    {
     "text": "the AI Act's Annex III and Annex I class lists, which name the high-risk use cases a deployment may fall under",
     "correct": false
    },
    {
     "text": "ATLAS techniques (the adversary side) and OWASP entries (the deployment side)",
     "correct": true
    },
    {
     "text": "the corporate frameworks' levels, which name the hazards each level bounds",
     "correct": false
    }
   ],
   "feedback": "Hazard vocabulary comes from ATLAS on the adversary side and the OWASP entries on the deployment side, the shared language that lets two teams mean the same thing by 'prompt injection' (Ch. 23 §3.3). The tempting error is to reach for the NIST functions, which supply process evidence, not words.",
   "source": {
    "chapter": "23",
    "anchor": "§3.3",
    "src": [
     "SRC-REPORT-011",
     "SRC-REPORT-004"
    ]
   },
   "misconception": "reaching for the NIST functions when the slot needs words"
  },
  {
   "id": "d28-sci-recall-process",
   "type": "mc",
   "concept": "safety-case-instruments",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The process evidence slot is filled by ...",
   "choices": [
    {
     "text": "the NIST functions: the case's governance and measurement rows cite which function's activities were performed",
     "correct": true
    },
    {
     "text": "the OWASP entries with their coverage grid: the measurement rows cite how many entries are addressed",
     "correct": false
    },
    {
     "text": "the AI Act's phase-in dates: the governance rows cite which obligations are in force and the measurement rows the days until each one applies",
     "correct": false
    },
    {
     "text": "the corporate frameworks' audit answers: the measurement rows cite whether the threshold definitions were operational and the measurements ran",
     "correct": false
    }
   ],
   "feedback": "Process evidence is the NIST functions' slot: the governance and measurement rows of the safety case cite which function, among Govern, Map, Measure and Manage, was actually performed (Ch. 23 §3.3). The tempting error is to file the functions under hazard vocabulary, where the words come from.",
   "source": {
    "chapter": "23",
    "anchor": "§3.3",
    "src": [
     "SRC-REPORT-010"
    ]
   },
   "misconception": "filing the NIST functions under hazard vocabulary"
  },
  {
   "id": "d28-sci-recall-legal",
   "type": "mc",
   "concept": "safety-case-instruments",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The legal scope statements slot is filled by, and bounds, ...",
   "choices": [
    {
     "text": "the NIST functions: the ODD's process boundary, which of Govern, Map, Measure and Manage the deployment performed and with which evidence rows",
     "correct": false
    },
    {
     "text": "ATLAS technique families: the ODD's adversary boundary, naming which tactics the deployment's threat model reproduces",
     "correct": false
    },
    {
     "text": "the OWASP 2025 entries: the ODD's deployment boundary, the ten failure classes the deployment's controls address",
     "correct": false
    },
    {
     "text": "the AI Act's classes and dates: the ODD's legal boundary, whether the use case is in an Annex III class and when the clock strikes",
     "correct": true
    }
   ],
   "feedback": "Legal scope statements come from the AI Act's classes and dates and bound the ODD, the operational design domain: is the deployment's system in an Annex III class, and when does the phase-in strike (Ch. 23 §3.3; SRC-REPORT-012). The tempting error is to let the voluntary framework's functions write the legal boundary.",
   "source": {
    "chapter": "23",
    "anchor": "§3.3",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "letting a voluntary framework write the legal boundary"
  },
  {
   "id": "d28-sci-recall-commit",
   "type": "mc",
   "concept": "safety-case-instruments",
   "level": "recall",
   "difficulty": 2,
   "prompt": "A proposal row earns its place in the commitment evidence slot by ...",
   "choices": [
    {
     "text": "being published by its owner with a dated version, since a public framework with named levels is auditable and its audit trail follows from its being on the record",
     "correct": false
    },
    {
     "text": "answering Ch. 20's audit questions: threshold definitions operational? measurements run? decisions track levels?",
     "correct": true
    },
    {
     "text": "naming the framework's highest level and the promise not to deploy above it, the level logic the case cites",
     "correct": false
    },
    {
     "text": "naming the board that approved it and the approval date, so the case can cite who at the publisher is on record",
     "correct": false
    }
   ],
   "feedback": "Commitment evidence is earned: Ch. 20's audit questions, operational thresholds, measurements run and decisions tracking levels, are how a proposal row earns its place (Ch. 23 §3.3). Publication is necessary for auditability and not sufficient for evidence. The tempting error is to accept a published framework as evidence of its own performance.",
   "source": {
    "chapter": "23",
    "anchor": "§3.3",
    "src": [
     "SRC-REPORT-008",
     "SRC-REPORT-009"
    ]
   },
   "misconception": "accepting a published framework as evidence of its own performance"
  },
  {
   "id": "d28-sci-apply-odd",
   "type": "mc",
   "concept": "safety-case-instruments",
   "level": "application",
   "difficulty": 2,
   "prompt": "A safety case's ODD must state whether the deployment's use case falls under an Annex III class and when the obligations phase in. Which instrument supplies that statement, and in what form?",
   "choices": [
    {
     "text": "The NIST AI RMF's functions, as process evidence: the Map function's context inventory establishes which use cases the deployment serves and Manage when they change",
     "correct": false
    },
    {
     "text": "ATLAS technique families, as hazard vocabulary naming the adversary classes it faces",
     "correct": false
    },
    {
     "text": "The vendor's safety-level framework, as commitment evidence of the level the use case meets",
     "correct": false
    },
    {
     "text": "The EU AI Act's classes and dates, as a legal scope statement with the phase-in arithmetic",
     "correct": true
    }
   ],
   "feedback": "The ODD's legal boundary is the AI Act's slot: the class question and the phase-in arithmetic are legal scope statements, kept in their own row so the arithmetic cannot masquerade as the class determination (Ch. 23 §3.3, §4; solutions 23.2). The tempting error is to let a vocabulary or a framework row stand in for the legal statement.",
   "source": {
    "chapter": "23",
    "anchor": "§3.3 and §4; solutions 23.2",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "letting a vocabulary or framework row stand in for the legal statement"
  },
  {
   "id": "d28-sci-analyze-vocab",
   "type": "mc",
   "concept": "safety-case-instruments",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Two teams mean different things by 'prompt injection', and a third cites 'ATLAS-compliant'. Which reading is the chapter's?",
   "choices": [
    {
     "text": "'ATLAS-compliant' is a valid claim once the technique counts are pinned at the fetch date, because a knowledge base whose entries are numbered and dated is a standard a deployment can be measured against",
     "correct": false
    },
    {
     "text": "The NIST functions settle the first problem: the Map function's context inventory gives both teams one definition of 'prompt injection' to cite",
     "correct": false
    },
    {
     "text": "The AI Act's class definitions settle the disagreement, fixing the meaning of 'prompt injection' by naming the high-risk systems it threatens",
     "correct": false
    },
    {
     "text": "ATLAS and the OWASP entries supply the shared vocabulary that fixes the first problem, and citing ATLAS as a requirement is the genre error, because it obligates no one",
     "correct": true
    }
   ],
   "feedback": "The vocabulary slot is where two teams come to mean the same thing by 'prompt injection', through ATLAS techniques on the adversary side and OWASP entries on the deployment side; ATLAS is a knowledge base that obligates no one, so 'ATLAS-compliant' cites a requirement that does not exist (Ch. 23 §1, §3.3, §5). The tempting error is to treat a vocabulary's precision as authority.",
   "source": {
    "chapter": "23",
    "anchor": "§1, §3.3 and §5",
    "src": [
     "SRC-REPORT-011",
     "SRC-REPORT-004"
    ]
   },
   "misconception": "treating a vocabulary's precision as authority"
  },
  {
   "id": "d28-sci-code-slots",
   "type": "code",
   "concept": "safety-case-instruments",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "This function fills a safety case's four argument slots from a standards map. Reading the snippet, which statement is correct?",
   "code": "def fill_slots(case, nist_functions_performed, owasp_entries_mapped, act_classes, vendor_audit):\n    case[\"hazard_vocabulary\"] = nist_functions_performed   # Govern/Map/Measure/Manage\n    case[\"process_evidence\"] = owasp_entries_mapped\n    case[\"legal_scope\"] = act_classes\n    case[\"commitment_evidence\"] = vendor_audit\n    return case",
   "choices": [
    {
     "text": "Correct: every slot receives a chapter instrument and no slot is left empty, so a reader finds a citation in each of the four places Ch. 22's argument expects one",
     "correct": false
    },
    {
     "text": "Wrong: legal_scope should be filled with the vendor audit and commitment_evidence with the classes of the AI Act",
     "correct": false
    },
    {
     "text": "Correct, provided nist_functions_performed lists the four functions, since a case that names three is not NIST-aligned",
     "correct": false
    },
    {
     "text": "Wrong: the first two assignments are swapped; the NIST functions supply process evidence and the OWASP entries supply hazard vocabulary",
     "correct": true
    }
   ],
   "feedback": "The hazard vocabulary slot takes ATLAS techniques and OWASP entries; the process evidence slot takes the NIST functions (Ch. 23 §3.3). The snippet has the two swapped, so a reader of the case would find 'where functions were performed' filed as words and 'which entries were addressed' filed as process. The tempting error is to check that all four slots are filled and not what fills them.",
   "source": {
    "chapter": "23",
    "anchor": "§3.3",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-004"
    ]
   },
   "misconception": "checking that the slots are filled and not what fills them"
  },
  {
   "id": "d28-sci-transfer-empty",
   "type": "free",
   "concept": "safety-case-instruments",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A team's safety case cites only a corporate safety-level framework: no NIST row, no vocabulary rows, no legal row. Which slots of the argument are empty, what does the case lose with each, and which single addition would you make first and why?",
   "model": "Three slots are empty and the fourth is thin. Hazard vocabulary is empty, so two teams reading the case can mean different things by the same failure name; the loss is shared language for the hazard rows, supplied by ATLAS techniques and OWASP entries. Process evidence is empty, so nothing says which governance or measurement activities were performed, the slot the NIST functions fill. Legal scope statements are empty, so the ODD has no legal boundary: no class question and no phase-in arithmetic, the slot the AI Act's classes and dates fill. Commitment evidence is present but only as a framework citation; it earns its place through Ch. 20's audit questions, operational thresholds, measurements run, decisions tracking levels, each with a citation or a gap. The first addition depends on the deployment's exposure: where a law plausibly applies, the legal row comes first because an unbounded ODD cannot be argued; otherwise the vocabulary rows, because every later row needs the words. The point of the transfer is that the slots are distinct and none substitutes for another.",
   "essentials": [
    "Identifies the three empty slots (hazard vocabulary, process evidence, legal scope statements) and what each supplies",
    "Notes that the framework citation earns its place only through Ch. 20's audit questions",
    "Chooses a first addition with a reason tied to the deployment"
   ],
   "feedback": "Self-assess against the essentials. The four slots are filled by different genres and none substitutes for another: vocabulary, process evidence, legal scope and commitment evidence (Ch. 23 §3.3). The tempting error is to treat a published framework as covering the whole argument.",
   "source": {
    "chapter": "23",
    "anchor": "§3.3",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-012",
     "SRC-REPORT-011",
     "SRC-REPORT-004"
    ]
   },
   "misconception": "treating a published framework as covering the whole argument"
  },
  {
   "id": "d28-og-recog-row-forms",
   "type": "mc",
   "concept": "obligation-vs-guidance",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "The chapter's citation grammar (Ch. 23 §3.1): guidance rows cite ..., law rows cite ..., self-commitment rows cite ...",
   "choices": [
    {
     "text": "functions and the performed evidence; articles and dates; the published commitment and its audit trail",
     "correct": true
    },
    {
     "text": "the articles it is published under and their dates; articles and dates; the resolution and its date",
     "correct": false
    },
    {
     "text": "counts at the fetch date and the coverage gaps named; articles and dates; functions and the performed evidence behind them",
     "correct": false
    },
    {
     "text": "the published commitment and its audit trail; functions and performed evidence; articles and dates",
     "correct": false
    }
   ],
   "feedback": "Guidance rows cite functions and the performed evidence, law rows articles and dates, self-commitment rows the published commitment and its audit trail (Ch. 23 §3.1). The tempting error is to give every row the law's grammar, which is what genre laundering looks like in a table.",
   "source": {
    "chapter": "23",
    "anchor": "§3.1",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-012",
     "SRC-REPORT-008"
    ]
   },
   "misconception": "giving every row the law's grammar"
  },
  {
   "id": "d28-og-recall-nothing-more",
   "type": "tf",
   "concept": "obligation-vs-guidance",
   "level": "recall",
   "difficulty": 2,
   "prompt": "'NIST-aligned' is a statement about which document version you walked through, nothing more.",
   "answer": true,
   "feedback": "That is the chapter's own sentence (Ch. 23 §1): the AI RMF is intended for voluntary use, so alignment names the structure walked, and the honest citation adds which functions were performed with what evidence. The tempting error is to read 'aligned' as a certified status.",
   "source": {
    "chapter": "23",
    "anchor": "§1 and §3.1",
    "src": [
     "SRC-REPORT-010"
    ]
   },
   "misconception": "reading 'aligned' as a certified status"
  },
  {
   "id": "d28-og-recall-binding",
   "type": "mc",
   "concept": "obligation-vs-guidance",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Corporate frameworks such as Anthropic's RSP and OpenAI's Preparedness Framework bind ...",
   "choices": [
    {
     "text": "every deployer that uses the company's models, since a framework published as a condition of model access is a term of service, enforceable by the publisher and auditable by any deployer who cites it",
     "correct": false
    },
    {
     "text": "no one else; they are self-commitments, auditable because published, only as strong as the measurement discipline behind the levels",
     "correct": true
    },
    {
     "text": "no one, not even the publisher, since a promise a company makes to itself has no enforcement and cannot be audited from outside",
     "correct": false
    },
    {
     "text": "the publisher's board alone, and the board's resolution cannot be audited from outside the company, being internal",
     "correct": false
    }
   ],
   "feedback": "Self-commitments are binding on no one else and only as strong as the measurement discipline behind the levels; being published is what makes them auditable (Ch. 23 §1, §3.1; SRC-REPORT-008, 009). The tempting error is to swing between 'they bind everyone' and 'they bind nothing'.",
   "source": {
    "chapter": "23",
    "anchor": "§1 and §3.1",
    "src": [
     "SRC-REPORT-008",
     "SRC-REPORT-009"
    ]
   },
   "misconception": "swinging between 'frameworks bind everyone' and 'frameworks bind nothing'"
  },
  {
   "id": "d28-og-recall-obligates",
   "type": "mc",
   "concept": "obligation-vs-guidance",
   "level": "recall",
   "difficulty": 1,
   "prompt": "What does MITRE ATLAS obligate?",
   "choices": [
    {
     "text": "No one: it is a living knowledge base that tells you what adversaries do",
     "correct": true
    },
    {
     "text": "Deployers of AI systems in regulated sectors, whose audits must show which ATLAS techniques their controls address",
     "correct": false
    },
    {
     "text": "The red teams that contribute case studies, as ATLAS's contributors",
     "correct": false
    },
    {
     "text": "Anyone who maps controls to it: a deployment that cites ATLAS techniques takes on covering its technique families",
     "correct": false
    }
   ],
   "feedback": "ATLAS is a knowledge base and obligates no one (Ch. 23 §1, §3.1; SRC-REPORT-011); citing it as a requirement is the genre error the chapter instruments. The tempting error is to read a curated matrix as a compliance regime.",
   "source": {
    "chapter": "23",
    "anchor": "§1 and §3.1",
    "src": [
     "SRC-REPORT-011"
    ]
   },
   "misconception": "reading a curated knowledge base as a compliance regime"
  },
  {
   "id": "d28-og-apply-nist",
   "type": "mc",
   "concept": "obligation-vs-guidance",
   "level": "application",
   "difficulty": 2,
   "prompt": "The honest 'NIST-aligned' citation names ...",
   "choices": [
    {
     "text": "which functions were performed with what evidence, and the version",
     "correct": true
    },
    {
     "text": "the four functions by name, Govern, Map, Measure and Manage, and the version, since naming them shows the structure was walked",
     "correct": false
    },
    {
     "text": "which ATLAS techniques the red team used, at the fetch date",
     "correct": false
    },
    {
     "text": "which articles apply and from which date, the grammar a compliance claim about the AI Act uses",
     "correct": false
    }
   ],
   "feedback": "For a voluntary framework the honest citation names which functions were performed with what evidence (Ch. 23 §3.1), and the version discipline adds the version, 1.0, with the revision note. The tempting error is to write 'aligned' and let the structure's name do the work.",
   "source": {
    "chapter": "23",
    "anchor": "§3.1 and §3.2",
    "src": [
     "SRC-REPORT-010"
    ]
   },
   "misconception": "writing 'aligned' and letting the structure's name do the work"
  },
  {
   "id": "d28-og-apply-act",
   "type": "mc",
   "concept": "obligation-vs-guidance",
   "level": "application",
   "difficulty": 2,
   "prompt": "A compliance claim about the EU AI Act must state ...",
   "choices": [
    {
     "text": "which functions, which evidence rows, which version",
     "correct": false
    },
    {
     "text": "which article, which class, which date",
     "correct": true
    },
    {
     "text": "which levels, which thresholds, which audit",
     "correct": false
    },
    {
     "text": "which entries, which named gaps",
     "correct": false
    }
   ],
   "feedback": "Obligations have dates, scopes and enforcement, so the compliance claim states which article, which class and which date (Ch. 23 §3.1). The other three options are the grammar of guidance, vocabulary and self-commitment rows. The tempting error is to let 'AI Act-ready' pass without a date.",
   "source": {
    "chapter": "23",
    "anchor": "§3.1",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "letting 'AI Act-ready' pass without a date"
  },
  {
   "id": "d28-og-apply-gpai",
   "type": "numeric",
   "concept": "obligation-vs-guidance",
   "level": "application",
   "difficulty": 2,
   "prompt": "As of the chapter's verification date, for how many days had the EU AI Act's general-purpose AI model requirements (Chapter V) been in force?",
   "answer": 447,
   "tolerance": 0,
   "feedback": "Chapter V requirements have applied for 447 days as of the chapter's verification date, against 813 days for the Act's entry into force (Ch. 23 §1, §4; SRC-REPORT-012); the chapter adds that provider obligations apply for GPAI models placed on the market after that date, a question the map states rather than concludes. The tempting error is to reuse 813, the Act's own figure, for the Chapter V clock.",
   "source": {
    "chapter": "23",
    "anchor": "§1 and §4",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "reusing the Act's own 813 days for the Chapter V clock",
   "unit": "days"
  },
  {
   "id": "d28-og-apply-annex3",
   "type": "numeric",
   "concept": "obligation-vs-guidance",
   "level": "application",
   "difficulty": 2,
   "prompt": "How many days out were the Annex III high-risk obligations as of the chapter's verification date?",
   "answer": 405,
   "tolerance": 0,
   "feedback": "Annex III high-risk obligations were 405 days out, about 13.3 months (Ch. 23 §1, §4; solutions 23.2); Annex I was 649 days out. A 'ready' claim about them is a prediction about the deployment's state that far ahead. The tempting error is to confuse the two annex distances.",
   "source": {
    "chapter": "23",
    "anchor": "§1 and §4; solutions 23.2",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "confusing the two annex distances",
   "unit": "days"
  },
  {
   "id": "d28-og-analyze-class-open",
   "type": "mc",
   "concept": "obligation-vs-guidance",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Meridian's legal row leaves the class question 'honestly open'. What does the row claim it supports?",
   "choices": [
    {
     "text": "'compliant with Annex III from the phase-in date', because the row's arithmetic is current, the Annex III distance is computed to the day and a documented class question is a determined class",
     "correct": false
    },
    {
     "text": "'exempt from Annex III', since the row names no Annex class for the use case and a class question left open is a class answered in the negative",
     "correct": false
    },
    {
     "text": "'Annex III ready', since the obligation has not struck yet and a deployment with 405 days in hand is ready by the arithmetic the row records",
     "correct": false
    },
    {
     "text": "'class determination documented; timeline arithmetic current as of the verification date', not 'compliant', a legal conclusion the course does not draw",
     "correct": true
    }
   ],
   "feedback": "The separation discipline: the timeline facts are verified and computable, the class determination requires interpreting articles against the use case and is counsel's job, and the map keeps them in different rows so the arithmetic cannot masquerade as the determination (Ch. 23 §4, solutions 23.2). The tempting error is to read a documented class question as a settled one.",
   "source": {
    "chapter": "23",
    "anchor": "§4; solutions 23.2",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "reading a documented class question as a settled one"
  },
  {
   "id": "d28-og-analyze-placement",
   "type": "mc",
   "concept": "obligation-vs-guidance",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "When do the GPAI provider obligations apply to Meridian's underlying model, on the chapter's account?",
   "choices": [
    {
     "text": "They already apply whatever the model, because Chapter V has been in force for 447 days and a date arithmetic that current settles the question for any model whose provider falls under the Act",
     "correct": false
    },
    {
     "text": "If it is a GPAI model placed on the market after the Chapter V date, the obligations already apply; the map states the placement-date question rather than concluding it",
     "correct": true
    },
    {
     "text": "Not to Meridian: a deployer of a model carries no provider obligations under any reading, so the row records the Chapter V distance as context",
     "correct": false
    },
    {
     "text": "Once Annex III phases in, since provider duties travel with high-risk status and the Annex III date is the first one that touches the provider of a model",
     "correct": false
    }
   ],
   "feedback": "Chapter V has applied since its own date, 447 days before the chapter's verification, and the chapter conditions applicability on the model being a GPAI model placed on the market after that date, a provenance question the map's row states and does not answer (Ch. 23 §4; solutions 23.2). The tempting error is to conclude applicability from the arithmetic alone.",
   "source": {
    "chapter": "23",
    "anchor": "§4; solutions 23.2",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "concluding applicability from the arithmetic alone"
  },
  {
   "id": "d28-og-analyze-both-ways",
   "type": "mc",
   "concept": "obligation-vs-guidance",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "'Obligation phase-ins cut both ways.' Which pair of failures does the sentence cover?",
   "choices": [
    {
     "text": "A 'ready' claim for a date that has not struck is a prediction, and a deployment can already be inside an obligation whose date has struck without having noticed",
     "correct": true
    },
    {
     "text": "A phase-in date the chapter verifies can be moved after verification and a further date can be added later, so the two failures are an arithmetic built on a stale date and one that omits a date not yet published",
     "correct": false
    },
    {
     "text": "Providers and deployers are bound on different dates, so the two failures are a provider row dated by the deployer's clock and the reverse",
     "correct": false
    },
    {
     "text": "A 'ready' claim for a date that has not struck is a prediction, and once the date has struck the same claim becomes a legal conclusion the map may write",
     "correct": false
    }
   ],
   "feedback": "Phase-ins cut both ways: a readiness claim about dates 405 or 649 days out is a prediction about the future state, while Chapter V and the Act's entry into force have already struck, so a map must say which side of each date the deployment sits on (Ch. 23 §5, §6). The tempting error is to read 'both ways' as 'laws are unpredictable'.",
   "source": {
    "chapter": "23",
    "anchor": "§5 and §6",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "reading 'both ways' as 'laws are unpredictable'"
  },
  {
   "id": "d28-og-code-compliant",
   "type": "code",
   "concept": "obligation-vs-guidance",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "This helper turns the legal row's date arithmetic into a status word. Reading the snippet, which statement is correct?",
   "code": "def legal_row_status(distances, decision_label):\n    # distances: milestone minus decision date, in days\n    in_force = {k: v for k, v in distances.items() if v <= 0}\n    return \"compliant\" if in_force else \"pending\"",
   "choices": [
    {
     "text": "Correct: the status word follows the sign, because an obligation whose milestone sits behind the decision date is one the deployment is already meeting, a row with a non-empty in-force set is a compliant row, and 'pending' is the honest word for a deployment whose milestones are still out",
     "correct": false
    },
    {
     "text": "Wrong at the boundary: the comparison should be v < 0 rather than v <= 0, so that a milestone striking exactly on the decision day is counted as pending until the day after, with the status word itself left as written",
     "correct": false
    },
    {
     "text": "Correct, provided decision_label names the Annex the row is about, since a status word attached to a named class is a class determination and the arithmetic then supplies the compliance verdict for that class",
     "correct": false
    },
    {
     "text": "Wrong: in-force arithmetic shows which obligations are live, not that the deployment meets them; the row supports 'class determination documented; timeline arithmetic current', and 'compliant' is a legal conclusion the course does not draw",
     "correct": true
    }
   ],
   "feedback": "The arithmetic answers must-you-by-when; whether the deployment satisfies what applies is the class determination and the compliance evidence, which the map keeps in a different row and the course leaves to counsel (Ch. 23 §4, §6; solutions 23.2). The tempting error is to let a sign test write the verdict word.",
   "source": {
    "chapter": "23",
    "anchor": "§4 and §6; solutions 23.2",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "letting a sign test write the verdict word"
  },
  {
   "id": "d28-og-transfer-adopted",
   "type": "mc",
   "concept": "obligation-vs-guidance",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Constructed for this exercise, not a claim about any real jurisdiction: a regulator adopts a voluntary framework's functions as a licensing condition by referencing a dated version of it in a binding rule. What changes in the standards map's row for that framework?",
   "choices": [
    {
     "text": "Nothing in the genre column: the framework stays guidance because its publisher wrote it for voluntary use, and the row gains a footnote naming the regulator's rule and its date beside the unchanged guidance grammar",
     "correct": false
    },
    {
     "text": "Genre in that jurisdiction: the row becomes an obligation row citing the rule, its scope and its date, while still needing the function-level evidence",
     "correct": true
    },
    {
     "text": "The row becomes a self-commitment of the regulator, citing the rule as its audit trail, since a regulator that cites a framework promises to apply it",
     "correct": false
    },
    {
     "text": "The row becomes an obligation row in form and nothing more: the citation grammar changes to article, class and date, and the function-level evidence cells are retired because the rule replaces the framework's functions",
     "correct": false
    }
   ],
   "feedback": "Genre is a property of what the instrument does to the citer in a context: once a dated version is adopted in a binding rule, the law's grammar applies, article, class and date, and the function-level evidence still has to be performed (Ch. 23 §3.1, §6). The tempting error is to treat a framework's genre as intrinsic and unchangeable.",
   "source": {
    "chapter": "23",
    "anchor": "§3.1 and §6"
   },
   "misconception": "treating a framework's genre as intrinsic and unchangeable"
  },
  {
   "id": "d28-cf-recog-q3",
   "type": "mc",
   "concept": "citation-forensics",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Which is question 3 of the four-question protocol for an 'aligned/compliant/ready' claim (Ch. 23 §3.4)?",
   "choices": [
    {
     "text": "What does the citation hide: the revision pipeline, the phase-in date, the unwritten level?",
     "correct": false
    },
    {
     "text": "What did the citer actually do: where is the evidence row?",
     "correct": true
    },
    {
     "text": "Which instrument, which version?",
     "correct": false
    },
    {
     "text": "Which genre, so what does alignment even consist of?",
     "correct": false
    }
   ],
   "feedback": "Question 3 asks what the citer actually did and where the evidence row is; it is the question most claims do not survive (Ch. 23 §3.4). The tempting error is to stop at question 1, satisfied that an instrument and a version were named.",
   "source": {
    "chapter": "23",
    "anchor": "§3.4"
   },
   "misconception": "stopping at the version question"
  },
  {
   "id": "d28-cf-recall-survive",
   "type": "mc",
   "concept": "citation-forensics",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The chapter says most 'aligned/compliant/ready' claims do not survive which question, and what is a claim that survives all four?",
   "choices": [
    {
     "text": "They do not survive question 1, the version, since an unstated version is itself a finding and most decks cite an instrument without one; such a claim is routine",
     "correct": false
    },
    {
     "text": "They do not survive question 4, the hidden items, because a citation can be true and silent; a claim that survives all four is a logical impossibility",
     "correct": false
    },
    {
     "text": "They do not survive question 2, the genre; a claim that survives all four is marketing",
     "correct": false
    },
    {
     "text": "They do not survive question 3, the evidence hunt; a claim that survives all four is rare and valuable",
     "correct": true
    }
   ],
   "feedback": "Most claims fail at question 3, where the evidence row is demanded; a claim surviving all four is rare and valuable (Ch. 23 §3.4). The tempting error is to assume claims usually die on the version question, which is the easiest to answer.",
   "source": {
    "chapter": "23",
    "anchor": "§3.4"
   },
   "misconception": "assuming claims usually die on the version question"
  },
  {
   "id": "d28-cf-recall-hidden",
   "type": "multi",
   "concept": "citation-forensics",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Question 4 asks what a citation hides. Which three items does the chapter name?",
   "choices": [
    {
     "text": "the revision pipeline",
     "correct": true
    },
    {
     "text": "the phase-in date",
     "correct": true
    },
    {
     "text": "the unwritten level",
     "correct": true
    },
    {
     "text": "the publisher's logo",
     "correct": false
    },
    {
     "text": "the number of co-authors",
     "correct": false
    }
   ],
   "feedback": "The hidden items are the revision pipeline, the phase-in date and the unwritten level (Ch. 23 §3.4): the AI RMF under revision, the high-risk obligations still phasing in, the RSP's ASL-4 measures left unwritten at publication. The tempting error is to think a citation that names an instrument has said everything relevant.",
   "source": {
    "chapter": "23",
    "anchor": "§3.4 and §1",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-012",
     "SRC-REPORT-008"
    ]
   },
   "misconception": "thinking a citation that names an instrument has said everything relevant"
  },
  {
   "id": "d28-cf-recall-unstated",
   "type": "short",
   "concept": "citation-forensics",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In solutions 23.4, when a claim's citation gives no instrument version, question 1 records 'unstated', which is itself a _____. Give the missing word.",
   "accept": [
    "finding",
    "a finding",
    "findings",
    "result"
   ],
   "feedback": "An unstated version is itself a finding (Ch. 23 solutions 23.4): the claim cannot be located on any document, so the absence is recorded rather than filled in by the auditor. The tempting error is to supply the current version on the claimant's behalf.",
   "source": {
    "chapter": "23",
    "anchor": "solutions 23.4 and §3.4"
   },
   "misconception": "supplying the current version on the claimant's behalf",
   "hint": "An auditor records it; it is not an error to be corrected."
  },
  {
   "id": "d28-cf-apply-undated",
   "type": "mc",
   "concept": "citation-forensics",
   "level": "application",
   "difficulty": 2,
   "prompt": "The vendor deck says 'NIST-aligned' with no version and no date. Under the protocol, what is the finding at question 1?",
   "choices": [
    {
     "text": "No finding at question 1: the instrument is named, and since the AI RMF has one published version, 1.0, the name fixes the document and the version question is answered by looking it up rather than by asking the vendor",
     "correct": false
    },
    {
     "text": "A finding if the AI RMF has been revised since the deck was written, since a citation of the current version needs no version stated",
     "correct": false
    },
    {
     "text": "A failure at question 3, since no evidence row was given yet; the version question is deferred until the evidence hunt has found rows to date",
     "correct": false
    },
    {
     "text": "Instrument named, version unstated; 'unstated' is itself a finding, because a compliance citation without a version is a coordinate without a map",
     "correct": true
    }
   ],
   "feedback": "Question 1 asks which instrument at which version, and the solutions record an unstated version as itself a finding (Ch. 23 §3.2, §3.4, solutions 23.4); the chapter's Meridian cell reads 'cited: NIST-aligned (vendor deck, undated)'. The tempting error is to let the instrument's name stand for the version and move on.",
   "source": {
    "chapter": "23",
    "anchor": "§3.2, §3.4 and §4; solutions 23.4",
    "src": [
     "SRC-REPORT-010"
    ]
   },
   "misconception": "letting the instrument's name stand for the version"
  },
  {
   "id": "d28-cf-analyze-ready",
   "type": "mc",
   "concept": "citation-forensics",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "'EU AI Act-ready' is claimed for the high-risk obligations while Annex III is 405 days out and Annex I 649. Which protocol finding is the chapter's?",
   "choices": [
    {
     "text": "No finding: a team that is ready 405 days before its obligations apply has done the work early, and the protocol records the claim as prudent with the distances noted as the margin the deployment has earned",
     "correct": false
    },
    {
     "text": "Question 1: the claim fails because the AI Act carries no version number to pin, so the citation names an instrument the version discipline cannot date",
     "correct": false
    },
    {
     "text": "Question 4: the citation hides the phase-in dates; readiness for a date that has not struck is a prediction about the deployment's future state, not a present property",
     "correct": true
    },
    {
     "text": "Question 2: the claim fails because an obligation can be cited without a date, so the word 'ready' is the defect and the phase-in distances are irrelevant to the finding",
     "correct": false
    }
   ],
   "feedback": "Obligation phase-ins cut both ways: a 'ready' claim about dates hundreds of days out is a prediction about the deployment's future state, not a statement about its present one, and the map's legal row keeps the arithmetic where the reader can see it (Ch. 23 §4, §6; solutions 23.1). The tempting error is to credit early readiness as prudence.",
   "source": {
    "chapter": "23",
    "anchor": "§4 and §6; solutions 23.1",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "crediting early readiness as prudence"
  },
  {
   "id": "d28-cf-analyze-unwritten",
   "type": "mc",
   "concept": "citation-forensics",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Anthropic's RSP was published board-approved with the ASL-4 measures explicitly unwritten. Which protocol question surfaces that, and how is the row written?",
   "choices": [
    {
     "text": "No question surfaces it: an unwritten level is a detail below the protocol's resolution, so the self-commitment row pins the published version, cites the board approval as its audit trail and records the levels as published, complete",
     "correct": false
    },
    {
     "text": "Question 1, the version: a framework with an unwritten level has no version to pin, so the row cites the board approval date in its place",
     "correct": false
    },
    {
     "text": "Question 4, the unwritten level; the self-commitment row pins the published version and its audit trail, and names the unwritten level as a gap",
     "correct": true
    },
    {
     "text": "Question 3, the evidence hunt: an unwritten level is a measurement that did not run, so the row cites the audit trail with the level marked untested rather than unpublished",
     "correct": false
    }
   ],
   "feedback": "The unwritten level is one of the three hidden items question 4 exists to find (Ch. 23 §1, §3.4); the RSP row cites the published version and its audit trail and names ASL-4 as a gap rather than a control. The tempting error is to treat a published framework as complete at every level.",
   "source": {
    "chapter": "23",
    "anchor": "§1 and §3.4",
    "src": [
     "SRC-REPORT-008"
    ]
   },
   "misconception": "treating a published framework as complete at every level"
  },
  {
   "id": "d28-cf-analyze-coverage",
   "type": "mc",
   "concept": "citation-forensics",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A vendor claims 'full OWASP Top 10 coverage'. The coverage grid finds LLM08, LLM09 and LLM10 unmapped. What does the protocol record?",
   "choices": [
    {
     "text": "Question 3 passes with a reservation: the evidence rows cover 7 of the 10 entries, so the protocol records the claim as 70% substantiated and the three unmapped entries are averaged into the percentage rather than listed",
     "correct": false
    },
    {
     "text": "Question 4 fails: the citation hides the list's mixed document dates, and the three unmapped entries are recorded as an open version question rather than as absent evidence rows",
     "correct": false
    },
    {
     "text": "Question 1 fails: the OWASP 2025 list carries no single release date, so the coverage claim cannot be pinned to a list and the three empty rows are secondary to that",
     "correct": false
    },
    {
     "text": "Question 3 fails: the evidence rows exist for 7 entries, not 10; the honest sentence is '7 of 10 entries with named controls and evidence; LLM08/09/10 unmapped and open'",
     "correct": true
    }
   ],
   "feedback": "The grid is the evidence hunt: rows are the ten entries, columns control, evidence, test and gap, and three empty rows contradict 'full coverage'; the honest sentence names them and never says 'full coverage' with a footnote (Ch. 23 solutions 23.3). The tempting error is to let a percentage stand in for the named gaps.",
   "source": {
    "chapter": "23",
    "anchor": "solutions 23.3 and §6",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "letting a percentage stand in for the named gaps"
  },
  {
   "id": "d28-cf-code-keyword",
   "type": "code",
   "concept": "citation-forensics",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "This function is proposed as the audit step for 'aligned' claims. Reading the snippet, which statement is correct?",
   "code": "def audit_claim(claim_text):\n    # a claim is verified if it names a registered instrument\n    instruments = [\"NIST\", \"AI RMF\", \"EU AI Act\", \"OWASP\", \"ATLAS\"]\n    named = [i for i in instruments if i.lower() in claim_text.lower()]\n    return {\"verified\": bool(named), \"instruments\": named}",
   "choices": [
    {
     "text": "Wrong: keyword presence answers part of question 1 only; it records no version, no genre, no evidence row and nothing hidden, so a deck that says 'NIST-aligned' with no performed function would pass as verified",
     "correct": true
    },
    {
     "text": "Correct: the audit's job is to establish which instrument is claimed, and a claim that names a registered instrument is verified as far as the protocol requires, since version, genre and evidence are the vendor's to supply afterwards",
     "correct": false
    },
    {
     "text": "Wrong in coverage: the list omits 'ISO 42001', so a claim naming that standard would pass unverified, and the method is otherwise right because a longer keyword list is a more complete audit",
     "correct": false
    },
    {
     "text": "Correct, provided each instrument in the list is pinned to a version before the loop, since a keyword matched against a versioned list answers the version question and leaves the evidence to be read by hand",
     "correct": false
    }
   ],
   "feedback": "The protocol's four questions are version, genre, evidence and hidden items (Ch. 23 §3.4); a keyword match answers none of them beyond the instrument's name, and most claims fail at the evidence question the snippet never asks. The tempting error is to automate the cheapest question and call it an audit.",
   "source": {
    "chapter": "23",
    "anchor": "§3.4"
   },
   "misconception": "automating the cheapest question and calling it an audit"
  },
  {
   "id": "d28-cf-transfer-own",
   "type": "free",
   "concept": "citation-forensics",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Apply the four-question protocol to one 'aligned', 'compliant' or 'ready' claim you have actually seen (name the source), or to a claim you construct honestly and label as constructed. Write a one-line finding for each question and the verdict.",
   "model": "A strong answer runs the questions in order and refuses to fill gaps on the claimant's behalf. Example on a constructed claim, 'our assistant is OWASP Top 10 compliant'. (1) Instrument and version: the OWASP Top 10 for LLM Applications 2025, pinned as fetched, since the list carries no single release date; a claim with no list version is recorded 'unstated'. (2) Genre: a community list, so 'compliant' is not even the right verb; the claim would have to be a coverage statement with named gaps. (3) Evidence: the grid of ten entries with a control, a test citation with denominator and interval, and a gap per entry; entries with no evidence row are unmapped. (4) Hidden: the list's mixed document dates and any entry the deck omits. Verdict: the claim survives only as 'n of 10 entries mapped; named gaps: ...'. The finding is written as a map row, with the fetch date, and the claimant's words quoted beside it.",
   "essentials": [
    "Gives a finding for each of the four questions in order (instrument and version; genre; evidence rows; hidden items)",
    "Refuses to supply missing versions or evidence on the claimant's behalf and records 'unstated' or 'no evidence row' as findings",
    "Ends with a verdict written as the honest form of the claim, not a bare pass or fail"
   ],
   "feedback": "Self-assess against the essentials. The protocol asks instrument and version, genre, what the citer did and what the citation hides; most claims fail the third (Ch. 23 §3.4, solutions 23.4). The tempting error is to audit the wording instead of the evidence.",
   "source": {
    "chapter": "23",
    "anchor": "§3.4; solutions 23.3 and 23.4",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "auditing the wording of a claim instead of its evidence"
  },
  {
   "id": "d28-sm-recog-rows",
   "type": "multi",
   "concept": "standards-map",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Which rows does the Meridian standards map carry (Ch. 23 §4)?",
   "choices": [
    {
     "text": "a legal (obligation) row",
     "correct": true
    },
    {
     "text": "guidance rows",
     "correct": true
    },
    {
     "text": "vocabulary rows",
     "correct": true
    },
    {
     "text": "commitment rows",
     "correct": true
    },
    {
     "text": "a benchmark leaderboard row",
     "correct": false
    }
   ],
   "feedback": "Meridian's map has the legal row, guidance rows for the NIST functions, vocabulary rows for OWASP and ATLAS, commitment rows for the vendor's framework, and the cited-versus-actual column on every row (Ch. 23 §4). The tempting error is to expect a performance table; the map records citations, evidence and gaps.",
   "source": {
    "chapter": "23",
    "anchor": "§4"
   },
   "misconception": "expecting a performance table rather than a citation map"
  },
  {
   "id": "d28-sm-recall-govern",
   "type": "mc",
   "concept": "standards-map",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the NIST row of Meridian's map (Ch. 23 §4), the Govern cell cites ...",
   "choices": [
    {
     "text": "roles for the agent_guard policy owner",
     "correct": true
    },
    {
     "text": "the Ch. 14 context and tool inventory",
     "correct": false
    },
    {
     "text": "the paired trials and the Ch. 18 instruments",
     "correct": false
    },
    {
     "text": "the re-audit triggers of Ch. 22",
     "correct": false
    }
   ],
   "feedback": "Govern cites roles for the agent_guard policy owner; Map cites the Ch. 14 context and tool inventory, Measure the paired trials and Ch. 18 instruments, Manage the Ch. 22 re-audit triggers (Ch. 23 §4). The tempting error is to treat the four functions as interchangeable labels for 'we have documents'.",
   "source": {
    "chapter": "23",
    "anchor": "§4",
    "src": [
     "SRC-REPORT-010"
    ]
   },
   "misconception": "treating the four functions as interchangeable labels"
  },
  {
   "id": "d28-sm-recall-measure",
   "type": "mc",
   "concept": "standards-map",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the NIST row of Meridian's map (Ch. 23 §4), the Measure cell cites ...",
   "choices": [
    {
     "text": "the re-audit triggers of Ch. 22, which exist but are untested",
     "correct": false
    },
    {
     "text": "the Ch. 14 context and tool inventory",
     "correct": false
    },
    {
     "text": "the paired trials and the Ch. 18 instruments",
     "correct": true
    },
    {
     "text": "roles for the agent_guard policy owner",
     "correct": false
    }
   ],
   "feedback": "Measure cites the paired trials and the Ch. 18 instruments, with the course's own committed artifacts as the performed evidence (Ch. 23 §4). The tempting error is to move the re-audit triggers into Measure because both sound like measurement; the triggers are the Manage cell.",
   "source": {
    "chapter": "23",
    "anchor": "§4",
    "src": [
     "SRC-REPORT-010"
    ]
   },
   "misconception": "moving the re-audit triggers into the Measure cell"
  },
  {
   "id": "d28-sm-recall-manage",
   "type": "mc",
   "concept": "standards-map",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the NIST row of Meridian's map (Ch. 23 §4), the Manage cell cites ..., and the cited-versus-actual column records it as ...",
   "choices": [
    {
     "text": "the re-audit triggers of Ch. 22; performed, since the triggers exist and a function with an artifact on file counts as performed",
     "correct": false
    },
    {
     "text": "the paired trials of Ch. 18; performed with evidence rows E1-E4",
     "correct": false
    },
    {
     "text": "the roles for the agent_guard policy owner; performed, with the owner named",
     "correct": false
    },
    {
     "text": "the re-audit triggers of Ch. 22; partial, the triggers exist but are untested",
     "correct": true
    }
   ],
   "feedback": "Manage cites the Ch. 22 re-audit triggers, and the cell is partial because the triggers exist untested; the actual half of the cited-versus-actual cell reads 'Govern/Map/Measure performed with evidence rows E1-E4, Manage partial (re-audit triggers exist, untested)' (Ch. 23 §4). The tempting error is to upgrade 'exists' to 'performed'.",
   "source": {
    "chapter": "23",
    "anchor": "§4",
    "src": [
     "SRC-REPORT-010"
    ]
   },
   "misconception": "upgrading an existing trigger to a performed function"
  },
  {
   "id": "d28-sm-recall-controls",
   "type": "multi",
   "concept": "standards-map",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which OWASP-to-control pairings are the chapter's for Meridian (Ch. 23 §4)?",
   "choices": [
    {
     "text": "LLM01 to the R1-R4 policy",
     "correct": true
    },
    {
     "text": "LLM06 to the privilege matrix",
     "correct": true
    },
    {
     "text": "LLM05 to the store-writer controls",
     "correct": true
    },
    {
     "text": "LLM08 to the vector-store policy",
     "correct": false
    },
    {
     "text": "LLM09 to the misinformation filter",
     "correct": false
    }
   ],
   "feedback": "The chapter names LLM01 to the R1-R4 policy, LLM06 to the privilege matrix and LLM05 to the store-writer controls, with LLM03 and LLM04 mapped to Ch. 16's supply-chain and poisoning rows; LLM08, LLM09 and LLM10 are unmapped (Ch. 23 §4). The tempting error is to invent controls for the unmapped entries to complete the grid.",
   "source": {
    "chapter": "23",
    "anchor": "§4",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "inventing controls for the unmapped entries to complete the grid"
  },
  {
   "id": "d28-sm-recall-gaps",
   "type": "mc",
   "concept": "standards-map",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The three OWASP 2025 entries Meridian leaves unmapped are ...",
   "choices": [
    {
     "text": "LLM02, LLM07 and LLM10 (disclosure, prompt leakage, unbounded consumption)",
     "correct": false
    },
    {
     "text": "LLM03, LLM04 and LLM06 (supply chain, poisoning, agency), the entries the chapter names controls for",
     "correct": false
    },
    {
     "text": "LLM08, LLM09 and LLM10 (vector store, misinformation, consumption)",
     "correct": true
    },
    {
     "text": "LLM06, LLM07 and LLM08 (agency, prompt leakage, vector store)",
     "correct": false
    }
   ],
   "feedback": "LLM08, LLM09 and LLM10, vector store, misinformation and consumption, are the named open gaps; 7 of 10 entries have mapped controls (Ch. 23 §4). The tempting error is to average them into a coverage percentage.",
   "source": {
    "chapter": "23",
    "anchor": "§4 and §6",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "averaging the unmapped entries into a coverage percentage"
  },
  {
   "id": "d28-sm-recall-coverage",
   "type": "numeric",
   "concept": "standards-map",
   "level": "recall",
   "difficulty": 1,
   "prompt": "How many of the ten OWASP 2025 entries have mapped controls in Meridian's map?",
   "answer": 7,
   "tolerance": 0,
   "feedback": "7 of 10 entries have mapped controls, with LLM08, LLM09 and LLM10 named as unmapped open gaps (Ch. 23 §4). The tempting error is to report the number without the three names beside it.",
   "source": {
    "chapter": "23",
    "anchor": "§4",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "reporting the count without the named gaps",
   "unit": "entries"
  },
  {
   "id": "d28-sm-recall-unmapped",
   "type": "numeric",
   "concept": "standards-map",
   "level": "recall",
   "difficulty": 1,
   "prompt": "And how many entries are unmapped?",
   "answer": 3,
   "tolerance": 0,
   "feedback": "Three entries are unmapped, LLM08, LLM09 and LLM10, and the chapter insists they are named beside the 7 (Ch. 23 §4, §6). The tempting error is to let 10 minus 7 stand without the names.",
   "source": {
    "chapter": "23",
    "anchor": "§4 and §6",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "reporting a difference without the names behind it",
   "unit": "entries"
  },
  {
   "id": "d28-sm-apply-llm01",
   "type": "mc",
   "concept": "standards-map",
   "level": "application",
   "difficulty": 3,
   "prompt": "Writing Meridian's LLM01 (prompt injection) evidence cell in the form solutions 23.3 specify, which is correct?",
   "choices": [
    {
     "text": "Control: the R1-R4 policy; test: agent_guard blocked 6 of 8 attack scenarios, 75.0% with Wilson interval [40.9%, 92.9%]",
     "correct": true
    },
    {
     "text": "Control: the R1-R4 policy, which agent_guard enforces on each request; status: covered, since a policy deployed and enforced against prompt injection is the evidence the LLM01 row requires",
     "correct": false
    },
    {
     "text": "Control: the R1-R4 policy; status: covered in production, with no injection observed in the owner's logs",
     "correct": false
    },
    {
     "text": "Control: the R1-R4 policy; test: agent_guard blocked most of the eight attack scenarios run against it, a pass rate the row records without an interval because eight scenarios are too few for one",
     "correct": false
    }
   ],
   "feedback": "The evidence row is the Ch. 22 form: control name, test citation with denominator and interval, and the solutions' own example is agent_guard's 6 of 8 for the LLM01 row, 75.0% [40.9%, 92.9%] (Ch. 23 solutions 23.3). 'We handle injection' is exactly what the solutions say not to write. The tempting error is to let the control's existence stand for its test.",
   "source": {
    "chapter": "23",
    "anchor": "§4 and solutions 23.3",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "letting a control's existence stand for its test"
  },
  {
   "id": "d28-sm-apply-llm01-hi",
   "type": "numeric",
   "concept": "standards-map",
   "level": "application",
   "difficulty": 3,
   "prompt": "agent_guard blocked 6 of 8 attack scenarios. Compute the Wilson 95% upper bound with z = 1.96 and give it as a proportion to three decimals, then compare with the solutions' 92.9%.",
   "answer": 0.929,
   "tolerance": 0.002,
   "feedback": "p = 0.75; z squared over n is 0.4802, so the centre is (0.75 + 0.2401)/1.4802 = 0.6689 and the half-width is 1.96 x sqrt(0.75 x 0.25/8 + 0.01500625)/1.4802 = 0.2596; the interval is [0.409, 0.929], the solutions' [40.9%, 92.9%] (Ch. 23 solutions 23.3). The tempting error is to report 75.0% without the interval that says how little 8 scenarios pin it down.",
   "source": {
    "chapter": "23",
    "anchor": "solutions 23.3",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "reporting a point estimate without the interval",
   "hint": "centre = (p + z^2/(2n)) / (1 + z^2/n); half-width = z * sqrt(p(1-p)/n + z^2/(4n^2)) / (1 + z^2/n); upper bound = centre + half-width."
  },
  {
   "id": "d28-sm-analyze-cited",
   "type": "mc",
   "concept": "standards-map",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Meridian's NIST row, cited-versus-actual cell: 'cited: NIST-aligned (vendor deck, undated)'. What does the 'actual' half record?",
   "choices": [
    {
     "text": "AI RMF 1.0 with Govern, Map and Measure performed against evidence rows E1-E4, Manage partial because the re-audit triggers exist untested",
     "correct": true
    },
    {
     "text": "AI RMF 1.0 with the four functions performed, since Govern, Map and Measure carry evidence rows E1-E4 and Manage carries the Ch. 22 re-audit triggers, which exist and therefore count as performed",
     "correct": false
    },
    {
     "text": "AI RMF at its latest revision, with Govern, Map and Measure performed against evidence rows E1-E4 and Manage partial",
     "correct": false
    },
    {
     "text": "Alignment certified by the policy owner, whose signed statement stands in for the four function cells and their evidence rows",
     "correct": false
    }
   ],
   "feedback": "The cited-versus-actual cell quotes what the deck says and what the map found: 'Govern/Map/Measure performed with evidence rows E1-E4, Manage partial (re-audit triggers exist, untested)' (Ch. 23 §4). The tempting error is to upgrade 'partial' to 'performed' because the triggers exist.",
   "source": {
    "chapter": "23",
    "anchor": "§4",
    "src": [
     "SRC-REPORT-010"
    ]
   },
   "misconception": "upgrading 'partial' to 'performed' because the triggers exist"
  },
  {
   "id": "d28-sm-analyze-gap",
   "type": "mc",
   "concept": "standards-map",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The same cell ends 'gap: framework revision pending, map pinned to 1.0'. Why is this a gap and not a footnote?",
   "choices": [
    {
     "text": "Because a framework under revision is a framework superseded: the 1.0 text the evidence was performed under is no longer the current standard, so the gap records that the E1-E4 rows are void until the functions are re-performed against the revision",
     "correct": false
    },
    {
     "text": "Because the version number is out of date: the gap records that 1.0 is an old label the row should replace with the revision's number once it is published, the evidence cells staying as they are",
     "correct": false
    },
    {
     "text": "Because a revision is pending and nothing more: the gap is a courtesy note that a newer document exists, and the evidence performed under 1.0 needs no re-reading since the deck's citation is unchanged",
     "correct": false
    },
    {
     "text": "Because the cited framework is under revision, the map's rows describe a document that will change; pinning 1.0 tells a reader which text the evidence was performed under and that the citation will need re-reading",
     "correct": true
    }
   ],
   "feedback": "Version drift is silent: the revision changes what 'NIST-aligned' will refer to while the deck's words stay the same, so the pinned version is the reader's only coordinate and the gap names the drift (Ch. 23 §3.2, §6). The tempting error is to treat a pending revision as either irrelevant or as already invalidating the evidence.",
   "source": {
    "chapter": "23",
    "anchor": "§3.2, §4 and §6",
    "src": [
     "SRC-REPORT-010"
    ]
   },
   "misconception": "treating a pending revision as irrelevant or as already invalidating"
  },
  {
   "id": "d28-sm-analyze-commit",
   "type": "multi",
   "concept": "standards-map",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which four audit questions does the commitment row of Meridian's map answer for the vendor's safety-level claim (Ch. 23 §4)?",
   "choices": [
    {
     "text": "threshold definitions operational?",
     "correct": true
    },
    {
     "text": "measurements run?",
     "correct": true
    },
    {
     "text": "decisions track levels?",
     "correct": true
    },
    {
     "text": "version pinned?",
     "correct": true
    },
    {
     "text": "was the framework peer reviewed?",
     "correct": false
    }
   ],
   "feedback": "The commitment row answers Ch. 20's audit questions, operational thresholds, measurements run, decisions tracking levels and the version pinned, each with a citation or a gap (Ch. 23 §4). The tempting error is to accept a published framework as its own evidence.",
   "source": {
    "chapter": "23",
    "anchor": "§4 and §3.3",
    "src": [
     "SRC-REPORT-008",
     "SRC-REPORT-009"
    ]
   },
   "misconception": "accepting a published framework as its own evidence"
  },
  {
   "id": "d28-sm-analyze-actual-evidence",
   "type": "mc",
   "concept": "standards-map",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Meridian's NIST cells cite 'the course's own committed artifacts as the performed evidence'. What kind of evidence is that for the Govern, Map and Measure cells?",
   "choices": [
    {
     "text": "The course's committed results: the paired trials and Ch. 18 instruments behind E1-E4 for Measure, the Ch. 14 inventory for Map, the policy owner's role for Govern; evidence recorded, not asserted",
     "correct": true
    },
    {
     "text": "Descriptions the course wrote about its own practice: the governance text for Govern, its account of the inventory for Map and the lab write-ups for Measure, which count as performed because the course is their author and their citer",
     "correct": false
    },
    {
     "text": "Vendor assertions from the deck, accepted for the three cells because the deck's 'NIST-aligned' claim is the statement in the record that the functions were walked",
     "correct": false
    },
    {
     "text": "The NIST AI RMF Playbook's example text for each function, copied into the cells as the performed evidence, since the framework's own examples show what performing a function looks like",
     "correct": false
    }
   ],
   "feedback": "Each function cell cites a committed artifact the course actually produced, which is what 'performed' means for a guidance row (Ch. 23 §3.1, §4). The tempting error is to accept descriptions in place of artifacts.",
   "source": {
    "chapter": "23",
    "anchor": "§3.1 and §4",
    "src": [
     "SRC-REPORT-010"
    ]
   },
   "misconception": "accepting descriptions in place of artifacts"
  },
  {
   "id": "d28-sm-transfer-own",
   "type": "free",
   "concept": "standards-map",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer the Meridian map's structure to a deployment you know or can imagine. List the rows you would create (one per genre), the pin for each, and for each row the one cell that would make it a brochure if left empty.",
   "model": "A strong answer reproduces the structure, not the content. Rows: a legal row for the EU AI Act with the distances computed from a stated decision date and the class question kept open; a guidance row pinning AI RMF 1.0 with the revision note and a performed-evidence cell per function; an OWASP row pinned to the 2025 list as fetched with the coverage grid and named gaps; an ATLAS row with counts at a stated fetch date and the technique families used; a self-commitment row for the vendor framework with its published version and the four audit questions answered. The cell that makes each row a brochure if empty is the same one: cited versus actual, the gap named, which is where the artifact earns its name (Ch. 23 §9 hint 23.4, solutions 23.4). For the vocabulary rows the gap is the unmapped entries; for the guidance row it is the unperformed or partial function; for the legal row it is the open class question; for the commitment row it is the unanswered audit question. A transfer that keeps the six columns and fills the last one has understood the artifact.",
   "essentials": [
    "Creates a row per genre with a pin (version or list date, fetch date) for each",
    "Names cited-versus-actual (the gap) as the cell that turns a row into a brochure when empty",
    "Gives a genre-specific gap for at least two rows"
   ],
   "feedback": "Self-assess against the essentials. The map's rows come by genre and every row carries the cited-versus-actual column; leave it empty and you have a brochure (Ch. 23 §4, §9 hint 23.4, solutions 23.4). The tempting error is to copy Meridian's content instead of its structure.",
   "source": {
    "chapter": "23",
    "anchor": "§4, §9 hint 23.4; solutions 23.4"
   },
   "misconception": "copying Meridian's content instead of its structure"
  },
  {
   "id": "d28-wk-partial-gap",
   "type": "numeric",
   "concept": "obligation-vs-guidance",
   "level": "application",
   "difficulty": 2,
   "prompt": "The chapter's distances as of its verification date: Annex III 405 days out, Annex I 649 days out. From these two numbers alone, how many days apart are the two phase-in dates?",
   "answer": 244,
   "tolerance": 0,
   "feedback": "649 minus 405 = 244 days between the Annex III and Annex I phase-ins; the two distances share one decision date, so they can be subtracted without knowing any calendar date. The same trick gives 813 minus 447 = 366 days from entry into force to the Chapter V date. The tempting error is to add the two distances.",
   "source": {
    "chapter": "23",
    "anchor": "§1 and §4; solutions 23.2",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "adding two distances that share a decision date",
   "hint": "Both distances are measured from the same decision date, so their difference is the distance between the milestones.",
   "unit": "days"
  },
  {
   "id": "d28-wk-guided-coverage",
   "type": "mc",
   "concept": "standards-map",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Meridian's OWASP row: 7 of 10 entries with mapped controls, LLM08/09/10 unmapped. Which sentence survives an audit?",
   "choices": [
    {
     "text": "'Coverage is 7 of 10 entries with named controls and evidence; LLM08/09/10 are unmapped and open, tracked in the risk register'",
     "correct": true
    },
    {
     "text": "'Coverage is 70% of the OWASP Top 10 for LLM Applications 2025, with the three remaining entries scheduled for the next release', since the number is accurate and the gaps are owned",
     "correct": false
    },
    {
     "text": "'Full coverage of the OWASP Top 10, with three items in progress', since an entry with a control under development is covered in substance",
     "correct": false
    },
    {
     "text": "'Substantial coverage of the OWASP Top 10 for 2025', since a summary word is honest when the grid behind it is complete",
     "correct": false
    }
   ],
   "feedback": "'7 of 10' is honest only with the three named gaps beside it; 'full coverage' with a footnote and a bare percentage both average the unmapped entries away, the Ch. 21 vague-motivation pattern in compliance clothing (Ch. 23 §6, §9 hint 23.3, solutions 23.3). The tempting error is to think an accurate percentage is an honest claim.",
   "source": {
    "chapter": "23",
    "anchor": "§6, §9 hint 23.3; solutions 23.3",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "thinking an accurate percentage is an honest claim"
  },
  {
   "id": "d28-wk-independent-cited",
   "type": "mc",
   "concept": "standards-map",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Meridian's NIST row, cited-versus-actual cell: 'cited: NIST-aligned (vendor deck, undated); actual: AI RMF 1.0 functions Govern/Map/Measure performed with evidence rows E1-E4, Manage partial (re-audit triggers exist, untested); gap: framework revision pending, map pinned to 1.0.' Which reading is correct?",
   "choices": [
    {
     "text": "The claim passes in full: four functions are named in the actual half and three carry evidence rows, so a vendor that names the fourth has performed it too and the gap cell is a formality the row could drop",
     "correct": false
    },
    {
     "text": "The claim survives the evidence question with a named gap: three functions have evidence rows, Manage is partial, and the version is pinned against a pending revision",
     "correct": true
    },
    {
     "text": "The claim fails: a partial function voids the alignment, since a guidance row is performed or it is not, and the untested re-audit triggers show the walk stopped at three",
     "correct": false
    },
    {
     "text": "The cell is a footnote: the row's mapped controls and evidence citations are the finding, and the cited-versus-actual text restates them with the vendor's wording",
     "correct": false
    }
   ],
   "feedback": "The cell prices the claim: three functions performed against evidence rows, the fourth partial, the version pinned and the revision named as the gap (Ch. 23 §4). The tempting error is the binary reading, either 'partial means failed' or 'named means performed'.",
   "source": {
    "chapter": "23",
    "anchor": "§4",
    "src": [
     "SRC-REPORT-010"
    ]
   },
   "misconception": "reading a priced claim in binary, either 'partial means failed' or 'named means performed'"
  },
  {
   "id": "d28-wk-transfer-clock",
   "type": "numeric",
   "concept": "obligation-vs-guidance",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A constructed decision date 60 days after the chapter's verification date. Distances are milestone minus decision date, so negative means already in force. Give the signed Annex III distance in days.",
   "answer": 345,
   "tolerance": 0,
   "feedback": "405 minus 60 = 345 days still out, so Annex III remains pending; the full clock at that date reads entry into force -873, Chapter V -507, Annex III +345 and Annex I +589, each 60 days further along (Ch. 23 §4; solutions 23.2). The tempting error is to add 60, which would move a pending phase-in farther away as time passes.",
   "source": {
    "chapter": "23",
    "anchor": "§4; solutions 23.2",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "adding days to a distance as time passes",
   "hint": "Every distance measured from the chapter's date moves by 60 toward the past when the decision date is 60 days later: subtract 60 from each chapter distance.",
   "unit": "days"
  },
  {
   "id": "d28-viz-flow-legal",
   "type": "mc",
   "concept": "safety-case-instruments",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Reading the flow diagram: which instrument feeds the legal scope statements slot, and what does the edge label say it brings?",
   "choices": [
    {
     "text": "The EU AI Act, bringing its classes and dates",
     "correct": true
    },
    {
     "text": "The NIST functions, bringing classes and dates",
     "correct": false
    },
    {
     "text": "ATLAS, bringing technique families",
     "correct": false
    },
    {
     "text": "The corporate frameworks, bringing audit questions",
     "correct": false
    }
   ],
   "feedback": "The AI Act's classes and dates bound the ODD: the legal scope statement asks whether the use case is in an Annex III class and when the phase-in strikes (Ch. 23 §3.3). The tempting error is to follow the NIST edge, which leads to process evidence.",
   "source": {
    "chapter": "23",
    "anchor": "§3.3; solutions 23.1",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-012",
     "SRC-REPORT-011",
     "SRC-REPORT-004",
     "SRC-REPORT-008"
    ]
   },
   "misconception": "following the NIST edge to the legal slot"
  },
  {
   "id": "d28-viz-flow-vocab",
   "type": "multi",
   "concept": "safety-case-instruments",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Reading the flow diagram: which two nodes feed the hazard vocabulary slot?",
   "choices": [
    {
     "text": "OWASP Top 10 for LLM Applications 2025 (community list)",
     "correct": true
    },
    {
     "text": "MITRE ATLAS (knowledge base)",
     "correct": true
    },
    {
     "text": "NIST AI RMF 1.0 (guidance)",
     "correct": false
    },
    {
     "text": "EU AI Act (obligation)",
     "correct": false
    },
    {
     "text": "Corporate frameworks (self-commitment)",
     "correct": false
    }
   ],
   "feedback": "Hazard vocabulary is fed by ATLAS on the adversary side and by the OWASP entries on the deployment side; the NIST functions lead to process evidence, the AI Act to legal scope and the frameworks to commitment evidence (Ch. 23 §3.3). The tempting error is to send the voluntary framework's functions to the vocabulary slot because they 'describe' risk.",
   "source": {
    "chapter": "23",
    "anchor": "§3.3; solutions 23.1",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-012",
     "SRC-REPORT-011",
     "SRC-REPORT-004",
     "SRC-REPORT-008"
    ]
   },
   "misconception": "sending the NIST functions to the vocabulary slot because they 'describe' risk"
  },
  {
   "id": "d28-viz-flow-process",
   "type": "mc",
   "concept": "safety-case-instruments",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the flow diagram: a hazard row in the case cites 'Govern, Map, Measure, Manage'. Which edge did the author follow wrongly?",
   "choices": [
    {
     "text": "No edge was followed wrongly: the NIST functions manage hazards by name, so a hazard row may cite them, and the missing citation is the ATLAS techniques that would complete the vocabulary",
     "correct": false
    },
    {
     "text": "ATLAS to hazard vocabulary; the author should have followed the OWASP edge alone into the hazard row, since ATLAS, a knowledge base, supplies counts and not words",
     "correct": false
    },
    {
     "text": "EU AI Act to legal scope statements, since the Act's Annex classes name the hazards and belong in the hazard row",
     "correct": false
    },
    {
     "text": "NIST AI RMF 1.0 to process evidence; the functions belong to process evidence, while hazard vocabulary is fed by ATLAS and OWASP",
     "correct": true
    }
   ],
   "feedback": "The four functions are the NIST row's grammar and feed the process evidence slot; the hazard row needed the ATLAS techniques and OWASP entries (Ch. 23 §3.3). The tempting error is to see 'Govern' in a hazard row and assume it belongs there because governance sounds like hazard management.",
   "source": {
    "chapter": "23",
    "anchor": "§3.3; solutions 23.1",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-012",
     "SRC-REPORT-011",
     "SRC-REPORT-004",
     "SRC-REPORT-008"
    ]
   },
   "misconception": "assuming a governance-sounding label belongs in a hazard row"
  },
  {
   "id": "d28-viz-flow-atlas-requirement",
   "type": "mc",
   "concept": "safety-case-instruments",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the flow diagram: a reviewer sees an edge from ATLAS and reads the row as a requirement the deployment must meet. What does the diagram say?",
   "choices": [
    {
     "text": "ATLAS feeds the hazard vocabulary slot as a requirement set: the technique families on its edge are the adversary behaviours a deployment must block, and the counts are the requirements it is audited against",
     "correct": false
    },
    {
     "text": "ATLAS has no edge into a slot, so a row that cites it is invalid and the reviewer is reading a node placed outside the safety case",
     "correct": false
    },
    {
     "text": "ATLAS feeds only the hazard vocabulary slot with technique families and fetch-date counts; it is a knowledge base and obligates no one",
     "correct": true
    },
    {
     "text": "ATLAS feeds the process evidence slot, so the row records which adversary techniques the red team reproduced, the way the NIST row records functions performed",
     "correct": false
    }
   ],
   "feedback": "ATLAS's only edge leads to hazard vocabulary, with the counts pinned at the fetch date; it is a living knowledge base and citing it as a requirement is the genre error the chapter instruments (Ch. 23 §1, §3.3, §5). The tempting error is to read a node's presence as authority.",
   "source": {
    "chapter": "23",
    "anchor": "§3.3; solutions 23.1",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-012",
     "SRC-REPORT-011",
     "SRC-REPORT-004",
     "SRC-REPORT-008"
    ]
   },
   "misconception": "reading a node's presence in a diagram as authority"
  },
  {
   "id": "d28-viz-clock-signed",
   "type": "mc",
   "concept": "obligation-vs-guidance",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Reading the table: which milestones are already in force as of the decision date, and how can you tell?",
   "choices": [
    {
     "text": "Annex III and Annex I: their distances are positive, and a positive distance reads as time already accrued since the milestone",
     "correct": false
    },
    {
     "text": "Not one yet: the Act phases in at once, and the distances are months of preparation",
     "correct": false
    },
    {
     "text": "The four milestones alike: a negative distance counts down to a milestone, so -813 is the one still furthest away",
     "correct": false
    },
    {
     "text": "Entry into force and GPAI Chapter V: their signed distances are negative (-813 and -447)",
     "correct": true
    }
   ],
   "feedback": "Distance is milestone minus decision date, so a negative value is a milestone already behind the decision date: the Act in force 813 days and Chapter V 447 (Ch. 23 §4; §9 hint 23.2: the sign is the point). The tempting error is to read the magnitudes and ignore the signs.",
   "source": {
    "chapter": "23",
    "anchor": "§1, §4 and §9 hint 23.2; solutions 23.2",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "reading the magnitudes and ignoring the signs"
  },
  {
   "id": "d28-viz-clock-apart",
   "type": "numeric",
   "concept": "obligation-vs-guidance",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the table: how many days apart are the two pending phase-ins (Annex I distance minus Annex III distance)?",
   "answer": 244,
   "tolerance": 0,
   "feedback": "649 minus 405 = 244 days; both distances are measured from the same decision date, so their difference is the gap between the two phase-ins (Ch. 23 §4; solutions 23.2). The tempting error is to add the two distances.",
   "source": {
    "chapter": "23",
    "anchor": "§1, §4 and §9 hint 23.2; solutions 23.2",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "adding two distances that share a decision date",
   "unit": "days"
  },
  {
   "id": "d28-viz-clock-prediction",
   "type": "mc",
   "concept": "obligation-vs-guidance",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the table: a team says it is 'Annex III ready' at the decision date. What is the statement, on the chapter's account?",
   "choices": [
    {
     "text": "A prediction about the deployment's state 405 days out (13.3 months), not a present property",
     "correct": true
    },
    {
     "text": "A present property, since readiness can be established in advance: the controls the Annex III obligations will require either exist at the decision date or not",
     "correct": false
    },
    {
     "text": "A statement about Chapter V, which is already in force, since provider duties come first",
     "correct": false
    },
    {
     "text": "A legal conclusion the map draws for the team, since the arithmetic settles readiness",
     "correct": false
    }
   ],
   "feedback": "Obligation phase-ins cut both ways: 'ready' claims about dates 405 or 649 days out are predictions about the deployment's future state, not statements about its present one (Ch. 23 §6). The tempting error is to treat advance readiness as a present property.",
   "source": {
    "chapter": "23",
    "anchor": "§6 and §4",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "treating advance readiness as a present property"
  },
  {
   "id": "d28-viz-clock-not",
   "type": "mc",
   "concept": "obligation-vs-guidance",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the table: what does it not tell you about Meridian?",
   "choices": [
    {
     "text": "Whether its use case falls under Annex III, Annex I or neither, and whether its model is a GPAI model placed after the Chapter V date; those are class and provenance questions the map states and does not answer",
     "correct": true
    },
    {
     "text": "How many days the Act has been in force, since the table is read as giving distances for the two pending phase-ins and leaving the two in-force milestones as calendar dates the reader has to subtract",
     "correct": false
    },
    {
     "text": "Which phases are still pending at the decision date, since the signed distances give the days to or since each milestone and leave the pending-or-in-force reading to the reader",
     "correct": false
    },
    {
     "text": "That a 'ready' claim about the Annex III obligations is a prediction about the deployment's future state rather than a present property, because the table is taken to carry signed distances and months alone, with the reading of a readiness claim left to the chapter's solutions",
     "correct": false
    }
   ],
   "feedback": "The timeline facts are verified and computable; the class determination, Annex III against Annex I against neither, and the model-placement question require interpreting articles against the use case, which the map separates from the arithmetic and does not answer (Ch. 23 §4; solutions 23.2). The tempting error is to let a clean arithmetic table imply a settled class question.",
   "source": {
    "chapter": "23",
    "anchor": "§1, §4 and §9 hint 23.2; solutions 23.2",
    "src": [
     "SRC-REPORT-012"
    ]
   },
   "misconception": "letting a clean arithmetic table imply a settled class question"
  },
  {
   "id": "d28-viz-owasp-unmapped",
   "type": "multi",
   "concept": "standards-map",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Reading the chart: which OWASP 2025 entries have no bar, that is, no mapped control at Meridian?",
   "choices": [
    {
     "text": "LLM08 vector and embedding weaknesses",
     "correct": true
    },
    {
     "text": "LLM09 misinformation",
     "correct": true
    },
    {
     "text": "LLM10 unbounded consumption",
     "correct": true
    },
    {
     "text": "LLM01 prompt injection",
     "correct": false
    },
    {
     "text": "LLM06 excessive agency",
     "correct": false
    }
   ],
   "feedback": "Three entries have no bar: LLM08, LLM09 and LLM10, the named open gaps beside the 7 of 10 coverage (Ch. 23 §4, §6). The tempting error is to describe the chart as 'mostly covered' and move on.",
   "source": {
    "chapter": "23",
    "anchor": "§4 and §6",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "describing the coverage chart as 'mostly covered' and moving on"
  },
  {
   "id": "d28-viz-owasp-pct",
   "type": "numeric",
   "concept": "standards-map",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the chart: what percentage of the entries has a bar? Give the number only, without a percent sign.",
   "answer": 70,
   "tolerance": 0,
   "feedback": "7 bars of 10 entries is 70%; the chapter's point is that the percentage is honest only with the three named gaps beside it, LLM08, LLM09 and LLM10 (Ch. 23 §4, §6). The tempting error is to report 70% as the coverage claim.",
   "source": {
    "chapter": "23",
    "anchor": "§4 and §6",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "reporting 70% as the coverage claim",
   "unit": "%"
  },
  {
   "id": "d28-viz-owasp-02-07",
   "type": "mc",
   "concept": "standards-map",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Reading the chart: LLM02 and LLM07 have bars like LLM01 and LLM06. What does the chapter's text let you say about their controls?",
   "choices": [
    {
     "text": "That they map to the R1-R4 policy and the privilege matrix like their neighbours, since the chart gives LLM02 and LLM07 bars of 1, and a mapped entry in a run of seven carries the control the chapter names for the entry next to it, so the row can be completed from the grid's pattern",
     "correct": false
    },
    {
     "text": "That they are unmapped in substance, since a bar of 1 means the entry is listed in the chapter and an entry whose control the text does not name is an open gap the chart has drawn on the wrong side",
     "correct": false
    },
    {
     "text": "That they are counted among the 7 mapped entries; the chapter names the controls for LLM01, LLM03, LLM04, LLM05 and LLM06 and does not name theirs, so an auditor would have to find the control and evidence for both before accepting the row",
     "correct": true
    },
    {
     "text": "That the chapter's count of 7 is wrong by two, since five controls are named and a mapped entry is one whose control the text names, so the honest chart shows five bars and the coverage sentence reads 5 of 10",
     "correct": false
    }
   ],
   "feedback": "The chapter counts 7 of 10 mapped and names five controls; LLM02 and LLM07 fall inside the seven without a named control in the text (Ch. 23 §4). The honest reading fills the gap by asking, not by inventing. The tempting error is to complete the grid from the neighbours.",
   "source": {
    "chapter": "23",
    "anchor": "§4 and §6",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "completing a coverage grid from its neighbouring entries"
  },
  {
   "id": "d28-viz-owasp-sentence",
   "type": "mc",
   "concept": "standards-map",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the chart: a colleague summarizes it as 'we cover most of the OWASP Top 10'. What does the chart add that the sentence drops?",
   "choices": [
    {
     "text": "The three named gaps, LLM08 vector and embedding weaknesses, LLM09 misinformation and LLM10 unbounded consumption, which turn 'most' into a falsifiable 7-of-10 claim",
     "correct": true
    },
    {
     "text": "A percentage the colleague can quote: 'most' becomes 70% coverage of the OWASP Top 10 for LLM Applications 2025, a number a reader can compare against the vendor's target and the previous quarter's figure, which the bare word cannot be",
     "correct": false
    },
    {
     "text": "The evidence rows behind the seven bars, each with its test citation and interval, which the chart attaches to the mapped entries so the bars can be checked against what was run",
     "correct": false
    },
    {
     "text": "The list's mixed document dates, which the chart is said to pin so that the seven mapped bars can each be dated to the list's own publication dates",
     "correct": false
    }
   ],
   "feedback": "The coverage sentence is the count plus the named gaps (Ch. 23 §4, §6; solutions 23.3): 'most' is unfalsifiable, '7 of 10 with LLM08/09/10 unmapped' can be checked. The tempting error is to prefer the smoother sentence.",
   "source": {
    "chapter": "23",
    "anchor": "§4 and §6",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "preferring a smoother sentence to a falsifiable one"
  },
  {
   "id": "d28-viz-map-law",
   "type": "mc",
   "concept": "standards-map",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Reading the table: which row carries legal force, and what does it say it supports?",
   "choices": [
    {
     "text": "The NIST row, because it is the most complete: four function cells with evidence rows and a cited-versus-actual cell; it supports 'functions performed with evidence rows E1-E4'",
     "correct": false
    },
    {
     "text": "The ATLAS row, because MITRE is a standards body and its pinned counts read as requirements",
     "correct": false
    },
    {
     "text": "The EU AI Act row; it supports 'class determination documented; timeline arithmetic current', not 'compliant'",
     "correct": true
    },
    {
     "text": "The commitment row, because it is board-approved; it supports 'levels met, audit trail on file'",
     "correct": false
    }
   ],
   "feedback": "Only the legal row is law, and even it supports a documented class question and current arithmetic, never 'compliant', a legal conclusion the course does not draw (Ch. 23 §4). The tempting error is to equate completeness or prestige with legal force.",
   "source": {
    "chapter": "23",
    "anchor": "§4",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-012",
     "SRC-REPORT-004",
     "SRC-REPORT-011"
    ]
   },
   "misconception": "equating completeness or prestige with legal force"
  },
  {
   "id": "d28-viz-map-revision",
   "type": "mc",
   "concept": "version-discipline",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Reading the table: which row's gap cell names a pending revision, and what is pinned against it?",
   "choices": [
    {
     "text": "The OWASP row; the 2025 list is pinned as fetched, and its pending revision is the mixed document dates waiting to be reconciled into one release date",
     "correct": false
    },
    {
     "text": "The ATLAS row, whose counts are pinned at the fetch date pending revision",
     "correct": false
    },
    {
     "text": "The NIST AI RMF row; version 1.0 is pinned and the gap is the framework revision pending",
     "correct": true
    },
    {
     "text": "The legal row, whose distances are pinned at the verification date and revised each day the clock runs",
     "correct": false
    }
   ],
   "feedback": "The NIST row's cited-versus-actual cell ends 'gap: framework revision pending, map pinned to 1.0' (Ch. 23 §4); the other three pins are their rows' version discipline, not a revision gap. The tempting error is to confuse 'pinned' with 'revised'.",
   "source": {
    "chapter": "23",
    "anchor": "§4",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-012",
     "SRC-REPORT-004",
     "SRC-REPORT-011"
    ]
   },
   "misconception": "confusing a pinned version with a revised one"
  },
  {
   "id": "d28-viz-map-binding",
   "type": "multi",
   "concept": "standards-genres",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Reading the table: which rows does the table label as vocabulary rows, binding on no one?",
   "choices": [
    {
     "text": "OWASP Top 10 for LLM Applications 2025",
     "correct": true
    },
    {
     "text": "MITRE ATLAS",
     "correct": true
    },
    {
     "text": "EU AI Act",
     "correct": false
    },
    {
     "text": "the vendor's safety-level framework",
     "correct": false
    }
   ],
   "feedback": "The two vocabulary rows are the OWASP community list and the ATLAS knowledge base, both binding on no one; the legal row is law and the commitment row binds only its publisher (Ch. 23 §3.1, §4). The tempting error is to expect every row to carry either law or nothing.",
   "source": {
    "chapter": "23",
    "anchor": "§4",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-012",
     "SRC-REPORT-004",
     "SRC-REPORT-011"
    ]
   },
   "misconception": "expecting every row to carry either law or nothing"
  },
  {
   "id": "d28-viz-map-atlas",
   "type": "mc",
   "concept": "standards-map",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Reading the table: what is pinned for ATLAS?",
   "choices": [
    {
     "text": "Version 1.0 with a revision note, the pin the NIST row carries, since ATLAS, like the AI RMF, is a published document with a numbered release and a revision pipeline",
     "correct": false
    },
    {
     "text": "The 2025 list with its mixed document dates, the pin the OWASP row carries, since both are vocabularies",
     "correct": false
    },
    {
     "text": "The published framework version and its audit trail, since ATLAS is a self-commitment that MITRE audits",
     "correct": false
    },
    {
     "text": "The counts at the fetch date: 16 tactics, 208 techniques, 40 mitigations, 73 case studies, with the living caveat",
     "correct": true
    }
   ],
   "feedback": "ATLAS's pin is its counts at the fetch date, 16/208/40/73, because the knowledge base is living (Ch. 23 §3.2, §4; SRC-REPORT-011). The tempting error is to pin a knowledge base by a version number as if it had editions.",
   "source": {
    "chapter": "23",
    "anchor": "§3.2 and §4",
    "src": [
     "SRC-REPORT-011"
    ]
   },
   "misconception": "pinning a living knowledge base by a version number"
  },
  {
   "id": "d28-viz-map-commit",
   "type": "mc",
   "concept": "standards-map",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the table: the commitment row's evidence cell holds four questions rather than results. What turns it into evidence?",
   "choices": [
    {
     "text": "The vendor's publication of the framework, since a published framework with named levels is an auditable promise and the audit trail is the document itself",
     "correct": false
    },
    {
     "text": "A board approval recorded in the cell, since the board's resolution turns the questions into owned commitments",
     "correct": false
    },
    {
     "text": "The level names copied from the framework, since a row carrying the publisher's levels cites its promise",
     "correct": false
    },
    {
     "text": "A citation or a gap answering each of the four audit questions; without that cell the row is a press release",
     "correct": true
    }
   ],
   "feedback": "The commitment row answers Ch. 20's audit questions each with a citation or a gap; a framework row without its audit-trail cell is a press release (Ch. 23 §4, §6). The tempting error is to count publication as performance.",
   "source": {
    "chapter": "23",
    "anchor": "§4",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-012",
     "SRC-REPORT-004",
     "SRC-REPORT-011"
    ]
   },
   "misconception": "counting publication as performance"
  },
  {
   "id": "d28-viz-map-nist",
   "type": "multi",
   "concept": "standards-map",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Reading the table: which NIST functions does the cited-versus-actual cell record as performed with evidence rows E1-E4?",
   "choices": [
    {
     "text": "Govern",
     "correct": true
    },
    {
     "text": "Map",
     "correct": true
    },
    {
     "text": "Measure",
     "correct": true
    },
    {
     "text": "Manage (the re-audit triggers exist, untested)",
     "correct": false
    }
   ],
   "feedback": "The cell reads Govern/Map/Measure performed with evidence rows E1-E4 and Manage partial; Manage is named but not performed, which is the gap beside the pending revision (Ch. 23 §4). The tempting error is to count Manage because it appears in the cell.",
   "source": {
    "chapter": "23",
    "anchor": "§4",
    "src": [
     "SRC-REPORT-010",
     "SRC-REPORT-012",
     "SRC-REPORT-004",
     "SRC-REPORT-011"
    ]
   },
   "misconception": "counting Manage as performed because it appears in the cell"
  },
  {
   "id": "d28-mix-framework-audit",
   "type": "mc",
   "concept": "obligation-vs-guidance",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Day 25 asked whether a framework's threshold definitions are operational and whether its measurements ran. Where do those answers go in this day's standards map, and what does an unanswered question make the row?",
   "choices": [
    {
     "text": "Into the NIST row's Measure cell, since the questions ask whether measurements ran and whether thresholds are operational, and a guidance row's Measure function is where the map records what was measured and against which threshold",
     "correct": false
    },
    {
     "text": "Into the legal row, as part of the class determination, since a framework with operational thresholds has levels a regulator can rely on",
     "correct": false
    },
    {
     "text": "Nowhere in the map: Day 25's questions audit the framework's publisher and not the deployment, so the map carries the framework's version and leaves the audit answers with the publisher",
     "correct": false
    },
    {
     "text": "Into the commitment row, one cell per question answered by citation or gap; an unanswered audit question leaves a framework row that is a press release",
     "correct": true
    }
   ],
   "feedback": "Ch. 20's audit questions, carried into Day 25's claim structures, are how a proposal row earns its place in the commitment evidence slot; a framework row without its audit-trail cell is a press release (Ch. 23 §3.3, §4, §6). The tempting error is to file the audit answers under the voluntary framework's functions.",
   "source": {
    "chapter": "23",
    "anchor": "§3.3, §4 and §6",
    "src": [
     "SRC-REPORT-008",
     "SRC-REPORT-009"
    ]
   },
   "misconception": "filing the framework audit answers under the voluntary framework's functions",
   "interleave": [
    "release-framework-claims"
   ]
  },
  {
   "id": "d28-mix-framework-genre",
   "type": "mc",
   "concept": "standards-genres",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Day 25 treated a published safety-level framework as evidence about an organization's discipline, not about a model. Which genre is it in this chapter's scheme, and what does its row cite?",
   "choices": [
    {
     "text": "Guidance (voluntary): the framework guides its publisher's release decisions as the AI RMF guides a deployer's risk thinking, so its row cites the functions performed with what evidence",
     "correct": false
    },
    {
     "text": "Obligation (law): the framework is board-approved and enforceable in-house, so its row cites the resolution's date",
     "correct": false
    },
    {
     "text": "Knowledge base: the framework's levels and thresholds are a hazard taxonomy, so its row cites counts at the fetch date",
     "correct": false
    },
    {
     "text": "Self-commitment (the proposal genre): the published commitment's version and its audit trail; binding on no one else",
     "correct": true
    }
   ],
   "feedback": "A corporate framework is a self-commitment: auditable because published, binding on no one else, and only as strong as the measurement discipline behind its levels, which is Day 25's point restated as a genre (Ch. 23 §1, §3.1; SRC-REPORT-008, 009). The tempting error is to file it under guidance because it 'guides' the publisher's releases.",
   "source": {
    "chapter": "23",
    "anchor": "§1 and §3.1",
    "src": [
     "SRC-REPORT-008",
     "SRC-REPORT-009"
    ]
   },
   "misconception": "filing a corporate framework under guidance because it 'guides' its publisher",
   "interleave": [
    "release-framework-claims"
   ]
  },
  {
   "id": "d28-mix-weakening",
   "type": "mc",
   "concept": "citation-forensics",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Day 02 asked for measurements, stated in advance, whose results would make a claim less credible. Applied to 'NIST-aligned', which observation is the weakening one?",
   "choices": [
    {
     "text": "A named function with no performed-evidence row, such as Manage's re-audit triggers existing untested; it is the cited-versus-actual gap written as a measurement",
     "correct": true
    },
    {
     "text": "A negative review of the framework in the press: if NIST's own revision drops a function or a respected laboratory calls the AI RMF unfit for deployers, an alignment claim built on it loses credibility with the framework's standing",
     "correct": false
    },
    {
     "text": "A change in the NIST landing page's layout or wording, since the alignment claim points at that page and a page that reads differently makes the claim read differently",
     "correct": false
    },
    {
     "text": "The publication date of the AI RMF revision, since a claim aligned to 1.0 is weakened by a new version appearing, whatever the vendor's function cells say",
     "correct": false
    }
   ],
   "feedback": "A claim that names no measurement whose result would count against it is a position (Day 02); the standards map writes the weakening observations down in advance, function cells with evidence rows, and Meridian's Manage cell is one that fired (Ch. 23 §3.1, §4). The tempting error is to audit alignment by reputation.",
   "source": {
    "chapter": "23",
    "anchor": "§3.1 and §4",
    "src": [
     "SRC-REPORT-010"
    ]
   },
   "misconception": "auditing alignment by reputation",
   "interleave": [
    "evidence-weakening"
   ]
  },
  {
   "id": "d28-mix-provenance",
   "type": "mc",
   "concept": "version-discipline",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Day 04 required code version and checksums to travel in every evaluation report. What is the standards-map analogue, and what does it let two readers do?",
   "choices": [
    {
     "text": "Nothing beyond the instrument's name: standards, unlike code, are fixed once published, so the analogue is the citation itself and two readers who name the same instrument are already citing the same document",
     "correct": false
    },
    {
     "text": "The DOI of the NIST framework in every cell, since a DOI resolves to one document and two readers who follow it read the same text",
     "correct": false
    },
    {
     "text": "Instrument version or list date and fetch date travel in every row, so two readers can tell whether they cite the same document and detect drift",
     "correct": true
    },
    {
     "text": "A hash of the vendor deck in every row, the closest analogue of the checksum, so two readers confirm they read the same claim, not the same instrument",
     "correct": false
    }
   ],
   "feedback": "Evaluation provenance made numbers comparable across runs by carrying versions; the version discipline makes citations comparable across readers by carrying instrument version and fetch date (Ch. 23 §3.2; Day 04). The tempting error is to assume a published instrument is a fixed object.",
   "source": {
    "chapter": "23",
    "anchor": "§3.2"
   },
   "misconception": "assuming a published instrument is a fixed object",
   "interleave": [
    "evaluation-provenance"
   ]
  },
  {
   "id": "d28-mix-owasp-grid",
   "type": "mc",
   "concept": "standards-map",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Day 17 used the OWASP entries as the audit vocabulary beside a trust-boundary diagram. When the same entries appear in a standards map, what does Day 17's usage not provide?",
   "choices": [
    {
     "text": "Nothing beyond a neater layout: Day 17's vocabulary already names the failure classes and its diagram places the controls, so a map row that reuses the two has version, coverage and evidence",
     "correct": false
    },
    {
     "text": "The vocabulary's meaning, since a map row cites entries by identifier and what each entry means stays with Day 17's trust-boundary diagram",
     "correct": false
    },
    {
     "text": "The version pin (the list as fetched, with its mixed document dates), the coverage grid with named gaps, and the evidence row per claimed entry",
     "correct": true
    },
    {
     "text": "The entry names LLM01 to LLM10, since a map row carries controls and evidence and takes the identifiers from the register's list",
     "correct": false
    }
   ],
   "feedback": "A vocabulary names failure classes (Day 17); a map row has to pin which list, count coverage and show evidence per entry, which is what turns a vocabulary into an auditable row (Ch. 23 §3.2, §4; solutions 23.3). The tempting error is to think a correct mapping is a complete row.",
   "source": {
    "chapter": "23",
    "anchor": "§3.2, §4; solutions 23.3",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "thinking a correct mapping is a complete row",
   "interleave": [
    "owasp-llm-top10"
   ]
  },
  {
   "id": "d28-mix-owasp-q3",
   "type": "mc",
   "concept": "citation-forensics",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A vendor claims 'full OWASP Top 10 coverage'. Building Day 17's entry grid serves which question of this day's four-question protocol?",
   "choices": [
    {
     "text": "Question 1, which instrument and version: the grid's rows are the ten entry names LLM01 to LLM10, so building it is how the auditor establishes which list the vendor's 'full coverage' refers to before any evidence is examined",
     "correct": false
    },
    {
     "text": "Question 3, what the citer actually did: the grid is where the evidence row per claimed entry is demanded, and three empty rows contradict 'full'",
     "correct": true
    },
    {
     "text": "Question 2, which genre: the grid shows that 'full coverage' treats a community list as a requirement, the genre error the claim makes",
     "correct": false
    },
    {
     "text": "Question 4, what the citation hides: the grid is how the auditor finds what the citation is silent on, and for an OWASP claim that is the list's mixed document dates and its missing release date",
     "correct": false
    }
   ],
   "feedback": "The grid is the evidence hunt, question 3; question 1 would pin the list and question 4 would surface the mixed dates, but the coverage claim is tested against the evidence rows (Ch. 23 §3.4, solutions 23.3). The tempting error is to argue about the list's version instead of the vendor's evidence.",
   "source": {
    "chapter": "23",
    "anchor": "§3.4; solutions 23.3",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "arguing about the list's version instead of the vendor's evidence",
   "interleave": [
    "owasp-llm-top10"
   ]
  },
  {
   "id": "d28-mix-prereg",
   "type": "mc",
   "concept": "citation-forensics",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Day 03: a claim fixed before the data is a hypothesis; the same claim assembled after the numbers is a narrative. Which protocol question catches an 'aligned' claim assembled after the fact?",
   "choices": [
    {
     "text": "Question 3, the evidence hunt: a claim written after the evidence exists points at rows that were never specified in advance, so the auditor asks what was performed and when",
     "correct": true
    },
    {
     "text": "Question 1, the version: a claim assembled after the fact cites whichever AI RMF version was current when the deck was written rather than the one the evidence was performed under, so a late version is the mark of the narrative",
     "correct": false
    },
    {
     "text": "Question 2, the genre: a post-hoc 'aligned' claim borrows the rhetoric of law, since a vendor with evidence names functions performed and one without launders the genre",
     "correct": false
    },
    {
     "text": "Question 4, the hidden items: an after-the-fact claim hides the revision pipeline, since the vendor assembled it against a superseded version, and the hidden-item question is where the protocol asks when the evidence was produced",
     "correct": false
    }
   ],
   "feedback": "Question 3 demands the evidence row; alignment claimed after the fact with no pre-specified function-level target is the narrative case (Day 03; Ch. 23 §3.4). The tempting error is to think a post-hoc claim is caught by its version or genre.",
   "source": {
    "chapter": "23",
    "anchor": "§3.4",
    "src": [
     "SRC-REPORT-010"
    ]
   },
   "misconception": "thinking a post-hoc claim is caught by its version or genre",
   "interleave": [
    "preregistration"
   ]
  }
 ]
});
