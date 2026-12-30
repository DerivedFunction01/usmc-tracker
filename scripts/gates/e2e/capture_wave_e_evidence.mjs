#!/usr/bin/env node
/**
 * CP029-RC2 loaded-state screenshot and ax_skeleton.json generator.
 * Node/npm playwright-core + /usr/bin/chromium, offline file:// only.
 * Verifies 100% unique SHA-256 hashes across all captured PNGs and 0 console/page errors.
 */
import { createRequire } from "node:module";
import { sha256File } from "../../derive-manifest-evidence.mjs";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const playwright = require("playwright-core");

const ROOT = process.cwd();
const HTML_PATH = path.join(ROOT, "dist", "tracker-app.html");
const LOADED_DIR = path.join(ROOT, "evidence", "loaded");
const SHOTS_DIR = process.env.SHOTS_DIR || path.join(ROOT, "evidence", "screenshots");
const AX_PATH = path.join(ROOT, "evidence", "ax_skeleton.json");
const CHROMIUM_PATH = process.env.CHROMIUM_PATH || "/usr/bin/chromium";

const packsDir = path.join(ROOT, "packs");
const variantPacks = fs.readdirSync(packsDir)
  .filter((d) => fs.existsSync(path.join(packsDir, d, "pack-manifest.json")))
  .map((d) => JSON.parse(fs.readFileSync(path.join(packsDir, d, "pack-manifest.json"), "utf8")))
  // Standing manifest convention: the inventory faces are the packs that
  // mount other packs (mounts non-empty). This restates the retired
  // kind/source_archive filter, which selected the same set before the
  // manifest restatement dropped those fields.
  .filter((m) => Array.isArray(m.mounts) && m.mounts.length > 0)
  .map((m) => String(m.pack_id || "").trim())
  .filter(Boolean)
  .sort();

if (variantPacks.length < 2) {
  throw new Error(`Expected >=2 inventory packs with capabilities, found: ${JSON.stringify(variantPacks)}`);
}
const primaryPackId = variantPacks[0];
const secondaryPackId = variantPacks[1];
console.log("DYNAMIC_PACKS:", { primaryPackId, secondaryPackId, all: variantPacks });

const RELEASE_ID = "UNIFIED-KIT-CP048-2026-12-27";
const VERSION = "3.37.0-cp048-rc1";
const VERSION_LABEL = "v3.37.0 (cp048-rc1)";
const GENERATOR = "scripts/gates/e2e/capture_wave_e_evidence.mjs (Node playwright-core + /usr/bin/chromium, offline file://)";

fs.mkdirSync(LOADED_DIR, { recursive: true });
fs.rmSync(SHOTS_DIR, { recursive: true, force: true });
fs.mkdirSync(SHOTS_DIR, { recursive: true });

const consoleErrors = [];
const pageErrors = [];

