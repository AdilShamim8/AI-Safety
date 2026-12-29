ACADEMY_DEFINE("diagnostic", {
 "schema": 1,
 "title": "Prerequisite diagnostic",
 "intro": "Five short tasks, one per prerequisite skill: ML mechanics, experiment hygiene, MDPs and proxy rewards, trust boundaries, and causal claims. Each task asks five items, chosen adaptively: a correct answer brings a harder one, a wrong one an easier one, and no item is asked twice. There are no hints and no answers shown before you try; this is a measurement of what you can already do, and getting items wrong costs nothing. At the end you get a profile with a Wilson interval per task, the refreshers (R1 to R6) the results point to, and mode advice that is advice only: your mode is never switched for you.",
 "scope": "A short probe of five prerequisite skills, nothing more: it is not a placement exam, it does not measure AI-safety knowledge, and five items per task cannot measure precisely (the intervals on the report say how loosely).",
 "domains": [
  {
   "id": "A",
   "name": "ML mechanics",
   "summary": "The softmax cross-entropy gradient, the shape of the residual stream and attention patterns at a forward hook, and why raw activations are hard to read.",
   "task": "../prerequisites/diagnostic.md#task-a",
   "refresher": "R1",
   "refreshers": [
    "R1",
    "R2"
   ],
   "advice": "If this task was shaky: run R1 (math) and R2 (PyTorch and transformers) before the training-objective and interpretability days; Chapter 04 mechanics assume them.",
   "items": [
    "diag-a-01",
    "diag-a-02",
    "diag-a-03",
    "diag-a-04",
    "diag-a-05",
    "diag-a-06",
    "diag-a-07",
    "diag-a-08"
   ]
  },
  {
   "id": "B",
   "name": "Experiment hygiene",
   "summary": "Why tuning on the test set is adaptive overfitting, what a clean evaluation looks like, and how to report a rate with its denominator and a Wilson interval.",
   "task": "../prerequisites/diagnostic.md#task-b",
   "refresher": "R3",
   "refreshers": [
    "R3"
   ],
   "advice": "If you missed the tuning-on-test point: run R3 before the evaluation-science day. It is the single most load-bearing habit in the course.",
   "items": [
    "diag-b-01",
    "diag-b-02",
    "diag-b-03",
    "diag-b-04",
    "diag-b-05",
    "diag-b-06",
    "diag-b-07",
    "diag-b-08"
   ]
  },
  {
   "id": "C",
   "name": "MDPs and proxy rewards",
   "summary": "Writing the MDP tuple and its assumptions, spotting the proxy reward, and naming a failure policy the proxy invites and the log evidence that reveals it.",
   "task": "../prerequisites/diagnostic.md#task-c",
   "refresher": "R4",
   "refreshers": [
    "R4"
   ],
   "advice": "If you could not write the tuple: run R4 before the specification and preference-learning days. Partial passes here are normal for security engineers.",
   "items": [
    "diag-c-01",
    "diag-c-02",
    "diag-c-03",
    "diag-c-04",
    "diag-c-05",
    "diag-c-06",
    "diag-c-07",
    "diag-c-08"
   ]
  },
  {
   "id": "D",
   "name": "Trust boundaries",
   "summary": "Attacker-controlled versus attacker-influenced inputs, why a system prompt is not a boundary, and where an enforceable control lives.",
   "task": "../prerequisites/diagnostic.md#task-d",
   "refresher": "R5",
   "refreshers": [
    "R5"
   ],
   "advice": "If you treated the system prompt as a control: run R5 before the application-security and agent-security days. This misconception is common among ML engineers.",
   "items": [
    "diag-d-01",
    "diag-d-02",
    "diag-d-03",
    "diag-d-04",
    "diag-d-05",
    "diag-d-06",
    "diag-d-07",
    "diag-d-08"
   ]
  },
  {
   "id": "E",
   "name": "Causal claims",
   "summary": "Confounders and artifacts behind an improvement claim, designs that strengthen it, and why the unit of analysis matters for uncertainty.",
   "task": "../prerequisites/diagnostic.md#task-e",
   "refresher": "R6",
   "refreshers": [
    "R6"
   ],
   "advice": "If you gave only 'correlation is not causation': run R6 before the distribution-shift and sociotechnical days, and before any project's error analysis.",
   "items": [
    "diag-e-01",
    "diag-e-02",
    "diag-e-03",
    "diag-e-04",
    "diag-e-05",
    "diag-e-06",
    "diag-e-07",
    "diag-e-08"
   ]
  }
 ],
 "stages": [
  {
   "id": "probe",
   "items": 2,
   "advanceIf": 1
  },
  {
   "id": "core",
   "items": 3
  }
 ],
 "thresholds": {
  "secure": 0.8,
  "shaky": 0.5
 },
 "modeAdvice": {
  "secure": "Every task reads secure on this probe. Standard mode is a reasonable start, but the probe is short: if a day leans on a task you found hard, drop to Essential for that day or run its refresher just in case. The choice is yours.",
  "shaky": "At least one task reads shaky. Consider Essential mode for the days that lean on that task while you run its refresher, then move up; the mode changes depth and workload, never the label of competence, and nothing is switched for you.",
  "refresher": "At least one task points to a refresher. Run that refresher before the days that lean on it, and consider Essential mode until it is done; you set the mode yourself, and the mode never changes what your report says about competence."
 },
 "report": {
  "title": "Personalized learning profile and baseline skills report"
 },
 "refresherHref": "../prerequisites/targeted-refreshers.md"
});
