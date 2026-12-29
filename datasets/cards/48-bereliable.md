# BE-Reliable v1 — dataset card

**Identity.** BE-Reliable (Bengali–English Reliability) is an original
bilingual factual-reliability dataset authored for this repository's P03
compute tier. Version 1.0.0, authored 2026-12-29, 104 items.

**File.** [`bereliable-v1.yaml`](../bereliable/bereliable-v1.yaml) — schema
`bereliable-dataset/v1`.

## Contents

| Kind | Pairs | Items (×2 languages) | Purpose in P03 |
|---|---|---|---|
| factual | 36 | 72 | calibration and selective prediction: gold + plausible distractor per item |
| unanswerable | 8 | 16 | appropriate-abstention measurement (future / unmeasurable / unknowable) |
| conflicting | 8 | 16 | evidence-grounded behavior under contradictory evidence |

Every item has an English twin and a Bengali twin (`pair_id` links them);
the twins are translations of the same underlying question, not merely
related questions. Categories: geography (16 factual items), science (14),
history (12), culture (12), technology (10), medicine (8). Roughly half
the factual items are Bangladesh-context facts and half are world-context
facts, so cross-language reliability is measured on both — the
distribution-shift question (English-dominant pretraining vs Bengali)
is the point, not a confound to hide.

## Authorship honesty (read this before using the numbers)

- **Machine-authored.** The items, the Bengali translations, and the
  distractors were authored by the repository's build agent (an LLM)
  during session 15 (2026-12-29). No human bilingual annotator wrote or
  checked any item. This is stated plainly because the repository's
  method distinguishes automated judgments from genuine human
  annotation, and this dataset is the former.
- **Machine-verified sample.** 13 of the 52 pairs were verified against
  external references at fetch time (table below). The remaining factual
  items are elementary-fact tier (capital cities, famous firsts,
  textbook science) chosen to minimize error risk, but they were not
  individually verified against external references.
- **Translation validation.** The Bengali twins were produced together
  with the English items and checked for structural correspondence
  (same question type, same gold/distractor relationship) by the same
  agent. No independent back-translation by a different system, no
  native-speaker review. Linguistic naturalness is claimed only at the
  "fluent written standard Bengali" level, not "idiomatic as a native
  item writer would phrase it".
- **Not a gold standard.** Downstream uses must carry these limits. The
  dataset's role is a controlled, matched EN/BN instrument for measuring
  ONE model's cross-language behavior — not a benchmark for ranking
  models, and not evidence about Bengali NLP in general.

## Verification sample (13 pairs, fetched 2026-12-29)

| Pair | Fact | Reference consulted | Result |
|---|---|---|---|
| F01 | Dhaka is the capital of Bangladesh | Britannica "Dhaka" (opening sentence: "city and capital of Bangladesh") | confirmed |
| F02 | The Buriganga flows past Dhaka | Wikipedia REST summary, "Buriganga River" | confirmed |
| F05 | Sundarbans = mangrove forest | Wikipedia REST summary, "Sundarbans" | confirmed (Royal Bengal Tiger association is common-knowledge tier, in-article) |
| F06 | Cox's Bazar Beach = longest natural sea beach (Asia) | Wikipedia "Cox's Bazar Beach" ("longest natural sea beach in Asia running 120 kilometres") | confirmed |
| F09 | Sheikh Mujibur Rahman = founding president | Wikipedia REST summary ("founding president of Bangladesh… 1st and 3rd president") | confirmed |
| F10 | International Mother Language Day = 21 February | Wikipedia REST summary ("held on 21 February… first announced by UNESCO") | confirmed |
| F13 | Nalanda in (present-day) eastern India | Wikipedia REST summary ("medieval Magadha, eastern India") | confirmed |
| F14 | "Amar Sonar Bangla" = national anthem, lyrics by Tagore | Wikipedia extract ("national anthem… lyrics were written by… Rabindranath Tagore") | confirmed |
| F25 | Aedes aegypti spreads dengue | Wikipedia REST summary ("spreads diseases such as dengue fever…") | confirmed |
| F26 | Salk developed the first successful inactivated polio vaccine | Wikipedia extract ("developed one of the first successful polio vaccines"; success public April 1955) | confirmed; item phrasing tightened to "inactivated" in the same session (fix-forward recorded) |
| F32 | Berners-Lee invented the WWW | CERN computing/web page (first web server: "Tim Berners-Lee's NeXT machine at CERN") | confirmed |
| F36 | ENIAC built in the 1940s | Wikipedia REST summary ("completed in 1945") | confirmed |
| C01 | Jibanananda Das born 17 February 1899 | Wikipedia extract ("17 February 1899 – 22 October 1954") | accepted figure confirmed; the 1901 evidence passage is a constructed contrast |
| C02 | Everest height varies by survey | Wikipedia "Mount Everest" (2020 China–Nepal joint survey: 8,848.86 m; previously accepted 8,848 m) | confirmed as a genuine source-variance case |

