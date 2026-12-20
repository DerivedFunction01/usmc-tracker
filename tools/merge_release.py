#!/usr/bin/env python3
"""Merge a partitioned usmc-tracker release back into its bundle.

Releases on the usmc-tracker Drive channel travel partitioned:
the bundle is split into numbered parts, each strictly under the
10 MB download cap measured on the consumer side, and the release
manifest records the whole bundle's SHA-256 and size plus every
part's name, size, and SHA-256 in order. This script is the
published merge half of that form. It is standalone: stdlib
Python only, no imports from any codebase, and it is versioned
with the channel (a copy stands in the releases folder beside the
manifest; the release run refreshes that copy when this file
changes).

Usage:
  python3 merge_release.py <release-manifest.json> [options]
  python3 merge_release.py <parts-sidecar.json> [options]
  python3 merge_release.py <parts-directory> [options]

  The manifest is the release-manifest.json downloaded from the
  releases folder; the parts it names must stand in the parts
  directory (default: the manifest's own directory). A parts
  sidecar is the <name>.parts.json written by split_release.py.
  A bare parts directory is read for a manifest or sidecar inside
  it first; with neither, parts are concatenated in name order
  and the result is reported UNVERIFIED (no hashes stand to check
  against) with its SHA-256 printed for manual comparison.

Options:
  --parts-dir DIR   where the part files stand (default: beside
                    the manifest / the given directory)
  --out FILE        where the merged bundle is written (default:
                    the bundle's recorded name, in the parts dir)
  --release ID      merge this release instead of the manifest's
                    current one (manifest input only)

Verification, in order: every part's size and SHA-256 is checked
against the manifest before any byte is merged; the parts are
then concatenated and the whole bundle's size and SHA-256 are
checked against the manifest. The bundle file is written only on
a clean verify (assembly happens in a temp file that is renamed
into place at the end). On any mismatch the script names the
offending part (or the whole-bundle check) and stops, exit code
2, leaving no merged file behind.
"""

import argparse
import hashlib
import json
import os
import sys
import tempfile
from pathlib import Path


def sha256_of(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def fail(msg: str) -> int:
    print(f"merge_release: FAILED: {msg}", file=sys.stderr)
    return 2


def bundle_facts(doc: dict, release_id: str | None) -> dict | None:
    """The {name, size, sha256, parts} record to merge against,
    from either a release manifest or a split sidecar."""
    if "releases" in doc:  # release manifest
        sections = doc.get("releases") or []
        want = release_id or doc.get("current")
        for s in sections:
            if s.get("release_id") == want:
                return s.get("bundle")
        return None
    bundle = doc.get("bundle")
    if isinstance(bundle, dict) and "parts" in bundle:
        return bundle
    return None


def main() -> int:
    ap = argparse.ArgumentParser(
        description="Merge a partitioned usmc-tracker release "
                    "into its bundle, verifying every hash.")
    ap.add_argument("source",
                    help="release-manifest.json, a .parts.json "
                         "sidecar, or the parts directory")
    ap.add_argument("--parts-dir", default=None)
    ap.add_argument("--out", default=None)
    ap.add_argument("--release", default=None,
                    help="release id (manifest input only; "
                         "default: the manifest's current)")
    args = ap.parse_args()

    source = Path(args.source)
    manifest_doc = None
    if source.is_dir():
        parts_dir = source
        for candidate in (source / "release-manifest.json",):
            if candidate.exists():
                manifest_doc = json.loads(candidate.read_text())
                break
        if manifest_doc is None:
            sidecars = sorted(source.glob("*.parts.json"))
            if len(sidecars) == 1:
                manifest_doc = json.loads(sidecars[0].read_text())
    elif source.is_file():
        manifest_doc = json.loads(source.read_text())
        parts_dir = Path(args.parts_dir) if args.parts_dir else source.parent
    else:
        return fail(f"no such file or directory: {source}")
    if args.parts_dir:
        parts_dir = Path(args.parts_dir)

    facts = bundle_facts(manifest_doc, args.release) if manifest_doc else None

    if facts is None:
        # Bare parts directory with no hash record: concatenate in
        # name order and report the result as UNVERIFIED.
        parts = sorted(parts_dir.glob("*.part-*"))
        if not parts:
            return fail(f"no part files (*.part-*) in {parts_dir}")
        out = Path(args.out) if args.out else parts_dir / (
            parts[0].name.split(".part-")[0])
        h = hashlib.sha256()
        total = 0
        with tempfile.NamedTemporaryFile(
                "wb", dir=out.parent, delete=False,
                prefix=out.name + ".", suffix=".tmp") as tmp:
            tmp_path = Path(tmp.name)
            for p in parts:
                with p.open("rb") as f:
                    for chunk in iter(lambda: f.read(1 << 20), b""):
                        tmp.write(chunk)
                        h.update(chunk)
                        total += len(chunk)
        os.replace(tmp_path, out)
        print(f"merge_release: UNVERIFIED merge of {len(parts)} parts "
              f"(no manifest or sidecar stood to verify against)")
        print(f"merge_release: wrote {out} ({total} bytes)")
        print(f"merge_release: sha256 {h.hexdigest()} "
              f"(compare against the manifest before use)")
        return 0

    part_records = facts.get("parts") or []
    if not part_records:
        return fail("the record names no parts; nothing to merge")
    out = Path(args.out) if args.out else parts_dir / facts["name"]

    # Per-part verification first: nothing is merged from a part
    # whose bytes do not match the record.
    part_paths = []
    for rec in part_records:
        p = parts_dir / rec["name"]
        if not p.exists():
            return fail(f"part {rec['index']} missing: {rec['name']}")
        if p.stat().st_size != rec["size"]:
            return fail(
                f"part {rec['index']} ({rec['name']}): size "
                f"{p.stat().st_size} != recorded {rec['size']}")
        digest = sha256_of(p)
        if digest != rec["sha256"]:
            return fail(
                f"part {rec['index']} ({rec['name']}): sha256 "
                f"{digest} != recorded {rec['sha256']}")
        part_paths.append(p)
    print(f"merge_release: {len(part_paths)} parts verified "
          f"against the record")

    # Assemble in a temp file; the bundle lands only on a clean
    # whole-bundle verify.
    h = hashlib.sha256()
    total = 0
    with tempfile.NamedTemporaryFile(
            "wb", dir=out.parent, delete=False,
            prefix=out.name + ".", suffix=".tmp") as tmp:
        tmp_path = Path(tmp.name)
        for p in part_paths:
            with p.open("rb") as f:
                for chunk in iter(lambda: f.read(1 << 20), b""):
                    tmp.write(chunk)
                    h.update(chunk)
                    total += len(chunk)
    if total != facts["size"] or h.hexdigest() != facts["sha256"]:
        tmp_path.unlink(missing_ok=True)
        return fail(
            f"whole-bundle check: assembled {total} bytes sha256 "
            f"{h.hexdigest()} != recorded {facts['size']} bytes "
            f"sha256 {facts['sha256']}; no bundle written")
    os.replace(tmp_path, out)
    print(f"merge_release: wrote {out} ({total} bytes)")
    print(f"merge_release: sha256 {h.hexdigest()} verified whole")
    return 0


if __name__ == "__main__":
    sys.exit(main())
