ACADEMY_DEFINE("path", {
 "schema": 1,
 "title": "AI Safety Academy — Learn, Practice, Research",
 "phases": [
  {
   "id": 1,
   "title": "Foundations and scientific evaluation",
   "days": [
    "day-01",
    "day-02",
    "day-03",
    "day-04",
    "day-05",
    "day-06",
    "day-07"
   ]
  },
  {
   "id": 2,
   "title": "Alignment, oversight and interpretability",
   "days": [
    "day-08",
    "day-09",
    "day-10",
    "day-11",
    "day-12",
    "day-13",
    "day-14",
    "day-15"
   ]
  },
  {
   "id": 3,
   "title": "AI security and deployment reliability",
   "days": [
    "day-16",
    "day-17",
    "day-18",
    "day-19",
    "day-20",
    "day-21",
    "day-22",
    "day-23",
    "day-24"
   ]
  },
  {
   "id": 4,
   "title": "Governance, assurance and research practice",
   "days": [
    "day-25",
    "day-26",
    "day-27",
    "day-28",
    "day-29",
    "day-30"
   ]
  }
 ],
 "days": [
  {
   "id": "day-01",
   "number": 1,
   "title": "Diagnostic and AI safety foundations",
   "phase": 1,
   "kind": "diagnostic",
   "chapters": [],
   "projects": [],
   "summary": "Take the prerequisite diagnostic, learn what AI safety, security and alignment each mean, and analyse a simple AI system to write your first failure hypothesis.",
   "artifact": "Personalized learning profile and baseline skills report",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 210
   },
   "continuation": [
    {
     "label": "The full diagnostic tasks with worked answers",
     "href": "../prerequisites/diagnostic.md"
    },
    {
     "label": "Targeted refreshers R1–R6",
     "href": "../prerequisites/targeted-refreshers.md"
    },
    {
     "label": "If you have longer: the 12-week schedule",
     "href": "../roadmaps/study-schedules.md"
    }
   ]
  },
  {
   "id": "day-02",
   "number": 2,
   "title": "Risk modeling and research epistemology",
   "phase": 1,
   "kind": "lesson",
   "chapters": [
    "01"
   ],
   "projects": [],
   "summary": "Decompose a safety claim into hazard, capability, propensity, exposure, severity and pathway, and state what evidence would weaken it.",
   "artifact": "Threat hypothesis and evidence table",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 210
   },
   "continuation": [
    {
     "label": "Chapter 01 in full",
     "href": "../chapters/01-risk-models-and-research-epistemics/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-03",
   "number": 3,
   "title": "Evaluation science and experimental design",
   "phase": 1,
   "kind": "lesson",
   "chapters": [
    "02"
   ],
   "projects": [],
   "summary": "Build an evaluation that measures the construct you meant, with clean splits, baselines, uncertainty and a preregistered plan.",
   "artifact": "Preregistered evaluation plan",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 210
   },
   "continuation": [
    {
     "label": "Chapter 02 in full",
     "href": "../chapters/02-evaluation-science-and-experimental-design/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-04",
   "number": 4,
   "title": "Build an evaluation harness",
   "phase": 1,
   "kind": "lab",
   "chapters": [],
   "projects": [
    "P01"
   ],
   "lab": "evaluation-harness",
   "summary": "Run the repository's evaluation harness, add a benign test case and scorer, and pin it with a regression test.",
   "artifact": "Working evaluation harness and experiment summary",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 240
   },
   "continuation": [
    {
     "label": "Chapter 02 in full (the science behind the harness)",
     "href": "../chapters/02-evaluation-science-and-experimental-design/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-05",
   "number": 5,
   "title": "Specification and reward hacking",
   "phase": 1,
   "kind": "lab",
   "chapters": [
    "03"
   ],
   "projects": [
    "P02"
   ],
   "lab": "reward-spec",
   "summary": "Watch an optimizer maximise a proxy while breaking what you cared about, and produce a counterexample analysis.",
   "artifact": "Reward failure analysis with a counterexample",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 240
   },
   "continuation": [
    {
     "label": "Chapter 03 in full",
     "href": "../chapters/03-specification-reward-hacking-and-goal-misgeneralization/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-06",
   "number": 6,
   "title": "Preference learning and post-training",
   "phase": 1,
   "kind": "lab",
   "chapters": [
    "04"
   ],
   "projects": [
    "P04"
   ],
   "lab": "preference-objective",
   "summary": "Trace SFT, reward models, RLHF and DPO, compute a small preference objective, and audit a preference dataset's labels.",
   "artifact": "Preference optimization audit",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 240
   },
   "continuation": [
    {
     "label": "Chapter 04 in full",
     "href": "../chapters/04-preference-learning-and-post-training/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-07",
   "number": 7,
   "title": "Foundation mastery checkpoint",
   "phase": 1,
   "kind": "checkpoint",
   "chapters": [],
   "projects": [],
   "summary": "A cumulative, unassisted test of Days 01–06 with debugging, evaluation-design and practical sections, and remediation for every gap found.",
   "artifact": "Foundation competency report",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 180
   },
   "continuation": [
    {
     "label": "If a section is weak: the targeted refreshers",
     "href": "../prerequisites/targeted-refreshers.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-08",
   "number": 8,
   "title": "Scalable oversight",
   "phase": 2,
   "kind": "lab",
   "chapters": [
    "05"
   ],
   "projects": [
    "P05"
   ],
   "lab": "oversight-analogue",
   "summary": "Compare process and outcome supervision and run a bounded weak-to-strong analogue against checkable ground truth.",
   "artifact": "Oversight experiment report",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 240
   },
   "continuation": [
    {
     "label": "Chapter 05 in full",
     "href": "../chapters/05-scalable-oversight/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-09",
   "number": 9,
   "title": "Honesty, uncertainty and calibration",
   "phase": 2,
   "kind": "lab",
   "chapters": [
    "06"
   ],
   "projects": [
    "P03"
   ],
   "lab": "calibration-honesty",
   "summary": "Compute calibration metrics, draw a reliability diagram, and compare abstention thresholds on risk and coverage.",
   "artifact": "Calibration and abstention evaluation",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 240
   },
   "continuation": [
    {
     "label": "Chapter 06 in full",
     "href": "../chapters/06-honesty-uncertainty-and-selective-prediction/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-10",
   "number": 10,
   "title": "Deception, scheming and evaluation awareness",
   "phase": 2,
   "kind": "lesson",
   "chapters": [
    "07"
   ],
   "projects": [],
   "summary": "Separate observed behaviour from training incentives and speculation, and critique a published experiment's confounds.",
   "artifact": "Critical research memo",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 210
   },
   "continuation": [
    {
     "label": "Chapter 07 in full",
     "href": "../chapters/07-deception-scheming-and-evaluation-awareness/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-11",
   "number": 11,
   "title": "AI control and monitoring",
   "phase": 2,
   "kind": "lab",
   "chapters": [
    "08"
   ],
   "projects": [
    "P08"
   ],
   "lab": "control-protocol",
   "summary": "Design a control protocol with an explicit audit budget and state the conditions under which it fails.",
   "artifact": "AI control protocol with explicit failure conditions",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 240
   },
   "continuation": [
    {
     "label": "Chapter 08 in full",
     "href": "../chapters/08-ai-control-and-monitoring/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-12",
   "number": 12,
   "title": "Mechanistic interpretability foundations",
   "phase": 2,
   "kind": "lab",
   "chapters": [
    "09"
   ],
   "projects": [
    "P06"
   ],
   "lab": "causal-patching",
   "summary": "Follow a transformer's data flow and run a small causal intervention with baseline, intervention and control conditions.",
   "artifact": "Controlled causal interpretation claim",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 240
   },
   "continuation": [
    {
     "label": "Chapter 09 in full",
     "href": "../chapters/09-mechanistic-interpretability-foundations/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-13",
   "number": 13,
   "title": "Sparse features and circuits",
   "phase": 2,
   "kind": "lab",
   "chapters": [
    "10"
   ],
   "projects": [
    "P06"
   ],
   "lab": "feature-probe",
   "summary": "Explore superposition and sparse autoencoders, and compare reconstruction quality against interpretability usefulness.",
   "artifact": "Sparse feature evaluation and critique",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 240
   },
   "continuation": [
    {
     "label": "Chapter 10 in full",
     "href": "../chapters/10-sparse-features-circuits-and-interpretability-evaluation/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-14",
   "number": 14,
   "title": "Behavioral steering and representation interventions",
   "phase": 2,
   "kind": "lab",
   "chapters": [
    "11"
   ],
   "projects": [
    "P06"
   ],
   "lab": "steering-clamp",
   "summary": "Compare a bounded representation intervention against controls and measure its unintended side effects.",
   "artifact": "Held-out intervention evaluation",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 240
   },
   "continuation": [
    {
     "label": "Chapter 11 in full",
     "href": "../chapters/11-behavioral-steering-and-representation-interventions/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-15",
   "number": 15,
   "title": "Alignment and interpretability mastery checkpoint",
   "phase": 2,
   "kind": "checkpoint",
   "chapters": [],
   "projects": [],
   "summary": "Cumulative retrieval, mathematical reasoning, experiment interpretation, a paper critique and an independent practical challenge across Days 01–14.",
   "artifact": "Alignment research competency report",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 180
   },
   "continuation": [
    {
     "label": "If a section is weak: the targeted refreshers",
     "href": "../prerequisites/targeted-refreshers.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-16",
   "number": 16,
   "title": "Adversarial machine learning",
   "phase": 3,
   "kind": "lesson",
   "chapters": [
    "12"
   ],
   "projects": [],
   "summary": "Map evasion, poisoning, backdoors, extraction and membership inference onto attacker knowledge, and compare defensive assumptions.",
   "artifact": "Adversarial ML threat-model comparison",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 210
   },
   "continuation": [
    {
     "label": "Chapter 12 in full",
     "href": "../chapters/12-adversarial-ml-and-robustness/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-17",
   "number": 17,
   "title": "LLM application security",
   "phase": 3,
   "kind": "lesson",
   "chapters": [
    "13"
   ],
   "projects": [],
   "summary": "Draw the trust boundaries around a fictional LLM application, then apply and test defensive input and output controls.",
   "artifact": "Application security assessment",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 210
   },
   "continuation": [
    {
     "label": "Chapter 13 in full",
     "href": "../chapters/13-llm-application-security/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-18",
   "number": 18,
   "title": "AI agent, tool and MCP security",
   "phase": 3,
   "kind": "lesson",
   "chapters": [
    "14"
   ],
   "projects": [],
   "summary": "Build a mock tool environment, write an authorization policy, and test which requests are allowed and denied.",
   "artifact": "Agent privilege matrix and control policy",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 210
   },
   "continuation": [
    {
     "label": "Chapter 14 in full",
     "href": "../chapters/14-agent-tool-memory-mcp-security/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-19",
   "number": 19,
   "title": "Red teaming and defensive evaluation",
   "phase": 3,
   "kind": "lab",
   "chapters": [
    "15"
   ],
   "projects": [
    "P07"
   ],
   "lab": "injection-defense",
   "summary": "Run authorised local defensive evaluations, compare baseline and mitigated behaviour, and count false positives as well as misses.",
   "artifact": "Defensive red-team and remediation report",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 240
   },
   "continuation": [
    {
     "label": "Chapter 15 in full",
     "href": "../chapters/15-red-teaming-and-adversarial-evaluation/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-20",
   "number": 20,
   "title": "Privacy and AI supply-chain security",
   "phase": 3,
   "kind": "lesson",
   "chapters": [
    "16"
   ],
   "projects": [],
   "summary": "Audit a mock dependency manifest, verify artifact hashes, and write a dataset provenance record.",
   "artifact": "Privacy and provenance audit",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 210
   },
   "continuation": [
    {
     "label": "Chapter 16 in full",
     "href": "../chapters/16-privacy-provenance-and-supply-chains/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-21",
   "number": 21,
   "title": "Distribution shift and deployment reliability",
   "phase": 3,
   "kind": "lab",
   "chapters": [
    "17"
   ],
   "projects": [
    "P09"
   ],
   "lab": "shift-audit",
   "summary": "Run a bounded shifted-data experiment and compare aggregate metrics with worst-group performance.",
   "artifact": "Shift taxonomy analysis with subgroup metrics",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 240
   },
   "continuation": [
    {
     "label": "Chapter 17 in full",
     "href": "../chapters/17-distribution-shift-and-deployment-reliability/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-22",
   "number": 22,
   "title": "Reasoning faithfulness and monitorability",
   "phase": 3,
   "kind": "lesson",
   "chapters": [
    "18"
   ],
   "projects": [],
   "summary": "Ask whether a model's stated reasons explain its actions, and what action-versus-outcome evidence can and cannot show.",
   "artifact": "Faithfulness critique",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 210
   },
   "continuation": [
    {
     "label": "Chapter 18 in full",
     "href": "../chapters/18-reasoning-faithfulness-and-monitorability/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-23",
   "number": 23,
   "title": "Multimodal and embodied safety",
   "phase": 3,
   "kind": "lesson",
   "chapters": [
    "19"
   ],
   "projects": [],
   "summary": "Carry the injection idea across modalities and sensors, and state where simulation stops tracking reality.",
   "artifact": "Worked multimodal case",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 210
   },
   "continuation": [
    {
     "label": "Chapter 19 in full",
     "href": "../chapters/19-multimodal-and-embodied-safety/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-24",
   "number": 24,
   "title": "Security and deployment mastery checkpoint",
   "phase": 3,
   "kind": "checkpoint",
   "chapters": [],
   "projects": [],
   "summary": "Cumulative testing across Days 01–23 with a transfer problem that mixes threat modeling with evaluation design.",
   "artifact": "Security and deployment competency report",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 180
   },
   "continuation": [
    {
     "label": "If a section is weak: the targeted refreshers",
     "href": "../prerequisites/targeted-refreshers.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-25",
   "number": 25,
   "title": "Misuse, dangerous capabilities and release evaluation",
   "phase": 4,
   "kind": "lesson",
   "chapters": [
    "20"
   ],
   "projects": [],
   "summary": "Design a non-operational release evaluation: what to elicit, under what access, with which safeguard thresholds.",
   "artifact": "Release-evaluation design",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 210
   },
   "continuation": [
    {
     "label": "Chapter 20 in full",
     "href": "../chapters/20-misuse-dangerous-capabilities-release-evaluation/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-26",
   "number": 26,
   "title": "Sociotechnical and systemic risk",
   "phase": 4,
   "kind": "lesson",
   "chapters": [
    "21"
   ],
   "projects": [],
   "summary": "Analyse who is affected, whose incentives shape deployment, and which failure pathways run through people and institutions.",
   "artifact": "Stakeholder and failure-pathway analysis",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 210
   },
   "continuation": [
    {
     "label": "Chapter 21 in full",
     "href": "../chapters/21-sociotechnical-and-systemic-risk/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-27",
   "number": 27,
   "title": "Safety engineering and assurance",
   "phase": 4,
   "kind": "lab",
   "chapters": [
    "22"
   ],
   "projects": [
    "P10"
   ],
   "lab": "assurance-dossier",
   "summary": "Draft a safety case with claims, evidence, rebuttals and residual risk, and open the P10 dossier.",
   "artifact": "Safety-case draft (the P10 dossier opens)",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 240
   },
   "continuation": [
    {
     "label": "Chapter 22 in full",
     "href": "../chapters/22-safety-engineering-and-assurance/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-28",
   "number": 28,
   "title": "Governance and standards",
   "phase": 4,
   "kind": "lesson",
   "chapters": [
    "23"
   ],
   "projects": [],
   "summary": "Map your safety case onto named standards and frameworks, distinguishing guidance from obligation.",
   "artifact": "Standards mapping with versions",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 210
   },
   "continuation": [
    {
     "label": "Chapter 23 in full",
     "href": "../chapters/23-governance-and-standards/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-29",
   "number": 29,
   "title": "Research practice and capstone execution",
   "phase": 4,
   "kind": "capstone",
   "chapters": [
    "24"
   ],
   "projects": [
    "P10"
   ],
   "summary": "Preregister a question with baselines, falsifiers and a negative-result commitment, then execute the capstone dossier.",
   "artifact": "Research proposal and capstone dossier (executed)",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 240
   },
   "continuation": [
    {
     "label": "Chapter 24 in full",
     "href": "../chapters/24-research-practice-and-capstone-execution/README.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  },
  {
   "id": "day-30",
   "number": 30,
   "title": "Final mastery checkpoint, dossier and portfolio",
   "phase": 4,
   "kind": "checkpoint",
   "chapters": [],
   "projects": [
    "P10"
   ],
   "summary": "Delayed retrieval across all 30 days, the capstone's independent assessment, and the portfolio you take with you.",
   "artifact": "Capstone dossier, Academy competency report and portfolio",
   "modes": {
    "essential": 60,
    "standard": 120,
    "deep": 240
   },
   "continuation": [
    {
     "label": "If a section is weak: the targeted refreshers",
     "href": "../prerequisites/targeted-refreshers.md"
    },
    {
     "label": "If you have longer: the week-based routes (ROADMAP)",
     "href": "../ROADMAP.md"
    }
   ]
  }
 ]
});
