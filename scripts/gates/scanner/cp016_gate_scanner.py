#!/usr/bin/env python3
"""Standalone strict CP016+ automated gate scanner extending the CB-0 constraint scanner pattern."""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import sys
from typing import Any
import zipfile

from release_integrity_checks import (
    check_manifest_version_matches_release,
    check_offline_artifact_no_drive_urls,
)
from scanner_extensions import (
    check_backend_db_security,
    check_cross_pack_leakage,
    check_harness_exit_integrity,
    check_schema_sql_contract,
    check_ui_copy_and_raw_enums,
    check_wildcard_postmessage,
    scan_xlsx_for_cross_pack_leaks,
)

SCHEMA_VERSION = "tracker-cp016-static-gate-v1.1"


def run_scan(target: Path, label: str | None = None) -> dict[str, Any]:
    checks: dict[str, dict[str, Any]] = {}
    all_findings: list[dict[str, Any]] = []

    runners = (
        ("cross_pack_leakage", lambda: check_cross_pack_leakage(target)),
        ("schema_sql_contract", lambda: check_schema_sql_contract(target)),
        ("ui_copy_raw_enum", lambda: check_ui_copy_and_raw_enums(target)),
        ("harness_exit_integrity", lambda: check_harness_exit_integrity(target)),
        ("backend_db_security", lambda: check_backend_db_security(target)),
        ("security_postmessage", lambda: check_wildcard_postmessage(target)),
        ("offline_artifact_no_drive_urls", lambda: check_offline_artifact_no_drive_urls(target)),
        ("manifest_version_matches_release", lambda: check_manifest_version_matches_release(target)),
    )

    for cid, fn in runners:
        status, flist, metrics = fn()
        err_n = sum(1 for f in flist if f["severity"] == "error")
        checks[cid] = {
            "status": status,
            "errors": err_n,
            "metrics": metrics,
        }
        all_findings.extend(flist)

    total_errors = sum(1 for f in all_findings if f["severity"] == "error")
    overall = "PASS" if total_errors == 0 else "FAIL"

    return {
        "schema": SCHEMA_VERSION,
        "captured_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "label": label or target.name,
        "target": str(target),
        "overall": overall,
        "strict_mode": True,
        "suppressions_allowed": False,
        "summary": {
            "checks_total": len(checks),
            "checks_passed": sum(1 for c in checks.values() if c["status"] == "PASS"),
            "checks_failed": sum(1 for c in checks.values() if c["status"] == "FAIL"),
            "errors": total_errors,
        },
        "checks": checks,
        "findings": all_findings,
    }


