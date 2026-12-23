#!/usr/bin/env python3
"""Unified parallel gate runner for Unified Tracker."""

from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
import json
from pathlib import Path
import subprocess
import sys
import time
from typing import Any


SCRIPT_DIR = Path(__file__).resolve().parent
REPO_SCRIPTS_DIR = SCRIPT_DIR.parent


def _parse_json_safe(path: Path) -> dict[str, Any] | None:
    try:
        if path.is_file():
            data = json.loads(path.read_text(encoding="utf-8"))
            if isinstance(data, dict):
                return data
    except Exception:
        pass
    return None


def _run_subprocess(cmd: list[str], cwd: Path, timeout_s: int = 300) -> tuple[int, str, str, float]:
    t0 = time.monotonic()
    try:
        proc = subprocess.run(
            cmd,
            cwd=str(cwd),
            capture_output=True,
            text=True,
            timeout=timeout_s,
            check=False,
        )
        return proc.returncode, proc.stdout, proc.stderr, time.monotonic() - t0
    except subprocess.TimeoutExpired as exc:
        out = exc.stdout.decode("utf-8", errors="replace") if isinstance(exc.stdout, bytes) else (exc.stdout or "")
        err = exc.stderr.decode("utf-8", errors="replace") if isinstance(exc.stderr, bytes) else (exc.stderr or "")
        return 124, out, f"TIMEOUT after {timeout_s}s\n{err}", time.monotonic() - t0
    except FileNotFoundError as exc:
        return 127, "", f"Executable not found: {exc}", time.monotonic() - t0


def _summarize_cb0(report: dict[str, Any] | None) -> str:
    if not report:
        return "no report"
    s = report.get("summary", {})
    return f"{s.get('checks_passed', '?')}/{s.get('checks_total', '?')} checks PASS, errors={s.get('errors', '?')}"


def _summarize_cp016(report: dict[str, Any] | None) -> str:
    if not report:
        return "no report"
    s = report.get("summary", {})
    if "checks_passed" in s:
        return f"{s.get('checks_passed', '?')}/{s.get('checks_total', '?')} checks PASS, errors={s.get('errors', '?')}"
    checks = report.get("checks", {})
    passed = sum(1 for v in checks.values() if isinstance(v, dict) and v.get("status") == "PASS")
    errs = sum(int(v.get("errors", 0)) for v in checks.values() if isinstance(v, dict))
    return f"{passed}/{len(checks)} checks PASS, errors={errs}"


def _summarize_anti_slop_static(report: dict[str, Any] | None) -> str:
    if not report:
        return "no report"
    verdict = report.get("verdict", "?")
    violations = report.get("violations")
    if isinstance(violations, list):
        return f"{verdict}, violations={len(violations)}"
    findings = report.get("findings")
    if isinstance(findings, list):
        return f"{verdict}, findings={len(findings)}"
    s = report.get("summary", {})
    return f"{verdict}, errors={s.get('errors', s.get('violation_count', '?'))}"


def _summarize_playwright(report: dict[str, Any] | None) -> str:
    if not report:
        return "no report"
    verdict = report.get("overall") or report.get("verdict") or report.get("status") or "?"
    s = report.get("summary", {})
    if s:
        passed = s.get("legs_passed", s.get("passed", "?"))
        total = s.get("legs_total", "?")
        failed = s.get("legs_failed", s.get("failed", s.get("errors", "?")))
        perr = s.get("page_errors", 0)
        cerr = s.get("console_errors", 0)
        return f"{verdict}, legs={passed}/{total} (fail={failed}), page_err={perr}, console_err={cerr}"
    return f"{verdict}"


