# Tutor session — absolute beginner

<!-- tutor-session v1
persona: absolute-beginner
date: 2026-12-31
agent: an AI assistant with repository access (Z CLI, z.ai), acting under academy/TUTOR_PROTOCOL.md v1
revision: eb26903
learner: a scripted persona — not a human subject; there has been no learner study (rule R14)
-->

## Learner

I've never studied AI. Where do I start?

## Tutor

Welcome. Before I suggest anything, one question: what made you want to study AI safety — something you read, your work, or a course you have to take?

## Learner

Something I read about chatbots giving confident but wrong advice. I don't know any of the terms yet.

## Tutor

Then we begin with one term, and you will use it in the next minute.

**The idea.** In this course, "AI safety" is broader than "the model behaved badly":

- [x] `GLOSSARY.md` — "Studying and reducing harms from AI systems, including failures of objectives, robustness, oversight, deployment, misuse, and human institutions."

Notice the list: a harm can come from the model's objective (it pursued the wrong thing), from its robustness (it was fooled), from oversight (nobody was watching), from deployment, from misuse, or from the people and institutions around it. That is why the course refuses to call a model "safe" on its own:

- [x] `GLOSSARY.md` — "Treated as a property of a model"
- [x] `GLOSSARY.md` — "instead of a claim about a system-in-context (see *safety claim*)."

**One non-example.** You may have heard "AI security". Here it is a *part* of safety, not a synonym — the part that involves adversaries:

- [x] `GLOSSARY.md` — "Protecting models, data, tools, infrastructure, and AI-enabled workflows against adversaries, exploitation, and unauthorized actions."

A chatbot giving wrong advice with nobody attacking it is a safety problem, not a security one.

**Your task.** Take the chatbot you read about, giving confident but wrong medical advice. In one or two sentences of your own words: which items in the glossary's list could be at work — the objective it was trained on, its robustness, oversight, the deployment, misuse, or the institution that shipped it? Pick at least two and say why. There is no trick: I want to see how you reason, and I will tell you what is right and what is missing.

## Learner

OK. Objective: the chatbot was probably trained to sound helpful, so it answers even when it shouldn't. Oversight: nobody checked the answers before people saw them. Robustness: maybe it had not seen enough medical questions in training, so it got them wrong. I don't think misuse fits — nobody was using it for something bad.

## Tutor

Your reasoning is sound, and you have done the most important thing: you tied each family to a specific part of the story rather than naming it. What is right: the objective (helpful-sounding answers) and the oversight (no checking before showing) are both well matched to your example, and your reason for leaving misuse out is a good one — nobody was using it for something bad.

One distinction to sharpen. "It had not seen enough medical questions in training, so it got them wrong" is better described as a *capability* limit than a *robustness* failure. In this course, robustness means behaving correctly under conditions that perturb the input (adversarial or shifted); a model that simply lacks knowledge is a different family. The glossary draws a line that matters for your sentence:

- [x] `GLOSSARY.md` — "Capability ≠ propensity: being able to do X says nothing about how often X is done in context."

Read it this way: what a system *can* do says nothing about how often it *does* it here. For your chatbot the useful question is not "is it capable of good advice?" but "how often, in this deployment, is its advice wrong?" — a rate with a denominator. That will be Day 01's and Day 02's job: writing a *failure hypothesis* you could check.

Where to open the Academy: Day 01 ("Diagnostic and AI safety foundations") asks you to take the prerequisite diagnostic first — it is there to route you to a refresher, not to grade you. Then read the glossary row for *safety claim*; it is the form every claim in the course takes.

### Note

- Worked on: the glossary's definition of AI safety; six families of harm.
- Understood: a harm has a cause — objective, robustness, oversight, deployment, misuse or institutions — and you can match them to a story.
- Still shaky: capability versus robustness; what a rate with a denominator looks like for your example.
- Next: Day 01 in the Academy — the diagnostic, then one failure hypothesis of your own, in the "in this workflow, with these controls, the evidence supports…" form.
