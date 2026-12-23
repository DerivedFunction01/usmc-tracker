"""Core architectural, offline, artifact, security, and hygiene checks (verbatim)."""
from __future__ import annotations

from pathlib import Path
import json
import re
from typing import Any

from .common import (
    BANNED_CORE_IMPORTS,
    ALLOWED_EXTERNAL_SUBSTRINGS,
    DIST_HTML_MAX_BYTES,
    BUNDLE_MAX_BYTES,
    FILE_MAX_LINES,
    FILE_CREEP_LINES,
    FOLDER_MAX_FILES,
    FOLDER_CREEP_FILES,
    FROZEN_BASELINES,
    MIN_BUNDLED_PNGS,
    _BARE_GIT_RE,
    _CRED_RE,
    _EXT_TAG_RE,
    _HEREDOC_RE,
    _LITERAL_PATTERNS,
    _LangHTMLParser,
    _NETWORK_CALL_RE,
    _PY_DASH_C,
    _SECURITY_PATTERNS,
    _SHELL_CHAIN_RE,
    _SHELL_PIPE_RE,
    _SW_PATTERNS,
    _URL_RE,
    _is_placeholder,
    file_hashes,
    make_finding,
    read_text_safe,
    walk_repo_files,
)

PACK_ITER_DIR_RE = re.compile(r"^iter-\d+$", re.IGNORECASE)


