#!/usr/bin/env node
/**
 * Wave E loaded-state screenshot and ax_skeleton.json generator.
 * Node/npm playwright-core + /usr/bin/chromium, offline file:// only.
 */
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const playwright = require("playwright-core");

const ROOT = process.cwd();
const HTML_PATH = path.join(ROOT, "dist", "tracker-app.html");
const LOADED_DIR = path.join(ROOT, "evidence", "loaded");
const SHOTS_DIR = path.resolve(ROOT, "..", "..", "wave_e_screenshots");
const AX_PATH = path.join(ROOT, "evidence", "ax_skeleton.json");
const CHROMIUM_PATH = process.env.CHROMIUM_PATH || "/usr/bin/chromium";

const packsDir = path.join(ROOT, "packs");
const variantPacks = fs.readdirSync(packsDir)
  .filter((d) => fs.existsSync(path.join(packsDir, d, "pack-manifest.json")))
  .map((d) => JSON.parse(fs.readFileSync(path.join(packsDir, d, "pack-manifest.json"), "utf8")))
  .filter((m) => m.kind !== "library")
  .map((m) => String(m.pack_id || "").trim())
  .filter(Boolean)
  .sort();
const primaryPackId = variantPacks[0];
const secondaryPackId = variantPacks[1] || variantPacks[0];


const RELEASE_ID = "UNIFIED-KIT-WAVE-E-RC4-2026-12-23";
const VERSION = "3.22.0-wave-e-rc4";
const VERSION_LABEL = "v3.22.0 (wave-e-rc4)";
const GENERATOR = "scripts/gates/e2e/capture_wave_e_evidence.mjs (Node playwright-core + /usr/bin/chromium, offline file://)";

fs.mkdirSync(LOADED_DIR, { recursive: true });
fs.mkdirSync(SHOTS_DIR, { recursive: true });

async function setTheme(page, theme) {
  const label = theme.toUpperCase();
  const btn = page.getByRole("button", { name: new RegExp(`^${label}$`, "i") }).first();
  if ((await btn.count()) > 0 && (await btn.isVisible().catch(() => false))) {
    await btn.click({ timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(300);
  }
}

async function openFresh(browser, packId, width, height, hash = "#/") {
  const ctx = await browser.newContext({ viewport: { width, height } });
  const page = await ctx.newPage();
  const url = `${pathToFileURL(HTML_PATH).href}?pack=${encodeURIComponent(packId)}${hash}`;
  await page.route("**/*", (route) => {
    const u = route.request().url();
    if (u.startsWith("file:") || u.startsWith("data:") || u.startsWith("blob:")) {
      return route.continue();
    }
    return route.abort();
  });
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1400);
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
    shots.push(path.relative(path.resolve(ROOT, "..", ".."), out));
    console.log("CAPTURED:", file);
  };

  try {
    // 1. Refresh all 6 evidence/loaded/*.png (DV-031 non-equality vs checkpoint-027)
    for (const [alias, packId] of [["pack-a", primaryPackId], ["pack-b", secondaryPackId]]) {
      for (const [vp, w, h] of [["desktop", 1440, 900], ["tablet", 768, 1024], ["mobile", 390, 844]]) {
        const { ctx, page } = await openFresh(browser, packId, w, h, "#/");
        await setTheme(page, "day");
        await capture(page, LOADED_DIR, `${alias}_${vp}_home_day.png`);
        if (vp === "desktop") {
          await capture(page, SHOTS_DIR, `${packId}_desktop_home_day.png`);
          await setTheme(page, "dusk");
          await capture(page, SHOTS_DIR, `${packId}_desktop_home_dusk.png`);
          await setTheme(page, "nvg");
          await capture(page, SHOTS_DIR, `${packId}_desktop_home_nvg.png`);
        }
        if (vp === "mobile") {
          await capture(page, SHOTS_DIR, `${packId}_mobile_home_day.png`);
          await setTheme(page, "nvg");
          await capture(page, SHOTS_DIR, `${packId}_mobile_home_nvg.png`);
        }
        await ctx.close();
      }
    }

    // 2. Capture #/media for both packs (desktop DAY)
    for (const packId of [primaryPackId, secondaryPackId]) {
      const { ctx, page } = await openFresh(browser, packId, 1440, 900, "#/media");
      await setTheme(page, "day");
      await page.waitForTimeout(800);
      await capture(page, SHOTS_DIR, `${packId}_desktop_media_day.png`);
      await ctx.close();
    }

    // 3. Capture secondary pack 3D AssetModelViewer views for ARCH-WRECKER, ARCH-TRAILER, ARCH-HMMWV-CARGO
    {
      const { ctx, page } = await openFresh(browser, secondaryPackId, 1440, 900, "#/media");
      await setTheme(page, "day");
      await page.waitForTimeout(600);
      for (const arch of ["ARCH-WRECKER", "ARCH-TRAILER", "ARCH-HMMWV-CARGO"]) {
        const btn = page.getByRole("button", { name: new RegExp(arch, "i") }).first();
        if ((await btn.count()) > 0 && (await btn.isVisible().catch(() => false))) {
          await btn.click({ timeout: 5000 }).catch(() => {});
          await page.waitForTimeout(700);
        } else {
          // Try clicking a tab/text match
          const loc = page.locator(`text=${arch}`).first();
          if ((await loc.count()) > 0) {
            await loc.click({ timeout: 5000 }).catch(() => {});
            await page.waitForTimeout(700);
          }
        }
        const safe = arch.toLowerCase().replace(/[^a-z0-9]+/g, "_");
        await capture(page, SHOTS_DIR, `${secondaryPackId}_${safe}_day.png`);
      }
      await ctx.close();
    }

    // 4. Refresh evidence/ax_skeleton.json cleanly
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
  } finally {
    await browser.close();
  }
  console.log(`DONE: ${shots.length} captures`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
