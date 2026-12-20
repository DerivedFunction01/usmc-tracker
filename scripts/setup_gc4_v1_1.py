#!/usr/bin/env python3
"""Unpack eaf-r14-gc4-unified-bundle.zip into isolated work_gc4_v1_1 and copy local packs."""
import hashlib
import shutil
import zipfile
from pathlib import Path

ROOT = Path("/working_dir/c_4154a1393e036242")
R14_ZIP = ROOT / "eaf-r14-gc4-unified-bundle.zip"
WORK = ROOT / "work_gc4_v1_1"
PACKS_SRC = ROOT / "work_gc4_unified" / "eaf-inventory-tracker-handoff" / "source" / "flavors" / "static" / "packs"

def main():
    raw = R14_ZIP.read_bytes()
    print(f"R14 ZIP: {R14_ZIP.name} | {len(raw):,} bytes | MD5={hashlib.md5(raw).hexdigest()}")
    if WORK.exists():
        shutil.rmtree(WORK)
    WORK.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(R14_ZIP, "r") as zf:
        zf.extractall(WORK)
    if PACKS_SRC.exists():
        shutil.copytree(PACKS_SRC, WORK / "packs")
        print("COPIED packs/ into work_gc4_v1_1")
    # Print border tokens from tokens.css
    tok = (WORK / "src" / "themes" / "g-c4-unified" / "tokens.css").read_text(encoding="utf-8")
    for i, line in enumerate(tok.splitlines(), 1):
        if any(k in line for k in ("--bi-line", "--bi-border", "--bi-ok", "--bi-muted")):
            print(f"  tokens.css:{i}: {line.strip()}")

if __name__ == "__main__":
    main()
