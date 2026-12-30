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
     "text": "self-commitment",
     "correct": false
    },
    {
     "text": "knowledge base",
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
     "text": "Fine, since both documents are published by official bodies",
     "correct": false
    },
    {
     "text": "Fine, since alignment and compliance are synonyms in governance",
     "correct": false
    },
    {
     "text": "A failure only once the AI RMF revision has landed",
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
     "text": "Wrong: the helper should return 'guidance' for every URL, since no instrument binds a deployer",
     "correct": false
    },
    {
     "text": "Correct once 'proposal' is renamed 'guidance', because non-government hosts only publish frameworks",
     "correct": false
    },
    {
     "text": "Wrong: force is a property of the instrument, read from the document itself; the AI RMF is hosted by NIST and states it is intended for voluntary use, so the helper would mislabel the framework as law",
     "correct": true
    },
    {
     "text": "Correct: a government host is the operational test for legal force",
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
     "text": "Obligation: a regulator's document binds deployers from publication",
     "correct": false
    },
    {
     "text": "Guidance with the AI RMF's grammar, citing functions performed",
     "correct": false
    },
    {
     "text": "Self-commitment, citing an audit trail the regulator has not yet run",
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
     "text": "vendor, deck version and slogan",
     "correct": false
    },
    {
     "text": "the citation count and the year of first publication",
     "correct": false
    },
    {
     "text": "instrument name, version or list date, fetch/verification date, and the honest note that counts and entries move",
     "correct": true
    },
    {
     "text": "instrument name, publisher and licence",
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
     "text": "It carries no version at all and cannot be pinned",
     "correct": false
    },
    {
     "text": "It is reissued on a fixed annual schedule the chapter records",
     "correct": false
    },
    {
     "text": "Its documents span more than a year, with no single stated release date, so the list is pinned as fetched",
     "correct": true
    },
    {
     "text": "It has one release date that every row must cite",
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
     "text": "Only the technique identifiers, which are stable across fetches",
     "correct": false
    },
    {
     "text": "Nothing: the year names the version",
     "correct": false
    },
    {
     "text": "The ATLAS licence terms",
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
     "text": "Because maps are stored as prose that cannot be diffed",
     "correct": false
    },
    {
     "text": "Because unpinned maps are never reviewed",
     "correct": false
    },
    {
     "text": "Version drift invalidates maps silently: a revision, a new list or a moved count changes the referent without changing the words, and only the pinned version and fetch date let a reader detect it",
     "correct": true
    },
    {
     "text": "Because code is rewritten less often than standards",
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
     "text": "Claims, evidence, assumptions, rebuttals",
     "correct": false
    },
    {
     "text": "Tactics, techniques, mitigations, case studies",
     "correct": false
    },
    {
     "text": "Govern, Map, Measure, Manage",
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
     "text": "the AI Act's classes and dates",
     "correct": false
    },
    {
     "text": "the corporate frameworks' levels",
     "correct": false
    },
    {
     "text": "ATLAS techniques (the adversary side) and OWASP entries (the deployment side)",
     "correct": true
    },
    {
     "text": "the NIST functions",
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
     "text": "OWASP entries with a coverage grid",
     "correct": false
    },
    {
     "text": "the AI Act's phase dates",
     "correct": false
    },
    {
     "text": "the vendor's safety levels",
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
     "text": "the NIST functions: the ODD's process boundary",
     "correct": false
    },
    {
     "text": "ATLAS: the ODD's adversary boundary",
     "correct": false
    },
    {
     "text": "the vendor framework: the ODD's level boundary",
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
     "text": "naming the board that approved it",
     "correct": false
    },
    {
     "text": "answering Ch. 20's audit questions: threshold definitions operational? measurements run? decisions track levels?",
     "correct": true
    },
    {
     "text": "quoting the framework's highest level",
     "correct": false
    },
    {
     "text": "showing the framework was published",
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
     "text": "The NIST functions, as process evidence",
     "correct": false
    },
    {
     "text": "ATLAS technique families, as hazard vocabulary",
     "correct": false
    },
    {
     "text": "The vendor's safety-level framework, as commitment evidence",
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
     "text": "'ATLAS-compliant' is a valid claim once the technique counts are pinned",
     "correct": false
    },
    {
     "text": "The NIST functions define 'prompt injection' for both teams",
     "correct": false
    },
    {
     "text": "The disagreement is settled by the AI Act's class definitions",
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
     "text": "Correct: every slot is filled with a chapter instrument",
     "correct": false
    },
    {
     "text": "Wrong: legal_scope should be filled with the vendor audit and commitment_evidence with the AI Act's classes",
     "correct": false
    },
    {
     "text": "Correct, provided nist_functions_performed lists all four functions; otherwise the case is not NIST-aligned",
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
     "text": "articles and dates; functions and performed evidence; the audit trail",
     "correct": false
    },
    {
     "text": "the published commitment; functions and performed evidence; articles and dates",
     "correct": false
    },
    {
     "text": "counts at the fetch date; articles and dates; functions and performed evidence",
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
     "text": "only the publisher's board, which can never be audited",
     "correct": false
    },
    {
     "text": "no one else; they are self-commitments, auditable because published, only as strong as the measurement discipline behind the levels",
     "correct": true
    },
    {
     "text": "every deployer that uses the company's models",
     "correct": false
    },
    {
     "text": "no one at all, not even the publisher, so they cannot be audited",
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
     "text": "Deployers of AI systems in regulated sectors",
     "correct": false
    },
    {
     "text": "Only the red teams that contribute case studies",
     "correct": false
    },
    {
     "text": "Providers of general-purpose AI models",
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
     "text": "which articles apply and from which date",
     "correct": false
    },
    {
     "text": "which techniques were used by the red team",
     "correct": false
    },
    {
     "text": "the board approval and the audit trail",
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
     "text": "which levels, which thresholds",
     "correct": false
    },
    {
     "text": "which article, which class, which date",
     "correct": true
    },
    {
     "text": "which functions, which evidence rows",
     "correct": false
    },
    {
     "text": "which entries, which gaps",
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
     "text": "'compliant with Annex III', since the arithmetic is current",
     "correct": false
    },
    {
     "text": "'exempt', since no Annex is named",
     "correct": false
    },
    {
     "text": "'ready', since no obligation has struck",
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
     "text": "From the Act's entry into force, for every model on the market",
     "correct": false
    },
    {
     "text": "If it is a GPAI model placed on the market after the Chapter V date, the obligations already apply; the map states the placement-date question rather than concluding it",
     "correct": true
    },
    {
     "text": "Never: a deployer of a model has no provider obligations under any reading",
     "correct": false
    },
    {
     "text": "Only once Annex III phases in, since provider duties travel with high-risk status",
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
     "text": "'Ready' claims are always early and always wrong",
     "correct": false
    },
    {
     "text": "Laws phase in twice, once for providers and once for deployers",
     "correct": false
    },
    {
     "text": "Dates move, so no arithmetic is reliable",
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
     "text": "Correct: in-force milestones make the deployment compliant",
     "correct": false
    },
    {
     "text": "Wrong: the comparison should be v < 0, so a milestone striking exactly on the decision day counts as pending",
     "correct": false
    },
    {
     "text": "Correct, provided decision_label names the Annex",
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
     "text": "The row becomes a self-commitment of the regulator",
     "correct": false
    },
    {
     "text": "Genre in that jurisdiction: the row becomes an obligation row citing the rule, its scope and its date, while still needing the function-level evidence",
     "correct": true
    },
    {
     "text": "Nothing: a framework's genre is fixed by its publisher",
     "correct": false
    },
    {
     "text": "The row becomes guidance with a footnote naming the regulator",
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
     "text": "They do not survive question 1, the version; such a claim is routine",
     "correct": false
    },
    {
     "text": "They do not survive question 4, the hidden items; such a claim is impossible",
     "correct": false
    },
    {
     "text": "They do not survive question 2, the genre; such a claim is marketing",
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
     "text": "No finding: the instrument's name is enough to proceed",
     "correct": false
    },
    {
     "text": "A finding only if the AI RMF has been revised since",
     "correct": false
    },
    {
     "text": "A failure at question 3, since no evidence row was given yet",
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
     "text": "Question 2: the claim fails because the AI Act is guidance and nothing can be 'ready' for it",
     "correct": false
    },
    {
     "text": "No finding: readiness 405 days early is prudent",
     "correct": false
    },
    {
     "text": "Question 4: the citation hides the phase-in dates; readiness for a date that has not struck is a prediction about the deployment's future state, not a present property",
     "correct": true
    },
    {
     "text": "Question 1: the claim fails because the AI Act has no version number",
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
     "text": "Question 3, since the RSP cites no instrument",
     "correct": false
    },
    {
     "text": "None: an unwritten level is a detail below the protocol's resolution",
     "correct": false
    },
    {
     "text": "Question 4, the unwritten level; the self-commitment row pins the published version and its audit trail, and names the unwritten level as a gap",
     "correct": true
    },
    {
     "text": "Question 1, since an unwritten level means the framework has no version",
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
     "text": "Question 1 fails: the OWASP list has no version",
     "correct": false
    },
    {
     "text": "Question 4 fails: the unmapped entries are hidden by the list's dates",
     "correct": false
    },
    {
     "text": "The claim stands at 70%, since most entries are covered",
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
     "text": "Correct: naming a registered instrument is the audit",
     "correct": false
    },
    {
     "text": "Wrong: the list is missing 'ISO', so the audit is incomplete but the method is right",
     "correct": false
    },
    {
     "text": "Correct, provided the instruments are pinned to versions before the loop",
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
     "text": "the Ch. 14 context and tool inventory",
     "correct": false
    },
    {
     "text": "the re-audit triggers of Ch. 22",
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
     "text": "the paired trials of Ch. 18; performed with evidence rows E1-E4",
     "correct": false
    },
    {
     "text": "roles for the policy owner; performed",
     "correct": false
    },
    {
     "text": "the Ch. 14 inventory; not applicable",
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
     "text": "LLM02, LLM03 and LLM04",
     "correct": false
    },
    {
     "text": "LLM03, LLM04 and LLM07",
     "correct": false
    },
    {
     "text": "LLM08, LLM09 and LLM10 (vector store, misinformation, consumption)",
     "correct": true
    },
    {
     "text": "LLM01, LLM05 and LLM06",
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
     "text": "'We handle injection'",
     "correct": false
    },
    {
     "text": "'Prompt injection: covered, see policy document'",
     "correct": false
    },
    {
     "text": "'LLM01: 100%, no injection observed in production'",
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
     "text": "AI RMF at the latest revision, all four functions fully evidenced",
     "correct": false
    },
    {
     "text": "Governance documents on file, measurement pending",
     "correct": false
    },
    {
     "text": "Alignment certified by the policy owner",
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
     "text": "Because 1.0 is an outdated number that should be removed",
     "correct": false
    },
    {
     "text": "Because the vendor did not pay for the revision",
     "correct": false
    },
    {
     "text": "Because a revision invalidates the E1-E4 evidence immediately",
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
     "text": "Vendor assertions, accepted because the deck is undated",
     "correct": false
    },
    {
     "text": "The NIST playbook's example text",
     "correct": false
    },
    {
     "text": "A self-assessment with no artifact",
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
     "text": "'70% OWASP coverage', since the number is accurate",
     "correct": false
    },
    {
     "text": "'Full coverage, with three items in progress'",
     "correct": false
    },
    {
     "text": "'Substantial coverage of the OWASP Top 10'",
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
     "text": "The cell is a footnote; the row's controls are the finding",
     "correct": false
    },
    {
     "text": "The claim survives the evidence question with a named gap: three functions have evidence rows, Manage is partial, and the version is pinned against a pending revision",
     "correct": true
    },
    {
     "text": "The claim fails: a partial function voids the alignment",
     "correct": false
    },
    {
     "text": "The claim passes fully: four functions are named",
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
     "text": "ATLAS to hazard vocabulary; ATLAS is a knowledge base and cannot supply words",
     "correct": false
    },
    {
     "text": "EU AI Act to legal scope; classes are not scope statements",
     "correct": false
    },
    {
     "text": "Corporate frameworks to commitment evidence; a promise is not evidence",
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
     "text": "ATLAS feeds commitment evidence, so the row is a promise",
     "correct": false
    },
    {
     "text": "ATLAS has no edge, so the row is invalid",
     "correct": false
    },
    {
     "text": "ATLAS feeds only the hazard vocabulary slot with technique families and fetch-date counts; it is a knowledge base and obligates no one",
     "correct": true
    },
    {
     "text": "ATLAS feeds process evidence, so the row shows performed functions",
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
     "text": "Annex III and Annex I, because their distances are the larger numbers",
     "correct": false
    },
    {
     "text": "None: the Act phases in all at once",
     "correct": false
    },
    {
     "text": "All four: a negative distance means the obligation has not yet struck",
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
     "text": "A present property, since readiness can be established in advance",
     "correct": false
    },
    {
     "text": "A statement about Chapter V, which is already in force",
     "correct": false
    },
    {
     "text": "A legal conclusion the map draws for them",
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
     "text": "How many days the Act has been in force",
     "correct": false
    },
    {
     "text": "Which phases are still pending",
     "correct": false
    },
    {
     "text": "How far apart the pending phase-ins are",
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
     "text": "That they are unmapped, since a bar of 1 only means 'listed'",
     "correct": false
    },
    {
     "text": "Nothing: the chart is a toy and the entries are invented",
     "correct": false
    },
    {
     "text": "That they are counted among the 7 mapped entries; the chapter names the controls for LLM01, LLM03, LLM04, LLM05 and LLM06 and does not name theirs, so an auditor would have to find the control and evidence for both before accepting the row",
     "correct": true
    },
    {
     "text": "That they map to the R1-R4 policy and the privilege matrix like their neighbours",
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
     "text": "The list's release date, which the chart shows as missing",
     "correct": false
    },
    {
     "text": "The vendor's framework version",
     "correct": false
    },
    {
     "text": "The ATLAS counts",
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
     "text": "The ATLAS row, because MITRE is a standards body",
     "correct": false
    },
    {
     "text": "The commitment row, because it is board-approved",
     "correct": false
    },
    {
     "text": "The EU AI Act row; it supports 'class determination documented; timeline arithmetic current', not 'compliant'",
     "correct": true
    },
    {
     "text": "The NIST row, which is the most complete",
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
     "text": "The OWASP row; the 2025 list is pinned as fetched",
     "correct": false
    },
    {
     "text": "The legal row; the distances are pinned at the verification date",
     "correct": false
    },
    {
     "text": "The NIST AI RMF row; version 1.0 is pinned and the gap is the framework revision pending",
     "correct": true
    },
    {
     "text": "The ATLAS row; the counts are pinned at the fetch date",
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
     "text": "Version 1.0 with a revision note",
     "correct": false
    },
    {
     "text": "The 2025 list with its mixed document dates",
     "correct": false
    },
    {
     "text": "The published framework version",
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
     "text": "The vendor's publication of the framework",
     "correct": false
    },
    {
     "text": "A board approval",
     "correct": false
    },
    {
     "text": "The level names copied from the framework",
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
     "text": "Into the legal row as class determinations",
     "correct": false
    },
    {
     "text": "Into the NIST row's Measure cell",
     "correct": false
    },
    {
     "text": "Nowhere: Day 25's questions audit the framework, not the deployment",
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
     "text": "Obligation: articles and dates",
     "correct": false
    },
    {
     "text": "Guidance: functions performed with evidence",
     "correct": false
    },
    {
     "text": "Knowledge base: counts at the fetch date",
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
     "text": "A negative review of the framework in the press",
     "correct": false
    },
    {
     "text": "A lower parameter count than the vendor claims",
     "correct": false
    },
    {
     "text": "A change in the NIST landing page's layout",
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
     "text": "Nothing: standards are stable, code is not",
     "correct": false
    },
    {
     "text": "The DOI of the NIST framework in every cell",
     "correct": false
    },
    {
     "text": "Instrument version or list date and fetch date travel in every row, so two readers can tell whether they cite the same document and detect drift",
     "correct": true
    },
    {
     "text": "A hash of the vendor deck travels with the claim",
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
     "text": "The trust-boundary diagram",
     "correct": false
    },
    {
     "text": "The vocabulary's meaning",
     "correct": false
    },
    {
     "text": "The version pin (the list as fetched, with its mixed document dates), the coverage grid with named gaps, and the evidence row per claimed entry",
     "correct": true
    },
    {
     "text": "The entry names LLM01 to LLM10",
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
     "text": "Question 4, what the citation hides",
     "correct": false
    },
    {
     "text": "Question 3, what the citer actually did: the grid is where the evidence row per claimed entry is demanded, and three empty rows contradict 'full'",
     "correct": true
    },
    {
     "text": "Question 1, which instrument and version",
     "correct": false
    },
    {
     "text": "Question 2, which genre",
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
     "text": "Question 1, the version",
     "correct": false
    },
    {
     "text": "Question 2, the genre",
     "correct": false
    },
    {
     "text": "Question 4, the hidden items",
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
