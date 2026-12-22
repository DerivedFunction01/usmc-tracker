#!/usr/bin/env python3
"""Promote a candidate RELEASE-MANIFEST.json to FINALIZED_IMMUTABLE and optionally
repackage the release tarball with the stamped manifest inside the archive (DV-034 cure).

Supports standalone `--check` immutability and SHA-256 parity inspection without requiring
promotion-only flags (--release-id, --critic-ref).
"""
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


def verify_tarball_parity(manifest_path: Path, tar_path: Path) -> tuple[bool, str]:
    if not tar_path.is_file():
        return False, f"Missing tarball: {tar_path}"
    disk_sha = sha256_file(manifest_path)
    with tarfile.open(tar_path, "r:gz") as tf:
        try:
            member = tf.extractfile("RELEASE-MANIFEST.json")
        except KeyError:
            return False, f"RELEASE-MANIFEST.json missing inside tarball: {tar_path}"
        if member is None:
            return False, f"RELEASE-MANIFEST.json unreadable inside tarball: {tar_path}"
        tar_sha = hashlib.sha256(member.read()).hexdigest()
    if disk_sha != tar_sha:
        return False, f"SHA-256 mismatch: disk={disk_sha} vs tarball={tar_sha}"
    return True, f"SHA-256 parity OK ({disk_sha})"


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Promote candidate RELEASE-MANIFEST.json to FINALIZED_IMMUTABLE and optionally stamp a release tarball."
    )
    parser.add_argument("--repo", default=".", help="Path to repo root")
    parser.add_argument("--release-id", default=None, help="Final release ID (required for promotion; optional with --check)")
    parser.add_argument("--critic-ref", default=None, help="Independent critic Drive file ID or filename (required for promotion; optional with --check)")
    parser.add_argument("--critic-verdict", default="PASS_WITH_P2_NOTES", help="Critic verdict label (default: PASS_WITH_P2_NOTES)")
    parser.add_argument("--critic-report-id", default=None, help="Optional Drive file ID for critic report")
    parser.add_argument("--parent-candidate", default=None, help="Optional Drive folder ID for parent candidate release")
    parser.add_argument("--status", default="FINALIZED_IMMUTABLE", help="Manifest status (default: FINALIZED_IMMUTABLE)")
    parser.add_argument("--staging-status", default="finalized", help="Manifest staging_status (default: finalized)")
    parser.add_argument("--screenshots-dir", default=None, help="Optional path to screenshots/ directory to verify & count PNGs")
    parser.add_argument("--min-screenshots", type=int, default=32, help="Minimum required PNG screenshots (default: 32)")
    parser.add_argument("--gate-report", default=None, help="Optional path to unified-gate-report.json to verify PASS status")
    parser.add_argument("--package-tarball", default=None, help="Output .tar.gz path to package (or inspect parity with --check)")
    parser.add_argument("--check", action="store_true", help="Standalone read-only immutability and SHA-256 parity check without modifying files")
    args = parser.parse_args()

    repo = Path(args.repo).resolve()
    manifest_path = repo / "RELEASE-MANIFEST.json"
    if not manifest_path.is_file():
        print(f"ERROR: Missing {manifest_path}", file=sys.stderr)
        return 2

    data = json.loads(manifest_path.read_text(encoding="utf-8"))
    is_immutable = data.get("immutable") is True

    # DA-CP21F-01: Standalone --check mode works without --release-id / --critic-ref
    if args.check and not args.release_id and not args.critic_ref:
        artifacts = data.get("artifacts", {})
        bad_artifacts = []
        for rel_path, meta in artifacts.items():
            fp = repo / rel_path
            if not fp.is_file():
                bad_artifacts.append(f"missing:{rel_path}")
            elif meta.get("sha256") and sha256_file(fp) != meta.get("sha256"):
                bad_artifacts.append(f"sha_mismatch:{rel_path}")
        if bad_artifacts:
            print(f"CHECK FAIL: artifact mismatch(es): {', '.join(bad_artifacts)}", file=sys.stderr)
            return 2
        tar_msg = ""
        if args.package_tarball:
            ok, msg = verify_tarball_parity(manifest_path, Path(args.package_tarball).resolve())
            if not ok:
                print(f"CHECK FAIL: {msg}", file=sys.stderr)
                return 2
            tar_msg = f", {msg}"
        state_label = "IMMUTABLE (re-promotion refused)" if is_immutable else "MUTABLE_CANDIDATE (eligible for promotion)"
        print(
            f"CHECK PASS: {manifest_path.name} release_id={data.get('release_id')} "
            f"status={data.get('status')} state={state_label} artifacts={len(artifacts)}{tar_msg}"
        )
        return 0

    if not args.release_id or not args.critic_ref:
        print("ERROR: --release-id and --critic-ref are required when promoting (omit both for standalone --check).", file=sys.stderr)
        return 2

    if "candidate" in args.release_id.lower():
        print(f"ERROR: --release-id must not contain 'candidate': {args.release_id}", file=sys.stderr)
        return 2

    if is_immutable:
        print(
            f"ERROR: Refusing to re-promote immutable release {data.get('release_id')} "
            f"(immutable: true, status: {data.get('status')}).",
            file=sys.stderr,
        )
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
    if args.parent_candidate is not None:
        data["parent_candidate"] = args.parent_candidate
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
