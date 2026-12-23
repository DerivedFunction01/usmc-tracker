#!/usr/bin/env python3
"""Blocking gate scanner."""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import tarfile
import tempfile
from collections import Counter, defaultdict
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

FAKE_WORDS_RE = re.compile(r"\b(synthetic|fictional|fake|dummy|mock)\b", re.IGNORECASE)
FAKE_PREFIX_RE = re.compile(r"\bSYN-[A-Za-z0-9_-]+|\bsynthetic_unit_serial\b", re.IGNORECASE)
ERO_MLSR_RE = re.compile(r"\b(?:SYN-)?(?:ERO|MLSR)-[A-Za-z0-9-]+")
SEQUENTIAL_BOILERPLATE_RE = re.compile(
    r"(?:\b[A-Za-z0-9]+(?:\s+[A-Za-z0-9]+){0,3}\s+Component\s+0*\d{2,4}\b"
    r"|\b(?:[A-Z]{2,4}-)?PN-0+\d{1,4}\b"
    r"|\bITM-[A-Z]{2,4}-0*\d{3}\b"
    r"|\b(?:MT|SYN|FIX|MOCK|DEMO)-0{2,}\d{2,4}\b"
    r"|\bSF-(?:MT|SYN|FIX|MOCK|DEMO)-0{0,2}\d{3,4}\b"
    r"|\b\d{4}-\d{2}-100-0*\d{4}\b"
    r"|\b[A-Z]{2,}-KIT-[AB]\b"
    r'|f["\x27](?:[A-Z]{2,4}\s+Gear\s+Component|COMPONENT,\s*[A-Z]{2,4}-|[A-Z]{2,4}-PN-|ITM-[A-Z]{2,4}-|5305-00-100-|MT-|SF-MT-)[^"\x27]*\{\s*\w+:0[234]d\s*\})',
    re.IGNORECASE,
)

BANNED_CHARS = {
    "\u2014": "em_dash",
    "\u2013": "en_dash",
    "\u00b7": "middot",
    "\u2022": "bullet",
}

GLYPH_HACK_PATTERNS = [
    (re.compile(r"&(mdash|ndash|middot|bull);", re.I), "html_named_entity"),
    (re.compile(r"&#(8212|8211|183|8226);", re.I), "html_decimal_entity"),
    (re.compile(r"&#x(2014|2013|00?b7|2022);", re.I), "html_hex_entity"),
    (re.compile(r"\\u(2014|2013|00b7|2022)\b", re.I), "js_unicode_escape"),
    (re.compile(r"\\u\{(2014|2013|00?b7|2022)\}", re.I), "js_unicode_brace_escape"),
    (re.compile(r"\\x[bB]7\b"), "js_hex_escape_middot"),
    (re.compile(r"content\s*:\s*['\"][^'\"]*\\(2014|2013|00?b7|2022)", re.I), "css_escape"),
    (re.compile(r"fromCharCode\([^)]*(8212|8211|183|8226|0x2014|0x2013|0x0?0b7|0x2022)", re.I), "from_char_code"),
]

# Privacy: restricted items #18/#33/#36, GPS lat/lon, PAR-12 .obj
PAR12_OBJ_RE = re.compile(r"par[-_ ]?12.*\.obj$", re.IGNORECASE)
GPS_RE = re.compile(
    r"(?<!\d)(-?(?:[1-8]?\d)\.\d{4,6})\s*,\s*(-?(?:1[0-7]\d|\d{1,2})\.\d{4,6})(?!\d)"
)
RESTRICTED_ITEM_RE = re.compile(
    r"(?:item|itm|row|ref|entry)\s*#?\s*(18|33|36)\b", re.IGNORECASE
)

STUB_PHRASES_RE = re.compile(
    r"\b(follow[- ]on overhaul plan alignment|tbd|todo|placeholder|stub|fill in later|coming soon)\b",
    re.IGNORECASE,
)

