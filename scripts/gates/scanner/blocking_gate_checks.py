#!/usr/bin/env python3
"""Helper check modules split from blocking_gate_scanner.py to stay under 800-line cap."""
from __future__ import annotations

import json
import os
import shutil
import re
import subprocess
import sys
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any

from blocking_gate_scanner import (
    BANNED_CHARS,
    CODE_SUFFIXES,
    FAKE_PREFIX_RE,
    FAKE_WORDS_RE,
    GLYPH_HACK_PATTERNS,
    SEQUENTIAL_BOILERPLATE_RE,
    SKIP_DIRS,
    STUB_PHRASES_RE,
    UI_SEPARATOR_SUFFIXES,
    UI_TEXT_SUFFIXES,
    is_comment_line,
    is_test_path,
    make_finding,
    read_text_safe,
)

from blocking_gate_hygiene import check_release_bundle_hygiene  # noqa: F401  (split under the line cap; re-exported for the scanner wrapper)


def check_plan_and_register_integrity(
    plan_paths: list[Path],
) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    files_checked = 0

    for p in plan_paths:
        if not p.exists():
            continue
        files_checked += 1
        txt = read_text_safe(p) or ""
        lines = txt.splitlines()

        # PLN-001: Detect duplicate register row IDs inside Markdown tables in the same file
        row_ids: defaultdict[str, list[int]] = defaultdict(list)
        for idx, line in enumerate(lines, 1):
            m = re.match(r"^\|\s*`?((?:RP|DV|[A-Z]{2,4}G|MT|ZP|CB)-\d+)`?\s*\|", line.strip())
            if m:
                row_ids[m.group(1)].append(idx)
        for rid, lnos in row_ids.items():
            if len(lnos) > 1:
                findings.append(make_finding(
                    "PLN-001", "ERROR",
                    f"Duplicate/colliding register ID '{rid}' appears on lines {lnos}",
                    p.name, lnos[0],
                ))

        # PLN-002: Detect known Dec 22 arithmetic / double-pricing defects
        # Skip ERRATUM / CHALLENGE docs that quote defective text solely to cure/attack it
        is_erratum = "ERRATUM" in p.name.upper() or "CHALLENGE" in p.name.upper() or "DISAMBIGUATION" in p.name.upper()
        if not is_erratum:
            # Dynamic vocabulary check: flag if document declares a standing-whole count and also labels that exact count as "open rows"
            standing_nums = set(re.findall(r"standing[- ]whole[^\d\n]{0,12}(\d+)", txt, re.I))
            for idx, line in enumerate(lines, 1):
                for m_open in re.finditer(r"\b(\d+)\s+open\s+rows\b", line, re.I):
                    num = m_open.group(1)
                    if num in standing_nums:
                        findings.append(make_finding(
                            "PLN-002", "ERROR",
                            f"Arithmetic/vocabulary mismatch: '{num} open rows' conflates standing-whole ({num}) with open count",
                            p.name, idx, line.strip(),
                        ))
            # Dynamic step-table arithmetic check for priced prefix series (e.g. IP-1..IP-N or OH-01..OH-NN)
            for series_prefix, min_items in (("IP", 4), ("OH", 4)):
                series_prices: dict[str, float] = {}
                pat = rf"(?:^|\|)\s*`?({series_prefix}-\d{{1,2}})`?\b[^\n]{{0,60}}?\b(\d+(?:\.\d+)?)\s*(?:lane|pts|points)"
                for m in re.finditer(pat, txt, re.M):
                    if m.group(1) not in series_prices:
                        try:
                            series_prices[m.group(1)] = float(m.group(2))
                        except ValueError:
                            pass
                if len(series_prices) >= min_items:
                    calc_sum = round(sum(series_prices.values()), 2)
                    tot_pat = rf"{series_prefix}-\d{{1,2}}\s+(?:to|\.\.|-)\s+{series_prefix}-\d{{1,2}}\s+(?:total|at)\s+(\d+(?:\.\d+)?)"
                    for m_tot in re.finditer(tot_pat, txt, re.I):
                        stated = float(m_tot.group(1))
                        if abs(stated - calc_sum) > 0.01:
                            findings.append(make_finding(
                                "PLN-002", "ERROR",
                                f"{series_prefix} series extracted sum ({calc_sum}) differs from stated total ({stated})",
                                p.name,
                            ))
                            break
        # Dynamic duplicate-ID range check: flag un-disambiguated range references that overlap any colliding register IDs
        if not is_erratum:
            dup_ids = {rid for rid, lnos in seen_ids.items() if len(lnos) > 1}
            for m_rng in re.finditer(r"\b([A-Z]{2,5})-(\d{1,4})\s*(?:to|\.\.|-)\s*(?:\1-)?(\d{1,4})\b", txt):
                pfx, s_str, e_str = m_rng.group(1), m_rng.group(2), m_rng.group(3)
                try:
                    start_n, end_n = int(s_str), int(e_str)
                except ValueError:
                    continue
                if 0 < end_n - start_n <= 50:
                    covered = {f"{pfx}-{n}" for n in range(start_n, end_n + 1)}
                    colliding = sorted(covered & dup_ids)
                    if colliding:
                        findings.append(make_finding(
                            "PLN-001", "ERROR",
                            f"Un-disambiguated range reference '{m_rng.group(0)}' overlaps colliding ID(s): {', '.join(colliding[:5])}",
                            p.name,
                        ))

    blocking_count = sum(1 for f in findings if f["severity"] == "ERROR")
    status = "FAIL" if blocking_count else "PASS"
    return status, findings, {"files_checked": files_checked, "blocking_hits": blocking_count}


