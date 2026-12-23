#!/usr/bin/env python3
"""Policy static scanner."""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
from pathlib import Path

def _find_repo_root(start: Path) -> Path:
    cur = start.resolve()
    while cur != cur.parent:
        if (cur / 'package.json').exists():
            return cur
        cur = cur.parent
    return start.resolve()

from typing import Any

SKIP_DIRS = {
    ".git",
    "node_modules",
    "__pycache__",
    "dist",
    "dist-hosted",
    "dist-ssr",
    "downloads",
    "evidence",
    "fixtures",
}

CODE_EXTS = {".ts", ".tsx", ".js", ".jsx", ".mjs", ".cjs", ".py"}

# Filename version suffix: e.g. foo-v2.json, bar_v1.py, baz.v3.mjs
FILENAME_VER_RE = re.compile(r"(?:^|[-_.])v([0-9]+)(?:[-_.]|$)", re.IGNORECASE)

# Code identifier version suffix declarations (JS/TS + Python), avoiding vendor IDs like NV242
JS_DECL_VER_RE = re.compile(
    r"\b(?:export\s+)?(?:function|const|let|var|class|interface|type)\s+"
    r"([A-Za-z_][A-Za-z0-9_]*(?:[-_][vV][0-9]+|[a-z][vV][0-9]+))\b"
)
PY_DECL_VER_RE = re.compile(
    r"^\s*(?:def|class)\s+([A-Za-z_][A-Za-z0-9_]*(?:_[vV][0-9]+|[a-z][vV][0-9]+))\b"
)

# Vendor / hardware / standard IDs explicitly exempt from version-suffix matching
VENDOR_EXEMPT_RE = re.compile(
    r"^(?:NV242|M31|F83|L204|V8|V6|V12|G1|G2|G3|G4|Q1|Q2|Q3|Q4|SHA256|UTF8|ES2022|ES2020|IPv4|IPv6|HTTP2|v4|v6)$",
    re.IGNORECASE,
)

# URL / package skip line check
URL_OR_IMPORT_RE = re.compile(r"(?:https?://|^\s*import\s+.*from\s+['\"])")

# Hardcoded 2-pack IDs in UI, routing, store, tests, or scanners
def _load_pack_id_re() -> re.Pattern[str]:
    ids: list[str] = []
    packs_dir = _find_repo_root(Path(__file__).parent) / "packs"
    if packs_dir.is_dir():
        for d in sorted(packs_dir.iterdir()):
            if d.is_dir() and (d / "pack-manifest.json").is_file():
                ids.append(re.escape(d.name))
                ids.append(re.escape(d.name.replace("-", "_")))
    if not ids:
        return re.compile(r"(?!)")
    return re.compile(r"""['"](?:""" + "|".join(sorted(set(ids))) + r""")['"]""")


PACK_ID_RE = _load_pack_id_re()
HARDCODE_SCOPE_PREFIXES = (
    "src/themes/",
    "src/ui/",
    "src/core/",
    "src/adapters/",
    "scripts/gates/",
    "tools/",
)


def _is_exempt_path(rel: str) -> bool:
    low = rel.lower()
    if "checkpoint-" in low:
        return True
    if low.startswith("docs/") and ("historical" in low or "archive" in low or "audit" in low):
        return True
    if low.endswith("package-lock.json"):
        return True
    return False


def _is_vendor_token(name: str) -> bool:
    if VENDOR_EXEMPT_RE.match(name):
        return True
    # Common military/vendor prefix codes like nv242, m998, sha256, utf8, es6
    if re.match(r"^(?:nv|sha|utf|md|crc|es|http|ip|tls|ssl|aes|rsa|q)\d+$", name, re.IGNORECASE):
        return True
    return False


def _is_comment(line: str, ext: str) -> bool:
    s = line.strip()
    if ext == ".py":
        return s.startswith("#")
    return s.startswith("//") or s.startswith("/*") or s.startswith("*")


