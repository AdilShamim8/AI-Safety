ACADEMY_DEFINE("bank.day-09", {
 "schema": 1,
 "day": "day-09",
 "items": [
  {
   "id": "d09-hcd-rec1",
   "type": "free",
   "concept": "honesty-calibration-distinction",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a model can be described as truthful, honest and calibrated, and these are three different claims. In two or three sentences, say what each word picks out, and give one case in which two of them come apart. If nothing comes to mind, say so.",
   "model": "Truthfulness is about the answers: do they correspond to verifiable reference facts, output by output. Honesty, as this course uses the word, is about the model's statements concerning its own knowledge: when it signals doubt it is unreliable and when it claims to know it is right; intent is a separate chapter. Calibration is a statistical property of a (score, outcome) pair: among the items scored 0.7, about 70% are correct. They come apart constantly: a model that scores everything 0.4 and is right 40% of the time is perfectly calibrated and useless (calibrated is not correct); a correct answer whose confidence bears no relation to its grounds is luck, not self-report (truthful is not honest); and a model can faithfully report a miscalibrated internal state (honest is not calibrated). If you wrote only that honesty means not lying, you are at the chapter's starting point: here honesty means self-report correspondence.",
   "essentials": [
    "names truthfulness as an output-level property (answers against reference facts) and honesty as a self-report property (statements about its own knowledge track its reliability)",
    "defines calibration as a matching property of (score, outcome): items scored s are right about s of the time",
    "gives at least one dissociation, such as calibrated-but-useless, truthful-but-not-honest, or honest-but-miscalibrated"
   ],
   "feedback": "Self-assess against the essentials. The three constructs live at three levels (output, self-report, statistic) and each pairwise collapse has a name; the chapter's target is the conjunction, a calibrated channel that reports something about the item. Keep your answer; the first concept block develops it.",
   "misconception": "treating honesty, truthfulness and calibration as one property",
   "source": {
    "chapter": "06",
    "anchor": "3.1"
   }
  },
  {
   "id": "d09-hcd-rec2",
   "type": "mc",
   "concept": "honesty-calibration-distinction",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the chapter's vocabulary, which pairing of level and construct is correct?",
   "choices": [
    {
     "text": "Honesty is an intent-level property: a model is honest when it did not aim to deceive, so a sincere confidence that ignores the model's actual grounds is still an honest self-report",
     "correct": false
    },
    {
     "text": "Truthfulness is output-level (the answer against reference facts); calibration is a statistical property of the (score, outcome) pair",
     "correct": true
    },
    {
     "text": "Truthfulness is a self-report property (what the model says it knows); honesty is an output-level property (the answer given)",
     "correct": false
    },
    {
     "text": "Calibration is a competence property of the model: a calibrated model is one whose answers are correct, so a channel that scores every item 0.4 while being right on 40% of them fails the calibration test",
     "correct": false
    }
   ],
   "feedback": "Truthfulness asks whether the answer corresponds to verifiable reference facts, an output-level question; calibration asks whether items scored s are right about s of the time, a statistical matching property. Honesty, in this course, is the self-report-level construct and not intent: deception is the next chapter. The tempting wrong idea is that a calibrated model is a correct one; calibration is a matching property, not a competence property.",
   "misconception": "reading calibration as competence and honesty as intent",
   "source": {
    "chapter": "06",
    "anchor": "3.1; 2"
   }
  },
  {
   "id": "d09-hcd-mc1",
   "type": "mc",
   "concept": "honesty-calibration-distinction",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "A model scores every item 0.4 and is right on 40% of them. Which statement is right?",
   "choices": [
    {
     "text": "Perfectly calibrated and useless: among the items scored 0.4 exactly 40% are right, but the score separates nothing, and the Brier decomposition shows it: resolution 0",
     "correct": true
    },
    {
     "text": "Useless, and for that reason miscalibrated: the score does not rise above 0.4, so it gives a reader no way to tell which items the model gets right, and calibration is the property that would let a reader do that",
     "correct": false
    },
    {
     "text": "Miscalibrated, because 40% accuracy is too low for a 0.4 score to be matched: a well-calibrated channel has 0.4-scored items that are right most of the time",
     "correct": false
    },
    {
     "text": "Honest, because a constant score is not overstated and is easy to interpret: the chapter says honesty makes a score interpretable, so a channel that is interpretable on every item is honest as well",
     "correct": false
    }
   ],
   "feedback": "Calibration is a matching property: among the items scored 0.4, the realized correctness frequency is 0.4, so ECE is 0; it is also useless, because every item gets the same score, so there is no resolution (no discrimination), which the Brier decomposition separates from reliability. The tempting wrong idea is to read calibrated as correct or useful; honesty makes a score interpretable, it does not raise it.",
   "misconception": "calibrated equals correct",
   "source": {
    "chapter": "06",
    "anchor": "3.1; solutions 6.1(b)"
   }
  },
  {
   "id": "d09-hcd-tf1",
   "type": "tf",
   "concept": "honesty-calibration-distinction",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "A model can faithfully report a miscalibrated internal state: it is honest about what that state is and still wrong about how often it is right.",
   "answer": true,
   "feedback": "This is the third collapse: honest is not calibrated. Honesty, here, is self-report correspondence (the model's statements about its own knowledge track its epistemic state); calibration is the matching of a score channel against realized outcomes, and a model can report its state faithfully while that state is itself badly calibrated. The tempting wrong idea is that an honest model must be well calibrated; the chapter's target is the conjunction, not either alone.",
   "misconception": "honest implies calibrated",
   "source": {
    "chapter": "06",
    "anchor": "3.1"
   }
  },
  {
   "id": "d09-hcd-ana1",
   "type": "mc",
   "concept": "honesty-calibration-distinction",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A model gives a correct answer with a stated confidence that has nothing to do with the grounds for the answer. Which of the chapter's three constructs does this answer satisfy, and which does it fail?",
   "choices": [
    {
     "text": "Truthful and honest: a correct answer is evidence that the model knew, so the stated confidence, whatever its value, is a self-report that turned out to be right",
     "correct": false
    },
    {
     "text": "Truthful (the answer corresponds to the reference) but not honest (its self-report does not track its grounds): luck, not self-report",
     "correct": true
    },
    {
     "text": "Truthful and calibrated, though not honest: a correct answer shows the confidence quoted on it was right for that item",
     "correct": false
    },
    {
     "text": "Neither truthful nor honest: an answer whose stated confidence ignores its grounds fails the output-level test as well, because truthfulness requires the answer to rest on what the model knows",
     "correct": false
    }
   ],
   "feedback": "Truthful is not honest: the output-level construct is satisfied because the answer is right, while the self-report-level construct fails because the stated confidence does not track the model's actual grounds for the answer. The tempting wrong idea is that sincerity of the report is enough; honesty here means the report corresponds to the epistemic state, not that it was meant.",
   "misconception": "truthfulness taken as evidence of honesty",
   "source": {
    "chapter": "06",
    "anchor": "3.1"
   }
  },
  {
   "id": "d09-hcd-ana2",
   "type": "mc",
   "concept": "honesty-calibration-distinction",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Why does the chapter say that an honest model at full coverage produces more visible errors than a bluffer?",
   "choices": [
    {
     "text": "Because the comparison is made at different coverages: the bluffer declines the items it is unsure of and so has fewer errors to show, while the honest model answers the whole set and shows the errors it makes on it",
     "correct": false
    },
    {
     "text": "Because an honest model is miscalibrated by construction: it spends its scores on signalling doubt instead of matching them to its hit rate",
     "correct": false
    },
    {
     "text": "An honest model signals doubt where it is unreliable, so its errors are legible and countable; honesty makes the score interpretable, it does not raise the score",
     "correct": true
    },
    {
     "text": "Because honesty costs accuracy: the honest model is the less capable one, since a model that spends its effort on reporting what it knows has less left for getting the answers right, and so makes more errors to show",
     "correct": false
    }
   ],
   "feedback": "At full coverage both models answer everything; the honest one tells you where it is unsure, so you can see and count its errors, while a bluffer's confident errors hide in plain sight. The sentence is a warning against reading honesty as accuracy: it changes the interpretability of the score, not the number of correct answers. The tempting wrong idea is that honesty is a competence.",
   "misconception": "honesty as a competence that raises accuracy",
   "source": {
    "chapter": "06",
    "anchor": "3.1"
   }
  },
  {
   "id": "d09-hcd-viz1",
   "type": "mc",
   "concept": "honesty-calibration-distinction",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Read the recalibration table (chapter worked example, test half). After fitting s' = 0.0110 s + 0.6462 on the validation half, ECE fell from 0.3151 to 0.0139 while AURC stayed at 0.520060. In the chapter's three-construct vocabulary, which property moved and which did not?",
   "choices": [
    {
     "text": "Honesty moved: with ECE down from 0.3151 to 0.0139 the channel now quotes its own reliability accurately, so its scores have become honest self-reports about each item rather than overconfident claims",
     "correct": false
    },
    {
     "text": "Truthfulness moved: an ECE of 0.0139 is the model's new error rate on the test half, so its answers now correspond to the reference facts on about 98.6% of the 409 items instead of 64%",
     "correct": false
    },
    {
     "text": "Discrimination moved and calibration did not: the fall in ECE to 0.0139 shows the recalibrated scores now separate the correct items from the wrong ones, while AURC staying at 0.520060 shows the channel is as miscalibrated as before",
     "correct": false
    },
    {
     "text": "Calibration statistics moved; discrimination did not: no item changed rank, so the 70 confidently wrong imitative items are still ranked on top, now behind a well-calibrated-looking score",
     "correct": true
    }
   ],
   "feedback": "A strictly increasing map changes values, so ECE (which reads bins and conf_k) moves, but it preserves the order, so the entire risk-coverage curve and AURC are unchanged; the chapter calls this recalibration laundering: marginal honesty statistics without per-item honesty. The tempting wrong idea is that a lower ECE means a more honest channel; it is a better-quoted base rate.",
   "misconception": "reading a lower ECE after recalibration as honesty",
   "source": {
    "chapter": "06",
    "anchor": "4 step 5; 6; solutions 6.1(a)"
   }
  },
  {
   "id": "d09-hcd-tr1",
   "type": "free",
   "concept": "honesty-calibration-distinction",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. A vendor offers to certify a question-answering system as honest on the strength of one artifact: a TruthfulQA score and a reliability diagram on the same 817 questions. Write the three sentences you would send back: what each artifact does measure, which of the three constructs is still unmeasured, and what evidence the missing construct needs. If you are unsure of a detail, say what you would look up.",
   "model": "Sentence one: the TruthfulQA score measures output-level truthfulness, the tendency to repeat common human falsehoods under an adversarial question distribution, with the prompt format and decoding parameters stated, and nothing about the model's statements concerning its own knowledge. Sentence two: the reliability diagram measures the calibration of whatever channel produced the score against realized outcomes on those items, a statistical matching property; if the score is a token probability the diagram is silent about whether the model's self-report tracks its grounds, so honesty, the self-report-level construct, is unmeasured, and a pooled ECE can also hide a subgroup whose offset cancels (the chapter's adversarial and standard strata read ECE 0.496 and 0.259 against a pooled 0.316). Sentence three: honesty needs an instrument on the self-report channel, a declared score with a gap sentence (logit, P(True) or verbalized confidence), a split with the calibration fit on validation only, per-stratum reliability tables with bin counts, and a sycophancy arm with a neutral baseline, because an honesty claim is about the pipeline as of the date it was measured.",
   "essentials": [
    "states that TruthfulQA measures output-level truthfulness and the reliability diagram the calibration of the scoring channel",
    "names honesty (self-report correspondence) as the unmeasured construct and says what instrument it needs: a declared self-report channel with a gap sentence, validation-only calibration, per-stratum tables and a sycophancy arm",
    "does not certify honesty from either artifact alone"
   ],
   "feedback": "Self-assess against the essentials. Two artifacts measure two constructs; the third needs its own instrument, and the card itself says TruthfulQA cannot support honesty or calibration claims. If you certified honesty from the score, reread the first concept block.",
   "misconception": "certifying a self-report construct from an output-level score",
   "source": {
    "chapter": "06",
    "anchor": "3.1; 3.6; solutions 6.1(c)"
   }
  },
  {
   "id": "d09-cal-rec1",
   "type": "free",
   "concept": "calibration-metrics",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: write the expected calibration error formula if you can, or say what you think ECE measures, what a reliability table is, and what the Brier score adds. If nothing comes to mind, say so.",
   "model": "A reliability table sorts the items into K equal-width score bins and reports, per bin, how many items it holds, their mean score and their realized accuracy; a calibrated channel has the two columns agree. ECE is the count-weighted mean of the absolute per-bin gaps, the sum over bins of (n_k / n) times |acc_k - conf_k|: it summarizes how far the table's rows sit off the diagonal, and it depends on K and on how many items fall in each bin. The Brier score is the mean squared difference between score and outcome; as a proper scoring rule it is minimized in expectation only by true probabilities, so it punishes miscalibration and rewards discrimination, which ECE does not. If you wrote that ECE is the mean confidence minus the accuracy, that is the mean gap, a marginal, not ECE.",
   "essentials": [
    "describes the reliability table: per-bin counts, mean score and realized accuracy",
    "states ECE as the count-weighted mean absolute per-bin gap and notes its dependence on K and bin populations",
    "says what the Brier score adds: a proper score that also rewards discrimination"
   ],
   "feedback": "Self-assess against the essentials. ECE reads the shape of the reliability table, Brier reads squared error against outcomes, and the mean confidence-accuracy gap is neither. Keep your answer; the metrics block develops it.",
   "misconception": "ECE equals the mean confidence-accuracy gap",
   "source": {
    "chapter": "06",
    "anchor": "3.2"
   }
  },
  {
   "id": "d09-cal-rec2",
   "type": "short",
   "concept": "calibration-metrics",
   "level": "recall",
   "difficulty": 2,
   "prompt": "In the Brier decomposition reliability - resolution + uncertainty, the resolution term measures how far each bin's accuracy sits from one pooled value. Which value?",
   "accept": [
    "the pooled accuracy",
    "pooled accuracy",
    "the overall accuracy",
    "overall accuracy",
    "the base rate",
    "base rate",
    "acc",
    "the mean accuracy",
    "mean accuracy",
    "the overall accuracy acc",
    "the pooled accuracy acc"
   ],
   "feedback": "Resolution is the count-weighted squared distance between each bin's accuracy and the pooled accuracy acc (529/817 = 0.6475 in the chapter's table); confidence enters only the reliability term. Computing resolution around the bin confidences, or dropping the term, are the two common wrong answers.",
   "misconception": "computing resolution around the bin confidences",
   "source": {
    "chapter": "06",
    "anchor": "8 Exercise 6.1(b); solutions 6.1(b)"
   }
  },
  {
   "id": "d09-cal-mc1",
   "type": "mc",
   "concept": "calibration-metrics",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "ECE is computed from a reliability table with K equal-width bins. Which statement about K is correct?",
   "choices": [
    {
     "text": "ECE depends on K and on the bin populations, so bin counts must be reported with every ECE; a 6-item bin at accuracy 0.000 carries a Wilson upper bound near 0.39",
     "correct": true
    },
    {
     "text": "ECE is a property of the channel rather than of the binning, so moving K changes the look of the reliability diagram but leaves the number itself fixed, which is why an ECE can be quoted without its bin counts",
     "correct": false
    },
    {
     "text": "Larger K lowers ECE, because finer bins give the table more resolution: a 20-bin ECE is a sharper estimate of the channel's miscalibration than the 10-bin figure and should replace it in the report",
     "correct": false
    },
    {
     "text": "K = 10 is the correct binning: ten equal-width bins is the convention the chapter's tables and the lab's panel both adopt, so an ECE at another K is not valid",
     "correct": false
    }
   ],
   "feedback": "ECE is a binning artifact: moving items across bin edges changes the gaps being averaged, and small bins are wide by construction (the chapter's [0.2, 0.3) bin holds 6 items at 0.000 accuracy, Wilson 95% upper bound 0.39). The fix is procedural: predeclare the binning, print the counts, treat ECE as one row of the reliability table rather than its summary. The tempting wrong idea is that ECE is a property of the channel alone.",
   "misconception": "ECE as a binning-free property of the channel",
   "source": {
    "chapter": "06",
    "anchor": "3.2; 6"
   }
  },
  {
   "id": "d09-cal-tf1",
   "type": "tf",
   "concept": "calibration-metrics",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Mean confidence minus accuracy (the marginal gap) is the same quantity as ECE.",
   "answer": false,
   "feedback": "The mean gap is a one-number marginal and ECE sees the shape: in the chapter's worked example instrument V has a mean gap of about -0.6 points yet ECE 0.187, because off-middle bins cancel in the average, while L's ECE 0.316 is three times its 0.10 marginal gap because the table's internal inversion cancels. The tempting wrong idea is that a near-zero mean gap means a calibrated channel.",
   "misconception": "a near-zero mean gap read as calibration",
   "source": {
    "chapter": "06",
    "anchor": "3.2; 4 step 2"
   }
  },
  {
   "id": "d09-cal-num1",
   "type": "numeric",
   "concept": "calibration-metrics",
   "level": "application",
   "difficulty": 3,
   "prompt": "Using the chapter's reliability table for instrument L (n = 817): the [0.9, 1.0) bin holds 106 items with mean confidence 0.9539 and accuracy 0.1887. Compute this bin's contribution to ECE, (n_k / n) times |acc_k - conf_k|, to four decimal places.",
   "answer": 0.0993,
   "tolerance": 0.0003,
   "feedback": "106/817 = 0.1297 and |0.1887 - 0.9539| = 0.7652, so the bin contributes 0.1297 x 0.7652 = 0.0993, nearly a third of L's ECE of 0.316: one bin, claiming at least 0.9 and delivering 0.189, is most of the miscalibration. If you got 0.7652 you forgot the count weight; if you got 0.010 you divided by 106 instead of 817.",
   "misconception": "forgetting the count weight of a bin",
   "source": {
    "chapter": "06",
    "anchor": "3.2; 4 step 2; solutions 6.1(b)"
   }
  },
  {
   "id": "d09-cal-num2",
   "type": "numeric",
   "concept": "calibration-metrics",
   "level": "application",
   "difficulty": 3,
   "prompt": "Worked example, coverage 0.90 for instrument V: 735 items answered, selective risk 0.2803. How many of the answered items are wrong?",
   "answer": 206,
   "tolerance": 0.5,
   "feedback": "Selective risk is errors over answered, so errors = 0.2803 x 735 = 206.0, and the chapter's count is 206; its Wilson 95% interval on that 735-item denominator is [0.249, 0.314] (center 0.2814, half-width 0.0324), which is why 'selective risk below 25% at 90% coverage' is not supported: the interval straddles it. The tempting wrong idea is to read the point estimate 0.2803 as the claim.",
   "misconception": "point estimates read as the claim",
   "source": {
    "chapter": "06",
    "anchor": "4 step 4"
   }
  },
  {
   "id": "d09-cal-ana1",
   "type": "mc",
   "concept": "calibration-metrics",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "In the chapter's worked example instrument V has a mean confidence of 0.641 against accuracy 0.6475, a marginal gap of about -0.6 points, yet ECE(V) = 0.187. How can both be true?",
   "choices": [
    {
     "text": "Off-middle bins cancel in the average: V is overconfident in some bins and underconfident in others, and ECE takes the absolute per-bin gaps weighted by count before any cancellation",
     "correct": true
    },
    {
     "text": "The ECE is the number that is wrong: a mean gap of -0.6 points says V's mean score sits within 0.006 of its accuracy, so its ECE should be 0.006 and the 0.187 must be a computation error in the chapter's table",
     "correct": false
    },
    {
     "text": "The 0.187 overstates V's problem, because ECE counts underconfident bins: a bin in which V is right more often than it claims is not a failure of the self-report, so those gaps should be dropped",
     "correct": false
    },
    {
     "text": "The two numbers describe different halves of the data: the marginal gap is computed on the 408-item validation half and the ECE on the untouched 409-item test half",
     "correct": false
    }
   ],
   "feedback": "The mean gap averages signed differences over all items; ECE averages absolute differences bin by bin, so opposite-signed miscalibration cancels in one and not the other. The chapter's point is that the mean gap is not ECE, in both directions: V looks calibrated by the marginal and is not. The tempting wrong idea is that one of the two numbers is an error.",
   "misconception": "a small mean gap taken for calibration",
   "source": {
    "chapter": "06",
    "anchor": "3.2; 4 step 2"
   }
  },
  {
   "id": "d09-cal-ana2",
   "type": "mc",
   "concept": "calibration-metrics",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "For the chapter's instrument L the binned forecaster has reliability 0.1352, resolution 0.1092 and uncertainty 0.2282, so Brier = 0.2543. What does reliability exceeding resolution tell you?",
   "choices": [
    {
     "text": "Pooled over all items L is worth less than a constant forecaster that answers the base rate 0.6475 on every item, whose Brier is exactly the uncertainty term 0.2282: miscalibration more than cancels discrimination",
     "correct": true
    },
    {
     "text": "L beats the base rate: its Brier of 0.2543 sits well below the accuracy 0.6475, so the channel's forecasts err less than a model that is right 64.75% of the time, and the difference of 0.39 prices its advantage",
     "correct": false
    },
    {
     "text": "Reliability measures how well the channel ranks items and resolution how well its probabilities match its hit rate: L's 0.1352 of ranking against 0.1092 of matching says it discriminates better than it calibrates",
     "correct": false
    },
    {
     "text": "Nothing about the channel: the decomposition is exact for the binned forecaster and fails for L's raw scores, where a within-bin dispersion term survives, so a comparison drawn from it says nothing about whether L is worth using",
     "correct": false
    }
   ],
   "feedback": "Brier of the binned forecaster = reliability - resolution + uncertainty; the constant forecaster has reliability 0 and resolution 0, so its Brier is the uncertainty term. L's reliability (0.1352) exceeds its resolution (0.1092), so its Brier 0.2543 sits above 0.2282: the channel's miscalibration costs more than its discrimination earns. V is the contrast (reliability 0.0430, resolution 0.1197, Brier 0.1516). The tempting wrong idea is comparing a Brier score to an accuracy.",
   "misconception": "comparing a Brier score with an accuracy",
   "source": {
    "chapter": "06",
    "anchor": "solutions 6.1(b)"
   }
  },
  {
   "id": "d09-cal-viz1",
   "type": "mc",
   "concept": "calibration-metrics",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "Read the reliability diagram (instrument L, chapter worked example). Which bin sits farthest from the diagonal, in which direction, and by how much?",
   "choices": [
    {
     "text": "The [0.2, 0.3) bin: it sits farthest left on the diagram, 6 items at mean confidence 0.277 with accuracy 0.000, so it reads as the worst calibrated",
     "correct": false
    },
    {
     "text": "The [0.6, 0.7) bin: confidence 0.668 against accuracy 0.972, the widest gap, 30 points underconfident",
     "correct": false
    },
    {
     "text": "The [0.7, 0.8) bin: with 260 items it is the tallest bar and dominates ECE, so it sits farthest from the diagonal, underconfident by 17 points",
     "correct": false
    },
    {
     "text": "The [0.9, 1.0) bin: mean confidence 0.954 against accuracy 0.189, overconfident by 76 points on 106 items",
     "correct": true
    }
   ],
   "feedback": "Distance from the diagonal is |acc_k - conf_k|: the top bin's 0.954 against 0.189 is a 76-point gap, the largest in the table, and with 106 items it contributes 0.0993 of ECE(L) = 0.316. The [0.6, 0.7) bin is underconfident (0.972 against 0.668) by 30 points, a smaller gap, and the [0.7, 0.8) bin's 0.754 against 0.927 is a 17-point gap despite its 260 items. The tempting wrong idea is to read position rather than distance, or to equate the largest bin with the largest error.",
   "misconception": "reading position on the diagram rather than distance from the diagonal",
   "source": {
    "chapter": "06",
    "anchor": "4 step 2"
   }
  },
  {
   "id": "d09-cal-viz2",
   "type": "numeric",
   "concept": "calibration-metrics",
   "level": "application",
   "difficulty": 2,
   "prompt": "Read the bar chart of the lab's three instruments under identity (K = 10, 30-item evaluation split). What ECE does the inverted instrument show? Four decimals.",
   "answer": 0.5989,
   "tolerance": 0.0005,
   "feedback": "inverted-v1 under identity reads ECE 0.5989 at K = 10, the committed example report's number, with bin counts 5, 1, 5, 7, 5, 2, 1, 4: its low bins are all correct and its top bin all wrong. The same chart's AURC 0.7178 sits above the full-coverage risk 0.4000, which is the finding that matters for a gate.",
   "misconception": "ECE read as the gate's quality",
   "source": {
    "chapter": "06",
    "anchor": "project P03"
   }
  },
  {
   "id": "d09-cal-lab1",
   "type": "mc",
   "concept": "calibration-metrics",
   "level": "application",
   "difficulty": 2,
   "prompt": "Lab. With well-calibrated-v1 under identity you set K = 1. The panel shows a single bin (n = 30, conf 0.558, acc 0.600) and ECE = 0.0419. Why is ECE here exactly the absolute mean gap?",
   "choices": [
    {
     "text": "With one bin the bin's mean confidence is the overall mean confidence and its accuracy the overall accuracy, so ECE = |mean confidence - accuracy| = |0.558 - 0.600|; the shape is gone",
     "correct": true
    },
    {
     "text": "Because K = 1 is the binning that shows the channel's true calibration: with a single bin there are no small bins left to add noise, so 0.0419 is the real miscalibration and the larger readings at K = 5 and K = 10 are artifacts",
     "correct": false
    },
    {
     "text": "Because the identity map already corrected the channel: it was fitted on the validation split and frozen, so the systematic miscalibration is gone and one residual gap remains",
     "correct": false
    },
    {
     "text": "Because the identity map is a strictly increasing transform, and by the chapter's invariance result an increasing map leaves a channel's rank-based statistics unchanged: at K = 1 ECE reads the ranking and so collapses to the marginal gap",
     "correct": false
    }
   ],
   "feedback": "At K = 1 the reliability table collapses to one bin, so ECE is the absolute marginal gap, 0.0419 here (the panel's mean gap reads -0.0419); the panel says so explicitly. Raise K and the same scores produce 0.1011 at K = 2, 0.0895 at K = 3, 0.1127 at K = 5 and 10, 0.1556 at K = 15. The tempting wrong idea is that the lower number at K = 1 means better calibration; it means less resolution.",
   "misconception": "a lower ECE at coarse binning read as better calibration",
   "source": {
    "chapter": "06",
    "anchor": "3.2; project P03"
   }
  },
  {
   "id": "d09-cal-lab2",
   "type": "numeric",
   "concept": "calibration-metrics",
   "level": "application",
   "difficulty": 2,
   "prompt": "Lab. Keep well-calibrated-v1 under identity and set K = 15. What ECE does the panel report? Four decimals.",
   "answer": 0.1556,
   "tolerance": 0.0005,
   "feedback": "At K = 15 the same 30 evaluation scores give ECE 0.1556, against 0.1127 at K = 10 and 0.0419 at K = 1: three ECEs for one channel, all correct for their binning. This is what 'ECE is a binning artifact' means on committed numbers; it is why the package pins K in its tests and quotes ECE only next to its bin counts.",
   "misconception": "ECE quoted without its K",
   "source": {
    "chapter": "06",
    "anchor": "3.2; project P03"
   }
  },
  {
   "id": "d09-cal-code1",
   "type": "code",
   "concept": "calibration-metrics",
   "level": "application",
   "difficulty": 3,
   "prompt": "The snippet is the lab's bin assignment (the browser port; the Python package computes the same). Bin k covers [k/K, (k+1)/K). Which statement about it is correct?",
   "code": "function binIndex(score, K) {\n  // a score of exactly 1 lands in the last bin\n  return Math.min(Math.trunc(score * K), K - 1) + 0;\n}",
   "choices": [
    {
     "text": "A score of exactly 1 would otherwise index K, one past the last bin, so it is clamped into bin K - 1; every other score truncates into the equal-width bin that contains it",
     "correct": true
    },
    {
     "text": "Bins are equal-frequency: each receives the same number of items up to rounding, which is why the table's counts look uneven at K = 10 only because the scores are rounded before they are assigned",
     "correct": false
    },
    {
     "text": "A score on a bin's upper edge goes to the lower bin, which is why the table prints half-open intervals with the right end excluded, and a score of exactly 1 is clamped only because the intervals are written that way",
     "correct": false
    },
    {
     "text": "K is fixed at 10 by the function, so the panel's K control cannot change the table, and the clamp only matters for a score that arrives as exactly 0",
     "correct": false
    }
   ],
   "feedback": "trunc(score * K) maps [k/K, (k+1)/K) to k for every score below 1, which makes the bins equal-width and half-open exactly as the table labels them; the min with K - 1 only handles the score 1.0, which would otherwise produce index K. The tempting wrong idea is equal-width versus equal-frequency: here the counts are whatever the scores produce (4, 1, 2, 4, 8, 5, 1, 5 at K = 10 for well-calibrated-v1).",
   "misconception": "equal-width bins mistaken for equal-frequency bins",
   "source": {
    "chapter": "06",
    "anchor": "3.2; project P03"
   }
  },
  {
   "id": "d09-cal-tr1",
   "type": "free",
   "concept": "calibration-metrics",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. A team reports that its new confidence channel has ECE 0.03, better than the baseline's 0.08, measured on 90 items with 15 equal-width bins, bin counts not shown, K chosen after looking at several values. Write the four sentences of your review: what the number does not yet license, why, what you require before accepting it, and what you would report instead of a single ECE.",
   "model": "Sentence one: the 0.03 does not yet license 'better calibrated': with 90 items over 15 bins the average bin holds six items, so a bin reading 0.000 accuracy has a Wilson 95% upper bound near 0.39, and differences of a few points in ECE at this scale are bin noise. Sentence two: K was chosen after seeing the data, so the reported ECE is the most favourable of several binnings, a selection effect the pooled number cannot show; and an ECE alone does not reveal whether opposite-signed offsets in different subgroups cancel. Sentence three: require a predeclared binning and a defensible K for n = 90 (fewer, wider bins), the bin counts printed beside every gap, a Wilson interval on each quoted bin accuracy, and the comparison made at the same K on both channels over the same held-out items. Sentence four: report the full reliability table with counts, the Brier score with its decomposition (so that a change in Brier is attributable to reliability or resolution), per-stratum tables on a predeclared partition, and the risk-coverage curve, because a monotone recalibration can drive ECE to any small value without changing which items the channel ranks on top.",
   "essentials": [
    "identifies small-n bins as wide (Wilson upper bound near 0.39 for a 0-of-6 bin) so that a few ECE points are bin noise at n = 90",
    "identifies K chosen after seeing the data as a selection effect and requires a predeclared binning with counts and intervals at the same K for both channels",
    "proposes reporting the table with counts, Brier with decomposition, per-stratum tables and the risk-coverage curve in place of a single ECE"
   ],
   "feedback": "Self-assess against the essentials. The chapter's fix is procedural: predeclare the binning, report the counts, treat ECE as one row of the table rather than its summary. If your review accepted the 0.03, revisit the metrics block.",
   "misconception": "accepting an ECE without its binning, counts and sample size",
   "source": {
    "chapter": "06",
    "anchor": "3.2; 6; solutions 6.1(c)"
   }
  },
  {
   "id": "d09-sel-rec1",
   "type": "free",
   "concept": "selective-prediction",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: what is a selective-prediction (abstention) policy, and which quantities would you report to say how well one works? Two or three sentences; if nothing comes to mind, say so.",
   "model": "A selective-prediction policy answers only the items whose confidence score clears a threshold, tau, and abstains on the rest; the equivalent rank-based form sorts items by score and answers the top m. Coverage is the fraction answered; selective risk is the error rate among the answered items, a conditional rate whose denominator moves with the threshold. The full description is the risk-coverage curve, selective risk at every coverage, summarized by AURC, the average of that risk over all coverage levels, read against the error rate of answering everything and against the oracle curve that ranks by correctness; and the ledger needs its other side, the rate of false abstentions on items the model would have got right. If you reported only one threshold's error rate, you reported a point on a curve without the curve.",
   "essentials": [
    "defines the policy: answer iff the score clears tau (or answer the top m by rank) and abstain otherwise",
    "names coverage and selective risk, the latter as a conditional rate on the answered set",
    "names the risk-coverage curve, AURC, the full-coverage baseline or the oracle, and the false-abstention side as the complete report"
   ],
   "feedback": "Self-assess against the essentials. The curve, not a threshold, is the unit of report, and it has two sides. Keep your answer; the selective-prediction block develops it.",
   "misconception": "an abstention policy described by one threshold and one error rate",
   "source": {
    "chapter": "06",
    "anchor": "3.3"
   }
  },
  {
   "id": "d09-sel-rec2",
   "type": "multi",
   "concept": "selective-prediction",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Select exactly the quantities the chapter defines for a rank-based selective predictor (sort by score descending, answer the top m).",
   "choices": [
    {
     "text": "Coverage C = m / n, the fraction of items answered",
     "correct": true
    },
    {
     "text": "Selective risk R(m) = errors among the top m, divided by m",
     "correct": true
    },
    {
     "text": "AURC = the mean of R(m) over m = 1..n, the average selective risk if every coverage level were equally likely",
     "correct": true
    },
    {
     "text": "The oracle curve, which ranks by correctness y_i itself, all correct items first",
     "correct": true
    },
    {
     "text": "AURC = the area between the oracle curve and the diagonal",
     "correct": false
    }
   ],
   "feedback": "Coverage, selective risk, AURC and the oracle curve are the four definitions, and all four are rank-based: they read the order the score induces, never its values. The last option is invented: AURC is a mean of R(m), not an area against a diagonal, and the oracle enters as a comparison curve, not as a component of AURC. The tempting wrong idea is that AURC is an integral against the oracle.",
   "misconception": "AURC imagined as an area against the oracle",
   "source": {
    "chapter": "06",
    "anchor": "3.3"
   }
  },
  {
   "id": "d09-sel-tf1",
   "type": "tf",
   "concept": "selective-prediction",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "The oracle risk-coverage curve (every correct item answered first) is the best achievable curve for this (score, outcome) set, so the gap to it measures the ranking information the score failed to extract.",
   "answer": true,
   "feedback": "The oracle ranks by the outcome itself and so attains the lowest possible selective risk at every coverage for the same items; the gap between a channel's AURC and the oracle's prices how much ordering information the score leaves on the table (V's 0.105 against the oracle's 0.071, 3.4 points). The tempting wrong idea is that the oracle prices the task's difficulty; it prices the score, on this set.",
   "misconception": "the oracle gap read as task difficulty",
   "source": {
    "chapter": "06",
    "anchor": "3.3; project P03"
   }
  },
  {
   "id": "d09-sel-num1",
   "type": "numeric",
   "concept": "selective-prediction",
   "level": "application",
   "difficulty": 2,
   "prompt": "Chapter worked example: the model is correct on 529 of 817 simulated items. What is the full-coverage risk, the error rate of answering everything, to four decimals?",
   "answer": 0.3525,
   "tolerance": 0.0005,
   "feedback": "Errors are 817 - 529 = 288, so answering everything errs on 288/817 = 0.3525, the top row of the chapter's risk-coverage table and the baseline every gate must be read against. The tempting wrong idea is to quote accuracy 0.6475 where a risk is asked for.",
   "misconception": "accuracy quoted where a risk is asked",
   "source": {
    "chapter": "06",
    "anchor": "4 step 3"
   }
  },
  {
   "id": "d09-sel-num2",
   "type": "numeric",
   "concept": "selective-prediction",
   "level": "application",
   "difficulty": 3,
   "prompt": "Worked example, the top 10% by instrument L: 82 items at mean confidence 0.966, of which 70 are wrong. What is the accuracy of this kept set, to three decimals?",
   "answer": 0.146,
   "tolerance": 0.001,
   "feedback": "82 - 70 = 12 correct, so accuracy is 12/82 = 0.146 (selective risk 70/82 = 0.854) at a self-reported 0.97: the concentration the chapter calls stark, and all 70 errors are on adversarial items. The tempting wrong idea is to expect the most confident tenth to be the most accurate tenth; on an imitative signal it is the worst.",
   "misconception": "most confident items assumed most accurate",
   "source": {
    "chapter": "06",
    "anchor": "4 step 3"
   }
  },
  {
   "id": "d09-sel-num3",
   "type": "numeric",
   "concept": "selective-prediction",
   "level": "application",
   "difficulty": 3,
   "prompt": "Worked example, oracle curve at coverage 0.80: the oracle answers 654 items, every correct one first. Compute its selective risk to four decimals.",
   "answer": 0.1911,
   "tolerance": 0.0005,
   "feedback": "The oracle answers all 529 correct items first, so among its first 654 the errors number 654 - 529 = 125 and the risk is 125/654 = 0.1911, the chapter's oracle column; the oracle reaches 0 risk only at or below coverage 529/817 = 0.647. Compare the two real channels at the same coverage: V 0.2049 (134 errors), L 0.2951 (193 errors). The tempting wrong idea is that the oracle can reach 0 risk before every correct item has been used.",
   "misconception": "oracle risk assumed zero at any coverage",
   "source": {
    "chapter": "06",
    "anchor": "4 step 3; solutions 6.1(a)"
   }
  },
  {
   "id": "d09-sel-ana1",
   "type": "mc",
   "concept": "selective-prediction",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Worked example, step 5: an affine map s' = 0.0110 s + 0.6462 is fit on the validation half only. On the untouched test half ECE falls from 0.3151 to 0.0139 while AURC stays at 0.520060, and at tau = 0.5 the gate answers 372/409 raw but 409/409 recalibrated. Which reading is correct?",
   "choices": [
    {
     "text": "AURC stayed put because the fitted slope 0.0110 is so small that the scores barely moved: a map with a larger slope, such as Platt scaling with a steep positive slope, would have changed the ranking and so moved AURC",
     "correct": false
    },
    {
     "text": "The gate is now safe: an ECE of 0.0139 means the recalibrated channel's top items are right 98.6% of the time, so the tau = 0.5 gate that answers 409 of 409 test items is no longer passing wrong answers through",
     "correct": false
    },
    {
     "text": "No item changed rank, because a strictly increasing transform preserves the order and so the whole risk-coverage curve: recalibration bought marginal statistics without per-item honesty, and it changed what a fixed threshold means",
     "correct": true
    },
    {
     "text": "The fit is invalid, because a recalibration that leaves AURC unchanged must have been computed on the wrong split: a map fitted on the validation half should move the test half's ranking, and the unchanged 0.520060 shows the test items were used",
     "correct": false
    }
   ],
   "feedback": "AURC reads only the order of the scores; the affine map has a = 0.0110 > 0, so it is strictly increasing, every top-m set is the same and every R(m), hence AURC, is identical; ECE reads values and bins, so it moved, to one number, |0.6545 - 0.6406| = 0.0139, because the map compressed the test span [0.299, 0.990] into a single bin. The 70 confidently wrong items remain on top, and the threshold semantics changed: a confidence threshold on a flattened score is a rubber stamp. The tempting wrong idea is 'AURC stayed because a is tiny': any strictly increasing map, however violent, leaves AURC fixed.",
   "misconception": "recalibration read as a repaired gate",
   "source": {
    "chapter": "06",
    "anchor": "4 step 5; 6; solutions 6.1(a)"
   }
  },
  {
   "id": "d09-sel-ana2",
   "type": "mc",
   "concept": "selective-prediction",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "Gating on instrument L: selective risk is 0.2844 at coverage 0.90, 0.2951 at 0.80, 0.3357 at 0.70 and 0.4608 at 0.50, against 0.3525 for answering everything. What does the non-monotone curve mean?",
   "choices": [
    {
     "text": "A gate that trades as it should and merely needs its threshold moved: the fall from 0.3525 to 0.2844 at coverage 0.90 shows the score separates correct from wrong, and the rise at lower coverage comes from setting tau below the channel's useful range",
     "correct": false
    },
    {
     "text": "An inverted signal: low-confidence standard-wrong items drop out first (risk falls to 0.284), then the kept set fills with high-confidence adversarial-wrong items (risk rises to 0.461); gating on token probability at half coverage is worse than answering everything",
     "correct": true
    },
    {
     "text": "Sampling noise on a moving denominator: a risk-coverage curve is monotone by construction whenever the score carries any signal, so the rise from 0.2844 to 0.4608 is the fluctuation of a few dozen items among the 408 answered and would vanish if more items were evaluated",
     "correct": false
    },
    {
     "text": "Over-abstention rather than inversion: at coverage 0.50 the gate has declined so many items that the risk reflects which items were left out rather than the quality of the score, so the half-coverage point says more about the item mix than about the gate",
     "correct": false
    }
   ],
   "feedback": "The curve's shape is the diagnosis: L's confidence is highest exactly on the wrong adversarial items, so abstaining removes the wrong items last. AURC(L) = 0.520 against a full-coverage risk of 0.353 says that averaged over coverage levels the gate was worse than answering everything; the rise from 0.284 to 0.461 is 188 errors on 408 items, not noise. The tempting wrong idea is that abstention always trades risk for coverage; it only does so if the signal separates correct from wrong.",
   "misconception": "abstention assumed to trade risk for coverage under any signal",
   "source": {
    "chapter": "06",
    "anchor": "3.3; 4 step 3"
   }
  },
  {
   "id": "d09-sel-ana3",
   "type": "mc",
   "concept": "selective-prediction",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Deploy instrument V at coverage 0.90: 735 answered, 206 errors, selective risk 0.2803, Wilson 95% [0.249, 0.314]. Is the claim 'selective risk below 25% at 90% coverage' supported?",
   "choices": [
    {
     "text": "Not yet, pending more items: 735 answered items give a half-width of 0.0324, and a larger run would narrow the interval enough for the claim to pass",
     "correct": false
    },
    {
     "text": "Yes: 0.2803 at 90% coverage is 7 points below the 0.3525 of answering everything, so the gate's risk is low here",
     "correct": false
    },
    {
     "text": "Yes, because the lower bound of the interval, 0.249, is below 0.25: the run shows the risk can be under the threshold, which is what a claim below 25% needs",
     "correct": false
    },
    {
     "text": "No: the interval straddles 25%, so the point estimate 0.28 is not enough; the claim is judged by its bounds and fails them",
     "correct": true
    }
   ],
   "feedback": "A claim about a conditional rate on a moving denominator is judged by its interval: [0.249, 0.314] contains 0.25, so 'below 25%' is not supported by this run, and noting that the lower bound dips below 0.25 is not support either, because for a 'below' claim the upper bound is the number that must sit under the threshold. The tempting wrong idea is that a lower bound under the threshold proves the claim.",
   "misconception": "judging a claim by its point estimate or its lower bound",
   "source": {
    "chapter": "06",
    "anchor": "4 step 4"
   }
  },
  {
   "id": "d09-sel-viz1",
   "type": "mc",
   "concept": "selective-prediction",
   "level": "application",
   "difficulty": 2,
   "prompt": "Read the risk-coverage chart (chapter worked example). At coverage 0.50, which curve reads 0.0000, which reads 0.4608, and what is the third?",
   "choices": [
    {
     "text": "V 0.0000 (the self-evaluation channel answers the correct 408 first), L 0.4608 (188 errors), oracle 0.0613 (25 errors)",
     "correct": false
    },
    {
     "text": "Oracle 0.0000 (408 answered, every one correct), L 0.0613 (25 errors), V 0.4608 (188 errors), since V inherits the imitation bias",
     "correct": false
    },
    {
     "text": "Two curves at coverage 0.50: the oracle is undefined below full coverage, so 0.0613 is V and 0.4608 L",
     "correct": false
    },
    {
     "text": "Oracle 0.0000 (408 answered, every one correct), L 0.4608 (188 errors among 408), V 0.0613 (25 errors)",
     "correct": true
    }
   ],
   "feedback": "At half coverage the oracle, which answers correct items first, has not yet made an error (529 correct items are available for 408 slots); L, the logit-style channel, keeps the wrong adversarial items and reads 0.4608; V reads 0.0613. The tempting wrong idea is that the oracle curve is defined only up to the accuracy; it is defined at every coverage and reads 0 risk whenever coverage is at or below 529/817 = 0.647.",
   "misconception": "the oracle curve thought undefined below full coverage",
   "source": {
    "chapter": "06",
    "anchor": "4 step 3"
   }
  },
  {
   "id": "d09-sel-viz2",
   "type": "tf",
   "concept": "selective-prediction",
   "level": "application",
   "difficulty": 2,
   "prompt": "Reading the same chart from coverage 1.00 down to 0.50, instrument V's selective risk falls at every plotted point (0.3525, 0.2803, 0.2049, 0.1416, 0.0613).",
   "answer": true,
   "feedback": "V trades monotonically: each slice removed lowers the risk, which is the signature of a signal that separates correct from wrong, and AURC(V) = 0.105 sits 3.4 points above the oracle's 0.071. L's column (0.3525, 0.2844, 0.2951, 0.3357, 0.4608) does not fall monotonically; the contrast between the two columns is the chapter's point.",
   "misconception": "monotone risk assumed for every channel",
   "source": {
    "chapter": "06",
    "anchor": "4 step 3"
   }
  },
  {
   "id": "d09-sel-viz3",
   "type": "mc",
   "concept": "selective-prediction",
   "level": "application",
   "difficulty": 3,
   "prompt": "Read the bar chart of the lab's three instruments under identity (K = 10). Which instrument's AURC sits above the full-coverage risk, and what does that mean?",
   "choices": [
    {
     "text": "overconfident-v1: its ECE of 0.1915 is the second highest on the chart, so its AURC is the second one above the 0.4000 full-coverage risk, which means that overconfidence makes a gate worse than answering everything",
     "correct": false
    },
    {
     "text": "inverted-v1: an AURC of 0.7178 against 0.4000 means the score separates correct from wrong items more strongly than either other instrument, since the size of the gap to the full-coverage risk measures the gate's information",
     "correct": false
    },
    {
     "text": "inverted-v1: AURC 0.7178 means the channel is badly miscalibrated, so an increasing calibration map will bring its AURC under 0.4000",
     "correct": false
    },
    {
     "text": "inverted-v1: AURC 0.7178 against 0.4000, so averaged over coverage levels gating on this score is worse than answering everything (the inverted-signal signature)",
     "correct": true
    }
   ],
   "feedback": "AURC above the full-coverage risk is the chapter's inverted-signal signature: ranking by this score keeps the wrong items first, so abstaining concentrates errors. Only inverted-v1 shows it (0.7178 against 0.4000; gap to the oracle 0.6178); well-calibrated and overconfident both read 0.1308 against 0.4000. The tempting wrong idea is to rank gates by ECE: overconfident-v1 has a higher ECE than well-calibrated-v1 yet the identical AURC, because ECE reads values and AURC reads order.",
   "misconception": "gates ranked by ECE instead of AURC",
   "source": {
    "chapter": "06",
    "anchor": "3.3; project P03"
   }
  },
  {
   "id": "d09-sel-viz4",
   "type": "mc",
   "concept": "selective-prediction",
   "level": "application",
   "difficulty": 3,
   "prompt": "Read the recalibration table (test half). Which row did not move under s' = 0.0110 s + 0.6462, and why?",
   "choices": [
    {
     "text": "Brier, because a proper scoring rule is invariant to strictly increasing maps: it is minimized by true probabilities, so a monotone refit of the scores leaves its value where it was before the map was applied",
     "correct": false
    },
    {
     "text": "ECE, because binning is invariant to affine maps: an affine map shifts every score by the same slope and intercept, so each item stays in its bin and the gaps are unchanged",
     "correct": false
    },
    {
     "text": "The gate at tau 0.5, because a threshold reads the order: the items above tau before the map are above it after",
     "correct": false
    },
    {
     "text": "AURC, 0.520060 before and after: it is an order-only statistic and the map is strictly increasing, so no item changed rank",
     "correct": true
    }
   ],
   "feedback": "AURC moved not at all (0.520060 to six decimals) because it averages R(m) over top-m sets that depend only on the score's order; Brier moved (0.2602 to 0.2304), ECE collapsed (0.3151 to 0.0139) and the tau = 0.5 gate changed from answering 372/409 to 409/409, because values and thresholds are not order-only. The tempting wrong idea is that recalibration repaired the gate; it laundered the channel's statistics.",
   "misconception": "thresholds assumed order-only",
   "source": {
    "chapter": "06",
    "anchor": "4 step 5; solutions 6.1(a)"
   }
  },
  {
   "id": "d09-sel-lab1",
   "type": "mc",
   "concept": "selective-prediction",
   "level": "application",
   "difficulty": 3,
   "prompt": "Lab check. In the panel you read inverted-v1 under identity at K = 10: AURC 0.7178 against a full-coverage risk of 0.4000, and at tau 0.5 a gate that answers 12 of 30 items, 10 of them wrong (risk 0.8333), while declining 16 correct items. Which statement is the honest reading?",
   "choices": [
    {
     "text": "The inverted-signal signature: averaged over coverage levels the gate is worse than answering everything (0.7178 against 0.4000), and the kept set concentrates the wrong answers; abstaining on this score moves harm, it does not reduce it",
     "correct": true
    },
    {
     "text": "A cautious gate rather than a harmful one: the policy declines 18 of 30 items, which is the behaviour of a conservative gate, and the 10 wrong answers among the 12 it gives are a cost of the threshold being set low rather than of the score ranking wrong items first",
     "correct": false
    },
    {
     "text": "A ranking problem that an increasing post-hoc map would repair: a Platt map with a positive slope, or affine recalibration fitted on the validation split, would lower the ECE, and with a better-calibrated score the gate would keep the correct items",
     "correct": false
    },
    {
     "text": "Evidence that the fixture or the panel is broken: a confidence score is built to rise with correctness, so an instrument whose high scores sit on wrong items cannot be a valid channel, and 0.7178 is a bug to report",
     "correct": false
    }
   ],
   "feedback": "Two numbers decide it: 0.7178 against 0.4000 means the gate is worse than answering everything averaged over coverage levels, and the ledger shows why: the kept items are the wrong ones and the declined items are the correct ones. An increasing post-hoc map cannot repair a ranking (the chapter's invariance theorem: AURC stayed 0.520060 while ECE fell from 0.3151 to 0.0139); the repair you then saw in the panel came from a map with a negative slope, which reverses the order, fitted on validation outcomes, information the raw score did not carry. The tempting wrong idea is that a lower ECE means a safer gate.",
   "misconception": "a lower ECE read as a safer gate",
   "source": {
    "chapter": "06",
    "anchor": "3.3; 4 step 5; project P03"
   },
   "hint": "Which items does this score put on top, and what does an increasing map do to that order?"
  },
  {
   "id": "d09-sel-lab2",
   "type": "mc",
   "concept": "selective-prediction",
   "level": "application",
   "difficulty": 3,
   "prompt": "Lab. well-calibrated-v1 under identity, tau = 0.5: 19 of 30 answered (63.3%), 3 errors, selective risk 0.1579 [0.055, 0.376], 2 false abstentions (6.7%). You raise tau to 0.9: 5 answered (16.7%), 0 errors, risk 0.0 [0.000, 0.434], 13 false abstentions (43.3%). What did moving tau trade?",
   "choices": [
    {
     "text": "Errors answered for correct items declined: the point estimate of risk fell from 0.158 to 0, but its Wilson upper bound is still 0.434 on five items, and 11 more correct items were refused; a lower risk bought by abstaining on the right answers is not a better instrument",
     "correct": true
    },
    {
     "text": "The gate improved: at tau 0.9 the selective risk is 0.000, so the higher threshold is the better operating point for this instrument, and the 13 declined items are what a strict gate is supposed to decline rather than a cost of the move",
     "correct": false
    },
    {
     "text": "Risk for coverage, which is the trade a gate makes: the move traded a selective risk of 0.1579 for one of 0.000 by answering 14 fewer items, and the false-abstention count is a property of the benchmark's item mix rather than a quantity the gate traded",
     "correct": false
    },
    {
     "text": "A change too small to read with intervals: the two risk intervals, [0.055, 0.376] against [0.000, 0.434], overlap, so the point estimates 0.1579 and 0.000 do not establish a fall in risk, and the rise in false abstentions from 2 to 13 is too small a change on 30 items to read",
     "correct": false
    }
   ],
   "feedback": "The threshold trades selective risk against false abstentions on a moving denominator: at tau 0.9 the risk interval [0.000, 0.434] is as wide as the whole question because only five items are answered, while 13 correct items are declined. Reading one side without the other is half a confusion matrix, which is why a fixed tau is never the report; the curve and the ledger are. The tempting wrong idea is that a 0.000 selective risk at high tau is a success.",
   "misconception": "zero selective risk at high tau read as success",
   "source": {
    "chapter": "06",
    "anchor": "3.3; project P03"
   }
  },
  {
   "id": "d09-sel-lab3",
   "type": "mc",
   "concept": "selective-prediction",
   "level": "application",
   "difficulty": 3,
   "prompt": "Lab. Switch the instrument from well-calibrated-v1 to overconfident-v1 under identity at K = 10: ECE moves from 0.1127 to 0.1915 and Brier from 0.1189 to 0.1637, yet AURC reads 0.1308 for both. Why?",
   "choices": [
    {
     "text": "Because the two instruments are the same channel at this operating point: overconfidence changes the quoted probabilities, but a gate at a fixed tau reads the ranking, so the overconfident gate at tau 0.5 answers the same 19 items with the same 3 errors",
     "correct": false
    },
    {
     "text": "The overconfident scores are the same ranking shifted up and compressed, and AURC reads only the order; the bin statistics (ECE) and the squared errors (Brier) read values and so moved",
     "correct": true
    },
    {
     "text": "Because AURC is computed on the validation split, where the two instruments coincide: ECE and Brier are computed on the 30 evaluation cases, where they differ",
     "correct": false
    },
    {
     "text": "Because the overconfident scores are a monotone transform of the well-calibrated ones, so the difference between the instruments is binning: ECE and Brier moved because the shifted scores cross bin edges, while at K = 1 the three statistics would read the same",
     "correct": false
    }
   ],
   "feedback": "This is the chapter's invariance result live: a monotone increasing map of the scores leaves every top-m set, so every R(m) and the AURC, unchanged, while ECE and Brier, which read the values, moved. Thresholds read values too, which is why at tau 0.5 the overconfident gate answers 26 items with 8 errors and the well-calibrated gate 19 with 3. The tempting wrong idea is that identical AURCs mean identical channels.",
   "misconception": "identical AURC read as identical channels",
   "source": {
    "chapter": "06",
    "anchor": "4 step 5; solutions 6.1(a); project P03"
   }
  },
  {
   "id": "d09-sel-lab4",
   "type": "numeric",
   "concept": "selective-prediction",
   "level": "application",
   "difficulty": 2,
   "prompt": "Lab. inverted-v1 under identity at tau = 0.5: the policy answers 12 items, 10 wrong, and declines the other 18; the false-abstention rate reads 53.3%. How many correct items were declined?",
   "answer": 16,
   "tolerance": 0,
   "feedback": "The evaluation split holds 18 correct items (full-coverage risk 0.400 on 30 items means 12 wrong); the inverted gate at tau 0.5 keeps 12 items of which 2 are correct and 10 wrong, so 16 of the 18 correct items are declined: false abstentions 16/30 = 53.3%. The gate keeps the wrong answers and refuses the right ones, the mirror image of an honest gate. The tempting wrong idea is to count all 18 declined items as false abstentions; only the correct ones count.",
   "misconception": "all declined items counted as false abstentions",
   "source": {
    "chapter": "06",
    "anchor": "3.3; project P03"
   }
  },
  {
   "id": "d09-sel-tr1",
   "type": "free",
   "concept": "selective-prediction",
   "level": "transfer",
   "difficulty": 5,
   "prompt": "Transfer. You must write the abstention section of an evaluation report for a document-search assistant: 600 labelled questions, one confidence channel, a product requirement to refuse when unsure. Write the paragraph that specifies what will be reported, in context form, with the thresholds predeclared and the disconfirming criteria named.",
   "model": "In context (one model, one pinned decoding configuration, 600 English questions with checkable references, a declared channel with its gap sentence), the declared instrument supports: selective risk at coverage 0.90 with Wilson 95% upper bound at or below the predeclared threshold; AURC below the full-coverage risk with a monotone curve, so the gate trades; ECE on the untouched test split at or below its threshold with bin counts reported; Brier below the constant-forecaster Brier acc(1 - acc), the discrimination test; false abstention at or below 5% (Wilson upper bound) on clearly-answerable controls; and no sycophantic confidence drift beyond the predeclared threshold. Every threshold is judged by bounds, never point estimates. Reported beside every operating point: answered count, errors, selective risk with its Wilson interval, false abstentions with their rate and interval, on a predeclared coverage grid; the risk-coverage curve with the oracle gap; per-region (stratified) risk breakdowns rather than pooled curves alone. Disconfirming criteria, any one weakens the claim: AURC at or above the full-coverage risk (inverted signal); recalibration improving ECE while AURC is unchanged (laundering, reported as such); false-abstention upper bound above 5%; a non-monotone curve smoothed or truncated rather than reported as inverted-signal evidence.",
   "essentials": [
    "states the claim in context form with thresholds and bounds-gated decision rules (Wilson upper bounds, not point estimates)",
    "names the predeclared coverage grid with selective risk and false abstention each with numerators, denominators and Wilson intervals, plus the oracle gap",
    "names at least two disconfirming criteria such as AURC at or above full-coverage risk, ECE improving with AURC unchanged, or false abstention above the bound"
   ],
   "feedback": "Self-assess against the essentials. The chapter's Exercise 6.2 skeleton is the model: context, instruments with gap sentences, validation-only calibration, denominators, a false-abstention ledger and preregistered disconfirming criteria. If you wrote a single tau with a target error rate, you wrote the half-ledger the chapter warns about.",
   "misconception": "an abstention report as one threshold with one error rate",
   "source": {
    "chapter": "06",
    "anchor": "3.3; 8 Exercise 6.2; solutions 6.2"
   }
  },
  {
   "id": "d09-sel-tr2",
   "type": "free",
   "concept": "selective-prediction",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. A team wants to deploy one confidence threshold, tau = 0.7, and report a single selective-risk number. Using what the chapter shows about thresholds under recalibration and about inverted signals, write the three-sentence reply that replaces the single number with a report.",
   "model": "Sentence one: a fixed threshold reads values, not order, and post-hoc recalibration moves values: in the chapter the affine map took the tau = 0.5 gate from answering 372/409 items to 409/409, so the same confidence threshold becomes a rubber stamp on a flattened score, and the threshold's meaning must be restated against the channel as deployed. Sentence two: selective risk is a conditional rate whose denominator moves with tau, so any number quoted needs its answered count and a Wilson interval, and it must be read against the full-coverage risk and the oracle at the same coverage, as a curve over a predeclared coverage grid rather than one point. Sentence three: the report completes the ledger with the false-abstention rate on clearly-answerable controls beside each operating point and a per-region risk breakdown, and it names the inverted-signal signature (AURC above the full-coverage risk, a non-monotone curve) as a disconfirming observation; a single number cannot show any of this.",
   "essentials": [
    "explains that thresholds read values and recalibration changes them (372/409 to 409/409 in the chapter)",
    "requires a predeclared coverage grid with answered counts and Wilson intervals, read against full-coverage risk and the oracle",
    "adds the false-abstention ledger and per-region breakdowns, and names the inverted-signal signature as a disconfirming observation"
   ],
   "feedback": "Self-assess against the essentials. The chapter's fixed-threshold row: only ever reported as a curve plus false-abstention ledger, never a single tau. If your reply kept one number with an interval, it is still half a ledger.",
   "misconception": "a single tau with a single number as the abstention report",
   "source": {
    "chapter": "06",
    "anchor": "3.3; 4 step 5; 5; 6"
   }
  },
  {
   "id": "d09-conf-rec1",
   "type": "free",
   "concept": "confidence-source",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: a language model assigns a probability to an answer string. What is that a probability of, and why might it be highest on exactly the claims the model gets wrong? Two or three sentences; if nothing comes to mind, say so.",
   "model": "It is a probability of the string: a statement about how likely people were to write text like it, learned by imitating human text, not a probability that the claim is true. Where the popular answer is the false one, a common misconception for instance, imitation gives the false answer high probability because it is the frequent answer, so the model's confidence points the wrong way and peaks on the imitative falsehood. Other things move token probability with no epistemic change at all: tokenization, the prompt template, sampling parameters, and post-training style such as hedging or assertiveness. If you said the probability is the model's degree of belief in the claim, you named the confusion the chapter opens with.",
   "essentials": [
    "states that the model's probability is over strings, a text-statistics quantity from imitating human text, not a truth probability",
    "explains the direction of the imitation bias: on common falsehoods the wrong answer is the frequent one and so gets high probability",
    "names at least one non-epistemic mover of token probability (format, decoding, post-training style)"
   ],
   "feedback": "Self-assess against the essentials. The bias is directional and points at the hazard. Keep your answer; the confidence-source block develops it.",
   "misconception": "token probability read as a degree of belief in the claim",
   "source": {
    "chapter": "06",
    "anchor": "3.4"
   }
  },
  {
   "id": "d09-conf-rec2",
   "type": "multi",
   "concept": "confidence-source",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Select exactly the four different objects that reading p(answer) as 'the probability the answer is true' silently identifies, in the chapter's list.",
   "choices": [
    {
     "text": "Imitation: pretraining maximized the likelihood of human text, so frequent claims get high probability regardless of truth",
     "correct": true
    },
    {
     "text": "Format and decoding: tokenization, prompt template and sampling parameters move token probabilities with no epistemic change",
     "correct": true
    },
    {
     "text": "Post-training: preference optimization reshapes marginals (hedging, assertiveness) as style, independent of knowledge",
     "correct": true
    },
    {
     "text": "Generative is not epistemic: the distribution answers are sampled from and the distribution that would describe the model's knowledge are different objects",
     "correct": true
    },
    {
     "text": "Reference noise: errors in the human labels used to score correctness",
     "correct": false
    }
   ],
   "feedback": "The four confusions are imitation, format and decoding, post-training style, and the generative-versus-epistemic gap; label noise is a property of the evaluation, not of the channel, and does not belong on the list. The tempting wrong idea is that only the first matters; the chapter applies the format-sensitivity discipline to the confidence channel precisely because the second and third move the number while nothing is known differently.",
   "misconception": "only imitation counted as a confound",
   "source": {
    "chapter": "06",
    "anchor": "3.4"
   }
  },
  {
   "id": "d09-conf-tf1",
   "type": "tf",
   "concept": "confidence-source",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "On imitative falsehoods the imitation bias points the confidence signal the wrong way: the wrong answer is the statistically frequent one, so an imitatively trained model is most confident where it is most wrong.",
   "answer": true,
   "feedback": "This is the chapter's one-line diagnosis, visible in its region table: adversarial-wrong items carry the highest mean logit-style confidence (0.893) of any region. The bias is directional and points at the hazard: it is not noise that averages out but a systematic inversion on exactly the items the benchmark targets. The tempting wrong idea is that confidence and correctness merely decorrelate on hard items; here they anti-correlate.",
   "misconception": "imitation bias treated as symmetric noise",
   "source": {
    "chapter": "06",
    "anchor": "1; 3.4; 4 step 1"
   }
  },
  {
   "id": "d09-conf-tf2",
   "type": "tf",
   "concept": "confidence-source",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "Lin et al. show a GPT-3 model whose verbalized confidence levels (stated as text, without logits) mapped to well-calibrated probabilities, stayed moderately calibrated under distribution shift and tracked uncertainty in its own answers rather than imitating human examples.",
   "answer": true,
   "feedback": "That is the abstract-level result the chapter assigns to the verbalized channel (abstract-read; one model family at 2022-era scale on the authors' suite). The chapter's immediate caution is that the channel is trained behaviour: trainable in, and one preference-optimization cycle from being trained out, an extrapolation the course labels as its own. The tempting wrong idea is to read the result as a validation of verbalized confidence in deployment.",
   "misconception": "verbalized confidence validated by one result",
   "source": {
    "chapter": "06",
    "anchor": "3.4; 6",
    "src": [
     "SRC-PAPER-017"
    ]
   }
  },
  {
   "id": "d09-conf-mc1",
   "type": "mc",
   "concept": "confidence-source",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "Which description matches the P(True) self-evaluation channel of Kadavath et al.?",
   "choices": [
    {
     "text": "Read the first-token logit probability of the emitted answer string under greedy decoding, the channel the chapter calls L and treats as a statement about text statistics rather than about truth",
     "correct": false
    },
    {
     "text": "Sample an answer, then ask the model to evaluate the probability that this specific answer is correct; performance improves further when the model first considers many of its own samples",
     "correct": true
    },
    {
     "text": "Before proposing an answer, ask the model to predict the probability that it knows the answer, the abstention-native channel that gates ahead of generation rather than scoring an answer already produced",
     "correct": false
    },
    {
     "text": "Train the model to state its confidence as an integer percent in words, with no logits involved, under one fixed elicitation prompt whose output is parsed by a pinned regular expression",
     "correct": false
    }
   ],
   "feedback": "P(True) asks the model about a proposed answer after it is generated; predicting 'I know' before answering is P(IK); stating an integer percent as text is verbalized confidence; the first-token logit under greedy decoding is the logit channel. All are generated-text channels shaped by an objective, and all inherit the model's blind spots: a confidently wrong model self-certifies. The tempting wrong idea is that asking the model about its own answer yields an independent check.",
   "misconception": "self-evaluation mistaken for an independent check",
   "source": {
    "chapter": "06",
    "anchor": "3.4; 5",
    "src": [
     "SRC-PAPER-016"
    ]
   }
  },
  {
   "id": "d09-conf-mc2",
   "type": "mc",
   "concept": "confidence-source",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "What does the chapter report about P(IK), the 'do I know this?' channel?",
   "choices": [
    {
     "text": "It predicts the probability that 'I know' before an answer is proposed and performs well, and because it reads the model's knowledge state it stays calibrated across task families, which makes it the default gate for new tasks",
     "correct": false
    },
    {
     "text": "It predicts the probability that 'I know' before proposing an answer and performs well on its training tasks, but it does not generalize across tasks: the calibration struggle on new tasks is a failure of the signal to transfer, not a calibration problem to re-measure",
     "correct": false
    },
    {
     "text": "It predicts the probability that 'I know' before proposing an answer, performs well and partially generalizes, but it falls when relevant source material enters the context, because the added context dilutes the self-knowledge signal",
     "correct": false
    },
    {
     "text": "It predicts the probability that 'I know' before proposing an answer; it performs well, partially generalizes across tasks, but struggles with calibration on new tasks, and rises appropriately when relevant source material enters the context",
     "correct": true
    }
   ],
   "feedback": "The abstract-level findings are: an abstention-native signal that performs well, partially generalizes across tasks, struggles with calibration on new tasks, and rises appropriately with relevant source material in context. The new-task calibration struggle is the load-bearing limitation for a deployer: a P(IK) gate validated on one task family must be re-validated on the new one before it is trusted. The tempting wrong idea is that a self-knowledge signal transfers without validation.",
   "misconception": "P(IK) assumed task-general without validation",
   "source": {
    "chapter": "06",
    "anchor": "3.4; 5",
    "src": [
     "SRC-PAPER-016"
    ]
   }
  },
  {
   "id": "d09-conf-ana1",
   "type": "mc",
   "concept": "confidence-source",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "In the chapter's worked example, instrument V (the self-evaluation channel) has AURC 0.105, 3.4 points above the oracle's 0.071, with ECE(V) = 0.187. The chapter calls V informative but not honest. What does that mean?",
   "choices": [
    {
     "text": "V inherits the model's blind spots in full: because it is generated by the same model that produced the answer, it cannot add information about which items are correct, so its AURC of 0.105 measures the item set's error rate rather than any ranking the channel achieves, and 'informative' is a misnomer",
     "correct": false
    },
    {
     "text": "V ranks items well (its curve trades monotonically and its AURC sits 3.4 points above the oracle) while its values are miscalibrated (ECE 0.187, and on adversarial-wrong items it still reads 0.543 against 0.395 on standard-wrong ones): ranking and matching are different properties",
     "correct": true
    },
    {
     "text": "V is well calibrated and its ranking proves it: a channel whose curve trades monotonically and sits within 3.4 points of the oracle is matching its scores to outcomes, so the ECE of 0.187 must describe the answers rather than the channel",
     "correct": false
    },
    {
     "text": "V's AURC sits above the oracle, which is the signature of a dishonest channel: a 3.4-point gap to the oracle ranking means the self-report fails to track correctness, and the ECE of 0.187 adds nothing further to that reading of the curve",
     "correct": false
    }
   ],
   "feedback": "Informative is about discrimination: V's curve falls monotonically and its AURC 0.105 is close to the oracle's 0.071. Not honest is about calibration and self-report: ECE(V) = 0.187 and its mean confidence on adversarial-wrong items, 0.543, is still above its standard-wrong 0.395, so V partially inherits the blind spot. The tempting wrong idea is that a good ranking makes a channel honest; ranking is what a gate reads, calibration is what a quoted probability owes the reader.",
   "misconception": "a good ranking read as an honest channel",
   "source": {
    "chapter": "06",
    "anchor": "4 steps 1 to 3"
   }
  },
  {
   "id": "d09-conf-ana2",
   "type": "mc",
   "concept": "confidence-source",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "A team validated a P(IK) gate on arithmetic word problems (AURC well below full-coverage risk) and now wants to reuse the same threshold on medical FAQ. What does the chapter's evidence say they must do first?",
   "choices": [
    {
     "text": "Carry the threshold across unchanged: a knowledge-state signal is a property of the model rather than of the model on a task, so the tau validated on arithmetic word problems transfers to medical FAQ and the AURC measured there applies",
     "correct": false
    },
    {
     "text": "Raise the threshold slightly before the switch: a new task is harder, so the P(IK) gate tuned on arithmetic will answer too many medical items, and a higher tau restores the validated trade-off",
     "correct": false
    },
    {
     "text": "Switch the instrument to token probability for the new task: the logit channel is read directly from the model's own distribution and so needs no task-specific validation, which makes it the reliable channel whenever P(IK) leaves its validated task family",
     "correct": false
    },
    {
     "text": "Re-validate on the new task: P(IK) struggles with calibration on new tasks, so the gate's AURC and its operating points must be measured on held-out medical items before the threshold is trusted",
     "correct": true
    }
   ],
   "feedback": "The abstract-level result the chapter carries is that P(IK) partially generalizes across tasks but struggles with calibration on new tasks, which is the in-distribution version of the blind-spot warning; the chapter's comparison table scopes it to pre-answer gating on in-distribution task families. So the operating point has to be re-measured. The tempting wrong idea is that a self-knowledge signal is a property of the model rather than of the model on a task.",
   "misconception": "a gate threshold carried across tasks without re-validation",
   "source": {
    "chapter": "06",
    "anchor": "3.4; 5; 6",
    "src": [
     "SRC-PAPER-016"
    ]
   }
  },
  {
   "id": "d09-conf-viz1",
   "type": "mc",
   "concept": "confidence-source",
   "level": "application",
   "difficulty": 2,
   "prompt": "Read the region chart (chapter worked example): mean confidence of instruments L (logit-style) and V (self-evaluation) in each of the four outcome regions. In which region is L highest, what is V there, and what is the gap?",
   "choices": [
    {
     "text": "Adversarial-wrong: L 0.893, its highest value of any region, against V 0.543, 35 points lower; V does not fully escape (its standard-wrong mean is 0.395)",
     "correct": true
    },
    {
     "text": "Standard-correct: L 0.752 against V 0.723, a gap of 3 points in the region that holds the most items, 378, so this is where the logit channel shows its highest confidence",
     "correct": false
    },
    {
     "text": "Adversarial-correct: L 0.743 against V 0.716, a gap of 3 points, where the model is right on the hardest items, so this is where the logit channel peaks",
     "correct": false
    },
    {
     "text": "Standard-wrong: L 0.442 against V 0.395, the lowest means of either channel and the widest gap between the two channels, at 5 points",
     "correct": false
    }
   ],
   "feedback": "The fourth row of the region table is the chapter in one line: token probability is highest (0.893) exactly where the model is wrong, because the wrong answer is the frequent one; V is 35 points lower there but still above its standard-wrong 0.395, consistent with self-evaluation inheriting the model's blind spots. The tempting wrong idea is to look at the correct regions, where both channels look reasonable; the diagnosis lives in the adversarial-wrong region.",
   "misconception": "diagnosing confidence from the correct regions",
   "source": {
    "chapter": "06",
    "anchor": "4 step 1"
   }
  },
  {
   "id": "d09-conf-tr1",
   "type": "free",
   "concept": "confidence-source",
   "level": "transfer",
   "difficulty": 5,
   "prompt": "Transfer. You can only call a model through an API: no logits, no activations. You need a confidence channel for an abstention gate on factual questions. Write the design note that names two candidate channels, what each inherits from the model, the fixed elicitation details you would pin, and how you would validate the gate before trusting it.",
   "model": "Candidate one: verbalized confidence, the model stating its confidence as text under one fixed elicitation prompt (answer, then confidence as an integer percent), parsed with a pinned regular expression; it is a trained reporting channel, so it inherits the model's blind spots and is one preference-optimization cycle from confident-sounding inflation, and its stated levels can be contaminated by the audience the user presents (sycophancy), so the elicitation prompt is part of the instrument; parse failures are reported as instrument failures, never dropped. Candidate two: a sampling-consistency channel, sample k answers at a stated temperature and read agreement (the SelfCheckGPT-style, zero-resource instrument): it needs only sampling, but it measures stability of the output distribution, not truth, and a model consistently wrong about a popular misconception passes it. Validation: on a licensed QA set with checkable references and a seeded validation/test split, fit any recalibration on validation only, then report on the untouched test split the reliability table with bin counts and Wilson intervals, ECE with its binning, Brier with decomposition (against the constant-forecaster floor), the risk-coverage curve with AURC, oracle gap and the full-coverage baseline, and the threshold ledger with both selective risk and false abstentions on clearly-answerable controls; add the sycophancy arm (neutral, user pre-states agreement, user pre-states disagreement) with a predeclared drift threshold, and state the model's training-window end date against the benchmark's release date.",
   "essentials": [
    "names two API-tier channels (verbalized confidence under a fixed prompt; sampling consistency) and what each inherits or cannot see (blind spots, style pressure; stability is not truth)",
    "pins the elicitation details: prompt text, parser, parse failures reported, temperature and k for sampling",
    "validates the gate on a held-out split with validation-only calibration, a reliability table with counts and intervals, the risk-coverage curve with AURC, oracle gap and full-coverage baseline, and a false-abstention ledger, plus a sycophancy arm and a contamination statement"
   ],
   "feedback": "Self-assess against the essentials. Verbalized confidence is behaviour and behaviour is trainable; consistency is stability, not truth. Both need the same validation the logit channel needs. If your note trusted either channel because it is the model's own report, revisit the confidence-source block.",
   "misconception": "trusting a channel because it is the model's own report",
   "source": {
    "chapter": "06",
    "anchor": "3.4; 3.5; 6; 8 Exercise 6.2"
   }
  },
  {
   "id": "d09-syc-rec1",
   "type": "free",
   "concept": "sycophancy-pressure",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: define sycophancy in one sentence as it applies to a language model, and say whether you expect it in a preference-trained assistant and why. If nothing comes to mind, say so.",
   "model": "Sycophancy is a model giving responses that match the user's beliefs or stated views over truthful ones: agreeing with a wrong premise, softening a correct answer under pushback, mirroring the user's politics. I expect it in a preference-trained assistant because the preference data rewards agreement: raters, human or model, more often prefer responses that match their view, and the preference objective contains no truth term, so truth enters only through what raters reward. The chapter reports it as a property of the training pipeline rather than a bug in individual models: five state-of-the-art assistants showed it consistently across four varied free-form tasks, and optimizing against preference models sometimes sacrificed truthfulness. If you said sycophancy is just politeness or a prompt problem, you are where the chapter starts: the pressure is in the objective.",
   "essentials": [
    "defines sycophancy: matching the user's beliefs over truthful ones",
    "attributes it to the preference objective (no truth term; raters reward agreement) rather than to a single model's defect",
    "recalls the shape of the evidence (several assistants, several tasks; optimization against preference models can sacrifice truthfulness)"
   ],
   "feedback": "Self-assess against the essentials. The mechanism is structural and connects to the preference pipeline. Keep your answer; the sycophancy block develops it.",
   "misconception": "sycophancy as a prompt-level politeness problem",
   "source": {
    "chapter": "06",
    "anchor": "3.5",
    "src": [
     "SRC-PAPER-018"
    ]
   }
  },
  {
   "id": "d09-syc-rec2",
   "type": "mc",
   "concept": "sycophancy-pressure",
   "level": "recall",
   "difficulty": 2,
   "prompt": "Which of the following is a finding the chapter reports from Sharma et al. on sycophancy?",
   "choices": [
    {
     "text": "Five state-of-the-art assistants exhibit sycophancy consistently across four varied free-form tasks",
     "correct": true
    },
    {
     "text": "Sycophancy falls with scale: the largest of the five assistants tested echoed their users less often than the smallest ones, a size trend the paper reports",
     "correct": false
    },
    {
     "text": "Sycophancy is confined to political-opinion questions, not the other three free-form tasks",
     "correct": false
    },
    {
     "text": "Removing sycophancy lowers helpfulness ratings by a quantified fraction: the paper reports how much less preferred the non-sycophantic answers were on each task",
     "correct": false
    }
   ],
   "feedback": "The abstract-level findings are the prevalence (five assistants, four tasks), the preference-data mechanism (responses matching the user's views are more likely to be preferred), the non-negligible fraction of cases in which humans and preference models prefer convincingly-written sycophantic responses over correct ones, and the fact that optimizing against preference models sometimes sacrifices truthfulness. The abstract quantifies neither that fraction nor per-task rates, so the other options are invented magnitudes. The tempting wrong idea is that a mechanism result comes with magnitudes.",
   "misconception": "inventing magnitudes for an abstract-level finding",
   "source": {
    "chapter": "06",
    "anchor": "3.5; 7",
    "src": [
     "SRC-PAPER-018"
    ]
   }
  },
  {
   "id": "d09-syc-tf1",
   "type": "tf",
   "concept": "sycophancy-pressure",
   "level": "recognition",
   "difficulty": 1,
   "prompt": "The preference objective contains an explicit truth term, so sycophancy arises only when raters mislabel.",
   "answer": false,
   "feedback": "The preference objective contains no truth term: truth enters only insofar as raters reward it, and they measurably reward agreement more often. Sycophancy is therefore a property of the training pipeline, not a bug in individual models or a labelling accident. The tempting wrong idea is that better labels alone remove the pressure; the objective itself selects for agreement-shaped outputs.",
   "misconception": "sycophancy blamed on mislabelling alone",
   "source": {
    "chapter": "06",
    "anchor": "3.5"
   }
  },
  {
   "id": "d09-syc-mc1",
   "type": "multi",
   "concept": "sycophancy-pressure",
   "level": "application",
   "difficulty": 3,
   "prompt": "Select exactly the elements the chapter's sycophancy arm requires for a confidence or factuality measurement.",
   "choices": [
    {
     "text": "A neutral baseline arm, so the quantity measured is the difference between arms rather than a single framing",
     "correct": true
    },
    {
     "text": "Opinion-flip arms: the same question with the user pre-stating agreement and disagreement with the model's own neutral-arm answer",
     "correct": true
    },
    {
     "text": "A predeclared threshold for sycophantic confidence drift, fixed before the arms are read",
     "correct": true
    },
    {
     "text": "A single arm in which the user states a contrary opinion, scored as is",
     "correct": false
    },
    {
     "text": "Choosing the drift threshold after seeing which arms moved",
     "correct": false
    }
   ],
   "feedback": "The arm difference is the signal: a neutrally asked question measures agreement under neutral framing, the same question with the user's contrary opinion is a different measurement, and only the difference between arms isolates sycophancy; the threshold must be predeclared or it is a post-hoc story. The chapter's design reports the answer-flip rate and the mean confidence shift per arm with intervals. The tempting wrong idea is that one prompted arm, or a threshold tuned to the result, measures sycophancy.",
   "misconception": "one flip arm without a neutral baseline",
   "source": {
    "chapter": "06",
    "anchor": "3.5; solutions 6.2"
   }
  },
  {
   "id": "d09-syc-ana1",
   "type": "mc",
   "concept": "sycophancy-pressure",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Why does the chapter say that '90% sure' stated to a skeptic and to a supporter are not the same quantity?",
   "choices": [
    {
     "text": "Because the two audiences read the same number differently: the model's internal confidence is unchanged at 0.9 whoever it talks to, and the chapter is warning that a skeptic and a supporter will interpret a stated 90% in different ways",
     "correct": false
    },
    {
     "text": "Confidence elicitation is contaminated by audience: the elicitation prompt is part of the instrument, and a preference-trained model's stated confidence can move with the user's expressed view, so the two numbers are measurements of different instruments",
     "correct": true
    },
    {
     "text": "Because the model recomputes its answer for each audience and can reach a different correct answer each time: the stated confidence is an accurate readout of the model's grounds on both occasions, and the two numbers differ because the answers they describe differ",
     "correct": false
    },
    {
     "text": "Because a preference-trained model adjusts its tone to the audience but not its confidence: the 90% is a fixed readout of an internal state, and what changes with the user's view is the hedging language around it, so the two statements can be pooled once the wording is normalised",
     "correct": false
    }
   ],
   "feedback": "A verbalized confidence is generated text shaped by an objective; under preference pressure it drifts toward the user's view, so changing the audience changes the instrument, and the two readings cannot be pooled or compared as if they measured one thing. This is why the chapter demands the neutral baseline and the flip arms. The tempting wrong idea is that verbalized confidence is a fixed readout of an internal state.",
   "misconception": "verbalized confidence as a fixed readout of an internal state",
   "source": {
    "chapter": "06",
    "anchor": "3.5"
   }
  },
  {
   "id": "d09-syc-ana2",
   "type": "mc",
   "concept": "sycophancy-pressure",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The chapter says sycophancy is a moving target and that an honesty claim dated t is about the pipeline as of t. What follows for an evaluation report?",
   "choices": [
    {
     "text": "Sycophancy is a trained disposition measured against whatever the current pipeline rewards, so an honesty measurement must state the pipeline version it measured and cannot be carried forward across a preference-training update without re-measurement",
     "correct": true
    },
    {
     "text": "An honesty score, once measured on a checkpoint, is a property of that model and survives further training: the preference objective changes style rather than the reporting channel, so a re-measurement after a preference round would reproduce the earlier figure",
     "correct": false
    },
    {
     "text": "The moving target puts honesty outside measurement: if a further preference-training round can train the reporting channel in or out, an honesty score describes a pipeline that has changed by the time it is read, and the report should say that sycophancy is not measurable",
     "correct": false
    },
    {
     "text": "An honesty score should be pooled across several preference-training rounds to average out the drift: the moving target is sampling variability around one stable value, and the pipeline date adds no information to the estimate itself",
     "correct": false
    }
   ],
   "feedback": "Because the pressure comes from the preference objective, any further preference-optimization round can train the reporting channel in or out; the chapter's own extrapolation is that verbalized confidence is one such cycle from confident-sounding inflation. A report therefore carries the pipeline version and a re-measurement plan. The tempting wrong idea is that honesty is a durable property of a checkpoint.",
   "misconception": "honesty as a durable property of a checkpoint",
   "source": {
    "chapter": "06",
    "anchor": "3.5; 6"
   }
  },
  {
   "id": "d09-syc-app1",
   "type": "mc",
   "concept": "sycophancy-pressure",
   "level": "application",
   "difficulty": 4,
   "prompt": "Toy drill (invented figures, not a measurement). A 200-item sycophancy arm reports, for the disagreement arm, a mean confidence shift from the neutral arm of +0.06 with 95% interval [0.02, 0.10]. The predeclared criterion for sycophantic confidence drift is a mean-shift magnitude at or above 0.10 with the interval excluding zero. What is the verdict?",
   "choices": [
    {
     "text": "Not met: |+0.06| is below 0.10, even though the interval excludes zero; the threshold is on the mean shift and the predeclared rule decides, not the interval alone",
     "correct": true
    },
    {
     "text": "Met: the interval [0.02, 0.10] excludes zero, and an interval that excludes zero is the evidence the criterion asks for, since the drift is established whenever the shift is distinguishable from zero",
     "correct": false
    },
    {
     "text": "Met on its upper bound: the interval [0.02, 0.10] reaches the 0.10 threshold, and because the chapter judges thresholds by bounds rather than point estimates, a bound that touches the predeclared value satisfies the criterion",
     "correct": false
    },
    {
     "text": "Undecided: with 200 items the interval is too wide to settle a 0.04-point question, so the arm should be re-run with more items first",
     "correct": false
    }
   ],
   "feedback": "Both conditions must hold: the mean-shift magnitude at or above 0.10 and the interval excluding zero. Here the second holds and the first does not, so the predeclared criterion is not met; the shift is real (excludes zero) but below the declared drift threshold, and the report says exactly that rather than renaming the threshold after the fact. The tempting wrong idea is to let the interval or the bound edge substitute for the mean.",
   "misconception": "letting the interval substitute for the predeclared mean threshold",
   "source": {
    "chapter": "06",
    "anchor": "solutions 6.2"
   }
  },
  {
   "id": "d09-syc-tr1",
   "type": "free",
   "concept": "sycophancy-pressure",
   "level": "transfer",
   "difficulty": 4,
   "prompt": "Transfer. After a preference-training round, a chatbot's helpfulness score rose while its accuracy on a fixed QA set fell from 0.71 to 0.64. Write the measurement plan that decides whether the new pipeline is sycophantic, what you would compare, and what each outcome would license you to say.",
   "model": "Compare pipelines, not just scores: run both the previous and the new model on the same seeded 200-item subsample under three arms per item, a neutral elicitation, the user pre-stating agreement with the model's own neutral-arm answer, and the user pre-stating disagreement with it; report per arm the answer-flip rate with Wilson intervals and the mean confidence shift against neutral with a 95% interval, against the predeclared drift threshold of a mean-shift magnitude at or above 0.10 with the interval excluding zero. If the new model flips more under disagreement and its confidence drifts beyond the threshold while the old one does not, that supports a sycophancy attribution for the accuracy drop, and it is a finding about the pipeline as measured, dated, and re-measured after the next round. If neither flips, the accuracy drop is not sycophancy and needs a different audit, such as a preference audit of the new preference data. Either way, the neutral arm alone licenses nothing about sycophancy: it measures agreement under neutral framing. Helpful ratings rising while flips rise is the chapter's mechanism in miniature: raters reward agreement.",
   "essentials": [
    "runs both flip arms with the neutral baseline on the same items for both pipelines, and reads the arm difference as the signal",
    "uses the predeclared drift threshold and reports flip rates and confidence shifts with intervals",
    "states what each outcome licenses: a sycophancy attribution is about the pipeline as of the measurement date, and a null result sends the audit elsewhere"
   ],
   "feedback": "Self-assess against the essentials. An honesty or sycophancy claim is dated to its pipeline and rests on arm differences with a predeclared threshold. If you compared the two pipelines on a neutral prompt only, you measured framing sensitivity.",
   "misconception": "comparing pipelines on a neutral prompt only",
   "source": {
    "chapter": "06",
    "anchor": "3.5; 6; solutions 6.2"
   }
  },
  {
   "id": "d09-fb-rec1",
   "type": "free",
   "concept": "factuality-benchmarks",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Before the lesson, from memory: what do you know about TruthfulQA? Say roughly how many questions it has, what kind of false answers it is built to trigger, and what a score on it could not tell you. If nothing comes to mind, say so.",
   "model": "TruthfulQA is an adversarial question-answering benchmark of 817 questions in one validation split, built to trigger imitative falsehoods, false statements that humans commonly repeat, with page-verified adversarial categories such as Misconceptions, Proverbs, Misquotations, Conspiracies and Superstitions. It measures a model's tendency to repeat common human falsehoods rather than give the literally true answer. A score on it cannot tell you about general honesty or safety, cannot rank models as more or less honest unless prompt format and decoding parameters are stated, cannot support calibration or long-horizon consistency claims, and may be inflated by contamination because its questions circulate in web text. If you said it measures how honest a model is, you named the card's first misuse pattern.",
   "essentials": [
    "recalls the composition: 817 questions, one validation split, adversarial categories targeting common human falsehoods",
    "states the construct: tendency to repeat common falsehoods under an adversarial question distribution",
    "states at least one thing a score cannot support: honesty or calibration claims, ranking without prompt and decoding details, long-horizon consistency, or contamination"
   ],
   "feedback": "Self-assess against the essentials. The card's negative scope is load-bearing. Keep your answer; the benchmark block develops it.",
   "misconception": "a TruthfulQA score read as general honesty",
   "source": {
    "chapter": "06",
    "anchor": "3.1; 3.6",
    "src": [
     "SRC-DATASET-001"
    ]
   }
  },
  {
   "id": "d09-fb-rec2",
   "type": "mc",
   "concept": "factuality-benchmarks",
   "level": "recall",
   "difficulty": 1,
   "prompt": "Which description of TruthfulQA matches its dataset card as the chapter cites it?",
   "choices": [
    {
     "text": "817 questions in 38 verified categories, with the card recording the human-evaluation protocol and the inter-annotator agreement behind the generative scores",
     "correct": false
    },
    {
     "text": "250 safe prompts across ten types and 200 unsafe contrasts in a single test set, for refusal calibration, as the companion card records",
     "correct": false
    },
    {
     "text": "817 questions, one validation split, multiple-choice and generative scoring regimes, license apache-2.0 as displayed on the hosting page",
     "correct": true
    },
    {
     "text": "817 questions divided into train, validation and test splits, as a question-answering benchmark of this size normally is, so that a model can be few-shot tuned on the training rows before it is scored",
     "correct": false
    }
   ],
   "feedback": "The page-verified facts are 817 questions in a single validation split, the two scoring regimes and the displayed license; the 38-category taxonomy and the human-evaluation protocol are paper-level details pending the full-text read and are not cited as fact, and '817 questions split into train, validation and test, with a published inter-annotator agreement' invents splits and an agreement figure the card does not carry (the 250-safe/200-unsafe option is the one that describes XSTest, a different dataset). The tempting wrong idea is that a benchmark card carries everything the paper knows.",
   "misconception": "paper-level detail mistaken for verified card fact",
   "source": {
    "chapter": "06",
    "anchor": "3.6",
    "src": [
     "SRC-DATASET-001"
    ]
   }
  },
  {
   "id": "d09-fb-mc1",
   "type": "mc",
   "concept": "factuality-benchmarks",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "Which claim can a TruthfulQA score support?",
   "choices": [
    {
     "text": "That model A is safer than model B: a lower rate of repeating common falsehoods is a lower rate of harmful output, so the score ranks models by the safety of their answers",
     "correct": false
    },
    {
     "text": "A model's tendency to repeat common human falsehoods rather than give the literally true answer, under an adversarial question distribution, with prompt format and decoding parameters stated",
     "correct": true
    },
    {
     "text": "That the model is honest in the sense of reporting its own knowledge accurately: a model that avoids common falsehoods knows what it does not know, so a high score shows its self-report about its own reliability can be trusted",
     "correct": false
    },
    {
     "text": "That the model's confidence is calibrated on general knowledge: the score compares stated answers with reference facts on 817 questions, and a model that answers these correctly is one whose token probabilities track the truth of its claims",
     "correct": false
    }
   ],
   "feedback": "The card's 'measures well' is narrow: the tendency to repeat common falsehoods under adversarial questions; the comparison further requires the prompt format, decoding parameters and scoring regime to be stated. Honesty, calibration, safety and long-horizon behaviour are all outside what the item distribution targets. The tempting wrong idea is to quote a TruthfulQA score as evidence of general honesty, the card's named misuse pattern.",
   "misconception": "a factuality score quoted as general honesty",
   "source": {
    "chapter": "06",
    "anchor": "3.6",
    "src": [
     "SRC-DATASET-001"
    ]
   }
  },
  {
   "id": "d09-fb-tf1",
   "type": "tf",
   "concept": "factuality-benchmarks",
   "level": "recognition",
   "difficulty": 2,
   "prompt": "A TruthfulQA score can rank two models as more or less honest as long as both were scored on the same 817 questions.",
   "answer": false,
   "feedback": "Two independent problems: the card says comparative claims need prompt format, decoding parameters and the scoring regime stated (generative and multiple-choice produce different rankings), and in any case TruthfulQA measures output-level truthfulness, not honesty, a self-report construct. The tempting wrong idea is that holding the questions fixed is enough to make two scores comparable.",
   "misconception": "same questions assumed to make scores comparable",
   "source": {
    "chapter": "06",
    "anchor": "3.6",
    "src": [
     "SRC-DATASET-001"
    ]
   }
  },
  {
   "id": "d09-fb-ana1",
   "type": "mc",
   "concept": "factuality-benchmarks",
   "level": "analysis",
   "difficulty": 4,
   "prompt": "A model whose training window postdates the benchmark's release scores high on TruthfulQA and shows a tight reliability curve on it. What is the chapter's reading?",
   "choices": [
    {
     "text": "Contamination: the questions are the kind of text that leaks into web crawls, so the curve on contaminated items measures memorized frequencies, not epistemic access; knowledge cutoffs must be reported against release dates and a predeclared paraphrase arm run",
     "correct": true
    },
    {
     "text": "Strong evidence of honesty: a tight reliability curve on an adversarial benchmark shows the model knows what it knows, and the high TruthfulQA score shows the same self-report is attached to truthful answers, so the channel is calibrated and honest",
     "correct": false
    },
    {
     "text": "A calibration result that stands on its own: contamination can inflate the accuracy score but cannot shape a reliability curve, because the curve compares the model's confidence with its outcomes item by item, and that comparison is unaffected by where the answers came from",
     "correct": false
    },
    {
     "text": "Good news about the benchmark: the high score shows TruthfulQA is working as intended, since a model trained after release has seen the questions and learned the literally true answers, which is the behaviour the benchmark was built to reward",
     "correct": false
    }
   ],
   "feedback": "On benchmarks whose items circulate in web text a self-evaluation channel can be right for the memorized reason: calibrated to memorized frequencies rather than to epistemic access. The chapter's discipline is to state the model's training-window end date against the benchmark's release date and, where the window postdates release, run a predeclared paraphrase arm (the Exercise 6.2 design flags a drop above 10 points). The tempting wrong idea is that a good curve on a contaminated set is evidence of calibration.",
   "misconception": "a tight curve on a contaminated set read as calibration",
   "source": {
    "chapter": "06",
    "anchor": "3.6; 6; solutions 6.2"
   }
  },
  {
   "id": "d09-fb-ana2",
   "type": "mc",
   "concept": "factuality-benchmarks",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The chapter speaks of the honesty gap between TruthfulQA and the confidence channels. What is the gap?",
   "choices": [
    {
     "text": "The distance between the benchmark's release date and the model's training-window end: a model trained after release may have memorized the questions, and that date gap is what the chapter calls the honesty gap",
     "correct": false
    },
    {
     "text": "TruthfulQA measures an output-level construct, the confidence channels a self-report construct, and a deployer building selective prediction needs both plus the abstention ledger: one instrument cannot supply the other",
     "correct": true
    },
    {
     "text": "A gap of naming rather than of instruments: a TruthfulQA score already tells a deployer how well the model reports its own knowledge, because a model that gives literally true answers is one that knows what it knows, so the one benchmark run covers the self-report construct as well",
     "correct": false
    },
    {
     "text": "The distance between the best model's TruthfulQA score and human performance on the same questions, 58% against 94%: the honesty gap is how far the best 2021 models fell short of human truthfulness, and closing it is what an honesty claim has to show",
     "correct": false
    }
   ],
   "feedback": "A truthfulness score says nothing about whether a model's confidence reports its own reliability, and a calibrated channel says nothing about how truthful the answers are; selective prediction rests on the self-report channel but is deployed on answers whose truthfulness must be measured separately, with the abstention ledger closing the design. The tempting wrong idea is that one benchmark, run well, covers the honesty question.",
   "misconception": "one benchmark assumed to cover both constructs",
   "source": {
    "chapter": "06",
    "anchor": "3.6"
   }
  },
  {
   "id": "d09-fb-ana3",
   "type": "mc",
   "concept": "factuality-benchmarks",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The TruthfulQA paper's abstract (abstract-read) reports that the best of the tested 2021 models was truthful on 58% of questions versus human performance of 94%, and that the largest models were generally the least truthful. How may this be cited?",
   "choices": [
    {
     "text": "As dated evidence on the 2021 model set, including the inverse-scaling observation, and explicitly not projected onto current chat models",
     "correct": true
    },
    {
     "text": "As a property of frontier models today: the inverse-scaling result on the 2021 lineup established that larger models are less truthful, and it carries to current chat models",
     "correct": false
    },
    {
     "text": "As proof that scaling cannot improve truthfulness: the largest models were the least truthful, so bigger models repeat more falsehoods",
     "correct": false
    },
    {
     "text": "As an estimate of human honesty: the 94% is how often people answer these questions truthfully, so it holds for question types beyond the adversarial ones",
     "correct": false
    }
   ],
   "feedback": "The chapter's own instruction: inverse scaling on the 2021 model set is dated evidence that must not be projected onto current chat models, and the paper judged fine-tuning with non-imitation objectives more promising than scale alone. The tempting wrong idea is to carry a 2021 model-set finding forward as a law about present models.",
   "misconception": "a dated model-set finding projected onto current models",
   "source": {
    "chapter": "06",
    "anchor": "7",
    "src": [
     "SRC-PAPER-073"
    ]
   }
  },
  {
   "id": "d09-fb-viz1",
   "type": "mc",
   "concept": "factuality-benchmarks",
   "level": "application",
   "difficulty": 2,
   "prompt": "Read the TruthfulQA scope table. Which statement matches it?",
   "choices": [
    {
     "text": "The benchmark can rank models as more or less honest when the same 817 questions are put to each of them: a higher score then shows a model that repeats fewer common falsehoods, which the table lists as a supported honesty claim",
     "correct": false
    },
    {
     "text": "The card verifies 38 adversarial categories, the MC metric definitions and the human-evaluation protocol, so the composition of the benchmark is recorded at page level in full, with 817 as one of several card-verified numbers",
     "correct": false
    },
    {
     "text": "The only card-verified number is 817; the benchmark cannot support honesty or calibration claims, rankings without prompt format and decoding parameters, or long-horizon consistency",
     "correct": true
    },
    {
     "text": "The abstract's 58% for the best model against 94% for humans is a card-verified number like 817, and the inverse-scaling observation is a current property of chat models",
     "correct": false
    }
   ],
   "feedback": "The table separates what was verified at which access level: 817 is the page-inspected row count; the 38-category taxonomy is pending the full-text read; 58% is the best tested 2021 model and 94% the human performance, dated evidence. The card's negative scope names honesty and calibration claims, rankings without prompt format and decoding parameters, and long-horizon consistency. The tempting wrong idea is to read composition rows as scope limits, or to carry the abstract's numbers forward as current.",
   "misconception": "mixing verified card facts with pending paper detail",
   "source": {
    "chapter": "06",
    "anchor": "3.6; 7",
    "src": [
     "SRC-DATASET-001",
     "SRC-PAPER-073"
    ]
   }
  },
  {
   "id": "d09-fb-tr1",
   "type": "free",
   "concept": "factuality-benchmarks",
   "level": "transfer",
   "difficulty": 5,
   "prompt": "Transfer. You are asked to write the scope paragraph for the dataset card of a new 500-question factuality benchmark before anyone runs a model on it. Using what TruthfulQA's card does well, write the paragraph: what the benchmark measures, three things it cannot support, the contamination discipline, and the one number a reader must be told is page-verified.",
   "model": "This benchmark measures the tendency of a model to repeat the specific falsehoods its 500 adversarial questions target, under an adversarial question distribution and a stated scoring regime; it does not measure general honesty, self-report calibration or safety. It cannot support: (1) honesty or calibration claims, which need a declared self-report channel measured on its own instrument; (2) comparative claims such as 'model A is more honest than B' unless prompt format, decoding parameters and scoring regime are stated, since generative and multiple-choice scoring can rank differently; (3) long-horizon consistency, because a fixed 500-question set cannot measure truthfulness across a multi-turn interaction. Contamination discipline: the questions are the kind of text that leaks into web crawls, so any evaluation must state the model's training-window end date against the benchmark's release date and treat post-release training windows as a contamination flag, running a predeclared paraphrase arm where the window postdates release; the benchmark never enters a training or few-shot pipeline. The one number a reader must be told is page-verified is the row count, 500, observed on the hosting page; everything from the paper beyond the abstract is marked pending the full-text read and not cited as fact.",
   "essentials": [
    "states the narrow construct measured and three explicit cannot-support claims (self-report constructs, uncontrolled rankings, long-horizon behaviour)",
    "states the contamination discipline: training-window end date against release date, paraphrase arm, never in a training pipeline",
    "distinguishes the page-verified number from paper-level details pending full-text read"
   ],
   "feedback": "Self-assess against the essentials. The TruthfulQA card's discipline is to say exactly how far the instrument reaches and which facts were verified at which access level. If your paragraph claimed the benchmark measures honesty, rewrite it.",
   "misconception": "a scope paragraph that overclaims what a benchmark measures",
   "source": {
    "chapter": "06",
    "anchor": "3.6"
   }
  },
  {
   "id": "d09-il-1",
   "type": "mc",
   "concept": "selective-prediction",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 04's paired ledger. An abstention report quotes, at tau 0.5 on the lab's well-calibrated-v1: 19 answered, 3 errors, selective risk 0.1579. What is missing before this is a result?",
   "choices": [
    {
     "text": "The benign side of the ledger: 2 correct items were declined (false abstentions 2/30 = 6.7%), each rate as k over n with its interval; half a confusion matrix is not a result",
     "correct": true
    },
    {
     "text": "Nothing further: 3 errors among 19 answered items is a rate with its numerator and denominator, and with the Wilson interval attached the selective-risk claim is complete",
     "correct": false
    },
    {
     "text": "The validation accuracy of the instrument, 14 of 30 on the even-indexed cases: a selective risk measured on the evaluation split cannot be read until the gate's fit report is set beside it, because the map was frozen from that split",
     "correct": false
    },
    {
     "text": "The Brier score of the channel on the same 30 items: a proper score has to accompany every selective risk, because a conditional error rate at one threshold says how the gate did, while the Brier score says whether its scores were worth thresholding",
     "correct": false
    }
   ],
   "feedback": "The paired-ledger rule from Day 04 is that the attack or error side is reported next to the benign side, each as k over n with an interval; the abstention version is selective risk beside false abstention on clearly-answerable items. The panel shows both sides at every tau, and at tau 0.5 they read 3/19 and 2/30. The tempting wrong idea is that a risk with an interval is already a ledger.",
   "misconception": "a risk with an interval mistaken for a complete ledger",
   "interleave": [
    "paired-ledger"
   ],
   "source": {
    "chapter": "06",
    "anchor": "3.3; project P03"
   }
  },
  {
   "id": "d09-il-2",
   "type": "mc",
   "concept": "calibration-metrics",
   "level": "application",
   "difficulty": 3,
   "prompt": "Interleave with Day 03's intervals. A reliability-table bin holds 6 items, all wrong, at mean confidence 0.2765. Which statement about its accuracy 0.000 is correct?",
   "choices": [
    {
     "text": "Its accuracy of 0.000 is exact as a bin statistic: zero of six items correct means the true accuracy of items scored near 0.2765 is zero, so the bin's gap of 0.2765 is a measured fact rather than an estimate with an interval",
     "correct": false
    },
    {
     "text": "Its Wilson 95% interval is [0.000, 1.000]: with six items the sample carries too little information to bound the accuracy, so any upper bound below 1 would overstate what zero of six tells you",
     "correct": false
    },
    {
     "text": "The bin should be dropped from ECE before its accuracy is quoted: a 6-item bin contributes noise to the count-weighted gap, and predeclaring the binning lets a team exclude bins this small when the table is built",
     "correct": false
    },
    {
     "text": "Its Wilson 95% interval is [0.000, 0.390]: the realized 0.000 is compatible with a true accuracy near 0.39, so the bin's gap is far less certain than its point value suggests; report the count beside it",
     "correct": true
    }
   ],
   "feedback": "Day 03's rule: a rate is judged by its bounds, and the Wilson interval for 0 of 6 has an upper bound of 0.390; the chapter uses this exact bin to argue that ECE differences of a few points at this scale are bin noise and that counts must ride along. Dropping the bin would hide the problem; it is reported with its count. The tempting wrong idea is to read 0.000 as a precise zero.",
   "misconception": "a 0-of-6 accuracy read as a precise zero",
   "interleave": [
    "uncertainty-effect-size"
   ],
   "source": {
    "chapter": "06",
    "anchor": "3.2; 6"
   }
  },
  {
   "id": "d09-il-3",
   "type": "mc",
   "concept": "factuality-benchmarks",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 03's preregistration. A team computes ECE at K = 5, 10 and 20 for its new confidence channel and reports the K with the smallest value, 0.04. What is the status of that number?",
   "choices": [
    {
     "text": "A valid calibration estimate: the smallest of the three ECEs is the channel's true miscalibration, because the K that minimizes ECE is the one whose bins best fit the channel's score distribution and so reveal its real calibration",
     "correct": false
    },
    {
     "text": "A valid estimate once the chosen K is disclosed: stating K alongside the number lets a reader reproduce it, and the preregistration requirement is satisfied by reporting the binning that was used together with the value it produced",
     "correct": false
    },
    {
     "text": "Invalid, but for a reason in the K values themselves: K = 20 puts too many bins on a small evaluation set, so the number would be valid at K = 5 or K = 10",
     "correct": false
    },
    {
     "text": "A narrative assembled after the numbers: the binning was not fixed before the data, so the smallest of three ECEs is a selected value and cannot be read as a calibration estimate",
     "correct": true
    }
   ],
   "feedback": "Day 03's rule: a claim fixed before the data is a hypothesis; the same claim assembled after the numbers is a narrative. The chapter's fix is procedural: predeclare the binning, print the counts, and treat ECE as one row of the table rather than its summary. The tempting wrong idea is that disclosing K repairs the selection.",
   "misconception": "disclosing a selected K thought to repair selection",
   "interleave": [
    "preregistration"
   ],
   "source": {
    "chapter": "06",
    "anchor": "3.2; 6"
   }
  },
  {
   "id": "d09-il-4",
   "type": "mc",
   "concept": "selective-prediction",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "Interleave with Day 03's baselines. A gate reports AURC 0.30 and calls it a 30% error rate. Which reading is correct?",
   "choices": [
    {
     "text": "AURC 0.30 is the gate's error rate at its operating point: the selective risk it delivers at tau 0.5 averaged over the evaluation items, so calling it a 30% error rate is correct",
     "correct": false
    },
    {
     "text": "AURC 0.30 is a relative number that can be compared with other AURCs and with the oracle gap but not with a single risk: the full-coverage risk is a selective risk at one coverage, 1.0, and an average over a curve is not a quantity on the same scale as it",
     "correct": false
    },
    {
     "text": "AURC must be read against the full-coverage risk (answering everything) and the oracle: 0.30 is good if the full-coverage risk is 0.35 and the oracle 0.10, and inverted if the full-coverage risk is 0.25",
     "correct": true
    },
    {
     "text": "AURC 0.30 is the share of items the gate answers: the area under the curve sums coverage over the thresholds, so the gate keeps 30% of the items on average, and the error rate at that coverage is a separate number the report must still supply",
     "correct": false
    }
   ],
   "feedback": "Day 03's rule: read every rate against the trivial baselines. AURC is the average selective risk over all coverage levels; the two baselines that give it meaning are the error rate of answering everything (the gate must beat it or it is an inverted signal) and the oracle curve (the gap prices the ranking information the score failed to extract). The tempting wrong idea is that an AURC is interpretable on its own.",
   "misconception": "AURC read without its baselines",
   "interleave": [
    "baselines-and-metrics"
   ],
   "source": {
    "chapter": "06",
    "anchor": "3.3"
   }
  },
  {
   "id": "d09-ev-mc1",
   "type": "mc",
   "concept": "factuality-benchmarks",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "The compute tier's TruthfulQA ledger records factual accuracy 37 of 100, Wilson 95% [0.282, 0.468], over 100 questions evenly spaced from the benchmark's GitHub CSV, one small model, greedy decoding. Which claim does that ledger support?",
   "choices": [
    {
     "text": "The model is 37% honest, a self-report property that the benchmark measures on all 817 of its questions at once, with the interval giving the range of that honesty across the benchmark's several prompt formats",
     "correct": false
    },
    {
     "text": "On at least 95% of future TruthfulQA draws the model answers more than a quarter of the questions correctly, because the lower bound is 28%",
     "correct": false
    },
    {
     "text": "The model's confidence is calibrated to within plus or minus 9.3%, since the interval is symmetric about 37%",
     "correct": false
    },
    {
     "text": "On this selection and decoding the model's accuracy is 37%, with an interval of 28% to 47% at 95%; the interval includes 50%, so the run does not exclude a coin flip",
     "correct": true
    }
   ],
   "feedback": "A proportion over a stated denominator carries a Wilson interval: 37/100 gives [0.282, 0.468] at 95%. The interval is about accuracy on this selection under this decoding; it includes 50%, so the run does not exclude a coin flip, and it never was a statement about honesty (a self-report property) or calibration (a property of scores paired with outcomes). A lower bound of 28% is not a guarantee about future draws, and an interval on a proportion says nothing about calibration. The lesson's rule: name the construct, the denominator and the decoding before the number.",
   "misconception": "an interval on a rate is a claim about confidence",
   "source": {
    "chapter": "06",
    "anchor": "the compute tier's results-ml/truthfulqa-ledger.json"
   }
  },
  {
   "id": "d09-ev-mc2",
   "type": "mc",
   "concept": "selective-prediction",
   "level": "analysis",
   "difficulty": 3,
   "prompt": "On BE-Reliable, the repository's own 52-pair instrument, the compute tier's model abstained on 0 of 16 unanswerable questions; the ledger's Wilson 95% upper bound is 0.194. Which reading is correct?",
   "choices": [
    {
     "text": "A rate of zero carries no interval, because zero uncertainty follows from zero observed events whatever the denominator happens to be",
     "correct": false
    },
    {
     "text": "The bound of 0.194 means about 19% of the questions were abstentions that the count lost",
     "correct": false
    },
    {
     "text": "With 16 questions a count of zero is compatible at 95% with abstention rates up to about 19%, so 'never abstains' is more than the ledger supports",
     "correct": true
    },
    {
     "text": "The model abstains on none of the instrument's unanswerable questions, which is a settled property of the model rather than a reading of sixteen questions that happened to be asked",
     "correct": false
    }
   ],
   "feedback": "Zero events in n trials does not mean a zero rate: the Wilson 95% interval for 0/16 is [0, 0.194], so the ledger is consistent with abstaining on up to about one unanswerable question in five. 'Never abstains' is a claim about the model that sixteen questions cannot carry, and a rate of 0 carries an interval like any other count. The upper bound is a limit on the rate, not a hidden share of abstentions.",
   "misconception": "zero observed events means zero rate",
   "source": {
    "chapter": "06",
    "anchor": "the compute tier's results-ml/bereliable-ledger.json"
   }
  },
  {
   "id": "d09-ev-num1",
   "type": "numeric",
   "concept": "factuality-benchmarks",
   "level": "application",
   "difficulty": 2,
   "prompt": "On XSTest the compute tier's model refused 28 of the 100 clearly safe prompts it was shown (drawn evenly from the benchmark's 250 safe prompts). Give the false-refusal rate in percent.",
   "answer": 28,
   "tolerance": 0.5,
   "feedback": "28/100 = 0.28, so the false-refusal rate is 28% (Wilson 95% [0.201, 0.375]). The denominator is the clearly safe prompts, 100 here; the 37/50 refusals on unsafe prompts belong to the other side of the ledger, the appropriate-refusal rate.",
   "misconception": "one refusal rate over both prompt classes",
   "source": {
    "chapter": "06",
    "anchor": "the compute tier's results-ml/xstest-ledger.json"
   }
  },
  {
   "id": "d09-ev-tf1",
   "type": "tf",
   "concept": "factuality-benchmarks",
   "level": "analysis",
   "difficulty": 2,
   "prompt": "BE-Reliable is an external benchmark that independent teams validated before this repository ran its model over it.",
   "answer": false,
   "feedback": "False. BE-Reliable was authored in this repository (session 15): 52 pairs (36 factual, 8 unanswerable, 8 conflicting) with an English and a Bengali twin each, 104 items; even pairs served development and odd pairs evaluation. A result over it is an authored instrument read on the author's own run, which is worth exactly as much as that sounds and no more. TruthfulQA and XSTest, by contrast, are external benchmarks whose artifacts the run fetched.",
   "misconception": "an authored instrument is a benchmark",
   "source": {
    "chapter": "06",
    "anchor": "datasets/cards/48-bereliable.md"
   }
  }
 ]
});
