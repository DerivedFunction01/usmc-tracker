#!/usr/bin/env python3
"""Standalone deterministic constraint scanner for USMC EAF Inventory Tracker bundles.

Modularized entrypoint delegating to scripts/scanner/ with zero rule changes.
"""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import sys
import tempfile
from typing import Any
import zipfile

from scanner.common import (
    SCHEMA_VERSION,
    _SECURITY_PATTERNS,
    file_hashes,
    make_finding,
    read_text_safe,
)
from scanner.core_checks import (
    check_a11y_static_html,
    check_ax_and_png_completeness,
    check_bash_script_hygiene,
    check_bundle_size_cap,
    check_checks_json_integrity,
    check_file_sw_prohibition,
    check_frozen_archives,
    check_required_artifacts,
    check_security_and_literals,
    check_structure_hygiene,
    check_zero_network_dist,
    check_zero_sql_boundary,
)
from scanner.corpus_checks import (
    check_corpus_media_mappings,
    check_corpus_m31_iter_naming,
    check_corpus_photo_stand_in,
    check_corpus_variant_weight,
    check_svg_xml_validity,
    check_three_layer_bleed,
    check_zero_ai_no_endpoint,
)


def run_scan(target: Path, label: str | None = None, frozen_dir: Path | None = None) -> dict[str, Any]:
    tmp_dir_obj: tempfile.TemporaryDirectory[str] | None = None
    zip_path: Path | None = None
    zip_meta: dict[str, Any] | None = None
    scan_root = target

    try:
        if target.is_file() and target.suffix.lower() == ".zip":
            zip_path = target
            zip_meta = file_hashes(target)
            tmp_dir_obj = tempfile.TemporaryDirectory(prefix="eaf_scan_")
            scan_root = Path(tmp_dir_obj.name)
            with zipfile.ZipFile(target, "r") as zf:
                bad_member = zf.testzip()
                if bad_member is not None:
                    raise zipfile.BadZipFile(f"Corrupt zip member: {bad_member}")
                zf.extractall(scan_root)

        checks: dict[str, dict[str, Any]] = {}
        all_findings: list[dict[str, Any]] = []

        runners = (
            ("zero_sql_boundary", lambda: check_zero_sql_boundary(scan_root)),
            ("file_sw_prohibition", lambda: check_file_sw_prohibition(scan_root)),
            ("zero_network_dist", lambda: check_zero_network_dist(scan_root)),
            ("bundle_size_cap", lambda: check_bundle_size_cap(zip_path)),
            ("required_artifacts", lambda: check_required_artifacts(scan_root)),
            ("ax_png_completeness", lambda: check_ax_and_png_completeness(scan_root)),
            ("checks_json_integrity", lambda: check_checks_json_integrity(scan_root)),
            ("frozen_archive_protection", lambda: check_frozen_archives(scan_root, frozen_dir)),
            ("a11y_static_html", lambda: check_a11y_static_html(scan_root)),
            ("security_and_literals", lambda: check_security_and_literals(scan_root)),
            ("structure_hygiene", lambda: check_structure_hygiene(scan_root)),
            ("bash_script_hygiene", lambda: check_bash_script_hygiene(scan_root)),
            ("svg_xml_validity", lambda: check_svg_xml_validity(scan_root)),
            ("zero_ai_no_endpoint", lambda: check_zero_ai_no_endpoint(scan_root)),
            ("three_layer_bleed", lambda: check_three_layer_bleed(scan_root)),
            ("corpus_variant_weight", lambda: check_corpus_variant_weight(scan_root)),
            ("corpus_m31_iter_naming", lambda: check_corpus_m31_iter_naming(scan_root)),
            ("corpus_photo_stand_in", lambda: check_corpus_photo_stand_in(scan_root)),
            ("corpus_media_mappings", lambda: check_corpus_media_mappings(scan_root)),
        )

        for cid, fn in runners:
            status, flist, metrics = fn()
            err_n = sum(1 for f in flist if f["severity"] == "error")
            not_n = sum(1 for f in flist if f["severity"] == "notice")
            checks[cid] = {
                "status": status,
                "errors": err_n,
                "notices": not_n,
                "metrics": metrics,
            }
            all_findings.extend(flist)

        total_errors = sum(1 for f in all_findings if f["severity"] == "error")
        total_notices = sum(1 for f in all_findings if f["severity"] == "notice")
        overall = "PASS" if total_errors == 0 else "FAIL"

        return {
            "schema": SCHEMA_VERSION,
            "captured_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "label": label or target.name,
            "target": target.name,
            "target_kind": "zip" if zip_path is not None else "directory",
            "archive_hashes": zip_meta,
            "overall": overall,
            "summary": {
                "checks_total": len(checks),
                "checks_passed": sum(1 for c in checks.values() if c["status"] == "PASS"),
                "checks_failed": sum(1 for c in checks.values() if c["status"] == "FAIL"),
                "errors": total_errors,
                "notices": total_notices,
            },
            "checks": checks,
            "findings": all_findings,
        }
    finally:
        if tmp_dir_obj is not None:
            tmp_dir_obj.cleanup()


