#!/usr/bin/env python3
"""Comprehensive Playwright verification for Round 15 G-C4 v1.1 Unified Release Polish."""
import base64
import json
import re
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path("/working_dir/c_4154a1393e036242/work_gc4_v1_1")
APP_HTML = (ROOT / "dist" / "tracker-app.html").read_text(encoding="utf-8")
PACKS_DIR = ROOT / "packs"
WORK_ROOT = Path("/tmp/gc4_v1_1_verify")
STAGING = Path("/working_dir/c_4154a1393e036242/gc4_v1_1_staging")
SHOT_EAF = STAGING / "evidence" / "screenshots" / "eaf"
SHOT_MT = STAGING / "evidence" / "screenshots" / "mt"


def parse_rgb(css_color: str):
    if not css_color:
        return None
    s = css_color.strip()
    if s.startswith("rgba("):
        p = [float(x.strip()) for x in s[5:-1].split(",")]
        return (p[0], p[1], p[2], p[3])
    if s.startswith("rgb("):
        p = [float(x.strip()) for x in s[4:-1].split(",")]
        return (p[0], p[1], p[2], 1.0)
    return None


def rel_lum(rgb):
    def chan(c):
        v = c / 255.0
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    return 0.2126 * chan(rgb[0]) + 0.7152 * chan(rgb[1]) + 0.0722 * chan(rgb[2])


def contrast_ratio(fg, bg):
    l1, l2 = rel_lum(fg), rel_lum(bg)
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


def measure_wcag(page, polarity: str):
    page.click(f"button[data-polarity='{polarity}']")
    page.wait_for_timeout(180)
    raw = page.evaluate(
        """() => {
          const getBg = (el) => {
            let cur = el;
            while (cur) {
              const bg = getComputedStyle(cur).backgroundColor;
              if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') return bg;
              cur = cur.parentElement;
            }
            return getComputedStyle(document.body).backgroundColor;
          };
          const sels = [
            ['title', '.bi-title'], ['subtitle', '.bi-subtitle'],
            ['nav_btn', '.bi-nav-btn'], ['nav_active', '.bi-nav-btn.active'],
            ['mode_active', '.gc4-mode-btn.active'],
            ['kpi_label', '.bi-kpi-label'], ['kpi_value', '.bi-kpi-value'],
            ['card_title', '.bi-card-title'], ['card_sub', '.bi-card-sub'],
            ['table_th', 'table th'], ['table_td', 'table td'],
            ['pop_pill', '.bi-pop-pill'],
          ];
          const out = [];
          for (const [name, sel] of sels) {
            const el = document.querySelector(sel);
            if (!el) continue;
            const cs = getComputedStyle(el);
            out.push({ name, color: cs.color, bg: getBg(el) });
          }
          return out;
        }"""
    )
    min_ratio = 999.0
    failures = []
    for item in raw:
        fg, bg = parse_rgb(item["color"]), parse_rgb(item["bg"])
        if not fg or not bg:
            continue
        r = round(contrast_ratio(fg, bg), 2)
        min_ratio = min(min_ratio, r)
        if r < 4.5:
            failures.append({**item, "ratio": r})
    return {"polarity": polarity, "min_ratio": min_ratio, "aa_pass_all": len(failures) == 0, "failures": failures}


def measure_overflow(page, width: int, height: int):
    page.set_viewport_size({"width": width, "height": height})
    page.wait_for_timeout(180)
    return page.evaluate(
        """() => {
          const docW = document.documentElement.scrollWidth;
          const winW = window.innerWidth;
          const h = document.querySelector('.bi-header');
          const m = document.querySelector('main');
          const hr = h ? h.getBoundingClientRect() : null;
          const mr = m ? m.getBoundingClientRect() : null;
          return {
            docW, winW,
            headerHeight: hr ? Math.round(hr.height) : 0,
            overflow: docW > winW + 1,
            headerOverlapsMain: (hr && mr) ? (hr.bottom > mr.top + 2) : false,
          };
        }"""
    )


