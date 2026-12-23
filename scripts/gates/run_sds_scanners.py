#!/usr/bin/env python3
"""Runner for all 30 ported policy scanners (strict exit 1 on errors)."""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import sys
from typing import Any

BUNDLE_DIR = Path(__file__).resolve().parent / "sds_bundle"
if str(BUNDLE_DIR) not in sys.path:
    sys.path.insert(0, str(BUNDLE_DIR))

from backend.foundation.scanners.base import SEVERITY_ERROR, SEVERITY_NOTICE  # noqa: E402
from backend.foundation.scanners.registry import ALL_SCANNERS  # noqa: E402


def run_all(target: Path, label: str = "") -> dict[str, Any]:
    scanners_out: dict[str, dict[str, Any]] = {}
    all_findings: list[dict[str, Any]] = []

    for scanner in ALL_SCANNERS:
        try:
            raw_findings = scanner.run(target)
            findings = [f for f in raw_findings if not str(f.path).replace("\\", "/").startswith("scripts/gates/sds_bundle/")]
        except Exception as exc:
            scanners_out[scanner.name] = {
                "status": "FAIL",
                "errors": 1,
                "notices": 0,
                "description": scanner.description,
                "exception": str(exc),
            }
            all_findings.append({
                "scanner": scanner.name,
                "rule": f"{scanner.name}/runtime-error",
                "path": ".",
                "line": None,
                "message": f"Scanner raised exception: {exc}",
                "severity": SEVERITY_ERROR,
            })
            continue

        err_n = sum(1 for f in findings if f.severity == SEVERITY_ERROR)
        notice_n = sum(1 for f in findings if f.severity == SEVERITY_NOTICE)
        scanners_out[scanner.name] = {
            "status": "PASS" if err_n == 0 else "FAIL",
            "errors": err_n,
            "notices": notice_n,
            "description": scanner.description,
        }
        for f in findings:
            all_findings.append({
                "scanner": f.scanner,
                "rule": f.rule,
                "path": f.path,
                "line": f.line,
                "message": f.message,
                "severity": f.severity,
            })

    total_errors = sum(1 for f in all_findings if f["severity"] == SEVERITY_ERROR)
    total_notices = sum(1 for f in all_findings if f["severity"] == SEVERITY_NOTICE)
    passed_count = sum(1 for v in scanners_out.values() if v["status"] == "PASS")
    failed_scanners = [k for k, v in scanners_out.items() if v["status"] != "PASS"]

    return {
        "schema": "tracker-sds-scanners-v1",
        "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "label": label or target.name,
        "target": str(target),
        "verdict": "PASS" if total_errors == 0 else "FAIL",
        "summary": {
            "scanners_total": len(ALL_SCANNERS),
            "scanners_passed": passed_count,
            "scanners_failed": len(failed_scanners),
            "failed_scanners": failed_scanners,
            "errors": total_errors,
            "notices": total_notices,
        },
        "scanners": scanners_out,
        "findings": all_findings,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Run all 30 ported spec-driven-starter scanners")
    parser.add_argument("target_pos", nargs="?", default=None, help="Optional positional target repo root")
    parser.add_argument("--target", default=None, help="Target repository root")
    parser.add_argument("--label", default="", help="Optional report label")
    parser.add_argument("--out-json", default="", help="Optional JSON report path")
    args = parser.parse_args()
    if args.target_pos and args.target and Path(args.target_pos).resolve() != Path(args.target).resolve():
        parser.error('Conflicting positional target and --target')
    args.target = args.target or args.target_pos or '.'

    target = Path(args.target).resolve()
    if not target.is_dir():
        print(f"ERROR: Target directory not found: {target}", file=sys.stderr)
        return 2

    report = run_all(target, label=args.label)
    if args.out_json:
        out_path = Path(args.out_json)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")

    s = report["summary"]
    print(
        f"[{report['verdict']}] sds_scanners ({report['label']}) | "
        f"{s['scanners_passed']}/{s['scanners_total']} PASS | "
        f"errors={s['errors']} notices={s['notices']}"
    )
    for name in s["failed_scanners"]:
        info = report["scanners"][name]
        print(f"  [FAIL] {name}: errors={info['errors']} notices={info['notices']}")
    return 0 if report["verdict"] == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