# ---------------------------------------------------------------------------
# 6. Persona discovery required fields (PER-001 .. PER-007)
# ---------------------------------------------------------------------------

PERSONA_REQUIRED_CHECKS = [
    ("PER-001", "Elapsed lead time on incumbents", re.compile(r"elapsed\s+lead\s+time", re.I)),
    ("PER-002", "Build-side scroll / lead-time / wait-share", re.compile(r"scroll.*wait[- ]share|build[- ]side.*(scroll|lead[- ]time|wait)", re.I)),
    ("PER-003", "Handoff C&A (coordination / approval)", re.compile(r"handoff\s+(?:c&a|point|and\s+approval|coordination)", re.I)),
    ("PER-004", "Failure-mode cause", re.compile(r"failure[- ]mode\s+cause|cause\s+of\s+failure|fail\s+point", re.I)),
    ("PER-005", "Per-run / cycle counts and costs", re.compile(r"per[- ]run|cycle\s+(?:count|cost)|clicks\s+and\s+scrolls", re.I)),
    ("PER-006", "Waste-prompt coverage", re.compile(r"waste\s+prompt", re.I)),
    ("PER-007", "Migration cost", re.compile(r"migration\s+cost", re.I)),
]


def check_persona_discovery_fields(personas_path: Path | None) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    if personas_path is None or not personas_path.exists():
        findings.append(make_finding("PER-000", "ERROR", f"BOUNDED-DISCOVERY-PERSONAS.md not found: {personas_path}"))
        return "FAIL", findings, {"present": 0, "required": len(PERSONA_REQUIRED_CHECKS)}

    txt = read_text_safe(personas_path) or ""
    present = 0
    for rule_id, label, pat in PERSONA_REQUIRED_CHECKS:
        if pat.search(txt):
            present += 1
        else:
            findings.append(make_finding(
                rule_id, "ERROR",
                f"Missing required persona_discovery field in {personas_path.name}: {label}",
                personas_path.name,
            ))

    # Also check each persona section (P1, P2, P3) has elapsed lead time or explicit RC/unmeasured marker
    persona_blocks = re.split(r"(?m)^##+\s+(?=.*?\bP[123]\b)", txt)
    p_checked = 0
    for blk in persona_blocks[1:]:
        hdr = blk.splitlines()[0].strip() if blk.splitlines() else "unknown"
        if re.search(r"\b(P1|P2|P3)\b", hdr):
            p_checked += 1
            if not re.search(r"(elapsed\s+lead\s+time|minutes?|min\b|rc-0\d|unmeasured|unsupported)", blk, re.I):
                findings.append(make_finding(
                    "PER-001", "ERROR",
                    f"Persona section '{hdr[:60]}' lacks elapsed lead time (or explicit unmeasured/RC marker)",
                    personas_path.name,
                ))

    status = "FAIL" if findings else "PASS"
    return status, findings, {
        "present": present,
        "required": len(PERSONA_REQUIRED_CHECKS),
        "persona_sections_checked": p_checked,
    }


# ---------------------------------------------------------------------------
# 7. Dynamic pack-declared hardcoded-name leak scanner (PACK-LEAK-000 / 001)
# ---------------------------------------------------------------------------

