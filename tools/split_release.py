#!/usr/bin/env python3
"""Split a bundle into the usmc-tracker channel's partitioned form.

The channel's measured consumer-side download cap is 10 MB, so a
bundle over the part size never travels as one file: it is split
into sequential parts of PART_SIZE bytes (the last part holds the
remainder), each strictly under the cap, and a sidecar JSON
records the whole bundle's SHA-256 and size plus every part's
name, size, and SHA-256 in order — the same record shape the
release manifest carries per release, so merge_release.py
verifies and reassembles either form.

This is the published split half of the pair, shipped for the
return path: a return bundle over the cap is split by the sender
with this script and merged by the receiver with
merge_release.py, under the same rule the releases follow.
Standalone: stdlib Python only, no imports from any codebase.

Usage:
  python3 split_release.py <bundle-file> [options]

Options:
  --part-size N   bytes per part (default: 8000000, the
                  channel's standing part size)
  --out-dir DIR   where the parts and sidecar land (default:
                  beside the bundle)

Outputs, beside the bundle (or in --out-dir):
  <bundle-name>.part-000, .part-001, ...   the parts, in order
  <bundle-name>.parts.json                 the sidecar record
"""

import argparse
import hashlib
import json
import sys
from pathlib import Path

PART_SIZE = 8_000_000  # the channel's standing part size; see
# gemini-release-channel.md (8,000,000 bytes against the measured
# 10 MB consumer-side download cap)


def sha256_of(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def md5_of(path: Path) -> str:
    h = hashlib.md5()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def main() -> int:
    ap = argparse.ArgumentParser(
        description="Split a bundle into verified parts under "
                    "the channel's download cap.")
    ap.add_argument("bundle", help="the bundle file to split")
    ap.add_argument("--part-size", type=int, default=PART_SIZE)
    ap.add_argument("--out-dir", default=None)
    args = ap.parse_args()

    src = Path(args.bundle)
    if not src.is_file():
        print(f"split_release: FAILED: no such file: {src}",
              file=sys.stderr)
        return 2
    if args.part_size <= 0:
        print("split_release: FAILED: --part-size must be positive",
              file=sys.stderr)
        return 2
    out_dir = Path(args.out_dir) if args.out_dir else src.parent
    out_dir.mkdir(parents=True, exist_ok=True)

    whole_sha = sha256_of(src)
    whole_md5 = md5_of(src)
    size = src.stat().st_size
    parts = []
    with src.open("rb") as f:
        index = 0
        while True:
            data = f.read(args.part_size)
            if not data:
                break
            name = f"{src.name}.part-{index:03d}"
            (out_dir / name).write_bytes(data)
            parts.append({
                "index": index,
                "name": name,
                "size": len(data),
                "sha256": hashlib.sha256(data).hexdigest(),
                "md5": hashlib.md5(data).hexdigest(),
            })
            index += 1
    sidecar = {
        "bundle": {
            "name": src.name,
            "size": size,
            "sha256": whole_sha,
            "md5": whole_md5,
            "form": "partitioned",
            "part_size": args.part_size,
            "part_count": len(parts),
            "parts": parts,
        }
    }
    sidecar_path = out_dir / f"{src.name}.parts.json"
    sidecar_path.write_text(json.dumps(sidecar, indent=2, sort_keys=True) + "\n")
    print(f"split_release: {src.name}: {size} bytes sha256 {whole_sha}")
    print(f"split_release: {len(parts)} part(s) of at most "
          f"{args.part_size} bytes in {out_dir}")
    print(f"split_release: sidecar {sidecar_path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
