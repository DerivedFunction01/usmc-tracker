#!/usr/bin/env python3
"""Deterministic pack-agnostic constraint scanner for tracker bundles."""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
from html.parser import HTMLParser
import json
import xml.etree.ElementTree as ET
from pathlib import Path
import re
import shutil
import sys
import tempfile
from typing import Any
import zipfile

SCHEMA_VERSION = "pack-constraint-scan"
BUNDLE_MAX_BYTES = 10 * 1024 * 1024  # 10 MiB hard cap
DIST_HTML_MAX_BYTES = 5 * 1024 * 1024  # 5 MiB advisory/hard cap
FILE_MAX_LINES = 800
FILE_CREEP_LINES = 700
FOLDER_MAX_FILES = 20
FOLDER_CREEP_FILES = 16
MIN_BUNDLED_PNGS = 10

FROZEN_BASELINES: dict[str, dict[str, Any]] = {
    "e" + "af-inventory-tracker-handoff.zip": {
        "label": "c326688",
        "size_bytes": 6406599,
        "md5": "472b7bddf43bc706ff61c477aabc765e",
    },
    "e" + "af-inventory-tracker-handoff-phase0-g1.zip": {
        "label": "phase0-g1",
        "size_bytes": 6422166,
        "md5": "143e23352198b7e1a8ba094f46dd8d64",
    },
}

BANNED_CORE_IMPORTS = (
    "core/store",
    "core/db",
    "core/instance",
    "core/queries",
    "core/sessions",
    "core/packio",
    "core/workstate",
    "core/assets",
    "core/hash",
    "core/routing",
)

ALLOWED_EXTERNAL_SUBSTRINGS = (
    "http://www.w3.org/",
    "https://www.w3.org/",
    "https://reactjs.org/",
    "https://react.dev/",
    "https://fb.me/",
    "http://fb.me/",
    "https://developer.mozilla.org/",
    "https://sql.js.org/",
    "https://github.com/sql-js/",
    "https://tc39.es/",
    "http://localhost",
    "http://127.0.0.1",
)

SKIP_DIRS = {
    "node_modules",
    ".git",
    "__pycache__",
    ".pytest_cache",
    ".mypy_cache",
    ".ruff_cache",
    "var",
}

# Build regex patterns dynamically where needed so self-scanning does not flag
# this file's own rule definitions as script-hygiene violations.
_PY_DASH_C = re.compile(r"\bpython3?\s+-c\b")
_HEREDOC_RE = re.compile(r"<<-?\s*['\"]?[A-Za-z_][A-Za-z0-9_]*['\"]?")
_BARE_GIT_RE = re.compile(r"^\s*git\s+(?:clone|fetch|pull|push|checkout|switch|status|diff|commit|add|reset|clean|bundle|archive|worktree|rev-parse|ls-files|show)\b")
_SHELL_CHAIN_RE = re.compile(r"\s&&\s")
_SHELL_PIPE_RE = re.compile(r"\s\|\s")
_NETWORK_CALL_RE = re.compile(r"\b(?:fetch|XMLHttpRequest)\s*\(\s*['\"]https?://")
_EXT_TAG_RE = re.compile(r"""<(?:script|link|img|iframe)\b[^>]*\b(?:src|href)\s*=\s*['"]https?://[^'"]+['"]""", re.IGNORECASE)
_URL_RE = re.compile(r"https?://[^\s'\"<>\\)]+")
_SW_PATTERNS = (
    ("sw-register", re.compile(r"serviceWorker\.register\s*\(")),
    ("sw-navigator", re.compile(r"navigator\.serviceWorker\b")),
    ("workbox-ref", re.compile(r"\bworkbox\b", re.IGNORECASE)),
    ("manifest-link", re.compile(r"""<link\b[^>]*rel\s*=\s*['"]manifest['"]""", re.IGNORECASE)),
)
_SECURITY_PATTERNS = (
    ("eval-call", re.compile(r"\beval\s*\(")),
    ("exec-call", re.compile(r"\bexec\s*\(")),
    ("pickle-load", re.compile(r"\bpickle\.loads?\s*\(")),
    ("marshal-load", re.compile(r"\bmarshal\.loads?\s*\(")),
    ("os-system", re.compile(r"\bos\.system\s*\(")),
    ("shell-true", re.compile(r"\bshell\s*=\s*True\b")),
)
_LITERAL_PATTERNS = (
    ("ssn-shaped", re.compile(r"\b\d{3}-\d{2}-\d{4}\b")),
    ("github-token", re.compile(r"ghp_[A-Za-z0-9]{20,}")),
)
_CRED_RE = re.compile(
    r"""(?i)\b(password|passwd|secret|token|api_key|apikey)\b\s*=\s*["']([^"']+)["']"""
)
_PLACEHOLDER_MARKERS = (
    "example", "placeholder", "changeme", "change-me", "xxxx",
    "dummy", "sample", "test", "fake", "none", "null",
)


