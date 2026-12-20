"""Register-content comparison: the JS bundle builder's records
pack against the Python importer's base database.

Every table the Python schema carries must hash identically in
both databases (canonical JSON of rows in rowid order). The two
tables the JS builder adds (served_derivations, pack_lineage) are
the named difference, reported, not compared.

    python3 compare_packs.py BASE.db RECORDS-PACK.zip
"""

import hashlib
import json
import sqlite3
import sys
import zipfile
from pathlib import Path

ADDED_BY_BUILDER = ("served_derivations", "pack_lineage", "sqlite_sequence")


def table_hash(conn, table):
    rows = conn.execute(f"SELECT * FROM {table} ORDER BY rowid").fetchall()
    canon = json.dumps(rows, default=str, sort_keys=False)
    return hashlib.sha256(canon.encode("utf-8")).hexdigest(), len(rows)


def main():
    base_path, pack_path = sys.argv[1], sys.argv[2]
    tmp = Path("/tmp/_pack_compare.db")
    with zipfile.ZipFile(pack_path) as zf:
        manifest = json.loads(zf.read("records-manifest.json"))
        tmp.write_bytes(zf.read("tracker.db"))
    base = sqlite3.connect(base_path)
    pack = sqlite3.connect(tmp)
    tables = [r[0] for r in base.execute(
        "SELECT name FROM sqlite_master WHERE type='table' "
        "AND name NOT LIKE 'sqlite_%' ORDER BY name")]
    failures = 0
    for table in tables:
        bh, bn = table_hash(base, table)
        ph, pn = table_hash(pack, table)
        state = "OK" if bh == ph and bn == pn else "DIFF"
        if state == "DIFF":
            failures += 1
        print(f"{state} {table}: base {bn} rows, pack {pn} rows")
    pack_tables = {r[0] for r in pack.execute(
        "SELECT name FROM sqlite_master WHERE type='table'")}
    added = sorted(pack_tables - set(tables))
    print("tables added by the JS builder:", ", ".join(added))
    unexpected = [t for t in added if t not in ADDED_BY_BUILDER]
    if unexpected:
        print("UNEXPECTED added tables:", ", ".join(unexpected))
        failures += 1
    db_bytes = tmp.read_bytes()
    hash_ok = hashlib.sha256(db_bytes).hexdigest() == manifest["db_sha256"]
    print("manifest db_sha256 matches pack database:", hash_ok)
    if not hash_ok:
        failures += 1
    print("counts in manifest:", manifest["counts"])
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
