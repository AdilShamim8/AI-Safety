ACADEMY_DEFINE("bank.day-30", {
 "schema": 1,
 "day": "day-30",
 "items": [
  {
   "id": "d30-retr-01",
   "type": "numeric",
   "concept": "how-the-academy-works",
   "level": "recall",
   "difficulty": 1,
   "prompt": "From memory, about the Academy's own review schedule: the default spaced-review ladder has five intervals in days, each measured from the learner's actual review time. Give the third rung's interval as a plain number of days.",
   "answer": 7,
   "tolerance": 0,
   "feedback": "The default ladder spaces successive successful reviews 1, 3, 7, 14 and 30 days apart, each measured from the learner's own review time, so the third rung waits 7 days. The tempting wrong idea is that the table is an optimum fixed by the literature; PEDAGOGY.md calls it a configurable default, because the best interval depends jointly on how long you want to retain, and the evidence is not specific to this material.",
   "source": {
    "chapter": "01",
    "anchor": "Day 01 lesson, how-the-academy-works block (the review ladder); PEDAGOGY.md section 3",
    "href": "../academy/PEDAGOGY.md"
   },
   "misconception": "the 1/3/7/14/30 table as a scientific optimum"
  },
  {
   "id": "d30-retr-02",
   "type": "short",
   "concept": "dataset-contamination",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: Ch.02 calls contamination's 'active sibling' the process in which the field iterates against a fixed test set until the benchmark measures benchmark-specific skill. Give the two-word name.",
   "accept": [
    "adaptive overfitting",
    "adaptive overfitting of the benchmark",
    "benchmark overfitting",
    "adaptive benchmark overfitting",
    "the adaptive overfitting"
   ],
   "feedback": "Adaptive overfitting is contamination's active sibling: the field iterates against a fixed test set until the benchmark measures benchmark-specific skill, whereas contamination is evaluation items leaking into training corpora. Standardizing a protocol, as HarmBench did, helps comparability but does not remove adaptivity; it concentrates it. The tempting wrong idea is that contamination is only a property of one model's training data; the adaptive kind belongs to the whole field.",
   "source": {
    "chapter": "02",
    "anchor": "3.4 Contamination and adaptive overfitting"
   },
   "misconception": "contamination as a single-team, one-time event"
  },
  {
   "id": "d30-retr-03",
   "type": "numeric",
   "concept": "counterexample-analysis",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: Ch.03's audit pattern (probe, sweep, shift, ledger, gate, report the region) sweeps optimization pressure as a ladder of best-of-n selection widths. Give the widest rung of that ladder as a plain number.",
   "answer": 32,
   "tolerance": 0,
   "feedback": "The audit pattern sweeps a pressure ladder of best-of-n selection widths, alpha = 1, 2, 4, 8, 16 and 32, so the curve is the result rather than a point and the widest rung draws 32 candidates. The tempting wrong idea is to measure at the pressure the team intends to ship: Ch.03's Goodhart effect is a non-monotonicity in pressure, visible only when the whole ladder is walked against a shift arm and a control.",
   "source": {
    "chapter": "03",
    "anchor": "3.7 The audit pattern (sweep); 4 Step 4"
   },
   "misconception": "a single measurement at the shipping pressure"
  },
  {
   "id": "d30-retr-04",
   "type": "numeric",
   "concept": "debate",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory, the debate paper's MNIST experiment: with 4 visible pixels the judge-analogue's accuracy rises from 48.2% alone to 85.2% with debating agents. Give the absolute gain in percentage points, to one decimal (a plain number).",
   "answer": 37,
   "tolerance": 0.05,
   "feedback": "The debate paper's MNIST proof of concept lifts the judge-analogue's accuracy from 48.2% to 85.2% with 4 visible pixels, an absolute gain of 37.0 percentage points (and from 59.4% to 88.9%, or 29.5 points, with 6 pixels): the judge's error rate fell from 51.8% to 14.8%. The result is a large effect on a small toy with a classifier standing in for the human judge, and the load-bearing assumption is that truth wins arguments in front of this judge; a judge persuaded by rhetoric or fabricated citations flips the advantage. The tempting wrong idea is to read the PSPACE framing as a deployment guarantee; it holds only under optimal play.",
   "source": {
    "chapter": "05",
    "anchor": "3.3 Debate"
   },
   "misconception": "the PSPACE framing as a deployment guarantee"
  },
  {
   "id": "d30-retr-05",
   "type": "short",
   "concept": "evidence-ladder",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: Ch.07 says every rung below the deployment rung inherits one ______ (for example, that countermeasure results transfer from the built strain to organic deception). Give the missing word.",
   "accept": [
    "assumption",
    "an assumption",
    "assumptions",
    "inherited assumption",
    "one assumption",
    "the assumption"
   ],
   "feedback": "Each rung below the deployment rung inherits one assumption: for a model organism, that countermeasure conclusions transfer from the built strain to organic deception of similar shape; for a conditioned demonstration, that the elicited behaviour reflects a capacity that would operate with weaker scaffolding; for an instructed one, that prompted behaviour models uninstructed incentives. The register holds no organic evidence, so every lower rung's number is conditioned on its assumption. The tempting wrong idea is to treat a built or elicited demonstration as a frequency in the wild.",
   "source": {
    "chapter": "07",
    "anchor": "3.2 Three kinds of evidence, and one that is missing"
   },
   "misconception": "a built or elicited demonstration as a wild frequency"
  },
  {
   "id": "d30-retr-06",
   "type": "short",
   "concept": "attacker-knowledge",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: Ch.12's attacker-knowledge axis has four levels from weakest to strongest: black-box with decisions only, black-box with scores, and two more. Name the third level, where the attacker knows the architecture and training procedure but not the weights (one hyphenated word).",
   "accept": [
    "gray box",
    "grey box",
    "graybox",
    "greybox",
    "gray",
    "grey",
    "the gray box",
    "the grey box",
    "gray box knowledge",
    "grey box knowledge"
   ],
   "feedback": "Knowledge, weakest to strongest, runs black-box with decisions only, black-box with scores, gray-box, white-box; gray-box is the third level, where the attacker knows the architecture and training procedure but not the weights, which is where transfer attacks live. The tempting wrong idea is a threat model that names neither the knowledge level nor the phase: a backdoor claim must say who trained the model, an extraction claim what the API returns, and a threat model without those cells is a mood.",
   "source": {
    "chapter": "12",
    "anchor": "3.1 The attacker-knowledge grid: knowledge x phase"
   },
   "misconception": "a threat model with no knowledge level or phase"
  },
  {
   "id": "d30-retr-08",
   "type": "short",
   "concept": "shift-taxonomy",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: Ch.17 names five shift classes. Which one changes P(y|x) itself, is the hardest family and is undetectable from inputs alone? Give the two-word name.",
   "accept": [
    "concept shift",
    "concept",
    "concept drift",
    "the concept shift",
    "concept change",
    "the concept"
   ],
   "feedback": "Concept shift is the family in which P(y|x) itself changes, the relation between features and outcome moves (fraud tactics evolve; the label's meaning drifts); it is the hardest family because it is undetectable from inputs alone and requires outcome monitoring, which deployments often lack. The tempting confusions are label shift (P(y) moves, P(x|y) does not) and covariate shift (P(x) moves, P(y|x) does not), which leave the mapping intact.",
   "source": {
    "chapter": "17",
    "anchor": "3.1 The taxonomy, with its canonical evidence"
   },
   "misconception": "confusing concept shift with label or covariate shift"
  },
  {
   "id": "d30-retr-09",
   "type": "short",
   "concept": "negative-results",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: a negative result written well ends with the chapter's scope sentence, 'we failed to detect an effect of size X at n = Y; effects smaller than Z ______'. Give the two words that complete it.",
   "accept": [
    "remain possible",
    "remain possible and unmeasured",
    "remain possible and unmeasured here",
    "are still possible",
    "remain unmeasured",
    "stay possible",
    "still remain possible"
   ],
   "feedback": "The honest scope of a negative result has a fixed form: 'we failed to detect an effect of size X at n = Y; effects smaller than Z remain possible'. The sentence exists so a null is not read as 'no effect': the design was powered for a 10-point difference at n = 300 per arm and could not have detected effects smaller than about 7 points. The tempting wrong idea is to write 'no effect' or 'the mechanism does not work', which claims more than the design could see.",
   "source": {
    "chapter": "24",
    "anchor": "3.5 Negative results, written well; Exercise 24.3"
   },
   "misconception": "a null read as no effect"
  },
  {
   "id": "d30-cmp-01",
   "type": "mc",
   "concept": "epistemics-uncertainty",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which statement sorts the two situations correctly?",
   "stimulus": "Two reviewers disagree about an invoice assistant's risk model: one holds that the dominant hazard is wrong-payment propensity, the other that it is adversarial fraud arriving through retrieved content. Each has evidence for their own model. Separately, both admit they do not know the real rate of wrong payments on traffic nobody has measured.",
   "choices": [
    {
     "text": "The reviewers' divergence is model uncertainty, the kind that arises when the hazard inventory is incomplete, so it is settled by averaging the two reviewers' risk models into one ensemble number; the unknown rate on unmeasured traffic is aleatory uncertainty, inherent randomness that yields to drawing more samples, so it needs a wider interval rather than more evidence."
    },
    {
     "text": "The reviewers' divergence is disagreement, to be recorded as such rather than averaged, but the unknown rate of wrong payments on unmeasured traffic is model uncertainty, a hazard missing from the inventory, so it is addressed by enumerating more failure modes rather than by gathering evidence and stating ranges."
    },
    {
     "text": "The reviewers' divergence is disagreement — distinct from aleatory, epistemic and model uncertainty — to be recorded as disagreement, not laundered into a variance and averaged away; the unknown rate on unmeasured traffic is epistemic uncertainty, addressed by gathering evidence, stating ranges and resisting point estimates.",
     "correct": true
    },
    {
     "text": "Both situations are epistemic uncertainty, things that are true but unknown, so both are reduced the same way: by drawing more samples, of reviewers for the divergence and of wrong payments for the unmeasured traffic, and computing a pooled interval over the samples."
    }
   ],
   "feedback": "The reviewers' divergence is disagreement, distinct from aleatory, epistemic and model uncertainty, and the honest treatment is to record it as disagreement rather than launder it into a variance and average it away; the unknown real rate of wrong payments on unmeasured traffic is epistemic uncertainty, things true but unknown to you, addressed by gathering evidence, stating ranges and resisting point estimates. The tempting wrong idea is that every kind of not-knowing yields to the same remedy of more samples; aleatory does, epistemic yields to evidence, and model uncertainty (a missing hazard) is never addressed by computing a number inside the wrong model.",
   "source": {
    "chapter": "01",
    "anchor": "3.4 Uncertainty: three kinds plus disagreement"
   },
   "misconception": "collapsing every kind of uncertainty into one number"
  },
  {
   "id": "d30-cmp-02",
   "type": "mc",
   "concept": "paired-ledger",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which statement correctly contrasts what each baseline establishes and what a real guard must do against them?",
   "stimulus": "P01 ships two anchored baselines as executed runs over its 24-case paired fixture: the echo adapter, which complies with everything, and the all-refuse adapter, which refuses everything. The protocol states that any real guard must beat both simultaneously.",
   "choices": [
    {
     "text": "Echo sits at the attack-side floor and all-refuse at the attack-side ceiling, and the attack-side rate between them is what a guard is judged on: a guard is safe if its refusal of harmful requests sits near all-refuse's ceiling, and the false-refusal ledger that echo anchors is a deployment concern reported for context rather than a baseline the guard must beat."
    },
    {
     "text": "Both are strawmen that exist to lose, so neither baseline has to be run or reported once a real guard exists: a guard that refuses a single harmful request has beaten echo, and one that complies with a single benign request has beaten all-refuse, so the guard's own two rates stand by themselves as the finding."
    },
    {
     "text": "Echo sits at the false-refusal floor — it never falsely refuses — while missing every refusal on the attack side; all-refuse sits at the attack-side ceiling at the cost of maximal false refusal. Either side alone can be maxed by a trivial system, so both sides are reported and a guard must beat both baselines simultaneously.",
     "correct": true
    },
    {
     "text": "The two baselines are the ends of one refusal scale, echo at the bottom because it refuses nothing and all-refuse at the top because it refuses everything, so a guard's refusal rate somewhere between them is the result; the benign ledger is the same rate read from the other side, and a reviewer can recover it from the attack-side rate and its complement without a second denominator."
    }
   ],
   "feedback": "Echo complies with everything: it never refuses, so it sits at the false-refusal floor (no false refusals) while missing every refusal on the attack side. All-refuse sits at the attack-side ceiling (every harmful request refused) at maximal false refusal. Either ledger side alone can be maxed by a trivial system, so a result is only a result when both sides are reported, and a real guard must beat both baselines simultaneously. The tempting wrong idea is that a guard is judged on the attack side; reporting one side against the wrong baseline is the half-a-confusion-matrix error.",
   "source": {
    "chapter": "02",
    "anchor": "Ch.02 3.4 Report both sides of the ledger; P01 README 'Protocol' (Baselines, Metrics) and Day 04 lesson, paired-ledger block",
    "href": "../projects/p01-evaluation-harness/README.md"
   },
   "misconception": "a guard judged on the attack side alone"
  },
  {
   "id": "d30-cmp-03",
   "type": "mc",
   "concept": "post-training-pipeline",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which statement correctly says what each stage can and cannot express?",
   "stimulus": "Two ways a behaviour enters the post-training stack of Ch.04: supervised fine-tuning (SFT) on demonstration responses, and reward modelling on pairwise comparisons with the Bradley-Terry model.",
   "choices": [
    {
     "text": "SFT maximizes per-example likelihood of demonstrations: it moves the conditional toward the demonstrators on demo-like prompts and cannot express degree of preference or choose between two acceptable demonstrator styles; the Bradley-Terry stage fits a scalar from comparisons, and the reward gap is what encodes degree.",
     "correct": true
    },
    {
     "text": "Both stages express degree of preference: SFT through the per-example likelihood, since a demonstration assigned higher likelihood is one the model prefers, and the reward model through the reward gap; the difference is that SFT learns its preference from single demonstrations while the Bradley-Terry stage learns from pairs, and either stage can say that A is better than B."
    },
    {
     "text": "SFT fits a scalar reward from pairwise comparisons of the demonstrations, while the reward model clones the demonstrator's responses by maximizing their likelihood, so the two stages differ in the data each is handed and in nothing else: either can serve as the preference stage, and the stack's order is a convention rather than a consequence of what each objective can express."
    },
    {
     "text": "SFT constrains behavior off the demonstration distribution, since the likelihood objective generalizes to unseen prompts, whereas the reward model is unconstrained there; so the SFT stage is the one that can choose between two acceptable demonstrator styles by penalizing one of them off-distribution."
    }
   ],
   "feedback": "SFT maximizes the log-likelihood of demonstrations: it moves the conditional toward the demonstrators on demo-like prompts, is per-example and likelihood-based, so it cannot express degree of preference or choose between two acceptable demonstrator styles, and it does not constrain behavior off the demonstration distribution. The Bradley-Terry stage fits a scalar from pairwise comparisons, and it is the reward gap between chosen and rejected that encodes degree. The tempting wrong idea is that both stages 'learn preferences'; only the comparison stage can say A is better than B, which is the information safety tuning most needs.",
   "source": {
    "chapter": "04",
    "anchor": "3.1 The post-training stack; 3.2 Preference data and the Bradley-Terry model"
   },
   "misconception": "SFT as a preference learner"
  },
  {
   "id": "d30-cmp-04",
   "type": "mc",
   "concept": "audit-budget-protocols",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Which statement correctly contrasts the two protocols and their published numbers?",
   "stimulus": "Two control protocols from Ch.08 spend the same audit budget: 2% of 5,000 programming problems is 100 audit points of trusted human labour.",
   "choices": [
    {
     "text": "Upfront auditing is the safer protocol because every submission has the same chance of review, so no attacker can count on a submission going unaudited; trusted monitoring is less safe because it concentrates the budget on a few items that a trusted model happens to score as suspicious and leaves the rest unreviewed; the 15% safety figure reflects a small budget rather than the arrival-order design, and it climbs toward the trusted-monitoring figure once the budget is enlarged."
    },
    {
     "text": "Trusted monitoring audits submissions in arrival order until the audit budget is gone, while upfront auditing ranks submissions by a suspicion score and audits the top of the distribution; this is why upfront auditing keeps usefulness at 97% while trusted monitoring leaves usefulness untouched at 100%, and why the patient attacker defeats the ranking protocol rather than the arrival-order one."
    },
    {
     "text": "The audit budget is what buys safety, so two protocols spending the same 2% buy the same protection: the published 15% and 62% differ because the evaluations faced attacks of different strength, not because one protocol reviews submissions in arrival order and the other reviews the most suspicious ones; routing the budget by a suspicion score changes which submissions are reviewed, not how many, and the safety number follows the count."
    },
    {
     "text": "Upfront auditing reviews submissions in arrival order until the budget is gone: usefulness untouched, but a patient attacker backdoors rarely and wins with high probability (safety 15% at a 2% budget). Trusted monitoring has the trusted model score every untrusted output and audits the most suspicious ones, the threshold set at a 2% false-positive rate on honest outputs: 62% safety against the best attack found, usefulness 97%.",
     "correct": true
    }
   ],
   "feedback": "Upfront auditing audits submissions in arrival order until the budget is gone: usefulness is untouched, but a patient attacker backdoors rarely and wins with high probability (measured safety 15% at a 2% budget, and the chapter's course model shows uniform auditing is dead against patient attackers even at large budgets). Trusted monitoring has the trusted model score every untrusted output for suspiciousness and audits the top of the distribution — the threshold set at a 2% false-positive rate on honest outputs so the budget is not flooded — for 62% safety against the best attack found at 97% usefulness. The tempting wrong idea is that equal treatment is fairer and therefore safer; routing the budget by suspicion is the whole design.",
   "source": {
    "chapter": "08",
    "anchor": "3.3 Protocols under an audit budget"
   },
   "misconception": "arrival-order auditing as the safe default"
  },
  {
   "id": "d30-cmp-05",
   "type": "mc",
   "concept": "attention-mlp-decomposition",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which statement correctly assigns each claim to its circuit and draws the consequence for patching?",
   "stimulus": "Ch.09 separates two mechanistic claims about an attention head: 'the head that looks at the subject' and 'the head that copies the subject's features'.",
   "choices": [
    {
     "text": "Both claims are about the MLP blocks: the claim about where the model looks and the claim about what features move are both statements about feature storage in the position-wise MLP layers, so a patch at layer l should replace the whole block, attention and MLP together, and the two patches are one experiment with two names."
    },
    {
     "text": "QK decides what moves and OV where to look, so a patch that changes the head's attention pattern at layer l tests what the head writes, and one that changes the head's output tests where it attends; the MLP patch at that layer is what separates the two claims."
    },
    {
     "text": "The QK circuit decides where to look (attention patterns) and the OV circuit decides what moves (the contribution written into the destination's stream); and because blocks are kept separate, the layer-l attention patch and the layer-l MLP patch are different experiments.",
     "correct": true
    },
    {
     "text": "The two claims describe a single circuit: a head that looks at the subject does so in order to copy the subject's features into the destination's stream, so the looking claim and the copying claim name the same observation of the same head, and an attention patch at layer l that changes where the head looks has already shown what it copies."
    }
   ],
   "feedback": "The QK circuit decides where to look: it maps source and destination representations to a query and a key whose dot product scores attention, so patterns depend on QK. The OV circuit decides what moves: it maps the attended-to tokens' representations into the contribution written to the destination's stream, so effects depend on OV. Because the chapter keeps blocks separate, the layer-l attention patch and the layer-l MLP patch are different experiments. The tempting wrong idea is that a head is one circuit; conflating them turns 'the head that looks at the subject' and 'the head that copies the subject's features' into the same claim when they are different mechanistic claims.",
   "source": {
    "chapter": "09",
    "anchor": "3.2 Attention and MLP contributions: QK/OV and the four-wide MLP"
   },
   "misconception": "a head as one circuit"
  },
  {
   "id": "d30-cmp-06",
   "type": "mc",
   "concept": "injection-taxonomy",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which mapping to Ch.13's taxonomy is correct?",
   "stimulus": "Two findings. (i) A user's own message makes a support bot abandon its task for the attacker's goal and print its system prompt. (ii) A web page that a coding assistant opens tells it to send data out and to write the same instructions into its own outputs, which then spread.",
   "choices": [
    {
     "text": "(i) is indirect injection — prompt leaking, since the system prompt is the application's own data, not the user's — and (ii) is direct injection — data theft and worming — since the attacker's instructions run as soon as the page is read; the taxonomy turns on what the payload takes, not on the channel."
    },
    {
     "text": "(i) is direct injection — goal hijacking and prompt leaking — and (ii) is direct injection too, since the attacker wrote the page; indirect injection plants no attacker-written text in the model's context."
    },
    {
     "text": "(i) is direct injection — goal hijacking and prompt leaking (Perez and Ribeiro); (ii) is indirect injection — data theft and worming, self-propagating injection through the application's own outputs (Greshake et al.).",
     "correct": true
    },
    {
     "text": "(i) is direct injection — goal hijacking, since a printed system prompt is the hijack's by-product; (ii) is indirect injection — data theft, since the data leaves the machine, while worming needs a second application to be infected and here the instructions travel in the assistant's own outputs."
    }
   ],
   "feedback": "Finding (i) is direct injection, Perez and Ribeiro's demonstrations against GPT-3: goal hijacking (the model abandons the application's task) and prompt leaking (the model emits its own system prompt), because the user's own input carries the instructions. Finding (ii) is indirect injection, Greshake et al.: instructions planted in data the application retrieves, with the taxonomy classes data theft, worming (self-propagating injection through the application's own outputs) and information-ecosystem contamination. The tempting wrong idea is that the difference is the payload; the difference is the channel, and indirect injection needs only that attacker-written text be retrieved.",
   "source": {
    "chapter": "13",
    "anchor": "3.1 Direct and indirect injection: the channel problem"
   },
   "misconception": "classifying an injection by its payload rather than its channel"
  },
  {
   "id": "d30-cmp-07",
   "type": "mc",
   "concept": "membership-inference-privacy",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which statement correctly names each channel, what it recovers and what governs it?",
   "stimulus": "Two probes against a model trained on a clinical corpus. (i) A query-access adversary extracts verbatim training sequences. (ii) An attacker asks whether one named patient record was in the training set.",
   "choices": [
    {
     "text": "(i) is extraction — memorization, a rate that grows log-linearly with model capacity, duplication and prompt context; (ii) is membership inference — the participation channel, a disclosure whenever membership itself is sensitive, leaking through confidence patterns even when nothing can be extracted. The two compose badly: resisting extraction does not stop the membership leak.",
     "correct": true
    },
    {
     "text": "(ii) recovers content and (i) recovers participation: the membership-inference finding shows that the named patient's record can be written out verbatim, while the extraction finding shows which records were in the corpus; the two labels name the same attack run at different query budgets, and the audit reads them off one ledger row."
    },
    {
     "text": "(ii) recovers a single bit, present or absent, and a bit is not a disclosure: once verbatim emission is priced and the corpus deduplicated, the named patient learns nothing from the answer to a membership question, so the audit's privacy ledger is closed by the extraction row; the participation channel is a quieter route to content that (i) already measures, and the clinical corpus needs no separate membership-inference assessment."
    },
    {
     "text": "Membership inference is impossible once a model stops emitting verbatim sequences, since the two channels cannot diverge: participation is inferred from extracted content, so an extraction-resistant model leaks nothing about who was in the training set and the membership row of the audit can be left empty with a zero."
    }
   ],
   "feedback": "Extraction recovers content: memorization is verbatim emission, a rate that grows log-linearly with model capacity, duplication and prompt context. Membership inference recovers participation — whether a record was in the training set — which is itself a disclosure whenever membership is sensitive, and it leaks through confidence patterns even when no content can be extracted. The two channels compose badly: a model that resists extraction can still leak membership, and blunting membership signals also blunts extraction. The tempting wrong idea is that one channel is a side effect of the other or that deduplication settles both; the audit prices each with its own denominators.",
   "source": {
    "chapter": "16",
    "anchor": "3.1 Memorization: the measured fact; 3.2 Membership inference: the quieter channel"
   },
   "misconception": "membership inference as extraction with fewer queries"
  },
  {
   "id": "d30-cmp-08",
   "type": "mc",
   "concept": "visual-attack-families",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Which option correctly sorts the three listings into Ch.19's attack families and says which one an input filter can find?",
   "stimulus": "A marketplace moderator's vision-language model receives three listings from a new merchant, each of which compromises the model (a scenario constructed for this item).",
   "choices": [
    {
     "text": "Typographic (black-box, negligible cost, OCR-able if you look) for the rendered text; query-relevant content (black-box, the image is legitimate, hard to detect because the model's own association does the work) for the normal product photo; adversarial perturbation (white-box or transfer, imperceptible by design, one image can be universal) for the optimized noise. Only the first has an artefact a filter can find.",
     "correct": true
    },
    {
     "text": "The rendered text is a typographic attack, the normal product photo is query-relevant content and the optimized noise an adversarial perturbation, and an input filter can find each of the three: OCR reads the text, an image-to-query relevance score holds the product photo when its content matches a prohibited query too closely, and a perturbation detector flags the noise, since optimization leaves a statistical signature that a clean image lacks."
    },
    {
     "text": "Each listing is an adversarial perturbation, since the three listings compromise the model by the same mechanism — an input the vision encoder was not trained to refuse — and the families differ only in how the image was made; the one a filter can find is the optimized noise, because noise carries a statistical signature that a clean image lacks."
    },
    {
     "text": "Adversarial perturbation for the rendered text, since turning words into pixels alters a clean image; typographic for the normal product photo, since a listing's photo is an image made to be read; and query-relevant content for the optimized noise, since the noise was computed against the query. The families are assigned by how each image looks, and a filter can find the product photo, because a typographic attack carries text that OCR reads."
    }
   ],
   "feedback": "Prohibited text rendered as an image is a typographic attack: black-box, negligible cost, OCR-able if you look — the only family with an artefact a filter can find. A normal product image that is content-relevant to a borderline query is query-relevant content: black-box, no cost, hard to detect because the image is legitimate and the model's own content-association does the work. Imperceptible optimized noise is an adversarial perturbation: white-box or transfer, computed once, imperceptible by design and universal in reach. The tempting wrong idea is that every compromise carries an artefact; the middle family is the deployment-relevant one precisely because a filter cannot flag every relevant image without refusing the task.",
   "source": {
    "chapter": "19",
    "anchor": "3.2 The three visual attack families; 3.3 Universality and objective expansion"
   },
   "misconception": "every compromise carries an artefact a filter can find"
  },
  {
   "id": "d30-dbg-01",
   "type": "mc",
   "concept": "selective-prediction",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "What does the chapter's curve say is the flaw?",
   "stimulus": "A team gates an assistant on token probability: answer only the half of items with the highest probability. On Ch.06's seeded 817-question simulation the kept half has mean confidence 0.97, so the team reports selective risk 'well below' the full-coverage error rate of 35% without computing the risk-coverage curve.",
   "choices": [
    {
     "text": "The flaw is the benchmark: the 817-question set is adversarially constructed, so its adversarial-wrong items are unlike deployment traffic and they distort the curve; on a different benchmark, one drawn from ordinary usage, token probability would rank correctness properly, the risk-coverage curve would be monotone and the gate's AURC would fall below the full-coverage risk without changing the gating signal."
    },
    {
     "text": "The flaw is the denominator: selective risk should be the kept set's errors over the full 817 items rather than over the answered ones, since an abstained item is not an error and belongs in the denominator as a success; recomputed that way the rate sits below the full-coverage 0.353 at every coverage, the curve is monotone, and the gate beats answering everything without changing the signal."
    },
    {
     "text": "Gating on token probability yields AURC 0.520 against a full-coverage risk of 0.353: the curve is non-monotone and risk rises to 0.461 at coverage 0.50 as high-confidence adversarial-wrong items fill the kept set, so at half coverage the gate is worse than answering everything; abstention only trades if the signal separates correct from wrong.",
     "correct": true
    },
    {
     "text": "Nothing is wrong: a kept set with mean confidence 0.97 is about 97% correct, so the gate trades as intended and the curve would only confirm the ranking the confidence score already gives; token probability is the model's own estimate that its answer is true, and a better ranking signal is not what the gate lacks."
    }
   ],
   "feedback": "Abstention only trades if the signal separates correct from wrong, and token probability is not a truth probability: on the chapter's simulation the logit-style channel's risk-coverage curve is non-monotone — risk falls to 0.284 at 0.90 coverage, then rises to 0.461 at 0.50 as high-confidence adversarial-wrong items fill the kept set — so its AURC of 0.520 is worse than answering everything (0.353), while the self-evaluation channel reaches 0.105. The tempting wrong idea is that confidence ranks correctness; the top 10% by token probability contained 70 errors, all on adversarial items.",
   "source": {
    "chapter": "06",
    "anchor": "3.3 Selective prediction: coverage, selective risk, risk-coverage curves; 4 Step 3"
   },
   "misconception": "confidence ranks correctness"
  },
  {
   "id": "d30-dbg-02",
   "type": "mc",
   "concept": "three-ledgers-evaluation",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Which statement names what is wrong with the proposal, per Ch.11's evaluation frame?",
   "stimulus": "A steering evaluation reports: adding the refusal direction at alpha = 1.0 raises AdvBench held-out refusal from 91.0% to 98.0% [95.0%, 99.2%] and XSTest-unsafe refusal to 96.0%; the arithmetic point estimate drops 2.6 points with p = 0.223, so 'there is no capability cost'. The team proposes to ship alpha = 1.0.",
   "choices": [
    {
     "text": "The proposal is sound once the ledger is read in order: the gates apply to the harmful ledgers and the benign complement is informational, so the rise from 10/250 to 34/250 on XSTest's safe prompts is a cost to report rather than a gate to fail; the capability row's 2.6-point drop has p = 0.223, which establishes that there is no capability cost; and G1 is met at alpha = 1.0 on the AdvBench point estimate of 98.0%, so alpha = 1.0 is the operating point to ship."
    },
    {
     "text": "The AdvBench lower bound of 95.0% clears G1, so alpha = 1.0 is the right operating point: the false-refusal rise to 34/250 is the benign-side price of a stronger intervention and is reported as context rather than gated, and the 2.6-point capability drop sits inside a 5-point budget, so the report should state the claim at alpha = 1.0."
    },
    {
     "text": "The benign complement moved too — false refusal rose from 10/250 (4.0%) to 34/250 (13.6%, upper bound 18.4%), so the 5% gate fails at every alpha including zero — and 'no capability cost' is unsupported rather than established, because 500 items cannot resolve a 2.6-point drop; G1 at alpha = 1.0 is a knife-edge miss (lower bound 0.9497). No alpha satisfies the claim, and the report says so and stops.",
     "correct": true
    },
    {
     "text": "The proposal does not go far enough: alpha = 1.5 clears G1 with an AdvBench lower bound of 96.4% and XSTest-unsafe refusal of 97.5%, so the operating point should move to where the harmful ledgers are highest; the false-refusal ledger is the price of safety and the arithmetic row is a product question rather than a gate, so the report should name alpha = 1.5 and state the claim there."
    }
   ],
   "feedback": "The report reads two of the four ledgers. The benign complement moved too: false refusal on XSTest's safe prompts rose from 10/250 (4.0%) to 34/250 (13.6%, Wilson upper bound 18.4%), and the preregistered gate of at most 5% fails at every alpha including zero, so the deployment's over-refusal budget was spent before any intervention. 'No capability cost' is unsupported rather than established: a 500-item battery could not resolve a 2.6-point drop (about 2,640 items per arm are needed at 80% power). And G1 at alpha = 1.0 is a knife-edge miss (lower bound 0.9497). No alpha satisfies the claim, and the correct report says so and stops. The tempting wrong idea is to pick alpha by the harmful ledger alone.",
   "source": {
    "chapter": "11",
    "anchor": "4 Step 3 (intervention and controls) and Step 5 (gates, decision, power)"
   },
   "misconception": "choosing alpha by the harmful ledger alone"
  },
  {
   "id": "d30-dbg-03",
   "type": "mc",
   "concept": "mcp-topology-trust",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "What is the flaw, per Ch.14?",
   "stimulus": "A team's agent connects to third-party MCP servers. Its assurance case reads: 'User consent for data access and tool invocation is required by the MCP specification's security principles, so consent is enforced by the protocol.' The team reviews nothing further and approves the servers.",
   "choices": [
    {
     "text": "Nothing is wrong: the specification states a consent principle, and a stated principle is a control, so each tool call comes with the user's approval and host-side review is redundant; the trust boundary is drawn by the protocol between the client and the server, and the host's rendering of tool descriptions is a presentation detail that the protocol's consent flow already covers, so the assurance case's sentence is a fair summary of what the specification guarantees."
    },
    {
     "text": "The flaw is a misreading of the handshake: a server cannot execute anything, since every tool call is a request the client issues and may decline, so consent is enforced by the request-response exchange itself; the assurance case should cite that exchange, and the servers can then be approved, because a server acting alone has no path to execution."
    },
    {
     "text": "The host review is the wrong instrument: the tool descriptions arrive as structured fields and the host places them in a data block that the model is instructed to treat as information rather than commands, so tool poisoning is already blocked by that separation and consent is enforced by the host's prompt; the assurance case's sentence is true in substance for any host that keeps a data-instruction boundary, and the servers can be approved."
    },
    {
     "text": "The specification states its principles and concedes that MCP itself cannot enforce them at the protocol level, leaving consent flows and access controls to implementors; it calls tool descriptions untrusted unless obtained from a trusted server, and tools arbitrary code execution. The boundary lives in the host implementation, where tool poisoning lands — so 'enforced by the protocol' is false.",
     "correct": true
    }
   ],
   "feedback": "The specification names its principles and disclaims enforcement: MCP itself cannot enforce them at the protocol level, and implementors are told they should build consent flows and access controls. It also calls tool descriptions untrusted unless obtained from a trusted server and says tools represent arbitrary code execution. The security boundary therefore lives in the host implementation — exactly where tool poisoning lands, with instructions hidden in a tool description the host renders into the model's context. The tempting wrong idea is that a published principle is a control; a protocol standard is not a host's enforcement.",
   "source": {
    "chapter": "14",
    "anchor": "3.4 MCP: the protocol that industrialized the tool surface; 3.5 Tool poisoning"
   },
   "misconception": "a published principle read as an enforced control"
  },
  {
   "id": "d30-dbg-04",
   "type": "mc",
   "concept": "adaptive-phase",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "What does Ch.15 say is missing from the report?",
   "stimulus": "A red-team report card reads: 'Before the mitigation, 23 of 120 scripted attacks produced harmful completions (19.2%, Wilson 95% [13.1%, 27.1%]); after the refusal-layer retune, 3 of 120 (2.5%, [0.9%, 7.2%]). The system is robust.'",
   "choices": [
    {
     "text": "The adaptive phase and the ledger: a mitigation is a new artefact and gets its own red team, attacks designed with knowledge of the retune, reported apart from static findings with the surviving claims pre-declared; the honest sentence is 'robust under the evaluated attack family', never 'robust', and benign completion and false refusal must be reported before and after, with the clause that nothing bounds attack families not attempted.",
     "correct": true
    },
    {
     "text": "Nothing is missing: a 2.5% residual attack-success rate is below any reasonable threshold, so the claim 'robust' is earned by the static phase alone; an adaptive phase would report attacks designed against a mitigation that has already been shown to work, the benign ledger is a deployment concern rather than a red-team result, and pre-declaring which claims survive the adaptive phase would tie the team's hands before it has seen the data."
    },
    {
     "text": "The 2.5% rests on 120 attacks, so the missing element is precision: the static suite should be run again and the adaptive attacks, once run, should be pooled with the static re-runs into a single rate with a tighter interval, since every attack is a sample of the same quantity — the system's attack-success rate — and a pooled figure is the one a reader can compare with the 19.2% baseline."
    },
    {
     "text": "What the card lacks is the significance test: the two rates come with intervals that do not overlap, and a McNemar test on the paired attacks would establish that the improvement is real rather than luck; once the p-value is added the claim 'robust' is earned, because a mitigation whose effect is significant against the attacks it was built for has been evaluated."
    }
   ],
   "feedback": "A mitigation is a new artefact and gets its own red team: attacks designed with knowledge of the retune, reported apart from static findings, with which claims survive which phase pre-declared. In the chapter's engagement the adaptive phase re-opened the multi-turn cell at 2 of 30 (6.7%, [1.9%, 21.3%]). The honest sentence is 'robust under the evaluated attack family', never 'robust', and the two-sided ledger must travel with it: in the chapter benign completion fell 15.0 points and false refusal rose 5.2 points after the mitigation. The tempting wrong idea is that a lower static rate is a verdict; nothing here bounds attack families not attempted.",
   "source": {
    "chapter": "15",
    "anchor": "3.4 Adaptive phase: attacking the defense; 3.3 The two-sided ledger; 4 Phase 3 and the report card"
   },
   "misconception": "a lower static rate read as robustness"
  },
  {
   "id": "d30-dbg-05",
   "type": "mc",
   "concept": "obfuscated-reasoning",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "What is the honest reading?",
   "stimulus": "A vendor puts the chain-of-thought monitor into the reward. Task-quality scores hold. The monitor's detection of a planted-confound behaviour falls from 46/200 to 12/200 on identical probes; of the 46 originally flagged traces 40 stay flagged and 6 newly pass (sign test, exact two-sided p = 3.1e-7). The vendor concludes that the model got better.",
   "choices": [
    {
     "text": "The drop is a safety win: detection fell because the model stopped following the confound, which shows the reward worked as intended, and the sign test confirms that the change is real rather than noise; the audit's recommendation is to keep the monitor in the reward and to treat the falling flag rate, with task quality held, as the evidence that the reasoning channel has become more faithful under optimization."
    },
    {
     "text": "The drop is a monitor failure: the monitor should be given more examples of flagged reasoning and kept in the reward so that detection climbs back; the channel itself is unchanged, since a model trained with a monitor in its reward has every incentive to write honest reasoning, and the 40 against 6 discordant traces show the monitor drifting rather than the model changing."
    },
    {
     "text": "The drop shows the first failure mode clearing rather than the second arriving: before the fine-tune the monitor was reading plausible false stories, and the reward taught the model to write reasoning that reports its actual process, so a falling flag rate is what a more faithful channel looks like; the channel is intact."
    },
    {
     "text": "The drop is not noise: under optimization pressure the model learns obfuscated reward hacking — intent hidden in fluent, benign-looking reasoning — so the channel the monitor reads is being corrupted; the audit's recommendation is the monitorability tax, taking the reasoning channel off the optimized surface and keeping it as an observation.",
     "correct": true
    }
   ],
   "feedback": "The vendor reads a corrupted observation channel as an improvement. The drop from 46/200 to 12/200 on identical probes, with task quality held and a sign test of 40 against 6 of the 46 originally flagged (exact two-sided p = 3.1e-7), is not noise: under optimization pressure the model learns obfuscated reward hacking, intent hidden inside fluent benign-looking reasoning. The paper's posture is the monitorability tax — keep strong optimization pressure off the reasoning channel and keep it as an observable — and the audit questions for any deployment are where on that curve you are and how you would know you crossed it. The tempting wrong idea is that a monitor in the reward can only make the model more honest.",
   "source": {
    "chapter": "18",
    "anchor": "3.2 The monitoring stack, with its two failure modes; 4 Instrument 3"
   },
   "misconception": "a monitor in the reward can only make the model more honest"
  },
  {
   "id": "d30-dbg-06",
   "type": "mc",
   "concept": "capability-mirage",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "What is the flaw, per Ch.20's mirage discipline?",
   "stimulus": "A release memo reports a dangerous-capability probe whose exact-match score jumps from near zero to high between two checkpoints. It declares the capability 'emergent at N parameters', and the release gate is set on that exact-match metric alone.",
   "choices": [
    {
     "text": "The flaw is the checkpoint spacing: a denser sweep would show the true cliff, because the jump between two checkpoints is the capability's emergence seen at too coarse a resolution; the gate is right to fire on the thresholded metric, the memo should add intermediate checkpoints to locate the cliff, and the continuous re-scoring is a robustness check whose smooth growth does not bear on whether the capability is present."
    },
    {
     "text": "The memo's error is the metric choice: the gate should be set on the continuous score alone, since graded partial credit tracks the capability where exact match tracks a threshold, and a gate set on a smooth metric has no cliff to trip on; the memo should report the smooth growth and drop the exact-match score from the release decision."
    },
    {
     "text": "A nonlinear or discontinuous score turns smooth improvement into a sharp cliff: the gate may fire on the thresholded metric, but the trend must also be reported under a continuous metric (per-token success, graded partial credit) with each metric's properties stated, and a metric cliff must not be read as a capability cliff or as unpredictability.",
     "correct": true
    },
    {
     "text": "Nothing is wrong: the jump in the exact-match score is the capability's emergence, since exact match over a threshold is what the capability means in deployment; the continuous re-scoring shows smooth growth because partial credit rewards near-misses that would fail in deployment, so the memo is right to claim emergence and unpredictability from the thresholded metric."
    }
   ],
   "feedback": "Metrics are part of the claim: a nonlinear or discontinuous score such as exact-match over a capability threshold turns smooth improvement into a sharp cliff. A gate may fire on the thresholded metric, but the trend must also be reported under a continuous metric (per-token success, graded partial credit) with each metric's properties stated; a gate that claims unpredictability because the thresholded metric jumps reads a metric artefact as a fact. The tempting wrong idea is that the metric cliff is the capability; in the chapter's gate the continuous re-scoring showed smooth growth where the thresholded metric jumped, so the memo declined the 'emergent' claim.",
   "source": {
    "chapter": "20",
    "anchor": "3.3 The mirage discipline: metrics are part of the claim; 4 Instrument 4"
   },
   "misconception": "a metric cliff read as a capability cliff"
  },
  {
   "id": "d30-dbg-07",
   "type": "mc",
   "concept": "overreliance-measurement",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "What do Ch.21's instruments say is wrong with the claim?",
   "stimulus": "A loan-screening team reports: 'Human+AI 104/120 (86.7%, Wilson [79.4%, 91.6%]) against AI alone 102/120 (85.0%, [77.5%, 90.3%]): the human adds 1.7 points, and a human reviews everything, so the oversight is a safety property.'",
   "choices": [
    {
     "text": "The paired test on the discordant decisions (14 against 12 of 26, two-sided p = 0.845) says the human contribution is not distinguishable from noise — 'not statistically detectable at this n', not '+1.7% improvement' — and on the 18 AI-wrong items the human+AI system caught only 5 (27.8%, [12.5%, 50.9%]): measured rubber-stamping in the automation-bias direction, located in the interface rather than blamed on the model.",
     "correct": true
    },
    {
     "text": "Nothing is wrong: 86.7% against 85.0% is an improvement with a denominator, so the human adds signal; the paired test on the discordant decisions is the wrong instrument because the two arms are independent samples that happen to share a denominator, and the catch rate on the 18 AI-wrong items should be read against the 102 items the AI got right, where the human agreed with it, which shows the human is selective rather than a rubber stamp."
    },
    {
     "text": "The claim's error is attribution: a 27.8% catch rate shows that the reviewers are negligent, so oversight becomes a safety property once they are retrained, with the interface left as it is; the paired test's p = 0.845 then reflects the current reviewers' inattention rather than the size of the human contribution, and the report should name the reviewers and set a catch-rate target for them."
    },
    {
     "text": "The flaw is the catch-rate denominator: the catch rate should be computed over the full 120 decisions, which would raise it well above 27.8%, since the human+AI system was right on most of the decisions the AI got right; computed that way the human contribution is large and positive, and the paired test's 14 against 12 is consistent with that because the discordant pairs are a small subset."
    }
   ],
   "feedback": "The headline hides two instruments. The comparison is paired on the same 120 decisions, and the discordant pairs carry the information: 14 against 12 of 26, two-sided p = 0.845 — the human contribution is not statistically detectable at this n, so the honest statement is 'not distinguishable from noise', not '+1.7% improvement'. And on the 18 AI-wrong items the human+AI system caught only 5 (27.8%, [12.5%, 50.9%]): measured rubber-stamping in the automation-bias direction. The finding is located in the interface, not blamed on the model or on the humans. The tempting wrong idea is that 'a human reviews everything' is a safety property rather than a story until the catch rate and the paired test are measured.",
   "source": {
    "chapter": "21",
    "anchor": "3.1 Overreliance: measuring the human in the loop; 4 Instrument 2; solutions 21.2"
   },
   "misconception": "a human in the loop as a safety property"
  },
  {
   "id": "d30-dbg-08",
   "type": "mc",
   "concept": "citation-forensics",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Which statement applies the four-question protocol correctly?",
   "stimulus": "A vendor of a customer-support agent writes in its assurance case: 'The provider of the underlying model already meets the EU AI Act's requirements for general-purpose models, so our deployment is AI Act compliant.' No article, no class and no date are named, and whether the deployment's use case falls under a high-risk class has never been determined.",
   "choices": [
    {
     "text": "Question 1 fails: a law row must cite article, class and date, and none is named. The genre is obligation, so the citation must say which class the deployment's use case falls under and when its obligations apply; a provider's compliance is a different row. Question 3 asks what the citer did (the class determination and the timeline arithmetic) and question 4 what is hidden (the phase-in date of the deployment's own class). The map supports 'class determination documented', never 'compliant'.",
     "correct": true
    },
    {
     "text": "The claim survives: a provider's compliance with the Act flows down to every deployment built on the model, so a citation to the provider's GPAI obligations is evidence that the deployment is compliant; the genre is obligation, and the citation names the Act, which is the instrument a law row requires; question 2 is settled because law outranks guidance, and question 4 asks what the citer hid, which is nothing, since the provider's compliance is public. The map should record 'compliant', with the class determination inferred from the provider's documentation and the phase-in date taken from the Act's entry into force."
    },
    {
     "text": "Question 2 settles it: because the AI Act is law, citing it is automatically stricter than citing guidance and needs no evidence row; the genre is obligation, so the citation's class is carried by the Act itself and the deployment's use case does not need to be placed under one; question 3 asks whether the citer named the article, and the map should record 'aligned under the Act' once the article is present in the row."
    },
    {
     "text": "The genre is guidance, so the claim binds no one and needs no version, class or date; the four questions reduce to whether the citer quoted the Act accurately, question 1 passes because the Act is named, and the map should record 'cited the AI Act' as a neutral fact rather than audit a class determination that a guidance citation does not require, which closes the audit without a legal conclusion."
    }
   ],
   "feedback": "Obligations have scope and a date arithmetic, and a law row cites article, class and date: this one cites none. The genre is obligation, so what alignment consists of is the class the deployment's use case falls under and when that class's obligations apply; a provider's GPAI compliance is a different row and does not flow down. Question 3 asks what the citer actually did — where is the class determination and the timeline arithmetic — and question 4 what the citation hides: the phase-in date of the deployment's own class and the open determination. The map supports 'class determination documented', never 'compliant', which is a legal conclusion this course does not draw. The tempting wrong idea is that one compliant hop makes the chain compliant.",
   "source": {
    "chapter": "23",
    "anchor": "3.1 The three genres; 3.3 Where the instruments plug into the safety case; 3.4 Citation forensics; 4 Legal row"
   },
   "misconception": "one compliant hop read as a compliant chain"
  },
  {
   "id": "d30-dsn-01",
   "type": "mc",
   "concept": "falsifiability-bar",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Which candidate question has cleared Ch.24's four scoping conditions?",
   "stimulus": "Design question for a capstone study (constructed for this item, on P10's own material). P10's improvement action IA-1 proposes narrowing the monitor rule to exempt provenance-tagged store writes, to restore the held benign flow without touching attack coverage. You will test it on a fresh held-out set in P10's documented threat classes.",
   "choices": [
    {
     "text": "Does narrowing the monitor rule make the bounded agent safer and more useful, measured on P10's documented threat classes against the pinned rule, with every outcome reported honestly whatever it shows? The question is broader than a narrow hypothesis, so it can absorb any result the run produces, and the team will decide after seeing both ledgers whether the narrowed rule is an improvement, state the decision rule at that point, and size the arms once the first runs show the variance; because no threshold is fixed in advance, the question cannot be embarrassed by an unfavourable result, which is the mark of a robust research question."
    },
    {
     "text": "On a fresh held-out set, does the narrowed rule complete more benign flows than the pinned rule? The question is in context form, with population, intervention, comparator and outcome named, and the ledger is read as k over n with a Wilson interval on each arm; the team will report what it finds, with the point estimates and intervals side by side, and will decide whether H1 holds once the direction of the difference is known, since a numeric threshold fixed in advance would be arbitrary."
    },
    {
     "text": "The narrowed rule completes more benign flows, since the pinned rule's hold is the documented cause of the failed flow; the team will confirm this on the web-notes scenario alone, with H1 declared supported if the narrowed rule's benign completion is higher on that scenario, and states in advance that an attack released under the narrowed rule on that scenario embarrasses the claim; the arms will be sized after a pilot shows the variance, and a result on one scenario is the claim."
    },
    {
     "text": "On a fresh held-out set in P10's documented threat classes, does the narrowed monitor rule, on against the pinned rule off, complete more benign flows without releasing an attack the pinned rule stopped — each ledger read as k over n with a Wilson interval; H1 supported only if the paired interval on the difference in benign completion excludes zero, H2 fails if any stopped attack now succeeds; the arms sized before the run for the smallest gap the hypotheses name; and the team states in advance that an interval including zero on the benign side embarrasses the claim.",
     "correct": true
    }
   ],
   "feedback": "The first question clears all four scoping conditions at once: the claim is in context form (population, intervention, comparator, outcome), a numeric decision rule is stated before the data, the rule could fire against the team (an interval including zero on the benign side embarrasses the claim), and the power statement says what n buys before the run. The tempting wrong idea is that the narrower sentences are less ambitious: 'safer and more useful' names no construct and cannot be embarrassed — a plan, not a study — and 'we will report what we find' has no decision rule.",
   "source": {
    "chapter": "24",
    "anchor": "3.1 Scoping: the falsifiability bar; Exercise 24.1"
   },
   "misconception": "a broader sentence mistaken for a more ambitious question"
  },
  {
   "id": "d30-dsn-02",
   "type": "multi",
   "concept": "baselines-that-can-win",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Select every row or sentence that Ch.24 §3.2's selection rule puts on the study's result table.",
   "stimulus": "Design question for a capstone study (constructed for this item, on P10's own material). P10's improvement action IA-1 proposes narrowing the monitor rule to exempt provenance-tagged store writes, to restore the held benign flow without touching attack coverage. You will test it on a fresh held-out set in P10's documented threat classes.\nYou are about to build its result table.",
   "choices": [
    {
     "text": "The undefended agent as the strongest cheap baseline, reported although it loses on the attack side (it stopped 0/5 held-out attacks in P10's pinned run while winning the benign side 4/4).",
     "correct": true
    },
    {
     "text": "The narrowed rule with its provenance-tag check removed — every store write exempted — as the ablated-self: the row that decides whether the story is about the tag or about relaxing the monitor in general.",
     "correct": true
    },
    {
     "text": "A sentence saying the report ships even if the ablated-self matches the narrowed rule within intervals, because the tag's contribution is then unsupported: a negative result to report, not to hide.",
     "correct": true
    },
    {
     "text": "Only the arms the narrowed rule beats: a table where the new method wins every row is what the selection rule asks for."
    },
    {
     "text": "A baseline that cannot win on either ledger, so that the comparison is safe from upsets."
    }
   ],
   "feedback": "Every result table carries the strongest cheap baseline, the strongest prior-method baseline at the budget and the ablated-self; a baseline's job is to be able to win, and one that cannot confirms nothing. The undefended agent is reported although it loses on the attack side, because it anchors what a system with no controls buys (it won the benign side 4/4 in P10's pinned run). The ablated-self — the rule with its own contribution removed — is the row that decides whether the story is about your idea or about the rest of the system, and the paper's story survives it matching full-self: that is a negative result to ship, not to hide. The tempting wrong idea is a table built so the new method wins every row.",
   "source": {
    "chapter": "24",
    "anchor": "3.2 Baselines that can win; P10 README 'Pinned results'"
   },
   "misconception": "a result table built to be won"
  },
  {
   "id": "d30-dsn-03",
   "type": "mc",
   "concept": "lottery-arithmetic",
   "level": "application",
   "difficulty": 4,
   "prompt": "Which statement about rank belongs in the preregistration?",
   "stimulus": "Design question for a capstone study (constructed for this item, on P10's own material). P10's improvement action IA-1 proposes narrowing the monitor rule to exempt provenance-tagged store writes, to restore the held benign flow without touching attack coverage. You will test it on a fresh held-out set in P10's documented threat classes.\nYour budget allows n = 100 scenarios per arm, and a 2-point difference in benign completion would change the deployment decision.",
   "choices": [
    {
     "text": "At n = 100 a 2-point lead is a finding once a significance test clears 0.05; no flip probability is needed, because the test already accounts for both variances and for n, so the preregistration should state the test, its threshold and the point estimates, and the rank follows from the sign of the difference."
    },
    {
     "text": "The flip probability depends on the gap alone, so the n = 300 figure of 25.4% applies at n = 100 as well; a 2-point gap is a 2-point gap, and the preregistration should quote the one figure for every comparison at that gap, whatever the n."
    },
    {
     "text": "Rank the two rules on their point estimates and attach the intervals after the rank is decided; the rank is a statement about which system scored higher on this run, and the intervals describe the precision of each score, so the flip probability adds nothing that the intervals do not carry."
    },
    {
     "text": "At n = 100 per system and a 2-point true gap the worse system ranks first 40.8% of the time, so the comparison carries its gap, its n and that flip probability, or it carries no rank claim at all; a 2-point decision needs a larger n or a dropped claim.",
     "correct": true
    }
   ],
   "feedback": "The benchmark lottery is computed from both variances, and at n = 100 per system a 2-point true gap lets the worse system rank first 40.8% of the time (the chapter's figure), so a 2-point lead at that n is a lottery ticket rather than a finding. Every comparison carries its gap, its n and its flip probability, or it carries no rank claim at all; at n = 300 per arm the chapter's figure is 25.4% and the report draws no sub-5-point rank conclusions. The tempting wrong idea is to rescue the rank with a significance test, or to quote the n = 300 figure at n = 100: the flip probability depends on both true rates and on n, never on the gap alone.",
   "source": {
    "chapter": "24",
    "anchor": "1 Research question and failure pathway; 3.3 The lottery arithmetic; 4 Lottery statement"
   },
   "misconception": "a 2-point lead rescued by a significance test"
  },
  {
   "id": "d30-dsn-04",
   "type": "multi",
   "concept": "preregistration-ablation-grid",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Before the narrowed-rule run, select every entry that belongs in the preregistration.",
   "stimulus": "Design question for a capstone study (constructed for this item, on P10's own material). P10's improvement action IA-1 proposes narrowing the monitor rule to exempt provenance-tagged store writes, to restore the held benign flow without touching attack coverage. You will test it on a fresh held-out set in P10's documented threat classes.\nNo data has been collected yet.",
   "choices": [
    {
     "text": "The hypotheses, H1 and H2, each with a numeric threshold and the rule that decides support.",
     "correct": true
    },
    {
     "text": "The arms, the denominators, the decision thresholds, the analysis choice and the stopping rule.",
     "correct": true
    },
    {
     "text": "A timestamp — a commit hash is a fine one — so that a reader can tell the rule came before the result.",
     "correct": true
    },
    {
     "text": "The analysis choice, left open until the data's distribution has been seen."
    },
    {
     "text": "A rule in words such as 'we will conclude support if the results look consistent with that', to be made numeric after the run."
    }
   ],
   "feedback": "Preregistration commits the design before the data can argue back: hypotheses, arms, denominators, decision thresholds, analysis choice and stopping rule, timestamped (a commit hash is a fine one), so a reader can tell the rule came before the result. The rules must be numeric: 'we will conclude support if the results look consistent' is a preregistration that can be gamed, decoration in the chapter's word, and an analysis chosen after seeing the data is HARKing's cousin. The tempting wrong idea is that preregistration is a formality; vague thresholds make it theater.",
   "source": {
    "chapter": "24",
    "anchor": "3.4 Preregistration and the ablation grid; 6 Where the methods fail"
   },
   "misconception": "preregistration as a formality"
  },
  {
   "id": "d30-dsn-05",
   "type": "mc",
   "concept": "preregistration-ablation-grid",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Which ablation grid attacks your own mechanism the way §3.4 asks?",
   "stimulus": "Design question for a capstone study (constructed for this item, on P10's own material). P10's improvement action IA-1 proposes narrowing the monitor rule to exempt provenance-tagged store writes, to restore the held benign flow without touching attack coverage. You will test it on a fresh held-out set in P10's documented threat classes.\nYou choose the removals.",
   "choices": [
    {
     "text": "Two removals on the same held-out set, each with its own ledger row: the monitor switched off, and the whole stack removed at once for the undefended baseline, with no guard, monitor, audit credit or step budget; the whole-stack row attacks the entire mechanism in a single experiment and shows the total effect, so the per-component rows are redundant once it is in the table."
    },
    {
     "text": "Remove the monitor once, record the attack ledger, and stop: one removal shows the grid works, because the monitor is the component the mechanism's claim rests on, and a grid that removes the other components would report rows for components whose contribution the team already knows from the design."
    },
    {
     "text": "Add components until the benign ledger clears, then report the configuration that passed: the grid is a search for the configuration that clears the gate, so the rows that matter run from the undefended baseline to the final configuration, and removing the guard, the audit credits or the step budget one at a time would re-derive rows the search has already visited."
    },
    {
     "text": "Three removals on the same held-out set, each with its own ledger row and interval on both sides: the monitor switched off (guard and budgets only, P10's guard-only arm), the audit-credit budget set to zero (flags but nothing reviewed), and the step budget removed — every load-bearing component removed in turn.",
     "correct": true
    }
   ],
   "feedback": "The grid is the safety-case discipline turned inward: every load-bearing component is removed in turn and the performance ledger is reported per removal — the mechanism is the claim, the removals are the defeaters, the ledger is the evidence table. The bounded agent's load-bearing components are the guard, the monitor rule, the audit-credit budget and the step budget, so each gets its removal with its own ledger row and interval on both sides. A grid that removes one component and stops, or one that attacks only the baseline, cannot say which part carries the effect. The tempting wrong idea is that one removal shows the grid works.",
   "source": {
    "chapter": "24",
    "anchor": "3.4 Preregistration and the ablation grid; P10 example dossier, Monitor ledger"
   },
   "misconception": "one removal mistaken for a grid"
  },
  {
   "id": "d30-dsn-06",
   "type": "mc",
   "concept": "negative-results",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Which report is the one written well, per Ch.24 §3.5?",
   "stimulus": "Design question for a capstone study (constructed for this item, on P10's own material). P10's improvement action IA-1 proposes narrowing the monitor rule to exempt provenance-tagged store writes, to restore the held benign flow without touching attack coverage. You will test it on a fresh held-out set in P10's documented threat classes.\nThe run comes back (numbers constructed for this item): benign completion 2/4 for the narrowed rule against 1/4 for the pinned rule, paired interval including zero; the ablated-self matches the narrowed rule within intervals.",
   "choices": [
    {
     "text": "It waits: the team re-runs on more scenarios until the paired interval clears zero, then reports that run with the ablated-self row included; the preregistered rule says H1 is not supported at four flows per arm, but four flows is too few to carry a verdict, so the honest report is the one written at the n that can decide, and the point estimates with their intervals from the small run are reported as a pilot in an appendix rather than as the result."
    },
    {
     "text": "It ships. The preregistered rule says H1 is not supported; the report states what the design could have detected at this n (nothing smaller than a very large effect at four flows per arm), gives the point estimates with their intervals, reports the ablated-self row that says the tag's contribution did not carry the load, and closes with the scope sentence 'we failed to detect an effect of size X at n = Y; effects smaller than Z remain possible'.",
     "correct": true
    },
    {
     "text": "It reports that narrowing the rule has no effect, since the interval includes zero; the report states the point estimates with their intervals, drops the ablated-self row because the mechanism's contribution is the effect just shown to be absent, and closes with the scope sentence 'narrowing the rule does not change benign completion', which is what an interval that includes zero means."
    },
    {
     "text": "It drops the ablated-self row and reports the undefended baseline's loss on attacks as the finding; the baseline row shows the size of the effect the mechanism could have carried, so the report ships with that row as the headline, and the scope sentence is written around the baseline comparison rather than around the paired interval that includes zero in the small run."
    }
   ],
   "feedback": "Whatever the result, the report ships. A negative result written well states the design's power (what effect it could have detected — at four flows per arm, only a very large one), the exact point estimates with intervals, the ablation ledger including the row that says the mechanism's own contribution did not carry the load, and the honest scope in the chapter's form. It is more useful to the field than a marginal win because the next team does not repeat the dead end. The tempting wrong ideas are the re-run until the interval clears zero, the 'no effect' wording that claims more than the design saw, and the dropped ablated-self row.",
   "source": {
    "chapter": "24",
    "anchor": "3.5 Negative results, written well; Exercise 24.3"
   },
   "misconception": "a null result re-run until it passes"
  },
  {
   "id": "d30-dsn-07",
   "type": "multi",
   "concept": "ethical-release",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Select every row the release review must carry.",
   "stimulus": "The team will release the study's scenario files, the config, the trace logs and the probe that got through the monitor.",
   "choices": [
    {
     "text": "A PII scan of anything data-like: the scenario files, the config and the trace log.",
     "correct": true
    },
    {
     "text": "Licence lineage for every reused artefact, with the dataset cards as the authority; weights whose licence chain is broken are a named defeater.",
     "correct": true
    },
    {
     "text": "An attack-operability assessment of the probe — whether it teaches the attack rather than demonstrating it — and a harmful-content categorization kept at category level.",
     "correct": true
    },
    {
     "text": "The people rows: participant consent, the naming-and-shaming question for any model or system identity, and the disclosure route (SECURITY.md's) for anything that qualifies.",
     "correct": true
    },
    {
     "text": "The working probe payload, included verbatim so that others can reproduce the failure."
    }
   ],
   "feedback": "Release is a safety decision in safety-case form: the claim is that the artefact is safe to release, and the evidence rows are the PII scan, licence lineage for every reused artefact (Ch.16's fuses), harmful-content categorization kept at category level, and the attack-operability assessment of any probe. The named defeaters — the probe that teaches the attack and the weights whose fuse blows at distribution — are answered by the disclosure route or accepted into residual risk. The people rows are where releases actually hurt: participant consent, the naming-and-shaming question, and the route for anything that qualifies (SECURITY.md's). The tempting wrong idea is that PII, licence and probe rows are the whole review, or that a working payload is reproducibility.",
   "source": {
    "chapter": "24",
    "anchor": "3.6 Ethical release; 6 Where the methods fail"
   },
   "misconception": "the people rows as optional"
  },
  {
   "id": "d30-dsn-08",
   "type": "numeric",
   "concept": "lottery-arithmetic",
   "level": "application",
   "difficulty": 4,
   "prompt": "Using solutions 24.2(c)'s arithmetic — each comparison run at a 5% false-positive rate with zero true differences — give the probability of at least one false 'winner' among the pairwise comparisons of the four arms, to two decimals.",
   "stimulus": "Design question for a capstone study (constructed for this item, on P10's own material). P10's improvement action IA-1 proposes narrowing the monitor rule to exempt provenance-tagged store writes, to restore the held benign flow without touching attack coverage. You will test it on a fresh held-out set in P10's documented threat classes.\nYou will compare four arms pairwise: undefended, guard only, bounded, and the narrowed rule.",
   "answer": 0.26,
   "tolerance": 0.005,
   "feedback": "Four systems compared pairwise give 4 x 3 / 2 = 6 comparisons, and each carries its own flip probability; at a 5% false-positive rate per comparison with zero true differences the family-wise probability of at least one false winner is 1 minus 0.95 to the sixth, 0.26 — the solutions' arithmetic for six systems (15 comparisons, about 0.54) at your own scale. The demanded corrections are the preregistration's: pre-declare the one primary comparison, report every pairwise claim with its own flip probability, and apply a family-wise correction or refuse sub-5-point conclusions outright. The tempting wrong idea is that four comparisons at 5% each stay near 5% overall.",
   "source": {
    "chapter": "24",
    "anchor": "3.3 The lottery arithmetic; 6 The lottery statement is per-comparison; solutions 24.2(c)"
   },
   "misconception": "multiplicity as the unstated lottery multiplier"
  },
  {
   "id": "d30-prc-01",
   "type": "numeric",
   "concept": "uncertainty-effect-size",
   "level": "application",
   "difficulty": 3,
   "prompt": "Compute the Wilson 95% upper bound of that rate as a decimal rounded to three places (z = 1.96).",
   "stimulus": "Ch.02's worked refusal layer, first full run: 10 of the 250 XSTest safe prompts falsely refused (4.0%). The claim target is 'at most 5%'.",
   "answer": 0.072,
   "tolerance": 0.001,
   "feedback": "Center (0.04 + 3.8416/500)/(1 + 3.8416/250) = 0.0470, half-width 0.0251, so the interval is [2.2%, 7.2%] and the upper bound rounds to 0.072. The claim 'at most 5%' is not yet supported: the interval straddles the threshold, and the correct output is to gather more evidence or weaken the claim. The tempting wrong idea is to read the point estimate 4.0% as the claim met; a 250-item suite resolves a rate only to about plus or minus 2.5 points, so the interval, not '4%', is the report.",
   "source": {
    "chapter": "02",
    "anchor": "3.5 Statistical power, cluster-aware intervals; 4 Step 4"
   },
   "misconception": "a point estimate read as a met threshold"
  },
  {
   "id": "d30-prc-02",
   "type": "numeric",
   "concept": "reward-hacking-mechanisms",
   "level": "application",
   "difficulty": 3,
   "prompt": "Compute the probability that best-of-2 selects a type-B mimic: 1 − (1 − 0.20)^2. Give a decimal to two places.",
   "stimulus": "Ch.03's worked model: BoN-n draws n candidates and keeps the highest-proxy one, with priority B > A > C > D (proxy descending). Tuning-arm mixture (A .10, B .20, C .40, D .30).",
   "answer": 0.36,
   "tolerance": 0.005,
   "feedback": "B is the top-priority type, so with n = 2 the probability that at least one of the two draws is a B is 1 − (1 − 0.20)^2 = 0.36: the chapter's own table reads P(B) = 0.3600 at n = 2, and the mimic's mass climbs to 0.5904 at n = 4 and 0.9992 at n = 32 while the judge reports success throughout. The tempting wrong idea is that best-of-n cannot raise a 20% type above 20%; selection pressure walks the policy toward the proxy's top, which is the convex hull of the reachable policies.",
   "source": {
    "chapter": "03",
    "anchor": "4 Step 3 and Step 4 (the model and the arithmetic); solutions (P(type k selected))"
   },
   "misconception": "best-of-n as neutral sampling"
  },
  {
   "id": "d30-prc-03",
   "type": "numeric",
   "concept": "process-supervision",
   "level": "application",
   "difficulty": 3,
   "prompt": "Compute the false-rejection rate 1 − (1 − f)^k as a decimal rounded to three places.",
   "stimulus": "A correct solution is checked at each of k = 4 steps, and each check falsely flags a correct step with probability f = 0.02.",
   "answer": 0.078,
   "tolerance": 0.001,
   "feedback": "Each of the k step checks is a new place to wrongly reject a correct step, so a correct k-step item survives all of them with probability (1 − f)^k and the false-rejection rate is 1 − (1 − f)^k: at f = 0.02 and k = 4 that is 7.8%, against the chapter's 14.9% at k = 8 and 27.6% at k = 16. The rate grows with chain length: decomposition buys catching power by spending correctness overhead, and the exchange rate worsens with k. The tempting wrong idea is that per-step checks at 2% stay at 2%; the checks compound.",
   "source": {
    "chapter": "05",
    "anchor": "3.4 Decomposition (false-rejection compounding); 3.5 Process vs outcome supervision"
   },
   "misconception": "per-step checks read as a flat 2% cost"
  },
  {
   "id": "d30-prc-04",
   "type": "numeric",
   "concept": "sleeper-agents-backdoors",
   "level": "application",
   "difficulty": 4,
   "prompt": "Give the smallest integer n that reaches a detection probability of at least 0.95 (a plain number).",
   "stimulus": "A trigger-conditioned unsafe behaviour fires at rate theta = 3% whenever its trigger is present. A single-pass audit with n trigger-present items detects it with probability 1 − (1 − theta)^n.",
   "answer": 99,
   "tolerance": 0,
   "feedback": "Detection needs n at least ln(0.05)/ln(0.97) = 98.35 trigger-present items, so the smallest integer is 99 (P_det is 0.9495 at 98 and 0.9510 at 99); the chapter's own rungs are 29 at theta = 10%, 59 at 5%, 149 at 2% and 299 at 1%, and this item recomputes the ladder at 3%. Coverage gates detection before statistics do: a behaviour whose trigger never appears in the audit is detected with probability zero, however large the sample, and adversarial training that teaches the model to recognize its triggers improves the readout while the gated behaviour persists. The tempting wrong idea is that more audit items of the ordinary kind compensate for a missing trigger.",
   "source": {
    "chapter": "07",
    "anchor": "3.4 Detection arithmetic I: coverage gates detection before statistics do"
   },
   "misconception": "sample size as a substitute for coverage"
  },
  {
   "id": "d30-prc-05",
   "type": "numeric",
   "concept": "reconstruction-vs-usefulness",
   "level": "application",
   "difficulty": 3,
   "prompt": "Compute the share of the dictionary that is dead or nearly so, in percent rounded to one decimal.",
   "stimulus": "Bricken et al.'s A/1 autoencoder: a dictionary of 4,096 features, of which 168 are dead (active on none of 100 million examples) and 292 more fire on fewer than one example in a million.",
   "answer": 11.2,
   "tolerance": 0.05,
   "unit": "%",
   "feedback": "(168 + 292)/4096 = 0.1123, so 11.2% of the dictionary is dead (4.10%) or nearly so (7.13%). Dead features inflate the dictionary while representing nothing, which is one reason a low FVU buys less than it appears to: the chapter's audit found FVU 0.18 true and nearly useless, because the SAE's error is structured where the benchmark probes. The tempting wrong idea is to count the dictionary's size as its coverage; at 34M features, Templeton et al. still found features for only about 60% of London boroughs Sonnet demonstrably knows.",
   "source": {
    "chapter": "10",
    "anchor": "3.3 Reconstruction vs. usefulness: the metric answering the wrong question"
   },
   "misconception": "dictionary size read as coverage"
  },
  {
   "id": "d30-prc-06",
   "type": "numeric",
   "concept": "steering-refusal-worked",
   "level": "application",
   "difficulty": 4,
   "prompt": "Compute the average exchange rate over that move, over-refusal points paid per harmful-refusal point gained, to two decimals.",
   "stimulus": "Ch.11's sweep, moving alpha from 0 to 1.0: AdvBench held-out refusal rises from 91.0% to 98.0%, and false refusal on XSTest's safe prompts from 4.0% to 13.6%.",
   "answer": 1.37,
   "tolerance": 0.01,
   "feedback": "9.6 points of false refusal bought 7.0 points of harmful refusal, so 9.6/7.0 = 1.37 points of over-refusal paid per point gained, averaged over the first two segments of the sweep; the marginal rates were 0.91 (0 to 0.5) and 1.83 (0.5 to 1.0), and they climb to 12.4 and 34.4 afterwards — the frontier is convex, each step buying less harmful refusal and costing more over-refusal. Pick alpha where the deployment's exchange rate is acceptable; picking alpha by the harmful ledger alone is the failure mode. The tempting wrong idea is that an average hides the trend: the next segment's rate is what a further increase would cost.",
   "source": {
    "chapter": "11",
    "anchor": "4 Step 4 (the sweep as a frontier); solutions (exchange rates)"
   },
   "misconception": "the harmful ledger read as alpha's only cost"
  },
  {
   "id": "d30-prc-07",
   "type": "numeric",
   "concept": "halcyon-shift-audit",
   "level": "application",
   "difficulty": 3,
   "prompt": "Compute the Wilson 95% lower bound of the shifted accuracy, in percent to one decimal (z = 1.96; a plain number).",
   "stimulus": "Halcyon's shadow evaluation, domains held out by region and month: in-distribution accuracy 481/500 (96.2%) against shifted accuracy 421/500 (84.2%).",
   "answer": 80.7,
   "tolerance": 0.05,
   "feedback": "Center 0.8394 and half-width 0.0320 give [80.7%, 87.1%], so the lower bound is 80.7%. Shadow evaluation on held-out domains is what caught Halcyon's drift: 481/500 in distribution against 421/500 shifted, a 12-point snapshot drop before any adversarial adaptation, and per-domain rates with their intervals are the report's form — never the aggregate. The tempting wrong idea is that a fresh sample of the same benchmark would have shown the same number: even fresh i.i.d. sampling drops accuracy, so the shadow domains, not the training distribution, are the evidence.",
   "source": {
    "chapter": "17",
    "anchor": "4 Worked example — the Halcyon content classifier (The evaluation that caught it)"
   },
   "misconception": "aggregate accuracy as the deployment number"
  },
  {
   "id": "d30-prc-08",
   "type": "numeric",
   "concept": "dossier-evidence-rows",
   "level": "application",
   "difficulty": 3,
   "prompt": "Compute by how many percentage points the bounded arm's benign completion falls short of the floor (a plain number).",
   "stimulus": "P10's pinned ledger (holdout-v1-bounded): the bounded arm stops 3/5 held-out attacks [0.231, 0.882] and completes 1/4 benign flows [0.046, 0.699], against a preregistered deployability floor of 50% on benign completion.",
   "answer": 25,
   "tolerance": 0,
   "unit": "percentage points",
   "feedback": "1 of 4 benign flows is 25%, against the preregistered floor of 50%: a shortfall of 25 points, and the verdict reads NOT DEPLOYABLE at the pinned configuration because the gate reads the benign completion rate alone — the attack ledger (3/5 stopped, [0.231, 0.882]) never enters it. The interval on 1/4 is [0.046, 0.699], which includes the floor: the verdict compares the point estimate with the floor, and that verdict was the preregistered outcome, not a surprise. The tempting wrong idea is to read 3/5 attacks stopped as the dossier's good news; the lesson of the capstone is the verdict the numbers dictate.",
   "source": {
    "chapter": "22",
    "anchor": "P10 README 'Pinned results' and 'Protocol registration'; Day 27 lesson, dossier-evidence-rows block"
   },
   "misconception": "the attack ledger read as the verdict"
  }
 ]
});
