#!/usr/bin/env python3
"""Deterministic pack-agnostic constraint scanner for tracker bundles."""
from __future__ import annotations
import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import shutil
import sys
import tempfile
from typing import Any
import xml.etree.ElementTree as ET
import zipfile
from scan_pack_common import (
    ALLOWED_EXTERNAL_SUBSTRINGS,
    BANNED_CORE_IMPORTS,
    BUNDLE_MAX_BYTES,
    DIST_HTML_MAX_BYTES,
    FILE_CREEP_LINES,
    FILE_MAX_LINES,
    FOLDER_CREEP_FILES,
    FOLDER_MAX_FILES,
    FROZEN_BASELINES,
    MIN_BUNDLED_PNGS,
    SCHEMA_VERSION,
    SKIP_DIRS,
    _BARE_GIT_RE,
    _CRED_RE,
    _EXT_TAG_RE,
    _HEREDOC_RE,
    _LITERAL_PATTERNS,
    _LangHTMLParser,
    _NETWORK_CALL_RE,
    _PLACEHOLDER_MARKERS,
    _PY_DASH_C,
    _SECURITY_PATTERNS,
    _SHELL_CHAIN_RE,
    _SHELL_PIPE_RE,
    _SW_PATTERNS,
    _URL_RE,
    _is_placeholder,
    check_ax_and_png_completeness,
    check_bundle_size_cap,
    check_checks_json_integrity,
    check_file_sw_prohibition,
    check_required_artifacts,
    check_zero_network_dist,
    check_zero_sql_boundary,
    file_hashes,
    make_finding,
    read_text_safe,
    walk_repo_files,
)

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
        if len(fparts) >= 2 and fparts[-2] == "Views" and M31_ITER_DIR_RE.match(fparts[-1]):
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



ALLOWED_VARIANT_WEIGHTS = ("lightweight", "full")
M31_ITER_ROOT = "M31 Modeling Iterations"
M31_ITER_SUBFOLDERS = ("Modeling", "Assemblies", "Views", "Verification")
M31_ITER_RE = re.compile(r"(?:^|[_\-/])iter-\d+(?:[_\-./]|$)", re.IGNORECASE)
M31_ITER_DIR_RE = re.compile(r"^iter-\d+$", re.IGNORECASE)
ALLOWED_MEDIA_KINDS = ("depicts", "documents", "evidences")
STAND_IN_GRADES = ("photo_stand_in", "stand_in")


def _walk_json_nodes(node: Any, path_hint: str = ""):
    if isinstance(node, dict):
        yield node, path_hint
        for k, v in node.items():
            sub = f"{path_hint}.{k}" if path_hint else str(k)
            yield from _walk_json_nodes(v, sub)
    elif isinstance(node, list):
        for idx, item in enumerate(node):
            yield from _walk_json_nodes(item, f"{path_hint}[{idx}]")