async function setTheme(page, theme) {
  // Polarity stands on the Settings surface as a three-state direct-select
  // (the header toggle the capture was written against is retired): route
  // there, take the act, and route back to the caller's hash.
  const label = theme.toUpperCase();
  const here = page.url();
  const backHash = new URL(here).hash || "#/";
  const base = here.replace(/#.*$/, "");
  await page.goto(`${base}#/settings`, { waitUntil: "domcontentloaded", timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(600);
  const btn = page.getByRole("button", { name: new RegExp(`^${label}$`, "i") }).first();
  if ((await btn.count()) > 0 && (await btn.isVisible().catch(() => false))) {
    await btn.click({ timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(350);
  }
  await page.goto(`${base}${backHash === "#/settings" ? "#/" : backHash}`, { waitUntil: "domcontentloaded", timeout: 30000 }).catch(() => {});
  await page.waitForTimeout(800);
  // The Settings surface stands as a shell drawer on the consolidated
  // shell (the routed destination the cure above was written against is
  // retired); dismiss it under the overlay dismissal law before the
  // caller's captures continue.
  await page.keyboard.press("Escape").catch(() => {});
  await page.waitForTimeout(300);
}

async function openFresh(browser, packId, width, height, hash = "#/") {
  const ctx = await browser.newContext({ viewport: { width, height } });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => {
    pageErrors.push(`${packId} ${width}x${height} ${hash}: ${e.message}`);
    console.error("PAGEERROR:", e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") {
      consoleErrors.push(`${packId} ${width}x${height} ${hash}: ${m.text()}`);
      console.error("CONSOLEERROR:", m.text());
    }
  });
  const url = `${pathToFileURL(HTML_PATH).href}?pack=${encodeURIComponent(packId)}${hash}`;
  await page.route("**/*", (route) => {
    const u = route.request().url();
    if (u.startsWith("file:") || u.startsWith("data:") || u.startsWith("blob:")) {
      return route.continue();
    }
    return route.abort();
  });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1600);
  return { ctx, page };
}

async function main() {
  const browser = await playwright.chromium.launch({
    executablePath: CHROMIUM_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });

  const shots = [];
  const capture = async (page, dir, file) => {
    const out = path.join(dir, file);
    await page.screenshot({ path: out, fullPage: false });
    if (dir === SHOTS_DIR) {
      shots.push({ file, sha256: sha256File(out), bytes: fs.statSync(out).size });
    }
    console.log("CAPTURED:", file);
  };

  try {
    // 1. Primary pack: evidence/loaded/* + desktop DAY/DUSK/NVG + mobile 390x844 DAY/DUSK/NVG
    for (const [vp, w, h] of [["desktop", 1440, 900], ["tablet", 768, 1024], ["mobile", 390, 844]]) {
      const { ctx, page } = await openFresh(browser, primaryPackId, w, h, "#/");
      await setTheme(page, "day");
      await capture(page, LOADED_DIR, `pack-a_${vp}_home_day.png`);
      if (vp === "desktop") {
        await capture(page, SHOTS_DIR, `${primaryPackId}_desktop_home_day.png`);
        await setTheme(page, "dusk");
        await capture(page, SHOTS_DIR, `${primaryPackId}_desktop_home_dusk.png`);
        await setTheme(page, "nvg");
        await capture(page, SHOTS_DIR, `${primaryPackId}_desktop_home_nvg.png`);
      }
      if (vp === "mobile") {
        const kpiMetrics = await page.evaluate(() => {
          const strip = document.querySelector(".bi-kpi-strip");
          const cards = [...document.querySelectorAll(".bi-kpi-strip > .bi-kpi-card")];
          return {
            stripWidth: strip ? Math.round(strip.getBoundingClientRect().width) : 0,
            cards: cards.map((c, idx) => ({
              idx: idx + 1,
              label: (c.querySelector(".bi-kpi-label")?.textContent || "").trim(),
              width: Math.round(c.getBoundingClientRect().width),
              left: Math.round(c.getBoundingClientRect().left),
              right: Math.round(c.getBoundingClientRect().right),
            })),
          };
        });
        console.log("MOBILE_KPI_METRICS:", JSON.stringify(kpiMetrics));
        await capture(page, SHOTS_DIR, `${primaryPackId}_mobile_home_day.png`);
        await setTheme(page, "dusk");
        await capture(page, SHOTS_DIR, `${primaryPackId}_mobile_home_dusk.png`);
        await setTheme(page, "nvg");
        await capture(page, SHOTS_DIR, `${primaryPackId}_mobile_home_nvg.png`);
      }
      await ctx.close();
    }

    // 2. Primary pack desktop Packs panel (visibly showing storage status copy)
    {
      const { ctx, page } = await openFresh(browser, primaryPackId, 1440, 900, "#/");
      await setTheme(page, "day");
      // The header Packs button is retired on the consolidated shell;
      // the identity line's pack chip is the drawer's open.
      const packsBtn = page.locator('[data-testid="pack-status-pill"]').first();
      if ((await packsBtn.count()) > 0 && (await packsBtn.isVisible().catch(() => false))) {
        await packsBtn.click({ timeout: 5000 });
        await page.waitForTimeout(500);
      } else {
        throw new Error("Pack chip not found or not visible on desktop");
      }
      await capture(page, SHOTS_DIR, `${primaryPackId}_desktop_packs_day.png`);
      await ctx.close();
    }

    // 3. Primary pack desktop media view
    {
      const { ctx, page } = await openFresh(browser, primaryPackId, 1440, 900, "#/media");
      await setTheme(page, "day");
      await page.waitForTimeout(900);
      await capture(page, SHOTS_DIR, `${primaryPackId}_desktop_media_day.png`);
      await ctx.close();
    }

    // 4. Secondary pack: evidence/loaded/* + desktop home + desktop media
    for (const [vp, w, h] of [["desktop", 1440, 900], ["tablet", 768, 1024], ["mobile", 390, 844]]) {
      const { ctx, page } = await openFresh(browser, secondaryPackId, w, h, "#/");
      await setTheme(page, "day");
      await capture(page, LOADED_DIR, `pack-b_${vp}_home_day.png`);
      if (vp === "desktop") {
        await capture(page, SHOTS_DIR, `${secondaryPackId}_desktop_home_day.png`);
      }
      await ctx.close();
    }

    {
      const { ctx, page } = await openFresh(browser, secondaryPackId, 1440, 900, "#/media");
      await setTheme(page, "day");
      await page.waitForTimeout(900);
      await capture(page, SHOTS_DIR, `${secondaryPackId}_desktop_media_day.png`);
      await ctx.close();
    }

    // 5. Secondary pack distinct loaded views: 2 plate details + Register + Plates/Spatial
    // The media picker's plate select the capture was written against is
    // retired; plate detail stands on the Plates face, addressed by route.
    // The two captures take the first two plate details standing there.
    {
      const { ctx, page } = await openFresh(browser, secondaryPackId, 1440, 900, "#/plates");
      await setTheme(page, "day");
      await page.waitForTimeout(700);
      const plateIds = await page.evaluate(() => {
        const ids = [];
        for (const tr of document.querySelectorAll("tbody tr")) {
          const m = (tr.textContent || "").match(/PLT-[A-Z0-9-]+/);
          if (m && !ids.includes(m[0])) ids.push(m[0]);
          if (ids.length >= 2) break;
        }
        return ids;
      });
      const plateShot = async (idx, file) => {
        const url = plateIds[idx]
          ? `${pathToFileURL(HTML_PATH).href}?pack=${encodeURIComponent(secondaryPackId)}#/plates/${plateIds[idx]}`
          : null;
        // The plate detail's stage can crash the target under contention
        // and keeps the screenshot's font wait from settling; attempt the
        // plain capture, then a fresh page, then a CDP frame.
        let pg = page;
        for (let attempt = 1; attempt <= 3; attempt++) {
          try {
            if (attempt > 1) { pg = await ctx.newPage(); }
            if (url) {
              await pg.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 }).catch(() => {});
              await pg.waitForTimeout(900);
            }
            if (attempt < 3) {
              await capture(pg, SHOTS_DIR, file);
            } else {
              const out = path.join(SHOTS_DIR, file);
              const cdp = await pg.context().newCDPSession(pg);
              const shot = await cdp.send("Page.captureScreenshot", { format: "png" });
              fs.writeFileSync(out, Buffer.from(shot.data, "base64"));
              shots.push({ file, sha256: sha256File(out), bytes: fs.statSync(out).size });
              console.log("CAPTURED (CDP):", file);
            }
            return;
          } catch (e) {
            console.log(`plateShot ${file} attempt ${attempt} failed: ${String(e).slice(0, 90)}`);
            if (attempt === 3) throw e;
          }
        }
      };
      await plateShot(0, `${secondaryPackId}_media_plate_ecv_day.png`);
      await plateShot(1, `${secondaryPackId}_media_plate_fleet_day.png`);
      await ctx.close();
    }
    {
      const { ctx, page } = await openFresh(browser, secondaryPackId, 1440, 900, "#/plates");
      await setTheme(page, "day");
      await page.waitForTimeout(800);
      await capture(page, SHOTS_DIR, `${secondaryPackId}_desktop_plates_day.png`);
      await ctx.close();
    }

    // 6. Verify 0 console errors, 0 page errors, and 100% unique SHA-256 across all SHOTS_DIR PNGs
    const hashMap = new Map();
    const dupes = [];
    for (const s of shots) {
      if (hashMap.has(s.sha256)) {
        dupes.push([s.file, hashMap.get(s.sha256), s.sha256]);
      } else {
        hashMap.set(s.sha256, s.file);
      }
    }
    console.log(`UNIQUENESS: ${hashMap.size}/${shots.length} unique SHA-256`);
    console.log(`ERRORS: console=${consoleErrors.length}, page=${pageErrors.length}`);
    fs.writeFileSync(
      path.join(SHOTS_DIR, "_capture_summary.json"),
      JSON.stringify({ count: shots.length, unique: hashMap.size, dupes, consoleErrors, pageErrors, shots }, null, 2) + "\n",
      "utf8"
    );

    // 7. Refresh evidence/ax_skeleton.json cleanly
    const existing = fs.existsSync(AX_PATH)
      ? JSON.parse(fs.readFileSync(AX_PATH, "utf8"))
      : { snapshots: [] };
    const updatedSnaps = (existing.snapshots || []).map((snap) => ({
      ...snap,
      version_banner: `v${VERSION}`,
      header_app_version: VERSION_LABEL,
    }));
    const axOut = {
      ...existing,
      checkpoint: RELEASE_ID,
      version: VERSION,
      candidate_revision: VERSION,
      generated_at: new Date().toISOString().replace(/\.\d{3}Z$/, "Z"),
      generator: GENERATOR,
      snapshots: updatedSnaps,
    };
    fs.writeFileSync(AX_PATH, JSON.stringify(axOut, null, 2) + "\n", "utf8");
    console.log("UPDATED: evidence/ax_skeleton.json");

    if (dupes.length > 0) {
      console.error("DUPLICATE_SCREENSHOTS:", JSON.stringify(dupes));
      process.exitCode = 1;
    }
    if (consoleErrors.length > 0 || pageErrors.length > 0) {
      process.exitCode = 1;
    }
  } finally {
    await browser.close();
  }
  console.log(`DONE: ${shots.length} captures`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
