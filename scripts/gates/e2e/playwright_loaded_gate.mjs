#!/usr/bin/env node
/**
 * Strict CI-ready Node/npm Playwright loaded-state E2E gate suite for Unified Tracker.
 * Ports and replaces scripts/gates/e2e/playwright_loaded_gate.py (zero Python Playwright dependency).
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { loadContract, runAntiSlopDomAudit } from "../anti_slop_playwright.spec.mjs";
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

function loadPackGateRules() {
  const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
  const packsDir = join(repoRoot, "packs");
  const extraEnums = [];
  const leakSources = [];
  let primaryId = "";
  if (existsSync(packsDir)) {
    for (const d of readdirSync(packsDir).sort()) {
      const rp = join(packsDir, d, "gate-rules.json");
      if (!existsSync(rp)) continue;
      try {
        const data = JSON.parse(readFileSync(rp, "utf8"));
        if (data.is_primary && !primaryId) primaryId = String(data.pack_id || d);
        for (const e of data.raw_enum_tokens || []) extraEnums.push(String(e));
        if (data.loaded_gate_leak_regex) leakSources.push(String(data.loaded_gate_leak_regex));
      } catch {
        // ignore invalid json
      }
    }
  }
  return { extraEnums, leakSources, primaryId };
}

const _GATE_RULES = loadPackGateRules();
const _ENUM_TOKENS = [
  "MECH_LEAD", "SUPPLY_CLK", "TOOL_CUST", "PLTSGT", "TURN_IN", "HOLD_PARTS",
  "THIS_DRILL", "IN_PROGRESS", "DONE_VERIFIED", "PART_SHORT", "CAL_EXPIRED",
  "CAL_EXPIRING", "IN_STOCK", ..._GATE_RULES.extraEnums,
];
const SCREAMING_ENUM_RE = new RegExp(`\\b(?:${_ENUM_TOKENS.join("|")})\\b`, "g");
const SNAKE_CASE_RE = /\b[a-z][a-z0-9]*(?:_[a-z0-9]+)+\b/g;
const SNAKE_ALLOWLIST = new Set(["meta_id"]);
const NOT_SET_RE = /\bNot set\b/i;
const BLANK_SOURCE_RE = /Source:\s*(?:\n|$)/;
const TRUNCATED_SETTLED_RE = /settled by(?:\s*[\n.,;)]|\s*$)/i;
const CROSS_PACK_LEAK_RE = _GATE_RULES.leakSources.length
  ? new RegExp(_GATE_RULES.leakSources.join("|"), "g")
  : /(?!)/g;

const PRIMARY_ROUTES = [
  ["home", "#/home"],
  ["triage", "#/triage"],
  ["audit", "#/audit"],
  ["register", "#/register"],
  ["place", "#/place"],
  ["plates", "#/plates"],
  ["identify", "#/identify"],
  ["sessions", "#/sessions"],
  ["custody", "#/custody"],
  ["mmp", "#/mmp"],
  ["wp", "#/wp"],
  ["io", "#/io"],
  ["media", "#/media"],
  ["print-studio", "#/print-studio"],
];

const OPS_SUBTABS = ["Pivot Matrix", "Bay Heat-Map", "Horizon", "Spatial", "Media Mappings"];
const KEY_COPY_ROUTES = new Set(["home", "register", "place", "mmp", "wp", "audit", "print-studio", "bi"]);

function findChromium() {
  const candidates = [
    process.env.CHROMIUM_PATH,
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
      ].filter(Boolean);
  for (const c of candidates) {
    if (existsSync(c)) return c;
  }
  return undefined;
}

function parseArgs(argv) {
  const out = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--") && i + 1 < argv.length) {
      out[a.slice(2)] = argv[++i];
    }
  }
  return out;
}

async function getVisibleText(page) {
  return page.evaluate(() => {
    const clone = document.body.cloneNode(true);
    for (const el of clone.querySelectorAll("script,style,noscript")) el.remove();
    for (const det of clone.querySelectorAll("details:not([open])")) {
      const summary = det.querySelector("summary");
      det.textContent = summary ? summary.innerText : "";
    }
    return (clone.innerText || "").trim();
  });
}

async function getOverflowX(page) {
  return Number(
    await page.evaluate(() =>
      Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth),
    ),
  );
}

function checkTextDefects(text, checkMtLeak = false) {
  const issues = [];
  const scHits = [...new Set(text.match(SCREAMING_ENUM_RE) || [])].sort();
  if (scHits.length) issues.push({ rule: "raw_screaming_enum", detail: scHits.slice(0, 12).join(", ") });
  const snHits = [...new Set((text.match(SNAKE_CASE_RE) || []).filter((h) => !SNAKE_ALLOWLIST.has(h)))].sort();
  if (snHits.length) issues.push({ rule: "raw_snake_case", detail: snHits.slice(0, 12).join(", ") });
  if (NOT_SET_RE.test(text)) issues.push({ rule: "placeholder_not_set", detail: "Visible 'Not set' token" });
  if (BLANK_SOURCE_RE.test(text)) issues.push({ rule: "blank_source_field", detail: "Visible blank 'Source:' row" });
  if (TRUNCATED_SETTLED_RE.test(text)) issues.push({ rule: "truncated_settled_by", detail: "Visible truncated 'settled by ' prefix" });
  if (checkMtLeak) {
    const leaks = [...new Set(text.match(CROSS_PACK_LEAK_RE) || [])].sort();
    if (leaks.length) issues.push({ rule: "secondary_cross_pack_leak", detail: leaks.slice(0, 12).join(", ") });
  }
  return issues;
}

async function loadPack(page, zipPath) {
  const packsBtn = page.locator('[data-testid="pack-status-pill"]').first();
  await packsBtn.click();
  await page.waitForTimeout(200);
  await page.locator('input[type="file"]').first().setInputFiles(zipPath);
  await page.waitForTimeout(900);
}

async function recoverAfterBlank(page, htmlUrl, zipPath) {
  await page.goto(`${htmlUrl}#/home`, { waitUntil: "domcontentloaded" });
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForTimeout(600);
  await loadPack(page, zipPath);
  await page.waitForTimeout(500);
}

async function runSuite(htmlPath, primaryZip, mtZip, outDir) {
  mkdirSync(outDir, { recursive: true });
  const htmlUrl = pathToFileURL(resolve(htmlPath)).href;
  const results = [];
  const consoleErrors = [];
  const pageErrors = [];

  const record = (leg, status, detail, issues = [], screenshot = null) => {
    results.push({ leg, status, detail, issues, screenshot });
  };

  const execPath = findChromium();
  const browser = await chromium.launch({
    headless: true,
    executablePath: execPath,
    args: ["--no-sandbox", "--allow-file-access-from-files", "--disable-dev-shm-usage"],
  });

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(String(err)));

    // L-00: Auto-mounted starter pack or neutral empty shell contract
    await page.goto(htmlUrl, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(600);
    const pillText = await page.locator('[data-testid="pack-status-pill"]').innerText();
    const ov0 = await getOverflowX(page);
    const l00Ok =
      (/\(\d+\s+items\)/i.test(pillText) ||
        pillText.includes("No pack mounted") ||
        pillText.includes("Embedded assets active. No inventory pack.")) &&
      !pillText.toLowerCase().includes("missing pack") &&
      ov0 === 0;
    record(
      "L-00:unloaded-shell",
      l00Ok ? "PASS" : "FAIL",
      `pill='${pillText.trim()}', overflowX=${ov0}`,
    );

    // L-01: Packs Drawer & Load primary pack + Storage: Healthy height
    await loadPack(page, primaryZip);
    const pillAfter = (await page.locator('[data-testid="pack-status-pill"]').innerText()).trim();
    let storageH = null;
    let storageTxt = "";
    const stLoc = page.locator('[data-testid="storage-status-line"]');
    if ((await stLoc.count()) > 0) {
      const box = await stLoc.first().boundingBox();
      storageH = box ? Number(box.height.toFixed(2)) : null;
      storageTxt = (await stLoc.first().innerText()).trim();
    }
    const l01Issues = [];
    if (pillAfter.toLowerCase().includes("no inventory pack") || (_GATE_RULES.primaryId && !pillAfter.toLowerCase().includes(_GATE_RULES.primaryId.toLowerCase()))) l01Issues.push({ rule: "pack_load_failed", detail: `pill='${pillAfter}'` });
    if (storageH !== null && storageH > 36) l01Issues.push({ rule: "storage_line_wrapped", detail: `height=${storageH}px > 36px` });
    record("L-01:load-primary-and-storage-line", l01Issues.length === 0 ? "PASS" : "FAIL", `pill='${pillAfter}', storage='${storageTxt}' (${storageH}px)`, l01Issues);

    // AS-01: anti-slop live DOM audit, reading the same
    // tokens.contract.json the static form reads.
    try {
      const asContract = loadContract();
      const audit = await runAntiSlopDomAudit(page, asContract, "loaded-gate-desktop");
      const asIssues = audit.checks.filter((c) => !c.pass).map((c) => ({ rule: `anti_slop:${c.name}`, detail: `actual=${JSON.stringify(c.actual)} ceiling=${JSON.stringify(c.ceiling)}${c.detail ? ` ${c.detail}` : ""}` }));
      record("AS-01:anti-slop-live-audit", audit.verdict === "PASS" ? "PASS" : "FAIL", `checks=${audit.passed}/${audit.total}`, asIssues);
    } catch (err) {
      record("AS-01:anti-slop-live-audit", "FAIL", `audit error: ${String(err).slice(0, 200)}`, [{ rule: "anti_slop_audit_error", detail: String(err).slice(0, 300) }]);
    }

    // RC-01: Packs drawer Escape & outside-click
    let drawerEscOk = false;
    let drawerOutOk = false;
    const drawerLoc = page.locator(".ui-overlay-drawer");
    if ((await drawerLoc.count()) > 0 && (await drawerLoc.first().isVisible())) {
      await page.keyboard.press("Escape");
      await page.waitForTimeout(150);
      drawerEscOk = !(await drawerLoc.first().isVisible());
      if (drawerEscOk) {
        await page.locator('[data-testid="pack-status-pill"]').first().click();
        await page.waitForTimeout(150);
      }
      await page.mouse.click(200, 700);
      await page.waitForTimeout(150);
      drawerOutOk = !(await drawerLoc.first().isVisible());
      if (await drawerLoc.first().isVisible()) {
        // The header Packs button stands under the open overlay and cannot
        // be clicked through it; close by the drawer's own dismissal law.
        await page.keyboard.press("Escape");
        await page.waitForTimeout(150);
      }
    }
    const rcIssues = [];
    if (!drawerEscOk) rcIssues.push({ rule: "packs_drawer_escape_noop", detail: "Packs drawer stayed open on Escape" });
    if (!drawerOutOk) rcIssues.push({ rule: "packs_drawer_outside_click_noop", detail: "Packs drawer stayed open on outside click" });
    record("RC-01:packs-drawer-dismiss", rcIssues.length === 0 ? "PASS" : "FAIL", `escape=${drawerEscOk}, outside_click=${drawerOutOk}`, rcIssues);

    // RC-02: HelpPopover accessible role
    let helpRoleOk = false;
    const drawerWasOpen = (await drawerLoc.count()) > 0 && (await drawerLoc.first().isVisible());
    if (!drawerWasOpen) {
      await page.locator('[data-testid="pack-status-pill"]').first().click();
      await page.waitForTimeout(150);
    }
    const helpLoc = page.locator('[data-testid="help-storage"]');
    if ((await helpLoc.count()) > 0) {
      await helpLoc.first().click();
      await page.waitForTimeout(150);
      const panelId = await helpLoc.first().getAttribute("aria-controls");
      if (panelId) {
        const role = await page.locator(`[id="${panelId}"]`).first().getAttribute("role");
        helpRoleOk = role === "tooltip" || role === "dialog";
      } else {
        helpRoleOk = (await page.locator('.help-pop-panel[role="tooltip"], .help-pop-panel[role="dialog"]').count()) > 0;
      }
      await page.keyboard.press("Escape");
      await page.waitForTimeout(120);
    }
    if (!drawerWasOpen && (await drawerLoc.count()) > 0 && (await drawerLoc.first().isVisible())) {
      // Same dismissal law as RC-01: the header button is covered by the
      // open overlay, so close by Escape rather than clicking through it.
      await page.keyboard.press("Escape");
      await page.waitForTimeout(150);
    }
    record("RC-02:help-popover-role", helpRoleOk ? "PASS" : "FAIL", `accessible_role_found=${helpRoleOk}`, helpRoleOk ? [] : [{ rule: "help_popover_missing_role", detail: "No [role='tooltip']/[role='dialog'] opened" }]);

    // RC-03: CommandPalette focus return
    const cmdBtn = page.locator('button[aria-label*="command palette" i], button[title*="command palette" i], button:has-text("⌘K")').first();
    let palFocusOk = false;
    let palActive = "NONE";
    if ((await cmdBtn.count()) > 0) {
      await cmdBtn.focus();
      await cmdBtn.click();
      await page.waitForTimeout(200);
      await page.keyboard.press("Escape");
      await page.waitForTimeout(200);
      palActive = await page.evaluate(() => (document.activeElement ? document.activeElement.tagName : "NONE"));
      palFocusOk = palActive !== "BODY" && palActive !== "NONE";
    }
    record("RC-03:command-palette-focus-return", palFocusOk ? "PASS" : "FAIL", `activeElement_after_escape=${palActive}`, palFocusOk ? [] : [{ rule: "palette_focus_dropped_to_body", detail: `Focus returned to ${palActive}` }]);

    // All 14 primary pack routes
    for (const [name, h] of PRIMARY_ROUTES) {
      const errsBefore = pageErrors.length;
      await page.evaluate((hash) => { window.location.hash = hash; }, h);
      await page.waitForTimeout(500);
      const text = await getVisibleText(page);
      const ov = await getOverflowX(page);
      const newPe = pageErrors.slice(errsBefore);
      const issues = [];
      let shotPath = null;
      if (text.length === 0) {
        issues.push({ rule: "blank_screen_crash", detail: `Empty body on ${h}` });
        const shotFile = resolve(outDir, `fail_primary_${name}.png`);
        await page.screenshot({ path: shotFile });
        shotPath = `fail_primary_${name}.png`;
      }
      if (newPe.length) issues.push({ rule: "pageerror", detail: newPe.slice(0, 2).join(" | ") });
      if (ov > 0) issues.push({ rule: "horizontal_overflow", detail: `overflowX=${ov}px` });
      if (text && KEY_COPY_ROUTES.has(name)) issues.push(...checkTextDefects(text, false));
      record(`ROUTE-PRIMARY:${name}`, issues.length === 0 ? "PASS" : "FAIL", `len=${text.length}, overflowX=${ov}, new_pageerrors=${newPe.length}`, issues, shotPath);
      if (text.length === 0) await recoverAfterBlank(page, htmlUrl, primaryZip);

      if (name === "mmp" && text.length > 0) {
        const calBtn = page.locator('[data-testid="mmp-tab-calendar"]');
        if ((await calBtn.count()) > 0) {
          await calBtn.click();
          await page.waitForTimeout(300);
          const calText = await getVisibleText(page);
          const calIssues = checkTextDefects(calText, false);
          record("SUBTAB-PRIMARY:mmp-calendar", calIssues.length === 0 ? "PASS" : "FAIL", `len=${calText.length}`, calIssues);
        } else {
          record(
            "SUBTAB-PRIMARY:mmp-calendar",
            "FAIL",
            'missing [data-testid="mmp-tab-calendar"] in DOM',
            [{ rule: "missing_subtab", detail: 'Expected [data-testid="mmp-tab-calendar"] was not found in DOM.' }]
          );
        }
      }

      if (name === "home" && text.length > 0) {
        for (const tabLabel of OPS_SUBTABS) {
          const tab = page.locator('[role="tab"]', { hasText: tabLabel });
          if ((await tab.count()) > 0) {
            await tab.first().click();
            await page.waitForTimeout(300);
            const tText = await getVisibleText(page);
            const tOv = await getOverflowX(page);
            const tIssues = checkTextDefects(tText, false);
            if (tOv > 0) tIssues.push({ rule: "horizontal_overflow", detail: `overflowX=${tOv}px` });
            record(`SUBTAB-PRIMARY:home-${tabLabel.toLowerCase().replaceAll(" ", "-")}`, tIssues.length === 0 ? "PASS" : "FAIL", `len=${tText.length}, overflowX=${tOv}`, tIssues);
          } else {
            record(
              `SUBTAB-PRIMARY:home-${tabLabel.toLowerCase().replaceAll(" ", "-")}`,
              "FAIL",
              `missing [role="tab"] "${tabLabel}" in DOM`,
              [{ rule: "missing_subtab", detail: `Expected [role="tab"] matching "${tabLabel}" from OPS_SUBTABS was not found in DOM.` }]
            );
          }
        }
      }
    }

    // RC-04: Rapid route clicking (resilient scroll + visibility + 5000ms actionability timeout)
    const errsBeforeRc = pageErrors.length;
    const navBtns = page.locator(".gc4-nav-rail a, .gc4-nav-rail button");
    const nBtns = Math.min(await navBtns.count(), 12);
    let rapidOk = true;
    let rapidDetail = `clicked=${nBtns}`;
    let clickedCount = 0;
    try {
      for (let i = 0; i < nBtns; i++) {
        const btn = navBtns.nth(i);
        await btn.scrollIntoViewIfNeeded({ timeout: 5000 });
        await btn.waitFor({ state: "visible", timeout: 5000 });
        await btn.click({ timeout: 5000 });
        clickedCount += 1;
        await page.waitForTimeout(80);
      }
      const afterText = await getVisibleText(page);
      rapidDetail = `clicked=${clickedCount}/${nBtns}`;
      if (afterText.length === 0 || pageErrors.length > errsBeforeRc) {
        rapidOk = false;
        rapidDetail += `, empty=${afterText.length === 0}, new_pe=${pageErrors.length - errsBeforeRc}`;
      }
    } catch (err) {
      rapidOk = false;
      rapidDetail = `clicked=${clickedCount}/${nBtns}, exception=${String(err).slice(0, 160)}`;
    }
    record("RC-04:rapid-route-clicks", rapidOk ? "PASS" : "FAIL", rapidDetail, rapidOk ? [] : [{ rule: "rapid_click_failure", detail: rapidDetail }]);

    // Secondary pack & zero primary leakage
    await recoverAfterBlank(page, htmlUrl, mtZip);
    for (const mtRoute of ["home", "register", "place", "wp", "mmp"]) {
      await page.evaluate((r) => { window.location.hash = `#/${r}`; }, mtRoute);
      await page.waitForTimeout(450);
      const mtText = await getVisibleText(page);
      const mtIssues = checkTextDefects(mtText, true);
      if (mtText.length === 0) mtIssues.push({ rule: "blank_screen_crash", detail: `Empty body on secondary #/${mtRoute}` });
      record(`ROUTE-MT:${mtRoute}`, mtIssues.length === 0 ? "PASS" : "FAIL", `len=${mtText.length}`, mtIssues);
    }

    // L-23: Mobile 390x844 invariants
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => { window.location.hash = "#/home"; });
    await page.waitForTimeout(400);
    const mobOv = await getOverflowX(page);
    const railState = await page.evaluate(() => {
      const el = document.querySelector(".gc4-nav-rail");
      if (!el) return { present: false, hidden: true, width: 0, right: 0, display: "none" };
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const hidden = cs.display === "none" || cs.visibility === "hidden" || r.width === 0 || r.right <= 0;
      return { present: true, hidden, width: r.width, right: r.right, display: cs.display };
    });
    const mobIssues = [];
    if (mobOv > 0) mobIssues.push({ rule: "mobile_horizontal_overflow", detail: `overflowX=${mobOv}px` });
    if (!railState.hidden) mobIssues.push({ rule: "mobile_nav_rail_sliver", detail: `rail visible: ${JSON.stringify(railState)}` });
    // Close any open Packs drawer so mobile_390_home_collapsed.png captures the collapsed home screen
    const drawerVisible = await page.locator(".ui-overlay-drawer").isVisible().catch(() => false);
    if (drawerVisible) {
      await page.keyboard.press("Escape");
      await page.waitForTimeout(250);
    }
    const stillOpen = await page.locator(".ui-overlay-drawer").isVisible().catch(() => false);
    if (stillOpen) {
      await page.locator(".ui-overlay-drawer").click({ position: { x: 8, y: 100 }, force: true }).catch(() => {});
      await page.waitForTimeout(250);
    }
    const mobShot = resolve(outDir, "mobile_390_home_collapsed.png");
    await page.screenshot({ path: mobShot });
    record("L-23:mobile-390x844-invariants", mobIssues.length === 0 ? "PASS" : "FAIL", `overflowX=${mobOv}, rail=${JSON.stringify(railState)}`, mobIssues, "mobile_390_home_collapsed.png");
  } finally {
    await browser.close();
  }

  const failed = results.filter((r) => r.status === "FAIL");
  const overall = failed.length === 0 && pageErrors.length === 0 && consoleErrors.length === 0 ? "PASS" : "FAIL";
  return {
    schema: "node-playwright-loaded-gate-v1.0",
    engine: "node-playwright",
    captured_at: new Date().toISOString(),
    html_target: htmlPath,
    overall,
    summary: {
      legs_total: results.length,
      legs_passed: results.length - failed.length,
      legs_failed: failed.length,
      page_errors: pageErrors.length,
      console_errors: consoleErrors.length,
    },
    page_errors: pageErrors.slice(0, 25),
    console_errors: consoleErrors.slice(0, 25),
    results,
  };
}

const args = parseArgs(process.argv.slice(2));
const primaryArg = args["primary-zip"];
const secondaryArg = args["secondary-zip"];
if (!args.html || !primaryArg || !secondaryArg || !args["out-dir"]) {
  console.error("Usage: node playwright_loaded_gate.mjs --html <tracker-app.html> --primary-zip <primary.zip> --secondary-zip <secondary.zip> --out-dir <dir>");
  process.exit(2);
}

const report = await runSuite(args.html, primaryArg, secondaryArg, args["out-dir"]);
const outJson = resolve(args["out-dir"], "playwright-loaded-gate-report.json");
writeFileSync(outJson, JSON.stringify(report, null, 2) + "\n", "utf-8");

const s = report.summary;
console.log(`[${report.overall}] legs=${s.legs_passed}/${s.legs_total} PASS | page_errors=${s.page_errors} console_errors=${s.console_errors}`);
for (const r of report.results) {
  if (r.status === "FAIL") console.log(`  [FAIL] ${r.leg}: ${r.detail} -> ${JSON.stringify(r.issues)}`);
}
process.exit(report.overall === "PASS" ? 0 : 1);