def _summarize_anti_slop_dom(report: dict[str, Any] | None) -> str:
    if not report:
        return "no report"
    verdict = report.get("overall") or report.get("verdict") or "?"
    results = report.get("results")
    if isinstance(results, list) and results:
        parts = []
        for r in results:
            if not isinstance(r, dict):
                continue
            name = r.get("label") or r.get("viewport") or r.get("profile") or "run"
            checks = r.get("checks")
            if isinstance(checks, dict):
                passed = sum(1 for v in checks.values() if v is True or (isinstance(v, dict) and v.get("ok") is True) or (isinstance(v, dict) and v.get("pass") is True))
                parts.append(f"{name}={passed}/{len(checks)}")
            elif isinstance(checks, list):
                passed = sum(1 for v in checks if isinstance(v, dict) and (v.get("ok") is True or v.get("pass") is True or v.get("status") == "PASS"))
                parts.append(f"{name}={passed}/{len(checks)}")
            else:
                parts.append(f"{name}={r.get('status') or r.get('overall') or ('PASS' if r.get('pass') else 'FAIL')}")
        if parts:
            return f"{verdict}, " + ", ".join(parts)
    violations = report.get("violations")
    if isinstance(violations, list):
        return f"{verdict}, violations={len(violations)}"
    return f"{verdict}"


def run_cb0(target: Path, label: str, out_dir: Path) -> dict[str, Any]:
    report_path = out_dir / "cb0-report.json"
    scanner = target / "scripts" / "scan_pack_constraints.py"
    if not scanner.is_file():
        scanner = REPO_SCRIPTS_DIR / "scan_pack_constraints.py"
    cmd = [
        sys.executable,
        str(scanner),
        "--target",
        str(target),
        "--label",
        label,
        "--out-json",
        str(report_path),
    ]
    rc, out, err, dur = _run_subprocess(cmd, target)
    report = _parse_json_safe(report_path)
    return {
        "gate": "cb0_constraints",
        "kind": "static",
        "status": "PASS" if rc == 0 else "FAIL",
        "exit_code": rc,
        "duration_s": round(dur, 3),
        "report_path": str(report_path) if report_path.exists() else None,
        "summary": _summarize_cb0(report) if report else (err.strip().splitlines()[-1] if err.strip() else f"exit {rc}"),
        "stdout_tail": out[-800:],
        "stderr_tail": err[-800:],
    }


def run_cp016_static(target: Path, label: str, out_dir: Path) -> dict[str, Any]:
    report_path = out_dir / "cp016-static-report.json"
    scanner = SCRIPT_DIR / "scanner" / "cp016_gate_scanner.py"
    cmd = [
        sys.executable,
        str(scanner),
        "--target",
        str(target),
        "--label",
        label,
        "--out-json",
        str(report_path),
    ]
    rc, out, err, dur = _run_subprocess(cmd, target)
    report = _parse_json_safe(report_path)
    return {
        "gate": "cp016_static",
        "kind": "static",
        "status": "PASS" if rc == 0 else "FAIL",
        "exit_code": rc,
        "duration_s": round(dur, 3),
        "report_path": str(report_path) if report_path.exists() else None,
        "summary": _summarize_cp016(report) if report else (err.strip().splitlines()[-1] if err.strip() else f"exit {rc}"),
        "stdout_tail": out[-800:],
        "stderr_tail": err[-800:],
    }


def run_anti_slop_static(target: Path, _label: str, out_dir: Path) -> dict[str, Any]:
    report_path = out_dir / "anti-slop-static-report.json"
    scanner = SCRIPT_DIR / "anti_slop_static_scan.py"
    contract = SCRIPT_DIR / "tokens.contract.json"
    cmd = [
        sys.executable,
        str(scanner),
        str(target),
        "--contract",
        str(contract),
        "--json",
        str(report_path),
    ]
    rc, out, err, dur = _run_subprocess(cmd, target)
    report = _parse_json_safe(report_path)
    return {
        "gate": "anti_slop_static",
        "kind": "static",
        "status": "PASS" if rc == 0 else "FAIL",
        "exit_code": rc,
        "duration_s": round(dur, 3),
        "report_path": str(report_path) if report_path.exists() else None,
        "summary": _summarize_anti_slop_static(report) if report else (err.strip().splitlines()[-1] if err.strip() else f"exit {rc}"),
        "stdout_tail": out[-800:],
        "stderr_tail": err[-800:],
    }