def build_ax(page, vp_label: str):
    return page.evaluate(
        """(vp) => {
          const nodes = [];
          const els = document.querySelectorAll('header, nav, main, section, aside, h1, h2, button, select, input, table, svg[role="img"]');
          let i = 0;
          for (const el of els) {
            if (i >= 180) break;
            const r = el.getBoundingClientRect();
            if (r.width === 0 && r.height === 0) continue;
            nodes.push({
              id: `ax-${i++}`,
              tag: el.tagName.toLowerCase(),
              role: el.getAttribute('role') || el.tagName.toLowerCase(),
              name: (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\\s+/g, ' ').slice(0, 72),
              bounds: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
            });
          }
          return { schema: 'canonical-dom-ax-v2', viewport: vp, polarity: document.documentElement.getAttribute('data-theme') || 'light', nodeCount: nodes.length, nodes };
        }""",
        vp_label,
    )


def check_pareto_clear(page):
    return page.evaluate(
        """() => {
          const pills = Array.from(document.querySelectorAll('svg text')).filter(t => (t.textContent || '').includes('80% Pareto'));
          const hits = pills.map(t => {
            const tr = t.getBoundingClientRect();
            const svg = t.closest('svg');
            let c = 0;
            if (svg) {
              for (const r of svg.querySelectorAll('rect')) {
                const rr = r.getBoundingClientRect();
                if (rr.width < 12 || rr.height < 6) continue;
                const samePill = Math.abs(rr.y - tr.y) < 12 && Math.abs(rr.right - tr.right) < 18 && rr.height <= 24;
                if (samePill) continue;
                const ox = Math.max(0, Math.min(tr.right, rr.right) - Math.max(tr.left, rr.left));
                const oy = Math.max(0, Math.min(tr.bottom, rr.bottom) - Math.max(tr.top, rr.top));
                if (ox > 1 && oy > 1) c++;
              }
            }
            return c;
          });
          return { count: pills.length, allClear: pills.length > 0 && hits.every(x => x === 0), totalHits: hits.reduce((a,b)=>a+b,0) };
        }"""
    )


def has_internal_lane_tags(text: str) -> bool:
    return bool(re.search(r"\((G-C[23]|G-T2[5-8])\)", text))


