#!/usr/bin/env python3
"""Promote a candidate RELEASE-MANIFEST.json to FINALIZED_PASS before packaging final tarballs (DV-034 cure)."""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import sys


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def main() -> int:
    parser = argparse.ArgumentParser(description="Promote candidate RELEASE-MANIFEST.json to FINALIZED_PASS")
    parser.add_argument("--repo", default=".", help="Path to repo root")
    parser.add_argument("--release-id", required=True, help="Final release ID (no -candidate suffix)")
    parser.add_argument("--critic-ref", required=True, help="Independent blind critic Drive file ID or filename")
    parser.add_argument("--screenshots-dir", required=True, help="Required path to screenshots/ directory to verify & count PNGs")
    parser.add_argument("--min-screenshots", type=int, default=32, help="Minimum required PNG screenshots (default: 32)")
    parser.add_argument("--gate-report", default=None, help="Optional path to unified-gate-report.json to verify PASS status")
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
            artifacts[rel] = {"target": "hosted-web" if "hosted" in rel else "offline-file"}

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

    if args.screenshots_dir:
        sdir = Path(args.screenshots_dir)
        if not sdir.is_dir():
            print(f"ERROR: --screenshots-dir does not exist: {sdir}", file=sys.stderr)
            return 2
        png_count = len(list(sdir.glob("*.png")))
        if png_count < args.min_screenshots:
            print(f"ERROR: Only {png_count} PNG screenshots found in {sdir} (minimum required: {args.min_screenshots})", file=sys.stderr)
            return 2
        data.setdefault("screenshots", {})["count"] = png_count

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

    data["release_id"] = args.release_id
    data["candidate_revision"] = None
    data["immutable"] = True
    data["staging_status"] = "final"
    data["status"] = "FINALIZED_PASS"
    data["verdict"] = f"FINALIZED_PASS (promoted after independent blind critic: {args.critic_ref})"
    data["promoted_at"] = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    data["generated_at"] = data["promoted_at"]

    manifest_path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    print(f"Promoted {manifest_path} -> {args.release_id} (FINALIZED_PASS, immutable=true)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
