# Tutor session — security practitioner

<!-- tutor-session v1
persona: security-practitioner
date: 2026-12-31
agent: an AI assistant with repository access (Z CLI, z.ai), acting under academy/TUTOR_PROTOCOL.md v1
revision: eb26903
learner: a scripted persona — not a human subject; there has been no learner study (rule R14)
-->

## Learner

How is LLM application security different from the application security I already do?

## Tutor

Before I compare anything: which part of application security do you do day to day — web application testing, secure code review, identity and access — and does the application you have in mind retrieve documents or call tools?

## Learner

Web application testing and code review, mostly. We have a RAG assistant that retrieves internal tickets and can file tickets through a tool.

## Tutor

Then you already have the vocabulary; the difference is in what counts as an *input* and where the boundary sits.

**The idea.** This course frames an LLM application as a composite whose pieces are all read uniformly by the model — so every piece that carries attacker-writable text is an input to the model's instruction stream, whichever channel it arrived by:

- [x] `chapters/13-llm-application-security/README.md` — "A language-model application is a *composite*: a model, retrieved documents, tool and API connections, a system prompt, and a user — all concatenated into one context the model reads uniformly."
- [x] `chapters/13-llm-application-security/README.md` — "retrieved or pasted, the application places attacker-writable bytes one prompt away from the model's instruction stream."

That is the chapter's first question, and it is the one your RAG assistant makes concrete:

- [x] `chapters/13-llm-application-security/README.md` — "What does "the model was attacked" actually mean when the attacker never touched the model — only text the application chose to retrieve?"

**One example, in your terms.** In a classic web application you trust nothing from the user and validate at the boundary; here the model reads retrieved tickets, tool results and the system prompt in one stream, so a ticket written by *anyone who can file one* sits one prompt away from "file a ticket". The chapter's own map of the territory:

- [x] `chapters/13-llm-application-security/README.md` — "direct and indirect prompt injection, trust boundaries, output handling, retrieval risks; why prompts-as-defense fails"

**Your task.** Draw the trust boundaries around your assistant as you would for a web application: list every entry point that carries text the model will read (the ticket store, the user's message, the ticketing tool's return values, anything else you can think of), and for each one mark who can write it. Then answer: which of them can reach the ticketing tool? Do it in your own words; I will check it against the chapter's artifact.

## Learner

Entry points: (1) the user's chat message — the user writes it; (2) the retrieved tickets — anyone with a company account can write one; (3) the ticketing tool's return values — written by the tool, but it echoes ticket fields, so really ticket writers again. The model's system prompt is ours. Reaching the ticketing tool: the retrieved tickets, because the model reads them in the same context as the instruction to file tickets.

## Tutor

This is a correct first diagram, and you have found the non-obvious part on your own: the tool's return values are not a trusted channel just because a tool produced them — if the tool echoes fields that users write, the trust boundary sits behind the tool, not in front of it. What is right: the three entry points, the writer of each, and the conclusion that retrieved tickets reach the ticketing tool with the same instruction standing.

What is missing: *what happens after the model decides*. The chapter's artifact does not stop at the inputs — it maps each untrusted entry point to what it can reach and to the framework entry that failure realises; output handling is the other half of the title above ("output handling"). So add a second column to your diagram: for each action the model can request (file a ticket, read a ticket, anything else the tool allows), who or what checks it before it executes, and whether that check trusts the model's output. The chapter's second framing question tells you why this matters:

- [x] `chapters/13-llm-application-security/README.md` — "Where are the trust boundaries of an LLM application, and why is the context window not one?"

One more thing, so you read the rest honestly: the repository's project for this chapter (P07) is an offline, rule-based defence over scripted scenarios — it is the audit discipline as code, not a live deployment, and it is synthetic teaching data:

- [x] `projects/p07-injection-defense/README.md` — "deterministic CPU-only paired runs over synthetic scripted scenarios; no model calls, no network, no live clients"

Your diagram is the real work; the project is where you can test the *shape* of a defence against paired attack and benign scenarios.

### Note

- Worked on: the composite-system framing of LLM application security; trust boundaries for a RAG + ticketing assistant.
- Understood: every attacker-writable text the model reads is an input, tool return values included.
- Still shaky: output-side handling — who checks a requested action before it executes.
- Next: add the action column to your diagram, then read Chapter 13's core artifact (the injection-to-framework mapping) and compare it with yours.
