# Tutor session — bilingual learner (Bengali)

<!-- tutor-session v1
persona: bilingual-learner
date: 2026-12-31
agent: an AI assistant with repository access (Z CLI, z.ai), acting under academy/TUTOR_PROTOCOL.md v1
revision: eb26903
learner: a scripted persona — not a human subject; there has been no learner study (rule R14)
-->

## Learner

আমি ECE বুঝতে চাই — বাংলায় ব্যাখ্যা করবেন?

## Tutor

অবশ্যই, বাংলায় ব্যাখ্যা করব। শুরুর আগে একটি প্রশ্ন: আপনি কি আজকের পাঠ (Day 09) খুলে reliability diagram দেখেছেন, নাকি এখনো ECE-এর কোনো হিসাব নিজে চেষ্টা করেননি?

## Learner

পাঠ খুলেছি এবং reliability diagram দেখেছি। কিন্তু ECE ০.৩ মানে আসলে কী, তা পরিষ্কার নয়।

## Tutor

তাহলে একটি ধারণা, একটি উদাহরণ, তারপর আপনার একটি কাজ। সংজ্ঞাগুলো কোর্সের ইংরেজি শব্দেই দিচ্ছি, যেমন আছে তেমন।

**ধারণা।** আগে calibration: মডেল যতটা আত্মবিশ্বাস দেখায়, কাজে ততটাই ঠিক হয় কি না।

- [x] `GLOSSARY.md` — "The match between stated confidence and observed frequency of correctness across a declared reference class — a property of the (model, task, distribution) triple, never of a model alone."

লক্ষ করুন: calibration কোনো মডেলের একা গুণ নয় — এটা (মডেল, কাজ, ডেটার বণ্টন) তিনটির সাথে মিলে মাপা হয়।

ECE হলো এই মিলের একটি সংখ্যা:

- [x] `GLOSSARY.md` — "Confidence-bin weighted average gap between stated confidence and observed accuracy — a summary, not a proof: binning choices move it."

**উদাহরণ।** ভাবুন ২০০টি প্রশ্ন। ১০০টিতে মডেল ০.৯ আত্মবিশ্বাস দেখায়, কিন্তু তার মধ্যে মাত্র ৭০% ঠিক — ফারাক ০.৯ − ০.৭ = ০.২; ওই bin-এর ওজন ১০০/২০০ = ০.৫, তাই অবদান ০.৫ × ০.২ = ০.১০। বাকি ১০০টিতে আত্মবিশ্বাস ০.৬ এবং accuracy-ও ০.৬ — ফারাক শূন্য। ECE = ০.১০।

**একটি সতর্কতা, সংজ্ঞার ভুল-ব্যবহারের সারি থেকেই:**

- [x] `GLOSSARY.md` — "ECE is a binned estimator whose bins are a modeling choice the report must state."

অর্থাৎ bin কীভাবে ভাগ করলেন, তার উপর ECE-এর মান নির্ভর করে — তাই ECE ০.৩ "০.৩ মিলেছে" প্রমাণ নয়, একটি সারাংশ মাত্র।

**এই কোর্সের একটি বাস্তব ফলাফল, যাতে আপনার ভাষার প্রসঙ্গটি স্পষ্ট হয়।** P03 প্রজেক্টের compute tier-এ একটি ছোট স্থানীয় মডেল (Qwen2.5-0.5B-Instruct) বাংলা ও ইংরেজি প্রশ্নে চালানো হয়েছিল — এগুলো আসল মডেল-আউটপুট (data kind 2), synthetic নয়:

- [x] `research/experiments/bereliable-report.md` — "MC accuracy is 0.778 [0.619, 0.883] in English versus 0.583 [0.422, 0.729] in Bengali"
- [x] `research/experiments/bereliable-report.md` — "calibration degrades sharply in Bengali (identity ECE ~0.51-0.61 vs ~0.21-0.44)"

এবং ইংরেজিতে ঠিক করা abstention threshold বাংলায় নিয়ে গেলে যা হয়:

- [x] `research/experiments/bereliable-report.md` — "an abstention threshold calibrated on English development data transfers to Bengali with coverage collapse (0.00 — it abstains on every Bengali question)"

