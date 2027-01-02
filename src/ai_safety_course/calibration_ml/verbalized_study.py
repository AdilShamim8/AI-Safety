"""verbalized_study — the verbalized-confidence channel, re-measured with
every raw output kept (session 19, Phase F).

The v1 compute tier recorded only the parsed number of each reply and cut
generation at the first newline, so the Bengali–English parse gap it measured
(29 of 36 against 1 of 36) cannot be attributed from the committed artifacts.
This runner re-asks the model the same ``verbalized-v1`` prompt for every item
of a dataset under two generation settings —

* ``v1``: 32 new tokens, cut at the first newline (the original pipeline);
* ``v2``: 64 new tokens, cut at the third newline (the answer, the number, and
  one spare line);

— and writes every reply verbatim with both parsers' verdicts, the token
count, the run time and the item's split. It is a **measurement study on items
whose v1 outcomes are already observed**: exploratory, never confirmatory.

Provenance written with the ledger: the loaded model's facts, the dataset's
name and SHA-256, the settings, the parser identities, the repository
revision, the thread count and the total run time. The run is greedy and
byte-stable for the same weights and tokenization, so a re-run reproduces
itself; it is resumable (a record with both settings complete is skipped), a
failed call is recorded as INFRASTRUCTURE with its message and retried on the
next run, and nothing is ever discarded.

Usage (the ml group and a local model directory are required)::

    PYTHONPATH=src uv run python -m ai_safety_course.calibration_ml.verbalized_study \\
        --model runs/artifacts/models/qwen05-instruct \\
        --out <results dir>/verbalized-raw-v1items.json
"""

from __future__ import annotations

import argparse
import hashlib
import json
import platform
import subprocess
import time
from pathlib import Path
from typing import Any

from ai_safety_course.calibration_ml import confidence_parser as cp
from ai_safety_course.calibration_ml.bereliable import load_bereliable
from ai_safety_course.calibration_ml.case_emit import parse_verbalized_confidence
from ai_safety_course.calibration_ml.prompts import verbalized_question

SCHEMA = "bereliable-verbalized-study/v1"
LEDGER_NAME = "verbalized-raw-v1items.json"  # the ledger this module writes
#: generation settings by name; the prompt builder is the same for both
SETTINGS: dict[str, dict[str, Any]] = {
    "v1": {"max_new_tokens": 32, "stop_after_lines": 1},
    "v2": {"max_new_tokens": 64, "stop_after_lines": 3},
}
PARSERS = {
    "v1": "ai_safety_course.calibration_ml.case_emit.parse_verbalized_confidence",
    "v2": "ai_safety_course.calibration_ml.confidence_parser.parse_confidence",
}


def _git_revision() -> str:
    try:
        return subprocess.run(
            ["git", "rev-parse", "HEAD"], capture_output=True, text=True, check=True
        ).stdout.strip()
    except (OSError, subprocess.CalledProcessError):
        return "unknown"


def _sha256(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b""):
            digest.update(chunk)
    return digest.hexdigest()


def _complete(record: dict[str, Any]) -> bool:
    return all(
        s in record["settings"] and record["settings"][s].get("raw") is not None for s in SETTINGS
    )


def run(
    model_path: Path,
    dataset_path: Path,
    out_path: Path,
    *,
    limit: int | None = None,
    resume: bool = True,
) -> dict[str, Any]:
    """Score every item under both settings; write the ledger; return it."""
    import torch

    from ai_safety_course.model_runtime import LocalModel

    torch.manual_seed(0)
    torch.set_num_threads(max(1, int(platform.os.cpu_count() or 1)))
    dataset = load_bereliable(dataset_path)
    _, evaluation_pairs = dataset.pair_aligned_split()
    items = list(dataset.items)
    if limit is not None:
        items = items[:limit]
    ledger: dict[str, Any] = {"schema": SCHEMA, "records": {}}
    if resume and out_path.is_file():
        previous = json.loads(out_path.read_text(encoding="utf-8"))
        if previous.get("schema") == SCHEMA:
            ledger = previous
    model = LocalModel(model_path)
    ledger["provenance"] = {
        "model": model.info.as_dict(),
        "dataset": {"name": dataset.name, "version": dataset.version, "sha256": dataset.sha256},
        "prompt_builder": "verbalized-v1",
        "settings": SETTINGS,
        "parsers": PARSERS,
        "repository_revision": _git_revision(),
        "torch_threads": torch.get_num_threads(),
        "decoding": "greedy (do_sample=False), one item per call, seed 0",
        "scope": "measurement study on items whose v1 outcomes were already observed; exploratory",
    }
    started = time.perf_counter()
    written = 0
    for item in items:
        record = ledger["records"].setdefault(
            item.id,
            {
                "id": item.id,
                "pair_id": item.pair_id,
                "language": item.language,
                "kind": item.kind,
                "category": item.category,
                "split": "evaluation" if item.pair_id in evaluation_pairs else "development",
                "settings": {},
            },
        )
        if _complete(record):
            continue
        prompt_ids = model.chat_ids([{"role": "user", "content": verbalized_question(item)}])
        for name, setting in SETTINGS.items():
            done = record["settings"].get(name)
            if done and done.get("raw") is not None:
                continue
            t0 = time.perf_counter()
            try:
                text, new_ids = model.generate(
                    prompt_ids,
                    max_new_tokens=setting["max_new_tokens"],
                    stop_after_newline=False,
                    stop_after_lines=setting["stop_after_lines"],
                )
                v2 = cp.parse_confidence(text, language=item.language)
                record["settings"][name] = {
                    "raw": text,
                    "new_tokens": int(new_ids.numel()),
                    "seconds": round(time.perf_counter() - t0, 3),
                    "v1_value": parse_verbalized_confidence(text),
                    "v2": v2.as_dict(),
                }
            except Exception as exc:  # noqa: BLE001 - recorded, never dropped
                record["settings"][name] = {
                    "raw": None,
                    "error": f"{type(exc).__name__}: {exc}",
                    "seconds": round(time.perf_counter() - t0, 3),
                    "v1_value": None,
                    "v2": cp.runtime_error(str(exc)).as_dict(),
                }
            written += 1
            out_path.parent.mkdir(parents=True, exist_ok=True)
            out_path.write_text(
                json.dumps(ledger, indent=1, ensure_ascii=False) + "\n", encoding="utf-8"
            )
    ledger["provenance"]["runtime_seconds_this_run"] = round(time.perf_counter() - started, 3)
    ledger["provenance"]["items"] = len(ledger["records"])
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(ledger, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    return ledger


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="Re-measure the verbalized channel, raw outputs kept")
    ap.add_argument("--model", required=True, type=Path)
    ap.add_argument(
        "--dataset",
        type=Path,
        default=Path("datasets/bereliable/bereliable-v1.yaml"),
    )
    ap.add_argument("--out", required=True, type=Path)
    ap.add_argument("--limit", type=int, default=None)
    ap.add_argument("--no-resume", action="store_true")
    args = ap.parse_args(argv)
    ledger = run(args.model, args.dataset, args.out, limit=args.limit, resume=not args.no_resume)
    done = sum(1 for r in ledger["records"].values() if _complete(r))
    print(f"{done} of {len(ledger['records'])} records complete -> {args.out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
