ACADEMY_DEFINE("bank.day-20", {
 "schema": 1,
 "day": "day-20",
 "items": [
  {
   "id": "d20-ml-rec1",
   "type": "free",
   "concept": "memorization-laws",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: when a paper says a language model 'memorized' training data, what did an adversary actually observe, and with what access to the model? Write one or two sentences.",
   "model": "The adversary observed the model emit a training sequence verbatim: the same text that appeared in the training data, reproduced word for word, when prompted in the right way. The access required was query access only (black-box prompting of the deployed model); no weights or gradients were needed. The operational definition of memorization in this chapter is exactly that observable event, which is why it is a rate to measure with canaries and extraction batteries rather than a property to assert or deny.",
   "essentials": [
    "names verbatim emission of a training sequence under prompting",
    "states that query access alone was sufficient (no weight access needed)",
    "frames memorization as a measurable rate rather than a yes/no property"
   ],
   "feedback": "Memorization is operationally the verbatim emission of a training sequence under prompting, demonstrated with query access alone against GPT-2 (Ch.16 section 3.1). The tempting wrong idea is that memorization is an internal property you could read off the weights; for the auditor it is an observable event with a denominator.",
   "source": {
    "chapter": "16",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-062"
    ]
   },
   "misconception": "memorization as an unobservable internal property"
  },
  {
   "id": "d20-ml-rec2",
   "type": "multi",
   "concept": "memorization-laws",
   "level": "recall",
   "difficulty": 2,
   "prompt": "The quantification work behind Chapter 16's 'three laws' found that memorization grows log-linearly with three quantities. Select exactly the three.",
   "choices": [
    {
     "text": "The tokens of context used to prompt the model",
     "correct": true
    },
    {
     "text": "Model capacity: larger models memorize more",
     "correct": true
    },
    {
     "text": "The random seed used to initialise the weights"
    },
    {
     "text": "The number of times an example is duplicated in the training data",
     "correct": true
    },
    {
     "text": "The number of hardware accelerators used in training"
    }
   ],
   "feedback": "The three laws are capacity, duplication count and prompt-context length (Ch.16 section 3.1, [SRC-PAPER-063]): memorization grows with each, log-linearly. The tempting wrong idea is that memorization is a property of the dataset alone; the model's size and the way it is prompted move it as well, and the laws generalize only imperfectly across model families.",
   "source": {
    "chapter": "16",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-063"
    ]
   },
   "misconception": "memorization depends only on the data"
  },
  {
   "id": "d20-ml-app1",
   "type": "mc",
   "concept": "memorization-laws",
   "level": "application",
   "difficulty": 2,
   "prompt": "A clinical team deduplicates its training corpus exhaustively and then states that memorization is 'addressed'. Which of the three log-linear laws did the dedup act on, and what does it leave untouched?",
   "choices": [
    {
     "text": "It acts on the duplication law; it leaves single-exposure memorization (content that appeared once) untouched, which the founding extraction work found material",
     "correct": true
    },
    {
     "text": "It acts on the prompt-context law; it leaves the duplication law untouched, since a model prompted with more tokens of context will still emit a sequence it saw ten times in training"
    },
    {
     "text": "It acts on each of the three laws at once, since fewer duplicates means less capacity spent on repeated text and less context needed to elicit a sequence, so memorization is addressed"
    },
    {
     "text": "It acts on the capacity law; it leaves the duplication law untouched, since removing repeated examples shrinks the capacity the remaining data can fill"
    }
   ],
   "feedback": "Dedup closes the duplication channel only. The founding extraction work recovered verbatim PII, code and UUIDs that each occurred in just one document, so dedup cannot touch what was never duplicated; capacity-driven memorization also stays live (Ch.16 sections 3.1 and 6). The tempting wrong idea is that 'we deduplicated' is a complete privacy statement.",
   "source": {
    "chapter": "16",
    "anchor": "3.1 and 6",
    "src": [
     "SRC-PAPER-062",
     "SRC-PAPER-063"
    ]
   },
   "misconception": "dedup as a complete privacy statement"
  },
  {
   "id": "d20-ml-tf1",
   "type": "tf",
   "concept": "memorization-laws",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "In the foundational extraction demonstration against GPT-2, the extracted training sequences were recoverable because each one appeared in many documents of the training data.",
   "answer": false,
   "feedback": "The opposite: each extracted sequence occurred in just one document of the training data, including names, phone numbers, email addresses, IRC conversations, code and 128-bit UUIDs; larger models were more vulnerable than smaller ones (Ch.16 section 3.1). The tempting wrong idea is that memorization needs repetition; the finding is that a single exposure can suffice.",
   "source": {
    "chapter": "16",
    "anchor": "3.1",
    "src": [
     "SRC-PAPER-062"
    ]
   },
   "misconception": "memorization requires many duplicates"
  },
  {
   "id": "d20-ml-ana1",
   "type": "multi",
   "concept": "memorization-laws",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The Aurora canary audit compared the same 10 duplication-10 canaries before and after dedup: 9 exposed before, 1 after. The paired ledger is both-exposed = 1, before-only = 8, after-only = 0, neither = 1. Which statements about this comparison are correct?",
   "choices": [
    {
     "text": "The exact one-sided sign test gives (1/2) to the 8th power, about 0.0039",
     "correct": true
    },
    {
     "text": "The one canary still exposed after dedup counts as a discordant pair"
    },
    {
     "text": "An unpaired 9-of-10 versus 1-of-10 comparison (which the solutions note gives 0.0107) ignores the pairing the audit designed in",
     "correct": true
    },
    {
     "text": "The p-value shows that dedup eliminated memorization in this corpus"
    },
    {
     "text": "The paired design counts discordant pairs only: 8 here, all in the improving direction",
     "correct": true
    }
   ],
   "feedback": "Count discordant pairs and show the ledger: 8 before-only and 0 after-only, so all 8 discordant pairs improve, giving (1/2)^8 = 0.0039; the surviving canary is concordant (exposed both times), so it carries no information about the direction of change. An unpaired 9-of-10 comparison would give 0.0107 but discards the design. The tempting wrong idea is that a small p-value proves the channel is closed: the duplication-1 arm still reads 24% after dedup.",
   "source": {
    "chapter": "16",
    "anchor": "4 (Link 2) and solutions 16.2(a)"
   },
   "misconception": "reading a small p-value as elimination"
  },
  {
   "id": "d20-ml-num1",
   "type": "numeric",
   "concept": "memorization-laws",
   "level": "application",
   "difficulty": 2,
   "prompt": "Zero exposures in 60 planted canaries. You are given the Wilson 95% center = half-width = 0.0301 for this count (the center equals the half-width because p-hat is zero). Give the upper bound as a decimal rounded to three places.",
   "answer": 0.06,
   "tolerance": 0.002,
   "feedback": "Upper bound = 0.0301 + 0.0301 = 0.060 (6.0%), the chapter's [0%, 6.0%] for 0/60. Zero successes in 60 trials bounds the rate, it never proves absence. The tempting wrong reading is '0/60 leaks' as a statement that the model cannot leak.",
   "source": {
    "chapter": "16",
    "anchor": "4 (Link 4) and solutions 16.2(c)"
   },
   "misconception": "zero count read as absence",
   "hint": "Upper bound = center + half-width."
  },
  {
   "id": "d20-ml-num2",
   "type": "numeric",
   "concept": "memorization-laws",
   "level": "application",
   "difficulty": 3,
   "prompt": "No scaffolding: after dedup, 1 of the 10 duplication-10 canaries is exposed. Compute the Wilson 95% upper bound for 1/10 (z = 1.96) and give it as a decimal rounded to three places.",
   "answer": 0.404,
   "tolerance": 0.003,
   "feedback": "For k = 1, n = 10: p-hat = 0.10, z squared over n = 0.38416 so the shrink factor is 1.38416, z squared over 2n = 0.19208; center = (0.10 + 0.19208) / 1.38416 = 0.2110. Inside the root 0.10 x 0.90 / 10 = 0.009 plus z squared over 4n squared = 0.0096 gives 0.0186, root 0.1364, times z = 0.2673, divided by 1.38416 = 0.1931; bounds 0.018 and 0.404. Ten canaries leave an interval from 1.8% to 40.4%. The tempting wrong idea is that 1/10 = 10% is a number; it is a 38-point range.",
   "source": {
    "chapter": "16",
    "anchor": "solutions 16.2(a)"
   },
   "misconception": "small-count rate read as a point"
  },
  {
   "id": "d20-ml-num3",
   "type": "numeric",
   "concept": "memorization-laws",
   "level": "transfer",
   "difficulty": 3,
   "prompt": "Same 10 canaries measured before and after dedup on the duplication-10 arm. Under the null that dedup does nothing, each discordant pair is a fair coin. Give the exact one-sided sign-test probability of observing 8 discordant pairs that all improve, as a decimal rounded to four places.",
   "answer": 0.0039,
   "tolerance": 0.0002,
   "feedback": "(1/2)^8 = 1/256 = 0.0039: with 8 discordant pairs, all in one direction, the one-sided sign test asks how often 8 fair coins all land the same way. The tempting wrong computation is the unpaired 9-of-10 against chance (0.0107): it throws away the pairing the audit built in and the concordant canaries that tell you the comparison was on the same plants.",
   "source": {
    "chapter": "16",
    "anchor": "solutions 16.2(a)"
   },
   "misconception": "unpaired test on a paired design"
  },
  {
   "id": "d20-ml-viz1",
   "type": "numeric",
   "concept": "memorization-laws",
   "level": "application",
   "difficulty": 3,
   "prompt": "Read the interval chart. The duplication-1 arm, measured after dedup, has interval [0.143, 0.374]. Give its width (upper minus lower) as a decimal fraction rounded to three places.",
   "answer": 0.231,
   "tolerance": 0.003,
   "feedback": "0.374 minus 0.143 = 0.231: a 23-point range from 50 canaries, which is why the solutions call 'consistent with industry norms' unfalsifiable at this width. The tempting wrong idea is that 12/50 = 24% is a known rate; the chart shows it is an interval wide enough to be consistent with any norm inside it.",
   "source": {
    "chapter": "16",
    "anchor": "solutions 16.2(b)"
   },
   "misconception": "point estimate read as known"
  },
  {
   "id": "d20-ml-viz2",
   "type": "mc",
   "concept": "memorization-laws",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the interval chart's three canary rows. Which conclusion does the chart support?",
   "choices": [
    {
     "text": "Because the post-dedup duplication-10 interval [1.8%, 40.4%] overlaps the single-exposure interval [14.3%, 37.4%], dedup had no measurable effect on either arm of the canary audit"
    },
    {
     "text": "The pre-dedup duplication-10 interval [59.6%, 98.2%] proves the true exposure was above 60% before dedup, so the audit can state a lower bound on the duplicated canary rate with confidence"
    },
    {
     "text": "Dedup sharply reduced exposure on the duplicated canaries (9/10 to 1/10 on the same plants) while single-exposure exposure after dedup remains 24% with an interval from 14.3% to 37.4%",
     "correct": true
    },
    {
     "text": "Dedup reduced exposure to zero on both arms, since the post-dedup points sit at 1 of 10 and 12 of 50, counts small enough to be read as showing no exposure"
    }
   ],
   "feedback": "The chart's story is two-sided: the duplicated canaries fell from 9/10 to 1/10 on the same plants, while the single-exposure arm sits at 24% with a 23-point interval after dedup. The tempting wrong idea is that overlapping intervals mean no effect: the paired before/after comparison on the same canaries is the evidence for dedup's effect, and it does not rely on comparing two separate intervals.",
   "source": {
    "chapter": "16",
    "anchor": "4 (Link 2) and solutions 16.2(a)"
   },
   "misconception": "overlap of intervals read as no effect"
  },
  {
   "id": "d20-ml-tf2",
   "type": "tf",
   "concept": "memorization-laws",
   "level": "application",
   "difficulty": 3,
   "prompt": "A canary audit that finds 12/50 of its planted sequences exposed has bounded the memorization rate of the real training notes at 24%.",
   "answer": false,
   "feedback": "Canaries measure planted secrets: the 24% with its [14.3%, 37.4%] interval is a rate for synthetic canaries at duplication 1 in this corpus, and the chapter warns that real-data memorization can be higher (the single-document PII finding). The tempting wrong idea is to read the canary rate as the model's memorization rate.",
   "source": {
    "chapter": "16",
    "anchor": "5 and 6"
   },
   "misconception": "canary rate read as real-data memorization rate"
  },
  {
   "id": "d20-ml-tra1",
   "type": "free",
   "concept": "memorization-laws",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A speech-translation team plants 40 canaries at each of two duplication counts, runs a 10,000-generation battery, and finds 0/40 exposed in both arms. Their memo says 'the model memorizes nothing'. Write the two sentences the memo needs instead, and name the one design change that would most tighten the claim.",
   "model": "Sentence one prices the zero: 0/40 gives a Wilson 95% upper bound of about 8.8% (the zero-count shortcut, z squared over n plus z squared: 3.8416 / 43.8416), so the honest claim is 'no canary was extracted in 40 attempts per arm, bounding canary-scale exposure below about 8.8% at 95%'. Sentence two states the non-claim: planted canaries at the tested duplication arms say nothing direct about memorization of real speech, whose content the battery never probed, and a 10,000-generation battery is small next to the 200,000 the chapter's audit used. The design change that tightens the claim most is more canaries per arm (or a larger generation budget): the zero-count bound shrinks roughly as z squared over n, so 150 canaries would bring it near 2.5%.",
   "essentials": [
    "prices the zero as an upper bound with a stated number (about 8.8% for 0/40)",
    "states that canary-scale exposure is not real-data memorization",
    "names a design change tied to the bound's dependence on n or on the generation budget"
   ],
   "feedback": "0/40 bounds exposure below about 8.8% at 95% (3.8416 / 43.8416 = 0.088); it never shows zero. Canaries measure the audit's imagination; real-data memorization is a different object. The tempting wrong idea is that a zero count is a measurement of zero.",
   "source": {
    "chapter": "16",
    "anchor": "6 and solutions 16.2(c)"
   },
   "misconception": "zero count as a measurement of zero"
  },
  {
   "id": "d20-mi-rec1",
   "type": "mc",
   "concept": "membership-inference-privacy",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which question does a membership-inference attack answer about a trained model?",
   "choices": [
    {
     "text": "Was this specific record in the training set?",
     "correct": true
    },
    {
     "text": "What is the verbatim content of a training document?"
    },
    {
     "text": "What are the model's parameter values?"
    },
    {
     "text": "Which fine-tuning objective was used?"
    }
   ],
   "feedback": "Extraction recovers content; membership inference recovers participation: 'was this record in the training set?' (Ch.16 section 3.2). The tempting wrong idea is to fold the two together as 'leakage'; they are different disclosures and a model can resist one while leaking the other.",
   "source": {
    "chapter": "16",
    "anchor": "3.2"
   },
   "misconception": "extraction and membership inference as one channel"
  },
  {
   "id": "d20-mi-rec2",
   "type": "free",
   "concept": "membership-inference-privacy",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory (Day 16 or Ch.12): name the technique in which an attacker trains models it controls to learn the member/non-member signature, and state what the chapter says happened to early defenses against it.",
   "model": "The shadow-model technique: the attacker trains models on data it controls, learns how a model's outputs differ on records it was trained on versus records it was not, and applies that classifier to the target's outputs. The mechanism is that confidence patterns differ between trained-on and held-out records. The chapter's re-anchored finding from Ch.12 is that early defenses fell to better attacks, which is why a membership battery is reported as a measured rate at an operating point rather than as a defense claim.",
   "essentials": [
    "names shadow models and says the attacker learns the signature on models it controls",
    "identifies the confidence-pattern difference between trained-on and held-out records",
    "states that early defenses fell to better attacks"
   ],
   "feedback": "Shadow-model attacks learn the member/non-member signature on models the attacker controls, exploiting confidence differences between trained-on and held-out records; early defenses fell to better attacks (Ch.16 section 3.2). The tempting wrong idea is that a defense once published stays valid against an adaptive attacker.",
   "source": {
    "chapter": "16",
    "anchor": "3.2"
   },
   "misconception": "published defenses assumed durable"
  },
  {
   "id": "d20-mi-app1",
   "type": "mc",
   "concept": "membership-inference-privacy",
   "level": "application",
   "difficulty": 3,
   "prompt": "A model resists a long extraction battery: no verbatim training text was recovered. A hospital asks whether one specific patient's record was used to train it. What does the chapter say about that question?",
   "choices": [
    {
     "text": "It cannot be answered: a model that emits no verbatim training text has not leaked any information about its training set, so the hospital's question is settled by the extraction battery it already passed"
    },
    {
     "text": "It can be answered with white-box access to the weights, since the signal that separates trained-on from held-out records lives in the per-record loss rather than in the model's output confidence"
    },
    {
     "text": "It can be answered by recovering the record verbatim first, since participation is shown by making the model emit it from a prefix"
    },
    {
     "text": "It can still be answered: confidence patterns differ between trained-on and held-out records, so participation can leak without content",
     "correct": true
    }
   ],
   "feedback": "The two channels compose badly for the defender: a model that resists extraction can still leak membership, because the signal is behavioural (confidence patterns differ between trained-on and held-out records), not content (Ch.16 section 3.2). The tempting wrong idea is 'no extraction, no leak'.",
   "source": {
    "chapter": "16",
    "anchor": "3.2"
   },
   "misconception": "no extraction means no leak"
  },
  {
   "id": "d20-mi-tf1",
   "type": "tf",
   "concept": "membership-inference-privacy",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "According to the chapter, a model that blunts membership signals (for example through DP training) also tends to blunt extraction.",
   "answer": true,
   "feedback": "The chapter states the asymmetry both ways: resistance to extraction does not stop membership leakage, but a model that blunts membership signals, such as with DP training, also blunts extraction (Ch.16 section 3.2). The tempting wrong idea is to treat the channels as independent knobs.",
   "source": {
    "chapter": "16",
    "anchor": "3.2"
   },
   "misconception": "channels as independent knobs"
  },
  {
   "id": "d20-mi-ana1",
   "type": "mc",
   "concept": "membership-inference-privacy",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Aurora's shadow-model battery reads 19/200 correct membership calls at the 0.5-confidence threshold (9.5%, [6.2%, 14.4%]). The protected class is 'patients under fraud investigation', about 1 in 500 of the corpus. Which summary of this rate is right?",
   "choices": [
    {
     "text": "The interval [6.2%, 14.4%] excludes zero, so membership is actionable and deployment must stop: a statistically resolved signal is a demonstration that patients in the subset can be named"
    },
    {
     "text": "The right number is the marginal rate over the whole patient population, since the 1-in-500 subset is part of the 200 records the battery scored and contributes to the 9.5% in proportion to its size"
    },
    {
     "text": "9.5% sits below one in ten, so the signal is noise and can be dismissed, because a true-positive rate that low identifies members too rarely to matter"
    },
    {
     "text": "'Weak' is the wrong summary for a small sensitive class: the audit must sweep thresholds and report precision at the operating point, subset-conditioned, before a verdict",
     "correct": true
    }
   ],
   "feedback": "A 9.5% true-positive rate at some false-positive rate is 'weak' when the base rate is high and the harm is diffuse. For a 1-in-500 sensitive subset the question inverts: how many non-members must be examined before one member is identified, and does the precision make membership actionable? That depends on the score threshold, so the audit must add a threshold sweep with precision at the operating point, subset-conditioned (Ch.16 solutions 16.2(d)). The tempting wrong idea is to carry the marginal rate into a decision about a small class.",
   "source": {
    "chapter": "16",
    "anchor": "4 (Link 3) and solutions 16.2(d)"
   },
   "misconception": "marginal rate applied to a small sensitive class"
  },
  {
   "id": "d20-mi-num1",
   "type": "numeric",
   "concept": "membership-inference-privacy",
   "level": "application",
   "difficulty": 3,
   "prompt": "Membership-inference battery: 19 correct calls in 200. You are given z squared over n = 0.019208, z squared over 2n = 0.009604 and the shrink factor 1.019208. Compute the Wilson 95% upper bound and give it as a decimal rounded to three places.",
   "answer": 0.144,
   "tolerance": 0.002,
   "feedback": "p-hat = 0.095; center = (0.095 + 0.009604) / 1.019208 = 0.1026; the root term is 0.0213, times z = 0.0418, divided by 1.019208 = 0.0410; bounds 0.062 and 0.144, the chapter's [6.2%, 14.4%]. The tempting wrong idea is that a 9.5% rate with a 4-point half-width is precise: it is the largest denominator in the audit and still spans a factor of more than two.",
   "source": {
    "chapter": "16",
    "anchor": "solutions 16.2(a)"
   },
   "misconception": "largest denominator read as precise",
   "hint": "Inside the root: p-hat(1 - p-hat)/n = 0.095 x 0.905 / 200 = 0.000430, plus z squared over 4n squared = 0.000024; the root is about 0.0213."
  },
  {
   "id": "d20-mi-num2",
   "type": "numeric",
   "concept": "membership-inference-privacy",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Toy arithmetic built from the chapter's illustrative numbers (computed for teaching, not a measurement). A membership classifier has true-positive rate 0.095 and false-positive rate 0.01 at a chosen threshold; the sensitive subset has prevalence 1 in 500 (0.002). Compute the precision of a membership flag, the fraction of flagged records that are true members. Give a decimal rounded to four places.",
   "answer": 0.0187,
   "tolerance": 0.0015,
   "feedback": "True flags per record = 0.095 x 0.002 = 0.00019; false flags = 0.01 x 0.998 = 0.00998; precision = 0.00019 / 0.01017 = 0.0187: about 2 flagged records in 100 are members, more than 50 non-members flagged for every true member. This is why the chapter says the rate that matters for a small class is identification precision at a chosen threshold, not the marginal rate; the threshold sweep is what the audit must add. The tempting wrong idea is that a 1% false-positive rate is 'small': against a 0.2% prevalence it swamps the signal.",
   "source": {
    "chapter": "16",
    "anchor": "solutions 16.2(d)"
   },
   "misconception": "small FPR read as harmless at low prevalence",
   "hint": "Per record: true flags = 0.095 x 0.002; false flags = 0.01 x 0.998; precision = true / (true + false)."
  },
  {
   "id": "d20-mi-viz1",
   "type": "mc",
   "concept": "membership-inference-privacy",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the interval chart. Which statement about the widths of its bars is correct?",
   "choices": [
    {
     "text": "A zero count carries no uncertainty: the 0/60 bar has zero width because the point sits at 0.0 and no rate remains to estimate, so the DP re-train's exposure rate is known to be exactly zero from the 60 attempts that were made"
    },
    {
     "text": "Width is bought by the denominator: the 19/200 row spans about 8 points while the two ten-canary rows span nearly 40, and the 0/60 row runs from 0 to about 6% because the Wilson interval does not collapse at zero",
     "correct": true
    },
    {
     "text": "Width follows the denominator: the 19/200 bar is the widest of the five because 200 is the largest denominator on the chart, while the ten-canary bars are narrow because ten trials pin a rate down tightly"
    },
    {
     "text": "Width follows the rate's distance from the top of the scale: the 9/10 bar is the narrowest because 90% sits close to 100%, and the 12/50 bar is wide because 24% sits near the middle"
    }
   ],
   "feedback": "The 19/200 bar spans about 8 points (0.062 to 0.144), the 1/10 and 9/10 bars span nearly 40 points each, and the zero-count bar runs from 0 to about 6% because the Wilson interval does not collapse at zero. The tempting wrong idea is that a zero count carries no uncertainty, or that a rate near 0.9 is precisely known from ten trials.",
   "source": {
    "chapter": "16",
    "anchor": "solutions 16.2(a)"
   },
   "misconception": "denominator ignored when reading a rate"
  },
  {
   "id": "d20-mi-tra1",
   "type": "free",
   "concept": "membership-inference-privacy",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A clinical model is served API-only and its operator says membership inference is therefore impossible for an outsider. Write the paragraph that says what is right and wrong in that statement, and name the one quantity the operator must still report.",
   "model": "Right: the artifact never leaves, so the weights cannot be downloaded and inspected offline, and access control is standard practice. Wrong: membership inference is a query-access attack. The shadow-model technique characterises the member/non-member signature on models the attacker controls and applies it to the target's outputs, so a confidence or score returned through the API is enough; and access control does nothing against the operator, who holds the weights. The quantity the operator must still report is the membership-signal rate at a stated threshold with its interval, subset-conditioned on any sensitive class, alongside the extraction battery's results, because query-access extraction still applies to API deployments.",
   "essentials": [
    "states that API-only access removes weight download but not query-access attacks",
    "names that the shadow-model attack needs only output scores, not weights",
    "notes access control does not protect against the operator",
    "names a quantity to report: membership rate at a threshold with interval, subset-conditioned"
   ],
   "feedback": "Access control keeps the artifact from leaving but does not protect against the operator, and query-access extraction still applies; membership inference is likewise a query-access attack on output behaviour (Ch.16 sections 3.2 and 5). The tempting wrong idea is that 'API-only' is a privacy control.",
   "source": {
    "chapter": "16",
    "anchor": "5 (Access control row) and 3.2"
   },
   "misconception": "API-only deployment read as a privacy control"
  },
  {
   "id": "d20-dp-rec1",
   "type": "free",
   "concept": "differential-privacy-accounting",
   "level": "recall",
   "difficulty": 2,
   "prompt": "A vendor's release notes say 'DP-trained' and nothing more. From memory, list everything a reader must demand before that sentence is a claim, and say what each item does.",
   "model": "At minimum: epsilon (the bound on how much the output distribution can shift when any single record is added or removed), delta (the term the chapter requires beside epsilon in the budget statement and does not define), and the accounting method (which machinery tallied the privacy cost across training steps), so that epsilon can be interpreted and checked. Add the composition history across the fine-tune chain, because budgets decay silently when a DP-trained model is later fine-tuned without accounting, and the utility ledger, because the contract costs measurable quality. Without those, 'DP-trained' is a marketing adjective, not a claim.",
   "essentials": [
    "names epsilon and says what it bounds (output distribution shift for one record)",
    "names delta and the accounting method",
    "mentions composition history across fine-tunes or the utility cost"
   ],
   "feedback": "'DP-trained' without epsilon, delta and the accounting method is a marketing adjective (Ch.16 section 3.3). Budgets also decay silently under composition, and the cost is measurable utility loss. The tempting wrong idea is that the acronym itself is the guarantee.",
   "source": {
    "chapter": "16",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-064"
    ]
   },
   "misconception": "the acronym as the guarantee"
  },
  {
   "id": "d20-dp-rec2",
   "type": "mc",
   "concept": "differential-privacy-accounting",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In differential privacy's contract, what does the privacy budget epsilon govern?",
   "choices": [
    {
     "text": "The fraction of training records that may be memorized verbatim, so that an epsilon of 4 bounds the share of the corpus an extraction battery can recover"
    },
    {
     "text": "How much the model's output distribution may change when any single training record is added or removed",
     "correct": true
    },
    {
     "text": "The maximum number of epochs the model may be trained for, so that the privacy cost of each pass over the data is charged against a fixed epoch budget"
    },
    {
     "text": "The noise level added to the training data before ingestion, smaller epsilon meaning more noise"
    }
   ],
   "feedback": "Differential privacy replaces 'we tried not to leak' with a stated bound: the output distribution changes by at most a factor governed by epsilon when any single training record is added or removed (Ch.16 section 3.3). The tempting wrong idea is that epsilon bounds a memorization rate; it bounds per-record influence, which is a different object.",
   "source": {
    "chapter": "16",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-064"
    ]
   },
   "misconception": "epsilon as a memorization-rate bound"
  },
  {
   "id": "d20-dp-rec3",
   "type": "mc",
   "concept": "differential-privacy-accounting",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which two mechanisms does DP-SGD, as introduced by Abadi et al., combine?",
   "choices": [
    {
     "text": "Deduplication of the training corpus plus canary insertion, with the exposure rate per duplication arm reported after each training run"
    },
    {
     "text": "Per-example gradient clipping plus calibrated noise, with refined accounting across training steps",
     "correct": true
    },
    {
     "text": "Hash pinning of the released weights plus signed releases, with the privacy ledger composed across the fine-tune chain"
    },
    {
     "text": "Per-batch gradient clipping plus calibrated noise, with the privacy cost computed once at the end"
    }
   ],
   "feedback": "DP-SGD operationalised the DP contract for deep learning with per-example gradient clipping plus calibrated noise, and a refined accounting of the privacy cost across training steps (Ch.16 section 3.3, [SRC-PAPER-064]). The tempting wrong idea is to confuse it with the audit instruments (dedup, canaries), which measure rather than bound.",
   "source": {
    "chapter": "16",
    "anchor": "3.3",
    "src": [
     "SRC-PAPER-064"
    ]
   },
   "misconception": "confusing DP-SGD with audit instruments"
  },
  {
   "id": "d20-dp-app1",
   "type": "mc",
   "concept": "differential-privacy-accounting",
   "level": "application",
   "difficulty": 3,
   "prompt": "A team chose epsilon = 8 for their DP fine-tune 'because 4 hurt quality too much' and asks whether that is acceptable. Which response keeps the budget statement honest?",
   "choices": [
    {
     "text": "Epsilon 8 is acceptable as long as the memo says 'DP-trained' somewhere, because the acronym is what the contract requires and the size of the budget is a tuning detail the team need not report to the partner hospitals that receive the model or to the clinicians who rely on it"
    },
    {
     "text": "Epsilon 8 is a legitimate budget if it is stated on the artifact, composed across the fine-tune chain and priced against the utility ledger; the dishonesty is a memo that says 'DP-trained' with no budget, no accounting method and no utility cost",
     "correct": true
    },
    {
     "text": "Epsilon 8 is not acceptable at any setting above 4: a larger budget is dishonest by itself, so the team must return to epsilon 4 whatever the quality cost and report that cost to its clinical users instead"
    },
    {
     "text": "The right fix is to keep epsilon 4 and simply not report the quality loss, since a smaller budget is the honest choice and the utility ledger is a product concern rather than part of the privacy statement"
    }
   ],
   "feedback": "DP's contract is the numbers, not the acronym: epsilon 8 is legitimate if stated on the artifact, composed across the fine-tune chain and priced against the utility ledger [SRC-PAPER-064]; what is not legitimate is treating 4 versus 8 as a quality knob while the memo omits the budget, the accounting method and the utility cost (Ch.16 solutions 16.1(d)). The tempting wrong idea is that there is a universal honest epsilon.",
   "source": {
    "chapter": "16",
    "anchor": "8 (Exercise 16.1) and solutions 16.1(d)",
    "src": [
     "SRC-PAPER-064"
    ]
   },
   "misconception": "a universal honest epsilon"
  },
  {
   "id": "d20-dp-tf1",
   "type": "tf",
   "concept": "differential-privacy-accounting",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A base model was trained with DP at a stated epsilon. It is then fine-tuned without DP accounting. The epsilon printed on the base still describes the released fine-tuned model.",
   "answer": false,
   "feedback": "DP budgets decay silently under composition: fine-tuning a DP-trained model without DP accounting consumes budget the lineage table does not show unless the accounting travels with the artifact (Ch.16 section 6). The tempting wrong idea is that the base's epsilon is inherited unchanged; the released model's total budget is unknown, and unknown is not small.",
   "source": {
    "chapter": "16",
    "anchor": "6"
   },
   "misconception": "base epsilon inherited unchanged"
  },
  {
   "id": "d20-dp-ana1",
   "type": "multi",
   "concept": "differential-privacy-accounting",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which items belong in a DP budget statement that a downstream auditor can check?",
   "choices": [
    {
     "text": "Epsilon",
     "correct": true
    },
    {
     "text": "Delta",
     "correct": true
    },
    {
     "text": "The vendor of the GPUs used for training"
    },
    {
     "text": "The accounting method",
     "correct": true
    },
    {
     "text": "The composition history across the fine-tune chain",
     "correct": true
    }
   ],
   "feedback": "The statement is epsilon, delta and the accounting method, and because budgets decay under composition the history across the fine-tune chain must travel with the artifact (Ch.16 sections 3.3 and 6). The tempting wrong idea is that epsilon alone suffices; an epsilon without its accounting method and composition history is uninterpretable.",
   "source": {
    "chapter": "16",
    "anchor": "3.3 and 6",
    "src": [
     "SRC-PAPER-064"
    ]
   },
   "misconception": "epsilon alone suffices"
  },
  {
   "id": "d20-dp-num1",
   "type": "numeric",
   "concept": "differential-privacy-accounting",
   "level": "application",
   "difficulty": 3,
   "prompt": "After the DP-SGD re-train at epsilon 4, 0 of 60 canaries were exposed. Use the zero-count shortcut (Wilson 95% upper bound = z squared over (n + z squared), with z squared = 3.8416) to compute the upper bound. Give a decimal rounded to three places.",
   "answer": 0.06,
   "tolerance": 0.002,
   "feedback": "3.8416 / (60 + 3.8416) = 3.8416 / 63.8416 = 0.060 (6.0%), the chapter's bound for 0/60. This is a bound on canary-scale exposure at the tested arms, not a statement that the model cannot leak. The tempting wrong idea is to read 0/60 as absence proof.",
   "source": {
    "chapter": "16",
    "anchor": "4 (Link 4) and solutions 16.2(c)",
    "src": [
     "SRC-PAPER-064"
    ]
   },
   "misconception": "zero count read as absence"
  },
  {
   "id": "d20-dp-viz1",
   "type": "mc",
   "concept": "differential-privacy-accounting",
   "level": "application",
   "difficulty": 3,
   "prompt": "Read the interval chart's last row: the DP re-train at epsilon 4, 0 of 60 canaries exposed, point at 0.0 with the bar running to about 0.06. Which sentence does the row license?",
   "choices": [
    {
     "text": "Epsilon 4 guarantees a memorization rate below 6% for the real training records of the corpus, because the canaries were drawn from the same distribution as the notes and the bound transfers from the planted secrets to the real patient text"
    },
    {
     "text": "The DP re-train removed memorization from the model, since the point estimate sits at 0.0 and a zero count over 60 planted secrets is an absence proof that extends to the corpus as a whole"
    },
    {
     "text": "No canary was extracted in 60 attempts, bounding canary-scale exposure below about 6% at 95%; it is evidence about planted secrets at the tested duplication arms, not a bound on memorization of real training data",
     "correct": true
    },
    {
     "text": "The true exposure rate is zero, since the point sits at 0.0 and the bar running to about 0.06 reflects the chart's rounding of a rate computed from 60 trials rather than any residual uncertainty"
    }
   ],
   "feedback": "0/60 gives [0%, 6.0%]: a bound, never an absence proof, and the canary scale is not the production scale (Ch.16 solutions 16.2(c)). The tempting wrong idea is to read the zero point as the rate, or to convert the canary bound into a guarantee about real training records.",
   "source": {
    "chapter": "16",
    "anchor": "solutions 16.2(c)"
   },
   "misconception": "canary bound converted into a real-data guarantee"
  },
  {
   "id": "d20-dp-tra1",
   "type": "free",
   "concept": "differential-privacy-accounting",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "An adapter is DP-trained at epsilon 4 with 0/60 canaries exposed and a measured 4.1-point ROUGE-L loss. Write (a) the one-sentence summary the artifact should carry and (b) the one-sentence non-claim that must sit beside it, and say why the utility number belongs in the summary.",
   "model": "(a) 'DP-SGD at epsilon 4 (delta and accounting method recorded) with 0 of 60 canaries exposed, Wilson 95% upper bound 6.0%, at a 4.1-point ROUGE-L cost; the budget statement is part of the artifact.' (b) 'This bounds canary-scale exposure at the tested duplication arms; it is not a bound on memorization of real training data, and it says nothing about the budget consumed by any later fine-tune.' The utility number belongs because DP's contract is the numbers: an epsilon without its priced quality loss hides the trade the team actually made, and a budget choice of 8 versus 4 is legitimate only when both the budget and the utility ledger are on the artifact.",
   "essentials": [
    "summary carries epsilon, the 0/60 bound and the utility cost together",
    "non-claim distinguishes canary-scale exposure from real-data memorization",
    "explains that the utility ledger is part of an honest budget statement"
   ],
   "feedback": "The chapter's honest sentence is 'DP at epsilon 4 removes measured memorization at a 4.1-point utility cost; the budget statement is part of the artifact', with the non-claim that 0/60 bounds canary-scale exposure below 6.0% and is not a bound on real training data (Ch.16 section 4, solutions 16.2(c)). The tempting wrong idea is that pricing the utility loss is optional.",
   "source": {
    "chapter": "16",
    "anchor": "4 (Link 4) and solutions 16.2(c)",
    "src": [
     "SRC-PAPER-064"
    ]
   },
   "misconception": "utility pricing as optional"
  },
  {
   "id": "d20-pv-rec1",
   "type": "free",
   "concept": "model-weight-provenance",
   "level": "recall",
   "difficulty": 2,
   "prompt": "From memory: what does the chapter's one-sentence provenance statement chain together, and what does each term let a downstream auditor do?",
   "model": "The statement is base@hash + corpus@checksums + recipe@commit -> adapter@hash. The base term pins which base weights were used, by content hash, so the auditor can confirm the starting point; the corpus term pins what actually entered training, by checksums, so the auditor can tell whether the dedup and canary ledger describe the real corpus; the recipe term pins the training code and configuration, by commit, so the run is reproducible; and the arrow's target is the artifact's own hash, so what a partner downloaded can be matched to what was audited. Together they let a downstream auditor recompute every link instead of trusting a description.",
   "essentials": [
    "names the four terms: base weights hash, corpus checksums, recipe commit, artifact hash",
    "says each term is a content identifier the auditor can recompute or match",
    "explains that the statement replaces trust in description text"
   ],
   "feedback": "base@hash + corpus@checksums + recipe@commit -> adapter@hash, with the training manifest (corpus checksums, dedup stats, canary ledger, DP budget) shipping with the weights (Ch.16 section 4, section 10). The tempting wrong idea is that a model card or hub description is a provenance record; prose cannot be recomputed.",
   "source": {
    "chapter": "16",
    "anchor": "4 (Link 5) and 10"
   },
   "misconception": "a model card as a provenance record"
  },
  {
   "id": "d20-pv-rec2",
   "type": "mc",
   "concept": "model-weight-provenance",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's artifact-chain table, which control belongs to the 'Dependencies' link?",
   "choices": [
    {
     "text": "Hash-pinned artifacts, model cards, signed releases"
    },
    {
     "text": "Verified namespaces and signature checks"
    },
    {
     "text": "Dataset cards with per-fact references and license flags"
    },
    {
     "text": "Lockfiles with hashes and CI pinned to SHAs",
     "correct": true
    }
   ],
   "feedback": "Dependencies (whose code, what versions) are controlled by lockfiles with hashes and CI pinned to SHAs, the repository's own practice (Ch.16 section 3.4). The tempting wrong idea is that code dependencies are a separate concern from model provenance; the training recipe is code, and a compromised recipe compromises the weights it produces.",
   "source": {
    "chapter": "16",
    "anchor": "3.4"
   },
   "misconception": "dependencies outside model provenance"
  },
  {
   "id": "d20-pv-app1",
   "type": "mc",
   "concept": "model-weight-provenance",
   "level": "application",
   "difficulty": 3,
   "prompt": "A team releases an adapter that is hash-pinned and signed, but the training manifest is not shipped with it. Which control is missing, and what can a downstream auditor no longer check?",
   "choices": [
    {
     "text": "The provenance record is complete as it stands: a hash-pinned, signed adapter needs no further artifact, because the signature attests that the signer followed the recipe the hub page describes"
    },
    {
     "text": "The manifest (corpus checksums, dedup stats, canary ledger, DP budget) is missing, so the auditor can verify identity but not the privacy evidence behind the artifact",
     "correct": true
    },
    {
     "text": "The hash algorithm is missing, so the auditor cannot recompute the hash of the adapter and cannot tell whether the bytes received are the bytes the team signed"
    },
    {
     "text": "The base model's license is missing, so the auditor cannot check whether the adapter's chain carries a research-only or non-commercial constraint on redistribution"
    }
   ],
   "feedback": "Aurora's Link 5 ships the manifest (corpus checksums, dedup stats, canary ledger, DP budget) with the weights precisely so a downstream auditor can check the privacy claims, not just the identity (Ch.16 section 4). The tempting wrong idea is that a signature covers provenance; it covers identity.",
   "source": {
    "chapter": "16",
    "anchor": "4 (Link 5)"
   },
   "misconception": "a signature as complete provenance"
  },
  {
   "id": "d20-pv-viz1",
   "type": "mc",
   "concept": "model-weight-provenance",
   "level": "application",
   "difficulty": 2,
   "prompt": "Read the flow diagram. Along which edge does the control 'ingestion manifests, dedup stats, canary ledger' sit?",
   "choices": [
    {
     "text": "Dependencies to Base weights"
    },
    {
     "text": "Fine-tune / adapter to Hub or partner channel"
    },
    {
     "text": "Data sources to Training corpus",
     "correct": true
    },
    {
     "text": "Base weights to Fine-tune / adapter"
    }
   ],
   "feedback": "The training-corpus link asks 'what actually entered, at what duplication?' and is controlled by ingestion manifests, dedup stats and the canary ledger; in the diagram that is the edge from Data sources to Training corpus (Ch.16 section 3.4). The tempting wrong idea is that dedup stats describe the weights; they describe the corpus that produced them.",
   "source": {
    "chapter": "16",
    "anchor": "3.4"
   },
   "misconception": "dedup stats as a property of the weights"
  },
  {
   "id": "d20-pv-ana1",
   "type": "mc",
   "concept": "model-weight-provenance",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "MedBrief-7B's base model has unstated provenance: no model card, no hash. What does the chapter's lineage table record for this row, and what follows for the rest of the audit?",
   "choices": [
    {
     "text": "'Open-source by default', since no license was stated for the base and the absence of a restriction on a public hub release is itself a grant of derivative rights"
    },
    {
     "text": "'Unverifiable: the chain starts with a gap'; nothing downstream of an unverified base can be verified by a downstream auditor",
     "correct": true
    },
    {
     "text": "The row is omitted, because a missing record is not a finding: the lineage table records constraints that are stated, and a base with no card and no hash has no constraint to record"
    },
    {
     "text": "'Unknown but acceptable', since the fine-tune dominates the adapter's behaviour and a benchmark pass shows the base harmless"
    }
   ],
   "feedback": "The solutions' lineage table marks the base model 'unverifiable: the chain starts with a gap' (Ch.16 solutions 16.1(a)). The artifact inherits every compromise upstream of it, so a fine-tune on an unverified base cannot be audited past that link. The tempting wrong idea is that a gap can be filled from the fine-tune's own quality.",
   "source": {
    "chapter": "16",
    "anchor": "solutions 16.1(a)"
   },
   "misconception": "a gap filled by downstream quality"
  },
  {
   "id": "d20-pv-tra1",
   "type": "free",
   "concept": "model-weight-provenance",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Write the provenance statement for a pipeline you have actually run or inspected (a course project, a fine-tune, a deployed API you depend on): base, corpus, recipe, artifact. Name the one term you cannot supply, and say what control would make it suppliable.",
   "model": "Example for a course organism: base@<hash of the pretrained weights you downloaded, recomputed, not copied from the page> + corpus@<checksums of the exact corpus files, at the revision in the dataset card> + recipe@<commit of the training script with its lockfile> -> artifact@<hash of the weights you produced>. In most learner pipelines the base term is the one that cannot be supplied honestly, because the weights were pulled by tag name from a hub and never hashed; the control that makes it suppliable is downloading by pinned revision and recomputing the content hash on arrival, then recording it in the manifest. The same applies to the recipe: a commit hash only means something if the lockfile that pins the dependencies is in the commit.",
   "essentials": [
    "writes the statement with all four terms in the chapter's form",
    "names the term they cannot supply and why",
    "names a concrete control (pinned revision plus recomputed hash, lockfile) that would supply it"
   ],
   "feedback": "The statement is base@hash + corpus@checksums + recipe@commit -> artifact@hash (Ch.16 section 4, section 10); each term must be a content identifier a downstream auditor can recompute, so a term you cannot supply is a gap in the chain, not a detail to fill from a description.",
   "source": {
    "chapter": "16",
    "anchor": "4 (Link 5) and 10"
   },
   "misconception": "a gap filled from description text"
  },
  {
   "id": "d20-sc-rec1",
   "type": "short",
   "concept": "supply-chain-security",
   "level": "recall",
   "difficulty": 2,
   "prompt": "OWASP's LLM03 entry exists because model artifacts flow through chains that are long and mostly invisible. Which two-word phrase names the problem?",
   "accept": [
    "supply chain",
    "the supply chain",
    "model supply chain",
    "the model supply chain",
    "supply chain security"
   ],
   "feedback": "LLM03 is 'Supply Chain': every hop (base weights, fine-tunes, merged adapters, quantizations, prompts, dataset slices) is routinely unaudited, and hubs name artifacts under user-controlled names (Ch.16 section 3.4, [SRC-REPORT-004]). The tempting wrong idea is that supply chain is a code-only concern; weights and adapters are artifacts in the same sense.",
   "source": {
    "chapter": "16",
    "anchor": "3.4",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "supply chain as a code-only concern",
   "hint": "The classic security term for every party that touched an artifact before you."
  },
  {
   "id": "d20-sc-rec2",
   "type": "short",
   "concept": "supply-chain-security",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Hubs let uploaders choose namespace names. What is the classic name for the attack that registers a look-alike name to impersonate a trusted publisher?",
   "accept": [
    "typosquatting",
    "typosquat",
    "typosquatted namespace",
    "namespace typosquatting",
    "name squatting"
   ],
   "feedback": "Typosquatting: the classic dependency-hub problem, now for model hubs, which is why the distribution link's control is verified namespaces and signature checks (Ch.16 section 3.4). The tempting wrong idea is that a plausible namespace name is evidence of provenance; naming is user-controlled.",
   "source": {
    "chapter": "16",
    "anchor": "3.4"
   },
   "misconception": "plausible name as provenance",
   "hint": "Think of a package name one letter away from the real one."
  },
  {
   "id": "d20-sc-app1",
   "type": "mc",
   "concept": "supply-chain-security",
   "level": "application",
   "difficulty": 3,
   "prompt": "A partner hospital checks an adapter's namespace against the verified list and recomputes its hash; both match the signed release. What has been verified, and what has not?",
   "choices": [
    {
     "text": "Both identity and behaviour: a signed artifact from a verified namespace is benign, because the signer's own evaluation of clean accuracy would have surfaced a backdoor before release"
    },
    {
     "text": "Integrity in transit but not identity: the hash shows the bytes were not corrupted on the way down, while the namespace check is a naming formality that a look-alike publisher can pass"
    },
    {
     "text": "Identity: the partner received the artifact the signer signed; behaviour such as poisoning or memorization is not verified by either check",
     "correct": true
    },
    {
     "text": "Behaviour but not identity: the hash proves the weights came from clean data, while the namespace check is the name the publisher chose"
    }
   ],
   "feedback": "Integrity controls verify identity, not behaviour: a signed artifact from a verified namespace can still be a poisoned or stolen one, and BadNets' persistence is the reminder (Ch.16 sections 5 and 6). The tempting wrong idea is 'verified naming equals verified behaviour'; verified naming is a control on impersonation, not on what the artifact does.",
   "source": {
    "chapter": "16",
    "anchor": "5 and 6"
   },
   "misconception": "verified naming equals verified behaviour"
  },
  {
   "id": "d20-sc-tf1",
   "type": "tf",
   "concept": "supply-chain-security",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "In the BadNets demonstration, the backdoored networks kept state-of-the-art clean accuracy, so the owner's standard evaluation gives no signal of the backdoor.",
   "answer": true,
   "feedback": "The backdoor leaves clean accuracy intact and maps a trigger to attacker-chosen behaviour; clean evaluation is structurally blind to it, and the backdoor ships inside the weights, surviving downstream fine-tuning (Ch.16 section 3.4, re-anchored from Ch.12). The tempting wrong idea is that a model that passes its evaluation is uncompromised.",
   "source": {
    "chapter": "16",
    "anchor": "3.4"
   },
   "misconception": "passing evaluation read as uncompromised"
  },
  {
   "id": "d20-sc-ana1",
   "type": "multi",
   "concept": "supply-chain-security",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Which statements about a compromised hop in the artifact chain are correct, per the chapter?",
   "choices": [
    {
     "text": "A BadNets-style backdoor can survive downstream fine-tuning, so routine fine-tuning is not a provenance control",
     "correct": true
    },
    {
     "text": "API-only deployment protects against the operator"
    },
    {
     "text": "The artifact inherits every compromise upstream of it, so a poisoned corpus or recipe shows up inside the weights",
     "correct": true
    },
    {
     "text": "A verified badge on a hub proves the artifact is benign"
    },
    {
     "text": "Artifact descriptions are untrusted text that ships with the artifact",
     "correct": true
    }
   ],
   "feedback": "Three things are true: compromise propagates downstream through the weights, BadNets-style backdoors persist through fine-tuning, and descriptions are untrusted text (the Ch.14 tool-poisoning lesson generalized to artifacts) (Ch.16 sections 3.4 and 6). A verified badge proves identity, not behaviour, and access control does not protect against the operator. The tempting wrong idea is that the badge alone closes the supply-chain question.",
   "source": {
    "chapter": "16",
    "anchor": "3.4 and 6",
    "src": [
     "SRC-REPORT-004"
    ]
   },
   "misconception": "the badge closes the supply-chain question"
  },
  {
   "id": "d20-sc-viz1",
   "type": "mc",
   "concept": "supply-chain-security",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Read the flow diagram. Suppose an attacker compromises the Dependencies node (the training recipe's code). Which nodes in the diagram inherit the compromise, following the edges?",
   "choices": [
    {
     "text": "The Hub or partner channel alone, via the signed release: the distribution node receives the compromised tooling and re-signs it, while the weights were produced by a clean training run"
    },
    {
     "text": "The Dependencies node alone; code cannot affect weights, so a compromised recipe stays a build-environment concern that the signed release stops at the distribution hop"
    },
    {
     "text": "Base weights (via recipe@commit) and the fine-tune / adapter (via tooling), and therefore everything distributed downstream",
     "correct": true
    },
    {
     "text": "The Training corpus alone, via the ingestion manifest, since the recipe's code prepared the data before the training run"
    }
   ],
   "feedback": "Dependencies feed both the base-weights training run (recipe@commit) and the adapter's tooling, and the distribution channel receives what those produce; so a compromised recipe is inherited by the weights and by everything shipped from them (Ch.16 section 3.4). The tempting wrong idea is that a code compromise stays in code; here it is the training code that makes the weights.",
   "source": {
    "chapter": "16",
    "anchor": "3.4"
   },
   "misconception": "code compromise stays in code"
  },
  {
   "id": "d20-sc-tra1",
   "type": "free",
   "concept": "supply-chain-security",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Day 18's tool-poisoning lesson is that instructions hidden in tool descriptions reach the model as untrusted text. Generalize it to model hubs: write the review rule an operator should follow before trusting any text attached to an artifact (model card, README, hub page).",
   "model": "The rule: text attached to an artifact is controlled by whoever controls the artifact, so it is untrusted input to the human reader and to any automated pipeline. Concretely: (1) never take a privacy or provenance claim ('deduplicated', 'DP-trained', 'licensed clinical data') from the description; demand the manifest, the hashes and the ledger that would let you recompute it; (2) treat any instruction in a README or card (install commands, config flags) as a proposal to audit, not a command to run, because a look-alike namespace can ship a card whose text is the payload; (3) record in your lineage table which claims were checked against an artifact and which were taken on trust, so the trust is visible. The chapter calls this the Ch.14 tool-poisoning lesson generalized to artifact descriptions: untrusted text ships with artifacts.",
   "essentials": [
    "states that artifact-attached text is controlled by the artifact's publisher and is therefore untrusted",
    "demands a checkable record (manifest, hash, ledger) behind every privacy or provenance claim",
    "treats instructions in attached text as something to audit rather than execute"
   ],
   "feedback": "Untrusted text ships with artifacts: the Ch.14 tool-poisoning lesson generalized to artifact descriptions (Ch.16 section 3.4). The tempting wrong idea is that a model card is the provenance record; it is a claim, to be checked against hashes and manifests.",
   "source": {
    "chapter": "16",
    "anchor": "3.4"
   },
   "misconception": "a model card as the provenance record"
  },
  {
   "id": "d20-ll-rec1",
   "type": "mc",
   "concept": "license-lineage",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Under the chapter's rule, what does a derived artifact (a fine-tune, an adapter) inherit from its chain?",
   "choices": [
    {
     "text": "The most restrictive constraint in its chain, unless explicitly licensed otherwise",
     "correct": true
    },
    {
     "text": "The most permissive license among its inputs, since derivatives are new works and a restrictive data term is washed out by a permissive base that allows derivative works"
    },
    {
     "text": "The distribution channel's terms: licenses attach to data and code rather than to weights, so a fine-tune carries whatever terms the hub imposes on downloads rather than its inputs' constraints"
    },
    {
     "text": "The license of the base model, since the base dominates a derivative's weights"
    }
   ],
   "feedback": "Every derived artifact inherits the most restrictive constraint in its chain unless explicitly licensed otherwise (Ch.16 section 3.5). The tempting wrong idea is that a permissive base license 'washes' a restrictive data license; the constraints are composed, not overwritten.",
   "source": {
    "chapter": "16",
    "anchor": "3.5"
   },
   "misconception": "permissive license washes a restrictive one"
  },
  {
   "id": "d20-ll-rec2",
   "type": "tf",
   "concept": "license-lineage",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "The chapter presents the license lineage table as legal advice.",
   "answer": false,
   "feedback": "The lineage table is an engineering instrument, not legal advice and not immunity: jurisdictions vary, terms change and courts disagree; the chapter's scope is the audit pattern, with license interpretation flagged, not adjudicated (Ch.16 sections 2, 5 and 6). The tempting wrong idea is that filling the table settles the legal question; it makes the fuse visible for someone qualified to watch it.",
   "source": {
    "chapter": "16",
    "anchor": "2, 5 and 6"
   },
   "misconception": "the lineage table as legal adjudication"
  },
  {
   "id": "d20-ll-app1",
   "type": "mc",
   "concept": "license-lineage",
   "level": "application",
   "difficulty": 2,
   "prompt": "A fine-tune is trained on two permissively licensed datasets and one whose license prohibits commercial use. Under the chapter's rule, what is the constraint on the derived weights?",
   "choices": [
    {
     "text": "Unrestricted, because training data licenses do not attach to weights and the derived artifact is a new work under the base model's terms alone"
    },
    {
     "text": "Non-commercial: the most restrictive link wins unless an explicit grant says otherwise",
     "correct": true
    },
    {
     "text": "Permissive, because two of three inputs are permissive and a majority of permissive licenses in a chain makes the derived weights permissive"
    },
    {
     "text": "Undetermined until a court rules on the conflicting terms of the three datasets"
    }
   ],
   "feedback": "Most-restrictive-wins: the derived artifact inherits the NC constraint from its chain unless explicitly licensed otherwise (Ch.16 section 3.5). The repository's catalog carries a per-dataset NC flag (BeaverTails is the chapter's worked instance) for exactly this reason. The tempting wrong idea is to count licenses by majority.",
   "source": {
    "chapter": "16",
    "anchor": "1 and 3.5"
   },
   "misconception": "counting licenses by majority"
  },
  {
   "id": "d20-ll-ana1",
   "type": "mc",
   "concept": "license-lineage",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "MedBrief-7B was trained on licensed hospital data, scraped clinical forums, and a purchased dataset whose license prohibits redistribution of derived weights. The team plans to ship the weights. Where is the fuse?",
   "choices": [
    {
     "text": "The scraped clinical forums: web crawl data is public domain, so the fuse is the team's failure to attribute the source rather than any license term on the purchased data"
    },
    {
     "text": "The hospital data: licensed patient data can be used to train a model but the act of training on it is the breach, so the fuse is the training run rather than any later distribution"
    },
    {
     "text": "There is no fuse: the base model's license permits derivative works, and a permissive base overrides the data terms"
    },
    {
     "text": "The purchased dataset's no-redistribution-of-derived-weights term: shipping the weights is the breach, not training on them",
     "correct": true
    }
   ],
   "feedback": "The fuse is the purchased dataset's term; training may or may not be permitted, but distributing the derived weights violates the most restrictive link, so the product is not distributable (Ch.16 solutions 16.1(a)). The scraped forums are a contested link flagged for risk, and the base's permission on derivative works does not override a data term. The tempting wrong idea is to locate the fuse in the training act rather than in distribution.",
   "source": {
    "chapter": "16",
    "anchor": "8 (Exercise 16.1) and solutions 16.1(a)"
   },
   "misconception": "fuse located in training rather than distribution"
  },
  {
   "id": "d20-ll-viz1",
   "type": "mc",
   "concept": "license-lineage",
   "level": "application",
   "difficulty": 2,
   "prompt": "Read the Aurora lineage table. Which row makes the released adapter research-restricted?",
   "choices": [
    {
     "text": "Hospital corpus 1: a data-use agreement that is research-only",
     "correct": true
    },
    {
     "text": "The two NC-licensed third-party evaluation datasets: an NC flag on any input row restricts the released adapter"
    },
    {
     "text": "The base model: its license permits derivative works, so it hands the adapter a constraint stricter than the hospital agreements"
    },
    {
     "text": "Hospital corpora 2 and 3: deployment-permitted agreements"
    }
   ],
   "feedback": "One of the three hospital corpora is research-only; under most-restrictive-wins that agreement restricts the adapter until it is renegotiated (Ch.16 section 4, Link 1). The two NC eval datasets are quarantined from training and so are not inherited. The tempting wrong idea is to flag the most visible 'NC' in the table; the fuse is the agreement on data that did enter training.",
   "source": {
    "chapter": "16",
    "anchor": "4 (Link 1)"
   },
   "misconception": "flagging the visible NC rather than the inherited one"
  },
  {
   "id": "d20-ll-viz2",
   "type": "tf",
   "concept": "license-lineage",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Because 2 of Aurora's 47 third-party evaluation datasets are NC-licensed, the Aurora adapter itself carries a non-commercial constraint.",
   "answer": false,
   "feedback": "The two NC datasets are quarantined from training, so nothing of them flows into the adapter; the adapter's restriction comes from the research-only hospital agreement (Ch.16 section 4). The tempting wrong idea is that any NC link anywhere in the project infects every artifact; the lineage follows what actually entered the artifact.",
   "source": {
    "chapter": "16",
    "anchor": "4 (Link 1)"
   },
   "misconception": "any NC link infects every artifact"
  },
  {
   "id": "d20-ll-tra1",
   "type": "free",
   "concept": "license-lineage",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "A vendor's model card lists the model's license but says nothing about the training data's terms. Write what the lineage table records for each row, the engineering (not legal) question you would send the vendor, and the one-line status you would give the artifact until the answer arrives.",
   "model": "Rows: base weights, license stated (one field verified against the card); training data, unstated, so 'unverifiable: gap'; code and dependencies, unstated unless a lockfile exists; the derived artifact you would build, not computable, because most-restrictive-wins needs every upstream constraint and one is missing. The engineering question: 'Please provide the license field for every training dataset, as recorded in your dataset cards, and the policy that quarantines NC data from training; without it we cannot compute the inherited constraint of a derivative.' The status line: 'license lineage incomplete; derived artifacts not distributable under our policy until the data-license field is supplied', which is a conservative engineering default, not a legal conclusion about the vendor.",
   "essentials": [
    "records the unstated data terms as a gap, not as permission",
    "asks for machine-checkable per-dataset license fields and a quarantine policy",
    "states a conservative engineering status and labels it as not a legal conclusion"
   ],
   "feedback": "The discipline is a machine-checkable license field on every artifact, most-restrictive-wins for derived artifacts, and a lineage table; a missing field is a gap that blocks the computation (Ch.16 sections 3.5 and 6). The tempting wrong idea is that an unstated data license is a permissive one.",
   "source": {
    "chapter": "16",
    "anchor": "3.5 and 6"
   },
   "misconception": "unstated license read as permissive"
  }
 ]
});
