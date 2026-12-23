#!/usr/bin/env node
/**
 * dom_geometry_gate.mjs (OH-01-R6 hardened)
 * Node/npm Playwright ONLY blocking visual/DOM geometry scanner.
 * Requires: playwright-core@1.52.0 + /usr/bin/chromium (zero Python Playwright).
 *
 * Rules enforced:
 *   DOM-001  Below-fold clipping on #/media (e.g. wireframe surface bottom <= vh on 844x390)
 *   DOM-002  Badge/pill/region-index bounding-box overlap (e.g. Badge 4/5 on 390x844)
 *   DOM-003  Rendered DOM banned typographic separators (em-dash, en-dash, middot, bullet, pipe)
 *   DOM-004  Element-level right-edge clipping (header controls/nav, subtitles, visible table cells)
 *   DOM-005  Landscape #/media meta-badges vs controls abutment (gap >= 2px)
 *
 * Usage:
 *   node dom_geometry_gate.mjs --html /path/to/dist/tracker-app.html [--json-out report.json]
 */
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const cwdRequire = createRequire(path.resolve(process.cwd(), "package.json"));
const nodePathDirs = (process.env.NODE_PATH || "")
  .split(path.delimiter)
  .map((d) => d.trim())
  .filter(Boolean);

const PW_CANDIDATES = [
  process.env.PLAYWRIGHT_CORE_PATH,
  path.resolve(process.cwd(), "node_modules", "playwright-core"),
  path.resolve(process.cwd(), "node_modules", "playwright"),
  ...nodePathDirs.map((d) => path.resolve(d, "playwright-core")),
  ...nodePathDirs.map((d) => path.resolve(d, "playwright")),
  "playwright-core",
  "playwright",
].filter(Boolean);

let playwright;
let loadedFrom = "";
for (const cand of PW_CANDIDATES) {
  for (const loader of [cwdRequire, require]) {
    try {
      playwright = loader(cand);
      loadedFrom = cand;
      break;
    } catch {
      // try next loader/candidate
    }
  }
  if (playwright) break;
}
if (!playwright) {
  console.error(
    "FATAL: Could not resolve playwright-core from cwd node_modules, NODE_PATH, or standard Node resolution. Install playwright-core in the workspace before running dom_geometry_gate.mjs."
  );
  process.exit(2);
}

const CHROMIUM_PATH = process.env.CHROMIUM_PATH || "/usr/bin/chromium";
const VIEWPORTS = [
  { name: "desktop_1440x900", width: 1440, height: 900 },
  { name: "tablet_768x1024", width: 768, height: 1024 },
  { name: "mobile_390x844", width: 390, height: 844 },
  { name: "landscape_844x390", width: 844, height: 390 },
];

function parseArgs(argv) {
  const args = { html: null, jsonOut: null, packZip: null };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i] === "--html" && argv[i + 1]) {
      args.html = path.resolve(argv[++i]);
    } else if (argv[i] === "--json-out" && argv[i + 1]) {
      args.jsonOut = path.resolve(argv[++i]);
    } else if (argv[i] === "--pack-zip" && argv[i + 1]) {
      args.packZip = path.resolve(argv[++i]);
    }
  }
  return args;
}