def check_corpus_variant_weight(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    targets = [p for p in walk_repo_files(root, (".json",)) if p.name in ("checks.json", "verification_summary.json", "manifest.json", "variant_manifest.json")]
    found_weights: list[dict[str, str]] = []
    for p in targets:
        relp = p.relative_to(root).as_posix()
        try:
            data = json.loads(read_text_safe(p) or "")
        except json.JSONDecodeError:
            continue
        if isinstance(data, dict) and "variant_weight" in data:
            val = str(data.get("variant_weight", "")).strip()
            found_weights.append({"path": relp, "variant_weight": val})
            if val not in ALLOWED_VARIANT_WEIGHTS:
                findings.append(make_finding("corpus_variant_weight", "corpus/invalid-variant-weight", "error", relp, f"Invalid variant_weight '{val}' (must be lightweight or full)."))
    if not found_weights:
        findings.append(make_finding("corpus_variant_weight", "corpus/missing-variant-weight", "notice", "checks.json", "Missing variant_weight metadata (expected 'lightweight' or 'full')."))
    status = "FAIL" if any(f["severity"] == "error" for f in findings) else "PASS"
    return status, findings, {"checked_files": len(targets), "declared": found_weights}


def check_corpus_m31_iter_naming(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    m31_files = 0
    is_direct_m31_root = root.resolve().name == M31_ITER_ROOT
    views_iter_dirs: set[str] = set()
    for p in walk_repo_files(root):
        relp = p.relative_to(root).as_posix()
        if is_direct_m31_root:
            after = relp
        elif M31_ITER_ROOT in relp:
            after = relp.split(M31_ITER_ROOT + "/", 1)[-1]
        else:
            continue
        m31_files += 1
        parts = after.split("/")
        if len(parts) < 2 or parts[0] not in M31_ITER_SUBFOLDERS:
            findings.append(make_finding("corpus_m31_iter_naming", "corpus/m31-loose-iteration-file", "notice", relp, "File inside M31 Modeling Iterations/ should live under Modeling, Assemblies, Views, or Verification."))
        in_views_iter_sub = len(parts) >= 3 and parts[0] == "Views" and bool(M31_ITER_DIR_RE.match(parts[1]))
        if in_views_iter_sub:
            views_iter_dirs.add(f"{parts[0]}/{parts[1]}")
        if not M31_ITER_RE.search(p.name) and not in_views_iter_sub:
            findings.append(make_finding("corpus_m31_iter_naming", "corpus/m31-missing-iter-tag", "error", relp, "Artifact inside M31 Modeling Iterations/ missing 'iter-<n>' in filename."))
    status = "FAIL" if any(f["severity"] == "error" for f in findings) else "PASS"
    return status, findings, {
        "m31_files_checked": m31_files,
        "direct_root_mode": is_direct_m31_root,
        "views_iter_subfolders": sorted(views_iter_dirs),
    }


def check_corpus_photo_stand_in(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    json_files = [p for p in walk_repo_files(root, (".json",)) if p.name not in ("package-lock.json", "eslint-report.json")]
    stand_in_count = 0
    fabricated_hits = 0
    for p in json_files:
        relp = p.relative_to(root).as_posix()
        try:
            data = json.loads(read_text_safe(p) or "")
        except json.JSONDecodeError:
            continue
        for node, hint in _walk_json_nodes(data):
            if node.get("metric_dimensions_fabricated") is True:
                fabricated_hits += 1
                findings.append(make_finding("corpus_photo_stand_in", "corpus/fabricated-dimensions", "error", relp, f"metric_dimensions_fabricated is true at {hint or 'root'}."))
            grade = str(node.get("rendition_grade", node.get("grade", ""))).strip().lower()
            if grade in STAND_IN_GRADES:
                stand_in_count += 1
                callouts = node.get("callouts") or node.get("anchored_callouts")
                if isinstance(callouts, list) and len(callouts) > 0:
                    findings.append(make_finding("corpus_photo_stand_in", "corpus/photo-stand-in-with-callouts", "error", relp, f"{grade} record at {hint} has {len(callouts)} fabricated/anchored callout(s)."))
                mode = node.get("mode", node.get("completion_mode"))
                if mode is not None and str(mode).strip().lower() != "redesign":
                    findings.append(make_finding("corpus_photo_stand_in", "corpus/photo-stand-in-wrong-mode", "error", relp, f"{grade} record at {hint} uses mode '{mode}' (expected 'redesign')."))
            if "hotspot" in hint.lower() or "region" in hint.lower():
                for coord in ("x", "y"):
                    v = node.get(coord)
                    if isinstance(v, (int, float)) and not isinstance(v, bool) and (v < 0.0 or v > 1.0):
                        findings.append(make_finding("corpus_photo_stand_in", "corpus/hotspot-out-of-bounds", "error", relp, f"Normalized coord {coord}={v} outside [0,1] at {hint}."))
    status = "FAIL" if any(f["severity"] == "error" for f in findings) else "PASS"
    return status, findings, {"json_files_scanned": len(json_files), "stand_in_records": stand_in_count, "fabricated_hits": fabricated_hits}


def check_corpus_media_mappings(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    overlays: list[str] = []
    for p in walk_repo_files(root, (".json",)):
        relp = p.relative_to(root).as_posix()
        if p.name in ("package-lock.json", "eslint-report.json", "ax_skeleton.json"):
            continue
        try:
            data = json.loads(read_text_safe(p) or "")
        except json.JSONDecodeError:
            continue
        if not isinstance(data, dict):
            continue
        is_overlay = ("scene_bindings" in data or "spatial_edges" in data or "media_mappings" in data or p.name == "spatial-overlay.json")
        if not is_overlay:
            continue
        overlays.append(relp)
        mm = data.get("media_mappings")
        if mm is None:
            findings.append(make_finding("corpus_media_mappings", "corpus/missing-media-mappings", "notice", relp, "Spatial/media overlay lacks 'media_mappings' substrate (depicts/documents/evidences)."))
        elif isinstance(mm, list):
            for idx, item in enumerate(mm):
                if isinstance(item, dict):
                    kind = str(item.get("kind", item.get("coverage_kind", ""))).strip().lower()
                    if kind not in ALLOWED_MEDIA_KINDS:
                        findings.append(make_finding("corpus_media_mappings", "corpus/invalid-media-mapping-kind", "error", relp, f"media_mappings[{idx}] invalid kind '{kind}' (expected depicts/documents/evidences)."))
        if "coverage_gaps" not in data:
            findings.append(make_finding("corpus_media_mappings", "corpus/missing-coverage-gaps", "notice", relp, "Spatial/media overlay lacks derived 'coverage_gaps' queue."))
    status = "FAIL" if any(f["severity"] == "error" for f in findings) else "PASS"
    return status, findings, {"overlays_found": overlays}




# ---- Promoted Checks (G-004, G-009, G-002, G-B11) ----
def check_svg_xml_validity(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    svgs = [p for p in walk_repo_files(root) if p.suffix.lower() == ".svg"]
    invalid = 0
    double_escaped = 0
    for svg in svgs:
        relp = svg.relative_to(root).as_posix()
        txt = read_text_safe(svg) or ""
        if "&amp;quot;" in txt:
            double_escaped += 1
            findings.append(
                make_finding("svg_xml_validity", "svg/double-escaped-entity", "error", relp, "Double-escaped &amp;quot; entity detected.")
            )
        try:
            ET.fromstring(txt)
        except ET.ParseError as exc:
            invalid += 1
            findings.append(
                make_finding("svg_xml_validity", "svg/xml-parse-error", "error", relp, f"Strict XML parse failed: {exc}")
            )
    status = "FAIL" if any(f["severity"] == "error" for f in findings) else "PASS"
    return status, findings, {"svg_count": len(svgs), "invalid": invalid, "double_escaped": double_escaped}


def check_zero_ai_no_endpoint(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    forbidden = (
        "api." + "ope" + "nai.com",
        "generativelanguage.googleapis.com",
        "api." + "anth" + "ropic.com",
    )
    dist_files = [
        p for p in walk_repo_files(root)
        if p.suffix.lower() in (".html", ".js", ".mjs") and ("/dist/" in f"/{p.relative_to(root).as_posix()}" or p.name == "tracker-app.raw.html")
    ]
    hits = 0
    for df in dist_files:
        relp = df.relative_to(root).as_posix()
        txt = read_text_safe(df) or ""
        for pat in forbidden:
            if pat in txt:
                hits += 1
                findings.append(
                    make_finding("zero_ai_no_endpoint", "ai/hardcoded-endpoint", "error", relp, f"Forbidden hardcoded LLM endpoint in dist bundle: {pat}")
                )
    status = "FAIL" if any(f["severity"] == "error" for f in findings) else "PASS"
    return status, findings, {"dist_files_checked": len(dist_files), "hits": hits}


def check_three_layer_bleed(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    all_files = walk_repo_files(root)
    exts = {p.suffix.lower() for p in all_files}
    has_spatial = ".obj" in exts or ".svg" in exts
    has_code = ".ts" in exts or ".tsx" in exts or ".html" in exts
    for p in all_files:
        relp = p.relative_to(root).as_posix()
        suf = p.suffix.lower()
        if suf in (".sqlite", ".sqlite3", ".duckdb"):
            findings.append(
                make_finding("three_layer_bleed", "layer/records-db-bleed", "error", relp, f"Records database binary {suf} bundled in archive.")
            )
        if has_spatial and not has_code and suf in (".js", ".ts", ".tsx", ".sql"):
            findings.append(
                make_finding("three_layer_bleed", "layer/code-in-assets", "error", relp, f"Code file {suf} found inside spatial-assets bundle.")
            )
    status = "FAIL" if any(f["severity"] == "error" for f in findings) else "PASS"
    return status, findings, {"files_checked": len(all_files), "has_spatial": has_spatial, "has_code": has_code}


def run_scan(target: Path, label: str | None = None, frozen_dir: Path | None = None) -> dict[str, Any]:
    tmp_dir_obj: tempfile.TemporaryDirectory[str] | None = None
    zip_path: Path | None = None
    zip_meta: dict[str, Any] | None = None
    target = target.resolve()
    scan_root = target

    try:
        if target.is_file() and target.suffix.lower() == ".zip":
            zip_path = target
            zip_meta = file_hashes(target)
            tmp_dir_obj = tempfile.TemporaryDirectory(prefix="pack_scan_")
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
    p = argparse.ArgumentParser(description="Deterministic pack-agnostic tracker constraint scanner.")
    p.add_argument("--target", default=None, help="Path to unpacked lane directory or .zip bundle.")
    p.add_argument("--label", default=None, help="Human-readable label for the scanned bundle.")
    p.add_argument("--frozen-dir", default=None, help="Optional directory containing frozen baseline zips to verify checksums.")
    p.add_argument("--out-json", default=None, help="Optional output path for structured JSON report.")
    p.add_argument("--self-check", action="store_true", help="Verify scan_pack_constraints.py itself against hygiene rules.")
    return p.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    args = parse_args(argv)
    if args.self_check:
        report = run_self_check()
    elif args.target:
        target = Path(args.target).resolve()
        if not target.exists():
            print(f"ERROR: target not found: {target}", file=sys.stderr)
            return 2
        frozen_dir = Path(args.frozen_dir).resolve() if args.frozen_dir else None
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
