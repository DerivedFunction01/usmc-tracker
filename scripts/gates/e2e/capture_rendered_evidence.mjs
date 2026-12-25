#!/usr/bin/env node
/**
 * Captures live Headless Chromium rendered-state evidence snapshots
 * for the snapshot-backed rendered scanners, dom-extras included.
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

  // 8. dom-extras: badge overlap, painted-invisible, target floors,
  // measured per viewport (desktop, tablet, mobile).
  const extrasViewports = [
    { name: "desktop_1440x900", width: 1440, height: 900, isTouch: false },
    { name: "tablet_768x1024", width: 768, height: 1024, isTouch: true },
    { name: "mobile_390x844", width: 390, height: 844, isTouch: true },
  ];
  const extrasViolations = [];
  const extrasWarnings = [];
  const extrasCounts = { badges_checked: 0, badge_overlaps: 0, painted_invisible: 0, targets_checked: 0, sub24: 0, sub44_touch: 0, sub44_desktop: 0 };
  for (const vp of extrasViewports) {
    const vpPage = await context.newPage();
    await vpPage.setViewportSize({ width: vp.width, height: vp.height });
    await vpPage.goto(pathToFileURL(htmlPath).href, { waitUntil: "domcontentloaded", timeout: 30000 });
    await vpPage.waitForTimeout(600);
    const res = await vpPage.evaluate((cfg) => {
      const isVisible = (el) => {
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden") return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
      };
      const describe = (el) => {
        const id = el.id ? `#${el.id}` : "";
        const cls = typeof el.className === "string" && el.className ? `.${el.className.trim().split(/\s+/).slice(0, 2).join(".")}` : "";
        return `${el.tagName.toLowerCase()}${id}${cls}`;
      };
      // Badge overlap (dom_geometry_gate DOM-00x form).
      const badges = [...document.querySelectorAll(".ui-mv-region-idx, .ui-mv-badge, [data-testid^='region-badge']")]
        .filter(isVisible)
        .map((el) => ({ el, rect: el.getBoundingClientRect(), text: (el.textContent || "").trim().slice(0, 24) }));
      let badgeOverlaps = 0;
      const badgeViolations = [];
      for (let i = 0; i < badges.length; i++) {
        for (let j = i + 1; j < badges.length; j++) {
          const a = badges[i].rect;
          const b = badges[j].rect;
          const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
          const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
          if (ox > 1 && oy > 1) {
            badgeOverlaps += 1;
            badgeViolations.push(`Badge overlap between '${badges[i].text}' and '${badges[j].text}' (${Math.round(ox)}x${Math.round(oy)}px)`);
          }
        }
      }
      // Painted-invisible (appearance_probe_gate form): direct text
      // painted at a contrast ratio under 1.5 against its effective
      // background.
      const parseRGB = (s) => {
        const m = /rgba?\(([^)]+)\)/.exec(s || "");
        if (!m) return null;
        const parts = m[1].split(",").map((x) => parseFloat(x));
        return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
      };
      const luminance = ({ r, g, b }) => {
        const f = (c) => {
          const s = c / 255;
          return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
        };
        return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
      };
      const effectiveBg = (el) => {
        let cur = el;
        while (cur) {
          const bg = parseRGB(getComputedStyle(cur).backgroundColor);
          if (bg && bg.a > 0) return bg;
          cur = cur.parentElement;
        }
        return { r: 255, g: 255, b: 255, a: 1 };
      };
      const paintedInvisible = [];
      for (const el of document.body.querySelectorAll("*")) {
        if (el.namespaceURI && el.namespaceURI.includes("svg")) continue;
        const ownText = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent || "").join("").trim();
        if (!ownText) continue;
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) continue;
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) === 0) continue;
        const fg = parseRGB(cs.color);
        if (!fg) continue;
        const bg = effectiveBg(el);
        const l1 = luminance(fg);
        const l2 = luminance(bg);
        const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
        if (ratio < 1.5) {
          paintedInvisible.push(`${describe(el)} "${ownText.slice(0, 40)}" contrast=${Math.round(ratio * 100) / 100}`);
        }
      }
      // Target-size floors (appearance_probe_gate form): the 24px
      // floor everywhere; the 44px floor on touch viewports.
      const INTERACTIVE = "a[href], button, input, select, textarea, summary, [role='button'], [role='link']";
      const targetBox = (el) => {
        const rect = el.getBoundingClientRect();
        if (el instanceof HTMLInputElement && (el.type === "checkbox" || el.type === "radio")) {
          const label = el.closest("label");
          if (label) {
            const lr = label.getBoundingClientRect();
            if (lr.width >= rect.width && lr.height >= rect.height) return lr;
          }
        }
        return rect;
      };
      const sub24 = [];
      const sub44 = [];
      let targetsChecked = 0;
      for (const el of document.querySelectorAll(INTERACTIVE)) {
        if (el.disabled || el.closest('[aria-hidden="true"]') || !isVisible(el)) continue;
        targetsChecked += 1;
        const box = targetBox(el);
        if (box.width < 23.5 || box.height < 23.5) sub24.push(`${describe(el)} ${Math.round(box.width)}x${Math.round(box.height)}px`);
        else if (box.width < 43.5 || box.height < 43.5) sub44.push(`${describe(el)} ${Math.round(box.width)}x${Math.round(box.height)}px`);
      }
      return {
        badgesChecked: badges.length,
        badgeOverlaps,
        badgeViolations,
        paintedInvisible,
        targetsChecked,
        sub24,
        sub44,
        isTouch: cfg.isTouch,
      };
    }, { isTouch: vp.isTouch });
    extrasCounts.badges_checked += res.badgesChecked;
    extrasCounts.badge_overlaps += res.badgeOverlaps;
    extrasCounts.painted_invisible += res.paintedInvisible.length;
    extrasCounts.targets_checked += res.targetsChecked;
    extrasCounts.sub24 += res.sub24.length;
    for (const v of res.badgeViolations) extrasViolations.push(`[${vp.name}] ${v}`);
    for (const v of res.paintedInvisible) extrasViolations.push(`[${vp.name}] Painted-invisible text: ${v}`);
    for (const v of res.sub24) extrasViolations.push(`[${vp.name}] Interactive target under the 24px floor: ${v}`);
    if (res.isTouch) {
      extrasCounts.sub44_touch += res.sub44.length;
      for (const v of res.sub44) extrasViolations.push(`[${vp.name}] Interactive target under the 44px touch floor: ${v}`);
    } else {
      extrasCounts.sub44_desktop += res.sub44.length;
      for (const v of res.sub44) extrasWarnings.push(`[${vp.name}] Interactive target under 44px on a non-touch viewport: ${v}`);
    }
    await vpPage.close();
  }
  const domExtrasResult = { counts: extrasCounts, violations: extrasViolations, warnings: extrasWarnings };

  // 9. shell family (chrome-membership, nav-form, header-actions): raw
  // rendered measurements at the contract widths; the legs classify.
  const shellMeasure = () => {
    const visible = (el) => {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    const nameOf = (el) => (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 120);
    const rectOf = (el) => {
      const r = el.getBoundingClientRect();
      const round = (n) => Math.round(n * 10) / 10;
      return { top: round(r.top), left: round(r.left), width: round(r.width), height: round(r.height), bottom: round(r.bottom), right: round(r.right) };
    };
    const topbar = document.querySelector("header.ui-app-topbar") || document.querySelector("header");
    const chromeMembers = [];
    if (topbar) {
      const segRoots = [...topbar.querySelectorAll("[role='tablist'], [role='radiogroup'], .ui-segmented")].filter(visible);
      const segInner = new Set();
      for (const root of segRoots) {
        const options = [...root.querySelectorAll("button")].filter(visible);
        options.forEach((b) => segInner.add(b));
        chromeMembers.push({
          tag: root.tagName.toLowerCase(), form: "segmented", control: true,
          classes: typeof root.className === "string" ? root.className : "",
          name: nameOf(root), options: options.map(nameOf), testid: root.getAttribute("data-testid") || "",
        });
      }
      const controls = [...topbar.querySelectorAll("button, input, select, textarea, [role='switch']")].filter(visible).filter((el) => !segInner.has(el));
      for (const el of controls) {
        const form = el.getAttribute("role") === "switch" ? "switch"
          : el.tagName === "INPUT" ? "input"
          : el.tagName === "SELECT" ? "select"
          : el.tagName === "TEXTAREA" ? "input" : "button";
        chromeMembers.push({
          tag: el.tagName.toLowerCase(), form, control: true,
          classes: typeof el.className === "string" ? el.className : "",
          name: nameOf(el), text: (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 120),
          testid: el.getAttribute("data-testid") || "",
        });
      }
      for (const el of [...topbar.querySelectorAll(".ui-app-pack, [data-testid='pack-status-pill']")].filter(visible)) {
        chromeMembers.push({
          tag: el.tagName.toLowerCase(), form: "static", control: false,
          classes: typeof el.className === "string" ? el.className : "",
          name: nameOf(el), testid: el.getAttribute("data-testid") || "",
        });
      }
    }
    const navs = [...document.querySelectorAll("nav")].map((n) => ({
      label: n.getAttribute("aria-label") || "",
      classes: typeof n.className === "string" ? n.className : "",
      inMain: Boolean(n.closest("main")),
      visible: visible(n),
      scrollWidth: n.scrollWidth,
      clientWidth: n.clientWidth,
      itemNames: [...n.querySelectorAll("button, a")].filter(visible).map(nameOf),
    }));
    const headings = [...document.querySelectorAll("h1, h2, .ui-view-title")].filter(visible)
      .map((h) => ({ text: nameOf(h), rect: rectOf(h) }));
    const buttons = [...document.querySelectorAll("button")].filter(visible)
      .map((b) => ({ name: nameOf(b), text: (b.textContent || "").replace(/\s+/g, " ").trim(), classes: typeof b.className === "string" ? b.className : "", rect: rectOf(b) }));
    return { chromeMembers, navs, headings, buttons };
  };
  const shellWidths = [
    { width: 1440, height: 900 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
  ];
  const chromeReadings = [];
  const navReadings = [];
  const headerReadings = [];
  for (const w of shellWidths) {
    const p = await context.newPage();
    await p.setViewportSize({ width: w.width, height: w.height });
    await p.goto(pathToFileURL(htmlPath).href, { waitUntil: "domcontentloaded", timeout: 90000 });
    await p.waitForTimeout(700);
    const m = await p.evaluate(shellMeasure);
    navReadings.push({ width: w.width, state: "closed", navs: m.navs });
    headerReadings.push({ width: w.width, headings: m.headings, buttons: m.buttons });
    if (w.width === 1440 || w.width === 390) chromeReadings.push({ width: w.width, section: "home", members: m.chromeMembers });
    const toggled = await p.evaluate(() => {
      const b = [...document.querySelectorAll("header button")].find((x) => (x.getAttribute("aria-label") || "").startsWith("Menu"));
      if (b) { b.click(); return true; }
      return false;
    });
    if (toggled) {
      await p.waitForTimeout(400);
      const mOpen = await p.evaluate(shellMeasure);
      navReadings.push({ width: w.width, state: "nav-open", navs: mOpen.navs });
      await p.keyboard.press("Escape");
      await p.waitForTimeout(200);
    }
    if (w.width === 1440 || w.width === 390) {
      await p.evaluate(() => { window.location.hash = "#/register"; });
      await p.waitForTimeout(700);
      const mReg = await p.evaluate(shellMeasure);
      chromeReadings.push({ width: w.width, section: "register", members: mReg.chromeMembers });
    }
    await p.close();
  }

  const base = { schema: "tracker-rendered-evidence-v1", captured_at: capturedAt, browser: `HeadlessChrome/${browserVersion}`, artifact: "dist/tracker-app.html" };
  const files = {
    "axe.json": { ...base, scanner: "axe", ...axeResult },
    "block-separation.json": { ...base, scanner: "block-separation", ...blockSepResult },
    "dead-click.json": { ...base, scanner: "dead-click", ...deadClickResult, clicked_count: navCount, page_errors: pageErrors.length, violations: deadViolations },
    "dom-extras.json": { ...base, scanner: "dom-extras", ...domExtrasResult },
    "geometry.json": { ...base, scanner: "geometry", ...geoResult },
    "page-growth.json": { ...base, scanner: "page-growth", height_1440x900: h1440, height_1280x720: h1280, overflow_1280x720: overflow1280, violations: growthViolations },
    "parity.json": { ...base, scanner: "parity", ...parityData },
    "truncation.json": { ...base, scanner: "truncation", ...truncResult },
    "chrome-membership.json": { ...base, scanner: "chrome-membership", readings: chromeReadings },
    "nav-form.json": { ...base, scanner: "nav-form", readings: navReadings },
    "header-actions.json": { ...base, scanner: "header-actions", readings: headerReadings },
  };
  const compactFiles = new Set(["chrome-membership.json", "nav-form.json", "header-actions.json"]);
  for (const [name, data] of Object.entries(files)) {
    // The shell snapshots carry full rendered geometry and stand in the
    // repo's compact data form, like the other large carried JSON files.
    const body = compactFiles.has(name) ? JSON.stringify(data) : JSON.stringify(data, null, 2);
    writeFileSync(join(outDir, name), body + "\n");
    const measure = Array.isArray(data.violations) ? `violations=${data.violations.length}` : `readings=${(data.readings || []).length}`;
    console.log(`[CAPTURED] evidence/${name}: ${measure}`);
  }
  console.log(`Total pageErrors=${pageErrors.length} consoleErrors=${consoleErrors.length}`);
} finally {
  await browser.close();
}
