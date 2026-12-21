#!/usr/bin/env python3
"""Build synthetic EAF and Motor T 612-row SQLite records packs for Playwright loaded-state gating.

Schema matches tools/roundtrip-fixture.mjs (shortfalls.shortfall_class, no optional qty_required_raw).
Zero external dependencies (Python stdlib sqlite3 + zipfile).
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


def _write_pack_zip(db_path: Path, population: str, counts: dict[str, int], out_zip: Path) -> None:
    db_bytes = db_path.read_bytes()
    pack_id = sha256_hex(db_bytes)
    exported_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    manifest = {
        "pack_kind": "records",
        "pack_id": pack_id,
        "parent_pack_id": None,
        "lineage": [pack_id],
        "exporter": "cp016-gate-fixture",
        "exported_at": exported_at,
        "population": population,
        "db_file": "tracker.db",
        "db_sha256": pack_id,
        "db_bytes": len(db_bytes),
        "counts": counts,
        "served_as_of": "2026-12-21",
        "served_derivations": ["counts", "shortfalls"],
    }
    out_zip.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(out_zip, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("tracker.db", db_bytes)
        zf.writestr("records-manifest.json", json.dumps(manifest, indent=2))


def build_eaf_fixture(out_zip: Path) -> dict[str, int]:
    with tempfile.TemporaryDirectory() as td:
        db_path = Path(td) / "tracker.db"
        conn = sqlite3.connect(db_path)
        _init_schema(conn)

        locs = [
            ("LOC-SYN-ROOT", None, "Synthetic Root Facility"),
            ("LOC-SYN-BAY-1", "LOC-SYN-ROOT", "Synthetic Bay 1"),
            ("LOC-SYN-BAY-2", "LOC-SYN-ROOT", "Synthetic Bay 2"),
            ("LOC-SYN-RACK-A", "LOC-SYN-BAY-1", "Rack A"),
            ("LOC-SYN-RACK-B", "LOC-SYN-BAY-1", "Rack B"),
            ("LOC-SYN-BENCH", "LOC-SYN-BAY-2", "Calibration Bench"),
            ("LOC-SYN-OVERFLOW", "LOC-SYN-ROOT", "Overflow Cage"),
            ("LOC-SYN-QUAR", "LOC-SYN-ROOT", "Quarantine Bin"),
        ]
        conn.executemany("INSERT INTO locations VALUES (?,?,?)", locs)
        conn.executemany(
            "INSERT INTO plates VALUES (?,?,?)",
            [
                ("PLT-SYN-01", "Synthetic Fixture Plate 1", "1"),
                ("PLT-SYN-02", "Synthetic Fixture Plate 2", "2"),
            ],
        )

        items = []
        for idx in range(1, 66):
            loc_id = None if idx <= 5 else locs[(idx % len(locs))][0]
            plate_id = "PLT-SYN-01" if idx <= 20 else ("PLT-SYN-02" if idx <= 35 else None)
            callout = str(idx) if plate_id else None
            nsn = f"5305-00-100-{idx:04d}" if idx % 2 == 0 else None
            items.append(
                (
                    f"ITM-SYN-{idx:03d}",
                    loc_id,
                    plate_id,
                    callout,
                    float((idx % 7) + 1),
                    f"Synthetic Component {idx:03d}",
                    f"COMPONENT, SYN-{idx:03d}",
                    f"SYN-PN-{idx:04d}",
                    nsn,
                    "SYN-KIT-A" if idx % 3 == 0 else "SYN-KIT-B",
                    "A",
                    "synthetic fixture",
                )
            )
        conn.executemany("INSERT INTO items VALUES (?,?,?,?,?,?,?,?,?,?,?,?)", items)
        conn.executemany(
            "INSERT INTO plate_callouts VALUES (?,?,?)",
            [("PLT-SYN-01", str(i), f"ITM-SYN-{i:03d}") for i in range(1, 11)],
        )
        shortfalls = [
            (f"SF-SYN-{i:02d}", f"ITM-SYN-{i:03d}", "awaiting_order" if i % 2 == 0 else "missing_status", float(i), "synthetic shortfall")
            for i in range(1, 11)
        ]
        conn.executemany("INSERT INTO shortfalls VALUES (?,?,?,?,?)", shortfalls)

        conn.execute(
            "INSERT INTO count_sessions VALUES ('CS-SYN-001','LOC-SYN-BAY-1',NULL,'LOC-SYN-BAY-1','full','open','2026-12-20',NULL,'Synthetic Counter','physical','unverified')"
        )
        conn.executemany(
            "INSERT INTO count_lines VALUES (?,?,?,?,?,?)",
            [("CS-SYN-001", f"ITM-SYN-{i:03d}", i, 2.0, 2.0, "counted") for i in range(1, 6)],
        )

        img_hash = sha256_hex(TINY_PNG)
        img_key = f"{img_hash[:2]}/{img_hash}.png"
        img_id = f"AST-{img_hash[:12].upper()}"
        conn.execute(
            "INSERT INTO assets VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)",
            (
                img_id,
                "plate",
                "local",
                img_key,
                img_hash,
                len(TINY_PNG),
                "image/png",
                "synthetic-plate.png",
                "synthetic",
                "asset-visual",
                None,
                None,
                None,
                "stored",
                "registered",
                "synthetic-plate.png",
                "Synthetic fixture plate",
            ),
        )
        conn.execute(
            "INSERT INTO media_mappings VALUES (?,'plate','PLT-SYN-01','depicts','subject','PLT-SYN-01')",
            (img_id,),
        )

        counts = {"items": len(items), "locations": len(locs), "plates": 2, "assets": 1}
        conn.execute(
            "INSERT INTO served_derivations VALUES ('shortfalls','2026-12-21',?)",
            (json.dumps({"computed_total": len(shortfalls), "per_class": {"awaiting_order": 5, "missing_status": 5}, "rows": []}),),
        )
        conn.execute(
            "INSERT INTO served_derivations VALUES ('counts','2026-12-21',?)",
            (json.dumps(counts),),
        )
        conn.execute(
            "INSERT INTO pack_lineage (parent_pack_id, exporter, exported_at, note) VALUES (NULL,'cp016-gate-fixture','2026-12-21T00:00:00Z','synthetic EAF fixture')"
        )
        conn.commit()
        conn.close()
        _write_pack_zip(db_path, "eaf", counts, out_zip)
        return counts


def build_motor_t_fixture(repo_root: Path, out_zip: Path) -> dict[str, int]:
    seed_path = repo_root / "packs" / "motor-t" / "inventory_seed.json"
    seed = json.loads(seed_path.read_text(encoding="utf-8"))
    rows = seed.get("rows") or seed.get("items") or []

    with tempfile.TemporaryDirectory() as td:
        db_path = Path(td) / "tracker.db"
        conn = sqlite3.connect(db_path)
        _init_schema(conn)

        zones = sorted({str(r.get("zone") or r.get("location") or "Motor Pool Bay") for r in rows})
        locs = [(f"LOC-MT-{i+1:02d}", None, z) for i, z in enumerate(zones)]
        zone_to_id = {z: f"LOC-MT-{i+1:02d}" for i, z in enumerate(zones)}
        conn.executemany("INSERT INTO locations VALUES (?,?,?)", locs)

        items = []
        shortfalls = []
        for idx, r in enumerate(rows, start=1):
            iid = str(r.get("item_uid") or r.get("id") or f"MT-{idx:05d}")
            z = str(r.get("zone") or r.get("location") or zones[0])
            loc_id = zone_to_id.get(z, locs[0][0])
            name = str(r.get("nomenclature") or r.get("name") or iid)
            pn = r.get("part_number") or r.get("pn") or None
            nsn = r.get("nsn") or None
            fam = r.get("system_or_kit") or r.get("vehicle_platform") or r.get("archetype_uid") or None
            qty = float(r.get("on_hand") or r.get("qty_on_hand") or 1)
            items.append((iid, loc_id, None, None, qty, name, name, pn, nsn, fam, "A", "motor-t seed"))
            if idx <= 79:
                shortfalls.append((f"SF-MT-{idx:03d}", iid, "awaiting_order" if idx % 2 == 0 else "missing_status", 1.0, "motor-t seed shortfall"))

        conn.executemany("INSERT INTO items VALUES (?,?,?,?,?,?,?,?,?,?,?,?)", items)
        conn.executemany("INSERT INTO shortfalls VALUES (?,?,?,?,?)", shortfalls)

        counts = {"items": len(items), "locations": len(locs), "plates": 0, "assets": 0}
        conn.execute(
            "INSERT INTO served_derivations VALUES ('shortfalls','2026-12-21',?)",
            (json.dumps({"computed_total": len(shortfalls), "per_class": {"awaiting_order": 39, "missing_status": 40}, "rows": []}),),
        )
        conn.execute(
            "INSERT INTO served_derivations VALUES ('counts','2026-12-21',?)",
            (json.dumps(counts),),
        )
        conn.execute(
            "INSERT INTO pack_lineage (parent_pack_id, exporter, exported_at, note) VALUES (NULL,'cp016-gate-fixture','2026-12-21T00:00:00Z','motor-t 612-row seed')"
        )
        conn.commit()
        conn.close()
        _write_pack_zip(db_path, "motor-t", counts, out_zip)
        return counts


def main() -> int:
    p = argparse.ArgumentParser()
    p.add_argument("--repo", required=True)
    p.add_argument("--out-dir", required=True)
    args = p.parse_args()
    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    eaf_counts = build_eaf_fixture(out_dir / "eaf-records.zip")
    mt_counts = build_motor_t_fixture(Path(args.repo), out_dir / "motor-t-records.zip")
    print(json.dumps({"eaf": eaf_counts, "motor-t": mt_counts}, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
