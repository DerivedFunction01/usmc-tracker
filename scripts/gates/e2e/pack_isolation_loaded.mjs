#!/usr/bin/env node
/**
 * Loaded-state Playwright runtime isolation and persistence gate (Node/npm Playwright).
 * 100% pack-agnostic: discovers all starter packs dynamically from packs/<id>/pack-manifest.json.
 * Verifies:
 * 1. Fresh load of ?pack=<secondary> opens browsable records with zero manual file-picker import.
 * 2. Cross-pack isolation: zero bleed of primary pack vocabulary or records into secondary pack.
 * 3. Drill board / MMP task persisted under secondary pack survives page reload and does not bleed
 *    into primary pack.
 * 4. Unknown ?pack=<missing> fails closed with [data-testid="missing-pack-state"].
 * 5. Zero horizontal overflow across 1440x900, 768x1024, and 390x844 viewports.
 */
import { chromium } from "playwright";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const REPO_ROOT = resolve(process.argv[2] || process.cwd());
const HTML_PATH = join(REPO_ROOT, "dist", "tracker-app.html");
const SHOTS_DIR = resolve(process.argv[3] || "/tmp/pack-iso-screenshots");
mkdirSync(SHOTS_DIR, { recursive: true });

const FILE_URL = `file://${HTML_PATH}`;
const RESULTS = { legs: [], errors: [], screenshots: [] };

function record(name, ok, detail = "") {
  RESULTS.legs.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"} [${name}] ${detail}`);
}

function discoverPacks() {
  const packsRoot = join(REPO_ROOT, "packs");
  if (!existsSync(packsRoot)) return [];
  const found = [];
  for (const dirName of readdirSync(packsRoot).sort()) {
    const dir = join(packsRoot, dirName);
    if (!statSync(dir).isDirectory()) continue;
    const pmPath = join(dir, "pack-manifest.json");
    if (!existsSync(pmPath)) continue;
    const pm = JSON.parse(readFileSync(pmPath, "utf8"));
    const packId = String(pm.pack_id || dirName).trim().toLowerCase().replace(/_/g, "-");
    const recordsZip = join(dir, `records-pack-${packId}.zip`);
    if (!existsSync(recordsZip)) continue;
    const counts = pm.counts || {};
    const items = Number(counts.items ?? counts.assets ?? 0);
    const plates = Number(counts.plates ?? counts.publications ?? 0);
    const locations = Number(counts.locations ?? 0);
    const displayTokens = String(pm.display_name || "")
      .split(/[^A-Za-z0-9-]+/)
      .filter((t) => t.length >= 4 && !/^(pack|starter|registry|tracker|records|assets)$/i.test(t));
    found.push({ packId, dir, pm, items, plates, locations, displayTokens });
  }
  return found;
}

function extractUniqueSampleTokens(packDir, fallbackTokens) {
  const seedPath = join(packDir, "inventory_seed.json");
  const out = new Set(fallbackTokens);
  if (existsSync(seedPath)) {
    try {
      const seed = JSON.parse(readFileSync(seedPath, "utf8"));
      const rows = Array.isArray(seed) ? seed : Array.isArray(seed.items) ? seed.items : [];
      for (const row of rows.slice(0, 20)) {
        const label = String(row.location_label || row.zone || row.category || "").trim();
        if (label.length >= 6) out.add(label);
      }
    } catch {
      // ignore malformed seed
    }
  }
  return [...out];
}

const packs = discoverPacks();
if (packs.length < 2) {
  console.error(`Expected at least 2 starter packs with records zips, found ${packs.length}`);
  process.exit(1);
}

// Primary = fewer items; Secondary = larger starter pack
packs.sort((a, b) => Number(a.pm.counts?.parts || 0) - Number(b.pm.counts?.parts || 0));
const primary = packs[0];
const secondary = packs[packs.length - 1];
const primaryExclusive = extractUniqueSampleTokens(primary.dir, primary.displayTokens).filter(
  (tok) => !secondary.displayTokens.some((s) => s.toLowerCase() === tok.toLowerCase()),
);
const secondaryExpectedCount = secondary.packId;
const primaryExpectedCount = primary.packId;

