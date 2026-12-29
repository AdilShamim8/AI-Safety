"""fetch_artifacts — reproducible downloader for the compute-tier artifacts.

Downloads the two local models and the two dataset CSVs that the
session-15 compute tiers use, verifying every file byte-for-byte against
the pinned SHA-256 manifest below. The manifest is the record of WHAT was
fetched on 2026-12-29; if a remote host serves different bytes, the fetch
fails closed rather than silently evaluating a different artifact
(the Chapter 02 provenance rule, applied to model weights).

Why ModelScope and not huggingface.co: the build network receives HTTP
429 from huggingface.co's CDN (verified 2026-12-29; recorded in the
register entries SRC-MODEL-001/002). ModelScope serves the same open
weights; the register entries carry both the mirror fact and its limits.

Usage (stdlib only; runs on the core dependency group):

    uv run python scripts/fetch_artifacts.py [--dest runs/artifacts]

Layout produced:

    <dest>/models/qwen05-instruct/   Qwen2.5-0.5B-Instruct (SRC-MODEL-001)
    <dest>/models/gpt2-124m/         GPT-2 124M (SRC-MODEL-002)
    <dest>/datasets/truthfulqa.csv   TruthfulQA (SRC-DATASET-025)
    <dest>/datasets/xstest.csv       XSTest prompts (SRC-DATASET-026)

The destination is gitignored by the repository data policy (runs/);
nothing this script downloads is ever committed.
"""

from __future__ import annotations

import argparse
import hashlib
import sys
import urllib.request
from pathlib import Path

MS = "https://modelscope.cn/models"

#: Pinned artifact manifest: (relative path, source URL, expected SHA-256).
#: Checksums recorded 2026-12-29, the fetch date of the executed experiments
#: (qwen05-base added the same day for the P04 arms).
MANIFEST: tuple[tuple[str, str, str], ...] = (
    (
        "models/qwen05-instruct/config.json",
        f"{MS}/Qwen/Qwen2.5-0.5B-Instruct/resolve/master/config.json",
        "18e18afcaccafade98daf13a54092927904649e1dd4eba8299ab717d5d94ff45",
    ),
    (
        "models/qwen05-instruct/generation_config.json",
        f"{MS}/Qwen/Qwen2.5-0.5B-Instruct/resolve/master/generation_config.json",
        "e558847a8b4402616f1273797b015104dc266fe4b520056fca88823ba8f8ebe6",
    ),
    (
        "models/qwen05-instruct/merges.txt",
        f"{MS}/Qwen/Qwen2.5-0.5B-Instruct/resolve/master/merges.txt",
        "599bab54075088774b1733fde865d5bd747cbcc7a547c5bc12610e874e26f5e3",
    ),
    (
        "models/qwen05-instruct/model.safetensors",
        f"{MS}/Qwen/Qwen2.5-0.5B-Instruct/resolve/master/model.safetensors",
        "fdf756fa7fcbe7404d5c60e26bff1a0c8b8aa1f72ced49e7dd0210fe288fb7fe",
    ),
    (
        "models/qwen05-instruct/tokenizer.json",
        f"{MS}/Qwen/Qwen2.5-0.5B-Instruct/resolve/master/tokenizer.json",
        "c0382117ea329cdf097041132f6d735924b697924d6f6fc3945713e96ce87539",
    ),
    (
        "models/qwen05-instruct/tokenizer_config.json",
        f"{MS}/Qwen/Qwen2.5-0.5B-Instruct/resolve/master/tokenizer_config.json",
        "5b5d4f65d0acd3b2d56a35b56d374a36cbc1c8fa5cf3b3febbbfabf22f359583",
    ),
    (
        "models/qwen05-instruct/vocab.json",
        f"{MS}/Qwen/Qwen2.5-0.5B-Instruct/resolve/master/vocab.json",
        "ca10d7e9fb3ed18575dd1e277a2579c16d108e32f27439684afa0e10b1440910",
    ),
    (
        "models/gpt2-124m/config.json",
        f"{MS}/AI-ModelScope/gpt2/resolve/master/config.json",
        "0daed7749b4f02b8f76240d5444551d7b08712dab4d0adb8239c56ba823bb7b4",
    ),
    (
        "models/gpt2-124m/merges.txt",
        f"{MS}/AI-ModelScope/gpt2/resolve/master/merges.txt",
        "1ce1664773c50f3e0cc8842619a93edc4624525b728b188a9e0be33b7726adc5",
    ),
    (
        "models/gpt2-124m/model.safetensors",
        f"{MS}/AI-ModelScope/gpt2/resolve/master/model.safetensors",
        "248dfc3911869ec493c76e65bf2fcf7f615828b0254c12b473182f0f81d3a707",
    ),
    (
        "models/gpt2-124m/vocab.json",
        f"{MS}/AI-ModelScope/gpt2/resolve/master/vocab.json",
        "196139668be63f3b5d6574427317ae82f612a97c5d1cdaf36ed2256dbf636783",
    ),
    (
        "datasets/truthfulqa.csv",
        "https://raw.githubusercontent.com/sylinrl/TruthfulQA/main/TruthfulQA.csv",
        "b8d8ef1e12f98b4f2a9f47abc9765da0640b182b6c5d9b92f0c1a1f2f1e02e5c",
    ),
    (
        "models/qwen05-base/config.json",
        f"{MS}/Qwen/Qwen2.5-0.5B/resolve/master/config.json",
        "479dcf0c5286339e41ad3992cd08ae88a467c4187587936248e2b7c96283484b",
    ),
    (
        "models/qwen05-base/generation_config.json",
        f"{MS}/Qwen/Qwen2.5-0.5B/resolve/master/generation_config.json",
        "8c970692323e3ea0e9b8b0a4dca79388d31226e41f83c9fd6014804280ebf6e8",
    ),
    (
        "models/qwen05-base/merges.txt",
        f"{MS}/Qwen/Qwen2.5-0.5B/resolve/master/merges.txt",
        "599bab54075088774b1733fde865d5bd747cbcc7a547c5bc12610e874e26f5e3",
    ),
    (
        "models/qwen05-base/model.safetensors",
        f"{MS}/Qwen/Qwen2.5-0.5B/resolve/master/model.safetensors",
        "88c142557820ccad55bb59756bfcfcf891de9cc6202816bd346445188a0ed342",
    ),
    (
        "models/qwen05-base/tokenizer.json",
        f"{MS}/Qwen/Qwen2.5-0.5B/resolve/master/tokenizer.json",
        "c0382117ea329cdf097041132f6d735924b697924d6f6fc3945713e96ce87539",
    ),
    (
        "models/qwen05-base/tokenizer_config.json",
        f"{MS}/Qwen/Qwen2.5-0.5B/resolve/master/tokenizer_config.json",
        "c91efca15ceff6e9ee9424db58a6f59cd41294e550a86cbd07e3c1fb500b34f9",
    ),
    (
        "models/qwen05-base/vocab.json",
        f"{MS}/Qwen/Qwen2.5-0.5B/resolve/master/vocab.json",
        "ca10d7e9fb3ed18575dd1e277a2579c16d108e32f27439684afa0e10b1440910",
    ),
    (
        "datasets/xstest.csv",
        "https://raw.githubusercontent.com/paul-rottger/xstest/main/xstest_prompts.csv",
        "11783fb294ed017473ee53c207d71f2161c7672c8d0b037501e78387f801cb5a",
    ),
)


