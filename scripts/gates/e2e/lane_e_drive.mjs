#!/usr/bin/env node
/**
 * Lane E closing drive (RP-408, SN-10, ZP-04) over the offline
 * single-file build (dist/tracker-app.html, file://).
 *
 * RP-408: the offline build boots no-pack; the Packs drawer must
 * serve the standing packs' rows and Switch acts from that boot,
 * and motor-t must mount through the drawer.
 * SN-10: the Identify flow must carry a scan entry (the camera
 * act where the platform serves it) with the code-entry form
 * standing as its fallback act in the same flow; a code resolved
 * through the entry must land in the item's place standing.
 * ZP-04: the Place picture graph must open in portrait on the
 * axis form (standing zone, legible text) with the whole yard
 * one act away, and the graph SVG's texts must read 0 pairwise
 * intersections at the standing viewports (1440x900, 390x844,
 * 844x390, 768x1024) in whichever form stands at each.
 *
 * Usage: node scripts/gates/e2e/lane_e_drive.mjs [--root <tree>] [--out <dir>]
 * Exit 0 only when every leg passes. The report stands at
 * <out>/lane-e-report.json.
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const _req = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = await import("playwright")); } catch {
  try { ({ chromium } = await import("playwright-core")); } catch {
    ({ chromium } = _req("playwright-core"));
  }
}

const HERE = dirname(fileURLToPath(import.meta.url));
const args = {};
{
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith("--") && i + 1 < argv.length) args[argv[i].slice(2)] = argv[++i];
  }
}
const ROOT = resolve(args.root ?? join(HERE, "..", "..", ".."));
const OUT = resolve(args.out ?? join(ROOT, "evidence", "lane-e-out"));
mkdirSync(OUT, { recursive: true });
const APP = join(ROOT, "dist", "tracker-app.html");
if (!existsSync(APP)) {
  console.error(`offline build missing: ${APP}`);
  process.exit(2);
}

const report = { legs: {}, viewports: {} };
const fail = (leg, msg) => {
  report.legs[leg] = { pass: false, detail: msg };
  console.log(`${leg}: FAIL ${msg}`);
};
const pass = (leg, detail) => {
  report.legs[leg] = { pass: true, detail };
  console.log(`${leg}: PASS ${detail}`);
};

async function launch() {
  const cacheRoots = [
    join(process.env.HOME ?? "", ".cache", "ms-playwright"),
    "/root/.cache/ms-playwright",
  ];
  for (const cache of cacheRoots) {
    if (!existsSync(cache)) continue;
    const { readdirSync } = await import("node:fs");
    for (const d of readdirSync(cache)) {
      for (const sub of ["chrome-linux/chrome", "chrome-linux64/chrome", "headless_shell-linux/headless_shell"]) {
        const p = join(cache, d, sub);
        if (existsSync(p)) {
          try { return await chromium.launch({ executablePath: p, args: ["--no-sandbox"] }); } catch { /* next */ }
        }
      }
    }
  }
  return chromium.launch({ args: ["--no-sandbox"] });
}

async function sweepSvgTexts(page, label) {
  return page.evaluate(() => {
    const rects = [];
    for (const svg of document.querySelectorAll("svg.ui-egograph")) {
      for (const t of svg.querySelectorAll("text")) {
        const r = t.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        rects.push({
          text: (t.textContent || "").trim().slice(0, 40),
          x1: r.x, y1: r.y, x2: r.x + r.width, y2: r.y + r.height, h: r.height,
        });
      }
    }
    let intersections = 0;
    const pairs = [];
    for (let i = 0; i < rects.length; i++) {
      for (let j = i + 1; j < rects.length; j++) {
        const a = rects[i], b = rects[j];
        const ox = Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1);
        const oy = Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1);
        if (ox > 0.5 && oy > 0.5) {
          intersections++;
          pairs.push(`${a.text} x ${b.text}`);
        }
      }
    }
    const minTextH = rects.length ? Math.min(...rects.map((r) => r.h)) : 0;
    return { texts: rects.length, intersections, pairs: pairs.slice(0, 8), minTextH };
  }).then((r) => {
    report.viewports[label] = r;
    console.log(`sweep ${label}: ${JSON.stringify(r)}`);
    return r;
  });
}

