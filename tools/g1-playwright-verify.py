#!/usr/bin/env python3
"""Playwright verification for Phase 0 G1:
- Opens dist/tracker-app.html from file:// in fresh browser contexts
- Runs full round-trip proof (Phase 1 -> zip scan -> Phase 2) for eaf & motor-transport
- Verifies reactive UI updates across all 6 views + hash routing (#/home .. #/identify)
- Verifies zero console errors and zero uncaught pageerrors
- Verifies EAF (1727 items / 50 shortfalls) and MT (80 items / 0 shortfalls) counts
"""
import base64
import io
import json
import os
import shutil
import sys
import zipfile
from pathlib import Path
from playwright.sync_api import sync_playwright

STATIC_DIR = Path(__file__).resolve().parent.parent
APP_HTML = (STATIC_DIR / "dist" / "tracker-app.html").read_text(encoding="utf-8")
PACKS_DIR = STATIC_DIR / "packs"
WORK_ROOT = Path("/tmp/g1_playwright_verify")


def run_population(pw, population: str, expected_items: int, expected_shortfalls: int):
    work = WORK_ROOT / population
    if work.exists():
        shutil.rmtree(work)
    work.mkdir(parents=True, exist_ok=True)

    records_zip = PACKS_DIR / population / f"records-pack-{population}.zip"
    assets_zip = PACKS_DIR / population / f"asset-pack-{population}.zip"
    records_b64 = base64.b64encode(records_zip.read_bytes()).decode("ascii")
    assets_b64 = base64.b64encode(assets_zip.read_bytes()).decode("ascii")

    page_path = work / "tracker-app.html"
    page_path.write_text(APP_HTML, encoding="utf-8")

    console_errors = []
    page_errors = []

    browser = pw.chromium.launch(headless=True, executable_path="/usr/bin/chromium")
    try:
        # ---- PHASE 1: Fresh browser context ----
        ctx1 = browser.new_context()
        page = ctx1.new_page()
        page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        page.goto(f"file://{page_path}", wait_until="load")
        page.wait_for_function("() => Boolean(window.TrackerApp)", timeout=15000)

        p1 = page.evaluate(
            """async ({ recordsB64, assetsB64, population }) => {
              const b64ToBytes = (b64) => Uint8Array.from(atob(b64), c => c.charCodeAt(0));
              const bytesToB64 = (bytes) => {
                let out = "";
                for (let i = 0; i < bytes.length; i += 0x8000) {
                  out += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
                }
                return btoa(out);
              };
              const api = window.TrackerApp;
              await api.init();
              const r1 = await api.loadRecordsPack(b64ToBytes(recordsB64));
              const starterPackId = api.store.packId;
              const missingBefore = (await api.missingAssets()).length;
              const r2 = await api.loadAssetPack(b64ToBytes(assetsB64));
              const missingAfter = (await api.missingAssets()).length;
              const shortfalls = api.served("shortfalls");
              const itemCount = api.query("SELECT COUNT(*) AS n FROM items")[0].n;
              const plates = api.query("SELECT id FROM plates ORDER BY id");
              let imagePlate = null;
              for (const p of plates) {
                if (await api.plateImageUrl(p.id)) { imagePlate = p.id; break; }
              }
              const locations = api.query("SELECT id FROM locations ORDER BY id");
              let scope = null;
              for (const loc of locations) {
                const rows = api.query(
                  "WITH RECURSIVE sub(id) AS (SELECT id FROM locations WHERE id = ? " +
                  "UNION ALL SELECT l.id FROM locations l JOIN sub ON l.parent_id = sub.id) " +
                  "SELECT COUNT(*) AS n FROM items WHERE location_id IN (SELECT id FROM sub)",
                  [loc.id]
                );
                if (rows[0].n >= 2 && rows[0].n <= 20) { scope = { id: loc.id, count: rows[0].n }; break; }
              }
              const sessionId = api.openCountSession({ locationId: scope.id }, "g1-smoke", "sighted");
              const lines = api.query(
                "SELECT item_id, expected_qty FROM count_lines WHERE session_id = ? ORDER BY position",
                [sessionId]
              );
              api.setCountLine(sessionId, lines[0].item_id, lines[0].expected_qty ?? 1, "found");
              const varianceLine = lines.find(l => l.expected_qty !== null && l.item_id !== lines[0].item_id);
              if (varianceLine) {
                api.setCountLine(sessionId, varianceLine.item_id, varianceLine.expected_qty + 1, "found");
              }
              const outside = api.query(
                "SELECT id FROM items WHERE id NOT IN (SELECT item_id FROM count_lines WHERE session_id = ?) ORDER BY id LIMIT 1",
                [sessionId]
              );
              api.addUnexpectedLine(sessionId, outside[0].id, 3);
              const summary = api.closeCountSession(sessionId, "g1-smoke", "G1 verification count");
              const png = b64ToBytes("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==");
              const assetId = await api.attachPhoto(lines[0].item_id, png, "g1-smoke.png", "image/png", "G1 smoke photo");
              const exported = await api.exportRecordsPack("g1-smoke");
              const delta = await api.exportAssetDelta("g1-smoke");
              const wsInfo = api.workingStateInfo();
              return {
                r1, r2, starterPackId, missingBefore, missingAfter,
                itemCount,
                shortfallTotal: shortfalls ? shortfalls.computed_total : null,
                plateCount: plates.length,
                imagePlate,
                scope,
                sessionId,
                lineCount: lines.length,
                hasVarianceLine: Boolean(varianceLine),
                summary,
                assetId,
                exportedPackId: exported.manifest.pack_id,
                exportedParent: exported.manifest.parent_pack_id,
                exportedB64: bytesToB64(exported.bytes),
                deltaB64: delta ? bytesToB64(delta) : "",
                wsForm: wsInfo.form,
                wsSelected: wsInfo.selection?.selected,
                wsDirty: wsInfo.sentinel?.dirty,
                wsLastExport: wsInfo.sentinel?.lastExportPackId,
              };
            }""",
            {"recordsB64": records_b64, "assetsB64": assets_b64, "population": population},
        )

        # Verify reactive UI + hash routing across all 6 built views (no setTick!)
        view_checks = {}
        for route, heading in [
            ("#/home", "Home: what is waiting"),
            ("#/register", "Register by system"),
            ("#/place", "Place: the location tree"),
            ("#/plates", "Plate index"),
            ("#/sessions", "Sessions"),
            ("#/identify", "Identify: name this thing"),
        ]:
            page.evaluate(f"window.location.hash = '{route}'")
            page.wait_for_timeout(150)
            body_text = page.locator("main").inner_text()
            view_checks[route] = heading in body_text
            if not view_checks[route]:
                raise AssertionError(f"{population} route {route} missing heading '{heading}': {body_text[:200]}")

        # Also test hash deep link to closed session
        page.evaluate(f"window.location.hash = '#/sessions/{p1['sessionId']}'")
        page.wait_for_timeout(150)
        sess_text = page.locator("main").inner_text()
        view_checks["session_deeplink"] = p1["sessionId"] in sess_text and "closed" in sess_text

        # Test Identify search through the UI (no SQL in view)
        page.evaluate("window.location.hash = '#/identify'")
        page.wait_for_timeout(100)
        page.fill("input[placeholder*='worn number']", "a")
        page.click("button:has-text('Search the register')")
        page.wait_for_timeout(150)
        view_checks["identify_search"] = "Candidates:" in page.locator("main").inner_text()

        # Verify reactive update: PacksPanel should reflect open population without manual setTick
        packs_text = page.locator("section.panel").first.inner_text()
        view_checks["packs_reactive"] = (f"{expected_items} items" in packs_text) and (population in packs_text)

        ctx1.close()

        # ---- ZIP SCANS ----
        exp_bytes = base64.b64decode(p1["exportedB64"])
        with zipfile.ZipFile(io.BytesIO(exp_bytes)) as zf:
            exp_names = sorted(zf.namelist())
        assert exp_names == ["records-manifest.json", "tracker.db"], f"bad records export: {exp_names}"

        delta_bytes = base64.b64decode(p1["deltaB64"]) if p1["deltaB64"] else b""
        assert len(delta_bytes) > 0, "expected non-empty asset delta"
        with zipfile.ZipFile(io.BytesIO(delta_bytes)) as zf:
            delta_names = sorted(zf.namelist())
        delta_payloads = [n for n in delta_names if n.startswith("assets/") and n != "assets-manifest.json"]
        assert len(delta_payloads) == 2, f"expected 2 delta payloads, got {delta_payloads}"

        # ---- PHASE 2: Completely fresh browser context ----
        ctx2 = browser.new_context()
        page2 = ctx2.new_page()
        page2.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        page2.on("pageerror", lambda err: page_errors.append(str(err)))
        page2.goto(f"file://{page_path}", wait_until="load")
        page2.wait_for_function("() => Boolean(window.TrackerApp)", timeout=15000)

        p2 = page2.evaluate(
            """async ({ expB64, assetsB64, deltaB64, starterPackId, exportedPackId, expectedVariances }) => {
              const b64ToBytes = (b64) => Uint8Array.from(atob(b64), c => c.charCodeAt(0));
              const api = window.TrackerApp;
              await api.init();
              await api.loadRecordsPack(b64ToBytes(expB64));
              await api.loadAssetPack(b64ToBytes(assetsB64));
              await api.loadAssetPack(b64ToBytes(deltaB64));
              const sessions = api.query("SELECT id, state FROM count_sessions WHERE counter = 'g1-smoke' AND state = 'closed'");
              const sid = sessions[0]?.id;
              const adj = api.query("SELECT COUNT(*) AS n FROM count_adjustments WHERE session_id = ?", [sid])[0].n;
              const unexp = api.query("SELECT COUNT(*) AS n FROM count_lines WHERE session_id = ? AND scan_state = 'unexpected'", [sid])[0].n;
              const photo = api.query("SELECT id FROM assets WHERE original_filename = 'g1-smoke.png'");
              const missing = (await api.missingAssets()).length;
              const info = api.workingStateInfo();
              return {
                lineageOk: api.store.manifest.lineage.includes(starterPackId),
                closedSessionCount: sessions.length,
                sessionId: sid,
                adjustments: adj,
                expectedVariances,
                unexpected: unexp,
                photoCount: photo.length,
                missing,
                sentinelOk: info.sentinel?.packId === exportedPackId,
              };
            }""",
            {
                "expB64": p1["exportedB64"],
                "assetsB64": assets_b64,
                "deltaB64": p1["deltaB64"],
                "starterPackId": p1["starterPackId"],
                "exportedPackId": p1["exportedPackId"],
                "expectedVariances": p1["summary"]["variances"],
            },
        )
        ctx2.close()

        assert p1["itemCount"] == expected_items, f"{population} items: {p1['itemCount']} != {expected_items}"
        assert p1["shortfallTotal"] == expected_shortfalls, f"{population} shortfalls: {p1['shortfallTotal']} != {expected_shortfalls}"
        assert p1["missingAfter"] == 0, f"{population} missingAfter={p1['missingAfter']}"
        if population == "eaf":
            assert p1["imagePlate"], "EAF should resolve a plate image"
        assert p1["wsDirty"] is False and p1["wsLastExport"] == p1["exportedPackId"]
        assert p2["lineageOk"] and p2["closedSessionCount"] == 1
        assert p2["adjustments"] == p1["summary"]["variances"]
        assert p2["unexpected"] == 1 and p2["photoCount"] == 1
        assert p2["missing"] == 0 and p2["sentinelOk"]
        assert all(view_checks.values()), f"view checks failed: {view_checks}"
        assert not console_errors, f"console errors: {console_errors}"
        assert not page_errors, f"page errors: {page_errors}"

        return {
            "population": population,
            "items": p1["itemCount"],
            "shortfalls": p1["shortfallTotal"],
            "plates": p1["plateCount"],
            "imagePlate": p1["imagePlate"],
            "scope": p1["scope"],
            "closeSummary": p1["summary"],
            "assetId": p1["assetId"],
            "workingStateSelected": p1["wsSelected"],
            "exportedEntries": exp_names,
            "deltaPayloads": len(delta_payloads),
            "phase2": p2,
            "viewChecks": view_checks,
            "consoleErrors": len(console_errors),
            "pageErrors": len(page_errors),
        }
    finally:
        browser.close()


def main():
    with sync_playwright() as pw:
        eaf = run_population(pw, "eaf", expected_items=1727, expected_shortfalls=50)
        mt = run_population(pw, "motor-transport", expected_items=80, expected_shortfalls=0)
    print(json.dumps({"status": "ALL PASS", "eaf": eaf, "motor-transport": mt}, indent=2))


if __name__ == "__main__":
    main()