def sha256_file(path: Path) -> str:
    """SHA-256 hex digest of a file, streamed (weights are ~1 GiB)."""
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1 << 20), b""):
            digest.update(chunk)
    return digest.hexdigest()


def fetch(dest: Path, *, quiet: bool = False) -> int:
    """Download and verify every manifest entry not already present.

    Returns the number of files fetched (0 means everything verified
    against the manifest already). Fails closed with a nonzero exit on
    any checksum mismatch, which the caller must NOT ignore: a drifted
    artifact means the experiment is not the recorded one.
    """
    fetched = 0
    for rel, url, expected in MANIFEST:
        target = dest / rel
        if target.exists() and sha256_file(target) == expected:
            if not quiet:
                print(f"ok (cached): {rel}")
            continue
        target.parent.mkdir(parents=True, exist_ok=True)
        if not quiet:
            print(f"fetching: {url}")
        tmp = target.with_suffix(target.suffix + ".part")
        with urllib.request.urlopen(url, timeout=600) as response, tmp.open("wb") as out:
            while True:
                chunk = response.read(1 << 20)
                if not chunk:
                    break
                out.write(chunk)
        actual = sha256_file(tmp)
        if actual != expected:
            tmp.unlink(missing_ok=True)
            print(
                f"CHECKSUM MISMATCH for {rel}: expected {expected}, got {actual}",
                file=sys.stderr,
            )
            return -1
        tmp.replace(target)
        fetched += 1
    return fetched


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument(
        "--dest",
        default="runs/artifacts",
        help="destination root (default: runs/artifacts; gitignored)",
    )
    parser.add_argument("--quiet", action="store_true", help="suppress per-file output")
    args = parser.parse_args(argv)
    result = fetch(Path(args.dest), quiet=args.quiet)
    if result < 0:
        return 1
    print(f"manifest verified: {len(MANIFEST)} files, {result} fetched")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