const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
});

try {
  // 1. Fresh load secondary starter pack (zero manual file imports)
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const errs = [];
    page.on("pageerror", (e) => errs.push(String(e)));

    await page.goto(`${FILE_URL}?pack=${encodeURIComponent(secondary.packId)}#/home`, { waitUntil: "load" });
    await page.waitForFunction(
      (expected) => {
        const txt = document.querySelector('[data-testid="pack-status-pill"]')?.textContent || "";
        return txt.toLowerCase().includes(String(expected).toLowerCase()) && /\(\d+\s+items\)/i.test(txt);
      },
      secondaryExpectedCount,
      { timeout: 15000 },
    );

    const pill = (await page.locator('[data-testid="pack-status-pill"]').innerText()) || "";
    const loadedOk = pill.toLowerCase().includes(secondary.packId.toLowerCase()) && /\(\d+\s+items\)/i.test(pill);
    record("secondary_fresh_load_no_import", loadedOk, `pill=${pill}`);

    const bodyHome = (await page.locator("body").innerText()) || "";
    const leaked = primaryExclusive.filter((tok) => tok.length >= 8 && bodyHome.toLowerCase().includes(tok.toLowerCase()));
    record(
      "secondary_home_zero_primary_bleed",
      leaked.length === 0,
      leaked.length === 0 ? "clean" : `leaked=${leaked.slice(0, 3).join(",")}`,
    );

    await page.screenshot({ path: join(SHOTS_DIR, "secondary-home-1440.png"), fullPage: false });
    RESULTS.screenshots.push("secondary-home-1440.png");

    // Register populated
    await page.goto(`${FILE_URL}?pack=${encodeURIComponent(secondary.packId)}#/register`, { waitUntil: "load" });
    await page.waitForTimeout(800);
    const regText = (await page.locator("body").innerText()) || "";
    record("secondary_register_populated", regText.trim().length > 120, `chars=${regText.trim().length}`);
    await page.screenshot({ path: join(SHOTS_DIR, "secondary-register-1440.png"), fullPage: false });
    RESULTS.screenshots.push("secondary-register-1440.png");

    // Plates / Publications surface populated
    await page.goto(`${FILE_URL}?pack=${encodeURIComponent(secondary.packId)}#/plates`, { waitUntil: "load" });
    await page.waitForTimeout(800);
    const platesText = (await page.locator("body").innerText()) || "";
    record("secondary_plates_publications_loaded", platesText.trim().length > 80, `chars=${platesText.trim().length}`);
    await page.screenshot({ path: join(SHOTS_DIR, "secondary-plates-1440.png"), fullPage: false });
    RESULTS.screenshots.push("secondary-plates-1440.png");

    // Media surface populated and isolated
    await page.goto(`${FILE_URL}?pack=${encodeURIComponent(secondary.packId)}#/media`, { waitUntil: "load" });
    await page.waitForTimeout(800);
    const mediaText = (await page.locator("body").innerText()) || "";
    const mediaLeaked = primaryExclusive.filter((tok) => tok.length >= 8 && mediaText.toLowerCase().includes(tok.toLowerCase()));
    record(
      "secondary_media_isolated_and_populated",
      mediaText.trim().length > 80 && mediaLeaked.length === 0,
      `chars=${mediaText.trim().length}, leaked=${mediaLeaked.length}`,
    );

    // Drill board / MMP persistence across reload and zero bleed into primary pack
    await page.goto(`${FILE_URL}?pack=${encodeURIComponent(secondary.packId)}#/mmp`, { waitUntil: "load" });
    await page.waitForTimeout(600);
    const marker = "DRILL-PERSIST-CHECK-9042";
    const storageKey = `tracker-pack:${secondary.packId}:mmp-tasks-v1`;
    await page.evaluate(
      ({ key, m }) => {
        const existing = JSON.parse(localStorage.getItem(key) || "[]");
        existing.push({
          task_uid: "PERSIST-TEST-1",
          title: m,
          status: "THIS_DRILL",
          category: "PMCS",
          cadence: "DRILL",
          priority: "P2_HIGH",
          owner_role: "MAINT",
          due_date: "2026-12-28",
          linked_asset_or_loc_uid: "BAY-01",
          notes: "persistence verification",
        });
        localStorage.setItem(key, JSON.stringify(existing));
      },
      { key: storageKey, m: marker },
    );

    await page.reload({ waitUntil: "load" });
    await page.waitForFunction(
      (expected) => {
        const txt = document.querySelector('[data-testid="pack-status-pill"]')?.textContent || "";
        return txt.toLowerCase().includes(String(expected).toLowerCase()) && /\(\d+\s+items\)/i.test(txt);
      },
      secondaryExpectedCount,
      { timeout: 15000 },
    );
    await page.waitForTimeout(500);
    const mmpAfterReload = (await page.locator("body").innerText()) || "";
    record(
      "secondary_drill_board_persists_reload",
      mmpAfterReload.includes(marker),
      mmpAfterReload.includes(marker) ? "marker survived reload" : "marker lost",
    );
    await page.screenshot({ path: join(SHOTS_DIR, "secondary-mmp-persist-1440.png"), fullPage: false });
    RESULTS.screenshots.push("secondary-mmp-persist-1440.png");

    // Switch to primary pack and assert zero bleed of secondary drill task
    await page.goto(`${FILE_URL}?pack=${encodeURIComponent(primary.packId)}#/mmp`, { waitUntil: "load" });
    await page.waitForFunction(
      (expected) => {
        const txt = document.querySelector('[data-testid="pack-status-pill"]')?.textContent || "";
        return txt.toLowerCase().includes(String(expected).toLowerCase()) && /\(\d+\s+items\)/i.test(txt);
      },
      primaryExpectedCount,
      { timeout: 15000 },
    );
    await page.waitForTimeout(500);
    const primaryMmp = (await page.locator("body").innerText()) || "";
    record(
      "primary_zero_secondary_mmp_bleed",
      !primaryMmp.includes(marker),
      primaryMmp.includes(marker) ? "LEAKED secondary task into primary" : "isolated",
    );

    // Responsive overflow check (1440 / 768 / 390) on secondary pack
    for (const vp of [
      { width: 1440, height: 900, name: "secondary-1440" },
      { width: 768, height: 1024, name: "secondary-768" },
      { width: 390, height: 844, name: "secondary-390" },
    ]) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(`${FILE_URL}?pack=${encodeURIComponent(secondary.packId)}#/home`, { waitUntil: "load" });
      await page.waitForFunction(
        (expected) => {
          const txt = document.querySelector('[data-testid="pack-status-pill"]')?.textContent || "";
          return txt.toLowerCase().includes(String(expected).toLowerCase()) && /\(\d+\s+items\)/i.test(txt);
        },
        secondaryExpectedCount,
        { timeout: 15000 },
      );
      await page.waitForTimeout(400);
      const ov = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      record(`viewport_no_overflow_${vp.name}`, ov <= 1, `overflow_px=${ov}`);
      if (vp.width !== 1440) {
        await page.screenshot({ path: join(SHOTS_DIR, `${vp.name}-home.png`), fullPage: false });
        RESULTS.screenshots.push(`${vp.name}-home.png`);
      }
    }

    // DUSK + NVG polarities on secondary pack
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${FILE_URL}?pack=${encodeURIComponent(secondary.packId)}&polarity=dusk#/home`, { waitUntil: "load" });
    await page.waitForFunction(
      (expected) => {
        const txt = document.querySelector('[data-testid="pack-status-pill"]')?.textContent || "";
        return txt.toLowerCase().includes(String(expected).toLowerCase()) && /\(\d+\s+items\)/i.test(txt);
      },
      secondaryExpectedCount,
      { timeout: 15000 },
    );
    await page.waitForTimeout(300);
    await page.screenshot({ path: join(SHOTS_DIR, "secondary-home-dusk-1440.png"), fullPage: false });
    RESULTS.screenshots.push("secondary-home-dusk-1440.png");

    await page.goto(`${FILE_URL}?pack=${encodeURIComponent(secondary.packId)}&polarity=nvg#/home`, { waitUntil: "load" });
    await page.waitForFunction(
      (expected) => {
        const txt = document.querySelector('[data-testid="pack-status-pill"]')?.textContent || "";
        return txt.toLowerCase().includes(String(expected).toLowerCase()) && /\(\d+\s+items\)/i.test(txt);
      },
      secondaryExpectedCount,
      { timeout: 15000 },
    );
    await page.waitForTimeout(300);
    await page.screenshot({ path: join(SHOTS_DIR, "secondary-home-nvg-1440.png"), fullPage: false });
    RESULTS.screenshots.push("secondary-home-nvg-1440.png");

    record("page_errors_zero", errs.length === 0, `errors=${errs.length}`);
    if (errs.length > 0) RESULTS.errors.push(...errs);
    await ctx.close();
  }

  // 2. Fail-closed missing pack check
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${FILE_URL}?pack=does-not-exist-xyz#/home`, { waitUntil: "load" });
    await page.waitForSelector('[data-testid="missing-pack-state"]', { timeout: 10000 });
    const text = (await page.locator('[data-testid="missing-pack-state"]').innerText()) || "";
    record("missing_pack_fails_closed", text.includes("does-not-exist-xyz"), text.trim().slice(0, 100));
    await page.screenshot({ path: join(SHOTS_DIR, "missing-pack-1440.png"), fullPage: false });
    RESULTS.screenshots.push("missing-pack-1440.png");
    await ctx.close();
  }

  // 3. Primary fresh load isolation screenshot
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(`${FILE_URL}?pack=${encodeURIComponent(primary.packId)}#/home`, { waitUntil: "load" });
    await page.waitForFunction(
      (expected) => {
        const txt = document.querySelector('[data-testid="pack-status-pill"]')?.textContent || "";
        return txt.toLowerCase().includes(String(expected).toLowerCase()) && /\(\d+\s+items\)/i.test(txt);
      },
      primaryExpectedCount,
      { timeout: 15000 },
    );
    await page.waitForTimeout(400);
    const pill = (await page.locator('[data-testid="pack-status-pill"]').innerText()) || "";
    const ok = pill.toLowerCase().includes(primary.packId.toLowerCase()) && /\(\d+\s+items\)/i.test(pill);
    record("primary_fresh_load_isolated", ok, `pill=${pill}`);
    await page.screenshot({ path: join(SHOTS_DIR, "primary-home-1440.png"), fullPage: false });
    RESULTS.screenshots.push("primary-home-1440.png");
    await ctx.close();
  }
} finally {
  await browser.close();
}

const passed = RESULTS.legs.filter((l) => l.ok).length;
const total = RESULTS.legs.length;
const summary = {
  verdict: passed === total ? "PASS" : "FAIL",
  passed,
  total,
  primary_pack_id: primary.packId,
  secondary_pack_id: secondary.packId,
  screenshots_count: RESULTS.screenshots.length,
  ...RESULTS,
};
writeFileSync(join(SHOTS_DIR, "pack-isolation-loaded-report.json"), JSON.stringify(summary, null, 2) + "\n");
console.log(`\nSUMMARY: ${summary.verdict} (${passed}/${total} legs, ${RESULTS.screenshots.length} screenshots)`);
process.exit(summary.verdict === "PASS" ? 0 : 1);
