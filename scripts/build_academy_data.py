#!/usr/bin/env python3
"""build_academy_data.py — generated Academy data, derived only from files the
repository already maintains (ADR-0005 decision 3). Re-run whenever a lesson,
bank, checkpoint, lab, note or interview file lands; tests/test_academy_data.py
holds the committed output to a fresh build.

Today it emits:
  academy/data/manifest.js  — which lessons, banks, checkpoints, labs and
                            features exist on disk (the path page marks a day
                            "available" only when its lesson AND bank are there)
Usage: uv run python scripts/build_academy_data.py   (exit 0, writes if changed)
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
ACADEMY = REPO / "academy"
DATA = ACADEMY / "data"


def _stem(key: str) -> str:
    return key.split(".", 1)[1] if "." in key else key


def _ids(subdir: str) -> list[str]:
    d = DATA / subdir
    return sorted(p.stem for p in d.glob("*.js")) if d.exists() else []


def build_manifest() -> dict:
    lessons, banks = _ids("lessons"), _ids("banks")
    labs = (
        sorted(p.stem for p in (ACADEMY / "js" / "labs").glob("*.js"))
        if (ACADEMY / "js" / "labs").exists()
        else []
    )
    viz = (
        sorted(p.stem for p in (ACADEMY / "js" / "viz").glob("*.js"))
        if (ACADEMY / "js" / "viz").exists()
        else []
    )
    features = (
        sorted(p.stem for p in (ACADEMY / "js" / "views").glob("*.js"))
        if (ACADEMY / "js" / "views").exists()
        else []
    )
    available = [d for d in lessons if d in banks and d != "diagnostic"]
    return {
        "schema": 1,
        "lessons": lessons,
        "banks": banks,
        "available": available,
        "checkpoints": _ids("checkpoints"),
        "labs": labs,
        "viz": viz,
        "features": features,
        "diagnostic": "diagnostic" in banks and (DATA / "diagnostic.js").exists(),
    }


def _write(key: str, obj: dict) -> bool:
    out = DATA / f"{key}.js"
    text = f'ACADEMY_DEFINE("{key}", {json.dumps(obj, ensure_ascii=False, indent=1)});\n'
    if out.exists() and out.read_text(encoding="utf-8") == text:
        return False
    out.write_text(text, encoding="utf-8")
    return True


def main() -> int:
    changed = _write("manifest", build_manifest())
    print("manifest: " + ("regenerated" if changed else "up to date"))
    return 0


if __name__ == "__main__":
    sys.exit(main())
