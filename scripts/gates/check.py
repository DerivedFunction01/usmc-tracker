#!/usr/bin/env python3
"""Unified fail-closed gate runner wrapper."""
from __future__ import annotations

import argparse
from pathlib import Path
import shutil
import subprocess
import sys


def main() -> int:
    parser = argparse.ArgumentParser(description="Run unified pack-agnostic fail-closed gate.")
    parser.add_argument("--target", default=".", help="Target repository root")
    parser.add_argument("--json-out", default="", help="Optional JSON report path")
    parser.add_argument("--extra-py-dir", default="", help="Optional directory containing scan_pack_constraints.py")
    args = parser.parse_args()

    target = Path(args.target).resolve()
    node = shutil.which("node")
    if not node:
        print("[FAIL] node runtime not found", file=sys.stderr)
        return 1

    check_mjs = target / "tools" / "gate" / "check.mjs"
    if not check_mjs.is_file():
        print(f"[FAIL] missing unified runner: {check_mjs}", file=sys.stderr)
        return 1

    pf = subprocess.run([node, "--check", str(check_mjs)], capture_output=True, text=True)
    if pf.returncode != 0:
        print(f"[FAIL] check.mjs parse error: {pf.stderr}", file=sys.stderr)
        return 1

    argv = [node, str(check_mjs), "--target", str(target)]
    if args.json_out:
        argv.extend(["--json-out", str(Path(args.json_out).resolve())])
    if args.extra_py_dir:
        argv.extend(["--extra-py-dir", str(Path(args.extra_py_dir).resolve())])

    proc = subprocess.run(argv, cwd=str(target))
    return proc.returncode


if __name__ == "__main__":
    raise SystemExit(main())
