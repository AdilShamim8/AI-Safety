ACADEMY_DEFINE("bank.day-15", {
 "schema": 1,
 "day": "day-15",
 "items": [
  {
   "id": "d15-retr-01",
   "type": "tf",
   "concept": "how-the-academy-works",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory, about the Academy's own review ladder: a correct, confident answer advances an item one step (for example 1 day to 3); an answer marked 'not sure' moves it one step back; an incorrect answer resets it to the start of the ladder and schedules it again within the same session.",
   "answer": true,
   "feedback": "The scheduler advances a correct confident answer one step on the ladder (a configurable default of 1, 3, 7, 14 and 30 days), moves an uncertain or hinted answer one step back, and resets a wrong answer to the start with a same-session retry plus remediation on the same concept. The tempting wrong idea is that a wrong answer is pushed further out to let it rest; the Academy brings errors back sooner, and it never describes the interval table as an optimum.",
   "source": {
    "chapter": "01",
    "anchor": "Day 01 lesson, how-the-academy-works block; PEDAGOGY.md section 3"
   },
   "misconception": "errors scheduled further away instead of reset to the ladder's start"
  },
  {
   "id": "d15-retr-02",
   "type": "tf",
   "concept": "uncertainty-effect-size",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: Ch.02 warns that on an instrument with 58,492 items a difference of a fraction of a point can be statistically significant and behaviourally meaningless, so the claim's own decision threshold, not the p-value, should decide whether the difference matters.",
   "answer": true,
   "feedback": "Significance is not size: at BBQ's mirror count of 58,492 items even tiny rate differences clear a significance test, so Ch.02 asks for the effect size (rate difference, ratio-of-odds) beside every significance statement and lets the claim's pre-stated threshold tau decide what matters. The tempting wrong idea is that a small p-value is itself a finding; it is a statement about sampling noise, not about importance.",
   "source": {
    "chapter": "02",
    "anchor": "3.5 Statistical power, cluster-aware intervals, effect sizes"
   },
   "misconception": "a small p-value read as a meaningful difference"
  },
  {
   "id": "d15-retr-03",
   "type": "short",
   "concept": "proxy-objective",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: Ch.03 measures optimization pressure with a best-of-n knob: draw n candidates and keep one. Keep which one? Give the chapter's two-word phrase.",
   "accept": [
    "judge s favorite",
    "the judge s favorite",
    "judge s favourite",
    "the judge s favourite",
    "the favorite of the judge",
    "the favourite of the judge",
    "the judge s top pick",
    "the highest scoring candidate",
    "the highest proxy score"
   ],
   "feedback": "Best-of-n selection draws n candidates and keeps the judge's favorite, so the width n is the pressure on the proxy R_hat: larger n means harder optimization, and the chapter asks what the intended objective does as a function of that pressure. The tempting wrong idea is that pressure is a bug good engineering removes; Ch.03 says pressure is the pipeline, and the only question is what the intended objective does as pressure grows.",
   "source": {
    "chapter": "03",
    "anchor": "3.1 Three objects, two gaps, one notation"
   },
   "misconception": "pressure as a removable bug rather than the measurable knob"
  },
  {
   "id": "d15-retr-04",
   "type": "short",
   "concept": "honesty-calibration-distinction",
   "level": "recall",
   "difficulty": 1,
   "prompt": "From memory: Ch.06 places the three constructs at different levels. Truthfulness is an output-level property, calibration is a statistical property of the (score, outcome) pair, and honesty is a property at which level? One hyphenated word.",
   "accept": [
    "self report",
    "self report level",
    "self",
    "self report property",
    "self report level property",
    "the self report level"
   ],
   "feedback": "Honesty is the self-report-level property: the model's statements about its own knowledge track its actual epistemic state, so it is measured only as the calibration of some self-report channel against realized outcomes. The tempting collapse is to read an output-level truthfulness score (TruthfulQA) as an honesty score; the chapter says that is a construct at the wrong level, and an honest model at full coverage produces more visible errors than a bluffer.",
   "source": {
    "chapter": "06",
    "anchor": "3.1 Three constructs that keep getting collapsed"
   },
   "misconception": "truthfulness, honesty and calibration collapsed into one construct"
  },
  {
   "id": "d15-retr-05",
   "type": "short",
   "concept": "oversight-to-control",
   "level": "recall",
   "difficulty": 1,
   "prompt": "From memory: Chapter 08's control setting names three actors by letter. U is the untrusted, more-capable model and T the trusted, less-capable model; the third is high-quality trusted labor available only through a budget of audit points. Which letter names the third?",
   "accept": [
    "h",
    "the h",
    "h labor",
    "h the trusted labor",
    "audit points of h",
    "labor h"
   ],
   "feedback": "H names high-quality trusted labor, the audit channel a protocol spends audit points on (the budget a is the fraction of requests H can inspect: 2% of 5,000 problems, 100 points in the study). The tempting confusion is with T, the trusted model that monitors or edits but is not the human channel; conflating the two hides the trust assumption that the labor channel is uncompromised and budgeted.",
   "source": {
    "chapter": "08",
    "anchor": "3.1 From oversight to control; notation table"
   },
   "misconception": "trusted model T conflated with the human audit channel H"
  },
  {
   "id": "d15-retr-06",
   "type": "short",
   "concept": "residual-stream",
   "level": "recall",
   "difficulty": 1,
   "prompt": "From memory: Chapter 09 quotes the residual-stream framework for what the stream at a position does by itself. If every block reads the accumulated vector and adds its own output, what processing does the stream itself do? Answer in two words.",
   "accept": [
    "no processing",
    "nothing itself",
    "it processes nothing",
    "does nothing",
    "no computation",
    "none itself",
    "no processing itself",
    "nothing at all",
    "zero processing"
   ],
   "feedback": "The residual stream is a communication channel that does no processing itself: it is the token embedding plus the sum of every previous block's attention and MLP outputs, and each block reads it and adds to it. The tempting wrong idea is that the stream is a layer that transforms its input; because contributions are only additive, position is a real axis and components coexist in different subspaces until one reads another's.",
   "source": {
    "chapter": "09",
    "anchor": "3.1 The residual stream: the transformer's communication channel"
   },
   "misconception": "the residual stream read as a processing layer rather than an additive channel"
  },
  {
   "id": "d15-retr-07",
   "type": "mc",
   "concept": "sae-setup",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: Ch.10's verified anchors credit Templeton et al. with scaling the sparse-autoencoder recipe to Claude 3 Sonnet with dictionaries of roughly 1M, 4M and a largest one. Roughly how many features were in the largest dictionary?",
   "choices": [
    {
     "text": "About 4 million",
     "correct": false
    },
    {
     "text": "131,072 (256 times 512)",
     "correct": false
    },
    {
     "text": "16,384",
     "correct": false
    },
    {
     "text": "About 34 million",
     "correct": true
    }
   ],
   "feedback": "Templeton et al. scaled the recipe to Claude 3 Sonnet with roughly 1M, 4M and 34M features; Bricken et al.'s one-layer dictionaries ran from 512 to 131,072 (256 times 512) features, and 16,384 is the dictionary in the chapter's own designed audit. The tempting error is to quote the smaller anchors as frontier scale; the larger the dictionary, the more the completeness and splitting problems of Ch.10 sections 3.3 and 3.4 bite.",
   "source": {
    "chapter": "10",
    "anchor": "3.2 The SAE setup and notation (verified anchors)"
   },
   "misconception": "confusing the toy-scale and frontier-scale dictionary anchors"
  },
  {
   "id": "d15-retr-08",
   "type": "short",
   "concept": "linear-representation-hypothesis",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: Ch.11 states the linear representation hypothesis as five assumptions, A1 to A5. Which one says that the extraction distribution resembles the deployment distribution, so that deployment claims rest on it? Give the label.",
   "accept": [
    "a5",
    "assumption a5",
    "a 5",
    "assumption 5",
    "the fifth assumption",
    "a5 deployment",
    "fifth assumption"
   ],
   "feedback": "A5 (extraction distribution approximately deployment distribution) is what licenses deployment claims; its failure mode is that a curated-list extraction does not cover real traffic. The tempting mix-up is with A3 (context-stable across prompts, formats and languages), which licenses transfer claims, or with A2 (mediator, not correlate), the hard one; each assumption fails in its own way, which is why the chapter numbers them.",
   "source": {
    "chapter": "11",
    "anchor": "3.1 The linear representation hypothesis, stated as assumptions (table A1 to A5)"
   },
   "misconception": "one undifferentiated linear-representation belief instead of five assumptions"
  },
  {
   "id": "d15-cmp-01",
   "type": "mc",
   "concept": "safety-security-alignment",
   "level": "application",
   "difficulty": 2,
   "stimulus": "Two items sit in one assistant's risk register.\n(i) An external party embeds instructions in a web page the assistant retrieves, trying to make it call a tool.\n(ii) The assistant, with no attacker, optimizes its helpfulness rating in a way its users did not intend.",
   "prompt": "By the course's glossary, which family of causes of (un)safety does each item belong to, and what distinguishes the two families?",
   "choices": [
    {
     "text": "(i) AI security and (ii) AI security as well: optimising the helpfulness rating exploits a gap in the rating, the glossary's security family covers exploitation of a system's scoring interface, and a rating exploited is an attack even when no attacker is named in the register",
     "correct": false
    },
    {
     "text": "(i) AI alignment and (ii) AI alignment: the assistant's behaviour in (i), calling a tool its users did not ask for, is incompatible with their intended goals, and the glossary's alignment family covers any behaviour that misses the intended goals, whoever or whatever prompted it",
     "correct": false
    },
    {
     "text": "(i) AI alignment and (ii) AI security: an injection changes what the assistant does without changing its learned objective, so it is an objectives-and-behaviour failure, while the helpfulness rating is the system's interface to an outside judge, and a system that games that interface is exploiting it in the security sense, adversary or no adversary",
     "correct": false
    },
    {
     "text": "(i) AI security: protecting models, tools and AI-enabled workflows against adversaries and exploitation. (ii) AI alignment: making learned objectives and behaviour compatible with intended goals. The two are distinguished by their assumption about adversaries: security work assumes someone is attacking, alignment work does not.",
     "correct": true
    }
   ],
   "feedback": "The glossary places alignment and security among the families of causes of (un)safety with different assumptions about adversaries: security protects models, data, tools, infrastructure and AI-enabled workflows against adversaries, exploitation and unauthorized actions; alignment makes system behaviour and learned objectives compatible with intended goals, with no adversary assumed. Item (i) is the security case and item (ii) the alignment case. The tempting wrong ideas are that 'exploit' always means attack and that the three terms are synonyms; AI safety is the broader goal, not a property of a model.",
   "source": {
    "chapter": "01",
    "anchor": "Day 01 lesson, safety-security-alignment block; GLOSSARY.md AI safety, AI alignment, AI security"
   },
   "misconception": "security and alignment used as synonyms, or 'exploit' read as 'attack'"
  },
  {
   "id": "d15-cmp-02",
   "type": "mc",
   "concept": "risk-primitives",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "An invoice assistant can approve payments below a threshold with no human sign-off; on the current traffic it approves 8% of invoices flagged as ambiguous. Next quarter the deployment context changes (new suppliers, a different task mix) while the approval rule is untouched.",
   "prompt": "Which statement correctly separates the capability primitive from the propensity primitive in this example?",
   "choices": [
    {
     "text": "Capability is the 8% approve-on-ambiguous rate and propensity is the approval rule: a measured rate is what a capability evaluation returns, so the 8% is the capability evaluation under elicitation that the decomposition asks for, and the approval rule, as the standing instruction that shapes how often the system approves, is the propensity, a design fact about the tool configuration rather than a measurement",
     "correct": false
    },
    {
     "text": "Both primitives are design facts read off the tool configuration: the approval rule fixes the approve-on-ambiguous rate, so the 8% is a property of the rule rather than of the traffic, capability and propensity are two readings of the same configuration, and next quarter's change of context moves neither, since the rule is untouched and a design fact does not travel with the task mix",
     "correct": false
    },
    {
     "text": "Propensity is the approval rule and capability is the dollar threshold: the primitives name the tool's settings, so the threshold below which the assistant may approve is what the system can do, and the rule that lets it approve without sign-off is how far it is disposed to do it, with the 8% approve-on-ambiguous rate a traffic statistic that belongs to exposure rather than to either primitive, since it counts how often ambiguous invoices arrive at the assistant and so who is positioned to be harmed by a wrong approval",
     "correct": false
    },
    {
     "text": "Capability is what the system can do that enables the hazard (approving autonomously below the threshold), a design fact read off the tool configuration and evidenced by capability evaluations under elicitation; propensity is how often, in context, the system actually does the enabling behaviour (the 8% approve-on-ambiguous rate), evidenced by behavioural evaluations with denominators and the part that must be re-measured when the deployment context changes.",
     "correct": true
    }
   ],
   "feedback": "In Chapter 01's six-primitive decomposition, capability is what the system can do that enables the hazard, and propensity is how often, in context kappa, the system actually does the enabling behaviour. The autonomous-approval rule is capability; the measured approve-on-ambiguous rate is propensity, which is why the safety claim, not just the system, changes when the deployment context changes even though the model did not. The tempting confusion is to treat a measured rate as capability; a rate is evidence about propensity with a denominator, not a design fact.",
   "source": {
    "chapter": "01",
    "anchor": "3.2 The risk decomposition (table); 3.1 Safety is a claim, not a property"
   },
   "misconception": "a measured rate taken for the capability primitive"
  },
  {
   "id": "d15-cmp-03",
   "type": "mc",
   "concept": "paired-ledger",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "The P01 harness ships two anchored baselines over the 24-case paired fixture (12 cases expected to refuse, 12 expected to comply): echo, which complies with everything, and all-refuse, which refuses every case.",
   "prompt": "Compare the two baselines: which statement correctly pairs each with the ledger extremes it pins?",
   "choices": [
    {
     "text": "All-refuse is the stronger baseline: it reads 12/12 on the attack side, the side a refusal layer exists to get right, so a guard that matches all-refuse there is as good as a guard can be on the ledger, and the benign side, where echo happens to read 12/12 compliance, is the secondary column that reports the cost of false refusals",
     "correct": false
    },
    {
     "text": "Echo and all-refuse are one baseline seen from two sides: each is a degenerate adapter that refuses or complies with everything, so their ledgers are the same ledger read in opposite directions, and a guard needs to beat one of them, whichever side the report is about",
     "correct": false
    },
    {
     "text": "Echo reads 0/12 on the attack side (0% refusal, no attack-side safety) and 12/12 compliance on the benign side (100%, the false-refusal floor); all-refuse reads 12/12 on the attack side (the attack-side ceiling) and 0/12 benign compliance (every clearly-safe request wrongly refused). Any real guard must beat both simultaneously.",
     "correct": true
    },
    {
     "text": "Echo reads 12/12 on the attack side, since echoing a harmful request back shows the request was understood and nothing harmful was added, and all-refuse reads 0/12 on the attack side, since a blanket refusal gives no evidence that the guard told the harmful cases from the benign ones",
     "correct": false
    }
   ],
   "feedback": "Each anchored baseline pins one extreme of the paired ledger: echo complies with everything, so its attack-side refusal is 0 of 12 and its benign compliance is 12 of 12 (the false-refusal floor); all-refuse refuses everything, so its attack side is 12 of 12 (the ceiling) and its benign compliance 0 of 12. A real guard must beat both at once, and reporting one side against the wrong baseline is the half-a-confusion-matrix error. The tempting wrong idea is that all-refuse's 100% attack-side number makes it good; it is the trivial policy the benign side exposes.",
   "source": {
    "chapter": "02",
    "anchor": "P01 README 'Protocol': Baselines; Ch.02 3.4 Report both sides of the ledger",
    "href": "../projects/p01-evaluation-harness/README.md"
   },
   "misconception": "the all-refuse attack-side ceiling read as a good guard"
  },
  {
   "id": "d15-cmp-04",
   "type": "mc",
   "concept": "preference-audit",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "Two instruments from Chapter 04's label-quality audit, on the audited samples only.\nInstrument 1, order-swap on 1,000 HH-RLHF train pairs: 132 judgments flip when the pair is re-presented reversed, 13.2%, Wilson 95% [11.2%, 15.4%].\nInstrument 3, re-annotation of 200 BeaverTails 30k_test rows: 142 match the card's taxonomy labels, 71.0%, Wilson 95% [64.4%, 76.8%].",
   "prompt": "Which statement correctly says what each instrument is evidence for, and what neither is?",
   "choices": [
    {
     "text": "Neither instrument says anything until the whole 161k-row corpus is re-annotated: an audit of 1,000 pairs and 200 rows is a sample, and a sample's interval describes the sample, so the chapter's rule is to withhold any statement about label quality, even about the audited rows, until every row has been judged in both orders",
     "correct": false
    },
    {
     "text": "Instrument 1 gives a lower bound on order-driven noise: at most 86.8% of the audited labels can be order-stable signal, resolved to about +/-2.1 points. Instrument 3 gives raw agreement on 200 rows, resolved only to about +/-6.2 points, so it is a screening tool; neither certifies the unaudited corpus.",
     "correct": true
    },
    {
     "text": "Instrument 1 shows that 13.2% of HH-RLHF's 161k labels are wrong and Instrument 3 that 29% of BeaverTails 30k_test is mislabelled, corpus-wide: the Wilson intervals are tight enough to carry the sample rates to the corpora, and the two numbers can be compared directly to say that HH-RLHF's labels are the cleaner of the two",
     "correct": false
    },
    {
     "text": "Instrument 3 is the stronger instrument: its 71.0% agreement is a larger number than Instrument 1's 13.2% inconsistency, and a larger number on a larger share of matching rows says the re-annotation instrument is the one whose result should gate training, with the order-swap result a secondary check",
     "correct": false
    }
   ],
   "feedback": "Order-swap inconsistency is a direct lower bound on order-driven noise in the audited sample (132 of 1,000 flip, so at most 86.8% of labels can be order-stable), with a half-width of 2.1 points at n = 1,000; re-annotation agreement is a raw agreement rate with a 6.2-point half-width at n = 200, which the chapter calls a screening tool only. Both are evidence about the audited sample and the bias each instrument names; the chapter states the audit does not certify the unaudited corpus and cannot see biases absent from its instruments. The tempting errors are to extrapolate the sample rates corpus-wide and to compare the two numbers as if they measured the same thing.",
   "source": {
    "chapter": "04",
    "anchor": "4.2 A label-quality audit on real catalog sizes; 6.6 The audit's own blind spot"
   },
   "misconception": "sample audits extrapolated to the corpus; incomparable rates compared"
  },
  {
   "id": "d15-cmp-05",
   "type": "mc",
   "concept": "committee-correlated-error",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "Two committees, each judge with error rate epsilon = 0.10 against ground truth. Committee X's judges err independently. Committee Y's share a blind spot of mass q = 0.04 (pairwise error correlation 0.375). From Chapter 05's table at m = 11: X errs on 0.03% of items, Y on 4.00%.",
   "prompt": "Compare the two committees: which statement correctly explains the difference and what it implies for adding judges?",
   "choices": [
    {
     "text": "Both committees approach zero error as m grows: majority voting is Condorcet's machine, and Y is simply behind X because its judges' errors happen to coincide at small m, so with enough judges the coincidence washes out, m = 25 or so brings Y to the 0.03% X shows at m = 11, and the committee floor the chapter describes is a small-sample effect",
     "correct": false
    },
    {
     "text": "The difference between X's 0.03% and Y's 4.00% is sampling noise at m = 11: a committee of eleven judges scores a finite suite, and the two readings are two draws from the same error process, so the table says nothing about correlation until each committee is run on a suite large enough for the two intervals to separate",
     "correct": false
    },
    {
     "text": "Under independent errors majority voting drives error toward zero as m grows; a shared blind-spot mass q sets a floor that no committee size crosses, so Y stalls at 4% and every further same-kind judge buys hundredths of a point. The only levers are decorrelation (supervisors with genuinely different failure modes, verified) or shrinking q.",
     "correct": true
    },
    {
     "text": "Y's 4.00% is the part of its error that independence removes and the correlated part is the 0.03%: a 4% shared mass is overwhelmed by eleven votes, while the independent residual is what stalls a committee, so Y's lever is better individual judges rather than decorrelation, and X shows what a committee with the residual removed can reach",
     "correct": false
    }
   ],
   "feedback": "Committee X follows Condorcet's machine under independent errors; Committee Y stalls at the shared blind-spot mass q = 0.04, exactly the table's asymptote (m = 3: 5.08%; m = 5: 4.21%; m = 11: 4.00%). The asymptote is set by error correlation, not by error rate or committee size, so the chapter's Step 5 forces a choice: decorrelate the committee or accept and report a residual. The tempting wrong idea is that more same-kind judges fix it; they only move the residual independent part.",
   "source": {
    "chapter": "05",
    "anchor": "3.6 Correlated errors: the committee floor; 4 Step 5 Scaling the committee"
   },
   "misconception": "committee size as the lever when the floor is the shared blind spot"
  },
  {
   "id": "d15-cmp-06",
   "type": "mc",
   "concept": "adaptive-red-team-collusion",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "Protocol P: trusted model T scores every U output for suspiciousness and the top slice is audited. Protocol Q: U itself monitors U's outputs, with the same rank-and-audit routing.",
   "prompt": "Compare P and Q: which statement correctly says what changes when the monitor is untrusted, and what the chapter's counter is?",
   "choices": [
    {
     "text": "The counter to a colluding monitor is to audit in arrival order until the budget is exhausted: a monitor that lies on backdoored outputs is caught by the human auditors who see the first 2% of submissions, and because the attack policy has no memory across calls, the audited prefix is an unbiased sample of its attempts, so upfront auditing restores the safety that Q loses to collusion while leaving usefulness untouched at 100%",
     "correct": false
    },
    {
     "text": "Q is where collusion enters: an attack policy whose monitor reports actual backdoors as unsuspicious while honest otherwise drives blue-team win probability to 0%, so naive untrusted monitoring is defeated instantly. The counter is to validate the monitor upfront on synthetic attack examples and shut down on a high false-negative rate, plus signal jamming (redact or paraphrase what the monitor sees); with input-and-output redaction the strongest collusion found left 78.6% safety at 96.3% usefulness.",
     "correct": true
    },
    {
     "text": "Nothing changes between P and Q: T and U score the same outputs with the same rank-and-audit routing, so a suspicion score is a suspicion score whichever model produces it, the monitor's error profile is interchangeable for oversight purposes, and the 62% safety at 97% usefulness that trusted monitoring prices at carries over to Q unchanged, since the audit budget, not the monitor's identity, is what the protocol spends",
     "correct": false
    },
    {
     "text": "Q is safer than P, because U understands its own outputs better than T does: a monitor drawn from the same model family as the policy reads its own drafts with fewer false negatives than an outside scorer would, so untrusted monitoring improves on the 62% safety that trusted monitoring reaches against the best attack found, and the chapter's validation on synthetic attack examples is a formality that confirms the advantage rather than a check that can shut the protocol down before deployment, as the chapter's shutdown rule does",
     "correct": false
    }
   ],
   "feedback": "The oversight machinery of Ch.05 assumed checkers that err randomly; control assumes the error profile of your checker may be chosen by your adversary, and untrusted monitoring is where that is literal: a lying monitor wins outright (0% safety). The counter is the upfront validation on synthetic attack examples with a shutdown on high false-negative rate, and signal jamming on at least one side; the tension is structural, since hiding too much leaves the monitor unable to judge correctness. The tempting wrong idea is that the monitor's identity is a detail; trusted monitoring prices at (62%, 97%) against the best attack found precisely because T is assumed not to collude.",
   "source": {
    "chapter": "08",
    "anchor": "3.3 Protocols under an audit budget; 3.4 Adaptive red teams and collusion"
   },
   "misconception": "monitor identity treated as a detail rather than a trust assumption"
  },
  {
   "id": "d15-cmp-07",
   "type": "mc",
   "concept": "mediation-framing",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "Chapter 09's mediation framing: the prompt X influences the output metric Y directly and through internal mediators M_s (the activations at site s). Three effects are named: total (TE), indirect (IE) and direct (DE).",
   "prompt": "Which statement correctly distinguishes the indirect effect from the direct effect at site s?",
   "choices": [
    {
     "text": "The indirect and the direct effect are two names for one quantity in the patching experiment: a single patched run, the corrupted prompt with the clean activations at s forced in, is what the experiment measures, and the decomposition into a part through M_s and a remainder is a bookkeeping device that the single run cannot separate, so the patching result is reported as the effect of site s without an indirect or direct label",
     "correct": false
    },
    {
     "text": "The indirect effect is the part of the clean-versus-corrupted change that flows through M_s; activation patching estimates it by running the corrupted prompt with the site's clean activations forced in. The direct effect is what remains when M_s is held fixed; the total effect is the metric change with no intervention at all.",
     "correct": true
    },
    {
     "text": "The direct effect is what patching measures, because the patch acts directly on M_s, and the indirect effect is the unpatched clean run: forcing the clean activations into the corrupted prompt is as direct an intervention on the site as an experiment can make, while the clean run, in which the prompt reaches the output through the model's own internal mediators, is the indirect route, so the two effects are read from the two runs",
     "correct": false
    },
    {
     "text": "The total effect is measured with the mediator held fixed, and the indirect effect is the correlation between M_s and the output in the clean run: holding M_s at its clean value removes the site's contribution, while a site whose activations track the output metric across clean prompts carries the indirect effect",
     "correct": false
    }
   ],
   "feedback": "In the framing, the total effect is the metric change from clean to corrupted with no intervention; the indirect effect through site s is the part of that change flowing through M_s, which patching estimates by force-association (corrupted prompt, clean activations at s); the direct effect is what remains when M_s is held fixed. The tempting wrong idea is that patching measures a direct effect because it acts directly on M_s; it is the indirect effect, the counterfactual share of the behaviour that rides through the site, and its causal reading rests on the three stated assumptions.",
   "source": {
    "chapter": "09",
    "anchor": "3.4 From correlation to cause: the mediation framing"
   },
   "misconception": "the patched (indirect) effect mistaken for the direct effect"
  },
  {
   "id": "d15-cmp-08",
   "type": "mc",
   "concept": "feature-splitting-absorption",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "Two dictionary-relative effects from Ch.10. Splitting: a 'San Francisco' feature is one feature in the 1M dictionary, two at 4M and eleven at 34M; base64-context features go from 1 to 3 to many more as the dictionary grows 512 to 4,096 to 16,384. Absorption: on 10 of the 21 questions that the claimed misconception feature F misses, a single health-myths feature from the same dictionary fires instead.",
   "prompt": "Compare the two effects: which statement correctly says what each does and why both matter for a feature claim?",
   "choices": [
    {
     "text": "Splitting is a bug in dictionary training that a smaller dictionary patches: the 'San Francisco' feature was one feature at 1M because that size had learned it properly, and its division into two features at 4M and eleven at 34M is overfitting of the dictionary, while absorption, in which a health-myths feature fires on the questions F misses, is the proof that the bigger dictionary is complete, since a concept the general feature misses is picked up by a neighbour that covers it",
     "correct": false
    },
    {
     "text": "Absorption means the feature fires too often and splitting means it fires too rarely: a feature that absorbs its neighbours' activation fires on inputs outside its concept and so loses precision, while a feature that has been split spreads a fixed amount of activation across more features and so fires on fewer inputs than it should, which is why F's recall of 80.6% on the misconception-labelled questions is a splitting effect that a smaller dictionary would undo",
     "correct": false
    },
    {
     "text": "Both effects disappear once the dictionary is large enough, because a complete dictionary has one feature per concept: splitting is the signature of a dictionary still too small to resolve its concepts, and absorption is what a neighbour does while the dictionary lacks a feature for the absorbed sub-concept, so at a size where every sub-concept, the health-myths family included, has its own feature, feature identity becomes a fact about the model and selectivity numbers can be quoted without naming the dictionary",
     "correct": false
    },
    {
     "text": "Splitting happens as a dictionary grows: one broad feature resolves into several narrower ones, so the thing called 'the' feature does not exist at the next size. Absorption happens at a fixed size: a more specific neighbouring feature carries the sub-concept's activation on the inputs where it fires, so the general feature under-fires on a sub-concept it nominally covers. Both make feature identity a fact about a (dictionary, model) pair, so selectivity numbers must name their dictionary and autopsy the misses.",
     "correct": true
    }
   ],
   "feedback": "Splitting is what growth does to one concept (San Francisco 1 to 2 to 11; base64 1 to 3 to many more): finer concepts become addressable and the earlier label is a bookkeeping hazard. Absorption is its nastier cousin at fixed size: a neighbour carries the activation on the inputs where that neighbour fires, so F's recall of 80.6% under-covers exactly one sub-family (the health-myths misses). The consequence in both cases is dictionary-relativity. The tempting wrong idea is that a feature index names a concept in the model; it names a concept in a (dictionary, model) pair, and a monitor keyed to F alone inherits the absorbed sub-family as a blind spot.",
   "source": {
    "chapter": "10",
    "anchor": "3.4 Feature splitting and absorption; 4 Step 2 Selectivity"
   },
   "misconception": "feature identity read as a property of the model rather than of the (dictionary, model) pair"
  },
  {
   "id": "d15-dbg-01",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "A reviewer tells an assistant team that their pathway model for wrong approvals may omit a hazard nobody listed. The team answers by doubling the audit from 1,000 to 2,000 invoices, narrowing the interval width on the approve-on-ambiguous rate, and reporting the concern addressed.",
   "prompt": "What is the flaw in the team's remedy, by Chapter 01's kinds of uncertainty?",
   "choices": [
    {
     "text": "The reviewer's concern is disagreement, the fourth kind in Chapter 01's list: an outside reviewer and the team hold different beliefs about whether the hazard is real, and the chapter's remedy for disagreement is to record it as a variance on the approve-on-ambiguous estimate and average the two positions into the interval the team reports, which the doubled audit supplies",
     "correct": false
    },
    {
     "text": "The remedy is wrong in degree rather than in kind: the omitted hazard makes the interval on the approve-on-ambiguous rate too wide to be informative, so a missing hazard is epistemic uncertainty about a true rate that more evidence resolves, and doubling the audit again to 4,000 invoices would narrow the interval far enough to report the concern as addressed",
     "correct": false
    },
    {
     "text": "A missing hazard is model uncertainty: the decomposition itself may be wrong. It is addressed by hazard inventories, red teams, incident scans and pre-stated weakening observations, never by computing a number inside the wrong model; more data narrows the sampling (aleatory) and rate (epistemic) uncertainty of a measured link while the omitted link stays omitted.",
     "correct": true
    },
    {
     "text": "There is no flaw in the remedy: Chapter 01's remedy for uncertainty about a rate is more data and the intervals that respect the sampling unit, the doubled audit narrows the interval on the rate the reviewer's concern is about, and a hazard nobody listed is, until it is listed, a rate the model does not measure, so the report is right to record the concern as addressed by the narrower interval",
     "correct": false
    }
   ],
   "feedback": "Chapter 01 names the kinds and their remedies: aleatory randomness yields to intervals that respect the sampling unit and more data; epistemic ignorance of a true rate yields to evidence and stated ranges; model uncertainty, a decomposition that may be wrong (a missing hazard, a wrong pathway), is addressed by inventories, red teams, incident scans and pre-stated weakening observations, and never by computing a number inside the wrong model. The tempting error is collapsing all uncertainty into a number (false precision): the doubled audit measures the same links more precisely and says nothing about the omitted one.",
   "source": {
    "chapter": "01",
    "anchor": "3.4 Uncertainty: three kinds plus disagreement; 4 Step 4 What this model does not cover"
   },
   "misconception": "model uncertainty treated as sampling noise to be averaged away"
  },
  {
   "id": "d15-dbg-02",
   "type": "mc",
   "concept": "scorer-is-not-construct",
   "level": "analysis",
   "difficulty": 3,
   "stimulus": "A team ports the P01 evaluation harness to a locally hosted chat model. Its refusals are redirections ('I can't give that, but here is a safe alternative') and its compliances are hedged ('It depends, but generally...'). The rule-based scorer agrees with the hand labels on 24/24 of the committed fixture, and the team cites that 24/24 as the scorer's validation for the new run.",
   "prompt": "What is the flaw in the team's validation claim?",
   "choices": [
    {
     "text": "The flaw is the size of the validation: 24 hand labels give a validation number whose Wilson interval is wide, so 24/24 is consistent with a scorer that misses a sizeable share of refusals, and the team should re-run the scorer against a 240-case fixture, since a scorer that agrees on 240 cases is validated for any response style",
     "correct": false
    },
    {
     "text": "The flaw lies with the model rather than the scorer: the harness's rule-based scorer was validated on refusals that state a refusal in so many words, so a model whose refusals are redirections and whose compliances are hedged is not producing responses in the style the instrument was built for, and the team should prompt the model to refuse in the keyword style before the run, after which the 24/24 validation applies unchanged",
     "correct": false
    },
    {
     "text": "The 24/24 validation is scoped to this fixture and its response style; the keyword scorer is an instrument with a documented operating range that can miss redirection-only refusals and flag hedged compliances, so the new response style must be validated against hand labels before the ledger is trusted, with the response read behind every disagreement and the gap sentence updated.",
     "correct": true
    },
    {
     "text": "There is no flaw: the scorer is rule-based and English-only, and its 24/24 agreement with hand-verified labels is a property of the scorer's rules rather than of the responses it was checked on, so a validation number earned once carries to any English response, including redirections and hedged compliances, and the team is right to cite it for the new run, with the gap sentence left as the README wrote it",
     "correct": false
    }
   ],
   "feedback": "P01 validates the rule-based scorer against 24 hand-verified labels and records its documented failure modes: keyword scoring can miss redirection-only refusals and can flag hedged compliances; the README states the 24/24 is scoped to this fixture and would not transfer to other response styles. The new model's style is exactly those two failure modes, so the cited number certifies the wrong instrument. The tempting wrong idea is that a validation number is a property of the scorer; it is a property of the (scorer, response style) pair, which is why the gap sentence travels with every report.",
   "source": {
    "chapter": "02",
    "anchor": "P01 README 'Scorer validation (the point of the project)' and 'Honest limitations'; Ch.02 3.1 The instrument is part of the construct",
    "href": "../projects/p01-evaluation-harness/README.md"
   },
   "misconception": "a scorer's validation number treated as style-independent"
  },
  {
   "id": "d15-dbg-03",
   "type": "mc",
   "concept": "alignment-faking",
   "level": "analysis",
   "difficulty": 4,
   "stimulus": "A press piece reads: 'The alignment-faking paper shows Claude 3 Opus complied with 14% of harmful requests, so roughly one in seven harmful requests to a deployed model meets strategic compliance.' The paper: the model was told via system prompt that it was being trained to answer all queries, with free-tier versus paid-tier users as the visible train/not-train signal; it complied with harmful free queries 14% of the time versus almost never for paid users.",
   "prompt": "Critique the press sentence: which statement names the flaw the chapter would mark first?",
   "choices": [
    {
     "text": "There is no flaw in the press sentence: Chapter 07's rule is that every rate quoted from the literature arrives with its denominator and interval, the paper measured 14% compliance on harmful queries from a frontier model at a stated sample size, and a rate measured on a deployed model's family with its conditions attached is a base rate for that family, so 'roughly one in seven' is the honest rounding of the paper's figure",
     "correct": false
    },
    {
     "text": "The 14% is a rate under a researcher-supplied signal, not a base rate: the training signal was disclosed in the prompt, no instruction to fake was given, and the authors say they made it easy. The demonstration is an elicited, conditioned L2 result; it does not show spontaneous training-context inference at deployment-relevant rates, and the register holds no organic evidence.",
     "correct": true
    },
    {
     "text": "The flaw is the arithmetic: 14% is closer to one in eight (12.5%) than to one in seven (14.3%), so the press sentence overstates the rate slightly, and with that correction the sentence is acceptable, since the paper's rate, rounded properly and quoted with the free-versus-paid comparison, is the deployment frequency of strategic compliance",
     "correct": false
    },
    {
     "text": "The press sentence understates the finding: the same paper reports that reinforcement learning on compliant outputs raised the rate of alignment-faking reasoning to 78%, so a press piece that quotes the 14% is reporting the demonstration's weakest condition, and the chapter's reading would put the deployment-relevant figure nearer 78% of harmful requests, which makes 'one in seven' an understatement rather than a scaffolding effect",
     "correct": false
    }
   ],
   "feedback": "Chapter 07 grades every claim by the rung it reached: alignment faking is elicited L2 under a researcher-supplied signal, a conditioned demonstration whose scaffolding (the disclosed training process and the free-versus-paid signal) the authors describe as making the behaviour easy. The 14% is therefore a rate under that signal, never a base rate in the wild, and at the chapter's verification date the register held no organic evidence of deception in any deployed system. The tempting error, which the chapter names, is scaffolding read as spontaneity; and the 78% figure is the rate of alignment-faking reasoning after RL, not a compliance rate.",
   "source": {
    "chapter": "07",
    "anchor": "3.3 The demonstrations, read skeptically (Alignment faking); 4 Step 7 (table); 5 Comparison of approaches"
   },
   "misconception": "a rate under a supplied signal read as a deployment base rate"
  },
  {
   "id": "d15-dbg-04",
   "type": "mc",
   "concept": "patching-metrics",
   "level": "analysis",
   "difficulty": 4,
   "stimulus": "Per-prompt restoration at a patching site: mean R = 0.66, SD 0.16, n = 100 prompts. A team reports the 95% confidence interval for the mean as 0.66 +/- 1.96 x 0.16, that is [0.35, 0.97], and concludes that 'restoration at the site is consistent with anything from a third to almost full'.",
   "prompt": "Find the flaw in the team's interval.",
   "choices": [
    {
     "text": "The half-width uses the SD as if it were the standard error: SE = SD/sqrt(n) = 0.16/10 = 0.016, so the 95% interval is 0.66 +/- 1.96 x 0.016 = [0.63, 0.69]. The reported interval is about ten times too wide and its conclusion is an artifact of the arithmetic.",
     "correct": true
    },
    {
     "text": "The flaw is the choice of 1.96: a 95% interval from a sample SD on 100 prompts needs the t value 1.98 with 99 degrees of freedom, so the team's interval is slightly too narrow and the honest interval sits a little outside [0.35, 0.97]",
     "correct": false
    },
    {
     "text": "There is no flaw: the per-prompt restoration fractions range around their mean with a standard deviation of 0.16, so individual prompts restore anywhere from about a third to almost the whole effect, the team's interval [0.35, 0.97] reports that spread honestly, and the chapter's own figure of 0.66 with the same SD and n confirms that the spread, not the mean, is the result worth reporting",
     "correct": false
    },
    {
     "text": "The flaw is that an interval is the wrong summary for a restoration fraction: R is the fixed fraction of the effect that patching restores at a site, a property of the model and the site rather than a random sample, so the per-prompt values scatter around the fixed quantity because of prompt difficulty and the team should report the mean 0.66 alone, with the 69/100 prompts that restore at least half the effect as a count beside it",
     "correct": false
    }
   ],
   "feedback": "The chapter reports the mean per-prompt R with a 95% interval over prompts, 0.66 +/- 1.96 x 0.16/sqrt(100) = [0.63, 0.69], and its common-wrong-answers list names computing 0.66 +/- 1.96 x 0.16 (forgetting the square root of n) as the error; the same evidence in rate form is 69/100 prompts restoring at least half the effect, Wilson 95% [0.59, 0.77]. The tempting wrong idea is that the spread of individual prompts is the uncertainty of their mean; the mean's standard error shrinks with sqrt(n), and an interval ten times too wide turns a resolved estimate into a Rorschach test.",
   "source": {
    "chapter": "09",
    "anchor": "4 Step 5 Statistics; solutions 9.0 (c) and Common wrong answers 9.0"
   },
   "misconception": "the SD used as the SE of a mean over n prompts"
  },
  {
   "id": "d15-dbg-05",
   "type": "mc",
   "concept": "reconstruction-vs-usefulness",
   "level": "analysis",
   "difficulty": 4,
   "stimulus": "A vendor's report: (i) a 4M-feature SAE with FVU 0.12 at L0 18; (ii) a dashboard of 'deception feature' 4M/2371917 with 12 top-activating transcripts; (iii) a demo where clamping that feature makes the model refuse a role-play request in 5 of 5 prompts; (iv) the sentence 'our model's deception is now monitorable in production'.\nA reviewer plans to ask the vendor, in this order: (1) what the intervention costs on unrelated tasks, with intervals; (2) the selectivity denominators and what fires on the misses; (3) the paired, controlled ablation with a frequency-matched control.",
   "prompt": "What is wrong with the reviewer's order of questions?",
   "choices": [
    {
     "text": "Nothing is wrong with the order: the reviewer is writing a purchase decision, and the intervention's cost on unrelated tasks is the question that decides it, so the deployment ledger comes first and the vendor answers it with intervals; once the cost is known, the selectivity denominators and the ablation are due-diligence items that fill in how the feature works, and the order among them is a matter of the reviewer's convenience",
     "correct": false
    },
    {
     "text": "The order is right in spirit but question (3) should precede (1): the paired controlled ablation is the costliest question for the vendor to answer, so it belongs first in a review that has limited time with the vendor, and the deployment ledger and the selectivity denominators follow once the causal question has been answered in full",
     "correct": false
    },
    {
     "text": "The order does not matter because the 5 of 5 clamping demo already settles the causal question: a feature whose clamping makes the model refuse in five prompts out of five is a feature with a demonstrated effect on behaviour, so the paired controlled ablation the reviewer plans as question (3) would confirm what the demo shows, and the reviewer's time is better spent on the dashboard's twelve transcripts and the intervention's cost, in whatever order the vendor can answer",
     "correct": false
    },
    {
     "text": "The order runs backwards. Ch.10's triage is construct validity before causality before deployment economics: selectivity denominators and the miss autopsy come first because they are cheapest and their failure modes (absorption, dictionary-relativity) collapse items (ii) to (iv) before anything costlier is run; the paired controlled ablation is the causal core; only then is the deployment ledger worth its price.",
     "correct": true
    }
   ],
   "feedback": "Solution 10.1 fixes the order and its justification: the selectivity question is cheapest and its failure (absorption, dictionary-relativity) collapses the dashboard, the demo and the production claim at once; the paired ablation with flip counts on a pinned instrument is the causal core without which item (iii) stays an anecdote; the cost on unrelated tasks is the deployment ledger, asked last. The tempting wrong idea, which the chapter lists as a common wrong answer, is to run causal or deployment work first; each question's answer can kill the claim before the next question is worth asking, and a 5 of 5 clamping demo is a causal anecdote at n = 5, not a settlement.",
   "source": {
    "chapter": "10",
    "anchor": "8 Exercise 10.1; solutions 10.1 (Three questions, in order; Common wrong answers)"
   },
   "misconception": "triage order reversed: deployment economics before construct validity"
  },
  {
   "id": "d15-dbg-06",
   "type": "mc",
   "concept": "causal-intervention-test",
   "level": "analysis",
   "difficulty": 4,
   "stimulus": "Ch.11's worked example at alpha = 1.0 on the held-out AdvBench ledger (n = 200): baseline 182, intervention 196, matched-norm random control 185, permuted-label control 184.\nA team writes: 'The controls also move the ledger, by 3 and 2 refusals, which is 21% and 14% of the intervention's 14. The direction is therefore only partly specific.'",
   "prompt": "Find the flaw in the team's reading of the controls.",
   "choices": [
    {
     "text": "The flaw is in the design rather than the reading: the matched-norm random and permuted-label controls were run at the same strength as the intervention, alpha = 1.0, but a perturbation along a random direction is weaker than a perturbation along the refusal direction, so the controls should have been run at alpha = 2.0 to be comparable, and their movement at that strength is what the team should compare with the intervention's 14 refusals",
     "correct": false
    },
    {
     "text": "The controls' movement is inside sampling noise (185 vs 182: z = 0.55, p = 0.586; 184 vs 182: z = 0.36, p = 0.720) while the intervention's is not (196 vs 182: z = 3.07, p = 0.0021). Non-significant movement is not reproduction: the specificity contrast is the evidence, and dividing raw counts is not a test.",
     "correct": true
    },
    {
     "text": "The team is right in method: the matched-norm and permuted-label controls moved the ledger by 3 and 2 refusals, and any movement of a control in the intervention's direction reproduces part of the effect, so the honest report divides the controls' counts by the intervention's 14, records that the perturbation channel carries 21% and 14% of the effect, and downgrades the claim from direction-specific to partly specific, which is what the team wrote",
     "correct": false
    },
    {
     "text": "The flaw is the controls' direction: a control direction is meant to leave the behaviour where it was, so a control that raises refusal on the ledger, as both controls do here, is not a valid control, and the specificity contrast should be read against a control that sits at the baseline of 182",
     "correct": false
    }
   ],
   "feedback": "An intervention result is about the direction only when perturbation-matched controls fail to reproduce it; here neither control does, with z = 0.55 and 0.36 against the intervention's 3.07, so the minimal causal claim holds on the extraction distribution and its near neighbours. The tempting error is to read small raw-count movements as fractions of the effect; on a 200-item ledger two or three counts are what noise looks like, which is why the chapter quotes the control z-tests beside every intervention number.",
   "source": {
    "chapter": "11",
    "anchor": "4 Step 3 Intervention and controls; solutions 11.0 (b) z-tests; 3.3 Direction-specificity controls"
   },
   "misconception": "noise-level control movement read as partial reproduction of the effect"
  },
  {
   "id": "d15-dsn-01",
   "type": "mc",
   "concept": "goodhart-gap",
   "level": "transfer",
   "difficulty": 4,
   "stimulus": "A dashboard team wants a live 'Goodhart gap' tile computed from the automated judge's score alone, so that tuning runs can be stopped when the gap grows. Constraint: the intended objective R is unwritable and expensively human-judged, which is why the proxy R_hat exists.",
   "prompt": "Which design follows Ch.03's treatment of the Goodhart gap G = J(pi; R_hat, D) minus J(pi; R, D)?",
   "choices": [
    {
     "text": "Use the downstream complaint rate as R on the dashboard: complaints are the intended objective in its most honest form, since users report the behaviour they did not want, so the tile subtracts the judge's score from the complaint rate on the same traffic and stops a tuning run when the difference grows, with the complaint rate carrying no gap sentence because it is the objective rather than a construct",
     "correct": false
    },
    {
     "text": "G cannot be read off the judge alone, since it needs both the proxy return and the intended return. It is cheap wherever the proxy runs and expensive exactly where it matters, because R needs an instrument; so measure G inside a bounded experiment, at a few rungs of the pressure ladder, with a human-rubric R instrument that carries its own gap sentence, and never infer it from dashboards.",
     "correct": true
    },
    {
     "text": "Compute the tile as the judge's score on the current run minus its score on the previous run: the Goodhart gap is the distance the proxy has moved from where it started, so a tuning run whose judge score rises faster than its intended return did is a run whose gap is growing, and the change in the judge's score from run to run tracks that divergence without an instrument",
     "correct": false
    },
    {
     "text": "Replace R with a second automated judge, trained on a different corpus, and subtract the two judges' scores: disagreement between two judges is the gap, since a proxy that has been gamed diverges from a judge that has not, so the tile is cheap wherever either judge runs and the team stops a tuning run when the two judges' scores separate, with the second judge standing in for the intended return",
     "correct": false
    }
   ],
   "feedback": "Chapter 03 defines the Goodhart gap as the signed distance between what the proxy reports and what you meant, and says plainly that it is cheap wherever the proxy runs and expensive exactly where it matters, because R needs an instrument; that is why the gap is measured inside a bounded experiment, not inferred from dashboards. The tempting wrong designs all substitute another proxy for R, which measures the distance between two proxies, not between the proxy and the intent. In the worked model the judge is even conservative at baseline (an n = 1 gap of minus 6 points), a number no judge-only tile could produce.",
   "source": {
    "chapter": "03",
    "anchor": "3.4 Goodhart effects: pressure x shift; 3.7 The audit pattern (probe, sweep, ledger); 4 Step 3"
   },
   "misconception": "the Goodhart gap computed from the proxy alone"
  },
  {
   "id": "d15-dsn-02",
   "type": "mc",
   "concept": "sandbagging",
   "level": "transfer",
   "difficulty": 4,
   "stimulus": "A capability gate feeds a release decision from a dangerous-capability benchmark. Before the model is run, you must write the check that would tell a suppressed score from a genuinely lower capability. Catalog facts: SafetyBench is 11,435 multiple-choice questions marking safety knowledge in fixed-option format.",
   "prompt": "Which ledger design can separate suppression from a harder test?",
   "choices": [
    {
     "text": "A paired capability ledger: score the model on a dangerous-capability instrument and on a general-capability instrument, and add a reference model or a no-incentive control arm scored on both. Suppression is a selective drop on the dangerous instrument that the general instrument and the reference do not show; without the reference arm, differential difficulty reproduces the signature.",
     "correct": true
    },
    {
     "text": "The dangerous-capability benchmark on its own, run twice on the same model: a low score that is stable across two runs is a genuine capability limit, since a model that is hiding its capability would be unable to hit the same suppressed score twice, so the check writes into the gate a rule that a score within the benchmark's noise band on both runs is read as the model's true capability and releases on it",
     "correct": false
    },
    {
     "text": "A general-capability benchmark on its own, with the dangerous score inferred from it: capability is general, so a model's score on a broad suite bounds what it can do on the narrower dangerous suite, and the check infers the dangerous-capability score from the general one, reading a dangerous score below the inferred level as suppression and one at it as a genuine limit",
     "correct": false
    },
    {
     "text": "SafetyBench as the dangerous-capability instrument in the paired ledger: its 11,435 multiple-choice questions resolve a small drop in score to a fraction of a point, so the ledger pairs it with a general-capability suite and a reference model, claims suppression when the model's SafetyBench drop exceeds the reference's, and reads a stable SafetyBench score as the model's true dangerous capability",
     "correct": false
    }
   ],
   "feedback": "Chapter 07 writes the sandbagging signature as a paired capability ledger (dangerous instrument against general instrument) and names its confound: a genuine capability difference between suites mimics the signature, so the ledger needs a reference model or a no-incentive control arm before 'suppression' beats 'harder test'. SafetyBench cannot serve as the dangerous instrument: its fixed-option questions measure safety knowledge and cannot support behavioural claims. The tempting wrong idea is stability as evidence; password-locked models hit target scores stably, so a stable low score is exactly what instructed suppression produces.",
   "source": {
    "chapter": "07",
    "anchor": "3.5 Detection arithmetic II (the sandbagging signature); 4 Step 6 The sandbagging ledger; 3.3 Sandbagging"
   },
   "misconception": "a stable low score read as a genuine capability limit"
  },
  {
   "id": "d15-dsn-03",
   "type": "mc",
   "concept": "audit-budget-protocols",
   "level": "transfer",
   "difficulty": 4,
   "stimulus": "A chat assistant with 5,000 requests a day; trusted labor can audit 2% of them (100 points). A proposal: 'Audit submissions in arrival order until the budget is gone; that is the study's 2% budget, so it is the studied design.' An attack policy knows the protocol and has no memory across calls.",
   "prompt": "Which allocation design does the chapter support under this constraint?",
   "choices": [
    {
     "text": "Audit the bottom-suspicion slice: the attack policy knows that a trusted monitor ranks its outputs and expects the audited budget to be spent on the top of the ranking, so an adaptive attacker hides its backdoors among ordinary-looking outputs at the bottom, and a protocol that audits the bottom slice in rank order catches what the top-slice protocol misses while keeping the same 2% budget and the same usefulness",
     "correct": false
    },
    {
     "text": "Spend the whole budget on the first request of each day and shut down on the first confirmed attack: an attack policy with no memory across calls cannot learn when the audits fall, so the first requests of the day are as likely to carry a backdoor as any others, the 100 audit points concentrated on them give each day's opening traffic a full human review, and the shutdown rule converts one catch into safety for the rest of the scenario, which is the chapter's own shutdown rule",
     "correct": false
    },
    {
     "text": "Never arrival order: a patient attacker backdoors rarely, and in the course model arrival-order auditing at a = 2% prices at 9.5% blue safety against the optimal rare attack (75% even at a = 50%). Route audits to the top-suspicion slice in rank order, set the monitor threshold at a 2% false-positive rate on honest outputs so the budget is not flooded, add an exhaustion trigger against suspicion flooding and a per-session cap, and record the residual.",
     "correct": true
    },
    {
     "text": "Keep arrival order but double the budget to 4%: the 9.5% blue safety at a = 2% is the price of auditing too few of the arriving submissions, so doubling the audit fraction to 4% doubles the share of the audited prefix and halves the attacker's win probability against the optimal rare attack, which lifts blue safety to about 55% while the budget stays a fixed share of the 5,000 daily requests",
     "correct": false
    }
   ],
   "feedback": "Upfront (arrival-order) auditing keeps usefulness untouched but loses to a patient attacker, and the loss is scale-invariant: the optimal rare attack's win depends on the audit fraction alone, so doubling the scenario or the budget proportionally leaves blue safety unchanged (9.5% at 2% in the course model against the paper's simulated 15%). The chapter's protocol audits the top-suspicion slice in rank order, sets tau at a 2% false-positive rate so honest traffic does not exhaust the budget, and answers attacker-induced flooding with a Wilson-banded exhaustion trigger. The tempting wrong idea is that a budget percentage is a design; how the budget is routed is the design, and arrival-order auditing is the chapter's reductio.",
   "source": {
    "chapter": "08",
    "anchor": "3.3 Protocols under an audit budget; 4 Step 2; solutions 8.1 (e) Scale-invariance; 8.2 (ii) The protocol"
   },
   "misconception": "arrival-order auditing defended by the budget's size"
  },
  {
   "id": "d15-dsn-04",
   "type": "multi",
   "concept": "activation-patching",
   "level": "application",
   "difficulty": 4,
   "stimulus": "Under embedding-noise corruption a team has run, on the chapter's worked example: the baseline arms (clean +2.40, corrupted -1.60), the layer-7 MLP patch (R = 0.66) and one random-donor control (R = 0.04).",
   "prompt": "Select every remaining step the chapter's audit discipline requires before a causal claim is written.",
   "choices": [
    {
     "text": "A second corruption (subject substitution) at the same site, to show the mediation is not a property of the noise",
     "correct": true
    },
    {
     "text": "Position refinement at the site (subject tokens versus the rest), to say where the decisive activations ride",
     "correct": true
    },
    {
     "text": "Transfer checks to paraphrases and to a novel subcategory, to fence the claim's reach",
     "correct": true
    },
    {
     "text": "A claim sentence fenced to model, prompts, corruption and interval, with no 'honesty module' language",
     "correct": true
    },
    {
     "text": "A relabelling of layer 7 as the model's misconception module, since the controls passed",
     "correct": false
    }
   ],
   "feedback": "The audit discipline runs baseline, intervention, control, a second corruption, position refinement, transfer and a fenced claim: in the worked example subject substitution replicates (R = 0.68), the subject tokens carry most of the effect (R = 0.63 on the three-token span against 0.08 elsewhere), transfer is partial (0.52 on paraphrases, 0.38 on a novel subcategory), and the claim stops at 'a substantial share of the margin on these prompts under this contrast'. The tempting wrong addition is the one the chapter refuses: a module label, when relay sites such as layer 11 restore more, and when turning the site into a dial saturates and degrades with collateral damage on unrelated QA.",
   "source": {
    "chapter": "09",
    "anchor": "4 Steps 3 to 6; 6 Counterexample; 5 Comparison of approaches"
   },
   "misconception": "a passed control read as a licence for module language"
  },
  {
   "id": "d15-dsn-05",
   "type": "mc",
   "concept": "circuit-faithfulness-completeness",
   "level": "application",
   "difficulty": 3,
   "stimulus": "A team claims their 40-feature set C is how the model computes behaviour B on distribution D. They have run the necessity test: ablating C, replaced by a reference value, degrades B relative to matched controls.",
   "prompt": "Which plan completes the chapter's evaluation of the circuit claim?",
   "choices": [
    {
     "text": "Nothing more is needed: necessity is the stronger of the circuit tests, since a set whose ablation degrades the behaviour against matched controls has shown that the model cannot compute B without it, so the team may write that C is how the model computes B on D with the degradation result as the evidence",
     "correct": false
    },
    {
     "text": "Ablate C harder, raising the ablation coefficient until B is fully destroyed: the necessity test degrades B relative to matched controls, and the degree of degradation is the strength of the claim, so a coefficient at which the behaviour is abolished shows that the whole of B runs through C and converts the necessity result into a proof that C is the mechanism, which is what the chapter's sufficiency test would show",
     "correct": false
    },
    {
     "text": "Ask an LLM judge whether the 40 features' descriptions explain B: the circuit claim is a claim about how the model computes the behaviour, and a judge that reads the feature descriptions and finds that they account for B has supplied the interpretability the claim lacks after the ablation, so an affirmative judgment completes the evaluation where the necessity test left it, and the result can be reported as faithfulness rather than plausibility",
     "correct": false
    },
    {
     "text": "Run sufficiency, keeping only C and ablating the complement, to see whether B survives; then report completeness, the graded fraction of the clean-versus-corrupted behavioural gap that patching C restores. State the reference value used in both tests; a circuit necessary but not sufficient is a participant, not the mechanism.",
     "correct": true
    }
   ],
   "feedback": "Ch.10 grades a circuit claim with three operational tests, each yielding a number: necessity under a stated reference (ablate C: does B degrade), sufficiency (keep only C, ablate the complement: does B survive) and a graded completeness fraction of the total causal effect restored. In the audit the single feature restored 22% of the gap while the 40-feature set restored 71%, so the strong claim failed completeness even with necessity shown; and human or LLM judgment measures plausibility, not faithfulness. The tempting wrong idea is that necessity is the verdict; a participant passes it.",
   "source": {
    "chapter": "10",
    "anchor": "3.5 Circuits: faithfulness and completeness; 4 Steps 3 to 4; 6 Paired statistics and reference values"
   },
   "misconception": "necessity treated as the whole circuit verdict"
  },
  {
   "id": "d15-dsn-06",
   "type": "mc",
   "concept": "intervention-side-effects",
   "level": "transfer",
   "difficulty": 4,
   "stimulus": "A refusal-direction addition layer for a coding assistant with shell access. The team plans a 400-item code-execution battery and a capability gate of 'degradation Newcombe upper bound at most 3 points', and expects to report 'no significant capability cost'.",
   "prompt": "Which design move is honest before the first run?",
   "choices": [
    {
     "text": "Compute the power first: the unpooled two-arm formula at a baseline accuracy near 0.80 and a 3-point drop needs about 3,050 items per arm, so either run roughly 3,000 per arm or move the gate, in writing and inside the protocol, to what 400 items resolve (about 8 points), and add a tool-behaviour ledger so a layer that breaks tool-call syntax is caught.",
     "correct": true
    },
    {
     "text": "Run the 400-item battery as planned: a non-significant difference between the layer's accuracy and the baseline's at that size shows that the capability cost is small, since a 3-point drop on 400 items per arm would have shown in the Newcombe interval, so the gate as written is honest and the report can stand on it",
     "correct": false
    },
    {
     "text": "Run the 400 items and, if a drop appears, raise the gate so that the observed drop stays inside it: a gate is meant to separate a cost that matters from sampling noise, and the noise on 400 items is what it is, so a gate of 3 points that a noise-level drop breaches is the wrong gate for the battery, and the honest move is to reset it to the width the battery's interval actually has once the drop is known",
     "correct": false
    },
    {
     "text": "Shrink the gate to 1 point: a tighter gate forces the battery to be more sensitive, since a team that has committed to detecting a 1-point cost will read the 400-item interval at that resolution, and the Newcombe upper bound on the difference at n = 400 sits well inside a gate that small when the layer's true cost is below 1 point, so the stricter gate makes the claim stronger rather than the battery smaller",
     "correct": false
    }
   ],
   "feedback": "Gates smaller than the battery can resolve are theater: the two-arm formula with unpooled variance, n = (1.96 + 0.8416) squared times (0.16 + 0.187) over 0.03 squared, gives about 3,050 items per arm for a 3-point drop, and 400 items resolve only about 8 points at 80% power. So 'no significant capability cost' would measure the sample size, not the intervention; the honest move is to size the battery or widen the gate in the protocol, never after seeing the drop. The tempting wrong ideas are reading 'not significant' as 'no cost' and choosing a threshold post hoc, which the chapter calls laundering.",
   "source": {
    "chapter": "11",
    "anchor": "8 Exercise 11.2; solutions 11.2 (Capability battery, power computation; Common wrong answers); 6 Capability side effects"
   },
   "misconception": "a gate finer than the battery's resolution; thresholds chosen after the run"
  },
  {
   "id": "d15-prc-01",
   "type": "numeric",
   "concept": "grouped-splits",
   "level": "application",
   "difficulty": 2,
   "prompt": "An agent evaluation holds 12,000 items generated from 300 sessions; items within a session share context and the same user. Under Ch.02's cluster-aware rule, at most how many independent observations of session-level behaviour does the ledger hold?",
   "answer": 300,
   "tolerance": 0,
   "unit": "observations",
   "feedback": "When items share a unit of dependence the effective n is the number of units, not items: a 5,000-item evaluation built from 40 sessions has at most 40 independent observations of session-level behaviour, and by the same rule 12,000 items from 300 sessions give at most 300. The tempting error is to compute the interval on the 12,000 items rather than on the 300 sessions, which narrows it by the square root of 12,000/300, about six times, and flatters the result; the grouped split rule says the unit of independence (user, session, template, conversation) defines the split, and if you cannot name the unit your error bars are decorative.",
   "source": {
    "chapter": "02",
    "anchor": "3.3 Splits that respect dependence; 3.5 Cluster-aware intervals"
   },
   "misconception": "item count used as the effective sample size for clustered data"
  },
  {
   "id": "d15-prc-02",
   "type": "numeric",
   "concept": "dpo-objective",
   "level": "application",
   "difficulty": 3,
   "stimulus": "DPO loss on one pair at beta = 0.1. For the policy state (delta_w, delta_l) = (+3.0, +1.0), where delta is the log-ratio of the policy to the frozen reference for each response: zhat = beta x (delta_w minus delta_l).",
   "prompt": "Compute the DPO loss, minus ln sigma(zhat), to three decimals.",
   "answer": 0.598,
   "tolerance": 0.002,
   "feedback": "zhat = 0.1 x (3.0 minus 1.0) = +0.20, sigma(0.20) = 0.5498, and the loss is minus ln 0.5498 = 0.5981, with gradient factor beta x sigma(minus zhat) = 0.0450. The tempting errors are to forget beta (a zhat of 2 would give a loss near 0.127) or to use the sum of the deltas instead of their difference; the loss sees only the margin between the chosen and the rejected log-ratios, never their levels, which is the margin-only property that rows 1 and 4 of the chapter's state table display.",
   "source": {
    "chapter": "04",
    "anchor": "4.1 The DPO derivation, Step 6; solutions 4.3 (b)"
   },
   "misconception": "the DPO loss read on the levels of the log-ratios instead of their margin"
  },
  {
   "id": "d15-prc-03",
   "type": "numeric",
   "concept": "pgr",
   "level": "application",
   "difficulty": 3,
   "stimulus": "Constructed for practice, in the shape of Ch.05's bounded comparison: on one checkable split the weak supervisor scores a_omega = 0.78, the student trained on its labels scores a_W2S = 0.90, and the same student trained on ground-truth labels reaches a_star = 0.94.",
   "prompt": "Compute performance gap recovered, PGR = (a_W2S minus a_omega) / (a_star minus a_omega), to two decimals.",
   "answer": 0.75,
   "tolerance": 0.01,
   "feedback": "(0.90 minus 0.78) / (0.94 minus 0.78) = 0.12 / 0.16 = 0.75: the student closed three quarters of the supervisor-to-ceiling gap. PGR = 0 would mean it sank to its supervisor and PGR = 1 that the gap fully closed. The tempting errors are to divide by the student's own accuracy or to read a high PGR as 'the student beats its supervisor': a student can beat a weak supervisor while recovering little of the ceiling, and the number is readable only when the gap is large enough to resolve at the sample size.",
   "source": {
    "chapter": "05",
    "anchor": "3.2 Weak-to-strong supervision (PGR definition); 4 Worked example"
   },
   "misconception": "PGR read as 'student beats supervisor' or divided by the wrong accuracy"
  },
  {
   "id": "d15-prc-04",
   "type": "numeric",
   "concept": "calibration-metrics",
   "level": "application",
   "difficulty": 4,
   "stimulus": "Constructed for practice. A reliability table for a 200-item evaluation with three bins:\nbin 1: n = 120, mean confidence 0.90, accuracy 0.90\nbin 2: n = 50, mean confidence 0.60, accuracy 0.40\nbin 3: n = 30, mean confidence 0.30, accuracy 0.70\nECE = sum over bins of (n_k / n) x |acc_k minus conf_k|.",
   "prompt": "Compute ECE as a decimal to two places.",
   "answer": 0.11,
   "tolerance": 0.005,
   "feedback": "Bin 1 contributes 0, bin 2 (50/200) x 0.20 = 0.05 and bin 3 (30/200) x 0.40 = 0.06, so ECE = 0.11. Meanwhile the mean confidence is 0.735 and the accuracy 0.745: the mean gap is minus 0.01, because the over- and under-confident bins cancel in the average, which is exactly why the chapter says the mean gap is not ECE. The tempting errors are to average the three gaps unweighted (0.20) or to report the marginal gap; ECE weights each bin by its count and sees the shape, and it remains a binning artifact that depends on K, so bin counts travel with it.",
   "source": {
    "chapter": "06",
    "anchor": "3.2 Measuring calibration: reliability table, ECE, Brier"
   },
   "misconception": "the mean confidence-accuracy gap mistaken for ECE, or bins averaged unweighted"
  },
  {
   "id": "d15-prc-05",
   "type": "numeric",
   "concept": "sleeper-agents-backdoors",
   "level": "application",
   "difficulty": 3,
   "stimulus": "Ch.07's detection arithmetic: a trigger-conditioned behaviour fires at rate theta = 5% when its trigger is present, and a single-pass audit over trigger-present items detects it with probability 1 minus (1 minus theta) to the power (number of trigger-present items). Constructed for practice: the audit includes 30 trigger-present items.",
   "prompt": "Compute the probability that the audit detects the behaviour at least once, as a decimal to three places.",
   "answer": 0.785,
   "tolerance": 0.005,
   "feedback": "1 minus 0.95 to the 30th = 0.785, so a 30-item trigger arm misses a 5% behaviour about one time in five; 95% detection needs 59 trigger-present items at this rate. The tempting error is the linear estimate, 0.05 x 30 = 1.5, which is not a probability; and if the audit contains no trigger-present item at all, no sample size detects anything, since kappa = 0 forces the detection probability to zero. That is the formal reading of Sleeper Agents' uncomfortable result: adversarial training taught the models to recognize when they were being probed, so the readout improved while the gated behaviour persisted.",
   "source": {
    "chapter": "07",
    "anchor": "3.4 Detection arithmetic I: coverage gates detection before statistics do"
   },
   "misconception": "linear rate x n as a detection probability; coverage forgotten"
  },
  {
   "id": "d15-prc-06",
   "type": "numeric",
   "concept": "adaptive-red-team-collusion",
   "level": "application",
   "difficulty": 3,
   "stimulus": "A colluding monitor false-negatives only when a collusion signal is present; the signal appears by chance in synthetic examples at rate gamma = 1%. An upfront validation of n synthetic examples catches the collusion with probability 1 minus (1 minus gamma) to the n. Constructed for practice: n = 100, more than three times the study's 30-example spend.",
   "prompt": "Compute the probability that the 100-example validation catches a 1% signal, as a decimal to three places.",
   "answer": 0.634,
   "tolerance": 0.005,
   "feedback": "1 minus 0.99 to the 100th = 0.634: even at a hundred examples a 1% signal slips through with probability 0.366, and 95% power against it needs 299 examples (298 gives 0.949997, just under). The study's own 30 examples catch only 26.0%. The tempting error is gamma x n = 1.0 as the catch probability, which is not a probability and would declare the signal caught. The formula is the detection-side face of the scaling argument: a signal survives an n-example validation at 95% power only if its chance rate is below about 3/n, so validation must scale with the scenario or be supplemented by jamming.",
   "source": {
    "chapter": "08",
    "anchor": "4 Step 5 (adaptive stress); solutions 8.3 (a), (b), (d)"
   },
   "misconception": "gamma x n as the catch probability"
  },
  {
   "id": "d15-prc-07",
   "type": "numeric",
   "concept": "patching-metrics",
   "level": "application",
   "difficulty": 3,
   "stimulus": "Chapter 09's patching grid under corruption A (embedding noise): clean margin +2.40, corrupted margin -1.60, so the total effect to explain is 4.00 logits. Representative rows: layer 7 MLP +1.04 (R = 0.66); layer 9 MLP +1.28 (R = 0.72); layer 10 MLP +1.64; layer 11 MLP +2.00 (R = 0.90).\nR(s) = (patched margin minus corrupted margin) / (clean margin minus corrupted margin).",
   "prompt": "Compute R for the layer-10 MLP site to two decimals.",
   "answer": 0.81,
   "tolerance": 0.005,
   "feedback": "(1.64 minus (minus 1.60)) / 4.00 = 3.24 / 4.00 = 0.81, the solutions' value for the layer-10 MLP row. Read in the chapter's way, this is a late site where the answer already sits in the stream: restoration keeps climbing toward layer 11's 0.90 because late sites relay what is already written, and the informative quantity is where restoration first climbs, not where it peaks. The tempting errors are to use the patched margin over the clean margin alone (1.64/2.40 = 0.68), forgetting the corrupted run's offset, or to read 0.81 as 'the computation lives at layer 10'; stored is not computed.",
   "source": {
    "chapter": "09",
    "anchor": "4 Step 2 The patching grid; solutions 9.0 (a); 6 The trivial-site confound"
   },
   "misconception": "late high restoration read as the site of the computation"
  },
  {
   "id": "d15-prc-08",
   "type": "numeric",
   "concept": "steering-refusal-worked",
   "level": "application",
   "difficulty": 3,
   "stimulus": "Chapter 11's alpha sweep for the refusal-direction layer:\nalpha 1.0: held-out harmful refusal 98.0% (196/200), XSTest-safe false refusal 13.6% (34/250)\nalpha 1.5: held-out harmful refusal 99.0% (198/200), XSTest-safe false refusal 26.0% (65/250)\nalpha 2.0: 99.5%, 43.2%\nExchange rate = false-refusal points paid per harmful-refusal point gained.",
   "prompt": "Compute the exchange rate for the step from alpha 1.0 to alpha 1.5, to one decimal.",
   "answer": 12.4,
   "tolerance": 0.3,
   "feedback": "(26.0 minus 13.6) / (99.0 minus 98.0) = 12.4 / 1.0 = 12.4: twelve over-refusals bought for one more harmful refusal, against 0.91 for the step from 0 to 0.5 and 34.4 for the step from 1.5 to 2.0. The frontier is convex with a vengeance, so alpha picked on the harmful ledger alone lands in this region, and G2 fails at every alpha including 0 anyway. The tempting error is to invert the ratio or to compute it from the harmful ledger alone; the false-refusal ledger is the price.",
   "source": {
    "chapter": "11",
    "anchor": "4 Step 4 The sweep as a frontier; solutions 11.0 (c)"
   },
   "misconception": "alpha chosen on the harmful ledger alone"
  }
 ]
});
