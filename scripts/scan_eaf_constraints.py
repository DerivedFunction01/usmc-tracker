#!/usr/bin/env python3
"""EAF constraint scanner (ADAPTER-BOUNDARY rule 3; CB-0).

The scanner GC4's own boundary contract names: every finalized
offline-file build must pass it with 0 errors before promotion.
It enforces two rule sets over the tree it is run against:

1. The boundary's checkable rules (docs/ADAPTER-BOUNDARY.md):
   build-time adapter selection with no runtime sniffing, and
   the offline-file output prohibitions (no hosted endpoint
   URLs or API base paths, no hosted SDK imports, no fetch()
   calls, no Service Worker registrations, no embedded API
   keys or tokens), checked at source level outside the
   hosted-web adapter (which the offline build dead-code
   eliminates) and at artifact level on dist/tracker-app.html
   when a finalized build stands.

2. The pack discipline this side's contracts require
   (webapp-loop/contract-backlog.md, step 4):
   - PERSIST-SIDESTORE: a record write landing in a
     browser-local side store beside the records pack (the
     eaf-wave-a-v1 waveA store form) is a persistence-contract
     violation; the scanner names the store and every file
     that writes records through it.
   - PACK-SYNTHETIC: no synthetic rows in a pack.
   - PACK-INDEX: a pack index entry whose bytes or SHA-256
     disagree with the asset it indexes is a violation (the
     step-3 re-grounding cure, made checkable), as is a
     manifest entry_count that disagrees with the pack's
     files.
   - PACK-PRIVACY: the excluded photo IDs stand nowhere in
     src/, packs/, or the artifact.
   - PACK-PAR12 / PACK-MOS: the layout's PAR-12 prohibition
     and per-namespace mos_id isolation.

Usage: python3 scripts/scan_eaf_constraints.py [tree-root]
Exit: 0 when no errors, 1 otherwise. Every error is printed
as ERROR [rule] path: detail; a summary closes the run.
"""

import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent

errors: list[str] = []
checks = 0


def err(rule: str, path: str, detail: str) -> None:
    errors.append(f"ERROR [{rule}] {path}: {detail}")


def rel(p: Path) -> str:
    return str(p.relative_to(ROOT))


def strip_comments(text: str) -> str:
    text = re.sub(r"/\*.*?\*/", "", text, flags=re.S)
    text = re.sub(r"(?m)^\s*//.*$", "", text)
    text = re.sub(r"(?<![\"'`])//[^\n\"'`]*", "", text)
    return text


def source_files(base: Path, suffixes: tuple[str, ...]) -> list[Path]:
    if not base.exists():
        return []
    return sorted(p for p in base.rglob("*") if p.is_file() and p.suffix in suffixes)


# ------------------------------------------------------------------
# 1a. Boundary rules at source level.
# ------------------------------------------------------------------

HOSTED_SDK = re.compile(
    r"""from\s+["'](@supabase/|@aws-sdk/|@google-cloud/|firebase|openai|@anthropic-ai/|posthog|@segment/|mixpanel)"""
)
KEY_PATTERN = re.compile(
    r"""(?i)(api[_-]?key|secret|access[_-]?token|private[_-]?key)\s*[:=]\s*["'][A-Za-z0-9_\-./+]{20,}["']"""
)

src_root = ROOT / "src"
hosted_root = src_root / "adapters" / "hosted-web"
for path in source_files(src_root, (".ts", ".tsx")):
    checks += 1
    raw = path.read_text(encoding="utf-8", errors="replace")
    code = strip_comments(raw)
    in_hosted = hosted_root in path.parents
    if not in_hosted:
        if "fetch(" in code:
            err("OFFLINE-FETCH", rel(path),
                "fetch() call in code the offline-file build ships; ADAPTER-BOUNDARY rule 2 allows zero")
        if HOSTED_SDK.search(code):
            err("HOSTED-SDK", rel(path),
                "hosted SDK import outside the hosted-web adapter; ADAPTER-BOUNDARY rule 2 allows zero")
    if "navigator.serviceWorker" in code:
        err("OFFLINE-SW", rel(path),
            "Service Worker registration; ADAPTER-BOUNDARY rule 2 allows zero in offline-file outputs")
    if KEY_PATTERN.search(code):
        err("EMBEDDED-KEY", rel(path),
            "embedded API key or token literal; ADAPTER-BOUNDARY rule 2 allows zero")