def run_playwright_loaded(target: Path, _label: str, out_dir: Path) -> dict[str, Any]:
    t0 = time.monotonic()
    fixtures_dir = out_dir / "fixtures"
    pw_out_dir = out_dir / "playwright"
    fixtures_dir.mkdir(parents=True, exist_ok=True)
    pw_out_dir.mkdir(parents=True, exist_ok=True)

    html_path = target / "dist" / "tracker-app.html"
    if not html_path.is_file():
        return {
            "gate": "playwright_loaded_gate",
            "kind": "playwright",
            "status": "FAIL",
            "exit_code": 2,
            "duration_s": round(time.monotonic() - t0, 3),
            "report_path": None,
            "summary": f"missing HTML bundle: {html_path}",
            "stdout_tail": "",
            "stderr_tail": "",
        }

    # Step A: build fixtures for target repo
    build_fx = SCRIPT_DIR / "e2e" / "build_fixtures.py"
    fx_rc, fx_out, fx_err, _ = _run_subprocess(
        [sys.executable, str(build_fx), "--repo", str(target), "--out-dir", str(fixtures_dir)],
        target,
        timeout_s=120,
    )
    if fx_rc != 0:
        return {
            "gate": "playwright_loaded_gate",
            "kind": "playwright",
            "status": "FAIL",
            "exit_code": fx_rc,
            "duration_s": round(time.monotonic() - t0, 3),
            "report_path": None,
            "summary": f"build_fixtures failed (exit {fx_rc})",
            "stdout_tail": fx_out[-800:],
            "stderr_tail": fx_err[-800:],
        }

    all_zips = sorted(fixtures_dir.glob("*-records.zip"))
    primary_zip = all_zips[0] if len(all_zips) > 0 else fixtures_dir / "primary-records.zip"
    secondary_zip = all_zips[1] if len(all_zips) > 1 else fixtures_dir / "secondary-records.zip"
    pw_script = SCRIPT_DIR / "e2e" / "playwright_loaded_gate.mjs"
    pw_rc, pw_out, pw_err, _ = _run_subprocess(
        [
            "node",
            str(pw_script),
            "--html",
            str(html_path),
            "--primary-zip",
            str(primary_zip),
            "--secondary-zip",
            str(secondary_zip),
            "--out-dir",
            str(pw_out_dir),
        ],
        target,
        timeout_s=300,
    )
    # Find JSON report emitted in pw_out_dir
    report_files = sorted(pw_out_dir.glob("*.json"))
    report_path = report_files[0] if report_files else None
    report = _parse_json_safe(report_path) if report_path else None
    total_dur = time.monotonic() - t0
    return {
        "gate": "playwright_loaded_gate",
        "kind": "playwright",
        "status": "PASS" if pw_rc == 0 else "FAIL",
        "exit_code": pw_rc,
        "duration_s": round(total_dur, 3),
        "report_path": str(report_path) if report_path else None,
        "summary": _summarize_playwright(report) if report else (pw_err.strip().splitlines()[-1] if pw_err.strip() else f"exit {pw_rc}"),
        "stdout_tail": pw_out[-800:],
        "stderr_tail": pw_err[-800:],
    }


def run_anti_slop_dom(target: Path, _label: str, out_dir: Path) -> dict[str, Any]:
    report_path = out_dir / "anti-slop-dom-report.json"
    html_path = target / "dist" / "tracker-app.html"
    spec_path = SCRIPT_DIR / "anti_slop_playwright.spec.mjs"
    cmd = [
        "node",
        str(spec_path),
        str(html_path),
        "--json",
        str(report_path),
    ]
    rc, out, err, dur = _run_subprocess(cmd, target, timeout_s=180)
    report = _parse_json_safe(report_path)
    return {
        "gate": "anti_slop_dom",
        "kind": "playwright",
        "status": "PASS" if rc == 0 else "FAIL",
        "exit_code": rc,
        "duration_s": round(dur, 3),
        "report_path": str(report_path) if report_path.exists() else None,
        "summary": _summarize_anti_slop_dom(report) if report else (err.strip().splitlines()[-1] if err.strip() else f"exit {rc}"),
        "stdout_tail": out[-800:],
        "stderr_tail": err[-800:],
    }


