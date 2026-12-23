#!/usr/bin/env node
/**
 * appearance_probe_gate.mjs (RP-252)
 * Fast, deterministic, offline rendered-appearance pre-audit gate.
 * Adapts generic measurePaintedInvisible, measureTruncation, and parameterized
 * measureGeometry probes with zero pack-specific or route-specific hardcoding.
 *
 * Rules:
 *   APP-001  Painted-invisible text (contrast < 1.5:1 against composited background)
 *   APP-002  Element-level clipping/truncation (non-exempt clip-x/clip-y/clamp)
 *   APP-003  Interactive and text bounding-box overlap (non-exempt geomOvl/truncOvl)
 *   APP-004  Standalone touch target floor (< 23.5px on either axis)
 *
 * Non-blocking WARNs:
 *   APP-WARN-ELLIPSIS     Intentional ellipsis on header title (h1.bi-title)
 *   APP-WARN-NESTED-LINK  Nested [role="link"] inside an interactive ancestor
 *   APP-WARN-DESKTOP-44   24..43px controls at desktop width (>= 1024px)
 *
 * Exit codes:
 *   0  PASS
 *   1  FAIL (blocking defect detected)
 *   2  INFRA (missing playwright-core, chromium, HTML bundle, or pack zip)
 */
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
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
for (const cand of PW_CANDIDATES) {
  for (const loader of [cwdRequire, require]) {
    try {
      playwright = loader(cand);
      break;
    } catch {
      // try next
    }
  }
  if (playwright) break;
}
if (!playwright) {
  console.error("INFRA: Could not resolve playwright-core. Install playwright-core in workspace.");
  process.exit(2);
}

const CHROMIUM_PATH = process.env.CHROMIUM_PATH || "/usr/bin/chromium";
const VIEWPORTS = [
  { name: "desktop_1440x900", width: 1440, height: 900, isTouch: false },
  { name: "tablet_768x1024", width: 768, height: 1024, isTouch: true },
  { name: "mobile_390x844", width: 390, height: 844, isTouch: true },
  { name: "landscape_844x390", width: 844, height: 390, isTouch: true },
];

function parseArgs(argv) {
  const args = {
    html: null,
    packZip: null,
    jsonOut: null,
    routes: ["#/", "#/register", "#/media"],
    primarySelector: ".ui-btn-primary",
    allowEllipsisSelector: "h1.bi-title",
  };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--html" && argv[i + 1]) args.html = path.resolve(argv[++i]);
    else if (a === "--pack-zip" && argv[i + 1]) args.packZip = path.resolve(argv[++i]);
    else if (a === "--json-out" && argv[i + 1]) args.jsonOut = path.resolve(argv[++i]);
    else if (a === "--routes" && argv[i + 1]) args.routes = argv[++i].split(",").map((s) => s.trim()).filter(Boolean);
    else if (a === "--primary-selector" && argv[i + 1]) args.primarySelector = argv[++i];
    else if (a === "--allow-ellipsis" && argv[i + 1]) args.allowEllipsisSelector = argv[++i];
  }
  return args;
}

async function importPackZip(page, packZipPath) {
  if (!packZipPath || !fs.existsSync(packZipPath)) return false;
  let input = page.locator("input[type='file']").first();
  if ((await input.count()) === 0) {
    const packsBtn = page.getByRole("button", { name: /Packs/i }).first();
    if ((await packsBtn.count()) > 0) {
      await packsBtn.click();
      await page.waitForTimeout(200);
    }
  }
  input = page.locator("input[type='file']").first();
  if ((await input.count()) > 0) {
    await input.setInputFiles(packZipPath);
    await page.waitForTimeout(700);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(150);
    const scrim = page.locator(".bi-drawer-scrim").first();
    if ((await scrim.count()) > 0 && (await scrim.isVisible())) {
      await scrim.click({ force: true });
      await page.waitForTimeout(150);
    }
    return true;
  }
  return false;
}