function startStaticServer(htmlPath) {
  const htmlBytes = fs.readFileSync(htmlPath);
  const rootDir = path.dirname(htmlPath);
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || "/").split("?")[0];
      if (urlPath === "/" || urlPath === "/tracker-app.html" || urlPath === "/index.html") {
        res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
        res.end(htmlBytes);
        return;
      }
      const fp = path.join(rootDir, urlPath.replace(/^\/+/, ""));
      if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
        const ext = path.extname(fp).toLowerCase();
        const mime = ext === ".json" ? "application/json" : ext === ".svg" ? "image/svg+xml" : "application/octet-stream";
        res.writeHead(200, { "Content-Type": mime });
        fs.createReadStream(fp).pipe(res);
      } else {
        res.writeHead(404);
        res.end("not found");
      }
    });
    server.listen(0, "127.0.0.1", () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}/tracker-app.html` });
    });
  });
}

async function importPackZip(page, packZipPath) {
  if (!packZipPath || !fs.existsSync(packZipPath)) return false;
  // Open Packs drawer if not already open
  const input = page.locator("input[type='file']").first();
  if ((await input.count()) === 0) {
    const packsBtn = page.getByRole("button", { name: /Packs/i }).first();
    if ((await packsBtn.count()) > 0) {
      await packsBtn.click();
      await page.waitForTimeout(250);
    }
  }
  const fileInput = page.locator("input[type='file']").first();
  if ((await fileInput.count()) > 0) {
    await fileInput.setInputFiles(packZipPath);
    await page.waitForTimeout(900);
    // Close drawer if open
    await page.keyboard.press("Escape");
    await page.waitForTimeout(200);
    const scrim = page.locator(".bi-drawer-scrim").first();
    if ((await scrim.count()) > 0 && (await scrim.isVisible())) {
      await scrim.click({ force: true });
      await page.waitForTimeout(200);
    }
    return true;
  }
  return false;
}

async function inspectViewport(page, vp, routeHash) {
  await page.setViewportSize({ width: vp.width, height: vp.height });
  await page.goto(`${page.__baseUrl}${routeHash}`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(350);

  return page.evaluate((viewport) => {
    const findings = [];
    const metrics = {
      viewport: viewport.name,
      route: window.location.hash || "#/",
      wireframe: null,
      badges_checked: 0,
      badge_overlaps: 0,
      dom_separator_hits: 0,
      right_edge_checked: 0,
      right_edge_clips: 0,
      media_header_gap_px: null,
    };

    // DOM-001: Below-fold clipping check on #/media
    const wf = document.querySelector(".ui-mv-wireframe-surface, .ui-mv-stage, [data-testid='media-wireframe']");
    if (wf) {
      const r = wf.getBoundingClientRect();
      metrics.wireframe = {
        top: Math.round(r.top),
        bottom: Math.round(r.bottom),
        height: Math.round(r.height),
        width: Math.round(r.width),
        fully_above_fold: r.bottom <= viewport.height + 1 && r.top >= -1,
      };
      if (viewport.name === "landscape_844x390" && r.bottom > viewport.height + 1) {
        findings.push({
          rule_id: "DOM-001",
          severity: "ERROR",
          viewport: viewport.name,
          route: metrics.route,
          message: `Wireframe surface clips below fold (bottom=${Math.round(r.bottom)} > vh=${viewport.height})`,
        });
      }
    }

    // DOM-002: Badge / region-index bounding-box overlap check
    const badges = Array.from(document.querySelectorAll(".ui-mv-region-idx, .ui-mv-badge, [data-testid^='region-badge']"))
      .map((el, idx) => ({ el, idx, text: (el.textContent || "").trim(), rect: el.getBoundingClientRect() }))
      .filter((b) => b.rect.width > 0 && b.rect.height > 0);
    metrics.badges_checked = badges.length;
    for (let i = 0; i < badges.length; i++) {
      for (let j = i + 1; j < badges.length; j++) {
        const a = badges[i].rect;
        const b = badges[j].rect;
        const overlapX = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
        const overlapY = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
        if (overlapX > 1 && overlapY > 1) {
          metrics.badge_overlaps++;
          findings.push({
            rule_id: "DOM-002",
            severity: "ERROR",
            viewport: viewport.name,
            route: metrics.route,
            message: `Badge overlap between '${badges[i].text}' and '${badges[j].text}' (${Math.round(overlapX)}x${Math.round(overlapY)}px)`,
          });
        }
      }
    }

    // DOM-003: Rendered DOM banned typographic separators
    const bodyText = (document.body && document.body.innerText) || "";
    const banned = [
      ["\u2014", "em_dash"],
      ["\u2013", "en_dash"],
      ["\u00b7", "middot"],
      ["\u2022", "bullet"],
    ];
    for (const [ch, name] of banned) {
      if (bodyText.includes(ch)) {
        const count = bodyText.split(ch).length - 1;
        metrics.dom_separator_hits += count;
        findings.push({
          rule_id: "DOM-003",
          severity: "ERROR",
          viewport: viewport.name,
          route: metrics.route,
          message: `Rendered DOM contains ${count} banned ${name} separator(s)`,
        });
      }
    }
    if (bodyText.includes(" | ")) {
      const count = bodyText.split(" | ").length - 1;
      metrics.dom_separator_hits += count;
      findings.push({
        rule_id: "DOM-003",
        severity: "ERROR",
        viewport: viewport.name,
        route: metrics.route,
        message: `Rendered DOM contains ${count} banned pipe separator(s) (' | ')`,
      });
    }

    // DOM-004: Element-level right-edge clipping check
    const isVisible = (el) => {
      const st = window.getComputedStyle(el);
      if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) === 0) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    };
    const isInsideHorizontalScroller = (el) => {
      let cur = el.parentElement;
      while (cur && cur !== document.body && cur !== document.documentElement) {
        const st = window.getComputedStyle(cur);
        if ((st.overflowX === "auto" || st.overflowX === "scroll") && cur.clientWidth < cur.scrollWidth) {
          // Only exempt if the scroller itself fits within the viewport
          if (cur.getBoundingClientRect().right <= viewport.width + 1) return true;
        }
        cur = cur.parentElement;
      }
      return false;
    };

    const edgeSelectors = [
      "header.bi-header .bi-brand",
      "header.bi-header .gc4-header-ver",
      "header.bi-header .bi-polarity-group",
      "header.bi-header button",
      "header.bi-header nav a",
      "header.bi-header nav button",
      ".bi-polarity-btn",
      ".reg-meta",
      ".reg-header h2",
      "table.reg-table thead th",
      "table.reg-table tbody tr:first-child td",
      ".bi-status-tag",
    ];
    const seen = new Set();
    for (const sel of edgeSelectors) {
      for (const el of document.querySelectorAll(sel)) {
        if (seen.has(el) || !isVisible(el)) continue;
        seen.add(el);
        if (isInsideHorizontalScroller(el)) continue;
        const r = el.getBoundingClientRect();
        metrics.right_edge_checked++;
        const label = (el.innerText || el.getAttribute("aria-label") || el.tagName).trim().slice(0, 40);
        if (r.right > viewport.width + 1) {
          metrics.right_edge_clips++;
          findings.push({
            rule_id: "DOM-004",
            severity: "ERROR",
            viewport: viewport.name,
            route: metrics.route,
            message: `Element right-edge clipped (${sel}: '${label}' right=${Math.round(r.right)} > vw=${viewport.width})`,
          });
        }
        // Parent-container 4-edge clipping check (top, left, bottom, right)
        const parent = el.closest("header.bi-header") || el.parentElement;
        if (parent && parent !== el && isVisible(parent)) {
          const pr = parent.getBoundingClientRect();
          const edges = [
            ["right", r.right > pr.right + 1, `${Math.round(r.right)} > ${Math.round(pr.right)}`],
            ["left", r.left < pr.left - 1, `${Math.round(r.left)} < ${Math.round(pr.left)}`],
            ["top", r.top < pr.top - 1, `${Math.round(r.top)} < ${Math.round(pr.top)}`],
            ["bottom", r.bottom > pr.bottom + 1, `${Math.round(r.bottom)} > ${Math.round(pr.bottom)}`],
          ];
          for (const [edge, clipped, detail] of edges) {
            if (clipped) {
              metrics.right_edge_clips++;
              findings.push({
                rule_id: "DOM-004",
                severity: "ERROR",
                viewport: viewport.name,
                route: metrics.route,
                message: `Element parent-container ${edge}-edge clipped (${sel}: '${label}' ${edge} ${detail})`,
              });
            }
          }
        }
      }
    }

    // DOM-004b: .bi-empty-strip-msg internal overflow check
    for (const msg of document.querySelectorAll(".bi-empty-strip-msg")) {
      if (!isVisible(msg)) continue;
      if (msg.scrollWidth > msg.clientWidth + 1 || msg.scrollHeight > msg.clientHeight + 1) {
        metrics.right_edge_clips++;
        findings.push({
          rule_id: "DOM-004",
          severity: "ERROR",
          viewport: viewport.name,
          route: metrics.route,
          message: `Empty-strip message internal overflow (scrollW=${msg.scrollWidth}>clientW=${msg.clientWidth} or scrollH=${msg.scrollHeight}>clientH=${msg.clientHeight})`,
        });
      }
    }

    // DOM-005: Check meta-badges vs controls gap in landscape #/media
    const badgesBar = document.querySelector(".ui-mv-meta-badges");
    const controlsBar = document.querySelector(".ui-mv-controls");
    if (badgesBar && controlsBar && isVisible(badgesBar) && isVisible(controlsBar)) {
      const br = badgesBar.getBoundingClientRect();
      const cr = controlsBar.getBoundingClientRect();
      if (cr.top < br.bottom - 1 && br.top < cr.bottom - 1) {
        const gap = Math.round(cr.left - br.right);
        metrics.media_header_gap_px = gap;
        if (gap < 2) {
          findings.push({
            rule_id: "DOM-005",
            severity: "ERROR",
            viewport: viewport.name,
            route: metrics.route,
            message: `Media header .ui-mv-meta-badges abuts .ui-mv-controls (gap=${gap}px < 2px)`,
          });
        }
      }
    }

    return { metrics, findings };
  }, vp);
}

async function main() {
  const args = parseArgs(process.argv);
  if (!args.html || !fs.existsSync(args.html) || !args.packZip || !fs.existsSync(args.packZip)) {
    console.error("Usage: node dom_geometry_gate.mjs --html <tracker-app.html> --pack-zip <pack.zip> [--json-out <file.json>] (fails closed if --pack-zip missing)");
    process.exit(2);
  }

  const useFileUrl = true;
  const { server, url } = useFileUrl ? { server: null, url: pathToFileURL(args.html).href } : await startStaticServer(args.html);
  const browser = await playwright.chromium.launch({
    executablePath: CHROMIUM_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });

  const allFindings = [];
  const runs = [];
  const pageErrors = [];
  const consoleErrors = [];

  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    page.__baseUrl = url;
    page.on("pageerror", (err) => pageErrors.push(String(err)));
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });

    await page.goto(`${url}#/`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(350);
    if (args.packZip) {
      await importPackZip(page, args.packZip);
    }

    for (const route of ["#/", "#/register", "#/media"]) {
      for (const vp of VIEWPORTS) {
        const res = await inspectViewport(page, vp, route);
        runs.push(res.metrics);
        allFindings.push(...res.findings);
      }
    }
    await context.close();
  } finally {
    await browser.close();
    if (server) server.close();
  }

  const blockingErrors = allFindings.filter((f) => f.severity === "ERROR").length;
  const verdict = blockingErrors === 0 ? "PASS" : "FAIL";
  const report = {
    schema: "tracker-dom-geometry-gate-v2",
    generated_at: new Date().toISOString(),
    engine: `playwright-core (${loadedFrom}) + ${CHROMIUM_PATH}`,
    html: args.html,
    pack_zip: args.packZip,
    verdict,
    summary: {
      runs_total: runs.length,
      blocking_errors: blockingErrors,
      page_errors: pageErrors.length,
      console_errors: consoleErrors.length,
      right_edge_checks: runs.reduce((acc, r) => acc + (r.right_edge_checked || 0), 0),
      right_edge_clips: runs.reduce((acc, r) => acc + (r.right_edge_clips || 0), 0),
    },
    runs,
    findings: allFindings,
    page_errors: pageErrors,
    console_errors: consoleErrors,
  };

  if (args.jsonOut) {
    fs.mkdirSync(path.dirname(args.jsonOut), { recursive: true });
    fs.writeFileSync(args.jsonOut, JSON.stringify(report, null, 2), "utf8");
  }

  console.log(`[${verdict}] runs=${runs.length} blocking_errors=${blockingErrors} right_edge_checks=${report.summary.right_edge_checks} right_edge_clips=${report.summary.right_edge_clips} page_errors=${pageErrors.length} console_errors=${consoleErrors.length}`);
  for (const f of allFindings) {
    console.log(`  [${f.rule_id}] ${f.viewport} ${f.route}: ${f.message}`);
  }
  process.exit(verdict === "PASS" ? 0 : 1);
}

main().catch((err) => {
  console.error(err);
  process.exit(2);
});
