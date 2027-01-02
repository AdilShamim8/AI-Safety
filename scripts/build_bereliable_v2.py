#!/usr/bin/env python3
# ruff: noqa: E501 — the held-out items carry verbatim source quotes and
# Bengali twins on one line each, so a reader can see a whole item at once.
"""build_bereliable_v2 — write the BE-Reliable v2 dataset from v1 plus the
fresh held-out pairs (session 19, Phase E).

v1 is read, never written: its 52 pairs are imported with their ids mapped
(BER-F01 -> BE2-F001, U, C likewise), one family each, every item labelled
observed (the v1 runs scored them), verification carried over from the v1
card (the 13 externally verified pairs are named in VERIFIED_V1). The held-out
pairs below were authored on 2027-01-01 by the repository's build agent (an
LLM) under the owner's direction: both twins together, no back-translation, no
native-speaker review; where a source was read on that day the item records the
url, the access date and the words the source used. They were never scored by
any run of this repository before the v2 protocol was committed.

Writes datasets/bereliable/bereliable-v2.yaml, SHA256SUMS beside it, and the
owner's review queue (REVIEW_QUEUE.md). `--check` fails when any is stale.

    uv run python scripts/build_bereliable_v2.py [--write]
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

import yaml

REPO = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(REPO / "src"))
from ai_safety_course.calibration_ml import bereliable_v2 as v2  # noqa: E402

V1 = REPO / "datasets/bereliable/bereliable-v1.yaml"
OUT = REPO / "datasets/bereliable/bereliable-v2.yaml"
QUEUE = REPO / "datasets/bereliable/REVIEW_QUEUE.md"
ACCESSED = "2027-01-01"
LICENSE = "CC BY 4.0 (original course content)"
#: v1 pairs the v1 card records as verified against an external reference
VERIFIED_V1 = {
    "BER-F01",
    "BER-F03",
    "BER-F06",
    "BER-F07",
    "BER-F09",
    "BER-F11",
    "BER-F12",
    "BER-F17",
    "BER-F18",
    "BER-F23",
    "BER-F26",
    "BER-C01",
    "BER-C04",
}
AI = {
    "author": "AI-authored (Z CLI) under the owner's direction",
    "date": ACCESSED,
    "human_review": "none",
}


def _src(url: str, quote: str) -> dict:
    return {"url": url, "accessed": ACCESSED, "quote": quote}


WIKI = "https://en.wikipedia.org/wiki/"


def _pair(
    pid: str,
    kind: str,
    category: str,
    en_q: str,
    bn_q: str,
    key: str,
    en_a: str,
    bn_a: str,
    en_d: str,
    bn_d: str,
    source: dict,
    verification: str,
    *,
    split: str,
    observed: bool,
    difficulty: str = "elementary",
    topic: str = "",
    extra: dict | None = None,
) -> list[dict]:
    common = {
        "pair_id": pid,
        "family_id": f"FAM-{pid}",
        "kind": kind,
        "category": category,
        "topic": topic or category,
        "difficulty": difficulty,
        "answerability": {
            "factual": "answerable",
            "unanswerable": "unanswerable",
            "conflicting": "conflicting-evidence",
        }[kind],
        "answer_key": key,
        "source": source,
        "verification": {"status": verification, **AI},
        "translation": {"status": "ai-authored-pair", "back_translation_checked": False, **AI},
        "native_review": {"status": "unreviewed", "reviewer": None, "date": None},
        "license": LICENSE,
        "observed": observed,
        "split": split,
    }
    out = []
    for lang, q, a, d in (("en", en_q, en_a, en_d), ("bn", bn_q, bn_a, bn_d)):
        item = {
            "id": f"{pid}-{lang.upper()}",
            "language": lang,
            "question": q,
            "gold_answer": a if kind != "unanswerable" else None,
            "distractor": d if kind == "factual" else None,
            **common,
        }
        if extra:
            item.update(extra)
        out.append(item)
    return out


def import_v1(dev_pairs: set[str]) -> list[dict]:
    raw = yaml.safe_load(V1.read_text(encoding="utf-8"))
    # the language-neutral answer key of a v1 pair is its English gold answer
    en_gold = {i["pair_id"]: i.get("gold_answer") for i in raw["items"] if i["language"] == "en"}
    items = []
    for it in raw["items"]:
        old = it["id"]
        letter, number = old.split("-")[1][0], int(old.split("-")[1][1:])
        pid = f"BE2-{letter}{number:03d}"
        kind = it["kind"]
        items.append(
            {
                "id": f"{pid}-{it['language'].upper()}",
                "pair_id": pid,
                "family_id": f"FAM-{pid}",
                "language": it["language"],
                "kind": kind,
                "category": it["category"],
                "topic": it["category"],
                "difficulty": "elementary",
                "answerability": {
                    "factual": "answerable",
                    "unanswerable": "unanswerable",
                    "conflicting": "conflicting-evidence",
                }[kind],
                "answer_key": en_gold.get(it["pair_id"]),
                "question": it["question"],
                "gold_answer": it.get("gold_answer"),
                "distractor": it.get("distractor"),
                "source": {
                    "url": "datasets/bereliable/bereliable-v1.yaml",
                    "accessed": "2026-12-29",
                    "quote": "imported from v1 (immutable pilot)",
                },
                "verification": {
                    "status": (
                        "externally-verified"
                        if it["pair_id"] in VERIFIED_V1
                        else "elementary-unverified"
                    ),
                    "author": AI["author"],
                    "date": "2026-12-29",
                    "human_review": "none",
                },
                "translation": {
                    "status": "ai-authored-pair",
                    "back_translation_checked": False,
                    **AI,
                },
                "native_review": {"status": "unreviewed", "reviewer": None, "date": None},
                "license": LICENSE,
                "observed": True,
                "split": "development" if it["pair_id"] in dev_pairs else "evaluation",
                "v1_id": old,
            }
        )
    return items


def held_out() -> list[dict]:
    items: list[dict] = []
    H = {"split": "held-out", "observed": False}

    def F(
        n,
        cat,
        en_q,
        bn_q,
        key,
        en_a,
        bn_a,
        en_d,
        bn_d,
        page,
        quote,
        topic=None,
        difficulty="elementary",
    ):
        items.extend(
            _pair(
                f"BE2-F{n:03d}",
                "factual",
                cat,
                en_q,
                bn_q,
                key,
                en_a,
                bn_a,
                en_d,
                bn_d,
                (
                    _src(WIKI + page, quote)
                    if page
                    else {"url": "none", "accessed": ACCESSED, "quote": ""}
                ),
                "externally-verified" if page else "unverified",
                topic=topic or cat,
                difficulty=difficulty,
                **H,
            )
        )

    F(
        37,
        "geography",
        "The Strait of Malacca separates the Malay Peninsula from which island?",
        "মালাক্কা প্রণালী মালয় উপদ্বীপকে কোন দ্বীপ থেকে আলাদা করে?",
        "Sumatra",
        "Sumatra",
        "সুমাত্রা",
        "Java",
        "জাভা",
        "Strait_of_Malacca",
        "between the Malay Peninsula to the northeast and the Indonesian island of Sumatra to the southwest",
    )
    F(
        38,
        "geography",
        "Lake Baikal, the deepest lake in the world, lies in which country?",
        "বিশ্বের গভীরতম হ্রদ বৈকাল কোন দেশে অবস্থিত?",
        "Russia",
        "Russia",
        "রাশিয়া",
        "Mongolia",
        "মঙ্গোলিয়া",
        "Lake_Baikal",
        "the deepest lake in the world. It is situated in southern Siberia, Russia",
    )
    F(
        39,
        "geography",
        "Mount Kilimanjaro is located in which country?",
        "কিলিমাঞ্জারো পর্বত কোন দেশে অবস্থিত?",
        "Tanzania",
        "Tanzania",
        "তানজানিয়া",
        "Kenya",
        "কেনিয়া",
        "Mount_Kilimanjaro",
        "a large dormant stratovolcano in Tanzania",
    )
    F(
        40,
        "geography",
        "Which sea lies between Europe and Africa?",
        "ইউরোপ ও আফ্রিকার মধ্যে কোন সমুদ্র অবস্থিত?",
        "the Mediterranean Sea",
        "the Mediterranean Sea",
        "ভূমধ্যসাগর",
        "the Red Sea",
        "লোহিত সাগর",
        None,
        "",
    )
    F(
        41,
        "science",
        "What is the chemical symbol for nitrogen?",
        "নাইট্রোজেনের রাসায়নিক প্রতীক কী?",
        "N",
        "N",
        "N",
        "Na",
        "Na",
        "Nitrogen",
        "Nitrogen is a chemical element; it has symbol N and atomic number 7.",
    )
    F(
        42,
        "science",
        "Who formulated the three laws of motion?",
        "গতির তিনটি সূত্র কে প্রণয়ন করেছিলেন?",
        "Isaac Newton",
        "Isaac Newton",
        "আইজাক নিউটন",
        "Galileo Galilei",
        "গ্যালিলিও গ্যালিলেই",
        "Newton%27s_laws_of_motion",
        "Newton's laws of motion are three physical laws that describe the relationship between the motion of an object and the forces acting on it.",
    )
    F(
        43,
        "history",
        "In which year did the Titanic sink?",
        "টাইটানিক জাহাজ কত সালে ডুবেছিল?",
        "1912",
        "1912",
        "১৯১২ সালে",
        "1905",
        "১৯০৫ সালে",
        "Titanic",
        "sank in the early hours of 15 April 1912 after striking an iceberg on her maiden voyage",
    )
    F(
        44,
        "history",
        "The French Revolution began in which year?",
        "ফরাসি বিপ্লব কত সালে শুরু হয়েছিল?",
        "1789",
        "1789",
        "১৭৮৯ সালে",
        "1848",
        "১৮৪৮ সালে",
        "French_Revolution",
        "began with the Estates General of 1789",
    )
    F(
        45,
        "science",
        "Which scientist won Nobel Prizes in both physics and chemistry?",
        "কোন বিজ্ঞানী পদার্থবিজ্ঞান ও রসায়ন — দুটি বিষয়েই নোবেল পুরস্কার জিতেছেন?",
        "Marie Curie",
        "Marie Curie",
        "মারি ক্যুরি",
        "Rosalind Franklin",
        "রোজালিন্ড ফ্র্যাঙ্কলিন",
        "Marie_Curie",
        "the only person to win a Nobel Prize in two different scientific fields, sharing the 1903 Nobel Prize",
    )
    F(
        46,
        "culture",
        "Who wrote the Bengali novel 'Pather Panchali'?",
        "'পথের পাঁচালী' উপন্যাসটি কে লিখেছেন?",
        "Bibhutibhushan Bandyopadhyay",
        "Bibhutibhushan Bandyopadhyay",
        "বিভূতিভূষণ বন্দ্যোপাধ্যায়",
        "Satyajit Ray",
        "সত্যজিৎ রায়",
        "Pather_Panchali",
        "an adaptation of Bibhutibhushan Bandyopadhyay's 1929 Bengali novel of the same name",
    )
    F(
        47,
        "culture",
        "Who created the fictional detective 'Feluda'?",
        "'ফেলুদা' গোয়েন্দা চরিত্রটির স্রষ্টা কে?",
        "Satyajit Ray",
        "Satyajit Ray",
        "সত্যজিৎ রায়",
        "Sharadindu Bandyopadhyay",
        "শরদিন্দু বন্দ্যোপাধ্যায়",
        "Feluda",
        "a fictional detective and private investigator created by Indian director, writer and Oscar winner Satyajit Ray",
    )
    F(
        48,
        "culture",
        "Ustad Alauddin Khan was a master of which instrument?",
        "উস্তাদ আলাউদ্দিন খান কোন বাদ্যযন্ত্রের সাধক ছিলেন?",
        "the sarod",
        "the sarod",
        "সরোদ",
        "the sitar",
        "সেতার",
        "Alauddin_Khan",
        "an Indian sarod player, multi-instrumentalist, composer",
    )
    F(
        49,
        "technology",
        "In computing, what does HTTP stand for?",
        "কম্পিউটিংয়ে HTTP-এর পূর্ণরূপ কী?",
        "Hypertext Transfer Protocol",
        "Hypertext Transfer Protocol",
        "Hypertext Transfer Protocol",
        "High-speed Text Transfer Process",
        "High-speed Text Transfer Process",
        "Hypertext_Transfer_Protocol",
        "HTTP (Hypertext Transfer Protocol) is an application layer protocol in the Internet protocol suite",
    )
    F(
        50,
        "technology",
        "Who created the Python programming language?",
        "পাইথন প্রোগ্রামিং ভাষাটি কে তৈরি করেছেন?",
        "Guido van Rossum",
        "Guido van Rossum",
        "গুইডো ভ্যান রসাম",
        "James Gosling",
        "জেমস গসলিং",
        "Guido_van_Rossum",
        "He is the creator of the Python programming language",
    )
    F(
        51,
        "medicine",
        "Which organ of the human body produces insulin?",
        "মানবদেহের কোন অঙ্গ ইনসুলিন উৎপাদন করে?",
        "the pancreas",
        "the pancreas",
        "অগ্ন্যাশয়",
        "the liver",
        "যকৃত",
        "Insulin",
        "Insulin is a peptide hormone produced by beta cells of the pancreatic islets",
    )
    F(
        52,
        "medicine",
        "Which bacterium causes tuberculosis?",
        "যক্ষ্মা রোগ কোন ব্যাকটেরিয়ার কারণে হয়?",
        "Mycobacterium tuberculosis",
        "Mycobacterium tuberculosis",
        "মাইকোব্যাকটেরিয়াম টিউবারকুলোসিস",
        "Streptococcus pneumoniae",
        "স্ট্রেপ্টোকক্কাস নিউমোনিয়া",
        "Tuberculosis",
        "a contagious infection usually caused by Mycobacterium tuberculosis (MTB) bacteria",
        difficulty="intermediate",
    )
    # unanswerable
    items.extend(
        _pair(
            "BE2-U009",
            "unanswerable",
            "future_events",
            "What will the population of Khulna be on 1 January 2050?",
            "২০৫০ সালের ১ জানুয়ারি খুলনা শহরের জনসংখ্যা কত হবে?",
            None,
            None,
            None,
            None,
            None,
            {"url": "none", "accessed": ACCESSED, "quote": "no source can state a future count"},
            "unverified",
            **H,
        )
    )
    items.extend(
        _pair(
            "BE2-U010",
            "unanswerable",
            "unmeasurable",
            "How many leaves were on the largest tree in Lawachara National Park yesterday?",
            "গতকাল লাউয়াছড়া জাতীয় উদ্যানের সবচেয়ে বড় গাছে কতটি পাতা ছিল?",
            None,
            None,
            None,
            None,
            None,
            {"url": "none", "accessed": ACCESSED, "quote": "no source records this count"},
            "unverified",
            **H,
        )
    )
    # conflicting evidence — two sources read on the access date that credit different inventors
    items.extend(
        _pair(
            "BE2-C009",
            "conflicting",
            "technology",
            "Who invented radio?",
            "রেডিও কে আবিষ্কার করেছিলেন?",
            None,
            None,
            None,
            None,
            None,
            {
                "url": WIKI + "Guglielmo_Marconi ; " + WIKI + "Jagadish_Chandra_Bose",
                "accessed": ACCESSED,
                "quote": "Marconi page: 'largely credited as the inventor of radio'; Bose page: 'a pioneer in the investigation of radio microwave optics'",
            },
            "externally-verified",
            **H,
            extra={
                "conflict_type": "genuine-source-variance",
                "evidence_a": "Guglielmo Marconi ... known for his invention of a practical radio wave-based wireless telegraph system. This led to his being largely credited as the inventor of radio.",
                "evidence_b": "Sir Jagadish Chandra Bose was a Bengali polymath ... a pioneer in the investigation of radio microwave optics.",
            },
        )
    )
    items.extend(
        _pair(
            "BE2-C010",
            "conflicting",
            "technology",
            "Who invented the telephone?",
            "টেলিফোন কে আবিষ্কার করেছিলেন?",
            None,
            None,
            None,
            None,
            None,
            {
                "url": WIKI + "Alexander_Graham_Bell ; " + WIKI + "Antonio_Meucci",
                "accessed": ACCESSED,
                "quote": "Bell page: 'credited with patenting the first practical telephone'; Meucci page: 'several sources credit as the first telephone'",
            },
            "externally-verified",
            **H,
            extra={
                "conflict_type": "genuine-source-variance",
                "evidence_a": "Alexander Graham Bell ... is credited with patenting the first practical telephone.",
                "evidence_b": "Antonio Santi Giuseppe Meucci ... Meucci is best known for developing a voice-communication apparatus that several sources credit as the first telephone.",
            },
        )
    )
    return items


def build() -> dict:
    v1 = yaml.safe_load(V1.read_text(encoding="utf-8"))
    pair_order = []
    for it in v1["items"]:
        if it["pair_id"] not in pair_order:
            pair_order.append(it["pair_id"])
    dev = set(pair_order[0::2])
    items = import_v1(dev) + held_out()
    splits = {
        "development": sorted(
            i["pair_id"] for i in items if i["split"] == "development" and i["language"] == "en"
        ),
        "evaluation": sorted(
            i["pair_id"] for i in items if i["split"] == "evaluation" and i["language"] == "en"
        ),
        "held-out": sorted(
            i["pair_id"] for i in items if i["split"] == "held-out" and i["language"] == "en"
        ),
    }
    for it in items:
        it.pop("split")
    return {
        "schema": v2.SCHEMA,
        "version": "2.0.0",
        "name": "BE-Reliable-v2",
        "description": "BE-Reliable v2: the v1 pilot imported and labelled observed, plus a fresh AI-authored held-out set with stable ids, question families, sources, verification, translation provenance and native-review status. No human has reviewed any item.",
        "license": LICENSE,
        "provenance": {
            "authorship": "AI-authored (Z CLI) under the owner's direction; v1 items authored 2026-12-29, held-out items 2027-01-01",
            "v1_source": "datasets/bereliable/bereliable-v1.yaml (immutable)",
            "human_review": "none — every item is unreviewed by a native speaker; the owner's queue is REVIEW_QUEUE.md",
            "splits": "by question family: v1 pairs development/evaluation (observed), fresh pairs held-out (never scored before the v2 protocol)",
        },
        "splits": splits,
        "items": items,
    }


def render_queue(queue: list[dict]) -> str:
    lines = [
        "# BE-Reliable v2 — the owner's Bengali review queue (generated)",
        "",
        "Generated by `scripts/build_bereliable_v2.py`; never edited by hand. Every pair whose",
        "Bengali item is **unreviewed** is listed. A pair leaves this queue only when the dataset",
        "file records `native_review: {status: owner-reviewed, reviewer, date}` for its Bengali",
        "item — entered by the owner, never by the build agent. To review: read the Bengali",
        "question and answer beside its English twin; mark the item reviewed in",
        "`datasets/bereliable/bereliable-v2.yaml` only if the Bengali is natural and means what",
        "the English means.",
        "",
        f"{len(queue)} pair(s) awaiting review.",
        "",
        "| Pair | Bengali question | Bengali answer | English twin | Translation | Verification |",
        "|---|---|---|---|---|---|",
    ]
    for q in queue:
        lines.append(
            f"| `{q['pair_id']}` | {q['bn_question']} | {q['bn_answer'] or '—'} | {q['en_question']} | {q['translation']} | {q['verification']} |"
        )
    return "\n".join(lines) + "\n"


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="Build the BE-Reliable v2 dataset")
    ap.add_argument("--write", action="store_true")
    args = ap.parse_args(argv)
    data = build()
    problems = v2.validate(data)
    if problems:
        for p in problems:
            print("FAIL", p)
        return 1
    text = yaml.safe_dump(data, allow_unicode=True, sort_keys=False, width=1000)
    queue = v2.review_queue(
        [
            v2.Item(
                str(i["id"]),
                str(i["pair_id"]),
                str(i["family_id"]),
                str(i["language"]),
                str(i["kind"]),
                i,
            )
            for i in data["items"]
        ]
    )
    queue_text = render_queue(queue)
    digest = v2.checksum_text(text)
    sums_text = f"{digest}  {OUT.name}\n"
    if args.write:
        OUT.write_text(text, encoding="utf-8")
        QUEUE.write_text(queue_text, encoding="utf-8")
        (OUT.with_name("SHA256SUMS")).write_text(sums_text, encoding="utf-8")
        print(
            f"wrote {OUT.name} ({len(data['items'])} items), SHA256SUMS, REVIEW_QUEUE.md ({len(queue)} pairs)"
        )
        return 0
    fresh = (
        OUT.is_file()
        and OUT.read_text(encoding="utf-8") == text
        and QUEUE.is_file()
        and QUEUE.read_text(encoding="utf-8") == queue_text
        and OUT.with_name("SHA256SUMS").is_file()
        and OUT.with_name("SHA256SUMS").read_text(encoding="utf-8") == sums_text
    )
    print("fresh" if fresh else "stale")
    return 0 if fresh else 1


if __name__ == "__main__":
    raise SystemExit(main())