def run_self_check() -> dict[str, Any]:
    import tempfile

    with tempfile.TemporaryDirectory(prefix="cp016_self_") as td:
        root = Path(td)
        (root / "db" / "migrations").mkdir(parents=True)
        (root / "tools").mkdir(parents=True)
        (root / "scripts").mkdir(parents=True)
        (root / "api").mkdir(parents=True)
        (root / "server" / "src").mkdir(parents=True)
        (root / "src" / "themes" / "demo").mkdir(parents=True)

        (root / "tools" / "roundtrip-fixture.mjs").write_text(
            "CREATE TABLE shortfalls (id TEXT, shortfall_class TEXT);\n"
            "CREATE TABLE items (id TEXT, qty_on_hand_num REAL);\n",
            encoding="utf-8",
        )
        (root / "src" / "themes" / "demo" / "Bad.tsx").write_text(
            'import x from "../../../packs/alpha/assets/x.json";\n'
            'const q = "SELECT COALESCE(class, \'x\') FROM shortfalls";\n'
            'const q2 = "SELECT i.qty_required_raw FROM items i";\n'
            'window.postMessage({ ok: true }, "*");\n'
            'export const Bad = ({t}: any) => <div><span>{t.owner_role}</span><span>MECH_LEAD</span><span>Not set</span><span>DEMO-EQ-1</span></div>;\n',
            encoding="utf-8",
        )
        (root / "scripts" / "verify-dual-target.mjs").write_text(
            'const lintArgs = ["eslint.js", "src", "tools", "-f", "json"];\n'
            'try { execFileSync("python3", ["scripts/scan_pack_constraints.py"]); } catch { }\n',
            encoding="utf-8",
        )
        (root / "api" / "index.ts").write_text(
            'if (process.env.NODE_ENV !== "production") { s = new FileStateStore(join(tmpdir(), "a.json")); } else { s = new FileStateStore(join(tmpdir(), "a.json")); }\n',
            encoding="utf-8",
        )
        (root / "scripts" / "migrate.mjs").write_text(
            'const sqlPath = join(ROOT, "db", "migrations", "001_init.sql");\n',
            encoding="utf-8",
        )
        (root / "db" / "migrations" / "003_namp_tcp.sql").write_text(
            "CHECK (jsonb_array_length(bunos_sernos_searched) >= 0)\n"
            "mtr_id TEXT NOT NULL REFERENCES missing_tool_reports(mtr_id)\n",
            encoding="utf-8",
        )
        (root / "server" / "src" / "pgStore.ts").write_text(
            "AND ($7::text IS NULL OR base_hash = $7)\n",
            encoding="utf-8",
        )
        (root / "server" / "src" / "router.ts").write_text(
            'const hold_type = x as TriageHoldRecord["hold_type"];\n'
            'sendJson(res, 500, { error: message });\n',
            encoding="utf-8",
        )
        (root / "server" / "src" / "packRegistry.ts").write_text(
            'export function resolvePackId() { return process.env.DEFAULT_PACK_ID ?? "beta"; }\n',
            encoding="utf-8",
        )
        res = run_scan(root, label="self-check-negative")
        caught = {c for c, v in res["checks"].items() if v["status"] == "FAIL"}
        expected = {
            "cross_pack_leakage",
            "schema_sql_contract",
            "ui_copy_raw_enum",
            "harness_exit_integrity",
            "backend_db_security",
            "security_postmessage",
        }
        # Also self-test .xlsx XML leak scanner
        bad_xlsx = root / "bad-mt.xlsx"
        with zipfile.ZipFile(bad_xlsx, "w") as zf:
            zf.writestr("xl/worksheets/sheet1.xml", "<worksheet><t>Tool Room</t></worksheet>")
        x_status, x_findings = scan_xlsx_for_cross_pack_leaks(bad_xlsx)
        ok = caught == expected and res["overall"] == "FAIL" and x_status == "FAIL"
        return {
            "schema": SCHEMA_VERSION,
            "mode": "self-check",
            "captured_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "overall": "PASS" if ok else "FAIL",
            "expected_failures": sorted(expected),
            "observed_failures": sorted(caught),
            "xlsx_negative_test": x_status,
            "errors_caught": res["summary"]["errors"] + len(x_findings),
        }


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    p = argparse.ArgumentParser(description="Strict CP016+ static gate scanner (zero suppressions).")
    p.add_argument("--target", default=None, help="Path to unpacked repository root.")
    p.add_argument("--scan-xlsx", default=None, help="Path to an exported .xlsx file to inspect XML for cross-pack leaks.")
    p.add_argument("--label", default=None, help="Human-readable label for scanned target.")
    p.add_argument("--out-json", default=None, help="Optional JSON report output path.")
    p.add_argument("--self-check", action="store_true", help="Run negative self-test verifying all 6 static gates + .xlsx check fail red on known bad fixtures.")
    return p.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    if args.self_check:
        report = run_self_check()
    elif args.scan_xlsx:
        xpath = Path(args.scan_xlsx)
        if not xpath.exists():
            print(f"ERROR: xlsx not found: {xpath}", file=sys.stderr)
            return 2
        status, flist = scan_xlsx_for_cross_pack_leaks(xpath)
        report = {
            "schema": SCHEMA_VERSION,
            "captured_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "mode": "xlsx-xml-leak-scan",
            "target": str(xpath),
            "overall": status,
            "errors": len(flist),
            "findings": flist,
        }
    elif args.target:
        target = Path(args.target)
        if not target.exists():
            print(f"ERROR: target not found: {target}", file=sys.stderr)
            return 2
        report = run_scan(target, label=args.label)
    else:
        print("ERROR: provide --target, --scan-xlsx, or --self-check", file=sys.stderr)
        return 2

    text = json.dumps(report, indent=2) + "\n"
    if args.out_json:
        out_path = Path(args.out_json)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(text, encoding="utf-8")

    overall = report["overall"]
    if args.self_check:
        print(
            f"[SELF-CHECK {overall}] caught={report['observed_failures']} "
            f"xlsx_negative_test={report['xlsx_negative_test']} errors_caught={report['errors_caught']}"
        )
        return 0 if overall == "PASS" else 1
    if args.scan_xlsx:
        print(f"[{overall}] xlsx={report['target']} | errors={report['errors']}")
        return 0 if overall == "PASS" else 1

    s = report["summary"]
    print(f"[{overall}] {report['label']} | checks={s['checks_passed']}/{s['checks_total']} PASS | errors={s['errors']}")
    for cid, meta in report["checks"].items():
        print(f"  - {cid}: {meta['status']} (errors={meta['errors']})")
    return 0 if overall == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
