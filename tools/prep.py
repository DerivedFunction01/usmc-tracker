"""This-side prep for the JS bundle builders (STATIC-DEPLOYMENT.md,
translation table: the importer and the derivations stay Python in
this pass; the pack assembly is JS).

Builds a population's base database with the Python importer and
dumps every derivation the static app serves as JSON, for
tools/build-packs.mjs to materialize into the records pack.

    python3 prep.py --register-dir DIR --fixtures-dir DIR \
        --db OUT.db --derivations-dir DIR [--as-of YYYY-MM-DD]
"""

import argparse
import json
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(REPO))

from tracker import importer, store  # noqa: E402
from tracker.derive import (  # noqa: E402
    dues, lifecycle, locations, media, nomenclature, plates,
    programme_board, requisitions, rollups, shortfall,
)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--register-dir", required=True)
    parser.add_argument("--fixtures-dir", required=True)
    parser.add_argument("--db", required=True)
    parser.add_argument("--derivations-dir", required=True)
    parser.add_argument("--as-of", default="2026-12-18")
    args = parser.parse_args()

    db_path = Path(args.db)
    if db_path.exists():
        db_path.unlink()
    conn = store.connect(db_path)
    store.create_schema(conn)
    counts = importer.import_register(
        conn, register_dir=args.register_dir, fixtures_dir=args.fixtures_dir)
    conn.commit()

    out = Path(args.derivations_dir)
    out.mkdir(parents=True, exist_ok=True)

    def dump(name, value):
        (out / (name + ".json")).write_text(
            json.dumps(value, indent=1, default=str), encoding="utf-8")

    dump("counts", counts)
    dump("shortfalls", shortfall.reconcile(conn))
    dump("queue", nomenclature.queue_summary(conn))
    dump("nomenclature_queue", nomenclature.resolution_queue(conn))
    dump("rollup", rollups.location_rollup(conn))
    dump("dues", dues.due_items(conn, args.as_of))
    dump("pipeline", requisitions.pipeline_summary(conn))
    dump("board", programme_board.programme_board(conn, args.as_of))
    dump("plates", plates.plate_completeness(conn))
    dump("locations", {
        "summary": locations.queue_summary(conn),
        "queue": locations.resolution_queue(conn),
    })
    dump("lifecycle", {
        "receipts": lifecycle.receipt_summary(conn),
        "awp_holds": lifecycle.awp_holds(conn, args.as_of),
        "last_verified": lifecycle.last_verified(conn),
        "open_calibration_absences": lifecycle.open_calibration_absences(
            conn, args.as_of),
        "installed": lifecycle.installed_items(conn),
    })
    dump("media", {
        "summary": media.coverage_summary(conn),
        "queue_summary": media.queue_summary(conn),
        "carry_report": media.carry_report(conn),
    })
    conn.close()
    print(json.dumps(counts))
    return 0


if __name__ == "__main__":
    sys.exit(main())
