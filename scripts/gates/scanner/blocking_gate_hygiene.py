"""Release-bundle hygiene checks (REL-001..REL-008), split from blocking_gate_checks.py under the line cap."""
from __future__ import annotations

import hashlib
import json
import os
import re
import tarfile
from pathlib import Path
from typing import Any

from blocking_gate_scanner import (
    ERO_MLSR_RE,
    GPS_RE,
    PAR12_OBJ_RE,
    RESTRICTED_ITEM_RE,
    SKIP_DIRS,
    make_finding,
    read_text_safe,
    sha256_file,
    walk_files,
)

def check_release_bundle_hygiene(
    root: Path,
    tarball_path: Path | None = None,
    prev_tarball_path: Path | None = None,
    ready_for_audit_path: Path | None = None,
    drive_listing_path: Path | None = None,
) -> tuple[str, list[dict[str, Any]], dict[str, Any]]:
    findings: list[dict[str, Any]] = []
    meta: dict[str, Any] = {}

    manifest_path = root / "RELEASE-MANIFEST.json"
    manifest: dict[str, Any] = {}
    if manifest_path.exists():
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    version = str(manifest.get("version", "")).strip()

    # REL-004: Zero symlinks in tarball + extracted tree
    symlink_count = 0
    if tarball_path and tarball_path.exists():
        tar_sha = sha256_file(tarball_path)
        meta["tarball_sha256"] = tar_sha
        meta["tarball_bytes"] = tarball_path.stat().st_size
        with tarfile.open(tarball_path, "r:*") as tf:
            for member in tf.getmembers():
                if member.issym() or member.islnk():
                    symlink_count += 1
                    findings.append(make_finding(
                        "REL-004", "ERROR",
                        f"Symlink/hardlink inside tarball: {member.name} -> {member.linkname}",
                        tarball_path.name,
                    ))
                # Privacy: PAR-12 .obj
                if PAR12_OBJ_RE.search(member.name):
                    findings.append(make_finding(
                        "REL-005", "ERROR",
                        f"PAR-12 .obj asset forbidden in bundle: {member.name}",
                        tarball_path.name,
                    ))
        # REL-001: DV-031 SHA-256 non-equality vs N-1
        base_sha = (manifest.get("base_checkpoint") or {}).get("tarball_sha256")
        if base_sha and tar_sha == base_sha:
            findings.append(make_finding(
                "REL-001", "ERROR",
                f"DV-031 FAIL: candidate tarball SHA-256 matches base_checkpoint N-1 ({tar_sha[:16]})",
                tarball_path.name,
            ))
        if prev_tarball_path and prev_tarball_path.exists():
            prev_sha = sha256_file(prev_tarball_path)
            if tar_sha == prev_sha:
                findings.append(make_finding(
                    "REL-001", "ERROR",
                    f"DV-031 FAIL: candidate tarball SHA-256 identical to --prev-tarball ({tar_sha[:16]})",
                    tarball_path.name,
                ))
            # Compare evidence/loaded/*.png hashes
            with tarfile.open(tarball_path, "r:*") as tf_cur, tarfile.open(prev_tarball_path, "r:*") as tf_prev:
                prev_pngs: dict[str, str] = {}
                for m in tf_prev.getmembers():
                    if m.isfile() and "evidence/loaded/" in m.name and m.name.endswith(".png"):
                        data = tf_prev.extractfile(m).read()
                        prev_pngs[Path(m.name).name] = hashlib.sha256(data).hexdigest()
                cur_pngs: dict[str, str] = {}
                for m in tf_cur.getmembers():
                    if m.isfile() and "evidence/loaded/" in m.name and m.name.endswith(".png"):
                        data = tf_cur.extractfile(m).read()
                        cur_pngs[Path(m.name).name] = hashlib.sha256(data).hexdigest()
                same_pngs = [k for k, v in cur_pngs.items() if prev_pngs.get(k) == v]
                meta["png_total"] = len(cur_pngs)
                meta["png_diff_count"] = len(cur_pngs) - len(same_pngs)
                if same_pngs:
                    findings.append(make_finding(
                        "REL-001", "ERROR",
                        f"DV-031 FAIL: {len(same_pngs)} evidence/loaded PNGs byte-identical to N-1: {', '.join(same_pngs)}",
                    ))

    # REL-004 sweep in the walk_files pruning form (RP-269): SKIP_DIRS are
    # install/generated state, never bundle content; a symlink standing
    # outside them still convicts, so the verdict is install-invariant.
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in sorted(dirnames) if d not in SKIP_DIRS]
        for name in sorted(dirnames) + sorted(filenames):
            p = Path(dirpath) / name
            if p.is_symlink():
                symlink_count += 1
                findings.append(make_finding("REL-004", "ERROR", f"Symlink in extracted tree: {p.relative_to(root)}"))
    meta["symlink_count"] = symlink_count

    # REL-002: DV-043 READY_FOR_AUDIT.json check
    if ready_for_audit_path:
        if not ready_for_audit_path.exists():
            findings.append(make_finding("REL-002", "ERROR", f"DV-043 FAIL: READY_FOR_AUDIT.json missing at {ready_for_audit_path}"))
        else:
            rfa = json.loads(ready_for_audit_path.read_text(encoding="utf-8"))
            req_keys = ("schema", "release_id", "uploaded_last_at", "tarball", "artifact_count", "screenshots_count")
            for k in req_keys:
                if k not in rfa:
                    findings.append(make_finding("REL-002", "ERROR", f"DV-043 FAIL: READY_FOR_AUDIT.json missing key '{k}'"))
            if tarball_path and tarball_path.exists() and "tarball_sha256" in meta:
                tb_field = rfa.get("tarball"); rfa_sha = tb_field.get("sha256") if isinstance(tb_field, dict) else rfa.get("tarball_sha256")
                if rfa_sha and rfa_sha != meta["tarball_sha256"]:
                    findings.append(make_finding(
                        "REL-002", "ERROR",
                        f"DV-043 FAIL: READY_FOR_AUDIT tarball SHA-256 mismatch ({rfa_sha[:12]} != {meta['tarball_sha256'][:12]})",
                    ))

    # REL-003: Drive raw MIME & uploaded-last timestamp check (from JSON listing)
    if drive_listing_path and drive_listing_path.exists():
        dl = json.loads(drive_listing_path.read_text(encoding="utf-8"))
        files = dl if isinstance(dl, list) else dl.get("files", [])
        rfa_time = None
        max_other_time = None
        max_other_name = None
        for f in files:
            mt = str(f.get("mimeType", ""))
            title = str(f.get("title", ""))
            if mt == "application/vnd.google-apps.document":
                findings.append(make_finding(
                    "REL-003", "ERROR",
                    f"Google Doc stub found where raw binary/markdown MIME required: {title}",
                    title,
                ))
            mod = str(f.get("modifiedTime") or f.get("createdTime") or "")
            if title == "READY_FOR_AUDIT.json":
                rfa_time = mod
            elif mod:
                if max_other_time is None or mod > max_other_time:
                    max_other_time = mod
                    max_other_name = title
        if rfa_time and max_other_time and rfa_time < max_other_time:
            findings.append(make_finding(
                "REL-002", "ERROR",
                f"DV-043 FAIL: READY_FOR_AUDIT.json ({rfa_time}) uploaded before {max_other_name} ({max_other_time})",
            ))

    # REL-005: Privacy exclusions in packs/ & src/
    for sub in ("packs", "src"):
        base = root / sub
        if not base.exists():
            continue
        for p in walk_files(base, {".json", ".ts", ".tsx", ".md", ".obj"}):
            rel = str(p.relative_to(root))
            if PAR12_OBJ_RE.search(rel):
                findings.append(make_finding("REL-005", "ERROR", f"PAR-12 .obj asset forbidden: {rel}", rel))
            if p.suffix.lower() in {".json", ".md"}:
                txt = read_text_safe(p) or ""
                for idx, line in enumerate(txt.splitlines(), 1):
                    if GPS_RE.search(line):
                        findings.append(make_finding(
                            "REL-005", "ERROR",
                            "Potential GPS coordinate pair detected (privacy exclusion)",
                            rel, idx, line.strip(),
                        ))
                    m_res = RESTRICTED_ITEM_RE.search(line)
                    if m_res and "exclud" not in line.lower() and "omit" not in line.lower() and "restrict" not in line.lower():
                        findings.append(make_finding(
                            "REL-005", "WARNING",
                            f"Possible reference to restricted item #{m_res.group(1)}: verify privacy exclusion",
                            rel, idx, line.strip(),
                        ))

    # REL-006: DV-041 zero-byte source file + compiled server router check
    for sub in ("src", "server/src", "api"):
        base = root / sub
        if not base.exists():
            continue
        for p in walk_files(base, {".ts", ".tsx", ".js", ".jsx", ".mjs"}):
            if p.stat().st_size == 0:
                findings.append(make_finding(
                    "REL-006", "ERROR",
                    f"DV-041 FAIL: zero-byte source file detected: {p.relative_to(root)}",
                    str(p.relative_to(root)),
                ))
    router_js = root / "server" / "dist" / "server" / "src" / "router.js"
    if not router_js.exists() or router_js.stat().st_size == 0:
        findings.append(make_finding(
            "REL-006", "ERROR",
            "DV-041 FAIL: compiled server output server/dist/server/src/router.js missing or zero bytes",
        ))

    # REL-007: DV-042 stale version header in api/index.ts
    api_index = root / "api" / "index.ts"
    if api_index.exists() and version:
        head_lines = (read_text_safe(api_index) or "").splitlines()[:5]
        for idx, line in enumerate(head_lines, 1):
            vm = re.search(r"G-C4\s+v(\d+\.\d+\.\d+(?:-[a-z0-9-]+)?)", line)
            if vm and vm.group(1) != version:
                findings.append(make_finding(
                    "REL-007", "ERROR",
                    f"DV-042 FAIL: api/index.ts header version v{vm.group(1)} does not match release version v{version}",
                    "api/index.ts", idx, line.strip(),
                ))

    # REL-008: Cross-file ERO/MLSR ID parity check (triage_holds vs inventory_seed & work_packages)
    discovered_pack_dirs: list[Path] = []
    for base_rel in ("packs", "dist-hosted/packs"):
        base_dir = root / base_rel
        if base_dir.is_dir():
            for child in sorted(base_dir.iterdir()):
                if child.is_dir():
                    discovered_pack_dirs.append(child)
    for pdir in discovered_pack_dirs:
        pack_prefix = pdir.relative_to(root).as_posix()
        th_p = pdir / "triage_holds.json"
        inv_p = pdir / "inventory_seed.json"
        wp_p = pdir / "work_packages.json"
        if not (th_p.exists() and inv_p.exists() and wp_p.exists()):
            continue
        th_ids = set(ERO_MLSR_RE.findall(read_text_safe(th_p) or ""))
        inv_ids = set(ERO_MLSR_RE.findall(read_text_safe(inv_p) or ""))
        wp_ids = set(ERO_MLSR_RE.findall(read_text_safe(wp_p) or ""))
        ref_ids = inv_ids | wp_ids
        missing_in_refs = sorted(th_ids - ref_ids)
        if missing_in_refs:
            findings.append(make_finding(
                "REL-008", "ERROR",
                f"Cross-file ID mismatch in {pack_prefix}: {len(missing_in_refs)} triage_holds ID(s) not found verbatim in inventory_seed/work_packages (e.g. {', '.join(missing_in_refs[:5])})",
                f"{pack_prefix}/triage_holds.json",
            ))
        # Check SYN- prefixed counterparts for any unprefixed ID
        for tid in sorted(th_ids):
            if not tid.startswith("SYN-") and f"SYN-{tid}" in ref_ids:
                findings.append(make_finding(
                    "REL-008", "ERROR",
                    f"Prefix mismatch in {pack_prefix}: triage_holds uses '{tid}' while inventory_seed/work_packages uses 'SYN-{tid}'",
                    f"{pack_prefix}/triage_holds.json",
                ))
        meta[f"rel008_{pack_prefix.replace('/', '_')}_triage_ids"] = len(th_ids)
        meta[f"rel008_{pack_prefix.replace('/', '_')}_missing"] = len(missing_in_refs)

    blocking_count = sum(1 for f in findings if f["severity"] == "ERROR")
    status = "FAIL" if blocking_count else "PASS"
    meta["blocking_hits"] = blocking_count
    meta["warning_hits"] = len(findings) - blocking_count
    return status, findings, meta


# ---------------------------------------------------------------------------
# 5. Plan / register integrity (PLN-001, PLN-002)
# ---------------------------------------------------------------------------
