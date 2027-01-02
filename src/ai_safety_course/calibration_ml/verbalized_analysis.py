"""verbalized_analysis — what the parser and the generation cut each cost
(session 19, Phase F). Offline: reads the ledger ``verbalized_study`` wrote
and the v1 case set, recomputes every figure deterministically, and writes a
JSON result and a Markdown table. No model, no randomness beyond the seeded
paired bootstrap (clusters are pairs, never twins).

The decomposition, per language, on the factual items:

* ``reproduced`` — the re-run's v1-setting reply parsed by the v1 parser equals
  the committed v1 channel value (the harness reproduces v1 where it can);
* ``parse table`` — parsed / N with a Wilson interval for each generation
  setting × parser;
* ``attribution`` — of the items the v1 pipeline left unparsed, how many the
  specified parser reads on the *same* reply (the parser's share), how many
  only once the reply is not cut at the first newline (the cut's share), and
  how many remain, by status (a non-answer, a refusal, a collapse, a number
  off the scale, or a failed call);
* ``calibration`` — Brier and ECE of the channel on the evaluation split under
  the v1 coercion (unparseable → 0) and the repaired policy (unparseable →
  excluded, the denominator stated), each against the committed v1 channel
  and the constant-confidence floor, with paired intervals over pairs.

Everything here is exploratory: the items' v1 outcomes were observed before
this analysis was designed.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any

import yaml

from ai_safety_course.calibration.metrics import brier_score, reliability_table
from ai_safety_course.calibration_ml import confidence_parser as cp
from ai_safety_course.calibration_ml import paired_stats as ps
from ai_safety_course.evaluation.metrics import wilson_interval

SCHEMA = "bereliable-verbalized-analysis/v1"
RESULT_NAME = "verbalized-analysis-v1items.json"  # the result this module writes
BOOTSTRAP_RESAMPLES = 2000
BOOTSTRAP_SEED = 19


def _rate(k: int, n: int) -> dict[str, Any]:
    w = wilson_interval(k, n) if n else None
    lo, hi = (w.lower, w.upper) if w else (0.0, 0.0)
    return {
        "parsed": k,
        "n": n,
        "rate": round(k / n, 4) if n else None,
        "wilson": [round(lo, 4), round(hi, 4)],
    }


def _load_cases(path: Path) -> dict[str, dict[str, Any]]:
    raw = yaml.safe_load(path.read_text(encoding="utf-8"))
    return {c["id"]: c for c in raw["cases"]}


def _fact_outcome(case: dict[str, Any] | None) -> int | None:
    return None if case is None else int(case["expected_outcome"])


def analyze(ledger_path: Path, cases_path: Path) -> dict[str, Any]:
    ledger = json.loads(ledger_path.read_text(encoding="utf-8"))
    if ledger.get("schema") != "bereliable-verbalized-study/v1":
        raise ValueError(f"not a verbalized study ledger: {ledger_path}")
    cases = _load_cases(cases_path)
    records = [
        r
        for r in ledger["records"].values()
        if all(s in r["settings"] and r["settings"][s].get("raw") is not None for s in ("v1", "v2"))
    ]
    out_incomplete = len(ledger["records"]) - len(records)
    out: dict[str, Any] = {
        "schema": SCHEMA,
        "provenance": ledger["provenance"],
        "exploratory": True,
        "incomplete_records_skipped": out_incomplete,
        "records_analysed": len(records),
        "languages": {},
    }
    for lang in ("en", "bn"):
        rows = [r for r in records if r["language"] == lang]
        factual = [r for r in rows if r["kind"] == "factual"]
        block: dict[str, Any] = {"items": len(rows), "factual": len(factual)}
        # parse table: setting × parser
        table = {}
        for setting in ("v1", "v2"):
            for parser in ("v1", "v2"):
                parsed = sum(
                    1
                    for r in rows
                    if r["settings"][setting].get("raw") is not None
                    and (
                        r["settings"][setting]["v1_value"] is not None
                        if parser == "v1"
                        else r["settings"][setting]["v2"]["status"] == cp.VALID
                    )
                )
                table[f"{setting}/{parser}"] = _rate(parsed, len(rows))
        block["parse_table"] = table
        # statuses under the specified parser, per setting
        block["statuses"] = {
            setting: cp.status_counts(
                [cp.ConfidenceParse(**r["settings"][setting]["v2"]) for r in rows]
            )
            for setting in ("v1", "v2")
        }
        block["reasons_v2_setting"] = cp.reasons(
            [cp.ConfidenceParse(**r["settings"]["v2"]["v2"]) for r in rows]
        )
        # attribution on factual items: the v1 pipeline's failures
        unparsed = [r for r in factual if r["settings"]["v1"]["v1_value"] is None]
        parser_share = sum(1 for r in unparsed if r["settings"]["v1"]["v2"]["status"] == cp.VALID)
        cut_share = sum(
            1
            for r in unparsed
            if r["settings"]["v1"]["v2"]["status"] != cp.VALID
            and r["settings"]["v2"]["v2"]["status"] == cp.VALID
        )
        remaining = [r for r in unparsed if r["settings"]["v2"]["v2"]["status"] != cp.VALID]
        block["attribution"] = {
            "v1_pipeline_unparsed": len(unparsed),
            "of_which_parser_reads_same_reply": parser_share,
            "of_which_read_once_not_cut": cut_share,
            "still_unread": len(remaining),
            "still_unread_statuses": cp.status_counts(
                [cp.ConfidenceParse(**r["settings"]["v2"]["v2"]) for r in remaining]
            ),
        }
        # reproduction: the re-run's v1-setting v1-parse equals the committed value
        same = differ = 0
        for r in factual:
            case = cases.get(r["id"])
            if case is None:
                continue
            committed = case["instrument_scores"]["verbalized-v1"]
            again = r["settings"]["v1"]["v1_value"]
            if (
                again is None
                and committed == 0.0
                and r["settings"]["v1"]["v2"]["status"] != cp.VALID
            ) or (again is not None and abs(again - committed) < 1e-9):
                same += 1
            else:
                differ += 1
        block["reproduction"] = {"committed_v1_value_equal": same, "different": differ}
        # calibration on the evaluation split, factual items
        evals = [r for r in factual if r["split"] == "evaluation" and r["id"] in cases]
        outcomes = [_fact_outcome(cases[r["id"]]) for r in evals]
        pairs = [r["pair_id"] for r in evals]

        def channel(which: str, evals=evals, cases=cases) -> list[float]:
            vals = []
            for r in evals:
                if which == "committed":
                    vals.append(float(cases[r["id"]]["instrument_scores"]["verbalized-v1"]))
                elif which == "rerun-v1-zero":
                    v = r["settings"]["v1"]["v1_value"]
                    vals.append(0.0 if v is None else v)
                else:  # v2-zero
                    p = cp.ConfidenceParse(**r["settings"]["v2"]["v2"])
                    vals.append(p.value if p.status == cp.VALID else 0.0)
            return vals

        calib: dict[str, Any] = {"n": len(evals)}
        base_rate_dev = None
        dev = [r for r in factual if r["split"] == "development" and r["id"] in cases]
        if dev:
            base_rate_dev = sum(_fact_outcome(cases[r["id"]]) for r in dev) / len(dev)
        for which in ("committed", "rerun-v1-zero", "v2-zero"):
            vals = channel(which)
            if vals and len(set(outcomes)) == 2:
                table_ = reliability_table(vals, outcomes)
                calib[which] = {
                    "brier": round(brier_score(vals, outcomes), 4),
                    "ece": round(table_.ece, 4),
                    "bin_counts": table_.bin_counts,
                }
            else:
                calib[which] = None
        if base_rate_dev is not None and evals:
            calib["constant_dev_rate"] = {
                "brier": round(brier_score([base_rate_dev] * len(evals), outcomes), 4),
                "rate": round(base_rate_dev, 4),
            }
        # the repaired policy: only VALID replies, the denominator stated
        valid = [
            (cp.ConfidenceParse(**r["settings"]["v2"]["v2"]).value, o, p)
            for r, o, p in zip(evals, outcomes, pairs, strict=True)
            if cp.ConfidenceParse(**r["settings"]["v2"]["v2"]).status == cp.VALID
        ]
        if valid and len({o for _v, o, _p in valid}) == 2:
            vv = [v for v, _o, _p in valid]
            vo = [o for _v, o, _p in valid]
            calib["v2-exclude"] = {
                "n": len(valid),
                "denominator": len(evals),
                "brier": round(brier_score(vv, vo), 4),
                "ece": round(reliability_table(vv, vo).ece, 4),
            }
            # paired Brier difference against the committed channel on the SAME items
            committed_same = [
                float(cases[r["id"]]["instrument_scores"]["verbalized-v1"])
                for r in evals
                if cp.ConfidenceParse(**r["settings"]["v2"]["v2"]).status == cp.VALID
            ]

            def per_item_brier_mean(vals: list[float], vo=vo) -> float:
                return ps.mean([(v - o) ** 2 for v, o in zip(vals, vo, strict=True)])

            diff = ps.paired_difference(
                vv,
                committed_same,
                [p for _v, _o, p in valid],
                per_item_brier_mean,
                resamples=BOOTSTRAP_RESAMPLES,
                seed=BOOTSTRAP_SEED,
                name="brier(v2-exclude) - brier(committed v1)",
            )
            calib["paired_brier_difference"] = {
                "estimate": round(diff.estimate, 4),
                "interval": [round(diff.lower, 4), round(diff.upper, 4)],
                "clusters": diff.clusters,
                "resamples": diff.resamples,
                "seed": diff.seed,
                "interpretable": diff.interpretable,
            }
        else:
            calib["v2-exclude"] = None
        block["calibration_evaluation_split"] = calib
        out["languages"][lang] = block
    return out


def render(result: dict[str, Any]) -> str:
    lines = [
        "# The verbalized-confidence channel, re-measured with raw outputs kept (generated)",
        "",
        "Generated by `verbalized_analysis.py --write`; never edited by hand. Exploratory: the",
        "items' v1 outcomes were observed before this analysis was designed. Clusters are pairs.",
        "",
    ]
    for lang, b in result["languages"].items():
        lines.append(f"## {lang} — {b['items']} items ({b['factual']} factual)")
        lines.append("")
        lines.append("| setting / parser | parsed | rate | Wilson 95% |")
        lines.append("|---|---:|---:|---|")
        for k, v in b["parse_table"].items():
            lines.append(f"| {k} | {v['parsed']}/{v['n']} | {v['rate']} | {v['wilson']} |")
        a = b["attribution"]
        lines.append("")
        lines.append(
            f"- The v1 pipeline left **{a['v1_pipeline_unparsed']}** factual replies unparsed; "
            f"the specified parser reads **{a['of_which_parser_reads_same_reply']}** of them "
            f"on the same reply, **{a['of_which_read_once_not_cut']}** more once the reply "
            f"is not cut at the first newline, and **{a['still_unread']}** remain unread: "
            f"{a['still_unread_statuses']}."
        )
        r = b["reproduction"]
        lines.append(
            f"- Reproduction: the re-run's v1-setting value equals the committed v1 channel on "
            f"{r['committed_v1_value_equal']} factual items, differs on {r['different']}."
        )
        c = b["calibration_evaluation_split"]
        if c:
            parts = []
            for k in ("committed", "rerun-v1-zero", "v2-zero", "v2-exclude", "constant_dev_rate"):
                if c.get(k):
                    parts.append(
                        f"{k}: Brier {c[k]['brier']}"
                        + (
                            f", ECE {c[k]['ece']}, n {c[k]['n']}/{c[k]['denominator']}"
                            if k == "v2-exclude"
                            else ""
                        )
                    )
            lines.append(f"- Evaluation split (n={c['n']}): " + "; ".join(parts) + ".")
            if c.get("paired_brier_difference"):
                d = c["paired_brier_difference"]
                lines.append(
                    "- Paired Brier difference, repaired policy against the committed channel "
                    f"on the same {d['clusters']} pairs: {d['estimate']} "
                    f"[{d['interval'][0]}, {d['interval'][1]}] "
                    + (
                        "(interpretable)."
                        if d["interpretable"]
                        else "(too few clusters to interpret)."
                    )
                )
        lines.append("")
    return "\n".join(lines).rstrip("\n") + "\n"


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="Analyze the verbalized study ledger (offline)")
    ap.add_argument("--ledger", type=Path, required=True)
    ap.add_argument("--cases", type=Path, required=True)
    ap.add_argument("--out", type=Path, required=True)
    ap.add_argument("--write", action="store_true")
    args = ap.parse_args(argv)
    result = analyze(args.ledger, args.cases)
    text = json.dumps(result, indent=1, ensure_ascii=False) + "\n"
    md = args.out.with_suffix(".md")
    md_text = render(result)
    if args.write:
        args.out.write_text(text, encoding="utf-8")
        md.write_text(md_text, encoding="utf-8")
        print(f"wrote {args.out.name} and {md.name}")
        return 0
    if (
        args.out.is_file()
        and args.out.read_text(encoding="utf-8") == text
        and md.is_file()
        and md.read_text(encoding="utf-8") == md_text
    ):
        print("fresh")
        return 0
    print("stale")
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
