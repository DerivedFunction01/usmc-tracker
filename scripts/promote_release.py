#!/usr/bin/env python3
"""Promote a candidate RELEASE-MANIFEST.json to FINALIZED_IMMUTABLE and optionally
repackage the release tarball with the stamped manifest inside the archive (DV-034 cure)."""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
import json
import os
from pathlib import Path
import sys
import tarfile

EXCLUDE_DIRS = {".git", "node_modules", "__pycache__", ".pytest_cache"}
EXCLUDE_EXTS = {".pyc", ".pyo"}


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def should_skip(rel_path: Path) -> bool:
    parts = set(rel_path.parts)
    if parts & EXCLUDE_DIRS:
        return True
    if rel_path.suffix in EXCLUDE_EXTS:
        return True
    return False


def build_tarball(repo: Path, out_tar: Path) -> tuple[int, str, int]:
    out_tar.parent.mkdir(parents=True, exist_ok=True)
    count = 0
    with tarfile.open(out_tar, "w:gz") as tf:
        for root, dirs, files in os.walk(repo):
            dirs[:] = sorted(d for d in dirs if d not in EXCLUDE_DIRS)
            for name in sorted(files):
                fp = Path(root) / name
                if fp.is_symlink():
                    continue
                rel = fp.relative_to(repo)
                if should_skip(rel):
                    continue
                tf.add(fp, arcname=str(rel))
                count += 1
    size = out_tar.stat().st_size
    digest = sha256_file(out_tar)
    return size, digest, count


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Promote candidate RELEASE-MANIFEST.json to FINALIZED_IMMUTABLE and optionally stamp a release tarball."
    )
    parser.add_argument("--repo", default=".", help="Path to repo root")
    parser.add_argument("--release-id", required=True, help="Final release ID (must not contain 'candidate')")
    parser.add_argument("--critic-ref", required=True, help="Independent critic Drive file ID or filename")
    parser.add_argument("--critic-verdict", default="PASS_WITH_P2_NOTES", help="Critic verdict label (default: PASS_WITH_P2_NOTES)")
    parser.add_argument("--critic-report-id", default=None, help="Optional Drive file ID for critic report")
    parser.add_argument("--status", default="FINALIZED_IMMUTABLE", help="Manifest status (default: FINALIZED_IMMUTABLE)")
    parser.add_argument("--staging-status", default="finalized", help="Manifest staging_status (default: finalized)")
    parser.add_argument("--screenshots-dir", default=None, help="Optional path to screenshots/ directory to verify & count PNGs")
    parser.add_argument("--min-screenshots", type=int, default=32, help="Minimum required PNG screenshots (default: 32)")
    parser.add_argument("--gate-report", default=None, help="Optional path to unified-gate-report.json to verify PASS status")
    parser.add_argument("--package-tarball", default=None, help="Output .tar.gz path to package with stamped RELEASE-MANIFEST.json inside")
    parser.add_argument("--check", action="store_true", help="Read-only dry-run validation without modifying RELEASE-MANIFEST.json or writing tarball")
    args = parser.parse_args()

    if "candidate" in args.release_id.lower():
        print(f"ERROR: --release-id must not contain 'candidate': {args.release_id}", file=sys.stderr)
        return 2

    repo = Path(args.repo).resolve()
    manifest_path = repo / "RELEASE-MANIFEST.json"
    if not manifest_path.is_file():
        print(f"ERROR: Missing {manifest_path}", file=sys.stderr)
        return 2

    data = json.loads(manifest_path.read_text(encoding="utf-8"))
    if data.get("immutable") is True:
        print("ERROR: Refusing to re-promote an already immutable: true manifest.", file=sys.stderr)
        return 2

    required_artifacts = ["dist/tracker-app.html", "dist-hosted/tracker-app.html", "dist-hosted/index.html"]
    artifacts = data.setdefault("artifacts", {})
    for rel in required_artifacts:
        if rel not in artifacts:
            artifacts[rel] = {}

    missing = []
    for rel_path, meta in artifacts.items():
        fp = repo / rel_path
        if not fp.is_file():
            missing.append(rel_path)
            continue
        meta["bytes"] = fp.stat().st_size
        meta["sha256"] = sha256_file(fp)

    if missing:
        print(f"ERROR: Missing required artifact file(s): {', '.join(missing)}", file=sys.stderr)
        return 2

    png_count = None
    if args.screenshots_dir:
        sdir = Path(args.screenshots_dir)
        if not sdir.is_dir():
            print(f"ERROR: --screenshots-dir does not exist: {sdir}", file=sys.stderr)
            return 2
        png_count = len(list(sdir.glob("*.png")))
        if png_count < args.min_screenshots:
            print(f"ERROR: Only {png_count} PNG screenshots found in {sdir} (minimum required: {args.min_screenshots})", file=sys.stderr)
            return 2

    if args.gate_report:
        gp = Path(args.gate_report)
        if not gp.is_file():
            print(f"ERROR: --gate-report does not exist: {gp}", file=sys.stderr)
            return 2
        gdata = json.loads(gp.read_text(encoding="utf-8"))
        failed_gates = [g.get("gate") for g in gdata.get("gates", []) if g.get("status") != "PASS"]
        if (gdata.get("verdict") != "PASS" and gdata.get("overall") != "PASS") or failed_gates:
            print(f"ERROR: Gate report did not PASS (verdict={gdata.get('verdict')}, overall={gdata.get('overall')}, failed={failed_gates})", file=sys.stderr)
            return 2

    if args.check:
        print(
            f"CHECK PASS: ready to promote {manifest_path} -> {args.release_id} "
            f"(status={args.status}, staging_status={args.staging_status}, critic_verdict={args.critic_verdict}, "
            f"artifacts={len(artifacts)}, screenshots={png_count})"
        )
        return 0

    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    prior_rev = data.get("candidate_revision")
    if prior_rev:
        data["promoted_from_candidate_revision"] = prior_rev
    data["release_id"] = args.release_id
    data["candidate_revision"] = None
    data["candidate"] = None
    data["immutable"] = True
    data["staging_status"] = args.staging_status
    data["status"] = args.status
    data["critic_verdict"] = args.critic_verdict
    if args.critic_report_id:
        data["critic_report_id"] = args.critic_report_id
    data["critic_reference"] = args.critic_ref
    data["deadline_iso"] = None
    data["promoted_at"] = now
    data["finalized_at"] = now
    data["generated_at"] = now
    if png_count is not None:
        data.setdefault("screenshots", {})["count"] = png_count
        data["screenshots_count"] = png_count

    manifest_path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    print(f"Stamped {manifest_path} -> {args.release_id} ({args.status}, immutable=true)")

    if args.package_tarball:
        out_tar = Path(args.package_tarball).resolve()
        size, digest, count = build_tarball(repo, out_tar)
        print(json.dumps({
            "tarball": str(out_tar),
            "bytes": size,
            "sha256": digest,
            "entries": count,
            "in_tree_manifest_status": args.status,
            "in_tree_manifest_immutable": True,
        }, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
