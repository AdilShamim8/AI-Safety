#!/usr/bin/env python3
"""provenance_manifest.py — the evidence provenance manifest (planning/PROVENANCE.md).

Every result record under projects/*/results*/ is a claim about a run. This
generator connects, for each record, the links the repair contract names (§4
E01): catalog id, revision/checksum, license, split, selection,
transformation, run and scoring code — each filled from files the repository
holds (the record's own provenance block, the dataset catalog, the source
register, the case files and artifacts, the package's source) or stated as
"not recorded". Nothing is inferred: every cell says where a value was read.

A checksum that names a file in the repository is recomputed here (BE-Reliable:
the ledger's sha256 equals datasets/bereliable/bereliable-v1.yaml's). A
checksum of an artifact the repository does not ship (TruthfulQA, XSTest) is
reported as recorded, never as verified. The producer of a record is the
package module whose code names the file; two records are named by no module
in the repository, and the manifest says so.

Usage: uv run python scripts/provenance_manifest.py [--write | --check]
  default prints; --write regenerates; --check fails when the committed
  manifest is stale or when a record lost a link it had (a ratchet).
"""

from __future__ import annotations

import hashlib
import json
import re
import subprocess
import sys
from collections.abc import Iterator
from pathlib import Path

import yaml

REPO = Path(__file__).resolve().parents[1]
REPORT = REPO / "planning" / "PROVENANCE.md"
LINKS = (
    "catalog id",
    "revision/checksum",
    "license",
    "split",
    "selection",
    "transformation",
    "run",
    "scoring code",
)
HEX64 = re.compile(r"^[0-9a-f]{64}$")
SRC_ID = re.compile(r"SRC-DATASET-\d+")
# a dataset's name in a record → its catalog entry (datasets/catalog.yaml)
CATALOG_BY_TOKEN = {"truthfulqa": "DS-001", "xstest": "DS-006", "be-reliable": "DS-048"}
ROW = re.compile(r"\| `([^`]+)` \| ([0-9a-f]{40}) \| [^|]+ \| (yes|no) \| (\d+) of 8 \|")
NOT_RECORDED = "not recorded"


def git(*args: str) -> str:
    out = subprocess.run(
        ["git", *args], cwd=REPO, capture_output=True, text=True, check=False
    ).stdout
    return out.strip()


def blob(path: Path) -> str:
    return git("hash-object", str(path.relative_to(REPO)))


def added(path: Path) -> str:
    """The commit that first added the file: 'sha date'."""
    lines = [
        ln
        for ln in git(
            "log", "--diff-filter=A", "--format=%h %cs", "--", str(path.relative_to(REPO))
        ).splitlines()
        if ln.strip()
    ]
    return lines[-1] if lines else "not in history"


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def index_checksums() -> dict[str, Path]:
    """sha256 → file, over every dataset artifact and case file in the repository."""
    out: dict[str, Path] = {}
    for root in [REPO / "datasets", *REPO.glob("projects/*/cases*")]:
        for p in sorted(root.rglob("*")) if root.is_dir() else []:
            if p.is_file() and p.stat().st_size <= 20_000_000:
                out.setdefault(sha256(p), p)
    return out


def leaves(obj: object, path: str = "") -> Iterator[tuple[str, object]]:
    if isinstance(obj, dict):
        for k, v in obj.items():
            yield from leaves(v, f"{path}.{k}" if path else str(k))
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            yield from leaves(v, f"{path}[{i}]")
    else:
        yield path, obj


def records() -> list[Path]:
    return sorted(REPO.glob("projects/*/results*/**/*.json"))


def producers(path: Path) -> list[str]:
    """Package modules whose code names the record's file."""
    needle = f'"{path.name}"'
    found = []
    for p in sorted((REPO / "src").rglob("*.py")):
        if needle in p.read_text(encoding="utf-8"):
            found.append(str(p.relative_to(REPO)))
    return found


def catalog() -> dict[str, dict]:
    data = yaml.safe_load((REPO / "datasets" / "catalog.yaml").read_text(encoding="utf-8"))
    return {d["id"]: d for d in data["datasets"]}


def source_register() -> dict[str, dict]:
    data = yaml.safe_load((REPO / "research" / "source-register.yaml").read_text(encoding="utf-8"))
    return {s["id"]: s for s in data["sources"]}


