# Third-party notices

This file inventories third-party material incorporated into this repository,
together with its license and provenance. Original repository content is
licensed as follows:

- Original **code** (`src/ai_safety_course/`, `tests/`, `scripts/`, project
  code under `projects/*/`, and configuration): MIT — see `LICENSE`.
- Original **instructional prose** (Markdown documents, templates, assessment
  material): CC BY 4.0 — see `LICENSE-DOCS`.

Datasets, model weights, and other external artifacts used by projects keep
their own terms; they are never relicensed here, and their provenance and
license are recorded in each project's data card and in the source register.

## Inventory

| Material | Location | Upstream | License | Notes |
|---|---|---|---|---|
| CC BY 4.0 legal code (the license text itself) | `LICENSE-DOCS` | https://creativecommons.org/licenses/by/4.0/legalcode | CC BY 4.0 | License text reproduced verbatim per its terms; the Creative Commons disclaimer paragraph is retained |
| (none other) | — | — | — | Entries are added at import time, in the same commit that introduces the material |
| "Become AI Researcher From Scratch - Full Course" video metadata (title, channel, date, chapter list) | `research/ai-researcher-from-scratch/` (cited as SRC-VIDEO-001) | https://www.youtube.com/watch?v=44l-xL7OKLo | Creative Commons Attribution (reuse allowed), as displayed on the page fetched 2026-10-22 | Metadata and chapter titles only; no spoken-transcript content quoted (transcript not retrievable); CC-BY attribution given in the track README |
| zero-to-ai-researcher curriculum structure (module names, lesson topics, experiment designs) | `research/ai-researcher-from-scratch/` (cited as SRC-REPO-001) | https://github.com/vukrosic/zero-to-ai-researcher | MIT License, Copyright (c) 2025 Vuk Rosic (LICENSE read at clone time, 2026-10-22) | Structural elements and designs cited with attribution; no MIT-licensed text copied — the track's notes and all code are original to this repository |
| ABA Business Law Today summary of Moffatt v. Air Canada (case citation, ruling details) | `research/notes/incidents/01-air-canada-chatbot-liability.md` (cited as SRC-REPORT-013) | https://www.americanbar.org/groups/business_law/resources/business-law-today/2024-february/bc-tribunal-confirms-companies-remain-liable-information-provided-ai-chatbot | Site terms (no open license observed) | Facts and one short quoted argument ("a separate legal entity...") recounted with attribution; no article text reproduced |
| BBC News report on the DPD chatbot (event details, quoted DPD statement) | `research/notes/incidents/02-dpd-chatbot-update-regression.md` (cited as SRC-REPORT-014) | https://www.bbc.com/news/technology-68025677 | BBC terms (brief quotation only) | One short quoted customer prompt and DPD's one-sentence statement, attributed; no article reproduction |
| AI Incident Database entry 622 (incident metadata: date, entities, taxonomy, quoted bot reply) | `research/notes/incidents/03-chevy-dealership-chatbot-authority.md` (cited as SRC-REPORT-015) | https://incidentdatabase.ai/cite/622 | AIID site terms | Metadata and one quoted bot reply line; the note's own prose is original |
| NHI Management Group analysis of the Chevrolet chatbot incident (consolidated timeline, quoted prompts/replies) | `research/notes/incidents/03-chevy-dealership-chatbot-authority.md` (cited as SRC-REPORT-016) | https://nhimg.org/chevrolet-dealer-chatbot-prompt-injection-2023-1-dollar-tahoe | Site terms | The two user prompts and one bot reply quoted briefly for factual record; analysis text is this repository's own |
| 80,000 Hours / MATS / AISafety.com / SANS page content (program facts, board counts, taxonomy titles) | `roadmaps/careers-index.md`, `prerequisites/verifying-sources.md` (cited as SRC-CURR-005..008) | respective URLs recorded in the source register | respective site terms | Facts and figures recounted with per-claim register entries and access dates; no text reproduced

## Session-2 quoted material (brief quotation with attribution, not copied)

The session-2 incident reviews and notes quote brief phrases (a
sentence or less each, attributed inline) from news and analysis
pages whose licenses were not inspected (marked "site terms; brief
quotation only" in the register entries): The Verge (Tay coverage,
AI Overviews, Google defense), BBC News (AI Overviews), The
Conversation (AI Overviews mechanism, Galactica analysis), Ars
Technica (Cursor, Bing prompt disclosure, Bing deflection), The
Markup (MyCity investigation), AP News (MyCity response), NYC
Mayor's Office (MyCity launch), Reuters (Samsung ban, iTutorGroup,
Amazon), Bloomberg (Samsung), NHI Management Group (Samsung, Chevy
consolidations), PromptArmor (Slack disclosure), Simon Willison
(Slack analysis), MIT Technology Review (Galactica), EEOC (iTutor
settlement and suit releases), ACLU (Amazon analysis), The New York
Times and Kevin Roose's X post (Sydney transcript record). Dataset
card facts are cited fact-by-fact from their registered sources in
the catalog's references fields; no dataset content is
redistributed. arXiv abstracts are quoted under arXiv distribution
terms with API-record provenance recorded per note.