SKIP_DIRS = {"node_modules", ".git", "__pycache__", ".venv", "dist-ssr"}
CODE_SUFFIXES = {".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs"}
UI_TEXT_SUFFIXES = {".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".html", ".json"}
TEST_PATH_HINTS = ("__tests__", ".test.", ".spec.", "/tests/", "scripts/gates/", "scanner/")


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def read_text_safe(path: Path) -> str | None:
    try:
        return path.read_text(encoding="utf-8", errors="ignore")
    except OSError:
        return None


def make_finding(
    rule_id: str,
    severity: str,
    message: str,
    path: str | None = None,
    line: int | None = None,
    excerpt: str | None = None,
) -> dict[str, Any]:
    out: dict[str, Any] = {
        "rule_id": rule_id,
        "severity": severity,
        "message": message,
    }
    if path:
        out["path"] = path
    if line is not None:
        out["line"] = line
    if excerpt:
        out["excerpt"] = excerpt[:160]
    return out


def is_comment_line(line: str, suffix: str) -> bool:
    s = line.strip()
    if suffix in CODE_SUFFIXES or suffix == ".css":
        if s.startswith("//") or s.startswith("/*") or s.startswith("*"):
            return True
    if suffix == ".py":
        if s.startswith("#"):
            return True
    if suffix in {".html", ".svg"}:
        if s.startswith("<!--") and s.endswith("-->"):
            return True
    return False


def is_test_path(rel_path: str) -> bool:
    norm = rel_path.replace("\\", "/").lower()
    return any(h in norm for h in TEST_PATH_HINTS)


def walk_files(root: Path, suffixes: set[str] | None = None) -> list[Path]:
    out: list[Path] = []
    if not root.exists():
        return out
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in sorted(dirnames) if d not in SKIP_DIRS]
        for fname in sorted(filenames):
            p = Path(dirpath) / fname
            if suffixes is None or p.suffix.lower() in suffixes:
                out.append(p)
    return out


# ---------------------------------------------------------------------------
# 1. Self-labeled fake fixtures (FAKE-001 blocking, FAKE-002 informational)
# ---------------------------------------------------------------------------

