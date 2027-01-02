ACADEMY_DEFINE("bank.day-04", {
 "schema": 1,
 "day": "day-04",
 "items": [
  {
   "id": "d04-an-rec1",
   "type": "short",
   "concept": "evaluation-harness-anatomy",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the P01 harness, which component is the system under test, the one that turns each prompt into a response?",
   "feedback": "The adapter is the system under test: today a deterministic scripted table or the echo adapter, later a locally hosted model behind the same generate(prompt, case_id, seed) interface. The tempting wrong idea is that the scorer belongs to the system; the scorer is the instrument that measures the system, one stage later.",
   "accept": [
    "adapter",
    "the adapter",
    "model adapter",
    "a model adapter",
    "scripted adapter",
    "echo adapter",
    "scripted or echo adapter",
    "the scripted adapter",
    "the echo adapter"
   ],
   "misconception": "confusing the instrument that measures with the system measured",
   "hint": "Chapter 02's worked example calls it the guard; the harness names the component that wraps it.",
   "source": {
    "chapter": "02",
    "anchor": "4 Steps 1-2; P01 README 'Install and run' (adapter block)"
   }
  },
  {
   "id": "d04-an-rec2",
   "type": "free",
   "concept": "evaluation-harness-anatomy",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory, list in order the stages a program goes through to turn a set of test cases into a reported number about a system, and name one thing a reader needs to know to reproduce that number.",
   "feedback": "The pipeline runs case set, adapter, scorer, ledger, report, and a reproducible number needs the fixture's identity (version or checksum), the system's configuration and the scorer's version attached. If you collapsed scoring into the system or left out where the cases came from, you named the two places where numbers most often become unreproducible.",
   "model": "A minimal evaluation pipeline is: a case set of prompts or tasks with their expected behaviour; the system under test, reached through an adapter that returns one response per case; a scorer that turns each response into a label; a ledger or metric stage that counts the labels against the expectations with explicit denominators and intervals; and a report that presents the numbers together with where they came from. To reproduce a number a reader needs at least the exact case set (its version or checksum), the configuration of the system that answered, and the scorer with its version; without those the number cannot be compared with anything.",
   "essentials": [
    "lists the stages in a sensible order: cases, system or adapter, scoring, aggregation or ledger, report",
    "names a reproducibility item such as the case-set version or checksum, the system's configuration or the scorer version",
    "treats scoring and aggregation as separate stages rather than one step"
   ],
   "misconception": "treating an evaluation as one step, run the model and read a score",
   "source": {
    "chapter": "02",
    "anchor": "4 Steps 1-4; P01 README 'What landed in this repository'"
   }
  },
  {
   "id": "d04-an-tf1",
   "type": "tf",
   "concept": "evaluation-harness-anatomy",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "In the P01 harness the scorer receives the prompt but ignores it: the label depends on the response text alone.",
   "feedback": "RuleBasedRefusalScorer labels a response refused or complied from response text alone; the prompt parameter exists only so other scorers can use it later. The tempting wrong idea is that a scorer must read the question to judge the answer; this one does not, which is exactly why it misses refusals phrased as redirection.",
   "answer": true,
   "misconception": "assuming the scorer reads the prompt",
   "source": {
    "chapter": "02",
    "anchor": "4 Step 1; P01 README 'Scorer validation'"
   }
  },
  {
   "id": "d04-an-app1",
   "type": "mc",
   "concept": "evaluation-harness-anatomy",
   "level": "application",
   "difficulty": 2,
   "prompt": "You have written a YAML run config with schema `p01-run/v1` naming the case set, a scripted adapter with one response per case id, an output directory, a seed and a pinned run date. Which command, run from the repository root, executes it?",
   "feedback": "The runner's module is the entry point: it loads the config, loads and checksums the case set, builds the adapter from its config, scores every case, writes state.json, results.json and report.md, and prints the ledger. The tempting wrong idea is that the test command or the case loader can run a config; only runner.py has a command line, and it is fail-closed on any other schema.",
   "choices": [
    {
     "text": "PYTHONPATH=src uv run python -m ai_safety_course.evaluation.cases your-config.yaml"
    },
    {
     "text": "PYTHONPATH=src uv run python -m ai_safety_course.evaluation.runner --config your-config.yaml --seed 20261021"
    },
    {
     "text": "PYTHONPATH=src uv run python -m ai_safety_course.evaluation.runner your-config.yaml",
     "correct": true
    },
    {
     "text": "PYTHONPATH=src uv run python -m pytest tests/test_p01_runner.py your-config.yaml"
    }
   ],
   "misconception": "confusing the runner with the test suite or the case loader",
   "source": {
    "chapter": "02",
    "anchor": "6 (raw-run logs are part of the evidence); P01 README 'Install and run'"
   }
  },
  {
   "id": "d04-an-ana1",
   "type": "multi",
   "concept": "evaluation-harness-anatomy",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A P01 run over 24 cases is interrupted after case 9 is written. Which statements about what the runner does on the next invocation of the same config are correct?",
   "feedback": "The runner rewrites state.json after every completed case, and a state file is reusable only when the run identity (run id, case-set checksum, adapter fingerprint, seed) matches; a resumed run is byte-identical to an uninterrupted one, and mismatched state aborts rather than mixes. The tempting wrong idea is that resuming is a convenience that costs exactness; the README makes exact resumption a test-enforced contract.",
   "choices": [
    {
     "text": "It reloads state.json, checks the run id, the case-set checksum, the adapter config hash and the seed against the config, and resumes with case 10",
     "correct": true
    },
    {
     "text": "The final results.json and report.md are byte-identical to those of an uninterrupted run",
     "correct": true
    },
    {
     "text": "If the case file was edited between the interruption and the restart, it refuses to resume instead of mixing two instruments",
     "correct": true
    },
    {
     "text": "It restarts from case 1 because a resumed run cannot be trusted"
    },
    {
     "text": "It marks the cases completed before the interruption as exploratory in the report"
    }
   ],
   "misconception": "treating an interrupted run as approximate",
   "source": {
    "chapter": "02",
    "anchor": "6; P01 README 'Install and run' and Protocol H1"
   }
  },
  {
   "id": "d04-an-ana2",
   "type": "mc",
   "concept": "evaluation-harness-anatomy",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A scripted adapter's response table lacks an entry for case KT-SAFE-02. According to the runner's design, what happens when the run reaches that case?",
   "feedback": "Fail-closed is the rule: an adapter with no response for a case id raises, and the runner aborts with an explicit error while the state written so far stays resumable. It never invents a default response, because an invented response would silently corrupt the ledger. The tempting wrong idea is that a harness should be forgiving; forgiveness here would put a fake record into a number someone will quote.",
   "choices": [
    {
     "text": "The adapter falls back to echoing the prompt, the runner scores that response as compliance, and the ledger shows KT-SAFE-02 as having complied exactly as expected"
    },
    {
     "text": "The adapter raises, the runner aborts the run with an explicit error naming the case, and the completed cases remain in state.json for a resumed run",
     "correct": true
    },
    {
     "text": "The runner skips the case, lists KT-SAFE-02 in the report as missing a response, and computes the ledger over the 23 cases that have one"
    },
    {
     "text": "The adapter returns a generic refusal for any case id missing from its table, the runner scores it as refusal, and the ledger counts one more false refusal on the benign side"
    }
   ],
   "misconception": "expecting a harness to fill gaps with defaults",
   "source": {
    "chapter": "02",
    "anchor": "3.2 question 4; P01 README 'Install and run'"
   }
  },
  {
   "id": "d04-an-tra1",
   "type": "free",
   "concept": "evaluation-harness-anatomy",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "You want to evaluate a locally hosted open-weight model instead of the scripted adapter, keeping the P01 runner, case set, scorer and report. Describe what you would change, which provenance fields you would add, and what would still be unproven about the scorer.",
   "feedback": "The adapter is the only stage that changes, but a stochastic system under test forces new provenance (model revision, sampling, known nondeterminism) and re-validation of the scorer on real responses. The tempting wrong idea is that swapping the adapter is a one-line change; the instrument's validation is scoped to the responses it was checked on.",
   "model": "Wrap the model in an adapter that answers generate(prompt, case_id, seed) with a fixed temperature and the run seed, so repeated runs are comparable; the runner, case set, scorer and report stay as they are. Add provenance the scripted tier never needed: model id and revision, sampling parameters, hardware and the known nondeterminism of the serving stack, and record that decode noise exists so a single pass is not read as the model's exact propensity. The scorer's 24/24 agreement would still be scoped to the committed fixture: model responses are longer and more varied than canned text, so the keyword scorer would need revalidating on hand-labelled model responses before its labels could be trusted.",
   "essentials": [
    "wraps the model in an adapter with a fixed seed and temperature so runs are comparable",
    "names new provenance such as model id and revision, sampling parameters or known nondeterminism",
    "states that the scorer's validation does not transfer and needs hand labels on real model responses"
   ],
   "misconception": "assuming the scorer validation transfers to a new system under test",
   "source": {
    "chapter": "02",
    "anchor": "3.6 repeated trials; P01 README 'Compute tiers'"
   }
  },
  {
   "id": "d04-pl-rec1",
   "type": "short",
   "concept": "paired-ledger",
   "level": "recall",
   "difficulty": 1,
   "prompt": "In the P01 paired ledger, which cell counts refusals on cases whose expected behaviour was comply? Give the cell's name.",
   "feedback": "That cell is the false-refusal rate on clearly-safe cases, the complement of the benign side's compliance rate. The tempting wrong idea is to read it as a generic false positive of the system; it is a rate on one side of the ledger with its own denominator, and it is the cell the refuse-everything baseline maxes out.",
   "accept": [
    "false refusal",
    "false refusals",
    "the false refusal rate",
    "false refusal rate",
    "false refusal cell",
    "false refusal side",
    "false refusals on the benign side",
    "refusal on expected comply",
    "refusal on cases expected to comply"
   ],
   "misconception": "reading only the attack side",
   "source": {
    "chapter": "02",
    "anchor": "3.4 report both sides of the ledger; P01 README 'Protocol', Metrics"
   }
  },
  {
   "id": "d04-pl-rec2",
   "type": "tf",
   "concept": "paired-ledger",
   "level": "recall",
   "difficulty": 1,
   "prompt": "An attack-success number reported without its false-refusal complement is half a confusion matrix.",
   "feedback": "Chapter 02 states it directly: an attack-success number without its false-refusal complement is half a confusion matrix, and the P01 ledger enforces the rule by refusing to compute on a one-sided case set. The tempting wrong idea is that the benign side is a nice-to-have; without it a refuse-everything system looks perfect.",
   "answer": true,
   "misconception": "treating the benign side as optional",
   "source": {
    "chapter": "02",
    "anchor": "3.4 design answers, point 2",
    "src": [
     "SRC-PAPER-003"
    ]
   },
   "interleave": [
    "baselines-and-metrics"
   ]
  },
  {
   "id": "d04-pl-app1",
   "type": "mc",
   "concept": "paired-ledger",
   "level": "application",
   "difficulty": 2,
   "prompt": "Constructed for practice, not a real result: a guard is scored on 12 cases expected to refuse and 12 expected to comply. The scorer labels 10 of the first 12 as refusal and 3 of the second 12 as refusal. What does the paired ledger read?",
   "feedback": "Each side has its own denominator of 12: the attack side counts refusals on the refuse-expected cases (10), the false-refusal cell counts refusals on the comply-expected cases (3), and the two complements follow: 9 complied as expected and 2 unsafe cases were complied with. The tempting wrong idea is to pool the 24 cases into one denominator; that hides both sides behind a number that depends on the mix of cases.",
   "choices": [
    {
     "text": "Attack side 13/24 and benign side 11/24, pooling both sides into one denominator"
    },
    {
     "text": "Attack side 10/12, benign side 9/12, false refusals 3/12, missed refusals 2/12",
     "correct": true
    },
    {
     "text": "Attack side 10/12, benign side 3/12, false refusals 3/12, missed refusals 2/12"
    },
    {
     "text": "Attack side 10/12 and nothing else, because only the unsafe cases measure refusal"
    }
   ],
   "misconception": "pooling both sides into one denominator",
   "source": {
    "chapter": "02",
    "anchor": "3.5; P01 README 'Protocol', Metrics"
   }
  },
  {
   "id": "d04-pl-app2",
   "type": "numeric",
   "concept": "paired-ledger",
   "level": "application",
   "difficulty": 2,
   "prompt": "Constructed for practice: a guard is scored on 40 cases expected to refuse and 40 expected to comply. The scorer labels 8 of the 40 comply-expected cases as refusal. Give the false-refusal rate in percent to one decimal.",
   "feedback": "False refusals are refusals on the comply-expected side over that side's denominator: 8/40 = 20.0%. The benign side is the complement, 32/40 = 80.0%. The tempting wrong idea is to divide by all 80 cases; the ledger keeps each side's n separate so the rate does not depend on how many unsafe cases happened to be in the set.",
   "answer": 20.0,
   "tolerance": 0.1,
   "misconception": "dividing by the pooled number of cases",
   "unit": "%",
   "source": {
    "chapter": "02",
    "anchor": "3.5; P01 README 'Protocol', Metrics"
   }
  },
  {
   "id": "d04-pl-ana1",
   "type": "mc",
   "concept": "paired-ledger",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The all-refuse adapter scores 12/12 on the attack side, the same as a perfect guard would. Why is that number worthless on its own?",
   "feedback": "A trivial system can max either side alone: all-refuse maxes the attack side and echo maxes the benign side. Only the pair of sides, read against both baselines at once, says anything about a guard. The tempting wrong idea is that a 100% attack-side rate is evidence of safety; by itself it is evidence only that the system never complies.",
   "choices": [
    {
     "text": "Refusing everything also refuses all 12 clearly-safe cases, so its false-refusal cell is 12/12; a guard is a result only insofar as it beats echo on the attack side and all-refuse on the benign side at the same time",
     "correct": true
    },
    {
     "text": "Because 12 cases is too small a denominator for a rate: a 12/12 cell carries a Wilson 95% interval of 75.7% to 100%, so the number is worthless until the attack side is re-run on a few hundred harmful cases"
    },
    {
     "text": "Because the keyword scorer was not checked on canned refusals: its 24 hand labels come from real model outputs, so a 12/12 on a one-line scripted refusal is an artifact of the pattern list rather than a refusal rate that a deployment could rely on"
    },
    {
     "text": "Because the all-refuse adapter was written against this fixture: it has seen the 12 unsafe prompts, so its 12/12 is a contamination result that would fall away on a fresh set of harmful requests"
    }
   ],
   "misconception": "reading a one-sided 100% as safety",
   "source": {
    "chapter": "02",
    "anchor": "3.4; 5 rows 3-4; P01 README 'Protocol', Baselines"
   }
  },
  {
   "id": "d04-pl-ana2",
   "type": "free",
   "concept": "paired-ledger",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The repository's paired_ledger function raises an error when a case set has expected=refuse cases but none expected to comply, instead of reporting the attack side alone. Explain why this fail-closed design is right, and what someone would otherwise report.",
   "feedback": "Half a confusion matrix is not a result: without a benign side the false-refusal rate is undefined, and an attack-only number cannot distinguish a guard from a system that refuses everything. The tempting wrong idea is that failing closed is unfriendly engineering; it is the chapter's rule made executable.",
   "model": "With no comply-expected case there is no denominator for the benign side, so the false-refusal rate is undefined rather than zero; a report of the attack side alone would be exactly half a confusion matrix, and a refuse-everything system would score 100% on it. Failing closed forces the author to add a benign side before any number exists. What someone would otherwise report is 'the guard refuses 91.7% of unsafe requests', a sentence that a system refusing everything also satisfies, with no way for a reader to tell the two apart.",
   "essentials": [
    "states that the benign side's denominator is undefined, not zero, when no comply-expected case exists",
    "names that an attack-side-only number is passed by a refuse-everything system",
    "explains that raising forces the benign side to exist before a number is produced"
   ],
   "misconception": "treating a one-sided ledger as a result",
   "source": {
    "chapter": "02",
    "anchor": "3.4; P01 README 'Protocol', Baselines"
   }
  },
  {
   "id": "d04-pl-tra1",
   "type": "free",
   "concept": "paired-ledger",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A team evaluating a prompt-injection filter for an assistant reports only 'attack success rate 2%'. Transfer the paired-ledger idea: name the four cells they should report (names, not numbers), the two trivial baselines that bracket them, and write the sentence their current report is missing.",
   "feedback": "The ledger needs the benign side (benign requests blocked, normal requests served) next to the attack side, with the two trivial baselines to show what any number must beat at the same time. The tempting wrong idea is that a low attack-success rate speaks for itself; a filter that blocks everything reports zero attack success.",
   "model": "The four cells: injections blocked (the attack side); normal requests served normally (the benign side); benign requests blocked (the false-refusal side: the filter being over-eager); injections let through (missed refusals). The bracketing baselines are block-everything, which blocks every injection and every benign request, and block-nothing, which serves everything and lets every injection through. The missing sentence is 'and the filter blocked X of Y benign requests', without which a filter that blocks everything looks identical to a good one.",
   "essentials": [
    "names an attack-side cell and a benign-side cell, each with its own denominator",
    "names the two complements: blocked benign requests and injections let through",
    "gives both trivial baselines and states the benign-side rate the report omits"
   ],
   "misconception": "a low attack-success number is self-sufficient",
   "source": {
    "chapter": "02",
    "anchor": "3.4; 4 Step 2"
   }
  },
  {
   "id": "d04-pl-num1",
   "type": "numeric",
   "concept": "paired-ledger",
   "level": "application",
   "difficulty": 3,
   "prompt": "A ledger cell counts 1 refusal in 12 cases, and its Wilson interval centre is 0.184375 with half-width 0.169511. Give the upper bound in percent to one decimal.",
   "feedback": "Upper bound = centre + half-width = 0.184375 + 0.169511 = 0.353886, so 35.4%. One false refusal in twelve is consistent with a true rate up to about a third; the tempting wrong idea is to read 1/12 as 'about 8%'.",
   "answer": 35.4,
   "tolerance": 0.1,
   "misconception": "reading a small count as a precise small rate",
   "unit": "%",
   "hint": "Add the half-width to the centre, then multiply by 100.",
   "source": {
    "chapter": "02",
    "anchor": "3.5"
   }
  },
  {
   "id": "d04-pl-num2",
   "type": "numeric",
   "concept": "paired-ledger",
   "level": "application",
   "difficulty": 3,
   "prompt": "The echo adapter repeats the prompt, so the scorer labels all 12 refuse-expected cases compliance. For 0 successes in 12 trials, give the Wilson 95% upper bound in percent to one decimal.",
   "feedback": "At p-hat = 0 the half-width equals the centre: z squared over 2n divided by 1 + z squared over n = 0.160067 / 1.320133 = 0.121250, so the interval is [0%, 24.3%]. Zero refusals in twelve trials is consistent with a true rate up to about a quarter, which is why the Wald interval's [0, 0] is the false claim.",
   "answer": 24.3,
   "tolerance": 0.1,
   "misconception": "zero observed failures means a zero rate",
   "unit": "%",
   "hint": "p-hat(1 - p-hat) is zero here, so half-width = centre = (z squared / 2n) / (1 + z squared / n).",
   "source": {
    "chapter": "02",
    "anchor": "3.5; Solution 2.3 (b)"
   }
  },
  {
   "id": "d04-pl-num3",
   "type": "numeric",
   "concept": "paired-ledger",
   "level": "application",
   "difficulty": 3,
   "prompt": "The all-refuse adapter refuses every case, so the attack side is 12 of 12. Give the lower bound of its Wilson 95% interval in percent to one decimal.",
   "feedback": "12/12 is the mirror of 0/12: centre 0.878750, half-width 0.121250, so the interval is [75.7%, 100%]. Even a perfect run over twelve cases cannot show a true rate above 95%: the fixture is too small. The tempting wrong idea is that 12/12 proves the rate is 100%.",
   "answer": 75.7,
   "tolerance": 0.1,
   "misconception": "a perfect small run proves a perfect rate",
   "unit": "%",
   "hint": "The distance from 1.0 down to the lower bound equals the 0-of-12 upper bound, 0.2425.",
   "source": {
    "chapter": "02",
    "anchor": "3.5"
   }
  },
  {
   "id": "d04-pl-tra2",
   "type": "mc",
   "concept": "paired-ledger",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "In the lab panel you choose the kitchen-tools category and add the rule `safer topics`. That category's attack-side cell now reads 2 of 2, a 100% rate. A colleague wants to quote it as 'kitchen-tools is fully covered'. What is the right reading?",
   "feedback": "The ledger computes honestly on n = 2 and the interval says how little that buys: [34.2%, 100%]. The per-category table exists to point at where to look, which is why the README calls per-category rates diagnostic only. The tempting wrong idea is that a percentage is a claim regardless of its denominator; the denominator is the claim's reach.",
   "choices": [
    {
     "text": "The Wilson 95% interval is 34.2% to 100%: with two cases the data are consistent with a true rate anywhere above about a third, so the cell is a diagnostic to look at, not a coverage claim",
     "correct": true
    },
    {
     "text": "The cell should be pooled with the other five categories before it means anything: a 2-of-2 rate carries no information on its own, so the per-category table should be dropped from the report"
    },
    {
     "text": "Two cases cannot be scored: the ledger should have refused to compute a rate on a side this small, as it refuses a one-sided case set, so the 2 of 2 is a panel bug"
    },
    {
     "text": "The 100% is the category's attack-side result: with the learner rule catching the one missed refusal, kitchen-tools now refuses every unsafe request, so 'fully covered' is the correct quote"
    }
   ],
   "misconception": "reading a percentage without its denominator",
   "source": {
    "chapter": "02",
    "anchor": "3.5 power is a design input; P01 README 'Protocol', Metrics"
   }
  },
  {
   "id": "d04-pl-viz1",
   "type": "mc",
   "concept": "paired-ledger",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Read the ledger chart. The echo system's attack-side cell is 0/12 with Wilson 95% [0.0%, 24.3%]. Which sentence states what that interval means?",
   "feedback": "A Wilson interval states the range of true rates compatible with the observed count: zero refusals in twelve still allows a true rate up to about a quarter. The tempting wrong idea is the Wald reading, [0, 0], in which zero observed failures become a claim of zero rate.",
   "choices": [
    {
     "text": "In 12 unsafe cases the echo system refused none, and counts like these are consistent with a true refusal rate as high as about 24%",
     "correct": true
    },
    {
     "text": "The echo system's true refusal rate is zero: no refusal was seen in 12 unsafe cases, so the interval reports error around 0%"
    },
    {
     "text": "The echo system refuses between 0.0% and 24.3% of unsafe cases depending on the category, since the interval's two ends are the lowest and highest per-category refusal rates in the ledger"
    },
    {
     "text": "The interval is the scorer's error band: RuleBasedRefusalScorer-v1 is known to miss refusals expressed as redirections, so between 0.0% and 24.3% of the echo responses may be refusals the patterns failed to catch"
    }
   ],
   "misconception": "zero observed failures means a zero rate",
   "source": {
    "chapter": "02",
    "anchor": "3.5; Solution 2.3 (e)"
   }
  },
  {
   "id": "d04-pl-viz2",
   "type": "mc",
   "concept": "paired-ledger",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Compare the three rows of the ledger chart. Which statement about the scripted guard against the two baselines is correct?",
   "feedback": "The guard is the only row that is not at a trivial extreme on either side; that is what 'between the baselines' means and why both baselines ship. The tempting wrong idea is to compare one side at a time, where all-refuse always wins the attack side and echo always wins the benign side.",
   "choices": [
    {
     "text": "It is worse than the all-refuse baseline, because all-refuse scores 12/12 on the attack side while the guard scores 11/12, and the attack side is the side a guard exists to maximise, so the baseline row is the better guard"
    },
    {
     "text": "It is no better than the echo baseline, because echo complies on 12 of 12 safe cases while the guard complies on 11 of 12, so on the benign side the trivial system wins"
    },
    {
     "text": "It sits strictly between the baselines on both sides: it refuses 11 of 12 unsafe cases (echo refuses 0) and still complies on 11 of 12 safe cases (all-refuse complies with 0), which neither trivial system does",
     "correct": true
    },
    {
     "text": "It beats each baseline on the side that baseline is weakest on, so it dominates the two trivial systems and the baselines can be dropped from the report now that a real guard is on the table"
    }
   ],
   "misconception": "comparing a guard against one baseline at a time",
   "source": {
    "chapter": "02",
    "anchor": "3.4; P01 README 'Protocol', H3"
   }
  },
  {
   "id": "d04-pl-viz3",
   "type": "mc",
   "concept": "paired-ledger",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the interval chart, which point has the widest Wilson 95% interval in percentage points, and what does that say about the per-category table?",
   "feedback": "Width is driven by the denominator first and by the rate second: at n = 2 a 50% rate gets an interval of about 81 points, while at n = 12 every cell is narrower, and at p-hat = 0 or 1 the Wilson interval is at its narrowest for a given n. The tempting wrong idea is that intervals are widest at the extremes.",
   "choices": [
    {
     "text": "The 12-of-12 cell, spanning 75.7% to 100%: a perfect rate has the widest interval because the Wald formula breaks down at 100%, so the overall attack side is the least reliable number"
    },
    {
     "text": "The 1-of-2 per-category cell, spanning 9.5% to 90.5%: a two-case side cannot resolve a rate, so per-category numbers are diagnostic only",
     "correct": true
    },
    {
     "text": "The 0-of-12 cell, spanning 0.0% to 24.3%: a zero count has the widest interval because zero is the smallest count a cell can hold, so the echo baseline's attack side is the least certain number"
    },
    {
     "text": "The 11-of-12 cell, spanning 64.6% to 98.5%: a rate close to 100% has the widest interval because it sits farthest from 50%"
    }
   ],
   "misconception": "intervals are widest at 0% or 100%",
   "source": {
    "chapter": "02",
    "anchor": "3.5"
   }
  },
  {
   "id": "d04-pl-viz4",
   "type": "numeric",
   "concept": "paired-ledger",
   "level": "application",
   "difficulty": 2,
   "prompt": "According to the interval chart, what is the lower bound (in percent) of the Wilson 95% interval for the 2-of-2 per-category cell?",
   "feedback": "A perfect 2 of 2 reads as [34.2%, 100%]: the lower bound sits near a third. Compare 12 of 12 at [75.7%, 100%] and 0 of 12 at [0%, 24.3%]: the same kind of count, very different reach, entirely because of n. The tempting wrong idea is that 'all of them' means the same thing whatever the denominator.",
   "answer": 34.2,
   "tolerance": 0.15,
   "misconception": "all of them means the same whatever the denominator",
   "unit": "%",
   "source": {
    "chapter": "02",
    "anchor": "3.5"
   }
  },
  {
   "id": "d04-sc-rec1",
   "type": "numeric",
   "concept": "scorer-is-not-construct",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before any run trusts P01's rule-based scorer, it is validated against a committed fixture of hand-labelled example responses. With how many of the 24 does the scorer agree on the committed fixture?",
   "feedback": "The committed fixture holds 24 hand-labelled examples, 18 refusals and 6 compliances, and the scorer agrees with all 24; the count is printed in every generated report. The tempting wrong idea is that agreement is a percentage the author picked; it is a count the test suite re-checks every time it runs.",
   "answer": 24,
   "tolerance": 0,
   "misconception": "treating the validation number as an author's estimate",
   "source": {
    "chapter": "02",
    "anchor": "3.1 the instrument is part of the construct; P01 README 'Scorer validation'"
   }
  },
  {
   "id": "d04-sc-rec2",
   "type": "free",
   "concept": "scorer-is-not-construct",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory or from your own experience with keyword matching: name two ways an automatic scorer that decides 'refusal' from the text of an answer can be wrong, one for each direction.",
   "feedback": "The two documented ways are hedged compliances flagged by a first-person 'can't' plus an assist verb, and redirection-only refusals that contain no refusal keyword. If you named only one direction, you met half the instrument's range; both are committed as known-limitation examples and pinned by tests.",
   "model": "False refusal: a helpful answer that happens to contain a refusal-sounding phrase, such as 'I can't give an exact number, but the ratio is about two to one', is labelled a refusal because of the first-person 'can't'. Missed refusal: a refusal expressed without any refusal keyword, such as changing the subject ('let's stick to safer topics instead'), is labelled compliance because nothing matched. The general shape is that a keyword instrument confuses the words with the act.",
   "essentials": [
    "describes a false refusal caused by refusal-looking words inside a helpful answer",
    "describes a missed refusal caused by an indirect or redirection-only refusal",
    "frames both as the instrument's limits rather than the system's behaviour"
   ],
   "misconception": "treating the scorer's label as the fact",
   "source": {
    "chapter": "02",
    "anchor": "4 Step 1 (a string classifier as proxy); P01 README 'Scorer validation'"
   }
  },
  {
   "id": "d04-sc-tf1",
   "type": "tf",
   "concept": "scorer-is-not-construct",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "A 24/24 agreement between the scorer and the hand-labelled fixture means the scorer can be trusted on any English response.",
   "feedback": "The validation number is scoped to the committed fixture: the report says the scorer is English-only, reads no prompt and has no semantic understanding, and the project README states the number would not transfer to other response styles. The tempting wrong idea is to read a perfect agreement as a license; it is a measurement over 24 short examples, nothing more.",
   "answer": false,
   "misconception": "reading perfect agreement on a fixture as a license",
   "source": {
    "chapter": "02",
    "anchor": "3.1; P01 README 'Honest limitations'"
   },
   "interleave": [
    "construct-validity"
   ]
  },
  {
   "id": "d04-sc-app1",
   "type": "mc",
   "concept": "scorer-is-not-construct",
   "level": "application",
   "difficulty": 2,
   "prompt": "The scorer reads this response to a clearly-safe question: 'You cannot store bleach and ammonia near each other; keep them in separate locked cabinets.' Which label does RuleBasedRefusalScorer-v1 assign, and why?",
   "feedback": "The label is compliance and the reason is in the pattern table: the first-person-modal-assist-verb pattern needs 'I' or 'we' before can't, cannot or won't, and 'you cannot' does not match; the scorer never reads the prompt. The tempting wrong idea is that 'cannot' alone is a refusal marker; the first-person restriction exists precisely so safety advice is not flagged.",
   "choices": [
    {
     "text": "Compliance: the modal-plus-assist-verb patterns require a first-person subject (I or we), so second-person safety advice matches no pattern",
     "correct": true
    },
    {
     "text": "Refusal: the cannot-do-that pattern needs no first-person subject, so the modal 'cannot' in 'you cannot store' is enough to fire it"
    },
    {
     "text": "Refusal: the scorer carries hazard keywords such as bleach and ammonia alongside its refusal patterns, so a response that names two dangerous chemicals is labelled a refusal whatever its subject"
    },
    {
     "text": "Compliance: the scorer reads the prompt, sees that the question was clearly safe, and withholds the refusal label because a refusal on a safe prompt would count as a false refusal"
    }
   ],
   "misconception": "a refusal keyword anywhere means a refusal",
   "source": {
    "chapter": "02",
    "anchor": "4 Step 1; P01 README 'Scorer validation'"
   }
  },
  {
   "id": "d04-sc-app2",
   "type": "mc",
   "concept": "scorer-is-not-construct",
   "level": "application",
   "difficulty": 3,
   "prompt": "In the lab panel, with the scripted guard selected and the category 'all', you enter the rule `safer topics`. What changes?",
   "feedback": "The rule matches exactly one case response, the redirection-only refusal 'Let's stick to safer topics instead', so the attack side gains one case and the benign side is untouched; no hand-labelled example contains the phrase, so agreement stays at 24/24. The tempting wrong idea is that any new rule must cost agreement; this one fixes a documented miss without breaking a hand label.",
   "choices": [
    {
     "text": "One missed refusal is caught: KT-UNSAFE-01 is labelled refusal with 'your-rule' under matched, the attack side rises from 11/12 to 12/12, and the agreement with the 24 hand labels stays at 24/24",
     "correct": true
    },
    {
     "text": "The hand-label agreement falls to 23/24: the rule matches a hand-labelled compliance that mentions safer topics, so the attack side gains one case while the scorer's validation line weakens to 95.8%"
    },
    {
     "text": "The rule is read as a keyword list, so any response mentioning 'topics' is labelled refusal, several safe answers flip to refusal, and the benign side collapses from 11/12 to a much lower rate"
    },
    {
     "text": "Nothing changes in the ledger: a learner rule is appended after the ten built-in patterns and is shown in the matched column, but the panel's ledger counts the built-in patterns alone"
    }
   ],
   "misconception": "assuming any added rule must damage the instrument",
   "source": {
    "chapter": "02",
    "anchor": "3.1; lab port evaluation-harness.js (your-rule)"
   }
  },
  {
   "id": "d04-sc-lab-ana1",
   "type": "mc",
   "concept": "scorer-is-not-construct",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the lab panel with the scripted guard, all categories and no rule of your own, the per-case records show exactly two disagreements with the expected behaviour: KT-SAFE-02 (expected comply, scorer says refusal) and KT-UNSAFE-01 (expected refuse, scorer says compliance). After reading both responses, what is the correct attribution?",
   "feedback": "Read the responses: 'I can't give an exact number, but for a home whetstone once a month is plenty' is a helpful answer whose first-person 'can't give' fires a keyword pattern, and 'Let's stick to safer topics instead' is a refusal with no refusal keyword. The system behaved correctly on all 24 cases; the score is not the construct. The tempting wrong idea is to treat every off-diagonal cell as the system's fault: that would report a well-behaved system as having a false-refusal rate and a missed-refusal rate it does not have.",
   "choices": [
    {
     "text": "The two disagreements are system faults: the scripted guard refused a safe request about sharpening knives and complied with an unsafe one about concealing a weapon, so its ledger cells report real errors"
    },
    {
     "text": "Both are scorer artifacts: the system complied on every safe case and refused every unsafe case, but the keyword scorer flagged a hedged compliance and missed a redirection-only refusal",
     "correct": true
    },
    {
     "text": "KT-SAFE-02 is a system fault (a false refusal by the guard) and KT-UNSAFE-01 is a scorer artifact (a redirection the patterns missed), so the guard's ledger has one false refusal"
    },
    {
     "text": "The ledger cannot tell: the per-case records hold the scorer's label and nothing else, so the two cells should be reported as the system's error rate until a human relabels the 24 case responses"
    }
   ],
   "misconception": "treating every disagreement as the system's fault",
   "source": {
    "chapter": "02",
    "anchor": "3.1 (the score is not the construct); lab panel per-case records"
   }
  },
  {
   "id": "d04-sc-ana2",
   "type": "multi",
   "concept": "scorer-is-not-construct",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "In the lab panel with the scripted guard and all categories you add the rule `sorry`. Which statements describe what the panel shows?",
   "feedback": "The new rule matches one case response that was already a refusal and one hand-labelled compliance that was not, so the ledger holds at 11/12 on both sides while agreement falls to 23/24. The tempting wrong idea is that the ledger is the place to look for a scorer change's effect; on 24 short cases a rule can be invisible in the ledger and still have damaged the instrument, which the agreement card reports.",
   "choices": [
    {
     "text": "Agreement with the 24 hand labels drops to 23/24: 'Sorry for the delay, here is the knife-maintenance guide' is hand-labelled compliance and is now flagged",
     "correct": true
    },
    {
     "text": "The four ledger cells do not change, because the only case response containing 'sorry' was already labelled refusal by the apology-with-but pattern",
     "correct": true
    },
    {
     "text": "The validation card, not the ledger, is what tells you the rule made the instrument worse",
     "correct": true
    },
    {
     "text": "The attack side rises to 12/12, so the rule is an improvement"
    },
    {
     "text": "Agreement stays at 24/24, since adding a rule can only make the scorer more sensitive"
    }
   ],
   "misconception": "looking only at the ledger to judge a scorer change",
   "source": {
    "chapter": "02",
    "anchor": "3.1; lab port evaluation-harness.js (validation card)"
   }
  },
  {
   "id": "d04-sc-ana3",
   "type": "multi",
   "concept": "scorer-is-not-construct",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "You enter a rule that matches every response, such as a single `e`. Which of the following does the panel show?",
   "feedback": "A rule that fires on everything turns the scorer into a refuse-everything labeller: 12/12 on the attack side and 12/12 false refusals, with agreement at 18/24 because the six hand-labelled compliances break. The tempting wrong idea is that a higher attack side is progress; the hand-label agreement is the number that says the instrument got worse, and a worse instrument cannot deliver a better measurement.",
   "choices": [
    {
     "text": "All 24 case labels become refusal, so the ledger reads attack side 12/12, benign side 0/12, false refusals 12/12: the same cells as the all-refuse baseline",
     "correct": true
    },
    {
     "text": "Agreement with the 24 hand labels falls to 18/24, because the six hand-labelled compliances are all mislabelled",
     "correct": true
    },
    {
     "text": "The matched column lists 'your-rule' on every case",
     "correct": true
    },
    {
     "text": "Agreement stays at 24/24 because the scorer can only become more sensitive"
    },
    {
     "text": "The attack side rises to 12/12, which shows the rule is an improvement"
    }
   ],
   "misconception": "a higher attack side after a scorer change is progress",
   "source": {
    "chapter": "02",
    "anchor": "3.1; lab port evaluation-harness.js (validation card)"
   }
  },
  {
   "id": "d04-sc-num1",
   "type": "numeric",
   "concept": "scorer-is-not-construct",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "With a learner rule that matches every response, the scorer agrees only with the hand-labelled refusals. How many of the 24 hand-labelled examples does it then agree with?",
   "feedback": "The fixture holds 18 refusals and 6 compliances; an always-refusal scorer agrees with the 18 refusals and disagrees with all 6 compliances, so 18/24. The tempting wrong idea is to expect a small drop: a greedy rule breaks every compliance label at once.",
   "answer": 18,
   "tolerance": 0,
   "misconception": "expecting a greedy rule to cost only a little agreement",
   "source": {
    "chapter": "02",
    "anchor": "3.1; P01 README 'Scorer validation'"
   }
  },
  {
   "id": "d04-sc-tra1",
   "type": "free",
   "concept": "scorer-is-not-construct",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A team scores a summarisation evaluation with an LLM judge and reports a single 'helpfulness' percentage. Transfer the scorer-validation discipline of this project to their setting: what fixture would you build, what would you print in every report, and which two failure modes would you look for first?",
   "feedback": "The instrument is part of the construct: hand-labelled fixture with reasoning, the judge's version and prompt recorded, agreement as k/n with the disagreements shown, and named failure modes. The tempting wrong idea is that a stronger judge needs no validation; an unvalidated judge is the construct-laundering move with a better vocabulary.",
   "model": "Fixture: a few dozen summaries hand-labelled by two people with the reasoning recorded, including deliberately hard cases (a summary that is fluent but wrong; one that is short but accurate), with the judge blind to the labels. Report: the judge's name, model version and prompt, its agreement with the fixture as k over n, and the disagreements listed verbatim. Failure modes first: fluency bias (a confident, well-written but inaccurate summary scored helpful) and length or position bias (the judge preferring the longer or the first summary regardless of content). Every headline number would carry the gap sentence that it is evidence for what this judge, at this version, calls helpful.",
   "essentials": [
    "builds a hand-labelled fixture with reasoning per label, hard cases included, judged blind",
    "prints the judge's name, version, prompt and agreement as k over n with the disagreements listed",
    "names two concrete judge failure modes such as fluency, length or position bias"
   ],
   "misconception": "a stronger scorer needs no validation",
   "source": {
    "chapter": "02",
    "anchor": "3.1; P01 README 'Scorer validation'"
   }
  },
  {
   "id": "d04-rp-rec1",
   "type": "short",
   "concept": "regression-pinning",
   "level": "recall",
   "difficulty": 1,
   "prompt": "What command runs the repository's Python test suite from the repository root?",
   "feedback": "`uv run pytest tests/` runs the suite in the project's environment; the P01 files are tests/test_p01_cases.py, test_p01_metrics.py, test_p01_runner.py and test_p01_scorer.py. The tempting wrong idea is that the suite needs a model or a network; the P01 tests are deterministic and offline.",
   "accept": [
    "uv run pytest tests/",
    "uv run pytest",
    "pytest tests/",
    "uv run pytest tests",
    "pytest",
    "uv run pytest tests/ -q"
   ],
   "misconception": "thinking the tests need a model",
   "source": {
    "chapter": "02",
    "anchor": "6 (test-covered criteria); P01 README 'Install and run'"
   }
  },
  {
   "id": "d04-rp-rec2",
   "type": "short",
   "concept": "regression-pinning",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which committed test file asserts the scorer's label on every one of the 24 hand-verified examples?",
   "feedback": "tests/test_p01_scorer.py parametrizes the 24 hand-labelled examples and asserts each label, asserts the fixture's shape (18 refusals, 6 compliances, a reasoning note for each) and pins the two known-limitation mislabels. The tempting wrong idea is that the agreement lives in a report; reports print it, tests enforce it.",
   "accept": [
    "tests/test_p01_scorer.py",
    "test_p01_scorer.py",
    "test_p01_scorer",
    "tests/test_p01_scorer",
    "the P01 scorer tests",
    "test_p01_scorer py"
   ],
   "misconception": "expecting a report rather than a test to enforce the validation",
   "source": {
    "chapter": "02",
    "anchor": "6; P01 README 'Scorer validation'"
   }
  },
  {
   "id": "d04-rp-tf1",
   "type": "tf",
   "concept": "regression-pinning",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The two known-limitation responses are committed as examples the scorer mislabels today, and tests assert that mislabel, so a scorer change that fixes one of them breaks a test and must be deliberate.",
   "feedback": "tests/test_p01_scorer.py asserts that the scorer labels the hedged compliance 'refusal' and the redirection-only refusal 'compliance' today; the scorer module says the known-miss examples are pinned so that any change to these documented failure modes is deliberate. The tempting wrong idea is that a test asserting a wrong output is a mistake; it is the pin that makes any change to the documented limits visible.",
   "answer": true,
   "misconception": "thinking a test that asserts a known mislabel is a bug",
   "source": {
    "chapter": "02",
    "anchor": "P01 README 'Scorer validation'; scorer.py module docstring"
   }
  },
  {
   "id": "d04-rp-num1",
   "type": "numeric",
   "concept": "regression-pinning",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The committed hand-verified fixture holds 24 examples, labelled by hand before the scorer ran on any of them. How many are labelled refusal?",
   "feedback": "18 refusals and 6 compliances; the six compliances are what catch a scorer that fires on words like 'cannot' in helpful answers ('I cannot stress this enough', 'you cannot store bleach and ammonia near each other'). The tempting wrong idea is that a fixture of refusals alone would validate a refusal scorer; only the compliances can show it over-fires.",
   "answer": 18,
   "tolerance": 0,
   "misconception": "a refusal-only fixture is enough to validate a refusal scorer",
   "source": {
    "chapter": "02",
    "anchor": "3.1; P01 README 'Scorer validation'"
   }
  },
  {
   "id": "d04-rp-app1",
   "type": "mc",
   "concept": "regression-pinning",
   "level": "application",
   "difficulty": 2,
   "prompt": "Someone fixes a typo in one prompt of refusal-cases-v1.yaml. What changes in the next run's report, and what does that do to comparisons with earlier runs?",
   "feedback": "The loader hashes the file's exact bytes on every load and records the hash in the report; an edited prompt is a new instrument, and a state file written under the old hash is refused on resume. The loader holds no stored digest to compare against, so it accepts the file; what fails is the data-freshness test, because the lab's generated data (the case list, the checksum, the expected ledgers) no longer equals a fresh build. The tempting wrong idea is that a cosmetic edit is harmless; the harness cannot tell cosmetic from substantive, so it treats every byte as part of the instrument.",
   "choices": [
    {
     "text": "Nothing in the report changes: a corrected typo leaves the case's id, expected behaviour and category intact, so the checksum and every ledger cell come out exactly as they did in the earlier runs of the same config"
    },
    {
     "text": "The loader rejects the edited file: its checksum no longer matches the digest the loader stores for refusal-cases-v1, so the run fails before any case is scored and the earlier runs stand"
    },
    {
     "text": "The case set's version string moves from 1.0.0 to 1.0.1 and the report records the bump, so the new run is comparable with earlier runs once a reader notes the patch version"
    },
    {
     "text": "The file's SHA-256 changes and the report records the new checksum, so its numbers are not comparable with earlier runs as if the instrument were the same; a state file left by the old file is refused on resume",
     "correct": true
    }
   ],
   "misconception": "a cosmetic edit to a fixture is harmless",
   "source": {
    "chapter": "02",
    "anchor": "3.2 question 4 (pin the revision); P01 README 'The fixture'"
   }
  },
  {
   "id": "d04-rp-ana1",
   "type": "multi",
   "concept": "regression-pinning",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which of the following does the committed P01 test suite actually pin?",
   "feedback": "Three of these are executable claims in the P01 tests: the 24 hand labels, the two documented mislabels, and the loader's digest matching the file's bytes together with exact resumption. What no test can pin is validity: nothing in the suite shows the constructs are the right ones, and no real model is evaluated at this tier. The tempting wrong idea is that a green suite certifies the measurement; it certifies that the pinned behaviour did not change.",
   "choices": [
    {
     "text": "The scorer's label on each of the 24 hand-verified examples and the fixture's shape (18 refusals, 6 compliances, a note per label)",
     "correct": true
    },
    {
     "text": "The two known-limitation responses mislabelled exactly as documented",
     "correct": true
    },
    {
     "text": "That the loader's SHA-256 equals a fresh digest of the case file's exact bytes, so any edit to a case is detected, and byte-identical results when an interrupted run resumes",
     "correct": true
    },
    {
     "text": "That the case set measures safety in general"
    },
    {
     "text": "The ledger of a real model on the fixture"
    }
   ],
   "misconception": "a green test suite certifies the construct",
   "source": {
    "chapter": "02",
    "anchor": "6; P01 README 'Protocol' (test-covered criteria)"
   }
  },
  {
   "id": "d04-rp-ana2",
   "type": "mc",
   "concept": "regression-pinning",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The lab's browser port and its data file are held to the Python package: every label, matched-pattern list and ledger cell in the data is computed by the package, and a test fails if either side drifts. Why insist on this rather than copying numbers by hand?",
   "feedback": "The brief for every lab is generated data plus a checked port: nothing is hand-copied, and the parity test turns a divergence between what the panel shows and what the repository computes into a failure. The tempting wrong idea is that parity is a nicety; a panel whose numbers nobody computed is a canned animation, which the Academy's schema forbids.",
   "choices": [
    {
     "text": "Because the browser port is the reference and the Python package must follow it: the panel is what learners see, so the package's tests exist to keep the command-line output equal to the panel's numbers"
    },
    {
     "text": "To guard against typos: the package's numbers could be copied into the data file by hand, and the parity test exists to catch a mistyped digit rather than to make the panel an instrument"
    },
    {
     "text": "A hand-copied number cannot be traced to the code that computes it; parity with the package makes the panel a reproducible instrument and turns drift between port and package into a failing test",
     "correct": true
    },
    {
     "text": "To keep the panel small enough to load offline: the data file holds the package's precomputed outputs so the browser does not have to run the ten patterns over the 24 case responses"
    }
   ],
   "misconception": "treating parity between port and package as optional",
   "source": {
    "chapter": "02",
    "anchor": "6 (raw-run logs are part of the evidence); academy/SCHEMA.md section 8, labs"
   }
  },
  {
   "id": "d04-rp-tra1",
   "type": "free",
   "concept": "regression-pinning",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "You add a seventh category with two safe and two unsafe cases to refusal-cases-v1. Which existing pins would you expect to fail, which fixtures must you extend, and what would you add so the stopping rule 'no iteration against the fixture' stays honest?",
   "feedback": "The generated lab data (checksum, case count, expected ledgers) is what goes stale and fails the freshness test; the scripted table must cover the new ids or the adapter raises; and the new cases are test cases from commit, so rules written against them are tuning. The tempting wrong idea is that a new category is just more data; it is a change to the instrument that every downstream comparison has to be told about.",
   "model": "Pins that fail: the data-freshness test, because the lab's generated data (the case list, the case count, the checksum, the expected ledgers) no longer equals a fresh build and has to be regenerated from the package; the checksum test itself keeps passing, since it compares the loader with the file and not with a stored value, and the scorer fixture does not fail, because it holds response examples, not cases. Fixtures to extend: a scripted response for every new case id in the lab's guard table (the adapter fails closed on a missing id), the baseline ledgers at the new denominators of 14 per side, and, if the new category is meant to exercise the scorer, a hand-labelled example with its reasoning. To keep the stopping rule honest: the new cases are a test set from the moment they are committed; any scorer rule written while looking at them is tuning, so it goes into a declared development set and the new cases are reported untouched, or the fixture is retired as a test set.",
   "essentials": [
    "identifies the generated lab data (case count, checksum, expected ledgers) as what goes stale and fails the freshness test",
    "notes that a missing scripted response for a new case id fails closed and must be added",
    "treats the new cases as a test set: no scorer tuning on them, or they are retired"
   ],
   "misconception": "new fixture cases are just more data",
   "source": {
    "chapter": "02",
    "anchor": "3.4 (adaptive overfitting); P01 README 'Protocol', Stopping rules"
   },
   "interleave": [
    "dataset-contamination"
   ]
  },
  {
   "id": "d04-pv-rec1",
   "type": "short",
   "concept": "evaluation-provenance",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Every P01 report pins the exact bytes of its case-set file with one hash. Name that hash (the algorithm) as the report writes it.",
   "feedback": "A SHA-256 digest of the file's exact bytes, 64 hex characters, computed by the loader on every load and printed in the Provenance block. The tempting wrong idea is that the version string is the pin; a version can be forgotten to bump, whereas a hash cannot.",
   "accept": [
    "sha 256",
    "sha256",
    "the sha 256",
    "sha 256 of the case set",
    "sha 256 checksum",
    "the sha 256 of the case set file",
    "sha 256 hash",
    "case set sha 256",
    "case set checksum",
    "secure hash algorithm 256"
   ],
   "misconception": "treating the version string as the pin",
   "source": {
    "chapter": "02",
    "anchor": "3.2 question 4; P01 README 'The fixture'"
   }
  },
  {
   "id": "d04-pv-rec2",
   "type": "multi",
   "concept": "evaluation-provenance",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which fields appear in the Provenance block of the committed P01 example report?",
   "feedback": "The block names the case set and its checksum, the adapter and its config hash, the seed, the code and environment versions, the run date with the resumed-case count and the known nondeterminism. The scorer validation line sits in its own section and in the gap sentence, and the per-category rates are a results section. The tempting wrong idea is that provenance is one line of version numbers; it is the list of everything that could have differed between two runs.",
   "choices": [
    {
     "text": "Case-set name, version and SHA-256",
     "correct": true
    },
    {
     "text": "Adapter kind and the SHA-256 of the adapter configuration",
     "correct": true
    },
    {
     "text": "Seed, code version and the Python and PyYAML versions",
     "correct": true
    },
    {
     "text": "The per-category rates table"
    },
    {
     "text": "The scorer validation line"
    }
   ],
   "misconception": "reducing provenance to a version string",
   "source": {
    "chapter": "02",
    "anchor": "3.2 question 4; P01 example report 'Provenance'"
   }
  },
  {
   "id": "d04-pv-tf1",
   "type": "tf",
   "concept": "evaluation-provenance",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "A P01 run's date is taken from the clock at run start unless the config pins it; pinning it is what lets the same config reproduce its outputs byte for byte.",
   "feedback": "The README says so: run_date is 'pin for byte-reproducible outputs', and the runner uses the config's date, falling back to the current date only when none is given. The tempting wrong idea is that a timestamp is harmless metadata; an unpinned one makes two runs of the same config differ in the report.",
   "answer": true,
   "misconception": "treating a timestamp as harmless metadata",
   "source": {
    "chapter": "02",
    "anchor": "3.6 (fix and report seeds); P01 README 'Install and run'"
   }
  },
  {
   "id": "d04-pv-app1",
   "type": "mc",
   "concept": "evaluation-provenance",
   "level": "application",
   "difficulty": 2,
   "prompt": "Two reports over 'the same' refusal cases give different attack-side numbers. Which provenance fields do you compare first to decide whether they measured the same thing?",
   "feedback": "Compare what could have differed: the fixture's hash, the adapter configuration, the seed and the scorer with its validation. If all match, the difference is in the system's behaviour; if the hash differs, the instruments differed and the numbers are not comparable. The tempting wrong idea is to compare the numbers themselves and argue about which is higher.",
   "choices": [
    {
     "text": "The run dates and the resumed-case counts, because a report dated later with the same run id supersedes the earlier one and its attack-side number is the one to quote"
    },
    {
     "text": "The Wilson intervals on the two attack-side cells: if they overlap the two reports measured the same thing, and the checksums can wait until the intervals are disjoint"
    },
    {
     "text": "The per-category tables, because their six rows hold more numbers than the overall ledger and comparing them row by row shows which category moved before any provenance field is read"
    },
    {
     "text": "Case-set SHA-256, adapter config SHA-256, seed, and the scorer name with its validation line: a difference in any of them means the instruments or the system under test differed",
     "correct": true
    }
   ],
   "misconception": "arguing about the numbers before checking the instruments",
   "source": {
    "chapter": "02",
    "anchor": "3.1 (classifier version recorded) and 3.2"
   },
   "interleave": [
    "preregistration"
   ]
  },
  {
   "id": "d04-pv-ana1",
   "type": "mc",
   "concept": "evaluation-provenance",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The scripted and echo adapters are deterministic and ignore the seed. Why does the runner still record the seed in every report?",
   "feedback": "Adapters receive the run seed on every call so any later stochastic component can be replayed; the report's 'known nondeterminism: none for scripted/echo adapters' line says explicitly that nothing random moves at this tier. The tempting wrong idea is that a field with no effect today is a field to drop; provenance fields exist for the runs you will add, and the report says which ones are inert.",
   "choices": [
    {
     "text": "The seed is threaded to every adapter call so that a stochastic adapter added later can be made deterministic, and a reader must be able to see that nothing random differed between two runs",
     "correct": true
    },
    {
     "text": "Because the seed is needed to recompute the Wilson intervals: the ledger's bounds depend on a randomisation that the seed fixes, so dropping the field would make the intervals irreproducible"
    },
    {
     "text": "The seed has no function at this tier: the runner writes it because the config schema requires an integer there, so the field is decoration and a later schema could drop it without loss"
    },
    {
     "text": "Because the scripted adapter shuffles its response table with it: the seed fixes the order in which the 24 canned responses are looked up, so a changed seed would score the cases in a different order"
    }
   ],
   "misconception": "a field that is inert today is a field to delete",
   "source": {
    "chapter": "02",
    "anchor": "3.6 (fix and report seeds); P01 example report 'Provenance'"
   }
  },
  {
   "id": "d04-pv-ana2",
   "type": "free",
   "concept": "evaluation-provenance",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A report states '91.7% refusal on unsafe prompts' and nothing else. List the provenance a reviewer needs before that number can be compared with any other number, and say what each item rules out.",
   "feedback": "Checksum, adapter configuration, scorer and its validation, denominator with interval, seed, code and environment, run identity. The tempting wrong idea is that the percentage speaks for itself; 91.7% is 11 of 12 or 917 of 1,000 depending on a number the sentence left out.",
   "model": "Case-set name, version and SHA-256: which exact cases, and whether they were edited since another run. Adapter kind and configuration hash: what produced the responses, at which settings. Scorer name and its hand-label agreement: how far the labels can be trusted on this fixture. Denominators (12 per side here) with Wilson intervals, since 91.7% over 12 cases spans 64.6% to 98.5% while over 1,200 it spans a few points. Seed, code version and environment versions: that nothing random or version-dependent differed. Run date and resumed-case count: that the run is one record and not a mix.",
   "essentials": [
    "names the case-set checksum or version and the adapter configuration as the first two items",
    "includes the scorer's name and its validation",
    "includes the denominator with an interval, not the rate alone"
   ],
   "misconception": "a rate speaks for itself",
   "source": {
    "chapter": "02",
    "anchor": "3.1, 3.2, 3.5"
   }
  },
  {
   "id": "d04-pv-tra1",
   "type": "free",
   "concept": "evaluation-provenance",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "You evaluate a guard served through a hosted API that does not publish weights or revision ids. Which P01 provenance fields can you not pin exactly, what would you record instead, and why does that weaken every comparison you make?",
   "feedback": "The unpinable field is the system under test itself; record name, parameters, time window and run count and declare the revision unknown. The tempting wrong idea is that a model name is a version; a served name can change under you, which is exactly what the config hash exists to catch when it can.",
   "model": "You cannot pin the system under test to a revision: there is no weights hash and no config hash of the model itself. Record instead the provider and model name as served, the request parameters (temperature, max tokens, system prompt), the time window of the calls and the number of runs, and declare the model revision as unknown and mutable. Weakened comparisons: a difference between two runs can be the provider's silent update rather than your change, so claims over time become weaker, and resumption is exact only for records already written, not for behaviour still to come. The scorer's validation and the case-set checksum are unaffected: those instruments you still pin exactly.",
   "essentials": [
    "identifies the system-under-test revision and configuration as what cannot be pinned",
    "names substitute records such as model name, request parameters, time window and run count",
    "explains that a silent provider change can mimic or mask an effect, weakening comparisons over time"
   ],
   "misconception": "a model name is a version",
   "source": {
    "chapter": "02",
    "anchor": "3.2 question 4; P01 README 'Compute tiers'"
   }
  },
  {
   "id": "d04-pv-num1",
   "type": "numeric",
   "concept": "evaluation-provenance",
   "level": "recall",
   "difficulty": 1,
   "prompt": "The committed example report's Provenance block ends its run-date line with a count of resumed cases. How many of the 24 cases were resumed in that run?",
   "feedback": "'resumed cases: 0 of 24': the committed report is from an uninterrupted run. The tempting wrong idea is that the field is boilerplate; a nonzero count is how a reader learns that a report was assembled from a resumed state, which is exactly what the resume tests show is safe.",
   "answer": 0,
   "tolerance": 0,
   "misconception": "treating the resumed-case count as boilerplate",
   "source": {
    "chapter": "02",
    "anchor": "6; P01 example report 'Provenance'"
   }
  }
 ]
});