def scan_repo(root: Path) -> dict[str, Any]:
    ver_filename_hits: list[dict[str, Any]] = []
    ver_ident_hits: list[dict[str, Any]] = []
    npack_hits: list[dict[str, Any]] = []
    files_scanned = 0

    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = sorted(d for d in dirnames if d not in SKIP_DIRS)
        for fname in sorted(filenames):
            fpath = Path(dirpath) / fname
            rel = fpath.relative_to(root).as_posix()
            if _is_exempt_path(rel):
                continue

            ext = fpath.suffix.lower()
            # 1. Check filename version suffixes on source/script/pack-manifest files
            if ext in CODE_EXTS or ext in {".json", ".yaml", ".yml", ".css"}:
                if not rel.startswith("packs/") or fname.lower().endswith("manifest.json"):
                    m = FILENAME_VER_RE.search(fpath.stem)
                    if m and not _is_vendor_token(fpath.stem):
                        ver_filename_hits.append({
                            "rule": "VER-SUFFIX-001",
                            "kind": "filename",
                            "path": rel,
                            "token": fpath.name,
                        })

            if ext not in CODE_EXTS:
                continue

            files_scanned += 1
            try:
                text = fpath.read_text(encoding="utf-8", errors="ignore")
            except OSError:
                continue

            lines = text.splitlines()
            in_npack_scope = rel.startswith(HARDCODE_SCOPE_PREFIXES) and rel != "scripts/gates/policy_static_scanner.py"

            for idx, line in enumerate(lines, start=1):
                if _is_comment(line, ext):
                    continue
                if URL_OR_IMPORT_RE.search(line):
                    continue

                # 2. Check identifier version suffixes
                decl_re = PY_DECL_VER_RE if ext == ".py" else JS_DECL_VER_RE
                for dm in decl_re.finditer(line):
                    ident = dm.group(1)
                    if not _is_vendor_token(ident):
                        ver_ident_hits.append({
                            "rule": "VER-SUFFIX-001",
                            "kind": "identifier",
                            "path": rel,
                            "line": idx,
                            "token": ident,
                            "excerpt": line.strip()[:120],
                        })

                # 3. Check hardcoded 2-pack IDs
                if in_npack_scope and PACK_ID_RE.search(line):
                    matches = sorted(set(PACK_ID_RE.findall(line)))
                    npack_hits.append({
                        "rule": "NPACK-HARDCODE-001",
                        "path": rel,
                        "line": idx,
                        "tokens": matches,
                        "excerpt": line.strip()[:140],
                    })

    ver_total = len(ver_filename_hits) + len(ver_ident_hits)
    npack_total = len(npack_hits)
    total_violations = ver_total + npack_total

    # Group hardcoded pack ID hits by file for concise reporting
    npack_by_file: dict[str, int] = {}
    for h in npack_hits:
        npack_by_file[h["path"]] = npack_by_file.get(h["path"], 0) + 1
    top_npack_files = sorted(npack_by_file.items(), key=lambda kv: (-kv[1], kv[0]))[:20]

    return {
        "scanner": "policy-static-scanner",
        "verdict": "PASS" if total_violations == 0 else "FAIL",
        "files_scanned": files_scanned,
        "summary": {
            "total_violations": total_violations,
            "ver_suffix_filename_hits": len(ver_filename_hits),
            "ver_suffix_identifier_hits": len(ver_ident_hits),
            "hardcoded_pack_id_hits": npack_total,
            "hardcoded_pack_id_files": len(npack_by_file),
        },
        "rules": {
            "VER-SUFFIX-001": {
                "status": "PASS" if ver_total == 0 else "FAIL",
                "filename_hits": ver_filename_hits[:50],
                "identifier_hits": ver_ident_hits[:50],
            },
            "NPACK-HARDCODE-001": {
                "status": "PASS" if npack_total == 0 else "FAIL",
                "top_files": [{"path": p, "hits": c} for p, c in top_npack_files],
                "sample_hits": npack_hits[:60],
            },
        },
    }


def self_check() -> int:
    import tempfile
    with tempfile.TemporaryDirectory() as td:
        root = Path(td)
        (root / "src" / "ui").mkdir(parents=True)
        # Clean vendor ID must NOT trigger
        (root / "src" / "ui" / "drivetrain.ts").write_text(
            'export const gearbox = "NV242";\nexport function loadPack(id: string) { return id; }\n',
            encoding="utf-8",
        )
        r_clean = scan_repo(root)
        assert r_clean["verdict"] == "PASS", f"Expected clean PASS, got {r_clean}"

        # Dirty file with version suffix filename, versioned var, and hardcoded pack IDs must FAIL
        (root / "src" / "ui" / "manifest-v2.ts").write_text(
            'export const packConfigV2 = { defaultPack: "alpha" };\n'
            'export function switchToSecondary() { return "beta"; }\n',
            encoding="utf-8",
        )
        r_dirty = scan_repo(root)
        assert r_dirty["verdict"] == "FAIL", "Expected dirty FAIL"
        assert r_dirty["summary"]["ver_suffix_filename_hits"] >= 1
        assert r_dirty["summary"]["ver_suffix_identifier_hits"] >= 1
        assert r_dirty["summary"]["hardcoded_pack_id_hits"] >= 2
        print("[PASS] policy_static_scanner --self-check (vendor_exempt=PASS, dirty=FAIL)")
        return 0


def main() -> int:
    p = argparse.ArgumentParser(description="Wave 1 static policy scanner (version suffix + N-pack hardcoding)")
    p.add_argument("target_pos", nargs="?", default=None, help="Optional positional target repo root")
    p.add_argument("--target", default=".", help="Repository root directory to scan")
    p.add_argument("--out-json", default="", help="Optional path to write JSON report")
    p.add_argument("--self-check", action="store_true", help="Run built-in positive/negative self-check")
    args = p.parse_args()
    if args.target_pos and args.target and Path(args.target_pos).resolve() != Path(args.target).resolve():
        p.error('Conflicting positional target and --target')
    args.target = args.target_pos or args.target or '.'

    if args.self_check:
        return self_check()

    target = Path(args.target).resolve()
    report = scan_repo(target)
    text = json.dumps(report, indent=2) + "\n"
    if args.out_json:
        out_path = Path(args.out_json)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(text, encoding="utf-8")

    s = report["summary"]
    print(
        f"[{report['verdict']}] policy_static_scanner | files={report['files_scanned']} "
        f"| ver_suffix_files={s['ver_suffix_filename_hits']} "
        f"| ver_suffix_idents={s['ver_suffix_identifier_hits']} "
        f"| hardcoded_pack_hits={s['hardcoded_pack_id_hits']} ({s['hardcoded_pack_id_files']} files)"
    )
    return 0 if report["verdict"] == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