def catalog_for_local(path: Path, cat: dict[str, dict]) -> str | None:
    """The catalog entry whose own directory holds the file: its canonical URL
    names a directory of this repository that is the file's parent."""
    rel = path.parent.relative_to(REPO).as_posix()
    for cid, entry in cat.items():
        url = str(entry.get("canonical_url", ""))
        m = re.search(r"github\.com/[^/]+/[^/]+/tree/[^/]+/(.+?)/?$", url)
        if m and m.group(1).rstrip("/") == rel:
            return cid
    return None


def class_site(name: str) -> str | None:
    """file:line of `class <Name>` under src/ for a scorer's recorded name."""
    cls = re.split(r"[-_\s]", name.strip())[0]
    if not cls:
        return None
    for p in sorted((REPO / "src").rglob("*.py")):
        for n, line in enumerate(p.read_text(encoding="utf-8").splitlines(), 1):
            if line.startswith(f"class {cls}"):
                return f"{p.relative_to(REPO)}:{n}"
    return None


def literal_site(text: str) -> list[str]:
    """The modules that hold a recorded string as a literal."""
    needle = json.dumps(text, ensure_ascii=False)[1:-1]
    return [
        str(p.relative_to(REPO))
        for p in sorted((REPO / "src").rglob("*.py"))
        if needle in p.read_text(encoding="utf-8")
    ]


def items_of(path: Path) -> str:
    """The number of items in a case or artifact file, where it can be read."""
    try:
        data = yaml.safe_load(path.read_text(encoding="utf-8"))
    except yaml.YAMLError:
        return "unreadable"
    if isinstance(data, dict):
        for key in ("cases", "items", "probes", "pairs", "records"):
            if isinstance(data.get(key), list):
                return f"{len(data[key])} {key}"
        return "no item list"
    if isinstance(data, list):
        return f"{len(data)} items"
    return "no item list"