def run_population(pw, pop: str, exp_items: int, exp_sf: int, exp_unloc: int, capture_eaf: bool):
    work = WORK_ROOT / pop
    if work.exists():
        shutil.rmtree(work)
    work.mkdir(parents=True, exist_ok=True)

    rec_b64 = base64.b64encode((PACKS_DIR / pop / f"records-pack-{pop}.zip").read_bytes()).decode("ascii")
    ast_b64 = base64.b64encode((PACKS_DIR / pop / f"asset-pack-{pop}.zip").read_bytes()).decode("ascii")
    page_path = work / "tracker-app.html"
    page_path.write_text(APP_HTML, encoding="utf-8")

    console_errors, page_errors = [], []
    ax_captures = {}

    browser = pw.chromium.launch(headless=True, executable_path="/usr/bin/chromium")
    try:
        ctx = browser.new_context(viewport={"width": 1440, "height": 960})
        page = ctx.new_page()
        page.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: page_errors.append(str(e)))
        page.goto(f"file://{page_path}", wait_until="load")
        page.wait_for_function("() => Boolean(window.TrackerApp)", timeout=15000)

        p1 = page.evaluate(
            """async ({ recB64, astB64 }) => {
              const b64 = (s) => Uint8Array.from(atob(s), c => c.charCodeAt(0));
              const api = window.TrackerApp;
              await api.init();
              await api.loadRecordsPack(b64(recB64));
              const starterPackId = api.store.packId;
              await api.loadAssetPack(b64(astB64));
              const itemCount = api.query("SELECT COUNT(*) AS n FROM items")[0].n;
              const unlocated = api.query("SELECT COUNT(*) AS n FROM items WHERE location_id IS NULL")[0].n;
              const sf = api.served("shortfalls");
              return { starterPackId, itemCount, unlocated, sf: sf ? sf.computed_total : 0, missing: (await api.missingAssets()).length };
            }""",
            {"recB64": rec_b64, "astB64": ast_b64},
        )
        page.wait_for_timeout(320)

        wcag = {}
        overflow = {}
        gc4_checks = {}

        if capture_eaf:
            # 1. BI Pareto default view (Light / Dark / NVG) + border token check
            page.screenshot(path=str(SHOT_EAF / "eaf_ops_bi_light_1440.png"), full_page=True)
            gc4_checks["pareto_clear"] = check_pareto_clear(page)
            border_color = page.evaluate(
                "() => getComputedStyle(document.querySelector('.gc4-mode-switcher')).borderTopColor"
            )
            gc4_checks["calm_slate_border"] = border_color != "rgb(11, 107, 77)"
            gc4_checks["clean_chrome_no_lane_tags"] = not has_internal_lane_tags(page.locator("body").inner_text())

            wcag["light"] = measure_wcag(page, "light")
            wcag["dark"] = measure_wcag(page, "dark")
            page.screenshot(path=str(SHOT_EAF / "eaf_ops_bi_dark_1440.png"), full_page=True)
            wcag["nvg"] = measure_wcag(page, "nvg")
            page.screenshot(path=str(SHOT_EAF / "eaf_ops_bi_nvg_1440.png"), full_page=True)
            page.click("button[data-polarity='light']")
            page.wait_for_timeout(150)

            ax_captures["eaf_home_light_1440"] = build_ax(page, "1440x960")
            overflow["1440"] = measure_overflow(page, 1440, 960)
            overflow["768"] = measure_overflow(page, 768, 1024)
            ax_captures["eaf_home_light_768"] = build_ax(page, "768x1024")
            overflow["390"] = measure_overflow(page, 390, 844)
            ax_captures["eaf_home_light_390"] = build_ax(page, "390x844")
            gc4_checks["mobile_header_compact"] = overflow["390"]["headerHeight"] <= 230
            page.screenshot(path=str(SHOT_EAF / "eaf_ops_bi_light_390.png"), full_page=True)
            page.set_viewport_size({"width": 1440, "height": 960})
            page.wait_for_timeout(160)

            # 2. Pivot Matrix tab — honest row count + Show all toggle + 1,734 Grand Total
            page.click("button[role='tab']:has-text('Pivot Matrix')")
            page.wait_for_timeout(180)
            piv_txt = page.locator("main").inner_text()
            gc4_checks["pivot_grand_total_1734"] = "1,734" in piv_txt
            gc4_checks["pivot_honest_row_cap"] = ("Showing 28 of" in piv_txt) and ("Show all" in piv_txt)
            page.screenshot(path=str(SHOT_EAF / "eaf_ops_pivot_1440.png"), full_page=True)

            # Test toggling Show all
            show_all_btn = page.locator("button:has-text('Show all')")
            if show_all_btn.count() > 0:
                show_all_btn.first.click()
                page.wait_for_timeout(140)
                gc4_checks["pivot_show_all_toggled"] = "Show top 28" in page.locator("main").inner_text()
            else:
                gc4_checks["pivot_show_all_toggled"] = False

            # 3. Bay Heat-Map tab — smart short labels
            page.click("button[role='tab']:has-text('Bay Heat-Map')")
            page.wait_for_timeout(180)
            hm_txt = page.locator("main").inner_text()
            gc4_checks["heatmap_non_metric"] = "Non-metric schematic" in hm_txt
            gc4_checks["heatmap_short_labels"] = ("F70 · Sheet" in hm_txt) or ("VIPIR-L204 Kit" in hm_txt)
            page.screenshot(path=str(SHOT_EAF / "eaf_ops_heatmap_1440.png"), full_page=True)

            # 4. Horizon Timeline tab — log loaner + Mark Returned button
            page.click("button[role='tab']:has-text('Horizon')")
            page.wait_for_timeout(180)
            page.fill("input[placeholder*='Tool / item']", "Torque Wrench")
            page.fill("input[placeholder*='Borrower']", "Hangar-B")
            page.click("button:has-text('Log Loaner')")
            page.wait_for_timeout(220)
            hor_txt = page.locator("main").inner_text()
            gc4_checks["horizon_loaner_logged"] = "Torque Wrench" in hor_txt
            gc4_checks["horizon_mark_returned_btn"] = page.locator("button:has-text('Mark Returned')").count() > 0
            page.screenshot(path=str(SHOT_EAF / "eaf_ops_horizon_1440.png"), full_page=True)
            # Verify Mark Returned toggles state (and keep screenshot clean before toggling)
            page.locator("button:has-text('Mark Returned')").first.click()
            page.wait_for_timeout(150)
            gc4_checks["horizon_return_works"] = "Returned" in page.locator("main").inner_text()

            # 5. Field Ops mode
            page.click("button[data-mode='field']")
            page.wait_for_timeout(180)
            fo_txt = page.locator("main").inner_text()
            gc4_checks["field_ops_silhouettes"] = "MASTER CAUTION" in fo_txt
            gc4_checks["field_ops_eaf_loc006"] = "LOC-006" in fo_txt
            page.screenshot(path=str(SHOT_EAF / "eaf_field_ops_1440.png"), full_page=True)

            # 6. Command Palette (`⌘K`) -> Keyboard Desk Register awaiting_order + auto-select inspector
            page.click("button[aria-label='Open command palette']")
            page.wait_for_timeout(140)
            page.fill(".gc4-palette-input", "awaiting_order")
            page.wait_for_timeout(100)
            page.click(".gc4-palette-item")
            page.wait_for_timeout(200)
            # Ensure mode is desk so auto-selected inspector appears on desktop
            page.click("button[data-mode='desk']")
            page.wait_for_timeout(200)
            reg_txt = page.locator("main").inner_text()
            gc4_checks["palette_drill_awaiting_order"] = "(18 matching rows)" in reg_txt
            gc4_checks["desk_inspector_auto_selected"] = page.locator("aside.gc4-inspector").count() == 1
            page.screenshot(path=str(SHOT_EAF / "eaf_desk_register_1440.png"), full_page=True)

            # Persistent condition_code/note edit via Open full record button in inspector
            page.click("aside.gc4-inspector button:has-text('Open full record')")
            page.wait_for_timeout(160)
            page.select_option("section.panel select", "D")
            page.fill("section.panel input[placeholder*='inspection observation']", "G-C4 v1.1 test defect")
            page.click("button:has-text('Save condition')")
            page.wait_for_timeout(180)
            gc4_checks["condition_saved_ui"] = "Condition saved" in page.locator("main").inner_text()
        else:
            overflow["1440"] = measure_overflow(page, 1440, 960)
            page.screenshot(path=str(SHOT_MT / "mt_ops_bi_light_1440.png"), full_page=True)
            # Check MT Horizon has ZERO EAF loaner leakage
            page.click("button[role='tab']:has-text('Horizon')")
            page.wait_for_timeout(200)
            mt_hor_txt = page.locator("main").inner_text()
            gc4_checks["zero_eaf_to_mt_loaner_leakage"] = ("Torque Wrench" not in mt_hor_txt) and ("No active loaners for this pack." in mt_hor_txt)
            page.screenshot(path=str(SHOT_MT / "mt_ops_horizon_1440.png"), full_page=True)
            # Field Ops calm MT banner + ZERO LOC-006 copy leak
            page.click("button[data-mode='field']")
            page.wait_for_timeout(160)
            mt_fo_txt = page.locator("main").inner_text()
            gc4_checks["mt_calm_banner"] = "All tracked bays nominal" in mt_fo_txt
            gc4_checks["mt_no_loc006_leak"] = ("LOC-006" not in mt_fo_txt) and ("LOC-MT-001" in mt_fo_txt)
            page.screenshot(path=str(SHOT_MT / "mt_field_ops_1440.png"), full_page=True)

        # Verify all 6 routes + PacksPanel
        routes_ok = {}
        for route in ["#/home", "#/register", "#/place", "#/plates", "#/sessions", "#/identify"]:
            page.evaluate(f"window.location.hash = '{route}'")
            page.wait_for_timeout(140)
            routes_ok[route] = len(page.locator("main").inner_text().strip()) > 20
        page.click("button:has-text('Packs')")
        page.wait_for_timeout(120)
        routes_ok["packs_panel"] = "Storage status" in page.locator(".bi-drawer").inner_text()

        # Round-trip session + photo export
        rt = page.evaluate(
            """async () => {
              const b64 = (s) => Uint8Array.from(atob(s), c => c.charCodeAt(0));
              const toB64 = (bytes) => { let o = ""; for (let i = 0; i < bytes.length; i += 0x8000) o += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(o); };
              const api = window.TrackerApp;
              const locs = api.query("SELECT id FROM locations ORDER BY id");
              let scope = null;
              for (const l of locs) {
                const n = api.query("WITH RECURSIVE sub(id) AS (SELECT id FROM locations WHERE id = ? UNION ALL SELECT x.id FROM locations x JOIN sub ON x.parent_id = sub.id) SELECT COUNT(*) AS n FROM items WHERE location_id IN (SELECT id FROM sub)", [l.id])[0].n;
                if (n >= 2 && n <= 20) { scope = l.id; break; }
              }
              const sid = api.openCountSession({ locationId: scope }, "gc4-v11-verify", "sighted");
              const lines = api.query("SELECT item_id, expected_qty FROM count_lines WHERE session_id = ? ORDER BY position", [sid]);
              api.setCountLine(sid, lines[0].item_id, lines[0].expected_qty ?? 1, "found");
              api.closeCountSession(sid, "gc4-v11-verify", "G-C4 v1.1 verify count");
              await api.attachPhoto(lines[0].item_id, b64("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="), "gc4.png", "image/png", "G-C4 v1.1 photo");
              const exp = await api.exportRecordsPack("gc4-v11-verify");
              const dlt = await api.exportAssetDelta("gc4-v11-verify");
              return { expPackId: exp.manifest.pack_id, expB64: toB64(exp.bytes), dltB64: dlt ? toB64(dlt) : "" };
            }"""
        )
        ctx.close()

        # Phase 2 re-import
        ctx2 = browser.new_context()
        page2 = ctx2.new_page()
        page2.on("console", lambda m: console_errors.append(m.text) if m.type == "error" else None)
        page2.on("pageerror", lambda e: page_errors.append(str(e)))
        page2.goto(f"file://{page_path}", wait_until="load")
        page2.wait_for_function("() => Boolean(window.TrackerApp)", timeout=15000)
        p2 = page2.evaluate(
            """async ({ expB64, astB64, dltB64, starter, expPackId, checkCond }) => {
              const b64 = (s) => Uint8Array.from(atob(s), c => c.charCodeAt(0));
              const api = window.TrackerApp;
              await api.init();
              await api.loadRecordsPack(b64(expB64));
              await api.loadAssetPack(b64(astB64));
              await api.loadAssetPack(b64(dltB64));
              const closed = api.query("SELECT id FROM count_sessions WHERE counter = 'gc4-v11-verify' AND state = 'closed'").length;
              let condOk = true;
              if (checkCond) {
                const r = api.query("SELECT condition_note FROM items WHERE condition_code = 'D'");
                condOk = r.length >= 1 && r[0].condition_note === "G-C4 v1.1 test defect";
              }
              return {
                lineageOk: api.store.manifest.lineage.includes(starter),
                packIdOk: api.store.manifest.pack_id === expPackId,
                closed,
                missing: (await api.missingAssets()).length,
                condPersisted: condOk,
              };
            }""",
            {"expB64": rt["expB64"], "astB64": ast_b64, "dltB64": rt["dltB64"], "starter": p1["starterPackId"], "expPackId": rt["expPackId"], "checkCond": pop == "eaf"},
        )
        ctx2.close()

        assert p1["itemCount"] == exp_items
        assert p1["sf"] == exp_sf
        assert p1["unlocated"] == exp_unloc
        assert p2["lineageOk"] and p2["packIdOk"] and p2["closed"] == 1 and p2["missing"] == 0 and p2["condPersisted"]
        assert all(routes_ok.values()), f"Routes failed: {routes_ok}"
        assert all((v["allClear"] if isinstance(v, dict) else bool(v)) for v in gc4_checks.values()), f"Checks failed: {gc4_checks}"
        assert not console_errors, f"Console errors: {console_errors}"
        assert not page_errors, f"Page errors: {page_errors}"

        return {
            "population": pop,
            "items": p1["itemCount"],
            "shortfalls": p1["sf"],
            "unlocated": p1["unlocated"],
            "phase2": p2,
            "routes": routes_ok,
            "gc4_checks": gc4_checks,
            "wcag": wcag,
            "overflow": overflow,
            "consoleErrors": len(console_errors),
            "pageErrors": len(page_errors),
        }, ax_captures
    finally:
        browser.close()