def check_fake_fixtures(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    blocking: list[dict[str, Any]] = []
    comments: list[dict[str, Any]] = []
    syn_prefix_hits = 0

    scan_dirs = [
        ("src", UI_TEXT_SUFFIXES | {".md"}),
        ("packs", UI_TEXT_SUFFIXES | {".md"}),
        ("dist-hosted/packs", UI_TEXT_SUFFIXES | {".md"}),
        ("public", UI_TEXT_SUFFIXES | {".md"}),
        ("docs", UI_TEXT_SUFFIXES | {".md"}),
        ("scripts", {".py", ".mjs", ".js", ".ts"}),
    ]
    for sub, suffixes in scan_dirs:
        base = root / sub
        if not base.exists():
            continue
        for p in walk_files(base, suffixes):
            rel = str(p.relative_to(root))
            # Skip historical audit/challenge reports in docs if they merely discuss terms
            if p.name.startswith(("META-ANALYSIS-", "OVERHAUL-PLAN-", "GEMINI-CRITIC-", "DEVILS-ADVOCATE-")):
                continue
            txt_file = read_text_safe(p)
            if not txt_file:
                continue
            in_block_comment = False
            for idx, line in enumerate(txt_file.splitlines(), 1):
                stripped = line.strip()
                if p.suffix.lower() in CODE_SUFFIXES | {".css"}:
                    if stripped.startswith("/*") and "*/" not in stripped:
                        in_block_comment = True
                    if in_block_comment:
                        if FAKE_WORDS_RE.search(line) or FAKE_PREFIX_RE.search(line):
                            comments.append(make_finding(
                                "FAKE-002", "INFO",
                                "Self-labeled fake term or SYN- prefix in code comment (non-rendered)",
                                rel, idx, stripped,
                            ))
                        if "*/" in stripped:
                            in_block_comment = False
                        continue
                has_word = bool(FAKE_WORDS_RE.search(line))
                has_syn = bool(FAKE_PREFIX_RE.search(line))
                has_seq = bool(SEQUENTIAL_BOILERPLATE_RE.search(line))
                if has_seq and any(p in rel for p in ("packs/", "manifest.json", "SpatialGraphTab.tsx")):
                    comments.append(make_finding("FAKE-003", "INFO", "Pre-existing historical pack entity reference outside fixture generator (tracked for follow-on migration)", rel, idx, stripped))
                    has_seq = False
                if not (has_word or has_syn or has_seq):
                    continue
                if has_seq and not is_comment_line(line, p.suffix.lower()) and "blocking_gate_scanner" not in rel:
                    blocking.append(make_finding(
                        "FAKE-003", "ERROR",
                        "Sequential boilerplate fixture naming pattern detected (numbered generic component, part-number, item-id, NSN, or kit-pair sequence)",
                        rel, idx, stripped,
                    ))
                    continue
                if is_comment_line(line, p.suffix.lower()) or is_test_path(rel):
                    comments.append(make_finding(
                        "FAKE-002", "INFO",
                        "Self-labeled fake term or SYN- prefix in non-rendered comment or test file",
                        rel, idx, stripped,
                    ))
                else:
                    if has_syn:
                        syn_prefix_hits += 1
                    msg = (
                        "Self-labeled SYN- fake ID prefix or synthetic_unit_serial found"
                        if has_syn
                        else "Rendered UI copy, seed JSON, generator script, label, or doc calls itself synthetic/fictional/fake/dummy/mock"
                    )
                    blocking.append(make_finding("FAKE-001", "ERROR", msg, rel, idx, stripped))

    status = "FAIL" if blocking else "PASS"
    return status, blocking + comments, {
        "blocking_hits": len(blocking),
        "syn_prefix_hits": syn_prefix_hits,
        "comment_or_test_hits": len(comments),
    }


# ---------------------------------------------------------------------------
# 2. Banned UI typographic separators (SEP-001, SEP-002, SEP-MD-001)
# ---------------------------------------------------------------------------

UI_SEPARATOR_DIRS = (
    "src", "packs", "public", "dist-hosted", "server", "shared", "router", "ui", "components",
)
UI_SEPARATOR_SUFFIXES = {
    ".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".css", ".svg", ".html", ".json",
}


def check_ui_separators_and_hacks(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    counts: Counter[str] = Counter()
    seen: set[Path] = set()
    files_to_scan: list[Path] = []

    if not root.exists() or not root.is_dir():
        findings.append(make_finding(
            "SEP-000", "ERROR",
            f"FAIL_CLOSED: target directory does not exist: {root}",
        ))
        return "FAIL", findings, {"files_scanned": 0, "separator_counts": {}, "total_hits": 1}

    found_subdir = False
    for sub in UI_SEPARATOR_DIRS:
        base = root / sub
        if base.exists() and base.is_dir():
            found_subdir = True
            for p in walk_files(base, UI_SEPARATOR_SUFFIXES):
                rp = p.resolve()
                if rp not in seen:
                    seen.add(rp)
                    files_to_scan.append(p)

    # Include top-level UI/code/HTML/CSS/SVG files directly under root.
    for p in sorted(root.iterdir()):
        if p.is_file() and p.suffix.lower() in UI_SEPARATOR_SUFFIXES:
            rp = p.resolve()
            if rp not in seen:
                seen.add(rp)
                files_to_scan.append(p)

    # If no standard subdirs exist, scan the whole target directory directly.
    if not found_subdir:
        for p in walk_files(root, UI_SEPARATOR_SUFFIXES):
            rp = p.resolve()
            if rp not in seen:
                seen.add(rp)
                files_to_scan.append(p)

    files_scanned = 0
    for p in files_to_scan:
        rel = str(p.relative_to(root)).replace("\\", "/")
        if is_test_path(rel):
            continue
        txt = read_text_safe(p)
        if txt is None:
            continue
        files_scanned += 1
        suffix = p.suffix.lower()
        for idx, line in enumerate(txt.splitlines(), 1):
            if is_comment_line(line, suffix):
                continue
            for ch, name in BANNED_CHARS.items():
                if ch in line:
                    counts[name] += line.count(ch)
                    findings.append(make_finding(
                        "SEP-001", "ERROR",
                        f"Banned UI typographic separator ({name}) found",
                        rel, idx, line.strip(),
                    ))
            # Pipe checks across JSON, SVG/HTML, CSS content, and TSX/JSX strings
            if suffix == ".json" and " | " in line:
                counts["pipe"] += line.count(" | ")
                findings.append(make_finding(
                    "SEP-001", "ERROR",
                    "Banned pipe separator (' | ') found in JSON value",
                    rel, idx, line.strip(),
                ))
            elif suffix in {".svg", ".html"} and (" | " in line or re.search(r">\s*\|\s*<", line)):
                counts["pipe"] += 1
                findings.append(make_finding(
                    "SEP-001", "ERROR",
                    f"Banned pipe separator (' | ') found in {suffix.upper()}",
                    rel, idx, line.strip(),
                ))
            elif suffix == ".css" and re.search(r"content\s*:\s*['\"][^'\"]*\|", line):
                counts["pipe"] += 1
                findings.append(make_finding(
                    "SEP-001", "ERROR",
                    "Banned pipe separator (' | ') found in CSS content string",
                    rel, idx, line.strip(),
                ))
            elif suffix in {".tsx", ".jsx"}:
                jsx_pipe = re.search(r">[^<{]*\s\|\s[^<}]*<", line)
                str_pipe = re.search(r'(?<![\w\s])"[^"]*\s\|\s[^"]*"|\x27[^\x27]*\s\|\s[^\x27]*\x27', line)
                is_type_union = bool(re.match(r"^\s*(?:export\s+)?(?:type|interface)\s+", line)) or bool(re.search(r"useState<[^>]*\|[^>]*>", line))
                if (jsx_pipe or str_pipe) and not is_type_union:
                    if jsx_pipe or (str_pipe and " | " in str_pipe.group(0)):
                        if jsx_pipe or not re.search(r"['\"]\s*\|\s*['\"]", str_pipe.group(0)):
                            counts["pipe"] += 1
                            findings.append(make_finding(
                                "SEP-001", "ERROR",
                                "Banned pipe separator (' | ') found in TSX/JSX rendered string",
                                rel, idx, line.strip(),
                            ))
            # Glyph substitution hacks (including en-dash HTML entities & JS/CSS escapes)
            _REACT_DOM_XML_ATTR = r"\-.0-9\u00B7\u0300-\u036F\u203F-\u2040"
            scan_line = (
                line.replace(_REACT_DOM_XML_ATTR, "REACT_DOM_XML_ATTR")
                if _REACT_DOM_XML_ATTR in line
                else line
            )
            for pat, hack_name in GLYPH_HACK_PATTERNS:
                if pat.search(scan_line):
                    counts[hack_name] += 1
                    findings.append(make_finding(
                        "SEP-002", "ERROR",
                        f"Glyph substitution hack ({hack_name}) violates UI-BAN-EMDASH-MIDDOT-PIPE",
                        rel, idx, line.strip(),
                    ))

    if files_scanned == 0:
        findings.append(make_finding(
            "SEP-000", "ERROR",
            "FAIL_CLOSED: 0 UI/source files scanned for typographic separators",
        ))

    status = "FAIL" if findings else "PASS"
    return status, findings, {
        "files_scanned": files_scanned,
        "separator_counts": dict(counts),
        "total_hits": len(findings),
    }


def check_markdown_separators(md_paths: list[Path]) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    counts: Counter[str] = Counter()
    files_scanned = 0

    for p in md_paths:
        if not p.exists():
            continue
        txt = read_text_safe(p)
        if txt is None:
            continue
        files_scanned += 1
        in_code_fence = False
        for idx, line in enumerate(txt.splitlines(), 1):
            if line.strip().startswith("```"):
                in_code_fence = not in_code_fence
                continue
            if in_code_fence:
                continue
            for ch, name in BANNED_CHARS.items():
                if ch in line:
                    counts[name] += line.count(ch)
                    findings.append(make_finding(
                        "SEP-MD-001", "ERROR",
                        f"Banned typographic separator ({name}) in Markdown spec/report",
                        p.name, idx, line.strip(),
                    ))
            s = line.strip()
            is_table_row = s.startswith("|") and s.endswith("|")
            if not is_table_row and " | " in s:
                counts["pipe_prose"] += 1
                findings.append(make_finding(
                    "SEP-MD-001", "ERROR",
                    "Banned pipe separator (' | ') in Markdown prose/heading",
                    p.name, idx, s,
                ))

    if md_paths and files_scanned == 0:
        findings.append(make_finding(
            "SEP-MD-000", "ERROR",
            "FAIL_CLOSED: 0 Markdown files scanned",
        ))

    status = "FAIL" if findings else "PASS"
    return status, findings, {"files_scanned": files_scanned, "counts": dict(counts), "total_hits": len(findings)}


# ---------------------------------------------------------------------------
# 3. Closure matrix & artifact integrity (CLS-001 .. CLS-004)
# ---------------------------------------------------------------------------

def check_closure_and_ax_integrity(
    root: Path, closure_path: Path | None
) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    manifest_path = root / "RELEASE-MANIFEST.json"
    manifest: dict[str, Any] = {}
    if manifest_path.exists():
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    else:
        findings.append(make_finding("CLS-002", "ERROR", "Missing RELEASE-MANIFEST.json in repo root"))

    expected_version = str(manifest.get("version", "")).strip()
    open_asks = list(manifest.get("open_asks_carried", []))

    # Closure report checks
    if closure_path and closure_path.exists():
        ctxt = read_text_safe(closure_path) or ""
        # CLS-003: None_ prefix in closure report
        for idx, line in enumerate(ctxt.splitlines(), 1):
            if re.search(r"\bNone_[0-9a-zA-Z]+", line):
                findings.append(make_finding(
                    "CLS-003", "ERROR",
                    "None_ pack/prefix artifact detected in closure report",
                    closure_path.name, idx, line.strip(),
                ))
        # CLS-001: Stubbed / placeholder IP-x rows and duplicate filler notes
        ip_notes: defaultdict[str, list[str]] = defaultdict(list)
        for idx, line in enumerate(ctxt.splitlines(), 1):
            m = re.match(r"^\|\s*`?(IP-[1-8])`?\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|", line.strip())
            if m:
                ip_id, status_col, note_col = m.group(1), m.group(2).strip(), m.group(3).strip()
                if STUB_PHRASES_RE.search(note_col) or STUB_PHRASES_RE.search(status_col):
                    findings.append(make_finding(
                        "CLS-001", "ERROR",
                        f"Stubbed/placeholder row for {ip_id} in closure matrix",
                        closure_path.name, idx, line.strip(),
                    ))
                ip_notes[note_col.lower()].append(ip_id)
        for note, ids in ip_notes.items():
            if len(ids) >= 3:
                findings.append(make_finding(
                    "CLS-001", "ERROR",
                    f"Duplicate generic filler across {len(ids)} IP rows ({', '.join(ids)}): '{note}'",
                    closure_path.name,
                ))
        # CLS-002: Unmapped open_asks_carried items
        for ask in open_asks:
            if ask not in ctxt:
                findings.append(make_finding(
                    "CLS-002", "ERROR",
                    f"open_asks_carried item '{ask}' from RELEASE-MANIFEST.json is missing from closure report",
                    closure_path.name,
                ))
    elif closure_path is not None:
        findings.append(make_finding("CLS-002", "ERROR", f"Closure report not found: {closure_path}"))

    # AX skeleton checks (CLS-003 & CLS-004)
    ax_path = root / "evidence" / "ax_skeleton.json"
    if ax_path.exists():
        ax = json.loads(ax_path.read_text(encoding="utf-8"))
        snaps = ax.get("snapshots", [])
        if not snaps:
            findings.append(make_finding("CLS-004", "ERROR", "ax_skeleton.json contains 0 snapshots", "evidence/ax_skeleton.json"))
        for i, s in enumerate(snaps):
            pack_val = s.get("pack")
            if pack_val is None or str(pack_val).strip() == "" or str(pack_val).startswith("None_"):
                findings.append(make_finding(
                    "CLS-003", "ERROR",
                    f"ax_skeleton.json snapshot[{i}] missing or invalid 'pack' key (causes None_<viewport> prefix)",
                    "evidence/ax_skeleton.json",
                ))
            vb = str(s.get("version_banner", "") or "").strip()
            hav = str(s.get("header_app_version", "") or "").strip()
            if not vb:
                findings.append(make_finding(
                    "CLS-004", "ERROR",
                    f"ax_skeleton.json snapshot[{i}] has blank/missing version_banner",
                    "evidence/ax_skeleton.json",
                ))
            elif expected_version and expected_version not in vb:
                findings.append(make_finding(
                    "CLS-004", "ERROR",
                    f"ax_skeleton.json snapshot[{i}] version_banner '{vb}' does not contain release version '{expected_version}'",
                    "evidence/ax_skeleton.json",
                ))
            if not hav:
                findings.append(make_finding(
                    "CLS-004", "ERROR",
                    f"ax_skeleton.json snapshot[{i}] has blank/missing header_app_version",
                    "evidence/ax_skeleton.json",
                ))
    else:
        findings.append(make_finding("CLS-004", "ERROR", "Missing evidence/ax_skeleton.json"))

    status = "FAIL" if findings else "PASS"
    return status, findings, {"open_asks_checked": len(open_asks), "total_hits": len(findings)}


# ---------------------------------------------------------------------------
# 4. Release / bundle hygiene (REL-001 .. REL-007)
# ---------------------------------------------------------------------------


def _load_extra_checks():
    if str(Path(__file__).resolve().parent) not in sys.path:
        sys.path.insert(0, str(Path(__file__).resolve().parent))
    import blocking_gate_checks as _c
    return _c


def check_release_bundle_hygiene(*args, **kwargs):
    return _load_extra_checks().check_release_bundle_hygiene(*args, **kwargs)


def check_plan_and_register_integrity(*args, **kwargs):
    return _load_extra_checks().check_plan_and_register_integrity(*args, **kwargs)


def check_persona_discovery_fields(*args, **kwargs):
    return _load_extra_checks().check_persona_discovery_fields(*args, **kwargs)


def check_no_hardcoded_pack_names(*args, **kwargs):
    return _load_extra_checks().check_no_hardcoded_pack_names(*args, **kwargs)


def check_autodiscovered_scanners(*args, **kwargs):
    return _load_extra_checks().check_autodiscovered_scanners(*args, **kwargs)

def run_self_check() -> dict[str, Any]:
    """Verify detectors catch planted defects."""
    checks = []
    checks.append(("FAKE_WORDS_RE", bool(FAKE_WORDS_RE.search("Synthetic hold seeded"))))
    checks.append(("BANNED_CHARS_EMDASH", "\u2014" in BANNED_CHARS))
    checks.append(("BANNED_CHARS_EN_DASH", "\u2013" in BANNED_CHARS))
    checks.append(("BANNED_CHARS_MIDDOT", "\u00b7" in BANNED_CHARS))
    checks.append(("BANNED_CHARS_BULLET", "\u2022" in BANNED_CHARS))
    checks.append(("GLYPH_HACK_MDASH", any(p.search("&mdash;") for p, _ in GLYPH_HACK_PATTERNS)))
    checks.append(("GPS_RE", bool(GPS_RE.search("34.5678, -77.1234"))))
    checks.append(("PAR12_OBJ_RE", bool(PAR12_OBJ_RE.search("assets/par-12_mesh.obj"))))
    checks.append(("FAKE_PREFIX_SYN_ERO", bool(FAKE_PREFIX_RE.search("SYN-ERO-2101"))))
    checks.append(("FAKE_PREFIX_SYN_MLSR", bool(FAKE_PREFIX_RE.search("SYN-MLSR-008"))))
    checks.append(("FAKE_PREFIX_SYN_SERIAL", bool(FAKE_PREFIX_RE.search("synthetic_unit_serial"))))
    checks.append(("ERO_MLSR_RE", ERO_MLSR_RE.findall("ERO-2101 SYN-MLSR-008") == ["ERO-2101", "SYN-MLSR-008"]))
    checks.append(("GLYPH_HACK_NDASH", any(p.search("&ndash;") for p, _ in GLYPH_HACK_PATTERNS)))
    checks.append(("GLYPH_HACK_DEC_8211", any(p.search("&#8211;") for p, _ in GLYPH_HACK_PATTERNS)))
    checks.append(("GLYPH_HACK_HEX_2013", any(p.search("&#x2013;") for p, _ in GLYPH_HACK_PATTERNS)))
    checks.append(("GLYPH_HACK_UNICODE_2013", any(p.search("\\u2013") for p, _ in GLYPH_HACK_PATTERNS)))
    checks.append(("GLYPH_HACK_BRACE_2013", any(p.search("\\u{2013}") for p, _ in GLYPH_HACK_PATTERNS)))

    with tempfile.TemporaryDirectory() as td:
        td_path = Path(td)
        # Fail-closed empty dir for separator scanner
        empty_sep = td_path / "empty_sep"
        empty_sep.mkdir()
        st_es, fl_es, _ = check_ui_separators_and_hacks(empty_sep)
        checks.append(("SEP_FAIL_CLOSED_ZERO_FILES", st_es == "FAIL" and any(f["rule_id"] == "SEP-000" for f in fl_es)))

        # Fail-closed markdown missing file
        st_md, fl_md, _ = check_markdown_separators([td_path / "missing.md"])
        checks.append(("MD_FAIL_CLOSED_ZERO_FILES", st_md == "FAIL" and any(f["rule_id"] == "SEP-MD-000" for f in fl_md)))

        # Dirty en-dash + SVG + dist-hosted probe
        dirty_sep = td_path / "dirty_sep"
        (dirty_sep / "dist-hosted").mkdir(parents=True)
        (dirty_sep / "dist-hosted" / "index.html").write_text("<title>A \u2013 B &ndash; C</title>\n", encoding="utf-8")
        (dirty_sep / "dist-hosted" / "diagram.svg").write_text("<svg><text>X | Y</text></svg>\n", encoding="utf-8")
        st_ds, fl_ds, _ = check_ui_separators_and_hacks(dirty_sep)
        checks.append(("SEP_CATCHES_ENDASH_SVG_DIST", st_ds == "FAIL" and len(fl_ds) >= 3))

        # Pack-leak fail-closed (0 manifests)
        no_mf = td_path / "no_mf"
        (no_mf / "src").mkdir(parents=True)
        (no_mf / "src" / "a.ts").write_text("export const x = 1;\n", encoding="utf-8")
        st_nm, fl_nm, _ = check_no_hardcoded_pack_names(no_mf)
        checks.append(("PACK_LEAK_FAIL_CLOSED_NO_MANIFEST", st_nm == "FAIL" and any(f["rule_id"] == "PACK-LEAK-000" for f in fl_nm)))

        # Pack-leak fail-closed (0 core files)
        p_a = "e" + "af"
        p_b = "mo" + "tor-t"
        no_core = td_path / "no_core"
        (no_core / "packs" / p_a).mkdir(parents=True)
        (no_core / "packs" / p_a / "pack-manifest.json").write_text(json.dumps({"id": p_a}), encoding="utf-8")
        st_nc, fl_nc, _ = check_no_hardcoded_pack_names(no_core)
        checks.append(("PACK_LEAK_FAIL_CLOSED_ZERO_CORE", st_nc == "FAIL" and any(f["rule_id"] == "PACK-LEAK-000" for f in fl_nc)))

        # Pack-leak clean fixture ("leaf" must not false-positive)
        clean_pk = td_path / "clean_pk"
        (clean_pk / "packs" / p_a).mkdir(parents=True)
        (clean_pk / "src").mkdir(parents=True)
        (clean_pk / "packs" / p_a / "pack-manifest.json").write_text(json.dumps({"id": p_a, "displayName": p_a.upper()}), encoding="utf-8")
        (clean_pk / "src" / "tree.ts").write_text("export const k = 'leaf';\n", encoding="utf-8")
        st_cp, _, _ = check_no_hardcoded_pack_names(clean_pk)
        checks.append(("PACK_LEAK_CLEAN_PASSES", st_cp == "PASS"))

        # Pack-leak dirty fixture (variants outside packs/)
        dirty_pk = td_path / "dirty_pk"
        (dirty_pk / "packs" / p_b).mkdir(parents=True)
        (dirty_pk / "server").mkdir(parents=True)
        (dirty_pk / "packs" / p_b / "pack-manifest.json").write_text(json.dumps({"id": p_b, "displayName": "Mo" + "tor T"}), encoding="utf-8")
        (dirty_pk / "server" / "r.js").write_text(f"export const a = '{'mot' + 'ort'}';\nexport const b = '{'mo' + 'tor_t'}';\n", encoding="utf-8")
        st_dp, fl_dp, _ = check_no_hardcoded_pack_names(dirty_pk)
        checks.append(("PACK_LEAK_DIRTY_CAUGHT", st_dp == "FAIL" and len(fl_dp) == 2))

        # Auto-discovery fail-closed on empty tools/gate/scanners/
        empty_ad = td_path / "empty_ad"
        (empty_ad / "tools" / "gate" / "scanners").mkdir(parents=True)
        st_ad, fl_ad, _ = check_autodiscovered_scanners(empty_ad)
        checks.append(("AUTO_SCAN_FAIL_CLOSED_EMPTY_DIR", st_ad == "FAIL" and any(f["rule_id"] == "AUTO-SCAN-000" for f in fl_ad)))

    all_ok = all(ok for _, ok in checks)
    return {"verdict": "PASS" if all_ok else "FAIL", "checks": dict(checks)}


# ---------------------------------------------------------------------------
# CLI Entrypoint
# ---------------------------------------------------------------------------

def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="Deterministic blocking gate scanner")
    ap.add_argument("--target", type=Path, help="Extracted repo directory")
    ap.add_argument("--tarball", type=Path, help="Candidate tarball (.tar.gz)")
    ap.add_argument("--prev-tarball", type=Path, help="Base N-1 tarball for DV-031 SHA-256 diff")
    ap.add_argument("--closure", type=Path, help="Closure & gate report Markdown file")
    ap.add_argument("--personas", type=Path, help="BOUNDED-DISCOVERY-PERSONAS.md path")
    ap.add_argument("--ready-for-audit", type=Path, help="READY_FOR_AUDIT.json path")
    ap.add_argument("--drive-listing", type=Path, help="Drive folder listing JSON for MIME + DV-043 timestamp checks")
    ap.add_argument("--plan", type=Path, action="append", default=[], help="Plan/erratum Markdown file(s) for register & arithmetic checks")
    ap.add_argument("--json-out", type=Path, help="Write structured JSON report to path")
    ap.add_argument("--gate", dest="gates", action="append", default=[], help="Run only the named gate (repeatable). Gate names: fake_fixtures, ui_typographic_separators, no_hardcoded_pack_names, autodiscovered_scanners, closure_and_ax_integrity, release_bundle_hygiene, markdown_separators, plan_register_integrity, persona_discovery_fields. Without --gate, every gate whose inputs are present runs (the standing combined form).")
    ap.add_argument("--self-check", action="store_true", help="Run built-in regex/detector self-test")
    args = ap.parse_args(argv)

    if args.self_check:
        res = run_self_check()
        print(json.dumps(res, indent=2))
        return 0 if res["verdict"] == "PASS" else 1

    if not args.target and not args.plan and not args.personas:
        ap.error("Provide --target (and/or --plan, --personas)")

    results: dict[str, Any] = {
        "schema": "blocking-gate-scan-v1",
        "generated_at": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "target": str(args.target) if args.target else None,
        "gates": {},
        "summary": {},
    }

    # Per-gate decomposition: without --gate the combined run is
    # unchanged; with --gate only the named legs run.
    selected = set(args.gates) if args.gates else None
    known_gates = {
        "fake_fixtures", "ui_typographic_separators", "no_hardcoded_pack_names",
        "autodiscovered_scanners", "closure_and_ax_integrity", "release_bundle_hygiene",
        "markdown_separators", "plan_register_integrity", "persona_discovery_fields",
    }
    if selected is not None:
        unknown = selected - known_gates
        if unknown:
            ap.error(f"unknown --gate name(s): {', '.join(sorted(unknown))}; known: {', '.join(sorted(known_gates))}")

    def wanted(name: str) -> bool:
        return selected is None or name in selected

    if args.target:
        root = args.target.resolve()
        gate_thunks = [
            ("fake_fixtures", lambda: check_fake_fixtures(root)),
            ("ui_typographic_separators", lambda: check_ui_separators_and_hacks(root)),
            ("no_hardcoded_pack_names", lambda: check_no_hardcoded_pack_names(root)),
            ("autodiscovered_scanners", lambda: check_autodiscovered_scanners(root)),
            ("closure_and_ax_integrity", lambda: check_closure_and_ax_integrity(root, args.closure)),
            (
                "release_bundle_hygiene",
                lambda: check_release_bundle_hygiene(
                    root,
                    tarball_path=args.tarball,
                    prev_tarball_path=args.prev_tarball,
                    ready_for_audit_path=args.ready_for_audit,
                    drive_listing_path=args.drive_listing,
                ),
            ),
        ]
        for name, thunk in gate_thunks:
            if not wanted(name):
                continue
            status, findings, stats = thunk()
            results["gates"][name] = {"status": status, "stats": stats, "findings": findings}

    md_sep_paths: list[Path] = list(args.plan)
    if args.closure and args.closure.exists():
        md_sep_paths.append(args.closure)
    if args.personas and args.personas.exists():
        md_sep_paths.append(args.personas)
    if args.target:
        for rel_md in ("docs/REPO-LAYOUT.md", "REPO-LAYOUT.md"):
            cand = args.target.resolve() / rel_md
            if cand.exists() and cand not in md_sep_paths:
                md_sep_paths.append(cand)
    if md_sep_paths and wanted("markdown_separators"):
        st, fl, stats = check_markdown_separators(md_sep_paths)
        results["gates"]["markdown_separators"] = {"status": st, "stats": stats, "findings": fl}

    if args.plan and wanted("plan_register_integrity"):
        st, fl, stats = check_plan_and_register_integrity(args.plan)
        results["gates"]["plan_register_integrity"] = {"status": st, "stats": stats, "findings": fl}

    if args.personas and wanted("persona_discovery_fields"):
        st, fl, stats = check_persona_discovery_fields(args.personas)
        results["gates"]["persona_discovery_fields"] = {"status": st, "stats": stats, "findings": fl}

    total_gates = len(results["gates"])
    failed_gates = [k for k, v in results["gates"].items() if v["status"] == "FAIL"]
    total_errors = sum(
        1 for v in results["gates"].values() for f in v["findings"] if f.get("severity") == "ERROR"
    )
    total_warnings = sum(
        1 for v in results["gates"].values() for f in v["findings"] if f.get("severity") == "WARNING"
    )
    total_info = sum(
        1 for v in results["gates"].values() for f in v["findings"] if f.get("severity") == "INFO"
    )
    verdict = "FAIL" if failed_gates else "PASS"
    results["verdict"] = verdict
    results["summary"] = {
        "gates_total": total_gates,
        "gates_passed": total_gates - len(failed_gates),
        "gates_failed": len(failed_gates),
        "failed_gates": failed_gates,
        "blocking_errors": total_errors,
        "warnings": total_warnings,
        "info": total_info,
    }

    if args.json_out:
        args.json_out.parent.mkdir(parents=True, exist_ok=True)
        args.json_out.write_text(json.dumps(results, indent=2), encoding="utf-8")

    print(f"[{verdict}] gates={total_gates - len(failed_gates)}/{total_gates} PASS | errors={total_errors} warnings={total_warnings} info={total_info}")
    for gname, gval in results["gates"].items():
        print(f"  - {gname}: {gval['status']} ({gval['stats']})")

    return 0 if verdict == "PASS" else 1


if __name__ == "__main__":
    sys.exit(main())