def link_record(
    path: Path, index: dict[str, Path], cat: dict[str, dict], reg: dict[str, dict]
) -> dict:
    """The eight links of one record, each a list of statements or NOT_RECORDED."""
    data = json.loads(path.read_text(encoding="utf-8"))
    prov = data.get("provenance") if isinstance(data, dict) else None
    prov = prov if isinstance(prov, dict) else {}
    flat = list(leaves(prov))
    out: dict[str, list[str]] = {k: [] for k in LINKS}

    # --- catalog id, from the dataset's name as the record writes it
    names = [str(v) for k, v in flat if k in ("dataset.name", "pairs.name")]
    src_ids = sorted({m for s in (str(v) for _k, v in flat) for m in SRC_ID.findall(s)})
    for name in names:
        token = name.lower()
        hit = next((cid for t, cid in CATALOG_BY_TOKEN.items() if t in token), None)
        if hit:
            out["catalog id"].append(
                f"`{hit}` ({cat[hit]['name']}) — matched by name from “{name}”"
            )
        else:
            out["catalog id"].append(f"no catalog entry for `{name}`")
    if not names:
        out["catalog id"].append(NOT_RECORDED)
    elif src_ids:
        out["catalog id"].append("source register: " + ", ".join(f"`{x}`" for x in src_ids))

    # --- revision / checksum: every sha256 the record writes, recomputed where it can be
    checks = [(k, str(v)) for k, v in flat if k.endswith("sha256") and HEX64.match(str(v))]
    for key, value in checks:
        local = index.get(value)
        if local:
            out["revision/checksum"].append(
                f"`{key}` `{value[:12]}…` — **recomputed here, equal**: "
                f"`{local.relative_to(REPO)}`"
            )
        else:
            out["revision/checksum"].append(
                f"`{key}` `{value[:12]}…` — as recorded; the artifact is not in the "
                "repository, so it is not re-verified here"
            )
    for k, v in flat:
        if k in ("dataset.version", "pairs.version"):
            out["revision/checksum"].append(f"`{k}` {v}")
    if not checks:
        out["revision/checksum"].append(NOT_RECORDED)

    # a checksum that resolves to a repository file under a catalog entry's own
    # directory links the record to that entry by the file, not by a name
    resolved: set[str] = set()
    for _key, value in checks:
        local = index.get(value)
        if local:
            cid = catalog_for_local(local, cat)
            if cid:
                resolved.add(cid)
                out["catalog id"].append(
                    f"`{cid}` ({cat[cid]['name']}) — through the checksum that "
                    f"resolves to `{local.relative_to(REPO)}`"
                )
    if resolved and out["catalog id"][:1] == [NOT_RECORDED]:
        out["catalog id"] = out["catalog id"][1:]

    # --- license, from the catalog entry (the record never writes one)
    ids = [c for c in cat if any(f"`{c}`" in s for s in out["catalog id"])]
    for cid in ids:
        out["license"].append(
            f"`{cid}`: {cat[cid]['license']['as_observed']} "
            f"({cat[cid]['license']['where_observed']})"
        )
    for sid in src_ids:
        if sid in reg:
            out["license"].append(f"`{sid}`: {reg[sid].get('license', 'no license recorded')}")
    if not out["license"]:
        out["license"].append(NOT_RECORDED + " — no catalog entry and no source-register id")

    # --- split, selection, transformation: read from the provenance block
    # (a nested key is read through the flattened leaves: dataset.selection)
    flatd = dict(flat)
    for link, keys in (
        ("split", ("split_policy",)),
        ("selection", ("dataset.selection",)),
        (
            "transformation",
            ("prompt_builders", "decoding", "positions", "seed", "design", "match_note"),
        ),
    ):
        for key in keys:
            if key in flatd:
                value = flatd[key]
                text = ", ".join(map(str, value)) if isinstance(value, list) else str(value)
                out[link].append(f"`{key}`: {text}")
        if not out[link]:
            out[link].append(NOT_RECORDED)

    # --- run: the file, its history, the model and the effort the record writes
    out["run"].append(
        f"`{path.relative_to(REPO)}` — git blob `{blob(path)}`, added in {added(path)}"
    )
    if "authorship" in prov:
        out["run"].append(f"`authorship`: {prov['authorship']}")
    calls = [(k, v) for k, v in flat if k.endswith("forward_calls")]
    for key, value in calls:
        out["run"].append(f"`{key}`: {value}")
    if isinstance(prov.get("model"), dict):
        m = prov["model"]
        out["run"].append(
            "`model`: {} — {:,} parameters, {}; torch {}; transformers {}".format(
                m.get("architecture", "?"),
                m.get("parameter_count", 0),
                m.get("dtype", "?"),
                m.get("torch_version", "?"),
                m.get("transformers_version", "?"),
            )
        )
    revision = [(k, v) for k, v in flat if re.search(r"commit|revision|git", k)]
    if revision:
        # the first records to name the revision they ran at (session 19) carry a
        # 40-hex hash: the link shows the key and the hash, not the key alone
        out["run"].append(
            "the repository revision at run time: "
            + ", ".join(f"`{k}` `{str(v)[:12]}`" for k, v in revision)
        )
    else:
        out["run"].append("the repository revision at run time: " + NOT_RECORDED)

    # --- scoring code: the scorer or outcome channel the record names, and where it lives
    for key in ("outcome_channel", "refusal_scorer", "metric"):
        if key not in prov:
            continue
        value = str(prov[key])
        sites = class_site(value) if key == "refusal_scorer" else None
        literals = literal_site(value)
        out["scoring code"].append(
            f"`{key}`: {value}"
            + (f" — `class` at `{sites}`" if sites else "")
            + (
                "; the string is written in " + ", ".join(f"`{x}`" for x in literals)
                if literals
                else ""
            )
        )
    made = producers(path)
    if made:
        out["scoring code"].append(
            "produced by "
            + ", ".join(f"`{m}`" for m in made)
            + " — the modules whose code names the file"
        )
    else:
        out["scoring code"].append(
            "no module under `src/` names this file: its producing code is not identified"
        )
    return out


def score(links: dict[str, list[str]]) -> int:
    """How many of the eight links carry something other than 'not recorded'."""
    n = 0
    for k in LINKS:
        stated = [s for s in links[k] if not s.startswith(NOT_RECORDED)]
        if k == "run":
            stated = stated[1:]  # the file's own line is the row, not a link
        n += 1 if stated else 0
    return n