PACK_STOP_WORDS = {
    "pack", "packs", "default", "app", "core", "tracker", "inventory",
    "data", "test", "demo", "base", "ui", "web", "main", "unit", "item",
    "items", "mode", "view", "type", "v1", "v2", "v3",
}
PACK_MANIFEST_KEYS = {
    "id", "packid", "pack_id", "slug", "name", "displayname", "display_name",
    "shortname", "short_name", "title", "label", "alias", "aliases",
    "brand", "branding", "keywords", "code",
}
PACK_LEAK_SKIP_DIRS = SKIP_DIRS | {"docs", "evidence", "coverage", "downloads", "tests", "__tests__"}
PACK_LEAK_SUFFIXES = UI_SEPARATOR_SUFFIXES | {".py"}


def _collect_strings(val: Any, out: list[str]) -> None:
    if isinstance(val, str):
        s = val.strip()
        if s:
            out.append(s)
    elif isinstance(val, list):
        for item in val:
            _collect_strings(item, out)
    elif isinstance(val, dict):
        for v in val.values():
            _collect_strings(v, out)


def _expand_pack_variants(raw_term: str) -> list[str]:
    clean = raw_term.strip().lower()
    if len(clean) < 2 or clean in PACK_STOP_WORDS:
        return []
    variants = {clean}
    parts = [p for p in re.split(r"[-_\s]+", clean) if p]
    if len(parts) > 1:
        variants.update([
            "-".join(parts),
            " ".join(parts),
            "_".join(parts),
            "".join(parts),
        ])
    return sorted(v for v in variants if len(v) >= 2 and v not in PACK_STOP_WORDS)


def _build_pack_token_re(variant: str) -> re.Pattern[str]:
    esc = re.escape(variant)
    if len(variant) <= 4 and re.fullmatch(r"[a-z0-9]+", variant):
        return re.compile(
            rf"(?<![A-Za-z0-9]){esc}(?![a-z0-9])|(?<![A-Za-z0-9]){esc}(?=[A-Z_\-\s\"'\/:.)\]]|$)",
            re.IGNORECASE,
        )
    return re.compile(rf"(?<![A-Za-z0-9]){esc}(?![A-Za-z0-9])", re.IGNORECASE)


def _token_segments(name: str) -> set[str]:
    segments: set[str] = set()
    for part in re.split(r"[^A-Za-z0-9]+", str(name)):
        if not part:
            continue
        segments.add(part.lower())
        for sub in re.sub(r"([a-z0-9])([A-Z])", r"\1 \2", part).split(" "):
            if sub:
                segments.add(sub.lower())
    return segments


def _machinery_standing(root: Path, term: str) -> list[str]:
    """Pre-existence test, mirroring the canonical JS scanner's rule."""
    evidence: list[str] = []
    text_exts = {".mjs", ".cjs", ".js", ".jsx", ".ts", ".tsx", ".py"}
    for home in ("tools", "scripts"):
        base = root / home
        if not base.is_dir():
            continue
        for dirpath, dirnames, filenames in os.walk(base):
            dirnames[:] = [d for d in sorted(dirnames) if d not in {"node_modules", ".git", "__pycache__"}]
            cur = Path(dirpath)
            for name in sorted(dirnames) + sorted(filenames):
                if term in _token_segments(name) and len(evidence) < 4:
                    rel = str((cur / name).relative_to(root)).replace("\\", "/")
                    if rel not in evidence:
                        evidence.append(rel)
            for fname in sorted(filenames):
                if len(evidence) >= 4:
                    break
                if Path(fname).suffix.lower() not in text_exts:
                    continue
                txt = read_text_safe(cur / fname)
                if txt is None:
                    continue
                code_only = re.sub(r"([\"'`])(?:\\.|(?!\1)[^\\])*\1", '""', txt)
                for ident in re.findall(r"[A-Za-z_$][A-Za-z0-9_$]*", code_only):
                    if term in _token_segments(ident):
                        rel = str((cur / fname).relative_to(root)).replace("\\", "/")
                        if rel not in evidence:
                            evidence.append(rel)
                        break
    return evidence


