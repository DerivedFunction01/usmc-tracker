#!/usr/bin/env python3
"""Build domain-authentic SQLite records packs dynamically from packs/<id>/ seeds.

Discovers every pack directory under <repo>/packs/ that provides either
fixture_seed.json or inventory_seed.json and emits <pack_id>-records.zip.
Schema matches tools/roundtrip-fixture.mjs. Python stdlib only.
"""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import sqlite3
import tempfile
import zipfile

TINY_PNG = (
    b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01"
    b"\x08\x02\x00\x00\x00\x90wS\xde\x00\x00\x00\x0cIDATx\x9cc\xf8\xcf\xc0"
    b"\x00\x00\x03\x01\x01\x00\x18\xdd\x8d\xb0\x00\x00\x00\x00IEND\xaeB`\x82"
)


def sha256_hex(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def _init_schema(conn: sqlite3.Connection) -> None:
    conn.executescript(
        """
        CREATE TABLE locations (id TEXT PRIMARY KEY, parent_id TEXT, name TEXT);
        CREATE TABLE plates (id TEXT PRIMARY KEY, title TEXT, figure_no TEXT);
        CREATE TABLE items (
          id TEXT PRIMARY KEY,
          location_id TEXT,
          plate_id TEXT,
          callout_no TEXT,
          qty_on_hand_num REAL,
          canonical_name TEXT,
          name_as_written TEXT,
          part_number TEXT,
          nsn TEXT,
          system_or_kit TEXT,
          condition_code TEXT,
          condition_note TEXT
        );
        CREATE TABLE kit_members (kit_id TEXT, item_id TEXT);
        CREATE TABLE kits (id TEXT PRIMARY KEY, name TEXT);
        CREATE TABLE requisitions (id TEXT PRIMARY KEY, state TEXT);
        CREATE TABLE plate_callouts (plate_id TEXT, callout_no TEXT, item_id TEXT);
        CREATE TABLE shortfalls (
          id TEXT PRIMARY KEY,
          item_id TEXT,
          shortfall_class TEXT,
          qty_short REAL,
          note TEXT
        );
        CREATE TABLE count_sessions (
          id TEXT PRIMARY KEY,
          scope_location_id TEXT,
          scope_kit_id TEXT,
          scope_ref TEXT,
          mode TEXT,
          state TEXT,
          opened_on TEXT,
          closed_on TEXT,
          counter TEXT,
          basis_class TEXT,
          verification_status TEXT
        );
        CREATE TABLE count_lines (
          session_id TEXT,
          item_id TEXT,
          position INTEGER,
          expected_qty REAL,
          counted_qty REAL,
          scan_state TEXT
        );
        CREATE TABLE count_adjustments (
          id TEXT PRIMARY KEY,
          session_id TEXT,
          item_id TEXT,
          recount_qty REAL,
          reason TEXT,
          author TEXT,
          adjusted_on TEXT
        );
        CREATE TABLE assets (
          id TEXT PRIMARY KEY,
          kind TEXT,
          scheme TEXT,
          storage_key TEXT,
          sha256 TEXT,
          byte_size INTEGER,
          media_type TEXT,
          source_artifact TEXT,
          basis_class TEXT,
          grade TEXT,
          rendition_state TEXT,
          rendition_of TEXT,
          rendition_role TEXT,
          status TEXT,
          intake_status TEXT,
          original_filename TEXT,
          caption TEXT
        );
        CREATE TABLE media_mappings (
          asset_id TEXT,
          entity_kind TEXT,
          entity_id TEXT,
          coverage_kind TEXT,
          region_kind TEXT,
          region_value TEXT
        );
        CREATE TABLE served_derivations (name TEXT PRIMARY KEY, as_of TEXT, payload TEXT);
        CREATE TABLE pack_lineage (
          seq INTEGER PRIMARY KEY AUTOINCREMENT,
          parent_pack_id TEXT,
          exporter TEXT,
          exported_at TEXT,
          note TEXT
        );
        """
    )


def _write_pack_zip(
    db_path: Path,
    population: str,
    counts: dict[str, int],
    out_zip: Path,
    exporter: str = "wave8-gate-fixture",
    served_as_of: str = "2026-12-22",
) -> None:
    db_bytes = db_path.read_bytes()
    pack_id = sha256_hex(db_bytes)
    exported_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    manifest = {
        "pack_kind": "records",
        "pack_id": pack_id,
        "parent_pack_id": None,
        "lineage": [pack_id],
        "exporter": exporter,
        "exported_at": exported_at,
        "population": population,
        "db_file": "tracker.db",
        "db_sha256": pack_id,
        "db_bytes": len(db_bytes),
        "counts": counts,
        "served_as_of": served_as_of,
        "served_derivations": ["counts", "shortfalls"],
    }
    out_zip.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(out_zip, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("tracker.db", db_bytes)
        zf.writestr("records-manifest.json", json.dumps(manifest, indent=2))


def build_from_fixture_seed(pack_id: str, seed_path: Path, out_zip: Path) -> dict[str, int]:
    seed = json.loads(seed_path.read_text(encoding="utf-8"))
    items = [tuple(row) for row in seed.get("items", [])]
    locs = [tuple(row) for row in seed.get("locations", [])]
    plates = [tuple(row) for row in seed.get("plates", [])]
    shortfall_rows = [tuple(row) for row in seed.get("shortfalls", [])]
    as_of = str(seed.get("served_as_of") or "2026-12-22")
    exporter = str(seed.get("exporter") or "wave8-gate-fixture")

    with tempfile.TemporaryDirectory() as td:
        db_path = Path(td) / "tracker.db"
        conn = sqlite3.connect(db_path)
        _init_schema(conn)

        if locs:
            conn.executemany("INSERT INTO locations VALUES (?,?,?)", locs)
        if plates:
            conn.executemany("INSERT INTO plates VALUES (?,?,?)", plates)
        if items:
            conn.executemany("INSERT INTO items VALUES (?,?,?,?,?,?,?,?,?,?,?,?)", items)

        callout_plate = seed.get("callout_plate_id")
        callout_max = int(seed.get("callout_max", 10))
        if callout_plate:
            callouts = [
                (row[2], row[3], row[0])
                for row in items
                if row[2] == callout_plate and row[3] is not None and int(row[3]) <= callout_max
            ]
            if callouts:
                conn.executemany("INSERT INTO plate_callouts VALUES (?,?,?)", callouts)

        if shortfall_rows:
            conn.executemany("INSERT INTO shortfalls VALUES (?,?,?,?,?)", shortfall_rows)

        for cs in seed.get("count_sessions", []):
            conn.execute("INSERT INTO count_sessions VALUES (?,?,?,?,?,?,?,?,?,?,?)", tuple(cs))
        if seed.get("count_lines"):
            conn.executemany("INSERT INTO count_lines VALUES (?,?,?,?,?,?)", [tuple(r) for r in seed["count_lines"]])

        asset_count = 0
        sample_asset = seed.get("sample_asset")
        if isinstance(sample_asset, dict):
            img_hash = sha256_hex(TINY_PNG)
            img_key = f"{img_hash[:2]}/{img_hash}.png"
            img_id = f"AST-{img_hash[:12].upper()}"
            conn.execute(
                "INSERT INTO assets VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
                (
                    img_id,
                    sample_asset.get("kind", "plate"),
                    sample_asset.get("scheme", "local"),
                    img_key,
                    img_hash,
                    len(TINY_PNG),
                    sample_asset.get("media_type", "image/png"),
                    sample_asset.get("source_artifact", f"{pack_id}-plate-01.png"),
                    sample_asset.get("basis_class", "reference"),
                    sample_asset.get("grade", "asset-visual"),
                    None,
                    None,
                    None,
                    sample_asset.get("status", "stored"),
                    sample_asset.get("intake_status", "registered"),
                    sample_asset.get("original_filename", f"{pack_id}-plate-01.png"),
                    sample_asset.get("caption", f"{pack_id} plate"),
                ),
            )
            conn.execute(
                "INSERT INTO media_mappings VALUES (?,?,?,?,?,?)",
                (
                    img_id,
                    sample_asset.get("entity_kind", "plate"),
                    sample_asset.get("entity_id", ""),
                    sample_asset.get("coverage_kind", "depicts"),
                    sample_asset.get("region_kind", "subject"),
                    sample_asset.get("region_value", ""),
                ),
            )
            asset_count = 1

        counts = {"items": len(items), "locations": len(locs), "plates": len(plates), "assets": asset_count}
        per_class = seed.get("shortfall_per_class") or {}
        if not per_class:
            for r in shortfall_rows:
                per_class[str(r[2])] = per_class.get(str(r[2]), 0) + 1
        conn.execute(
            "INSERT INTO served_derivations VALUES ('shortfalls',?,?)",
            (as_of, json.dumps({"computed_total": len(shortfall_rows), "per_class": per_class, "rows": []})),
        )
        conn.execute(
            "INSERT INTO served_derivations VALUES ('counts',?,?)",
            (as_of, json.dumps(counts)),
        )
        conn.execute(
            "INSERT INTO pack_lineage (parent_pack_id, exporter, exported_at, note) VALUES (NULL,?,?,?)",
            (exporter, f"{as_of}T00:00:00Z", str(seed.get("lineage_note") or f"{pack_id} baseline records pack")),
        )
        conn.commit()
        conn.close()
        _write_pack_zip(db_path, pack_id, counts, out_zip, exporter=exporter, served_as_of=as_of)
        return counts


def build_from_inventory_seed(pack_id: str, seed_path: Path, out_zip: Path) -> dict[str, int]:
    seed = json.loads(seed_path.read_text(encoding="utf-8"))
    rows = seed.get("rows") or seed.get("items") or []

    with tempfile.TemporaryDirectory() as td:
        db_path = Path(td) / "tracker.db"
        conn = sqlite3.connect(db_path)
        _init_schema(conn)

        zones = sorted({str(r.get("location_zone") or "").strip() for r in rows if str(r.get("location_zone") or "").strip()})
        if not zones:
            raise ValueError(f"{seed_path} has no location_zone values")
        locs = [(z, None, z) for z in zones]
        zone_to_id = {z: z for z in zones}
        conn.executemany("INSERT INTO locations VALUES (?,?,?)", locs)

        items = []
        shortfalls = []
        sf_classes: dict[str, int] = {}
        for r in rows:
            iid = str(r.get("uid") or "").strip()
            if not iid:
                raise ValueError(f"{pack_id} row missing uid: {r}")
            z = str(r.get("location_zone") or "").strip()
            loc_id = zone_to_id.get(z) if z else None
            name = str(r.get("label") or iid).strip()
            pn = (str(r.get("part_number")).strip() if r.get("part_number") else None) or None
            nsn = (str(r.get("nsn")).strip() if r.get("nsn") else None) or None
            fam = r.get("parent_sys") or r.get("archetype_uid") or r.get("category") or None
            raw_qty = r.get("on_hand_qty")
            qty = float(raw_qty) if raw_qty is not None else 0.0
            auth_raw = r.get("auth_qty")
            auth_qty = float(auth_raw) if auth_raw is not None else qty
            status = str(r.get("status") or "").strip().upper()
            cond = "A" if status in ("FMC", "IN_STOCK", "CALIBRATED") else ("F" if status in ("NMCM", "NMCS") else "B")
            note_parts = [p for p in [status or None, r.get("ero_sr") or None, r.get("catalog_ref_type") or None] if p]
            notes = "; ".join(note_parts) if note_parts else None
            items.append((iid, loc_id, None, None, qty, name, name, pn, nsn, fam, cond, notes))
            if qty < auth_qty:
                deficit = round(auth_qty - qty, 2)
                sf_class = "awaiting_order" if (r.get("ero_sr") or r.get("nmcs_eta") or status in ("NMCS", "HOLD")) else "missing_status"
                sf_classes[sf_class] = sf_classes.get(sf_class, 0) + 1
                sf_note = f"{status or 'SHORT'} on_hand={int(qty) if qty.is_integer() else qty} auth={int(auth_qty) if auth_qty.is_integer() else auth_qty}"
                shortfalls.append((f"SF-{iid}", iid, sf_class, deficit, sf_note))

        conn.executemany("INSERT INTO items VALUES (?,?,?,?,?,?,?,?,?,?,?,?)", items)
        conn.executemany("INSERT INTO shortfalls VALUES (?,?,?,?,?)", shortfalls)

        counts = {"items": len(items), "locations": len(locs), "plates": 0, "assets": 0}
        conn.execute(
            "INSERT INTO served_derivations VALUES ('shortfalls','2026-12-22',?)",
            (json.dumps({"computed_total": len(shortfalls), "per_class": sf_classes, "rows": []}),),
        )
        conn.execute(
            "INSERT INTO served_derivations VALUES ('counts','2026-12-22',?)",
            (json.dumps(counts),),
        )
        conn.execute(
            "INSERT INTO pack_lineage (parent_pack_id, exporter, exported_at, note) VALUES (NULL,'wave8-gate-fixture','2026-12-22T00:00:00Z',?)",
            (f"{pack_id} {len(items)}-row seed",),
        )
        conn.commit()
        conn.close()
        _write_pack_zip(db_path, pack_id, counts, out_zip)
        return counts


def main() -> int:
    p = argparse.ArgumentParser()
    p.add_argument("--repo", required=True)
    p.add_argument("--out-dir", required=True)
    args = p.parse_args()
    repo_root = Path(args.repo)
    packs_root = repo_root / "packs"
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    summary: dict[str, dict[str, int]] = {}
    if packs_root.is_dir():
        for pack_dir in sorted(packs_root.iterdir()):
            if not pack_dir.is_dir():
                continue
            pid = pack_dir.name
            fs_path = pack_dir / "fixture_seed.json"
            inv_path = pack_dir / "inventory_seed.json"
            out_zip = out_dir / f"{pid}-records.zip"
            if fs_path.is_file():
                summary[pid] = build_from_fixture_seed(pid, fs_path, out_zip)
            elif inv_path.is_file():
                summary[pid] = build_from_inventory_seed(pid, inv_path, out_zip)

    if not summary:
        raise SystemExit("No pack fixture seeds found under packs/")
    print(json.dumps(summary, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