def _summarize_line_cap(report: dict[str, Any] | None) -> str:
    if not report:
        return "no report"
    s = report.get("summary", {})
    cap = report.get("file_max_lines", "?")
    viols = report.get("violations", [])
    top = ", ".join(f"{v['path']} ({v['lines']})" for v in viols[:3])
    suffix = f" [{top}]" if top else ""
    return f"{report.get('verdict', '?')}, cap={cap}, violations={s.get('violations', '?')}{suffix}"


def run_line_cap(target: Path, label: str, out_dir: Path) -> dict[str, Any]:
    report_path = out_dir / "line-cap-report.json"
    scanner = SCRIPT_DIR / "line_cap_scanner.py"
    cmd = [
        sys.executable,
        str(scanner),
        "--target",
        str(target),
        "--label",
        label,
        "--out-json",
        str(report_path),
    ]
    rc, out, err, dur = _run_subprocess(cmd, target)
    report = _parse_json_safe(report_path)
    return {
        "gate": "file_line_cap",
        "kind": "static",
        "status": "PASS" if rc == 0 else "FAIL",
        "exit_code": rc,
        "duration_s": round(dur, 3),
        "report_path": str(report_path) if report_path.exists() else None,
        "summary": _summarize_line_cap(report) if report else (err.strip().splitlines()[-1] if err.strip() else f"exit {rc}"),
        "stdout_tail": out[-800:],
        "stderr_tail": err[-800:],
    }


def _summarize_sds(report: dict[str, Any] | None) -> str:
    if not report:
        return "no report"
    s = report.get("summary", {})
    return (
        f"{report.get('verdict', '?')}, "
        f"{s.get('scanners_passed', '?')}/{s.get('scanners_total', '?')} PASS, "
        f"errors={s.get('errors', '?')}, notices={s.get('notices', '?')}"
    )


def run_sds_scanners(target: Path, label: str, out_dir: Path) -> dict[str, Any]:
    report_path = out_dir / "sds-scanners-report.json"
    scanner = SCRIPT_DIR / "run_sds_scanners.py"
    cmd = [
        sys.executable,
        str(scanner),
        "--target",
        str(target),
        "--label",
        label,
        "--out-json",
        str(report_path),
    ]
    rc, out, err, dur = _run_subprocess(cmd, target)
    report = _parse_json_safe(report_path)
    return {
        "gate": "sds_scanners",
        "kind": "static",
        "status": "PASS" if rc == 0 else "FAIL",
        "exit_code": rc,
        "duration_s": round(dur, 3),
        "report_path": str(report_path) if report_path.exists() else None,
        "summary": _summarize_sds(report) if report else (err.strip().splitlines()[-1] if err.strip() else f"exit {rc}"),
        "stdout_tail": out[-800:],
        "stderr_tail": err[-800:],
    }


def print_summary_table(results: list[dict[str, Any]], wall_s: float) -> None:
    sum_s = sum(r["duration_s"] for r in results)
    speedup = (sum_s / wall_s) if wall_s > 0 else 1.0
    print("\n" + "=" * 96)
    print(f"{'GATE':<26} {'KIND':<11} {'STATUS':<7} {'EXIT':>5} {'TIME(s)':>8}  SUMMARY")
    print("-" * 96)
    for r in results:
        print(
            f"{r['gate']:<26} {r['kind']:<11} {r['status']:<7} {r['exit_code']:>5} "
            f"{r['duration_s']:>8.3f}  {r['summary']}"
        )
    print("-" * 96)
    passed = sum(1 for r in results if r["status"] == "PASS")
    failed = len(results) - passed
    overall = "PASS" if failed == 0 else "FAIL"
    print(
        f"OVERALL: {overall} ({passed}/{len(results)} PASS, {failed} FAIL) | "
        f"wall={wall_s:.3f}s vs sum={sum_s:.3f}s ({speedup:.2f}x speedup)"
    )
    print("=" * 96)