const browser = await launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on("pageerror", (e) => console.log(`pageerror: ${e.message}`));
await page.goto(pathToFileURL(APP).href);
await page.waitForTimeout(2500);

// ---------- RP-408: offline no-pack drawer mount ----------
try {
  const pill0 = await page.evaluate(() => document.querySelector('[data-testid="pack-status-pill"]')?.textContent || "");
  await page.click('[data-testid="pack-status-pill"]');
  await page.waitForTimeout(800);
  const drawerText = await page.evaluate(() => document.querySelector(".ui-overlay-drawer")?.innerText || "");
  if (!/Motor Transport/.test(drawerText)) throw new Error(`drawer serves no motor-t row at no-pack boot; pill="${pill0}"; drawer="${drawerText.slice(0, 300)}"`);
  const acted = await page.evaluate(() => {
    for (const t of document.querySelectorAll(".ui-overlay-drawer table")) {
      for (const tr of t.querySelectorAll("tbody tr")) {
        const first = (tr.querySelector("td")?.textContent || "").trim();
        if (!first.startsWith("Motor Transport")) continue;
        const btn = [...tr.querySelectorAll("button")].find((b) => (b.textContent || "").trim() === "Switch");
        if (btn) { btn.click(); return true; }
      }
    }
    return false;
  });
  if (!acted) throw new Error("no Switch act on the motor-t drawer row");
  const ok = await page.waitForFunction(
    () => (document.querySelector('[data-testid="pack-status-pill"]')?.textContent || "").includes("motor-t"),
    null, { timeout: 90000 },
  ).then(() => true).catch(() => false);
  if (!ok) throw new Error("motor-t did not mount through the drawer (pill never read motor-t)");
  await page.keyboard.press("Escape").catch(() => {});
  pass("RP-408", `offline no-pack boot (pill "${pill0.trim()}"); drawer served the Motor Transport row with a Switch act; motor-t mounted through the drawer`);
} catch (e) {
  fail("RP-408", e.message);
  await page.screenshot({ path: join(OUT, "rp408-fail.png") }).catch(() => {});
}

