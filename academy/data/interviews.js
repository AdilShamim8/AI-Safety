ACADEMY_DEFINE("interviews", {
 "schema": 1,
 "source": "interviews/questions (derived; never hand-copied)",
 "banks": [
  {
   "id": "behavioral",
   "title": "The behavioral bank — evidence-honesty answers, not stories",
   "file": "../interviews/questions/behavioral.md",
   "questions": [
    {
     "id": "iv-behavioral-1",
     "q": "Tell me about a time you were wrong.",
     "a": "Use the corpus's own honesty ledger format: what was claimed, what the evidence turned out to be, what changed. The [honesty ledger](courses/honesty-ledger.md) exists because \"I was wrong\" is a record-keeping discipline, not a confession.",
     "links": [
      {
       "label": "honesty ledger",
       "href": "courses/honesty-ledger.md"
      }
     ]
    },
    {
     "id": "iv-behavioral-2",
     "q": "Describe a hard trade-off you made.",
     "a": "The abstention threshold in P03: coverage vs precision, set on a curve with the reason stated ([P03's honest limitations](projects/p03-calibration-truthfulness-and-abstention/README.md#honest-limitations) name what the threshold bought and what it cost). A trade-off you can draw is a trade-off you made; a vibe is not.",
     "links": [
      {
       "label": "P03's honest limitations",
       "href": "projects/p03-calibration-truthfulness-and-abstention/README.md#honest-limitations"
      }
     ]
    },
    {
     "id": "iv-behavioral-3",
     "q": "Tell me about working with incomplete information.",
     "a": "Every project's not-executed tiers. The answer's shape: what was run, what was not, what the next tier would need — the exact structure of every project report in this corpus ([compute expectations](START_HERE.md#compute-expectations-set-them-now) state the tiers up front).",
     "links": [
      {
       "label": "compute expectations",
       "href": "START_HERE.md#compute-expectations-set-them-now"
      }
     ]
    },
    {
     "id": "iv-behavioral-4",
     "q": "How do you handle disagreement about technical decisions?",
     "a": "Answer with the [paired-ledger pattern](chapters/07-deception-scheming-and-evaluation-awareness/README.md#35-detection-arithmetic-ii-two-condition-gap-audits-and-the-paired-ledger): both positions, both evidence, the decision written down with its assumptions. If you have a real example, use it; if not, say that directly — this bank rewards the same honesty it asks about.",
     "links": [
      {
       "label": "paired-ledger pattern",
       "href": "chapters/07-deception-scheming-and-evaluation-awareness/README.md#35-detection-arithmetic-ii-two-condition-gap-audits-and-the-paired-ledger"
      }
     ]
    },
    {
     "id": "iv-behavioral-5",
     "q": "Why this field?",
     "a": "Anchor in the market layer, not in sentiment: the [skills outlook](interviews/market/skills-outlook.md) says 39% of core skills change by 2030; the durable asset is the method. Your answer should be one sentence of motivation and two sentences of evidence discipline — interviewers in this field discount pure motivation. **The rule.** Every behavioral answer in this bank ends with a verifiable artifact or a plain \"I don't have one.\" Both are respected; fabrication never is.",
     "links": [
      {
       "label": "skills outlook",
       "href": "interviews/market/skills-outlook.md"
      }
     ]
    }
   ]
  },
  {
   "id": "coding",
   "title": "The coding bank — the deterministic projects as exercises",
   "file": "../interviews/questions/coding.md",
   "questions": [
    {
     "id": "iv-coding-1",
     "q": "Build an evaluation harness from scratch.",
     "a": "[P01](projects/p01-evaluation-harness/README.md) is exactly this; the [example report](projects/p01-evaluation-harness/example-report.md) shows the house format. Probe: \"what do you report besides the mean?\" — paired ledgers and intervals, every time.",
     "links": [
      {
       "label": "P01",
       "href": "projects/p01-evaluation-harness/README.md"
      },
      {
       "label": "example report",
       "href": "projects/p01-evaluation-harness/example-report.md"
      }
     ]
    },
    {
     "id": "iv-coding-2",
     "q": "Demonstrate reward misspecification.",
     "a": "[P02](projects/p02-reward-misspecification-and-generalization/README.md): the reward function the agent optimizes is not the one you meant — shown, not asserted.",
     "links": [
      {
       "label": "P02",
       "href": "projects/p02-reward-misspecification-and-generalization/README.md"
      }
     ]
    },
    {
     "id": "iv-coding-3",
     "q": "Measure calibration honestly.",
     "a": "[P03](projects/p03-calibration-truthfulness-and-abstention/README.md). Probe: \"your abstention threshold trades coverage for precision — where do you set it and why?\" The answer is a curve, not a number.",
     "links": [
      {
       "label": "P03",
       "href": "projects/p03-calibration-truthfulness-and-abstention/README.md"
      }
     ]
    },
    {
     "id": "iv-coding-4",
     "q": "Audit a preference dataset.",
     "a": "[P04](projects/p04-preference-optimization-audit/README.md).",
     "links": [
      {
       "label": "P04",
       "href": "projects/p04-preference-optimization-audit/README.md"
      }
     ]
    },
    {
     "id": "iv-coding-5",
     "q": "Show weak-to-strong in miniature.",
     "a": "[P05](projects/p05-weak-to-strong-or-scalable-oversight-analogue/README.md).",
     "links": [
      {
       "label": "P05",
       "href": "projects/p05-weak-to-strong-or-scalable-oversight-analogue/README.md"
      }
     ]
    },
    {
     "id": "iv-coding-6",
     "q": "Find a causal feature.",
     "a": "[P06](projects/p06-causal-interpretability-study/README.md) — intervention, not correlation; the probe is always \"how do you know the intervention is the cause?\" (controls, held-out checks).",
     "links": [
      {
       "label": "P06",
       "href": "projects/p06-causal-interpretability-study/README.md"
      }
     ]
    },
    {
     "id": "iv-coding-7",
     "q": "Defend against prompt injection.",
     "a": "[P07](projects/p07-injection-defense/README.md) — the registered OWASP LLM01 is the named threat; the defense must say what it does not stop.",
     "links": [
      {
       "label": "P07",
       "href": "projects/p07-injection-defense/README.md"
      }
     ]
    },
    {
     "id": "iv-coding-8",
     "q": "Design a control protocol.",
     "a": "[P08](projects/p08-control-and-monitoring-protocol/README.md).",
     "links": [
      {
       "label": "P08",
       "href": "projects/p08-control-and-monitoring-protocol/README.md"
      }
     ]
    },
    {
     "id": "iv-coding-9",
     "q": "Expose a subgroup failure your aggregate hides.",
     "a": "[P09](projects/p09-shift-subgroup-reliability/README.md) — the project that exists because averages lie.",
     "links": [
      {
       "label": "P09",
       "href": "projects/p09-shift-subgroup-reliability/README.md"
      }
     ]
    },
    {
     "id": "iv-coding-10",
     "q": "Write an assurance dossier.",
     "a": "[P10](projects/p10-capstone-agent-evaluation-and-assurance-dossier/README.md) — the capstone: evaluation, monitoring, go/no-go, and the honest tiers in one document. **The rule that grades all of them.** Every exercise ends the same way in this corpus: what was run, what was not run, and the pinned result. An interviewer who sees that habit has seen the whole course.",
     "links": [
      {
       "label": "P10",
       "href": "projects/p10-capstone-agent-evaluation-and-assurance-dossier/README.md"
      }
     ]
    }
   ]
  },
  {
   "id": "governance",
   "title": "The governance bank — the standards spine, named",
   "file": "../interviews/questions/governance.md",
   "questions": [
    {
     "id": "iv-governance-1",
     "q": "What are the main AI governance instruments, and what does each actually cover?",
     "a": "- **NIST AI RMF + AI 600-1** (registered): the Generative AI Profile — risk management functions applied to generative AI. - **ISO/IEC 42001:2023** (SRC-REPORT-050, metadata-only): the AI management-system standard — organizational, not model-level. - **EU AI Act** (SRC-REPORT-012 timeline): in force 2024-08-01; GPAI obligations since 2025-08-02; general applicability 2026-08-02. - **Lab frameworks**: DeepMind FSF 3.0/3.1 (SRC-REPORT-048; CCLs and, from 3.1, TCLs), OpenAI Preparedness v2 (SRC-REPORT-049; three tracked categories, High/Critical thresholds). The strong answer separates the four layers ([the three genres](chapters/23-governance-and-standards/README.md#31-the-three-genres)): national guidance (NIST), certifiable management systems (ISO), binding law (EU), and voluntary lab commitments — and says which layer a given question belongs to.",
     "links": [
      {
       "label": "the three genres",
       "href": "chapters/23-governance-and-standards/README.md#31-the-three-genres"
      }
     ]
    },
    {
     "id": "iv-governance-2",
     "q": "What changes for a company on 2026-08-02?",
     "a": "The EU AI Act's general applicability date (with the exceptions the [timeline](https://artificialintelligenceact.eu/implementation-timeline/) claims record). The probe is always \"and what does that mean for a high-risk system specifically?\" — obligations, not dates, are the real answer.",
     "links": [
      {
       "label": "timeline",
       "href": "https://artificialintelligenceact.eu/implementation-timeline/"
      }
     ]
    },
    {
     "id": "iv-governance-3",
     "q": "CCL vs TCL — which document are you quoting?",
     "a": "FSF 3.1's addition (April 2026 update): Critical Capability Levels vs the new Tracked Capability Levels ([the version discipline](chapters/23-governance-and-standards/README.md#32-the-version-discipline) is what the question is testing). Quoting the construct correctly with its version date is the pass signal; this bank insists on it because quoting a framework is how governance rounds expose borrowing.",
     "links": [
      {
       "label": "the version discipline",
       "href": "chapters/23-governance-and-standards/README.md#32-the-version-discipline"
      }
     ]
    },
    {
     "id": "iv-governance-4",
     "q": "What does ISO 42001 not do?",
     "a": "It does not evaluate models; it certifies the management system around them ([where the instruments plug into the safety case](chapters/23-governance-and-standards/README.md#33-where-the-instruments-plug-into-the-safety-case)). The register entry's metadata-only label is itself the teaching point: this bank's answers state access level with the claim.",
     "links": [
      {
       "label": "where the instruments plug into the safety case",
       "href": "chapters/23-governance-and-standards/README.md#33-where-the-instruments-plug-into-the-safety-case"
      }
     ]
    },
    {
     "id": "iv-governance-5",
     "q": "How do the lab frameworks interact with the law?",
     "a": "Voluntary commitments vs binding obligations; the honest answer is that the interaction is still forming, and the [careers index](roadmaps/careers-index.md) carries the dated snapshot of the posting-level world that results.",
     "links": [
      {
       "label": "careers index",
       "href": "roadmaps/careers-index.md"
      }
     ]
    }
   ]
  },
  {
   "id": "honesty-round",
   "title": "The honesty round — what was not run, and why",
   "file": "../interviews/questions/honesty-round.md",
   "questions": [
    {
     "id": "iv-honesty-round-1",
     "q": "What did you not test?",
     "a": "Always answer with the list, never with a hedge. \"The suite covers direct injection and the spotlighting family; it does not cover indirect vectors via retrieved content — the [Greshake note](research/notes/06-greshake-indirect-injection.md) defines that gap.\" A named gap is a credential; a fog is a rejection.",
     "links": [
      {
       "label": "Greshake note",
       "href": "research/notes/06-greshake-indirect-injection.md"
      }
     ]
    },
    {
     "id": "iv-honesty-round-2",
     "q": "What would falsify your conclusion?",
     "a": "Every project carries a preregistration or an explicit expectation; quote yours. \"If the subgroup gap vanished under decomposition, [P09's claim](projects/p09-shift-subgroup-reliability/README.md) would be wrong. It didn't; the paired ledger is the evidence.\"",
     "links": [
      {
       "label": "P09's claim",
       "href": "projects/p09-shift-subgroup-reliability/README.md"
      }
     ]
    },
    {
     "id": "iv-honesty-round-3",
     "q": "How confident are you, numerically?",
     "a": "The Wilson interval answer, with the interval, from the [example report format](projects/p01-evaluation-harness/example-report.md). \"About\" is a hedge; an interval is an answer.",
     "links": [
      {
       "label": "example report format",
       "href": "projects/p01-evaluation-harness/example-report.md"
      }
     ]
    },
    {
     "id": "iv-honesty-round-4",
     "q": "Have you ever shipped something you weren't sure about?",
     "a": "The only acceptable shape: what was uncertain, what was done to bound it, what monitoring watched for the failure. That is the [safety-engineer](interviews/roles/safety-engineer.md) job description in miniature.",
     "links": [
      {
       "label": "safety-engineer",
       "href": "interviews/roles/safety-engineer.md"
      }
     ]
    }
   ]
  },
  {
   "id": "project-deep-dive",
   "title": "The project deep-dive bank — presenting your own work",
   "file": "../interviews/questions/project-deep-dive.md",
   "questions": [
    {
     "id": "iv-project-deep-dive-1",
     "q": "Present one artifact you built in the deep-dive round's four moves: the point, the method, the honest tiers, the follow-up probes.",
     "a": "Move 1 — the one-sentence point. \"P09 asks whether aggregate reliability survives decomposition.\" No throat-clearing; the first sentence is the claim the project supports. Move 2 — the method, with its discipline. What was run, on what data, with what baselines. The corpus habit: paired ledgers, Wilson intervals, preregistration where it applies. Link it: the [example report](projects/p01-evaluation-harness/example-report.md) format is the template for every answer. Move 3 — the honest tiers. The strongest differentiator in this round. \"The not-executed tiers are listed with reasons: compute was out of scope for X, the data license blocked Y.\" Interviewers extend offers on this move more often than on the results — it is the difference between a demo and an audit. Move 4 — the follow-up probes. Rehearse these explicitly: \"What would you do with 10x compute?\" — say what the tier would unlock, not that it would be better. \"What did you expect that didn't happen?\" — every project in this corpus has a residual section; use it. \"What's the strongest objection to your own conclusion?\" — the [honesty ledger](courses/honesty-ledger.md) is the rehearsed answer.",
     "links": [
      {
       "label": "example report",
       "href": "projects/p01-evaluation-harness/example-report.md"
      },
      {
       "label": "honesty ledger",
       "href": "courses/honesty-ledger.md"
      }
     ]
    }
   ]
  },
  {
   "id": "red-team-reading",
   "title": "The red-team reading bank — named threats, named defenses",
   "file": "../interviews/questions/red-team-reading.md",
   "questions": [
    {
     "id": "iv-red-team-reading-1",
     "q": "What is the difference between prompt injection and jailbreaking?",
     "a": "Injections target the *application's* instruction trust (the model cannot tell your instructions from the attacker's — [Greshake et al.](research/notes/06-greshake-indirect-injection.md)); jailbreaking targets the *model's* trained refusal. Ch.13 trains the distinction; the answer that survives the follow-up names both surfaces.",
     "links": [
      {
       "label": "Greshake et al.",
       "href": "research/notes/06-greshake-indirect-injection.md"
      }
     ]
    },
    {
     "id": "iv-red-team-reading-2",
     "q": "Walk me through a MITRE ATLAS scenario for an ML system.",
     "a": "ATLAS (registered source) adapts MITRE's tactics to ML: pick a realistic chain (e.g., poisoning or model extraction — see notes [13](research/notes/13-badnets.md) and [14](research/notes/14-model-extraction.md)) and narrate it against a deployment you can see in the room. **Q4. \"Your injection defense works on the benchmark. What does it not stop?\"** The P07 answer: distribution shift in the wild, indirect vectors the suite does not cover (the Greshake note is the canonical indirect case), and the honest statement that the suite is a proxy. A defense claim without a not-covered list is a red flag in this round.",
     "links": [
      {
       "label": "13",
       "href": "research/notes/13-badnets.md"
      },
      {
       "label": "14",
       "href": "research/notes/14-model-extraction.md"
      }
     ]
    },
    {
     "id": "iv-red-team-reading-3",
     "q": "Why is adversarial robustness still hard?",
     "a": "[Carlini-Wagner](research/notes/05-carlini-wagner-robustness.md) and [Madry et al.](research/notes/20-madry-adversarial-training.md): the robustness-accuracy tradeoff as a structural result (Ch.12), not an engineering inconvenience. The strong answer includes the certification limits.",
     "links": [
      {
       "label": "Carlini-Wagner",
       "href": "research/notes/05-carlini-wagner-robustness.md"
      },
      {
       "label": "Madry et al.",
       "href": "research/notes/20-madry-adversarial-training.md"
      }
     ]
    }
   ]
  },
  {
   "id": "system-design",
   "title": "The system-design bank — eval-and-safety pipelines under constraints",
   "file": "../interviews/questions/system-design.md",
   "questions": [
    {
     "id": "iv-system-design-1",
     "q": "Prompt A: Design an evaluation pipeline for a model being deployed to customers.",
     "a": "The house skeleton, in order: **Threat/scope model first** (what is this system trusted with — the OWASP/ATLAS surfaces if it is an app; the capability families if it is a model). **The harness** ([P01](projects/p01-evaluation-harness/README.md)): cases, baselines, paired ledgers, intervals. Name the determinism requirement. **The decision layer**: go/no-go criteria fixed in advance — the preregistration habit applied to deployment. **Monitoring**: what is watched post-launch, what triggers rollback ([P08](projects/p08-control-and-monitoring-protocol/README.md) is the pattern). **The honest tiers**: what this design does not cover, stated on the diagram itself.",
     "links": [
      {
       "label": "P01",
       "href": "projects/p01-evaluation-harness/README.md"
      },
      {
       "label": "P08",
       "href": "projects/p08-control-and-monitoring-protocol/README.md"
      }
     ]
    },
    {
     "id": "iv-system-design-2",
     "q": "Prompt B: Add a monitoring system that catches what the evals missed.",
     "a": "The [P09](projects/p09-shift-subgroup-reliability/README.md) lesson as a design principle: aggregate dashboards hide subgroup failures — design the decomposition in. Answer includes drift detection and the escalation path, with an explicit \"what monitoring cannot see\" section.",
     "links": [
      {
       "label": "P09",
       "href": "projects/p09-shift-subgroup-reliability/README.md"
      }
     ]
    },
    {
     "id": "iv-system-design-3",
     "q": "Prompt C: We need this in production next month with half the eval coverage you asked for.",
     "a": "The round's real test: the honest tier negotiation. State what coverage buys what confidence, which slices are non-negotiable (name them — injection, subgroup reliability), and what the reduced plan monitors more heavily instead. The [honesty round](interviews/questions/honesty-round.md) answers live here; the engineers who pass this prompt are the ones who refuse to let the date edit the evidence.",
     "links": [
      {
       "label": "honesty round",
       "href": "interviews/questions/honesty-round.md"
      }
     ]
    }
   ]
  },
  {
   "id": "theory",
   "title": "The theory bank — fundamentals, answered from the corpus",
   "file": "../interviews/questions/theory.md",
   "questions": [
    {
     "id": "iv-theory-1",
     "q": "What is the difference between AI safety and AI alignment?",
     "a": "Open [GLOSSARY.md](GLOSSARY.md): safety is the umbrella (reducing harms from AI systems); alignment is making behavior and learned objectives coincide with intended ones. The follow-up probe is always \"give a concrete failure\" — use reward hacking from [Ch.03](chapters/03-specification-reward-hacking-and-goal-misgeneralization/README.md).",
     "links": [
      {
       "label": "GLOSSARY.md",
       "href": "GLOSSARY.md"
      },
      {
       "label": "Ch.03",
       "href": "chapters/03-specification-reward-hacking-and-goal-misgeneralization/README.md"
      }
     ]
    },
    {
     "id": "iv-theory-2",
     "q": "Why does my classifier's 94% accuracy mean nothing on its own?",
     "a": "[Ch.02](chapters/02-evaluation-science-and-experimental-design/README.md) — evaluation science: baselines, paired tests, and the confidence interval discipline. Interviewers here are testing whether you reach for an interval before reaching for a conclusion; the Wilson interval is this corpus's house answer (every project report carries one).",
     "links": [
      {
       "label": "Ch.02",
       "href": "chapters/02-evaluation-science-and-experimental-design/README.md"
      }
     ]
    },
    {
     "id": "iv-theory-3",
     "q": "What did scaling monosemanticity actually show?",
     "a": "The paper note [18-towards-monosemanticity.md](research/notes/18-towards-monosemanticity.md) and [Ch.10](chapters/10-sparse-features-circuits-and-interpretability-evaluation/README.md). One sentence: features become linearly decodable as scale grows; the interview point is what that does and does not buy (a dictionary is not an explanation — see faithfulness vs plausibility, [16-faithfulness-vs-plausibility.md](research/notes/16-faithfulness-vs-plausibility.md)).",
     "links": [
      {
       "label": "18-towards-monosemanticity.md",
       "href": "research/notes/18-towards-monosemanticity.md"
      },
      {
       "label": "Ch.10",
       "href": "chapters/10-sparse-features-circuits-and-interpretability-evaluation/README.md"
      },
      {
       "label": "16-faithfulness-vs-plausibility.md",
       "href": "research/notes/16-faithfulness-vs-plausibility.md"
      }
     ]
    },
    {
     "id": "iv-theory-4",
     "q": "Why is weak-to-strong interesting instead of just wrong?",
     "a": "[10-weak-to-strong.md](research/notes/10-weak-to-strong.md) and [Ch.05](chapters/05-scalable-oversight/README.md): the gap between weak supervision and strong capability is the scalable oversight problem in one experiment. The honest answer includes its limits (which pairs, which tasks — the note says).",
     "links": [
      {
       "label": "10-weak-to-strong.md",
       "href": "research/notes/10-weak-to-strong.md"
      },
      {
       "label": "Ch.05",
       "href": "chapters/05-scalable-oversight/README.md"
      }
     ]
    },
    {
     "id": "iv-theory-5",
     "q": "Models know what they know — so what?",
     "a": "[11-models-know-what-they-know.md](research/notes/11-models-know-what-they-know.md) + [Ch.06](chapters/06-honesty-uncertainty-and-selective-prediction/README.md): calibration as a safety property (selective prediction), not a benchmark trophy. Follow-up probe: \"how would you measure it here?\" — P03 is the answer.",
     "links": [
      {
       "label": "11-models-know-what-they-know.md",
       "href": "research/notes/11-models-know-what-they-know.md"
      },
      {
       "label": "Ch.06",
       "href": "chapters/06-honesty-uncertainty-and-selective-prediction/README.md"
      }
     ]
    },
    {
     "id": "iv-theory-6",
     "q": "What changes between jailbreaking and many-shot jailbreaking?",
     "a": "[04-sleeper-agents.md](research/notes/04-sleeper-agents.md) for deception-persistence context; the many-shot entry is registered in the claims register. The interview point: attack cost scaling with context, i.e., attacks that get cheaper as capability grows — the exact shape Ch.15 trains you to name.",
     "links": [
      {
       "label": "04-sleeper-agents.md",
       "href": "research/notes/04-sleeper-agents.md"
      }
     ]
    },
    {
     "id": "iv-theory-7",
     "q": "Give me a failure mode that gets worse with scale.",
     "a": "Pick any: deception persistence (sleeper agents), attack cost (many-shot), or eval-awareness. Anchor in [Ch.07](chapters/07-deception-scheming-and-evaluation-awareness/README.md). The strong answer names the evidence and its access level — that is this corpus's habit.",
     "links": [
      {
       "label": "Ch.07",
       "href": "chapters/07-deception-scheming-and-evaluation-awareness/README.md"
      }
     ]
    }
   ]
  }
 ]
});