def main() -> int:
    parser = argparse.ArgumentParser(description="Unified parallel gate runner for Unified Tracker")
    parser.add_argument("--target", required=True, help="Path to target repo root")
    parser.add_argument("--label", default="checkpoint-017", help="Label for reports")
    parser.add_argument("--out-dir", default="", help="Output directory for unified-gate-report.json and sub-reports")
    parser.add_argument("--max-workers", type=int, default=7, help="Max parallel gate workers")
    parser.add_argument("--skip-playwright", action="store_true", help="Run static gates only (non-default)")
    args = parser.parse_args()

    target = Path(args.target).resolve()
    if not target.is_dir():
        print(f"ERROR: Target directory does not exist: {target}", file=sys.stderr)
        return 2

    out_dir = Path(args.out_dir).resolve() if args.out_dir else (target / "evidence" / "unified-gates")
    out_dir.mkdir(parents=True, exist_ok=True)

    tasks = [
        ("cb0_constraints", run_cb0),
        ("cp016_static", run_cp016_static),
        ("anti_slop_static", run_anti_slop_static),
        ("file_line_cap", run_line_cap),
        ("sds_scanners", run_sds_scanners),
    ]
    if not args.skip_playwright:
        tasks.extend([
            ("playwright_loaded_gate", run_playwright_loaded),
            ("anti_slop_dom", run_anti_slop_dom),
        ])

    t0 = time.monotonic()
    results_map: dict[str, dict[str, Any]] = {}
    with ThreadPoolExecutor(max_workers=max(1, min(args.max_workers, len(tasks)))) as pool:
        future_map = {
            pool.submit(fn, target, args.label, out_dir): name
            for name, fn in tasks
        }
        for fut in as_completed(future_map):
            name = future_map[fut]
            try:
                results_map[name] = fut.result()
            except Exception as exc:
                results_map[name] = {
                    "gate": name,
                    "kind": "unknown",
                    "status": "FAIL",
                    "exit_code": 1,
                    "duration_s": 0.0,
                    "report_path": None,
                    "summary": f"runner exception: {exc}",
                    "stdout_tail": "",
                    "stderr_tail": "",
                }

    wall_s = time.monotonic() - t0
    ordered_results = [results_map[name] for name, _ in tasks]
    failed_gates = [r["gate"] for r in ordered_results if r["status"] != "PASS"]
    sum_s = sum(r["duration_s"] for r in ordered_results)

    unified = {
        "schema": "tracker-unified-gate-report-v1",
        "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "label": args.label,
        "target": str(target),
        "verdict": "PASS" if not failed_gates else "FAIL",
        "summary": {
            "gates_total": len(ordered_results),
            "gates_passed": len(ordered_results) - len(failed_gates),
            "gates_failed": len(failed_gates),
            "failed_gates": failed_gates,
            "wall_clock_s": round(wall_s, 3),
            "sum_duration_s": round(sum_s, 3),
            "parallel_speedup": round((sum_s / wall_s) if wall_s > 0 else 1.0, 2),
        },
        "gates": ordered_results,
    }

    unified_path = out_dir / "unified-gate-report.json"
    unified_path.write_text(json.dumps(unified, indent=2) + "\n", encoding="utf-8")

    print_summary_table(ordered_results, wall_s)
    print(f"Report written to: {unified_path}")
    return 0 if not failed_gates else 1


if __name__ == "__main__":
    raise SystemExit(main())