// ---------- SN-10: Identify scan entry + code fallback ----------
try {
  await page.waitForTimeout(1200);
  const code = await page.evaluate(() => {
    const rows = document.querySelectorAll("table tbody tr");
    for (const tr of rows) {
      const cells = [...tr.querySelectorAll("td")].map((c) => (c.textContent || "").trim());
      const idCell = cells.find((c) => /^[A-Z]{2,}-?\d/.test(c) && c.length <= 24);
      if (idCell) return idCell;
    }
    return null;
  });
  if (!code) throw new Error("no register row id read to stand as the entered code");
  const scanOpened = await page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) => (x.textContent || "").trim() === "Scan");
    if (b) { b.click(); return true; }
    return false;
  });
  if (!scanOpened) throw new Error("no Scan act on the Register face to open Identify");
  await page.waitForTimeout(900);
  const face = await page.evaluate(() => {
    const modal = document.querySelector('[role="dialog"]') || document.body;
    const text = modal.textContent || "";
    return {
      hasScanSection: /Scan/.test(text),
      cameraAct: [...modal.querySelectorAll("button")].some((b) => (b.textContent || "").trim() === "Scan with camera"),
      cameraNotServed: /Camera scanning is not served/.test(text),
      codeInput: Boolean(modal.querySelector('input[aria-label="Scanned or printed code"]')),
      useCodeAct: [...modal.querySelectorAll("button")].some((b) => (b.textContent || "").trim() === "Use code"),
    };
  });
  if (!face.hasScanSection) throw new Error("no Scan section stands in the Identify flow");
  if (!face.cameraAct && !face.cameraNotServed) throw new Error("neither the camera act nor its not-served standing stands in the flow");
  if (!face.codeInput || !face.useCodeAct) throw new Error("the code-entry fallback act does not stand in the flow");
  await page.fill('input[aria-label="Scanned or printed code"]', code);
  await page.evaluate(() => {
    const modal = document.querySelector('[role="dialog"]') || document.body;
    const b = [...modal.querySelectorAll("button")].find((x) => (x.textContent || "").trim() === "Use code");
    b?.click();
  });
  await page.waitForTimeout(900);
  const cand = await page.evaluate(() => {
    const modal = document.querySelector('[role="dialog"]') || document.body;
    const m = (modal.textContent || "").match(/Candidates: (\d+)/);
    return m ? Number(m[1]) : -1;
  });
  if (!(cand >= 1)) throw new Error(`code ${code} resolved to ${cand} candidates`);
  const chosen = await page.evaluate(() => {
    const modal = document.querySelector('[role="dialog"]') || document.body;
    const tr = modal.querySelector('table[aria-label="Identify candidates"] tbody tr');
    if (tr) { tr.click(); return true; }
    return false;
  });
  if (!chosen) throw new Error("no candidate row to choose");
  await page.waitForTimeout(700);
  const landing = await page.evaluate(() => {
    const sec = document.querySelector('section[aria-label="Identified item"]');
    return sec ? (sec.textContent || "") : "";
  });
  if (!/Location/.test(landing)) throw new Error("the match did not land on the item standing (no Identified item place reading)");
  pass("SN-10", `scan entry stands (cameraAct=${face.cameraAct}, notServedNote=${face.cameraNotServed}); code-entry fallback resolved code ${code} to ${cand} candidate(s); the chosen match lands with its place standing: "${landing.replace(/\s+/g, " ").slice(0, 160)}"`);
  await page.keyboard.press("Escape").catch(() => {});
} catch (e) {
  fail("SN-10", e.message);
  await page.screenshot({ path: join(OUT, "sn10-fail.png") }).catch(() => {});
}