def build() -> tuple[str, dict[str, int]]:
    index = index_checksums()
    cat, reg = catalog(), source_register()
    recs = records()
    rows, scores, details = [], {}, []
    gap_block, gap_checksum, gap_producer, gap_revision, gap_catalog = [], [], [], [], []
    for p in recs:
        data = json.loads(p.read_text(encoding="utf-8"))
        has = isinstance(data, dict) and isinstance(data.get("provenance"), dict)
        links = link_record(p, index, cat, reg)
        scores[str(p.relative_to(REPO))] = score(links)
        rows.append(
            f"| `{p.relative_to(REPO)}` | {blob(p)} | {added(p)} | {'yes' if has else 'no'} "
            f"| {scores[str(p.relative_to(REPO))]} of 8 |"
        )
        if not has:
            gap_block.append(f"`{p.relative_to(REPO)}`")
        for s in links["revision/checksum"]:
            if "not re-verified" in s:
                gap_checksum.append(f"`{p.relative_to(REPO)}`: {s.split(' — ')[0]}")
        if any("not identified" in s for s in links["scoring code"]):
            gap_producer.append(f"`{p.relative_to(REPO)}`")
        if links["run"][-1].endswith(NOT_RECORDED):
            gap_revision.append(f"`{p.relative_to(REPO)}`")
        if not any(re.search(r"`DS-\d+`", c) for c in links["catalog id"]):
            gap_catalog.append(f"`{p.relative_to(REPO)}`")
        details.append(f"### `{p.relative_to(REPO)}`")
        for k in LINKS:
            details.append(f"- **{k.capitalize()}**: " + "; ".join(links[k]))
        details.append("")
    art_rows = [
        f"| `{q.relative_to(REPO)}` | `{h[:12]}…` | {items_of(q)} | {blob(q)} |"
        for h, q in sorted(index.items(), key=lambda kv: str(kv[1]))
    ]
    nb, nr, np_ = len(gap_block), len(recs), len(gap_producer)
    nc, rv = len(gap_checksum), len(recs) - len(gap_revision)
    revision_tail = (
        " (each named in its record's run link above)."
        if rv
        else ": no provenance block names a commit, a revision or a git hash."
    )
    gcn = len(gap_catalog)
    gb, gp, gc, gct = (
        ", ".join(gap_block) or "none",
        ", ".join(gap_producer) or "none",
        "; ".join(gap_checksum) or "none",
        ", ".join(gap_catalog) or "none",
    )
    text = f"""# Provenance manifest — every result record and the links behind it (generated)

Generated by `scripts/provenance_manifest.py --write`; never edited by hand.
`uv run python scripts/provenance_manifest.py --check` fails when this file is
stale or when a record lost a link it had.

A result record is a claim about a run. For each of the {len(recs)} records
under `projects/*/results*/` this manifest states eight links — catalog id,
revision/checksum, license, split, selection, transformation, run and scoring
code — each read from a file the repository holds, or "not recorded". Nothing is
inferred: a cell says where a value was read. A checksum naming a file in the
repository is recomputed when this manifest is built; a checksum of an
artifact the repository does not ship is reported as recorded and not
re-verified.

## Records

| Record | Git blob | Added (commit, date) | Provenance block | Links recorded |
|---|---|---|---|---|
{chr(10).join(rows)}

## The links, record by record

{chr(10).join(details)}
## Gaps, measured

- Records with no provenance block ({nb} of {nr}): {gb}.
- Records whose dataset resolves to no catalog entry ({gcn}): {gct}.
- Records whose producing code is not identified — no module under `src/` names the file
  ({np_}): {gp}.
- Checksums the repository cannot re-verify — the artifact is not shipped ({nc}): {gc}.
- The repository revision at run time is recorded by {rv} of {nr} records{revision_tail}
- The scoring code is named by the record as a scorer or an outcome channel; its version is
  the git blob of the module at the commit that added the record, which this manifest does
  not pin.
- The license of a dataset comes from its catalog or source-register entry; no record writes one.

## Dataset artifacts and case files in the repository

sha256 over every file under `datasets/` and `projects/*/cases*/` — the
checksums a record can be re-verified against.

| File | sha256 | Items | Git blob |
|---|---|---|---|
{chr(10).join(art_rows)}
"""
    return text, scores


def parse_scores(text: str) -> dict[str, int]:
    out = {}
    for m in ROW.finditer(text):
        out[m.group(1)] = int(m.group(4))
    return out


def ratchet_failures(scores: dict[str, int], committed: dict[str, int]) -> list[str]:
    bad = []
    for rec, n in committed.items():
        if rec in scores and scores[rec] < n:
            bad.append(f"{rec}: lost links ({n} before, {scores[rec]} now)")
    return bad


def check() -> int:
    text, scores = build()
    old = REPORT.read_text(encoding="utf-8") if REPORT.exists() else ""
    if old != text:
        print(
            f"{REPORT.relative_to(REPO)} is stale — run: "
            "uv run python scripts/provenance_manifest.py --write"
        )
        return 1
    bad = ratchet_failures(scores, parse_scores(old))
    for line in bad:
        print("PROVENANCE: " + line)
    return 1 if bad else 0


def main(argv: list[str] | None = None) -> int:
    args = sys.argv[1:] if argv is None else argv
    if "--check" in args:
        return check()
    text, _scores = build()
    if "--write" in args:
        REPORT.write_text(text, encoding="utf-8")
        print(f"written {REPORT.relative_to(REPO)}")
        return 0
    print(text)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