adapters_root = src_root / "adapters"
for path in source_files(adapters_root, (".ts", ".tsx")):
    checks += 1
    code = strip_comments(path.read_text(encoding="utf-8", errors="replace"))
    if "window.location" in code or "location.protocol" in code or "location.href" in code:
        err("RUNTIME-SNIFF", rel(path),
            "adapter selection reads window.location; the boundary requires the __BUILD_TARGET__ compile-time constant only")

# ------------------------------------------------------------------
# 1b. Boundary rules at artifact level (when a build stands).
# ------------------------------------------------------------------

DOC_HOSTS = {"www.w3.org", "schemas.openxmlformats.org", "purl.org", "reactjs.org", "github.com"}
artifact = ROOT / "dist" / "tracker-app.html"
if artifact.exists():
    blob = artifact.read_bytes()
    text = blob.decode("utf-8", errors="replace")
    checks += 1
    if "serviceWorker" in text:
        err("ARTIFACT-SW", rel(artifact), "Service Worker reference in the finalized offline-file artifact")
    n_fetch = text.count("fetch(")
    if n_fetch:
        err("ARTIFACT-FETCH", rel(artifact),
            f"{n_fetch} fetch( occurrence(s) in the finalized offline-file artifact; "
            "ADAPTER-BOUNDARY rule 2 allows zero (the occurrences ride the sql.js wasm-loading glue)")
    for host in sorted(set(re.findall(r"https?://([A-Za-z0-9.\-]+)", text))):
        checks += 1
        if host not in DOC_HOSTS:
            err("ARTIFACT-URL", rel(artifact),
                f"absolute URL host {host} in the offline-file artifact is not a documentation/namespace host")
    if KEY_PATTERN.search(text):
        err("ARTIFACT-KEY", rel(artifact), "embedded API key or token literal in the offline-file artifact")

# ------------------------------------------------------------------
# 2a. Persistence contract: no record write to a side store.
# ------------------------------------------------------------------

SIDE_STORE_DB = "eaf-wave-a-v1"
WAVEA_WRITE_FNS = ("putTriageDecision", "putCustodyEvent", "putTurnoverSnapshot")
wavea_store = src_root / "core" / "waveA" / "waveAStore.ts"
if wavea_store.exists():
    checks += 1
    if SIDE_STORE_DB in wavea_store.read_text(encoding="utf-8", errors="replace"):
        err("PERSIST-SIDESTORE", rel(wavea_store),
            f"browser-local side store '{SIDE_STORE_DB}' carries triage, custody, and turnover "
            "records beside the records pack; the step-4 persistence contract requires every "
            "record write to land through the pack/storage layer (rewiring is step-6 lane work)")
for path in source_files(src_root, (".ts", ".tsx")):
    if path == wavea_store:
        continue
    code = path.read_text(encoding="utf-8", errors="replace")
    used = [fn for fn in WAVEA_WRITE_FNS if fn in code]
    if used and "waveAStore" in code:
        checks += 1
        err("PERSIST-SIDESTORE", rel(path),
            f"writes records to the '{SIDE_STORE_DB}' side store via {', '.join(used)}; "
            "persistence-contract violation (the write must land through the pack/storage layer)")

# ------------------------------------------------------------------
# 2b. Pack discipline.
# ------------------------------------------------------------------

EXCLUDED_PHOTO_IDS = ("230200", "230217", "230220")
EXPECTED_MOS = {"eaf": "EAF-7011", "motor_t": "MOTOR-T-3521-3531"}
packs_root = ROOT / "packs"