def run_self_check() -> dict[str, Any]:
    self_path = Path(__file__).resolve()
    status, flist, metrics = check_bash_script_hygiene(self_path.parent, single_file=self_path)
    sec_status, sec_findings = "PASS", []
    txt = read_text_safe(self_path) or ""
    for lineno, line in enumerate(txt.splitlines(), start=1):
        if "re.compile(" in line or "re.search(" in line or line.strip().startswith("#"):
            continue
        for rule_name, pat in _SECURITY_PATTERNS:
            if pat.search(line):
                sec_findings.append(make_finding("self_security", rule_name, "error", self_path.name, f"Self-check flagged {rule_name}.", lineno))
    if sec_findings:
        sec_status = "FAIL"
    all_findings = flist + sec_findings
    errors = sum(1 for f in all_findings if f["severity"] == "error")
    return {
        "schema": SCHEMA_VERSION,
        "mode": "self-check",
        "captured_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "target": self_path.name,
        "overall": "PASS" if errors == 0 else "FAIL",
        "checks": {
            "bash_script_hygiene": {"status": status, "metrics": metrics},
            "security_baseline": {"status": sec_status},
        },
        "errors": errors,
        "notices": sum(1 for f in all_findings if f["severity"] == "notice"),
        "findings": all_findings,
    }


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    p = argparse.ArgumentParser(description="Deterministic EAF Inventory Tracker constraint scanner.")
    p.add_argument("--target", default=None, help="Path to unpacked lane directory or .zip bundle.")
    p.add_argument("--label", default=None, help="Human-readable label for the scanned bundle.")
    p.add_argument("--frozen-dir", default=None, help="Optional directory containing frozen baseline zips to verify checksums.")
    p.add_argument("--out-json", default=None, help="Optional output path for structured JSON report.")
    p.add_argument("--self-check", action="store_true", help="Verify scan_eaf_constraints.py itself against hygiene rules.")
    return p.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    if args.self_check:
        report = run_self_check()
    elif args.target:
        target = Path(args.target)
        if not target.exists():
            print(f"ERROR: target not found: {target}", file=sys.stderr)
            return 2
        frozen_dir = Path(args.frozen_dir) if args.frozen_dir else None
        report = run_scan(target, label=args.label, frozen_dir=frozen_dir)
    else:
        print("ERROR: provide --target or --self-check", file=sys.stderr)
        return 2

    text = json.dumps(report, indent=2) + "\n"
    if args.out_json:
        out_path = Path(args.out_json)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(text, encoding="utf-8")

    overall = report["overall"]
    s = report.get("summary", {})
    print(f"[{overall}] {report['target']} | errors={s.get('errors', report.get('errors', 0))} notices={s.get('notices', report.get('notices', 0))}")
    return 0 if overall == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
