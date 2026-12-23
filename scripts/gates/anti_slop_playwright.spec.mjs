#!/usr/bin/env node
/* anti_slop_playwright.spec.mjs - Computed-style DOM Anti-Slop Gate for Unified Tracker. */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DEFAULT_CONTRACT_PATH = resolve(__dirname, "tokens.contract.json");

export function loadContract(path = DEFAULT_CONTRACT_PATH) {
  return JSON.parse(readFileSync(path, "utf8"));
}

/**
 * Evaluates computed-style anti-slop assertions on the currently rendered `page`.
 * Returns { label, verdict: "PASS"|"FAIL", checks: [...], metrics: {...}, violations: [...] }.
 */
export async function runAntiSlopDomAudit(page, contract, label = "default") {
  const ceilings = contract.ceilings;
  const badEnums = contract.forbidden_dom_enums || [];
  const badSnakes = contract.forbidden_dom_snake_case || [];
  const badJargon = contract.forbidden_internal_jargon || [];

  const evalResult = await page.evaluate(
    ({ ceilings, badEnums, badSnakes, badJargon }) => {
      const parseRgb = (str) => {
        const m = String(str || "").match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)/i);
        if (!m) return null;
        return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a: m[4] === undefined ? 1 : Number(m[4]) };
      };
      const lum = ({ r, g, b }) => {
        const c = [r, g, b].map((v) => {
          const s = v / 255;
          return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
        });
        return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
      };
      const contrastRatio = (fg, bg) => {
        const l1 = lum(fg);
        const l2 = lum(bg);
        const hi = Math.max(l1, l2);
        const lo = Math.min(l1, l2);
        return (hi + 0.05) / (lo + 0.05);
      };
      const isVisible = (el) => {
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity) === 0) return false;
        const r = el.getBoundingClientRect();
        return r.width > 1 && r.height > 1;
      };
      const hasVisibleBorder = (cs) => {
        const w = Math.max(
          parseFloat(cs.borderTopWidth) || 0,
          parseFloat(cs.borderRightWidth) || 0,
          parseFloat(cs.borderBottomWidth) || 0,
          parseFloat(cs.borderLeftWidth) || 0
        );
        if (w < 0.75) return false;
        const c = parseRgb(cs.borderTopColor);
        return !c || c.a > 0.05;
      };
      const effectiveBg = (el) => {
        let cur = el;
        while (cur) {
          const bg = parseRgb(getComputedStyle(cur).backgroundColor);
          if (bg && bg.a >= 0.85) return bg;
          cur = cur.parentElement;
        }
        return { r: 255, g: 255, b: 255, a: 1 };
      };

      const allEls = Array.from(document.querySelectorAll("body *")).filter(isVisible);

      // 1. Border-box nesting depth
      let maxBorderDepth = 0;
      let deepestBorderSample = "";
      for (const el of allEls) {
        if (!hasVisibleBorder(getComputedStyle(el))) continue;
        let depth = 0;
        let cur = el;
        while (cur && cur !== document.body) {
          if (hasVisibleBorder(getComputedStyle(cur))) depth += 1;
          cur = cur.parentElement;
        }
        if (depth > maxBorderDepth) {
          maxBorderDepth = depth;
          deepestBorderSample = `${el.tagName.toLowerCase()}.${(el.className || "").toString().trim().split(/\s+/).slice(0, 2).join(".")}`;
        }
      }

      // 2. Bordered buttons inside [role="tablist"] (catches border-radius: 7px evasion!)
      const tablistBorderedButtons = Array.from(
        document.querySelectorAll('[role="tablist"] button, [role="tablist"] [role="tab"]')
      )
        .filter(isVisible)
        .filter((el) => {
          const cs = getComputedStyle(el);
          const all4 =
            parseFloat(cs.borderTopWidth) >= 1 &&
            parseFloat(cs.borderRightWidth) >= 1 &&
            parseFloat(cs.borderBottomWidth) >= 1 &&
            parseFloat(cs.borderLeftWidth) >= 1;
          const col = parseRgb(cs.borderTopColor);
          return all4 && (!col || col.a > 0.08);
        });

      // 3. Stacked bordered button clusters (>= 4 sibling bordered buttons in a row/container)
      let stackedClusters = 0;
      const clusterSamples = [];
      const containers = Array.from(document.querySelectorAll("div, nav, section, header, aside")).filter(isVisible);
      for (const c of containers) {
        const directBtns = Array.from(c.children).filter(
          (ch) => (ch.tagName === "BUTTON" || ch.getAttribute("role") === "tab") && isVisible(ch)
        );
        const borderedBtns = directBtns.filter((b) => {
          const cs = getComputedStyle(b);
          return parseFloat(cs.borderTopWidth) >= 1 && parseFloat(cs.borderBottomWidth) >= 1;
        });
        if (borderedBtns.length >= ceilings.bordered_button_cluster_threshold) {
          stackedClusters += 1;
          clusterSamples.push({
            container: `${c.tagName.toLowerCase()}.${(c.className || "").toString().trim().split(/\s+/).slice(0, 2).join(".")}`,
            count: borderedBtns.length,
            labels: borderedBtns.slice(0, 6).map((b) => (b.textContent || "").trim().slice(0, 24)),
          });
        }
      }

      // 4. Visible chip/pill/badge count per viewport (catches pill clouds at any radius >= 6px with full border)
      const visiblePills = allEls.filter((el) => {
        const cls = (el.className || "").toString();
        const isPillClass = /\b(bi-badge|bi-chip|pill|chip|bi-pop-pill|gc4-badge|mmp-role)\b/i.test(cls);
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        const pillRadius = parseFloat(cs.borderTopLeftRadius) >= Math.min(6, r.height / 2);
        const bordered = hasVisibleBorder(cs);
        return isPillClass || (el.tagName === "BUTTON" && bordered && pillRadius && r.height <= 34);
      });

      // 5. Semantic badge truth: green "Clean" / ok badge near non-zero shortfall count
      const semanticBadgeViolations = [];
      const bodyText = document.body.innerText || "";
      const shortfallMatch = bodyText.match(/SHORTFALLS?\s*[:\n]\s*(\d+)/i);
      const shortfallCount = shortfallMatch ? Number(shortfallMatch[1]) : 0;
      const cleanBadges = allEls.filter((el) => {
        const txt = (el.textContent || "").trim();
        const cls = (el.className || "").toString();
        return /^clean$/i.test(txt) && (/badge|ok|pill/i.test(cls) || hasVisibleBorder(getComputedStyle(el)));
      });
      if (shortfallCount > 0 && cleanBadges.length > 0) {
        semanticBadgeViolations.push({
          reason: `Found green 'Clean' badge (${cleanBadges.length}) alongside SHORTFALLS=${shortfallCount}`,
          badgeClasses: cleanBadges.map((b) => (b.className || "").toString()),
        });
      }

      // 6. Header & Storage status line height budgets
      const header = document.querySelector("header");
      const headerHeight = header && isVisible(header) ? Math.round(header.getBoundingClientRect().height) : 0;
      const storageEl = document.querySelector('[data-testid="storage-status-line"], [data-testid="storage-status"]');
      const storageHeight = storageEl && isVisible(storageEl) ? Math.round(storageEl.getBoundingClientRect().height) : 0;
      const storageText = storageEl ? (storageEl.innerText || "").trim() : "";

      // 7. Typography hierarchy & micro-text floor
      const fontSizes = allEls
        .filter((el) => (el.childNodes.length === 1 && el.childNodes[0].nodeType === 3 && el.childNodes[0].textContent.trim().length > 0))
        .map((el) => parseFloat(getComputedStyle(el).fontSize))
        .filter((n) => Number.isFinite(n) && n > 0);
      const minFontPx = fontSizes.length ? Math.min(...fontSizes) : 0;
      const h1 = document.querySelector("h1, h2");
      const headingPx = h1 && isVisible(h1) ? parseFloat(getComputedStyle(h1).fontSize) : 0;
      const bodyPx = parseFloat(getComputedStyle(document.body).fontSize) || 14;
      const headingRatio = bodyPx > 0 ? headingPx / bodyPx : 0;

      // 8. Contrast floor sampling (visible text buttons & badges)
      const lowContrastSamples = [];
      for (const el of visiblePills.slice(0, 30)) {
        const cs = getComputedStyle(el);
        const fg = parseRgb(cs.color);
        const bg = effectiveBg(el);
        if (fg && bg) {
          const ratio = contrastRatio(fg, bg);
          if (ratio < ceilings.ui_border_contrast_min_wcag_1411) {
            lowContrastSamples.push({
              text: (el.textContent || "").trim().slice(0, 24),
              ratio: Number(ratio.toFixed(2)),
            });
          }
        }
      }

      // 9. Raw enum, snake_case, and internal jargon in visible operator DOM
      const foundEnums = badEnums.filter((tok) => new RegExp(`\\b${tok}\\b`).test(bodyText));
      const foundSnakes = badSnakes.filter((tok) => bodyText.includes(tok));
      const foundJargon = badJargon.filter((tok) => bodyText.toLowerCase().includes(tok.toLowerCase()));

      // 10. Design token presence on :root
      const rootStyle = getComputedStyle(document.documentElement);
      const hasBiTokens = Boolean(rootStyle.getPropertyValue("--bi-border-strong").trim() || rootStyle.getPropertyValue("--bi-ink").trim());

      // 11. Horizontal overflow
      const overflowPx = Math.max(0, Math.round(document.documentElement.scrollWidth - window.innerWidth));

      // 12. Raw <ul> visible in operational views
      const rawUlVisible = Array.from(document.querySelectorAll("main ul"))
        .filter(isVisible)
        .filter((ul) => ul.querySelectorAll("li").length > 0).length;

      return {
        viewport: { width: window.innerWidth, height: window.innerHeight },
        metrics: {
          maxBorderDepth,
          deepestBorderSample,
          tablistBorderedButtonCount: tablistBorderedButtons.length,
          stackedClusters,
          clusterSamples,
          visiblePillCount: visiblePills.length,
          shortfallCount,
          cleanBadgeCount: cleanBadges.length,
          headerHeight,
          storageHeight,
          storageTextLen: storageText.length,
          minFontPx: Number(minFontPx.toFixed(2)),
          headingRatio: Number(headingRatio.toFixed(2)),
          lowContrastCount: lowContrastSamples.length,
          lowContrastSamples,
          foundEnums,
          foundSnakes,
          foundJargon,
          hasBiTokens,
          overflowPx,
          rawUlVisible,
          semanticBadgeViolations,
        },
      };
    },
    { ceilings, badEnums, badSnakes, badJargon }
  );

  const m = evalResult.metrics;
  const isMobile = evalResult.viewport.width <= 480;
  const checks = [
    {
      name: "border_box_nesting_depth",
      actual: m.maxBorderDepth,
      ceiling: ceilings.border_box_nesting_depth_max,
      pass: m.maxBorderDepth <= ceilings.border_box_nesting_depth_max,
      detail: m.deepestBorderSample,
    },
    {
      name: "tablist_bordered_buttons",
      actual: m.tablistBorderedButtonCount,
      ceiling: ceilings.tablist_bordered_buttons_max,
      pass: m.tablistBorderedButtonCount <= ceilings.tablist_bordered_buttons_max,
      detail: "Sub-tabs must be hairline underline tabs or true segmented controls, not bordered pills",
    },
    {
      name: "stacked_bordered_button_clusters",
      actual: m.stackedClusters,
      ceiling: ceilings.stacked_bordered_button_clusters_max,
      pass: m.stackedClusters <= ceilings.stacked_bordered_button_clusters_max,
      detail: JSON.stringify(m.clusterSamples),
    },
    {
      name: "visible_pills_chips_per_viewport",
      actual: m.visiblePillCount,
      ceiling: ceilings.visible_pills_chips_per_viewport_max,
      pass: m.visiblePillCount <= ceilings.visible_pills_chips_per_viewport_max,
    },
    {
      name: "semantic_badge_truth_live",
      actual: m.semanticBadgeViolations.length,
      ceiling: 0,
      pass: m.semanticBadgeViolations.length === 0,
      detail: JSON.stringify(m.semanticBadgeViolations),
    },
    {
      name: "raw_enum_leaks_dom",
      actual: m.foundEnums.length,
      ceiling: 0,
      pass: m.foundEnums.length === 0,
      detail: m.foundEnums.join(", "),
    },
    {
      name: "raw_snake_case_dom",
      actual: m.foundSnakes.length,
      ceiling: 0,
      pass: m.foundSnakes.length === 0,
      detail: m.foundSnakes.join(", "),
    },
    {
      name: "internal_jargon_dom",
      actual: m.foundJargon.length,
      ceiling: 0,
      pass: m.foundJargon.length === 0,
      detail: m.foundJargon.join(", "),
    },
    {
      name: "header_height_budget",
      actual: m.headerHeight,
      ceiling: isMobile ? 120 : ceilings.desktop_header_height_px_max,
      pass: m.headerHeight <= (isMobile ? 120 : ceilings.desktop_header_height_px_max),
    },
    {
      name: "storage_status_height_budget",
      actual: m.storageHeight,
      ceiling: ceilings.storage_status_line_height_px_max,
      pass: m.storageHeight <= ceilings.storage_status_line_height_px_max,
    },
    {
      name: "min_font_size_floor",
      actual: m.minFontPx,
      ceiling: `>=${ceilings.min_font_size_px}`,
      pass: m.minFontPx === 0 || m.minFontPx >= ceilings.min_font_size_px,
    },
    {
      name: "token_css_vars_loaded",
      actual: m.hasBiTokens,
      ceiling: true,
      pass: m.hasBiTokens === true,
    },
    {
      name: "raw_ul_visible_in_main",
      actual: m.rawUlVisible,
      ceiling: ceilings.raw_ul_in_operational_views_max,
      pass: m.rawUlVisible <= ceilings.raw_ul_in_operational_views_max,
    },
    {
      name: "low_contrast_chrome_count",
      actual: m.lowContrastCount,
      ceiling: 0,
      pass: m.lowContrastCount === 0,
      detail: JSON.stringify(m.lowContrastSamples),
    },
    {
      name: "horizontal_overflow_px",
      actual: m.overflowPx,
      ceiling: ceilings.mobile_390_horizontal_overflow_px_max,
      pass: m.overflowPx <= ceilings.mobile_390_horizontal_overflow_px_max,
    },
  ];

  return {
    label,
    viewport: evalResult.viewport,
    verdict: checks.every((c) => c.pass) ? "PASS" : "FAIL",
    passed: checks.filter((c) => c.pass).length,
    total: checks.length,
    checks,
    metrics: m,
  };
}

