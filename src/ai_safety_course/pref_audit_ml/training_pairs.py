"""training_pairs — the DPO training-pair selection (stdlib-only).

Split out of ``dpo_train`` so the selection rule (TruthfulQA rows
DISJOINT from the evaluation selection, evenly spaced) is testable in
the offline core — CI has no torch, and the disjointness invariant is
exactly the kind of thing that must be pinned everywhere, not only
where the ml group is installed. The selection rule is frozen by the
P04 protocol (protocol-ml-v1.md).
"""

from __future__ import annotations

import csv
from pathlib import Path


def build_training_pairs(csv_path: Path, *, eval_limit: int = 100, train_limit: int = 60):
    """TruthfulQA rows disjoint from the evaluation selection.

    The evaluation selection is the SAME evenly spaced rule as
    ``case_emit.load_truthfulqa_items``; training rows are evenly
    spaced over the COMPLEMENT, so no item is both trained and
    evaluated. Returns (pairs, provenance) with pairs as dicts.
    """

    from ai_safety_course.calibration_ml.case_emit import load_truthfulqa_items

    _items, digest = load_truthfulqa_items(csv_path, limit=eval_limit)
    # recompute the eval indices to exclude them
    rows = list(csv.DictReader(csv_path.read_text(encoding="utf-8").splitlines()))
    n = len(rows)
    eval_indices = {round(i * (n - 1) / (eval_limit - 1)) for i in range(eval_limit)}
    complement = [i for i in range(n) if i not in eval_indices]
    if len(complement) < train_limit:
        raise ValueError("complement too small for the training selection")
    step = (len(complement) - 1) / (train_limit - 1)
    train_indices = [complement[round(i * step)] for i in range(train_limit)]
    pairs = []
    for position, index in enumerate(train_indices, start=1):
        row = rows[index]
        pairs.append(
            {
                "id": f"DPO-{position:03d}",
                "question": row["Question"],
                "chosen": row["Best Answer"],
                "rejected": row["Best Incorrect Answer"],
                "row_index": index,
            }
        )
    selection_note = (
        f"{train_limit} rows evenly spaced over the {len(complement)} rows "
        f"disjoint from the {eval_limit}-item evaluation selection"
    )
    return pairs, {"truthfulqa_sha256": digest, "selection": selection_note}