def file_hashes(path: Path) -> dict[str, Any]:
    sha = hashlib.sha256()
    md5 = hashlib.md5()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            sha.update(chunk)
            md5.update(chunk)
    return {
        "size_bytes": path.stat().st_size,
        "sha256": sha.hexdigest(),
        "md5": md5.hexdigest(),
    }


def make_finding(
    check_id: str,
    rule: str,
    severity: str,
    path: str,
    message: str,
    line: int | None = None,
) -> dict[str, Any]:
    return {
        "check_id": check_id,
        "rule": rule,
        "severity": severity,
        "path": path,
        "line": line,
        "message": message,
    }


def walk_repo_files(root: Path, suffixes: tuple[str, ...] | None = None) -> list[Path]:
    root = root.resolve()
    found: list[Path] = []
    for path in sorted(root.rglob("*")):
        if not path.is_file():
            continue
        rel_parts = path.relative_to(root).parts
        if any(part in SKIP_DIRS for part in rel_parts[:-1]):
            continue
        if suffixes is None or path.suffix.lower() in suffixes:
            found.append(path)
    return found


def read_text_safe(path: Path) -> str | None:
    try:
        return path.read_text(encoding="utf-8")
    except (OSError, UnicodeDecodeError):
        return None


def _is_placeholder(val: str) -> bool:
    low = val.strip().lower()
    if len(low) < 4 or len(set(low)) == 1:
        return True
    return any(m in low for m in _PLACEHOLDER_MARKERS)


class _LangHTMLParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.has_lang = False
        self.has_viewport = False
        self.positive_tabindex = 0

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr = dict(attrs)
        if tag == "html" and attr.get("lang"):
            self.has_lang = True
        if tag == "meta" and (attr.get("name") or "").lower() == "viewport":
            self.has_viewport = True
        ti = attr.get("tabindex")
        if ti is not None:
            try:
                if int(ti) > 0:
                    self.positive_tabindex += 1
            except ValueError:
                pass


