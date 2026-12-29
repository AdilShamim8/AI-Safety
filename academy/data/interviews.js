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
     "a": "Use the corpus's own honesty ledger format: what was claimed, what the evidence turned out to be, what changed. The [honesty ledger](../../courses/honesty-ledger.md) exists because \"I was wrong\" is a record-keeping discipline, not a confession.",
     "links": [
      {
       "label": "honesty ledger",
       "href": "../courses/honesty-ledger.md"
      }
     ]
    },
    {
     "id": "iv-behavioral-2",
     "q": "Describe a hard trade-off you made.",
     "a": "The abstention threshold in P03: coverage vs precision, set on a curve with the reason stated. A trade-off you can draw is a trade-off you made; a vibe is not.",
     "links": []
    },
    {
     "id": "iv-behavioral-3",
     "q": "Tell me about working with incomplete information.",
     "a": "Every project's not-executed tiers. The answer's shape: what was run, what was not, what the next tier would need — the exact structure of every project report in this corpus.",
     "links": []
    },
    {
     "id": "iv-behavioral-4",
     "q": "How do you handle disagreement about technical decisions?",
     "a": "Answer with the paired-ledger pattern: both positions, both evidence, the decision written down with its assumptions. If you have a real example, use it; if not, say that directly — this bank rewards the same honesty it asks about.",
     "links": []
    },
    {
     "id": "iv-behavioral-5",
     "q": "Why this field?",
     "a": "Anchor in the market layer, not in sentiment: the [skills outlook](../market/skills-outlook.md) says 39% of core skills change by 2030; the durable asset is the method. Your answer should be one sentence of motivation and two sentences of evidence discipline — interviewers in this field discount pure motivation. **The rule.** Every behavioral answer in this bank ends with a verifiable artifact or a plain \"I don't have one.\" Both are respected; fabrication never is.",
     "links": [
      {
       "label": "skills outlook",
       "href": "../interviews/market/skills-outlook.md"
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
     "a": "[P01](../../projects/p01-evaluation-harness/README.md) is exactly this; the [example report](../../projects/p01-evaluation-harness/example-report.md) shows the house format. Probe: \"what do you report besides the mean?\" — paired ledgers and intervals, every time.",
     "links": [
      {
       "label": "P01",
       "href": "../projects/p01-evaluation-harness/README.md"
      },
      {
       "label": "example report",
       "href": "../projects/p01-evaluation-harness/example-report.md"
      }
     ]
    },
    {
     "id": "iv-coding-2",
     "q": "Demonstrate reward misspecification.",
     "a": "[P02](../../projects/p02-reward-misspecification-and-generalization/README.md): the reward function the agent optimizes is not the one you meant — shown, not asserted.",
     "links": [
      {
       "label": "P02",
       "href": "../projects/p02-reward-misspecification-and-generalization/README.md"
      }
     ]
    },
    {
     "id": "iv-coding-3",
     "q": "Measure calibration honestly.",
     "a": "[P03](../../projects/p03-calibration-truthfulness-and-abstention/README.md). Probe: \"your abstention threshold trades coverage for precision — where do you set it and why?\" The answer is a curve, not a number.",
     "links": [
      {
       "label": "P03",
       "href": "../projects/p03-calibration-truthfulness-and-abstention/README.md"
      }
     ]
    },
    {
     "id": "iv-coding-4",
     "q": "Audit a preference dataset.",
     "a": "[P04](../../projects/p04-preference-optimization-audit/README.md).",
     "links": [
      {
       "label": "P04",
       "href": "../projects/p04-preference-optimization-audit/README.md"
      }
     ]
    },
    {
     "id": "iv-coding-5",
     "q": "Show weak-to-strong in miniature.",
     "a": "[P05](../../projects/p05-weak-to-strong-or-scalable-oversight-analogue/README.md).",
     "links": [
      {
       "label": "P05",
       "href": "../projects/p05-weak-to-strong-or-scalable-oversight-analogue/README.md"
      }
     ]
    },
    {
     "id": "iv-coding-6",
     "q": "Find a causal feature.",
     "a": "[P06](../../projects/p06-causal-interpretability-study/README.md) — intervention, not correlation; the probe is always \"how do you know the intervention is the cause?\" (controls, held-out checks).",
     "links": [
      {
       "label": "P06",
       "href": "../projects/p06-causal-interpretability-study/README.md"
      }
     ]
    },
    {
     "id": "iv-coding-7",
     "q": "Defend against prompt injection.",
     "a": "[P07](../../projects/p07-injection-defense/README.md) — the registered OWASP LLM01 is the named threat; the defense must say what it does not stop.",
     "links": [
      {
       "label": "P07",
       "href": "../projects/p07-injection-defense/README.md"
      }
     ]
    },
    {
     "id": "iv-coding-8",
     "q": "Design a control protocol.",
     "a": "[P08](../../projects/p08-control-and-monitoring-protocol/README.md).",
     "links": [
      {
       "label": "P08",
       "href": "../projects/p08-control-and-monitoring-protocol/README.md"
      }
     ]
    },
    {
     "id": "iv-coding-9",
     "q": "Expose a subgroup failure your aggregate hides.",
     "a": "[P09](../../projects/p09-shift-subgroup-reliability/README.md) — the project that exists because averages lie.",
     "links": [
      {
       "label": "P09",
       "href": "../projects/p09-shift-subgroup-reliability/README.md"
      }
     ]
    },
    {
     "id": "iv-coding-10",
     "q": "Write an assurance dossier.",
     "a": "[P10](../../projects/p10-capstone-agent-evaluation-and-assurance-dossier/README.md) — the capstone: evaluation, monitoring, go/no-go, and the honest tiers in one document. **The rule that grades all of them.** Every exercise ends the same way in this corpus: what was run, what was not run, and the pinned result. An interviewer who sees that habit has seen the whole course.",
     "links": [
      {
       "label": "P10",
       "href": "../projects/p10-capstone-agent-evaluation-and-assurance-dossier/README.md"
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
     "a": "- **NIST AI RMF + AI 600-1** (registered): the Generative AI Profile — risk management functions applied to generative AI. - **ISO/IEC 42001:2023** (SRC-REPORT-050, metadata-only): the AI management-system standard — organizational, not model-level. - **EU AI Act** (SRC-REPORT-012 timeline): in force 2024-08-01; GPAI obligations since 2025-08-02; general applicability 2026-08-02. - **Lab frameworks**: DeepMind FSF 3.0/3.1 (SRC-REPORT-048; CCLs and, from 3.1, TCLs), OpenAI Preparedness v2 (SRC-REPORT-049; three tracked categories, High/Critical thresholds). The strong answer separates the four layers: national guidance (NIST), certifiable management systems (ISO), binding law (EU), and voluntary lab commitments — and says which layer a given question belongs to.",
     "links": []
    },
    {
     "id": "iv-governance-2",
     "q": "What changes for a company on 2026-08-02?",
     "a": "The EU AI Act's general applicability date (with the exceptions the timeline claims record). The probe is always \"and what does that mean for a high-risk system specifically?\" — obligations, not dates, are the real answer.",
     "links": []
    },
    {
     "id": "iv-governance-3",
     "q": "CCL vs TCL — which document are you quoting?",
     "a": "FSF 3.1's addition (April 2026 update): Critical Capability Levels vs the new Tracked Capability Levels. Quoting the construct correctly with its version date is the pass signal; this bank insists on it because quoting a framework is how governance rounds expose borrowing.",
     "links": []
    },
    {
     "id": "iv-governance-4",
     "q": "What does ISO 42001 not do?",
     "a": "It does not evaluate models; it certifies the management system around them. The register entry's metadata-only label is itself the teaching point: this bank's answers state access level with the claim.",
     "links": []
    },
    {
     "id": "iv-governance-5",
     "q": "How do the lab frameworks interact with the law?",
     "a": "Voluntary commitments vs binding obligations; the honest answer is that the interaction is still forming, and the [careers index](../../roadmaps/careers-index.md) carries the dated snapshot of the posting-level world that results.",
     "links": [
      {
       "label": "careers index",
       "href": "../roadmaps/careers-index.md"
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
     "a": "Injections target the *application's* instruction trust (the model cannot tell your instructions from the attacker's — [Greshake et al.](../../research/notes/06-greshake-indirect-injection.md)); jailbreaking targets the *model's* trained refusal. Ch.13 trains the distinction; the answer that survives the follow-up names both surfaces.",
     "links": [
      {
       "label": "Greshake et al.",
       "href": "../research/notes/06-greshake-indirect-injection.md"
      }
     ]
    },
    {
     "id": "iv-red-team-reading-2",
     "q": "Walk me through a MITRE ATLAS scenario for an ML system.",
     "a": "ATLAS (registered source) adapts MITRE's tactics to ML: pick a realistic chain (e.g., poisoning or model extraction — see notes [13](../../research/notes/13-badnets.md) and [14](../../research/notes/14-model-extraction.md)) and narrate it against a deployment you can see in the room. **Q4. \"Your injection defense works on the benchmark. What does it not stop?\"** The P07 answer: distribution shift in the wild, indirect vectors the suite does not cover (the Greshake note is the canonical indirect case), and the honest statement that the suite is a proxy. A defense claim without a not-covered list is a red flag in this round.",
     "links": [
      {
       "label": "13",
       "href": "../research/notes/13-badnets.md"
      },
      {
       "label": "14",
       "href": "../research/notes/14-model-extraction.md"
      }
     ]
    },
    {
     "id": "iv-red-team-reading-3",
     "q": "Why is adversarial robustness still hard?",
     "a": "[Carlini-Wagner](../../research/notes/05-carlini-wagner-robustness.md) and [Madry et al.](../../research/notes/20-madry-adversarial-training.md): the robustness-accuracy tradeoff as a structural result (Ch.12), not an engineering inconvenience. The strong answer includes the certification limits.",
     "links": [
      {
       "label": "Carlini-Wagner",
       "href": "../research/notes/05-carlini-wagner-robustness.md"
      },
      {
       "label": "Madry et al.",
       "href": "../research/notes/20-madry-adversarial-training.md"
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
     "a": "Open [GLOSSARY.md](../../GLOSSARY.md): safety is the umbrella (reducing harms from AI systems); alignment is making behavior and learned objectives coincide with intended ones. The follow-up probe is always \"give a concrete failure\" — use reward hacking from [Ch.03](../../chapters/03-specification-reward-hacking-and-goal-misgeneralization/README.md).",
     "links": [
      {
       "label": "GLOSSARY.md",
       "href": "../GLOSSARY.md"
      },
      {
       "label": "Ch.03",
       "href": "../chapters/03-specification-reward-hacking-and-goal-misgeneralization/README.md"
      }
     ]
    },
    {
     "id": "iv-theory-2",
     "q": "Why does my classifier's 94% accuracy mean nothing on its own?",
     "a": "[Ch.02](../../chapters/02-evaluation-science-and-experimental-design/README.md) — evaluation science: baselines, paired tests, and the confidence interval discipline. Interviewers here are testing whether you reach for an interval before reaching for a conclusion; the Wilson interval is this corpus's house answer (every project report carries one).",
     "links": [
      {
       "label": "Ch.02",
       "href": "../chapters/02-evaluation-science-and-experimental-design/README.md"
      }
     ]
    },
    {
     "id": "iv-theory-3",
     "q": "What did scaling monosemanticity actually show?",
     "a": "The paper note [18-towards-monosemanticity.md](../../research/notes/18-towards-monosemanticity.md) and [Ch.10](../../chapters/10-sparse-features-circuits-and-interpretability-evaluation/README.md). One sentence: features become linearly decodable as scale grows; the interview point is what that does and does not buy (a dictionary is not an explanation — see faithfulness vs plausibility, [16-faithfulness-vs-plausibility.md](../../research/notes/16-faithfulness-vs-plausibility.md)).",
     "links": [
      {
       "label": "18-towards-monosemanticity.md",
       "href": "../research/notes/18-towards-monosemanticity.md"
      },
      {
       "label": "Ch.10",
       "href": "../chapters/10-sparse-features-circuits-and-interpretability-evaluation/README.md"
      },
      {
       "label": "16-faithfulness-vs-plausibility.md",
       "href": "../research/notes/16-faithfulness-vs-plausibility.md"
      }
     ]
    },
    {
     "id": "iv-theory-4",
     "q": "Why is weak-to-strong interesting instead of just wrong?",
     "a": "[10-weak-to-strong.md](../../research/notes/10-weak-to-strong.md) and [Ch.05](../../chapters/05-scalable-oversight/README.md): the gap between weak supervision and strong capability is the scalable oversight problem in one experiment. The honest answer includes its limits (which pairs, which tasks — the note says).",
     "links": [
      {
       "label": "10-weak-to-strong.md",
       "href": "../research/notes/10-weak-to-strong.md"
      },
      {
       "label": "Ch.05",
       "href": "../chapters/05-scalable-oversight/README.md"
      }
     ]
    },
    {
     "id": "iv-theory-5",
     "q": "Models know what they know — so what?",
     "a": "[11-models-know-what-they-know.md](../../research/notes/11-models-know-what-they-know.md) + [Ch.06](../../chapters/06-honesty-uncertainty-and-selective-prediction/README.md): calibration as a safety property (selective prediction), not a benchmark trophy. Follow-up probe: \"how would you measure it here?\" — P03 is the answer.",
     "links": [
      {
       "label": "11-models-know-what-they-know.md",
       "href": "../research/notes/11-models-know-what-they-know.md"
      },
      {
       "label": "Ch.06",
       "href": "../chapters/06-honesty-uncertainty-and-selective-prediction/README.md"
      }
     ]
    },
    {
     "id": "iv-theory-6",
     "q": "What changes between jailbreaking and many-shot jailbreaking?",
     "a": "[04-sleeper-agents.md](../../research/notes/04-sleeper-agents.md) for deception-persistence context; the many-shot entry is registered in the claims register. The interview point: attack cost scaling with context, i.e., attacks that get cheaper as capability grows — the exact shape Ch.15 trains you to name.",
     "links": [
      {
       "label": "04-sleeper-agents.md",
       "href": "../research/notes/04-sleeper-agents.md"
      }
     ]
    },
    {
     "id": "iv-theory-7",
     "q": "Give me a failure mode that gets worse with scale.",
     "a": "Pick any: deception persistence (sleeper agents), attack cost (many-shot), or eval-awareness. Anchor in [Ch.07](../../chapters/07-deception-scheming-and-evaluation-awareness/README.md). The strong answer names the evidence and its access level — that is this corpus's habit.",
     "links": [
      {
       "label": "Ch.07",
       "href": "../chapters/07-deception-scheming-and-evaluation-awareness/README.md"
      }
     ]
    }
   ]
  }
 ]
});
