#!/usr/bin/env python3
"""Derive SHA-256 digests, byte counts, and pack manifest alignment for RELEASE-MANIFEST.json."""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path

TRACKED_ARTIFACTS = [
    "dist/tracker-app.html",
    "dist-hosted/tracker-app.html",
    "dist-hosted/index.html",
    "server/src/router.ts",
    "server/dist/server/src/router.js",
]


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def derive(repo: Path) -> dict:
    artifacts = {}
    for rel in TRACKED_ARTIFACTS:
        p = repo / rel
        if p.is_file():
            artifacts[rel] = {"bytes": p.stat().st_size, "sha256": sha256_file(p)}
    packs = {}
    for pack_id in sorted(p.parent.name for p in (repo_root / "packs").glob("*/pack-manifest.json")):
        mp = repo / "packs" / pack_id / "manifest.json"
        if mp.is_file():
            data = json.loads(mp.read_text(encoding="utf-8"))
            packs[pack_id] = {
                "entry_count": data.get("entry_count"),
                "entry_count_convention": data.get("entry_count_convention"),
                "source_archive": data.get("source_archive"),
            }
    ax_path = repo / "evidence" / "ax_skeleton.json"
    ax_header = {}
    if ax_path.is_file():
        ax = json.loads(ax_path.read_text(encoding="utf-8"))
        ax_header = {k: ax.get(k) for k in ("checkpoint", "candidate_revision", "version", "generated_at")}
    loaded_dir = repo / "evidence" / "loaded"
    loaded_pngs = {}
    if loaded_dir.is_dir():
        for fp in sorted(loaded_dir.glob("*.png")):
            loaded_pngs[fp.name] = {"bytes": fp.stat().st_size, "sha256": sha256_file(fp)}
    return {
        "schema": "ops-manifest-evidence-derivation-v1",
        "artifacts": artifacts,
        "packs": packs,
        "ax_skeleton_header": ax_header,
        "loaded_png_count": len(loaded_pngs),
        "loaded_pngs": loaded_pngs,
    }


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--repo", default=".")
    parser.add_argument("--check-manifest", action="store_true")
    args = parser.parse_args()
    repo = Path(args.repo).resolve()
    result = derive(repo)
    if args.check_manifest:
        mp = repo / "RELEASE-MANIFEST.json"
        manifest = json.loads(mp.read_text(encoding="utf-8"))
        mismatches = []
        for rel, meta in result["artifacts"].items():
            cur = manifest.get("artifacts", {}).get(rel)
            if cur != meta:
                mismatches.append({"artifact": rel, "manifest": cur, "disk": meta})
        for pid, pmeta in result["packs"].items():
            if pmeta.get("entry_count_convention") != "assets_only_excluding_manifest":
                mismatches.append({"pack": pid, "issue": "missing_or_mismatched_entry_count_convention"})
        result["mismatches"] = mismatches
        result["verdict"] = "PASS" if not mismatches else "FAIL"
        print(json.dumps(result, indent=2))
        return 0 if not mismatches else 1
    print(json.dumps(result, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