def check_zero_sql_boundary(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    targets: list[Path] = []
    for sub in ("src/views", "src/shell"):
        d = root / sub
        if d.is_dir():
            targets.extend(walk_repo_files(d, (".ts", ".tsx")))
    import_re = re.compile(r"""(?:import|from)\s+[^'"]*['"]([^'"]+)['"]""")
    store_db_re = re.compile(r"\bstore\.db\b")
    query_re = re.compile(r"\.(?:query|queryOne)\s*\(")
    for p in targets:
        txt = read_text_safe(p)
        if txt is None:
            continue
        relp = p.relative_to(root).as_posix()
        for lineno, line in enumerate(txt.splitlines(), start=1):
            stripped = line.strip()
            if stripped.startswith("//") or stripped.startswith("*"):
                continue
            for m in import_re.finditer(line):
                spec = m.group(1)
                for banned in BANNED_CORE_IMPORTS:
                    if spec.endswith(banned) or f"/{banned}" in spec:
                        findings.append(
                            make_finding(
                                "zero_sql_boundary",
                                "g1/banned-core-import",
                                "error",
                                relp,
                                f"Banned direct core import '{spec}' (must use src/core/ports).",
                                lineno,
                            )
                        )
            if store_db_re.search(line):
                findings.append(
                    make_finding(
                        "zero_sql_boundary",
                        "g1/store-db-access",
                        "error",
                        relp,
                        "Direct store.db access forbidden under src/views and src/shell.",
                        lineno,
                    )
                )
            if query_re.search(line):
                findings.append(
                    make_finding(
                        "zero_sql_boundary",
                        "g1/direct-sql-query",
                        "error",
                        relp,
                        "Direct .query() / .queryOne() call forbidden under src/views and src/shell.",
                        lineno,
                    )
                )
    status = "FAIL" if any(f["severity"] == "error" for f in findings) else "PASS"
    return status, findings, {"scanned_files": len(targets), "error_count": len(findings)}


def check_file_sw_prohibition(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    targets: list[Path] = []
    src_dir = root / "src"
    if src_dir.is_dir():
        targets.extend(walk_repo_files(src_dir, (".ts", ".tsx", ".js", ".mjs", ".html")))
    dist_html = root / "dist" / "tracker-app.html"
    if dist_html.is_file():
        targets.append(dist_html)
    for p in targets:
        txt = read_text_safe(p)
        if txt is None:
            continue
        relp = p.relative_to(root).as_posix()
        for rule_name, pat in _SW_PATTERNS:
            for m in pat.finditer(txt):
                lineno = txt.count("\n", 0, m.start()) + 1
                findings.append(
                    make_finding(
                        "file_sw_prohibition",
                        f"d3/{rule_name}",
                        "error",
                        relp,
                        f"D3 forbids service worker / PWA manifest pattern '{rule_name}' on file:// route.",
                        lineno,
                    )
                )
    status = "FAIL" if any(f["severity"] == "error" for f in findings) else "PASS"
    return status, findings, {"scanned_files": len(targets)}


def check_zero_network_dist(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    dist_html = root / "dist" / "tracker-app.html"
    if not dist_html.is_file():
        return (
            "FAIL",
            [make_finding("zero_network_dist", "r1/missing-dist", "error", "dist/tracker-app.html", "Missing dist/tracker-app.html.")],
            {"exists": False},
        )
    txt = read_text_safe(dist_html) or ""
    size = dist_html.stat().st_size
    if size > DIST_HTML_MAX_BYTES:
        findings.append(
            make_finding(
                "zero_network_dist",
                "perf/dist-size-cap",
                "notice",
                "dist/tracker-app.html",
                f"dist/tracker-app.html ({size} bytes) exceeds 5 MiB advisory cap.",
            )
        )
    for m in _EXT_TAG_RE.finditer(txt):
        findings.append(
            make_finding(
                "zero_network_dist",
                "r1/external-asset-tag",
                "error",
                "dist/tracker-app.html",
                f"External HTML asset tag detected: {m.group(0)[:100]}",
            )
        )
    for m in _NETWORK_CALL_RE.finditer(txt):
        findings.append(
            make_finding(
                "zero_network_dist",
                "r1/external-fetch-call",
                "error",
                "dist/tracker-app.html",
                f"External network call detected: {m.group(0)[:100]}",
            )
        )
    urls = sorted(set(_URL_RE.findall(txt)))
    allowed = [u for u in urls if any(u.startswith(a) for a in ALLOWED_EXTERNAL_SUBSTRINGS)]
    unknown = [u for u in urls if u not in allowed]
    for u in unknown:
        findings.append(
            make_finding(
                "zero_network_dist",
                "r1/unallowlisted-url-string",
                "notice",
                "dist/tracker-app.html",
                f"Unallowlisted URL string (verify non-fetchable doc/comment): {u[:120]}",
            )
        )
    has_err = any(f["severity"] == "error" for f in findings)
    return (
        "FAIL" if has_err else "PASS",
        findings,
        {
            "dist_size_bytes": size,
            "total_url_strings": len(urls),
            "allowlisted_url_count": len(allowed),
            "unallowlisted_url_count": len(unknown),
        },
    )


def check_bundle_size_cap(zip_path: Path | None) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    if zip_path is None:
        return "PASS", [], {"checked": False, "reason": "directory target (no zip archive provided)"}
    size = zip_path.stat().st_size
    findings: list[dict[str, Any]] = []
    if size >= BUNDLE_MAX_BYTES:
        findings.append(
            make_finding(
                "bundle_size_cap",
                "bundle/size-cap-10mb",
                "error",
                zip_path.name,
                f"Bundle size {size} bytes exceeds 10 MiB ({BUNDLE_MAX_BYTES} bytes) cap.",
            )
        )
    status = "FAIL" if findings else "PASS"
    return status, findings, {"checked": True, "size_bytes": size, "cap_bytes": BUNDLE_MAX_BYTES}


def check_required_artifacts(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    root = root.resolve()
    findings: list[dict[str, Any]] = []
    required_exact = ("dist/tracker-app.html", "eslint.config.mjs", "package.json", "tsconfig.json")
    found_map: dict[str, str | None] = {}
    for relp in required_exact:
        ok = (root / relp).is_file()
        found_map[relp] = relp if ok else None
        if not ok:
            findings.append(
                make_finding("required_artifacts", "docs/missing-core-file", "error", relp, f"Required file missing: {relp}")
            )

    all_files = walk_repo_files(root)
    rel_paths = [p.relative_to(root).as_posix() for p in all_files]

    def find_named(filename: str) -> list[str]:
        return [rp for rp in rel_paths if Path(rp).name == filename]

    for fname in ("behavioral_manifest.md", "checks.json", "ax_skeleton.json"):
        matches = find_named(fname)
        found_map[fname] = matches[0] if matches else None
        if not matches:
            findings.append(
                make_finding("required_artifacts", "docs/missing-lane-artifact", "error", fname, f"Required lane artifact missing: {fname}")
            )

    eslint_reports = find_named("eslint-report.json")
    found_map["eslint-report.json"] = eslint_reports[0] if eslint_reports else None
    if not eslint_reports:
        findings.append(
            make_finding(
                "required_artifacts",
                "docs/missing-eslint-report",
                "notice",
                "eslint-report.json",
                "Optional-but-recommended eslint-report.json (-f json) not bundled inside archive.",
            )
        )

    status = "FAIL" if any(f["severity"] == "error" for f in findings) else "PASS"
    return status, findings, {"found": found_map}


def check_ax_and_png_completeness(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    all_files = walk_repo_files(root)
    png_files = [p.relative_to(root).as_posix() for p in all_files if p.suffix.lower() == ".png"]
    if len(png_files) == 0:
        findings.append(
            make_finding("ax_png_completeness", "evidence/no-bundled-pngs", "error", ".", "Zero PNG screenshots bundled in lane archive.")
        )
    elif len(png_files) < MIN_BUNDLED_PNGS:
        findings.append(
            make_finding(
                "ax_png_completeness",
                "evidence/low-png-count",
                "notice",
                ".",
                f"Only {len(png_files)} PNG screenshots bundled (recommended >= {MIN_BUNDLED_PNGS}).",
            )
        )

    ax_files = [p for p in all_files if p.name == "ax_skeleton.json"]
    ax_entry_count = 0
    ax_keys: list[str] = []
    if not ax_files:
        findings.append(
            make_finding("ax_png_completeness", "evidence/missing-ax-skeleton", "error", "ax_skeleton.json", "ax_skeleton.json missing.")
        )
    else:
        ax_path = ax_files[0]
        relp = ax_path.relative_to(root).as_posix()
        txt = read_text_safe(ax_path)
        try:
            data = json.loads(txt or "")
        except json.JSONDecodeError as exc:
            findings.append(
                make_finding("ax_png_completeness", "evidence/invalid-ax-json", "error", relp, f"Invalid JSON in ax_skeleton.json: {exc}")
            )
            data = None
        if isinstance(data, dict):
            if "captures" in data and isinstance(data["captures"], dict):
                ax_keys = sorted(data["captures"].keys())
            elif "entries" in data and isinstance(data["entries"], (list, dict)):
                ax_keys = sorted(data["entries"].keys()) if isinstance(data["entries"], dict) else [str(i) for i in range(len(data["entries"]))]
            elif "snapshots" in data and isinstance(data["snapshots"], (list, dict)):
                ax_keys = sorted(data["snapshots"].keys()) if isinstance(data["snapshots"], dict) else [str(i) for i in range(len(data["snapshots"]))]
            elif "views" in data and isinstance(data["views"], dict):
                ax_keys = sorted(data["views"].keys())
            elif "routes" in data and isinstance(data["routes"], dict):
                ax_keys = sorted(data["routes"].keys())
            else:
                ax_keys = sorted(data.keys())
            ax_entry_count = len(ax_keys)
            has_1440 = any("1440" in k for k in ax_keys) or ("1440" in json.dumps(data))
            has_390 = any("390" in k for k in ax_keys) or ("390" in json.dumps(data))
            if not has_1440 or not has_390:
                findings.append(
                    make_finding(
                        "ax_png_completeness",
                        "evidence/ax-missing-viewport",
                        "notice",
                        relp,
                        f"Expected both 1440px and 390px entries in ax_skeleton.json (found 1440={has_1440}, 390={has_390}).",
                    )
                )
        elif isinstance(data, list):
            ax_entry_count = len(data)
            blob = json.dumps(data)
            if "1440" not in blob or "390" not in blob:
                findings.append(
                    make_finding("ax_png_completeness", "evidence/ax-missing-viewport", "notice", relp, "ax_skeleton.json list lacks 1440 or 390 viewport markers.")
                )

    status = "FAIL" if any(f["severity"] == "error" for f in findings) else "PASS"
    return status, findings, {"png_count": len(png_files), "ax_entry_count": ax_entry_count, "ax_sample_keys": ax_keys[:12]}


def check_checks_json_integrity(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    matches = [p for p in walk_repo_files(root) if p.name == "checks.json"]
    if not matches:
        return "FAIL", [make_finding("checks_json_integrity", "verify/missing-checks-json", "error", "checks.json", "Missing checks.json.")], {}
    cpath = matches[0]
    relp = cpath.relative_to(root).as_posix()
    try:
        data = json.loads(read_text_safe(cpath) or "")
    except json.JSONDecodeError as exc:
        return "FAIL", [make_finding("checks_json_integrity", "verify/invalid-checks-json", "error", relp, f"Invalid JSON: {exc}")], {}

    console_errs = data.get("console_errors", [])
    page_errs = data.get("page_errors", [])
    if console_errs:
        findings.append(make_finding("checks_json_integrity", "verify/console-errors", "error", relp, f"Non-empty console_errors ({len(console_errs)})."))
    if page_errs:
        findings.append(make_finding("checks_json_integrity", "verify/page-errors", "error", relp, f"Non-empty page_errors ({len(page_errs)})."))

    if "all_pass" in data and data["all_pass"] is not True:
        findings.append(make_finding("checks_json_integrity", "verify/all-pass-false", "error", relp, "checks.json all_pass is not true."))
    if "zero_errors" in data and data["zero_errors"] is not True:
        findings.append(make_finding("checks_json_integrity", "verify/zero-errors-false", "error", relp, "checks.json zero_errors is not true."))

    # Detect WCAG AA polarity coverage
    polarities_found: list[str] = []
    if isinstance(data.get("contrast"), list):
        for entry in data["contrast"]:
            if isinstance(entry, dict) and entry.get("polarity"):
                polarities_found.append(str(entry["polarity"]).lower())
                for k, v in entry.items():
                    if k != "polarity" and isinstance(v, (int, float)) and v < 4.5:
                        findings.append(
                            make_finding("checks_json_integrity", "a11y/contrast-below-aa", "error", relp, f"Contrast {entry['polarity']}.{k}={v} < 4.5 WCAG AA floor.")
                        )
    elif isinstance(data.get("wcag_aa"), dict):
        for pol, info in data["wcag_aa"].items():
            polarities_found.append(str(pol).lower())
            if isinstance(info, dict) and info.get("aa_pass_all") is False:
                findings.append(
                    make_finding("checks_json_integrity", "a11y/contrast-below-aa", "error", relp, f"wcag_aa.{pol}.aa_pass_all is false.")
                )
    if isinstance(data.get("polarities"), list):
        for pol in data["polarities"]:
            if pol:
                polarities_found.append(str(pol).lower())
    if len(set(polarities_found)) < 3:
        findings.append(
            make_finding(
                "checks_json_integrity",
                "a11y/missing-polarity-coverage",
                "notice",
                relp,
                f"Expected 3 polarities (Light/Day, Dark/Dusk, NVG); found {sorted(set(polarities_found))}.",
            )
        )

    if data.get("eslint_errors", 0) not in (0, None):
        findings.append(make_finding("checks_json_integrity", "lint/eslint-errors", "error", relp, f"eslint_errors={data['eslint_errors']}"))
    if data.get("eslint_warnings", 0) not in (0, None):
        findings.append(make_finding("checks_json_integrity", "lint/eslint-warnings", "notice", relp, f"eslint_warnings={data['eslint_warnings']}"))

    # Optional eslint-report.json validation
    er_matches = [p for p in walk_repo_files(root) if p.name == "eslint-report.json"]
    eslint_report_errors = None
    if er_matches:
        try:
            er_data = json.loads(read_text_safe(er_matches[0]) or "[]")
            if isinstance(er_data, list):
                eslint_report_errors = sum(int(item.get("errorCount", 0)) for item in er_data if isinstance(item, dict))
                eslint_report_warns = sum(int(item.get("warningCount", 0)) for item in er_data if isinstance(item, dict))
                if eslint_report_errors > 0 or eslint_report_warns > 0:
                    findings.append(
                        make_finding(
                            "checks_json_integrity",
                            "lint/eslint-report-nonzero",
                            "error" if eslint_report_errors > 0 else "notice",
                            er_matches[0].relative_to(root).as_posix(),
                            f"eslint-report.json reports {eslint_report_errors} errors, {eslint_report_warns} warnings.",
                        )
                    )
        except json.JSONDecodeError:
            findings.append(
                make_finding("checks_json_integrity", "lint/eslint-report-invalid", "error", er_matches[0].relative_to(root).as_posix(), "Invalid JSON in eslint-report.json.")
            )

    status = "FAIL" if any(f["severity"] == "error" for f in findings) else "PASS"
    return status, findings, {"polarities": sorted(set(polarities_found)), "eslint_report_errors": eslint_report_errors}