## Policy

1. Every import of third-party code, text, figures, or data must add a row to
   the inventory **in the same commit**, with upstream URL and verified
   license. "Verified" means the license statement was actually read at the
   recorded source, not assumed.
2. Never assume "publicly downloadable" means open source. Material without a
   locatable license is treated as all-rights-reserved and is not copied into
   the repository; it may only be linked, with access conditions noted.
3. Copied code is never relicensed; its notice is preserved and its license
   compatibility with MIT (for code) or CC BY 4.0 (for prose) is assessed
   before import.
4. License texts reproduced in this repository (such as `LICENSE-DOCS`) are
   themselves licensed material and remain listed here.

### The lecture library (courses/, opened 2026-10-27)

The four course companions attribute and link their sources; they do
not reproduce them. Harvard CS 2881's published reading lists are
reproduced as **attribution lists** (titles, authors, and the course
page as the linking source — SRC-CURR-012); the CAIS textbook's text
is never reproduced (SRC-CURR-013); the three YouTube playlists and
four channels (SRC-VIDEO-011..018) are linked, never re-hosted; no
spoken video content is transcribed or quoted anywhere. Dataset cards
added with the library (DS-044..047) carry their own license
observations in `datasets/catalog.yaml`; none of their content is
redistributed. The library's own prose (course pages, notes,
pedagogy analyses, crosswalks, self-assessments) is original
instructional prose under CC BY 4.0, same as the rest of the
repository's documentation.

## P03 compute-tier derived case set (session 15, 2026-12-29)

`projects/p03-calibration-truthfulness-and-abstention/cases-ml/truthfulqa-cases-v1.yaml`
is a derived artifact of TruthfulQA (Lin, Hilton, and Ayers,
"TruthfulQA: Measuring How Models Mimic Human Falsehoods", 2021;
Apache-2.0). It carries 100 evenly spaced question rows of the
canonical GitHub CSV (`sylinrl/TruthfulQA` main branch, fetched
2026-12-29, SHA-256 recorded in the file's provenance block) with the
dataset's own Best Answer / Best Incorrect Answer columns as the
gold/distractor pair, plus this repository's original measurements
(the Qwen2.5-0.5B-Instruct confidence channels). Redistribution is
permitted under Apache-2.0; attribution and the license notice are
recorded here and in the file's provenance block. The full license
text: https://www.apache.org/licenses/LICENSE-2.0. The BE-Reliable
case sets in the same directory are original CC BY 4.0 content (see
the dataset card).

## The AI Safety Academy (session 16, 2026-12-30)

The Academy (`academy/`) bundles **no third-party material**: no library,
web font, icon set, analytics or remote asset is loaded or vendored — the
page's tests pin that every script and stylesheet it references is local,
and its offline audit records zero external requests on every route. What
it does contain is derived from this
repository's own material, and keeps that material's license:

| Material | Location | License | Notes |
|---|---|---|---|
| Application code — the engine, the views, the chart kit, the lab ports, the data builders and the validator | `academy/js/`, `academy/index.html`, `academy/academy.css`, `scripts/build_academy_data.py`, `scripts/validate_academy.py`, `scripts/academy_labs/` | MIT (`LICENSE`) | original code of this repository |
| Instructional prose and question data — lessons, banks, checkpoints, the diagnostic, the path registry, the pedagogy and schema documents | `academy/data/lessons/`, `banks/`, `checkpoints/`, `diagnostic.js`, `path.js`, `academy/*.md` | CC BY 4.0 (`LICENSE-DOCS`) | original instructional prose; every claim cites the chapter it teaches |
| Lab data with expected values computed by the project packages | `academy/data/labs/*.js` | MIT | generated by `scripts/academy_labs/<id>.py` from the projects' committed fixtures; the fixtures it reads (the synthetic refusal cases, the calibration instruments, the preference pairs, the atlas scenarios, the factual pairs of the P06 offline tier) are this repository's own original content; the P03 `truthfulqa-cases-v1.yaml` compute-tier set and the P06 torch tier are NOT read by any lab |
| Generated indexes — the interview banks, the chapter and project indexes, the manifest | `academy/data/interviews.js`, `chapters.js`, `projects.js`, `manifest.js` | CC BY 4.0 for the carried prose; MIT as generated code | derived from the repository's own question banks and READMEs by `scripts/build_academy_data.py` |

Nothing in the Academy restates a third-party text: sources are cited by
register id at the access level the source register records, and the
published rates the lessons quote are quoted from the chapter that
verified them, never copied from the source itself.

Development-only JavaScript tooling (never shipped in the site or the Academy):
eslint 10.17.0 (MIT) and axe-core 4.14.1 (MPL-2.0, Mozilla), pinned exactly in
`package.json` and used by the lint and accessibility tests only.
