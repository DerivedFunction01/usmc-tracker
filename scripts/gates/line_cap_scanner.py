#!/usr/bin/env python3
"""Strict, zero-exception file line-cap scanner for Unified Tracker."""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import sys
from typing import Any


SCANNED_EXTENSIONS: tuple[str, ...] = (
    ".css",
    ".ts",
    ".tsx",
    ".js",
    ".mjs",
    ".py",
    ".sql",
    ".md",
    ".txt",
    ".json",
)

SKIP_DIRS: frozenset[str] = frozenset({
    "node_modules",
    ".git",
    "__pycache__",
    "dist",
    "dist-hosted",
})

# Explicitly named immutable raw data / lockfile fixtures only.
# NO exceptions for CSS, TS/TSX, JS/MJS, Python, SQL, Markdown, or TXT.
EXPLICIT_IMMUTABLE_DATA_EXCLUSIONS: frozenset[str] = frozenset({
    "package-lock.json",
    "packs/*/inventory_seed.json",
    "packs/*/work_packages.json",
    "packs/*/data/spatial-overlay.json",
    "packs/*/data/media-mappings.json",
})


def read_cb0_line_caps(repo_root: Path) -> tuple[int, int, str]:
    """Read the line-cap constants from tools/gate/scanners/data/line-cap.json."""
    contract = repo_root / "tools" / "gate" / "scanners" / "data" / "line-cap.json"
    max_lines = 800
    creep_lines = 700
    source = "default-cb0-fallback"
    if contract.is_file():
        try:
            data = json.loads(contract.read_text(encoding="utf-8"))
            if isinstance(data.get("max_lines"), int):
                max_lines = int(data["max_lines"])
            if isinstance(data.get("creep_lines"), int):
                creep_lines = int(data["creep_lines"])
            source = "tools/gate/scanners/data/line-cap.json"
        except (OSError, json.JSONDecodeError):
            pass
    return max_lines, creep_lines, source


def scan_line_caps(repo_root: Path, label: str = "") -> dict[str, Any]:
    max_lines, creep_lines, threshold_source = read_cb0_line_caps(repo_root)
    violations: list[dict[str, Any]] = []
    creep_notices: list[dict[str, Any]] = []
    excluded_seen: list[dict[str, Any]] = []
    scanned_count = 0

    for p in sorted(repo_root.rglob("*")):
        if not p.is_file():
            continue
        rel_parts = p.relative_to(repo_root).parts
        if any(part in SKIP_DIRS for part in rel_parts):
            continue
        if len(rel_parts) >= 2 and rel_parts[0] == "server" and rel_parts[1] == "dist":
            continue
        if p.suffix.lower() not in SCANNED_EXTENSIONS:
            continue

        rel = p.relative_to(repo_root).as_posix()
        try:
            nlines = len(p.read_text(encoding="utf-8", errors="replace").splitlines())
        except Exception as exc:
            violations.append({
                "path": rel,
                "lines": -1,
                "cap": max_lines,
                "over_by": 0,
                "reason": f"unreadable file: {exc}",
            })
            continue

        if rel in EXPLICIT_IMMUTABLE_DATA_EXCLUSIONS:
            excluded_seen.append({
                "path": rel,
                "lines": nlines,
                "reason": "explicitly named immutable raw data/lockfile fixture",
            })
            continue

        scanned_count += 1
        if nlines > max_lines:
            violations.append({
                "path": rel,
                "lines": nlines,
                "cap": max_lines,
                "over_by": nlines - max_lines,
                "extension": p.suffix.lower(),
            })
        elif nlines >= creep_lines:
            creep_notices.append({
                "path": rel,
                "lines": nlines,
                "creep_band": f"{creep_lines}-{max_lines}",
            })

    violations.sort(key=lambda item: (-item["lines"], item["path"]))
    creep_notices.sort(key=lambda item: (-item["lines"], item["path"]))

    return {
        "schema": "tracker-strict-line-cap-v1",
        "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "label": label or repo_root.name,
        "target": str(repo_root),
        "threshold_source": threshold_source,
        "file_max_lines": max_lines,
        "file_creep_lines": creep_lines,
        "scanned_extensions": list(SCANNED_EXTENSIONS),
        "verdict": "PASS" if not violations else "FAIL",
        "summary": {
            "files_scanned": scanned_count,
            "violations": len(violations),
            "creep_notices": len(creep_notices),
            "excluded_immutable_fixtures": len(excluded_seen),
        },
        "violations": violations,
        "creep_notices": creep_notices,
        "excluded_immutable_fixtures": excluded_seen,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Strict zero-exception file line-cap scanner")
    parser.add_argument("target_pos", nargs="?", default=None, help="Optional positional target repo root")
    parser.add_argument("--target", default=None, help="Target repo root directory")
    parser.add_argument("--label", default="", help="Optional report label")
    parser.add_argument("--out-json", default="", help="Optional JSON report output path")
    args = parser.parse_args()
    if args.target_pos and args.target and Path(args.target_pos).resolve() != Path(args.target).resolve():
        parser.error('Conflicting positional target and --target')
    args.target = args.target or args.target_pos or '.'

    target = Path(args.target).resolve()
    if not target.is_dir():
        print(f"ERROR: Target directory not found: {target}", file=sys.stderr)
        return 2

    report = scan_line_caps(target, label=args.label)
    if args.out_json:
        out_path = Path(args.out_json)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")

    s = report["summary"]
    print(
        f"[{report['verdict']}] line-cap scan ({report['label']}) | "
        f"cap={report['file_max_lines']} (from {report['threshold_source']}) | "
        f"scanned={s['files_scanned']} violations={s['violations']} "
        f"creep={s['creep_notices']} excluded_fixtures={s['excluded_immutable_fixtures']}"
    )
    for v in report["violations"]:
        print(f"  [VIOLATION] {v['path']}: {v['lines']} lines (cap {v['cap']}, +{v['over_by']})")
    return 0 if report["verdict"] == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