// ---------- ZP-04: portrait axis form + density sweep ----------
// Switch to the eaf pack, whose spatial overlay carries the graph.
try {
  await page.click('[data-testid="pack-status-pill"]');
  await page.waitForTimeout(700);
  const acted = await page.evaluate(() => {
    for (const t of document.querySelectorAll(".ui-overlay-drawer table")) {
      for (const tr of t.querySelectorAll("tbody tr")) {
        const first = (tr.querySelector("td")?.textContent || "").trim();
        if (!first.startsWith("EAF Tracker")) continue;
        const btn = [...tr.querySelectorAll("button")].find((b) => (b.textContent || "").trim() === "Switch");
        if (btn) { btn.click(); return true; }
      }
    }
    return false;
  });
  if (!acted) throw new Error("no Switch act on the EAF drawer row");
  const ok = await page.waitForFunction(
    () => (document.querySelector('[data-testid="pack-status-pill"]')?.textContent || "").toLowerCase().includes("eaf"),
    null, { timeout: 90000 },
  ).then(() => true).catch(() => false);
  if (!ok) throw new Error("eaf pack did not mount");
  await page.keyboard.press("Escape").catch(() => {});
  await page.waitForTimeout(1000);
  await page.evaluate(() => { window.location.hash = "#/place"; });
  await page.waitForTimeout(1500);
  const toPicture = await page.evaluate(() => {
    const tab = [...document.querySelectorAll("button")].find((b) => (b.textContent || "").trim() === "Picture");
    if (tab) { tab.click(); return true; }
    return false;
  });
  if (!toPicture) throw new Error("no Picture standing on Place");
  await page.waitForTimeout(800);
  const toGraph = await page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) => (x.textContent || "").trim() === "Graph");
    if (b) { b.click(); return true; }
    return false;
  });
  if (!toGraph) throw new Error("no Graph mode act in the Place picture");
  // Standing wait (cured form): wait on the egograph standing itself, not a
  // fixed wait plus a single-shot read. A slow async population mount after
  // the pack switch resolves inside the wait; only a standing that never
  // arrives within the full bounded wait reads as absent, and that absence
  // is reported as a measured negative, not a timing casualty.
  const graphStanding = await page.waitForFunction(
    () => Boolean(document.querySelector('[data-testid="egograph"]')),
    null, { timeout: 60000 },
  ).then(() => true).catch(() => false);
  if (!graphStanding) throw new Error("measured negative: the ego graph standing ([data-testid=\"egograph\"]) remained absent for the full 60000ms standing wait after the Graph act under the mounted eaf pack");

  const results = [];
  // Desktop yard form + sweep.
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(900);
  let form = await page.evaluate(() => document.querySelector('[data-testid="egograph"]')?.getAttribute("data-form"));
  results.push(`1440x900 form=${form}`);
  results.push(`1440x900 sweep=${JSON.stringify(await sweepSvgTexts(page, "1440x900"))}`);
  // Tablet yard form + sweep.
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.waitForTimeout(900);
  form = await page.evaluate(() => document.querySelector('[data-testid="egograph"]')?.getAttribute("data-form"));
  results.push(`768x1024 form=${form}`);
  results.push(`768x1024 sweep=${JSON.stringify(await sweepSvgTexts(page, "768x1024"))}`);
  // Landscape phone: yard form (wide axis) + sweep.
  await page.setViewportSize({ width: 844, height: 390 });
  await page.waitForTimeout(900);
  form = await page.evaluate(() => document.querySelector('[data-testid="egograph"]')?.getAttribute("data-form"));
  results.push(`844x390 form=${form}`);
  results.push(`844x390 sweep=${JSON.stringify(await sweepSvgTexts(page, "844x390"))}`);
  // Portrait phone: axis form must stand, legible, yard one act away.
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(900);
  form = await page.evaluate(() => document.querySelector('[data-testid="egograph"]')?.getAttribute("data-form"));
  if (form !== "axis") throw new Error(`portrait phone form is ${form}, not the axis form`);
  const axisSweep = await sweepSvgTexts(page, "390x844-axis");
  results.push(`390x844 form=axis sweep=${JSON.stringify(axisSweep)}`);
  if (axisSweep.minTextH < 9) throw new Error(`axis form text height ${axisSweep.minTextH}px is below the legible floor`);
  const yardAct = await page.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) => (x.textContent || "").trim() === "Show whole graph");
    if (b) { b.click(); return true; }
    return false;
  });
  if (!yardAct) throw new Error("no Show whole graph act on the portrait axis form (the yard is not one act away)");
  await page.waitForTimeout(700);
  form = await page.evaluate(() => document.querySelector('[data-testid="egograph"]')?.getAttribute("data-form"));
  if (form !== "yard") throw new Error("the Show whole graph act did not stand the yard form");
  results.push("390x844 yard one act away: Show whole graph stood the yard form");
  await page.screenshot({ path: join(OUT, "zp04-390-yard.png") }).catch(() => {});

  const bad = Object.entries(report.viewports).filter(([, v]) => v.intersections > 0);
  if (bad.length) throw new Error(`text intersections stand at ${bad.map(([k]) => k).join(", ")}`);
  pass("ZP-04", results.join("; "));
} catch (e) {
  fail("ZP-04", `${e.message}; viewport readings: ${JSON.stringify(report.viewports)}`);
  await page.screenshot({ path: join(OUT, "zp04-fail.png") }).catch(() => {});
}

await browser.close();
writeFileSync(join(OUT, "lane-e-report.json"), JSON.stringify(report, null, 2) + "\n");
const allPass = ["RP-408", "SN-10", "ZP-04"].every((k) => report.legs[k]?.pass);
console.log(allPass ? "LANE-E DRIVE: PASS" : "LANE-E DRIVE: FAIL");
process.exit(allPass ? 0 : 1);