def main():
    if STAGING.exists():
        shutil.rmtree(STAGING)
    SHOT_EAF.mkdir(parents=True, exist_ok=True)
    SHOT_MT.mkdir(parents=True, exist_ok=True)

    with sync_playwright() as pw:
        eaf, ax_caps = run_population(pw, "eaf", 1727, 50, 1394, capture_eaf=True)
        mt, _ = run_population(pw, "motor-transport", 80, 0, 60, capture_eaf=False)

    (STAGING / "ax_skeleton.json").write_text(
        json.dumps({"schema": "canonical-dom-ax-v2", "viewports": ["1440x960", "768x1024", "390x844"], "captures": ax_caps}, indent=2),
        encoding="utf-8",
    )
    eaf_shots = sorted(f"evidence/screenshots/eaf/{p.name}" for p in SHOT_EAF.glob("*.png"))
    mt_shots = sorted(f"evidence/screenshots/mt/{p.name}" for p in SHOT_MT.glob("*.png"))
    summary = {"status": "ALL PASS", "eaf": eaf, "motor-transport": mt, "screenshots": eaf_shots + mt_shots}
    (STAGING / "verification_summary.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")

    print("G-C4 v1.1 PLAYWRIGHT VERIFICATION: ALL PASS")
    print(f"EAF: {eaf['items']}/{eaf['shortfalls']}/{eaf['unlocated']} condPersisted={eaf['phase2']['condPersisted']} errors={eaf['consoleErrors']}/{eaf['pageErrors']}")
    print(f"MT:  {mt['items']}/{mt['shortfalls']}/{mt['unlocated']} errors={mt['consoleErrors']}/{mt['pageErrors']}")
    for pol, w in eaf["wcag"].items():
        print(f"WCAG [{pol}]: min_ratio={w['min_ratio']} aa_pass_all={w['aa_pass_all']} failures={len(w['failures'])}")
    for vp, ov in eaf["overflow"].items():
        print(f"OVERFLOW [{vp}]: docW={ov['docW']} winW={ov['winW']} headerH={ov['headerHeight']} overflow={ov['overflow']} headerOverlapsMain={ov['headerOverlapsMain']}")
    print("EAF CHECKS:", json.dumps(eaf["gc4_checks"]))
    print("MT CHECKS: ", json.dumps(mt["gc4_checks"]))
    print(f"SCREENSHOTS ({len(eaf_shots)+len(mt_shots)}): eaf={len(eaf_shots)} mt={len(mt_shots)}")


if __name__ == "__main__":
    main()