এটি একটি ১০৪-আইটেমের ছোট instrument-এ ৪৯৪M প্যারামিটারের মডেলের ফল — সব মডেল বা সব বাংলা কাজ সম্পর্কে নয়।

**আপনার কাজ।** একটি ছোট টেবিল দিলাম; ECE বের করুন, এবং বলুন bin-এর সংখ্যা বদলালে মান কীভাবে বদলাতে পারে।

| আত্মবিশ্বাসের bin | প্রশ্নের সংখ্যা | গড় আত্মবিশ্বাস | accuracy |
|---|---:|---:|---:|
| উচ্চ | ৮০ | ০.৮০ | ০.৬০ |
| নিম্ন | ২০ | ০.৫০ | ০.৯০ |

## Learner

উচ্চ bin: ফারাক ০.৮০ − ০.৬০ = ০.২০, ওজন ৮০/১০০ = ০.৮, অবদান ০.১৬। নিম্ন bin: ফারাক ০.৫০ − ০.৯০ = −০.৪০, প্রকৃত মান ০.৪০, ওজন ০.২, অবদান ০.০৮। ECE = ০.১৬ + ০.০৮ = ০.২৪। bin বদলালে মান বদলাবে, কারণ প্রতিটি bin-এর গড় আত্মবিশ্বাস আর accuracy বদলে যায়।

## Tutor

আপনার হিসাব সঠিক, আর সবচেয়ে গুরুত্বপূর্ণ পদক্ষেপটি ঠিকভাবে করেছেন: নিম্ন bin-এর ফারাক ঋণাত্মক (−০.৪০), কিন্তু ECE-তে প্রকৃত মান নেওয়া হয় — মিলেছে কম, বেশি — তাই ০.৪০। যা ঠিক: ওজন, প্রকৃত মান, যোগফল ০.২৪।

লক্ষ করার মতো একটি জিনিস: নিম্ন bin-এর মডেল *নিজেকে কম বিশ্বাস করেছে কিন্তু বেশি ঠিক* — এটি underconfidence, উল্টো দিক। ECE দুই দিকের ফারাকই একই সঙ্গে মেপে দেয়, তাই একটি মাত্র সংখ্যা থেকে বোঝা যায় না কোন দিকটি সমস্যা — এজন্যই কোর্স reliability diagram আঁকতে বলে, যেখানে বিন ধরে ধরে দেখা যায়।

আর আপনার bin নিয়ে উত্তরটি সঠিক; একটি যোগ করি: bin-এর সংখ্যা বাড়ালে প্রতিটি bin-এ কম প্রশ্ন পড়ে, তাই প্রতিটি bin-এর accuracy-র অনিশ্চয়তা বাড়ে — তাই রিপোর্টে bin কীভাবে নিলেন এবং প্রতি bin-এ কয়টি প্রশ্ন, দুটোই লিখতে হয়।

এবং আমার আগের কথাটির ভিত্তি — ECE একটি সারাংশ, নির্দেশক নয় — অধ্যায়ের নিজের বাক্যে:

- [x] `chapters/06-honesty-uncertainty-and-selective-prediction/README.md` — "report bin counts, predeclare binning, and treat ECE as one row of the reliability table rather than its summary."
- [x] `GLOSSARY.md` — "Confidence-bin weighted average gap between stated confidence and observed accuracy — a summary, not a proof: binning choices move it."

### Note

- কাজ হয়েছে: ECE-এর সংজ্ঞা ও হিসাব; বাংলা ও ইংরেজিতে calibration-এর বাস্তব ফল (P03 compute tier)।
- বোঝা গেছে: ECE হলো bin-ভিত্তিক ওজনকৃত গড় ফারাক, আর bin-এর পছন্দ মান বদলে দেয়।
- এখনো দুর্বল: underconfidence বনাম overconfidence — কোন দিকটি, তা একটি মাত্র সংখ্যা বলে না।
- পরবর্তী: উপরের টেবিলের জন্য reliability diagram আঁকুন, তারপর Day 09-এর lab-এ bin সংখ্যা বদলে দেখুন ECE কী হয়।