def check_no_hardcoded_pack_names(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    packs_dir = root / "packs"
    manifests: list[str] = []
    term_entries: list[tuple[str, str, str, re.Pattern[str]]] = []
    seen_dedup: set[str] = set()
    excluded_terms: list[dict[str, Any]] = []

    # Derivation rule: canonical form in the JS scanner; never an
    # allowlist entry (see docs/SCANNERS.md, pack-leakage row).
    shared_substrate: set[str] = set()
    if packs_dir.exists() and packs_dir.is_dir():
        mounted_by: dict[str, list[str]] = {}
        manifest_data: dict[str, Any] = {}
        for entry in sorted(packs_dir.iterdir()):
            if not entry.is_dir():
                continue
            mf = entry / "pack-manifest.json"
            if not mf.exists():
                continue
            try:
                manifest_data[entry.name] = json.loads(mf.read_text(encoding="utf-8"))
            except (OSError, json.JSONDecodeError):
                continue
        for entry_name, data in manifest_data.items():
            mounts = data.get("mounts") if isinstance(data, dict) else None
            if isinstance(mounts, list):
                for target in mounts:
                    if isinstance(target, str) and target.strip() and target.strip() != entry_name:
                        mounted_by.setdefault(target.strip(), []).append(entry_name)
        shared_substrate = {name for name in manifest_data if name in mounted_by}

    standing_cache: dict[str, list[str]] = {}

    if packs_dir.exists() and packs_dir.is_dir():
        for entry in sorted(packs_dir.iterdir()):
            if not entry.is_dir():
                continue
            mf = entry / "pack-manifest.json"
            if not mf.exists():
                continue
            try:
                data = json.loads(mf.read_text(encoding="utf-8"))
            except (OSError, json.JSONDecodeError):
                continue
            rel_mf = str(mf.relative_to(root)).replace("\\", "/")
            manifests.append(rel_mf)
            pack_id_names = {entry.name.lower()}
            if isinstance(data, dict) and isinstance(data.get("pack_id"), str) and data["pack_id"].strip():
                pack_id_names.add(data["pack_id"].strip().lower())
            raw_terms: list[tuple[str, bool]] = [(entry.name, True)]
            if isinstance(data, dict):
                for k, v in data.items():
                    if k.lower() in PACK_MANIFEST_KEYS:
                        collected: list[str] = []
                        _collect_strings(v, collected)
                        for raw in collected:
                            raw_terms.append((raw, raw.strip().lower() in pack_id_names))
            is_shared = entry.name in shared_substrate
            for raw, from_pack_id in raw_terms:
                for variant in _expand_pack_variants(raw):
                    dk = f"{entry.name}::{variant}"
                    if dk in seen_dedup:
                        continue
                    seen_dedup.add(dk)
                    if is_shared:
                        excluded_terms.append({"pack_id": entry.name, "variant": variant, "ground": "shared-substrate"})
                        continue
                    if from_pack_id and re.fullmatch(r"[a-z0-9]+", variant):
                        if variant not in standing_cache:
                            standing_cache[variant] = _machinery_standing(root, variant)
                        if standing_cache[variant]:
                            excluded_terms.append({"pack_id": entry.name, "variant": variant, "ground": "pre-existing-machinery-vocabulary", "evidence": standing_cache[variant]})
                            continue
                    term_entries.append((entry.name, rel_mf, variant, _build_pack_token_re(variant)))

    if not manifests:
        findings.append(make_finding(
            "PACK-LEAK-000", "ERROR",
            "FAIL_CLOSED: 0 pack-manifest.json files found under packs/",
        ))
        return "FAIL", findings, {"manifests_loaded": 0, "files_scanned": 0, "terms_checked": 0, "excluded_terms": excluded_terms, "shared_substrate_packs": sorted(shared_substrate)}

    files_scanned = 0
    for dirpath, dirnames, filenames in os.walk(root):
        cur = Path(dirpath)
        rel_dir = "" if cur == root else str(cur.relative_to(root)).replace("\\", "/")
        if rel_dir == "packs" or rel_dir.startswith("packs/"):
            dirnames[:] = []
            continue
        if rel_dir == "dist-hosted/packs" or rel_dir.startswith("dist-hosted/packs/"):
            dirnames[:] = []
            continue
        dirnames[:] = [
            d for d in sorted(dirnames)
            if d not in PACK_LEAK_SKIP_DIRS
            and f"{rel_dir}/{d}".lstrip("/") not in {"packs", "dist-hosted/packs"}
        ]
        for fname in sorted(filenames):
            if fname == "package-lock.json":
                continue
            p = cur / fname
            if p.suffix.lower() not in PACK_LEAK_SUFFIXES:
                continue
            txt = read_text_safe(p)
            if txt is None:
                continue
            files_scanned += 1
            rel = str(p.relative_to(root)).replace("\\", "/")
            in_open_asks = False
            for idx, line in enumerate(txt.splitlines(), 1):
                sline = line.strip()
                if not sline:
                    continue
                if rel == "RELEASE-MANIFEST.json":
                    if '"open_asks_carried"' in sline and '[' in sline:
                        in_open_asks = True
                        if ']' in sline:
                            in_open_asks = False
                        continue
                    if in_open_asks:
                        if ']' in sline:
                            in_open_asks = False
                            continue
                        if re.fullmatch(r'"[A-Z]{2,6}-[A-Za-z0-9-]+",?', sline):
                            continue
                for pack_id, rel_mf, variant, rx in term_entries:
                    if rx.search(line):
                        findings.append(make_finding(
                            "PACK-LEAK-001", "ERROR",
                            f"Hardcoded pack-declared variant '{variant}' from {rel_mf} (pack={pack_id}) found outside packs/",
                            rel, idx, line.strip(),
                        ))
                        break

    if files_scanned == 0:
        findings.append(make_finding(
            "PACK-LEAK-000", "ERROR",
            "FAIL_CLOSED: 0 core files scanned outside packs/",
        ))

    status = "FAIL" if findings else "PASS"
    return status, findings, {
        "manifests_loaded": len(manifests),
        "terms_checked": len(term_entries),
        "excluded_terms": excluded_terms,
        "shared_substrate_packs": sorted(shared_substrate),
        "files_scanned": files_scanned,
        "hits": len(findings),
    }


# ---------------------------------------------------------------------------
# 8. Auto-discovery runner for tools/gate/scanners/ (AUTO-SCAN-000 / 001)
# ---------------------------------------------------------------------------

def check_autodiscovered_scanners(root: Path) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    scanners_dir = root / "tools" / "gate" / "scanners"
    findings: list[dict[str, Any]] = []
    if not scanners_dir.exists() or not scanners_dir.is_dir():
        return "PASS", findings, {"scanners_dir_present": False, "scanners_run": 0, "results": {}}

    discovered = sorted(
        p for p in scanners_dir.iterdir()
        if p.is_file()
        and not p.name.startswith("_")
        and p.suffix.lower() in {".mjs", ".js", ".py"}
    )
    if not discovered:
        findings.append(make_finding(
            "AUTO-SCAN-000", "ERROR",
            "FAIL_CLOSED: tools/gate/scanners/ exists but contains 0 executable scanners",
            "tools/gate/scanners",
        ))
        return "FAIL", findings, {"scanners_dir_present": True, "scanners_run": 0, "results": {}}

    node_bin = shutil.which("node")
    results_map: dict[str, str] = {}
    for s_path in discovered:
        rel = str(s_path.relative_to(root)).replace("\\", "/")
        if s_path.suffix.lower() in {".mjs", ".js"}:
            if not node_bin:
                results_map[rel] = "MISSING_NODE"
                findings.append(make_finding(
                    "AUTO-SCAN-001", "ERROR",
                    f"Node runtime unavailable to execute discovered scanner {rel}",
                    rel,
                ))
                continue
            cmd = [node_bin, str(s_path), "--target", str(root)]
            if s_path.name == "repo-portability-denylist.mjs":
                tracked_rules = root / "tools" / "gate" / "scanners" / "repo-portability-denylist.json"
                cmd.extend(["--denylist", str(tracked_rules)])
                env_extra = os.environ.get("PORTABILITY_DENYLIST_PATH", "").strip()
                local_extra = root / ".local" / "portability-denylist.json"
                if env_extra:
                    cmd.extend(["--extra-denylist", env_extra])
                elif local_extra.is_file():
                    cmd.extend(["--extra-denylist", str(local_extra)])
        else:
            cmd = [sys.executable, str(s_path), "--target", str(root)]

        proc = subprocess.run(cmd, capture_output=True, text=True, timeout=120, shell=False)
        if proc.returncode != 0:
            results_map[rel] = f"FAIL(rc={proc.returncode})"
            detail = (proc.stderr or proc.stdout or "").strip().splitlines()
            excerpt = detail[-1] if detail else f"exit={proc.returncode}"
            findings.append(make_finding(
                "AUTO-SCAN-001", "ERROR",
                f"Auto-discovered scanner {rel} failed with exit code {proc.returncode}",
                rel, None, excerpt,
            ))
        else:
            results_map[rel] = "PASS"

    status = "FAIL" if findings else "PASS"
    return status, findings, {
        "scanners_dir_present": True,
        "scanners_run": len(discovered),
        "results": results_map,
    }


# ---------------------------------------------------------------------------
# Self-check
# ---------------------------------------------------------------------------

