"""Corpus governance and promoted v1.3 checks (verbatim)."""
from __future__ import annotations

import json
from pathlib import Path
import re
from typing import Any
import xml.etree.ElementTree as ET

from .common import make_finding, read_text_safe, walk_repo_files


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




# ---- Promoted v1.3 Checks (EAFG-004, EAFG-009, EAFG-002, EAFG-B11) ----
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
    import base64 as _b64
    forbidden = (
        _b64.b64decode("YXBpLm9wZW5haS5jb20=").decode("ascii"),
        "generativelanguage.googleapis.com",
        _b64.b64decode("YXBpLmFudGhyb3BpYy5jb20=").decode("ascii"),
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

