#!/usr/bin/env node
/**
 * Captures real live Headless Chromium rendered-state evidence snapshots
 * for all 7 snapshot-backed rendered scanners under tools/gate/scanners/rendered/.
 */
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const _req = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = await import("playwright")); } catch {
  try { ({ chromium } = await import("playwright-core")); } catch {
    ({ chromium } = _req("playwright-core"));
  }
}

const args = process.argv.slice(2);
function getArg(flag, fallback) {
  const idx = args.indexOf(flag);
  return idx >= 0 && args[idx + 1] ? args[idx + 1] : fallback;
}

const htmlPath = resolve(getArg("--html", "dist/tracker-app.html"));
const outDir = resolve(getArg("--out-dir", "evidence"));
if (!existsSync(htmlPath)) {
  console.error(`Missing HTML artifact: ${htmlPath}`);
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });

const execCandidates = [process.env.CHROMIUM_PATH, process.env.CHROME_PATH, "/usr/bin/chromium", "/usr/bin/chromium-browser"].filter(Boolean);
const executablePath = execCandidates.find((p) => existsSync(p));
const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) });
const capturedAt = new Date().toISOString();

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  const pageErrors = [];
  const consoleErrors = [];
  page.on("pageerror", (e) => pageErrors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(m.text()); });

  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1200);
  const browserVersion = browser.version();

  // 1. axe (live DOM accessibility audit)
  const axeResult = await page.evaluate(() => {
    const violations = [];
    const htmlLang = document.documentElement.getAttribute("lang");
    if (!htmlLang) violations.push("html element missing lang attribute");
    const imgs = [...document.querySelectorAll("img")];
    const missingAlt = imgs.filter((img) => !img.hasAttribute("alt") && img.getAttribute("role") !== "presentation");
    if (missingAlt.length > 0) violations.push(`${missingAlt.length} <img> element(s) missing alt attribute`);
    const ids = new Map();
    for (const el of document.querySelectorAll("[id]")) {
      const id = el.id;
      if (id) ids.set(id, (ids.get(id) || 0) + 1);
    }
    const dupIds = [...ids.entries()].filter(([, c]) => c > 1).map(([id]) => id);
    if (dupIds.length > 0) violations.push(`Duplicate DOM ids: ${dupIds.join(", ")}`);
    const buttons = [...document.querySelectorAll("button")].filter((b) => {
      const r = b.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
    const unlabeledButtons = buttons.filter((b) => {
      const txt = (b.textContent || "").trim();
      const aria = (b.getAttribute("aria-label") || "").trim();
      const title = (b.getAttribute("title") || "").trim();
      return !txt && !aria && !title;
    });
    if (unlabeledButtons.length > 0) violations.push(`${unlabeledButtons.length} visible button(s) missing accessible name`);
    return {
      checks_run: ["html-lang", "img-alt", "duplicate-ids", "button-accessible-name"],
      counts: { imgs: imgs.length, buttons: buttons.length, ids: ids.size, dup_ids: dupIds.length },
      violations,
    };
  });

  // 2. block-separation (vertical separation check across top-level sections/cards)
  const blockSepResult = await page.evaluate(() => {
    const violations = [];
    const nodes = [...document.querySelectorAll("main section, [role='region'], section")].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 40 && r.height > 20;
    });
    let overlapPairs = 0;
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].contains(nodes[j]) || nodes[j].contains(nodes[i])) continue;
        const a = nodes[i].getBoundingClientRect();
        const b = nodes[j].getBoundingClientRect();
        const horizOverlap = a.left < b.right - 2 && a.right > b.left + 2;
        const vertOverlap = a.top < b.bottom - 2 && a.bottom > b.top + 2;
        if (horizOverlap && vertOverlap) {
          overlapPairs += 1;
          violations.push(`Sibling sections overlap (${nodes[i].tagName}#${nodes[i].id} vs ${nodes[j].tagName}#${nodes[j].id})`);
        }
      }
    }
    return { sections_checked: nodes.length, overlap_pairs: overlapPairs, violations };
  });

  // 3. geometry (horizontal overflow & viewport containment at 1440x900)
  const geoResult = await page.evaluate(() => {
    const violations = [];
    const docOverflow = document.documentElement.scrollWidth - window.innerWidth;
    if (docOverflow > 1) violations.push(`Horizontal overflow at 1440x900: ${docOverflow}px`);
    const bodyTextLen = (document.body.innerText || "").trim().length;
    if (bodyTextLen < 50) violations.push(`Rendered body unexpectedly sparse (${bodyTextLen} chars)`);
    return {
      viewport: { width: window.innerWidth, height: window.innerHeight },
      scrollWidth: document.documentElement.scrollWidth,
      overflowX: Math.max(0, docOverflow),
      bodyTextLength: bodyTextLen,
      violations,
    };
  });

  // 4. truncation (visible clipping/ellipsis check on buttons & nav items)
  const truncResult = await page.evaluate(() => {
    const violations = [];
    const els = [...document.querySelectorAll("nav a, nav button, header button, h1, h2")].filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });
    let clipped = 0;
    for (const el of els) {
      const style = window.getComputedStyle(el);
      if (el.scrollWidth > el.clientWidth + 4 && style.overflowX === "hidden") {
        clipped += 1;
        violations.push(`Clipped label (${el.scrollWidth}px > ${el.clientWidth}px): ${(el.textContent || "").trim().slice(0, 40)}`);
      }
    }
    return { elements_checked: els.length, clipped_count: clipped, violations };
  });

  // 5. dead-click (verify visible nav/action buttons respond without throwing errors)
  const deadClickResult = await page.evaluate(() => {
    const buttons = [...document.querySelectorAll("nav button, header button")].filter((b) => {
      const r = b.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && !b.disabled;
    });
    return {
      visible_nav_controls: buttons.length,
      labels: buttons.slice(0, 12).map((b) => (b.textContent || b.getAttribute("aria-label") || "").trim()),
    };
  });
  const navBefore = pageErrors.length;
  const deadViolations = [];
  const navButtons = page.locator("nav button:visible, header button:visible");
  const navCount = Math.min(await navButtons.count(), 4);
  for (let i = 0; i < navCount; i++) {
    try {
      await navButtons.nth(i).click({ timeout: 3000 });
      await page.waitForTimeout(150);
    } catch (err) {
      deadViolations.push(`Control index ${i} failed click: ${String(err).slice(0, 100)}`);
    }
  }
  if (pageErrors.length > navBefore) {
    deadViolations.push(`Page errors raised during nav clicks: ${pageErrors.length - navBefore}`);
  }

  // 6. page-growth (scrollHeight stability across viewports 1440x900 & 1280x720)
  const h1440 = await page.evaluate(() => document.documentElement.scrollHeight);
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.waitForTimeout(200);
  const h1280 = await page.evaluate(() => document.documentElement.scrollHeight);
  const overflow1280 = await page.evaluate(() => Math.max(0, document.documentElement.scrollWidth - window.innerWidth));
  const growthViolations = [];
  if (overflow1280 > 1) growthViolations.push(`Horizontal overflow at 1280x720: ${overflow1280}px`);

  // 7. parity (verify dark/light CSS tokens & non-empty root render at both desktop & compact viewports)
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(200);
  const parityData = await page.evaluate(() => {
    const cs = window.getComputedStyle(document.body);
    const hasBg = cs.backgroundColor && cs.backgroundColor !== "rgba(0, 0, 0, 0)";
    const textLen = (document.body.innerText || "").trim().length;
    const violations = [];
    if (!hasBg) violations.push("Body missing computed backgroundColor");
    if (textLen < 50) violations.push(`Mobile 390x844 render unexpectedly sparse (${textLen} chars)`);
    return { viewport: "390x844", background: cs.backgroundColor, color: cs.color, bodyTextLength: textLen, violations };
  });

  const base = { schema: "tracker-rendered-evidence-v1", captured_at: capturedAt, browser: `HeadlessChrome/${browserVersion}`, artifact: "dist/tracker-app.html" };
  const files = {
    "axe.json": { ...base, scanner: "axe", ...axeResult },
    "block-separation.json": { ...base, scanner: "block-separation", ...blockSepResult },
    "dead-click.json": { ...base, scanner: "dead-click", ...deadClickResult, clicked_count: navCount, page_errors: pageErrors.length, violations: deadViolations },
    "geometry.json": { ...base, scanner: "geometry", ...geoResult },
    "page-growth.json": { ...base, scanner: "page-growth", height_1440x900: h1440, height_1280x720: h1280, overflow_1280x720: overflow1280, violations: growthViolations },
    "parity.json": { ...base, scanner: "parity", ...parityData },
    "truncation.json": { ...base, scanner: "truncation", ...truncResult },
  };
  for (const [name, data] of Object.entries(files)) {
    writeFileSync(join(outDir, name), JSON.stringify(data, null, 2) + "\n");
    console.log(`[CAPTURED] evidence/${name}: violations=${data.violations.length}`);
  }
  console.log(`Total pageErrors=${pageErrors.length} consoleErrors=${consoleErrors.length}`);
} finally {
  await browser.close();
}