async function runProbesOnPage(page, config) {
  return page.evaluate((cfg) => {
    // --- 1. measurePaintedInvisible ---
    const parseColor = (s) => {
      const m = /rgba?\(([^)]+)\)/.exec(s || "");
      if (!m || !m[1]) return null;
      const parts = m[1].split(",").map((x) => Number.parseFloat(x));
      return {
        r: parts[0] ?? 0,
        g: parts[1] ?? 0,
        b: parts[2] ?? 0,
        a: parts.length > 3 ? (parts[3] ?? 1) : 1,
      };
    };
    const channel = (c) => {
      const v = c / 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    };
    const luminance = (c) => 0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b);
    const over = (fg, bg) => ({
      r: fg.r * fg.a + bg.r * (1 - fg.a),
      g: fg.g * fg.a + bg.g * (1 - fg.a),
      b: fg.b * fg.a + bg.b * (1 - fg.a),
      a: 1,
    });
    const ratioOf = (el) => {
      const layers = [];
      let node = el;
      while (node) {
        const bg = parseColor(getComputedStyle(node).backgroundColor);
        if (bg && bg.a > 0) {
          layers.push(bg);
          if (bg.a >= 0.999) break;
        }
        node = node.parentElement;
      }
      let background = { r: 255, g: 255, b: 255, a: 1 };
      for (let i = layers.length - 1; i >= 0; i--) {
        background = over(layers[i], background);
      }
      const fg = parseColor(getComputedStyle(el).color);
      if (!fg) return null;
      const l1 = luminance(over(fg, background));
      const l2 = luminance(background);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    };
    const hiddenByTechnique = (el) => {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return true;
      if (Number.parseFloat(cs.opacity || "1") === 0) return true;
      if ((cs.clipPath || "").includes("inset(50%")) return true;
      return false;
    };
    const isEffectivelyHidden = (el) => {
      let cur = el;
      while (cur) {
        if (cur.getAttribute && cur.getAttribute("aria-hidden") === "true") return true;
        if (hiddenByTechnique(cur)) return true;
        cur = cur.parentElement;
      }
      return false;
    };

    const norm = (s) => (s || "").replace(/\s+/g, " ").trim();
    const describeEl = (el) => {
      const cls = (el.getAttribute("class") || "").trim().split(/\s+/).filter(Boolean).slice(0, 2).join(".");
      return cls ? `${el.tagName.toLowerCase()}.${cls}` : el.tagName.toLowerCase();
    };
    const describeCtrl = (el) => {
      const text = norm(el.textContent || "").slice(0, 40);
      const label = el.getAttribute("aria-label") || text;
      return `${el.tagName.toLowerCase()} "${label}"`;
    };
    const isVisible = (el) => {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      if (Number.parseFloat(cs.opacity || "1") === 0) return false;
      if ((cs.clipPath || "").includes("inset(50%")) return false;
      const r = el.getBoundingClientRect();
      return r.width >= 2 && r.height >= 2;
    };
    const isChrome = (el) => {
      let cur = el;
      while (cur) {
        const pos = getComputedStyle(cur).position;
        if (pos === "fixed" || pos === "sticky") return true;
        cur = cur.parentElement;
      }
      return false;
    };
    const hasDirectText = (el) =>
      Array.from(el.childNodes).some((n) => n.nodeType === 3 && (n.textContent || "").trim().length > 0);
    const intersectArea = (a, b) => {
      const x = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      return x > 1 && y > 1 ? x * y : 0;
    };

    const paintedInvisible = [];
    for (const el of document.body.querySelectorAll("*")) {
      if (el.namespaceURI && el.namespaceURI.includes("svg")) continue;
      if (!hasDirectText(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      if (isEffectivelyHidden(el)) continue;
      const ratio = ratioOf(el);
      if (ratio !== null && ratio < 1.5) {
        const ownText = Array.from(el.childNodes)
          .filter((n) => n.nodeType === 3)
          .map((n) => n.textContent || "")
          .join("")
          .trim();
        paintedInvisible.push({
          element: describeEl(el),
          text: ownText.slice(0, 40),
          ratio: Math.round(ratio * 100) / 100,
          width: Math.round(r.width),
          height: Math.round(r.height),
        });
      }
    }

    // --- 2. measureTruncation ---
    const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "TEMPLATE", "NOSCRIPT", "INPUT", "SELECT", "TEXTAREA", "OPTION"]);
    const INTERACTIVE = "a[href], button, input, select, textarea, summary, [role='button'], [role='link']";
    const flaggedClips = [];
    const carriers = [];
    for (const el of document.querySelectorAll("*")) {
      if (SKIP_TAGS.has(el.tagName)) continue;
      if (el.namespaceURI && el.namespaceURI.includes("svg")) continue;
      if (el.closest('[aria-hidden="true"]')) continue;
      if (!isVisible(el)) continue;
      const cs = getComputedStyle(el);
      const direct = hasDirectText(el);
      if (direct) carriers.push(el);
      const clipsX = cs.overflowX === "hidden" || cs.overflowX === "clip";
      const clipsY = cs.overflowY === "hidden" || cs.overflowY === "clip";
      const clamp = cs.getPropertyValue("-webkit-line-clamp");
      const hasText = direct || (el.textContent || "").trim().length > 0;
      if (!hasText) continue;
      if (!direct && !clipsX && !clipsY) continue;
      let kind = null;
      if (cs.textOverflow === "ellipsis" && clipsX && el.scrollWidth > el.clientWidth + 1) {
        kind = "ellipsis";
      } else if (clamp !== "" && clamp !== "none" && el.scrollHeight > el.clientHeight + 1) {
        kind = "clamp";
      } else if (clipsX && el.scrollWidth > el.clientWidth + 1) {
        kind = "clip-x";
      } else if (clipsY && el.scrollHeight > el.clientHeight + 1) {
        kind = "clip-y";
      }
      if (kind) flaggedClips.push({ el, kind });
    }
    const preciseClips = flaggedClips.filter(
      (f) => !flaggedClips.some((g) => g !== f && f.el.contains(g.el) && norm(g.el.textContent) === norm(f.el.textContent))
    );
    const clips = [];
    const clipWarnings = [];
    for (const f of preciseClips) {
      const rec = {
        element: describeEl(f.el),
        kind: f.kind,
        text: norm(f.el.textContent).slice(0, 80),
        scrollWidth: f.el.scrollWidth,
        clientWidth: f.el.clientWidth,
        scrollHeight: f.el.scrollHeight,
        clientHeight: f.el.clientHeight,
      };
      const isAllowedEllipsis =
        f.kind === "ellipsis" &&
        cfg.allowEllipsisSelector &&
        f.el.matches(cfg.allowEllipsisSelector) &&
        f.el.scrollHeight <= f.el.clientHeight + 1;
      if (isAllowedEllipsis) {
        clipWarnings.push(rec);
      } else {
        clips.push(rec);
      }
    }

    const truncOverlaps = [];
    const seenOv = new Set();
    const pushOv = (a, b, area) => {
      const key = `${describeEl(a)}|${norm(a.textContent).slice(0, 40)}|${describeEl(b)}|${norm(b.textContent).slice(0, 40)}`;
      if (seenOv.has(key)) return;
      seenOv.add(key);
      truncOverlaps.push({
        a: `${describeEl(a)} "${norm(a.textContent).slice(0, 40)}"`,
        b: `${describeEl(b)} "${norm(b.textContent).slice(0, 40)}"`,
        area: Math.round(area),
      });
    };
    const byParent = new Map();
    for (const el of carriers) {
      const p = el.parentElement;
      if (!p) continue;
      if (!byParent.has(p)) byParent.set(p, []);
      byParent.get(p).push(el);
    }
    for (const grp of byParent.values()) {
      for (let i = 0; i < grp.length; i++) {
        for (let j = i + 1; j < grp.length; j++) {
          const a = grp[i];
          const b = grp[j];
          if (a.contains(b) || b.contains(a)) continue;
          const area = intersectArea(a.getBoundingClientRect(), b.getBoundingClientRect());
          if (area >= 4) pushOv(a, b, area);
        }
      }
    }
    const interactivesAll = Array.from(document.querySelectorAll(INTERACTIVE)).filter(
      (el) => !el.disabled && !el.closest('[aria-hidden="true"]') && isVisible(el)
    );
    for (const t of carriers) {
      if (isChrome(t)) continue;
      const tRect = t.getBoundingClientRect();
      for (const other of interactivesAll) {
        if (other === t || other.contains(t) || t.contains(other)) continue;
        if (isChrome(other)) continue;
        const area = intersectArea(tRect, other.getBoundingClientRect());
        if (area >= 4) pushOv(t, other, area);
        if (truncOverlaps.length >= 24) break;
      }
      if (truncOverlaps.length >= 24) break;
    }

    // --- 3. measureGeometry (parameterized) ---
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
    const isNestedLink = (el) => {
      if (el.getAttribute("role") !== "link") return false;
      return Boolean(el.parentElement && el.parentElement.closest(INTERACTIVE));
    };

    const smallTargets = [];
    const nestedWarnings = [];
    const desktopSub44Warnings = [];
    for (const el of interactivesAll) {
      const box = targetBox(el);
      if (box.width < 23.5 || box.height < 23.5) {
        if (isNestedLink(el)) {
          nestedWarnings.push({
            element: describeCtrl(el),
            width: Math.round(box.width),
            height: Math.round(box.height),
          });
        } else {
          smallTargets.push({
            element: describeCtrl(el),
            width: Math.round(box.width),
            height: Math.round(box.height),
          });
        }
      } else if (!cfg.isTouch && (box.width < 43.5 || box.height < 43.5)) {
        desktopSub44Warnings.push({
          element: describeCtrl(el),
          width: Math.round(box.width),
          height: Math.round(box.height),
        });
      }
    }

    const geomOverlaps = [];
    const solids = interactivesAll.filter((el) => !isChrome(el)).slice(0, 400);
    const boxes = solids.map((el) => ({ el, rect: el.getBoundingClientRect() }));
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i];
        const b = boxes[j];
        if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
        const x = Math.min(a.rect.right, b.rect.right) - Math.max(a.rect.left, b.rect.left);
        const y = Math.min(a.rect.bottom, b.rect.bottom) - Math.max(a.rect.top, b.rect.top);
        if (x > 3 && y > 3) {
          geomOverlaps.push({ a: describeCtrl(a.el), b: describeCtrl(b.el), area: Math.round(x * y) });
          if (geomOverlaps.length >= 12) break;
        }
      }
      if (geomOverlaps.length >= 12) break;
    }

    const overflowX = Math.max(0, document.documentElement.scrollWidth - window.innerWidth);
    return {
      overflowX,
      paintedInvisible,
      clips,
      clipWarnings,
      truncOverlaps,
      smallTargets,
      nestedWarnings,
      desktopSub44Count: desktopSub44Warnings.length,
      geomOverlaps,
    };
  }, config);
}