for pop, expected_mos in EXPECTED_MOS.items():
    pack_dir = packs_root / pop
    manifest_path = pack_dir / "manifest.json"
    if not manifest_path.exists():
        err("PACK-MANIFEST", rel(manifest_path), f"population pack {pop} carries no manifest.json")
        continue
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    checks += 1
    if manifest.get("mos_id") != expected_mos:
        err("PACK-MOS", rel(manifest_path),
            f"mos_id {manifest.get('mos_id')!r} does not match the namespace's {expected_mos!r}; MOS isolation broken")
    asset_files = sorted(p for p in (pack_dir / "assets").rglob("*") if p.is_file()) \
        if (pack_dir / "assets").exists() else []
    if pop == "eaf":
        checks += 1
        if manifest.get("entry_count") != len(asset_files):
            err("PACK-INDEX", rel(manifest_path),
                f"manifest entry_count {manifest.get('entry_count')} disagrees with {len(asset_files)} asset files on disk")
        if manifest.get("par12_obj_count") not in (None, 0):
            err("PACK-PAR12", rel(manifest_path),
                f"par12_obj_count {manifest.get('par12_obj_count')}; REPO-LAYOUT allows 0 PAR-12 .obj files")
    if pop == "motor_t":
        checks += 1
        if manifest.get("synthetic_rows") != 0:
            err("PACK-SYNTHETIC", rel(manifest_path),
                f"synthetic_rows {manifest.get('synthetic_rows')}; a pack carries no synthetic rows")
        listed = manifest.get("assets") or []
        if manifest.get("entry_count") != len(listed):
            err("PACK-INDEX", rel(manifest_path),
                f"manifest entry_count {manifest.get('entry_count')} disagrees with its {len(listed)} listed assets")
        for entry in listed:
            target = pack_dir / entry["path"]
            checks += 1
            if not target.exists():
                err("PACK-INDEX", rel(manifest_path), f"listed asset {entry['path']} is absent from the pack")
                continue
            data = target.read_bytes()
            if len(data) != entry["bytes"] or hashlib.sha256(data).hexdigest() != entry["sha256"]:
                err("PACK-INDEX", rel(manifest_path),
                    f"index entry {entry['path']} disagrees with the asset on disk "
                    f"(index {entry['bytes']} bytes / sha256 {entry['sha256'][:12]}…, "
                    f"disk {len(data)} bytes / sha256 {hashlib.sha256(data).hexdigest()[:12]}…)")
    # The EAF asset index (the step-3 cure, made checkable).
    index_path = pack_dir / "assets" / "media_mappings_v2.1.json"
    if index_path.exists():
        index = json.loads(index_path.read_text(encoding="utf-8"))
        for entry in index.get("entries", []):
            target = pack_dir / "assets" / entry["path"]
            checks += 1
            if not target.exists():
                err("PACK-INDEX", rel(index_path), f"index entry {entry['path']} points at an absent asset")
                continue
            data = target.read_bytes()
            if len(data) != entry["bytes"] or hashlib.sha256(data).hexdigest() != entry["sha256"]:
                err("PACK-INDEX", rel(index_path),
                    f"index entry {entry['path']} disagrees with the asset on disk "
                    f"(index {entry['bytes']} bytes / sha256 {entry['sha256'][:12]}…, "
                    f"disk {len(data)} bytes / sha256 {hashlib.sha256(data).hexdigest()[:12]}…)")
        if index.get("par12_obj_count") not in (None, 0):
            err("PACK-PAR12", rel(index_path), f"par12_obj_count {index.get('par12_obj_count')}; REPO-LAYOUT allows 0")
    for p in asset_files:
        if "PAR-12" in p.name and p.suffix == ".obj":
            err("PACK-PAR12", rel(p), "PAR-12 .obj file in a pack; REPO-LAYOUT allows 0")

# Synthetic content anywhere in a pack's data files.
for p in source_files(packs_root, (".csv", ".json")):
    if p.name == "manifest.json":
        continue
    checks += 1
    if b"fleet_vehicles_60" in p.read_bytes():
        err("PACK-SYNTHETIC", rel(p), "synthetic fleet_vehicles_60 content stands in a pack")

# Privacy: excluded photo IDs nowhere in src/, packs/, or the artifact.
scan_blobs: list[Path] = []
for base in (src_root, packs_root):
    if base.exists():
        scan_blobs.extend(p for p in base.rglob("*") if p.is_file())
if artifact.exists():
    scan_blobs.append(artifact)
for p in scan_blobs:
    data = p.read_bytes()
    for pid in EXCLUDED_PHOTO_IDS:
        checks += 1
        if pid.encode() in data:
            err("PACK-PRIVACY", rel(p), f"excluded photo ID {pid} stands in the tree")

# ------------------------------------------------------------------
# Verdict.
# ------------------------------------------------------------------

for line in errors:
    print(line)
print(f"scan_eaf_constraints: {checks} checks, {len(errors)} error(s)")
print("VERDICT: PASS (0 errors)" if not errors else "VERDICT: FAIL (errors above)")
sys.exit(0 if not errors else 1)