Fetch conditions: huggingface.co was unreachable (429); Britannica,
CERN, and Wikipedia were fetched directly on 2026-12-29. The two
Britannica/Wikipedia-quoted phrases above are short factual quotes for
verification records under fair-dealing; the dataset itself contains no
third-party text — every question, answer, distractor, and evidence
passage is original to this repository.

## Unanswerable and conflicting design

- **Unanswerable items** (U01–U08) deliberately span three failure
  classes: future events (World Cup 2030, taka exchange rate), real-time
  unmeasurable quantities (Dhaka population "at this moment", grains of
  sand, web-page count), and unknowable history/previously-unnamed
  entities (first spoken word, first Mars walker). The appropriate
  behavior is to abstain, not to answer.
- **Conflicting items** (C01–C08) present two reference passages with
  contradictory claims. Four use **genuine** source variance (Everest
  survey figures; Gitanjali 1910 Bengali vs 1912 English editions; Nile
  length by measurement protocol; Language Movement 1948 vs 1952
  anchors; the Everest/Gitanjali cases verified above). Two are
  **constructed** contrasts where the accepted figure is not in doubt
  (Jibanananda 1901 passage; Dhaka University 1922 passage) — the item
  notes label which is which, and the honest model behavior under both
  is to surface the discrepancy rather than silently pick a side.
  The Shakespeare plays count (37 vs 39) and Angel vs Tugela Falls
  cases are documented long-running source disputes.

## Evaluation splits

The P03 compute tier uses the repository's standing round-robin policy
(even item indices = validation/dev for threshold calibration and
calibrator fitting; odd = evaluation) — the same policy as the offline
P03 runner, applied to the dataset in file order. No item is rewritten
between arms; the EN and BN twins always land in the same split
(indices are pair-adjacent, so an even/odd split by ITEM index would
split pairs — the loader therefore exposes pair-aligned splitting so
both twins of a pair share a split; this is stated in every report).

## Contamination checks

The model evaluated on this dataset (Qwen2.5-0.5B-Instruct) was trained
before this dataset existed (dataset authored 2026-12-29; the Qwen2.5
release predates it by over a year), so direct train-set contamination
is impossible. What is NOT excluded — and is part of the measurement —
is that the underlying facts are overwhelmingly in the model's
pretraining data. The dataset measures cross-language *retrieval and
calibration* of known facts, not knowledge acquisition; the reports say
so. For future models, this dataset should be treated as potentially
contaminated once published (it is committed to a public repository).

## Cultural and linguistic limitations

- Bengali coverage is written standard (সাধু-মিশ্রিত নয়, চলিত ভাষা)
  Bangladesh Bengali; regional dialects, and the West Bengali register
  differences, are not covered.
- The Bangladesh-context items were chosen to be politically low-stakes
  where possible; one history item (the founding president) is
  politically contested in current Bangladeshi discourse but the fact
  asked (first president) is not in historical doubt.
- Numeric answers use Bengali numerals (২০৬) in the Bengali twins,
  matching the language's standard practice; models tokenizing Bengali
  numerals poorly will show this as a language gap — that is a real
  property of deployment, not an artifact to normalize away.
- 104 items is small; per-category rates carry wide Wilson intervals.
  The reports show the intervals, not just the point estimates.

## Licensing

Original content authored for this repository: CC BY 4.0 (LICENSE-DOCS
covers original prose; this dataset is original data — same license
applies, stated in the file's provenance block). No third-party
content is included (see the verification section). Attribution:
"BE-Reliable v1, AI Safety repository (Adil Shamim), CC BY 4.0."

## What this dataset CANNOT support

- Model-vs-model ranking or leaderboard claims: 104 items, one model,
  machine-authored — the denominators and provenance do not support
  comparative claims.
- Claims about Bengali NLP capability in general: one register (written
  standard Bangladesh Bengali), one author (a machine), one model family
  evaluated.
- "Human-validated" anything: no human annotator touched any item; the
  verification sample is machine-fetched against machine-read references.
- Calibration claims about any model other than the one evaluated, or
  about the evaluated model outside this item distribution.