async function main() {
  const args = parseArgs(process.argv);
  if (!args.html || !fs.existsSync(args.html) || !args.packZip || !fs.existsSync(args.packZip)) {
    console.error("INFRA: Usage: node appearance_probe_gate.mjs --html <tracker-app.html> --pack-zip <pack.zip> [--json-out <out.json>]");
    process.exit(2);
  }
  if (!fs.existsSync(CHROMIUM_PATH)) {
    console.error(`INFRA: Chromium binary not found at ${CHROMIUM_PATH}`);
    process.exit(2);
  }

  const baseUrl = pathToFileURL(args.html).href;
  const browser = await playwright.chromium.launch({
    executablePath: CHROMIUM_PATH,
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });

  const t0 = Date.now();
  const runs = [];
  const findings = [];
  const warnings = [];
  try {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    // Strictly offline: abort any non-local network request
    await page.route("**/*", (route) => {
      const u = route.request().url();
      if (u.startsWith("file://") || u.startsWith("data:") || u.startsWith("blob:") || u.startsWith("about:")) {
        return route.continue();
      }
      return route.abort();
    });

    await page.goto(`${baseUrl}#/`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(250);
    const imported = await importPackZip(page, args.packZip);
    if (!imported) {
      console.error("INFRA: Failed to import pack zip into bundle.");
      process.exit(2);
    }

    for (const r of args.routes) {
      for (const vp of VIEWPORTS) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await page.goto(`${baseUrl}${r}`, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.evaluate(() => new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res))));
        await page.waitForTimeout(180);
        const res = await runProbesOnPage(page, {
          isTouch: vp.isTouch,
          primarySelector: args.primarySelector,
          allowEllipsisSelector: args.allowEllipsisSelector,
        });
        runs.push({
          route: r,
          viewport: vp.name,
          overflowX: res.overflowX,
          paintedInvisible: res.paintedInvisible.length,
          clips: res.clips.length,
          clipWarnings: res.clipWarnings.length,
          truncOverlaps: res.truncOverlaps.length,
          geomOverlaps: res.geomOverlaps.length,
          smallTargets: res.smallTargets.length,
          nestedWarnings: res.nestedWarnings.length,
          desktopSub44Count: res.desktopSub44Count,
        });
        for (const pi of res.paintedInvisible) {
          findings.push({ rule_id: "APP-001", route: r, viewport: vp.name, detail: pi });
        }
        for (const cl of res.clips) {
          findings.push({ rule_id: "APP-002", route: r, viewport: vp.name, detail: cl });
        }
        for (const ov of res.truncOverlaps) {
          findings.push({ rule_id: "APP-003", kind: "trunc-overlap", route: r, viewport: vp.name, detail: ov });
        }
        for (const ov of res.geomOverlaps) {
          findings.push({ rule_id: "APP-003", kind: "geom-overlap", route: r, viewport: vp.name, detail: ov });
        }
        for (const st of res.smallTargets) {
          findings.push({ rule_id: "APP-004", route: r, viewport: vp.name, detail: st });
        }
        for (const cw of res.clipWarnings) {
          warnings.push({ rule_id: "APP-WARN-ELLIPSIS", route: r, viewport: vp.name, detail: cw });
        }
        for (const nw of res.nestedWarnings) {
          warnings.push({ rule_id: "APP-WARN-NESTED-LINK", route: r, viewport: vp.name, detail: nw });
        }
        if (res.desktopSub44Count > 0) {
          warnings.push({ rule_id: "APP-WARN-DESKTOP-44", route: r, viewport: vp.name, count: res.desktopSub44Count });
        }
      }
    }
    await context.close();
  } finally {
    await browser.close();
  }

  const elapsedMs = Date.now() - t0;
  const totals = {
    paintedInvisible: runs.reduce((s, x) => s + x.paintedInvisible, 0),
    clips: runs.reduce((s, x) => s + x.clips, 0),
    truncOverlaps: runs.reduce((s, x) => s + x.truncOverlaps, 0),
    geomOverlaps: runs.reduce((s, x) => s + x.geomOverlaps, 0),
    smallTargets: runs.reduce((s, x) => s + x.smallTargets, 0),
    overflowX: runs.reduce((s, x) => s + x.overflowX, 0),
    warnings: warnings.length,
    blockingFindings: findings.length,
  };
  const status = findings.length === 0 ? "PASS" : "FAIL";
  const report = {
    schema: "appearance-probe-gate-v1",
    rule_ref: "RP-252",
    status,
    elapsed_ms: elapsedMs,
    html: path.basename(args.html),
    pack: path.basename(args.packZip),
    totals,
    runs,
    findings,
    warnings,
  };
  if (args.jsonOut) {
    fs.mkdirSync(path.dirname(args.jsonOut), { recursive: true });
    fs.writeFileSync(args.jsonOut, JSON.stringify(report, null, 2));
  }
  console.log(`appearance_probe_gate: ${status} (${elapsedMs}ms) painted=${totals.paintedInvisible} clips=${totals.clips} truncOvl=${totals.truncOverlaps} geomOvl=${totals.geomOverlaps} smallTargets=${totals.smallTargets} overflowX=${totals.overflowX} warnings=${totals.warnings}`);
  process.exit(status === "PASS" ? 0 : 1);
}

main().catch((err) => {
  console.error("INFRA:", err && err.stack ? err.stack : String(err));
  process.exit(2);
});