// Standalone CLI runner
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const target = args.find((a) => !a.startsWith("--"));
  const jsonIdx = args.indexOf("--json");
  const jsonOut = jsonIdx >= 0 ? args[jsonIdx + 1] : null;
  const chrIdx = args.indexOf("--chromium");
  const executablePath = chrIdx >= 0 ? args[chrIdx + 1] : [process.env.CHROMIUM_PATH, process.env.CHROME_PATH, "/usr/bin/chromium", "/usr/bin/chromium-browser"].filter(Boolean).find((p) => existsSync(p));

  if (!target) {
    console.error("Usage: node anti_slop_playwright.spec.mjs <url-or-html-path> [--chromium /usr/bin/chromium] [--json out.json]");
    process.exit(2);
  }

  let chromium;
  try {
    ({ chromium } = await import("playwright"));
  } catch {
    try {
      const { createRequire } = await import("node:module");
      ({ chromium } = createRequire(import.meta.url)("playwright-core"));
    } catch {
    console.error("Playwright npm package not found. Run `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install -D playwright@1.52.0`.");
    process.exit(2);
    }
  }

  const contract = loadContract();
  const url = /^https?:|^file:/.test(target) ? target : pathToFileURL(resolve(target)).href;
  const browser = await chromium.launch({ executablePath, headless: true, args: ["--no-sandbox", "--allow-file-access-from-files", "--disable-dev-shm-usage"] });
  const results = [];
  try {
    for (const vp of [
      { name: "desktop_1440x900", width: 1440, height: 900 },
      { name: "mobile_390x844", width: 390, height: 844 },
    ]) {
      const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 20000 });
      await page.waitForTimeout(800);
      const res = await runAntiSlopDomAudit(page, contract, vp.name);
      results.push(res);
      console.log(`=== [${vp.name}] ${res.verdict} (${res.passed}/${res.total}) ===`);
      for (const c of res.checks) {
        if (!c.pass) {
          console.log(`  [FAIL] ${c.name}: actual=${c.actual} ceiling=${c.ceiling} ${c.detail || ""}`);
        }
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }

  const overall = results.every((r) => r.verdict === "PASS") ? "PASS" : "FAIL";
  if (jsonOut) {
    writeFileSync(jsonOut, JSON.stringify({ overall, results }, null, 2));
    console.log(`Saved JSON -> ${jsonOut}`);
  }
  process.exit(overall === "PASS" ? 0 : 1);
}