def check_zero_sql_boundary(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    targets: list[Path] = []
    for sub in ("src/views", "src/themes"):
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
                        "Direct store.db access forbidden under src/views and src/themes.",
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
                        "Direct .query() / .queryOne() call forbidden under src/views and src/themes.",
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


def check_frozen_archives(root: Path, frozen_dir: Path | None) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    # Ensure no frozen baseline zip is bundled inside a lane archive
    for p in walk_repo_files(root, (".zip",)):
        if p.name in FROZEN_BASELINES:
            findings.append(
                make_finding(
                    "frozen_archive_protection",
                    "provenance/embedded-frozen-archive",
                    "error",
                    p.relative_to(root).as_posix(),
                    f"Frozen baseline archive '{p.name}' must not be embedded inside lane bundle.",
                )
            )
    verified: dict[str, str] = {}
    if frozen_dir and frozen_dir.is_dir():
        for fname, spec in FROZEN_BASELINES.items():
            fp = frozen_dir / fname
            if not fp.is_file():
                verified[fname] = "not_present"
                continue
            h = file_hashes(fp)
            if h["size_bytes"] != spec["size_bytes"] or h["md5"] != spec["md5"]:
                verified[fname] = "MISMATCH"
                findings.append(
                    make_finding(
                        "frozen_archive_protection",
                        "provenance/frozen-checksum-mismatch",
                        "error",
                        fname,
                        f"Frozen baseline {spec['label']} mismatch: got size={h['size_bytes']} md5={h['md5']}.",
                    )
                )
            else:
                verified[fname] = "OK"
    status = "FAIL" if any(f["severity"] == "error" for f in findings) else "PASS"
    return status, findings, {"verified_external": verified}


def check_a11y_static_html(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    dist_html = root / "dist" / "tracker-app.html"
    if not dist_html.is_file():
        return "FAIL", [make_finding("a11y_static_html", "a11y/missing-html", "error", "dist/tracker-app.html", "Missing dist/tracker-app.html.")], {}
    txt = read_text_safe(dist_html) or ""
    parser = _LangHTMLParser()
    parser.feed(txt)
    if not parser.has_lang:
        findings.append(make_finding("a11y_static_html", "a11y-static/html-lang", "error", "dist/tracker-app.html", "<html> element missing lang attribute."))
    if not parser.has_viewport:
        findings.append(make_finding("a11y_static_html", "a11y-static/missing-viewport", "error", "dist/tracker-app.html", "Missing <meta name='viewport'>."))
    if parser.positive_tabindex > 0:
        findings.append(make_finding("a11y_static_html", "a11y-static/tabindex", "error", "dist/tracker-app.html", f"Found {parser.positive_tabindex} positive tabindex attribute(s)."))
    status = "FAIL" if findings else "PASS"
    return status, findings, {"has_lang": parser.has_lang, "has_viewport": parser.has_viewport}


def check_security_and_literals(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    targets: list[Path] = []
    for sub in ("src", "tools"):
        d = root / sub
        if d.is_dir():
            targets.extend(walk_repo_files(d, (".py", ".ts", ".tsx", ".mjs", ".js")))
    for p in targets:
        txt = read_text_safe(p)
        if txt is None:
            continue
        relp = p.relative_to(root).as_posix()
        is_py = p.suffix.lower() == ".py"
        for lineno, line in enumerate(txt.splitlines(), start=1):
            if is_py:
                for rule_name, pat in _SECURITY_PATTERNS:
                    if pat.search(line):
                        findings.append(
                            make_finding("security_and_literals", f"security-baseline/{rule_name}", "error", relp, f"Banned dynamic/unsafe pattern '{rule_name}'.", lineno)
                        )
            for rule_name, pat in _LITERAL_PATTERNS:
                if pat.search(line):
                    findings.append(
                        make_finding("security_and_literals", f"literal/{rule_name}", "error", relp, f"Sensitive literal pattern '{rule_name}' detected (content withheld).", lineno)
                    )
            m = _CRED_RE.search(line)
            if m and not _is_placeholder(m.group(2)):
                findings.append(
                    make_finding("security_and_literals", "literal/credential-shaped", "error", relp, "Non-placeholder credential assignment detected (content withheld).", lineno)
                )
    status = "FAIL" if findings else "PASS"
    return status, findings, {"scanned_files": len(targets)}


def check_structure_hygiene(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    code_files = walk_repo_files(root, (".py", ".ts", ".tsx", ".mjs", ".js"))
    for p in code_files:
        txt = read_text_safe(p)
        if txt is None:
            continue
        nlines = len(txt.splitlines())
        relp = p.relative_to(root).as_posix()
        if nlines > FILE_MAX_LINES:
            findings.append(
                make_finding("structure_hygiene", "length/over-cap", "error", relp, f"File has {nlines} lines (cap {FILE_MAX_LINES}).")
            )
        elif nlines >= FILE_CREEP_LINES:
            findings.append(
                make_finding("structure_hygiene", "length/creep-band", "notice", relp, f"File has {nlines} lines (creep band {FILE_CREEP_LINES}-{FILE_MAX_LINES}).")
            )
    folder_counts: dict[str, int] = {}
    for p in walk_repo_files(root):
        parent = p.parent.relative_to(root).as_posix()
        folder_counts[parent] = folder_counts.get(parent, 0) + 1
    views_iter_subfolders: list[str] = []
    for folder, count in sorted(folder_counts.items()):
        fparts = folder.split("/")
        if len(fparts) >= 2 and fparts[-2] == "Views" and PACK_ITER_DIR_RE.match(fparts[-1]):
            views_iter_subfolders.append(folder)
        hint = " (archive by Views/iter-<n>/ subfolders)" if fparts[-1] == "Views" else ""
        if count > FOLDER_MAX_FILES:
            findings.append(
                make_finding("structure_hygiene", "folder_density/over-cap", "error", folder, f"Folder has {count} direct files (cap {FOLDER_MAX_FILES}){hint}.")
            )
        elif count >= FOLDER_CREEP_FILES:
            findings.append(
                make_finding("structure_hygiene", "folder_density/creep-band", "notice", folder, f"Folder has {count} direct files (creep band {FOLDER_CREEP_FILES}-{FOLDER_MAX_FILES}){hint}.")
            )
    status = "FAIL" if any(f["severity"] == "error" for f in findings) else "PASS"
    return status, findings, {
        "code_files_checked": len(code_files),
        "folders_checked": len(folder_counts),
        "views_iter_subfolders": sorted(views_iter_subfolders),
    }


def _scan_shell_line(relp: str, lineno: int, line: str, findings: list[dict[str, Any]]) -> None:
    stripped = line.strip()
    if not stripped or stripped.startswith("#"):
        return
    if _PY_DASH_C.search(line):
        findings.append(make_finding("bash_script_hygiene", "hygiene/inline-python-c", "error", relp, "Inline python -c violates standalone script rule.", lineno))
    if _HEREDOC_RE.search(line):
        findings.append(make_finding("bash_script_hygiene", "hygiene/heredoc", "error", relp, "Heredoc violates standalone script rule.", lineno))
    if _SHELL_PIPE_RE.search(line):
        findings.append(make_finding("bash_script_hygiene", "hygiene/bash-pipe", "notice", relp, "Shell pipe detected; prefer standalone Python script.", lineno))
    if _SHELL_CHAIN_RE.search(line):
        findings.append(make_finding("bash_script_hygiene", "hygiene/bash-and-chain", "notice", relp, "Shell '&&' chaining detected; prefer standalone Python script.", lineno))
    if _BARE_GIT_RE.search(line):
        findings.append(make_finding("bash_script_hygiene", "hygiene/bare-git-command", "error", relp, "Bare git command in bash/doc violates standalone script rule.", lineno))


def check_bash_script_hygiene(root: Path, single_file: Path | None = None) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    """Enforce Fiesta bash/script-hygiene constraints on helper scripts & docs."""
    findings: list[dict[str, Any]] = []
    files: list[Path] = [single_file] if single_file is not None else walk_repo_files(root, (".sh", ".py", ".md"))
    scanned = 0
    for p in files:
        txt = read_text_safe(p)
        if txt is None:
            continue
        scanned += 1
        relp = p.name if single_file is not None else p.relative_to(root).as_posix()
        suffix = p.suffix.lower()
        lines = txt.splitlines()
        if suffix == ".sh":
            for lineno, line in enumerate(lines, start=1):
                _scan_shell_line(relp, lineno, line, findings)
        elif suffix == ".md":
            in_shell_fence = False
            for lineno, line in enumerate(lines, start=1):
                st = line.strip()
                if st.startswith("```"):
                    lang = st[3:].strip().lower().split()[0] if st[3:].strip() else ""
                    if not in_shell_fence and lang in ("sh", "bash", "shell", "zsh"):
                        in_shell_fence = True
                    else:
                        in_shell_fence = False
                    continue
                if in_shell_fence:
                    _scan_shell_line(relp, lineno, line, findings)
        elif suffix == ".py":
            # Flag subprocess shell=True or inline python -c invocations inside helper .py files.
            # Skip regex-definition lines so scanner modules remain self-compliant.
            for lineno, line in enumerate(lines, start=1):
                st = line.strip()
                if st.startswith("#") or "re.compile(" in line or "re.search(" in line:
                    continue
                if _SECURITY_PATTERNS[5][1].search(line):
                    findings.append(make_finding("bash_script_hygiene", "hygiene/subprocess-shell-true", "error", relp, "subprocess with unsafe shell mode violates fixed-argv hygiene.", lineno))
                if _PY_DASH_C.search(line) and "make_finding" not in line and "violates" not in line:
                    findings.append(make_finding("bash_script_hygiene", "hygiene/inline-python-c-in-py", "error", relp, "Python helper invokes inline python -c.", lineno))
                if _HEREDOC_RE.search(line) and "make_finding" not in line and "violates" not in line:
                    findings.append(make_finding("bash_script_hygiene", "hygiene/heredoc-in-py", "notice", relp, "Python helper embeds shell heredoc marker.", lineno))
    status = "FAIL" if any(f["severity"] == "error" for f in findings) else "PASS"
    return status, findings, {"scanned_files": scanned}

