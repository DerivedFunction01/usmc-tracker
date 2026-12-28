#!/usr/bin/env node
/**
 * Surface-form gate: the Playwright leg whole (MAKING-PLAN §2.4's
 * rendered form, the census the standing face stands under).
 *
 * The leg drives the built hosted form in a real browser, in both
 * pack states the contract names, at phone (390) and desktop (1440)
 * widths, over every destination the shell serves, and grades each
 * capture under the owner's presumption (2026-12-26): every
 * automated capture is presumed to contain a defect; the grader's
 * act is to find it; a capture set that finds nothing is itself a
 * suspect result. The presumption stands in the leg's verdict form,
 * not in its prose: every surface cell must produce its measure
 * table (the controls read, with their forms), a cell that measures
 * nothing is recorded UNEXERCISED and fails the leg, and the leg
 * passes only when every cell stands measured and clean.
 *
 * What the census reads from each capture (computed style and
 * geometry of every visible, enabled control, from the loaded
 * face — never from source):
 *   - chip-form acts: a labelled button carrying a visible rest
 *     border at a computed font size below the kit's floor (11px,
 *     the smallest sanctioned labelled form: .ui-btn-compact at
 *     11px in src/ui/primitives.css) — the mini/chip form (the
 *     viewer's .amv-mini-btn tool buttons at 10.5px in
 *     src/ui/media.css are the named specimen);
 *   - row-act form: a labelled button carrying a visible rest
 *     border standing as its row's sole action (the packs drawer's
 *     Switch buttons are the named specimen; the corpus bar is
 *     that row actions demote to the quiet form);
 *   - pagination form: inside a pagination bar, any interactive
 *     element carrying a visible rest border, and any height
 *     disagreement among the bar's interactive elements — the bar
 *     stands unified and borderless (the owner's 2026-12-26
 *     ruling; Google's pager is the named external reference, and
 *     the corpus's data-grid footer form — bare range text with
 *     chevrons — is the same shape);
 *   - group form mixture: inside a segmented group, sibling acts
 *     disagreeing in border visibility or height;
 *   - dead-for-subject controls (Models surface): a segmented
 *     group's options are each activated and the subject stage's
 *     rendered pixels compared; a group whose every option renders
 *     the identical stage for the open subject is dead for that
 *     subject (the M-31 configuration control standing on every
 *     asset is the named specimen).
 *
 * The leg carries its capability test in the §2.4 form: --self-check
 * drives two seeded fixture pages, one carrying each defect class
 * and one clean, and the leg must convict the first whole and pass
 * the second whole.
 *
 * Usage:
 *   node scripts/gates/e2e/playwright_surface_form_gate.mjs \
 *     [--root <tree>] [--out <dir>] [--states motor-t,common,eaf] \
 *     [--widths 390,1440] [--surfaces register,inspect] [--drawer] \
 *     [--skip-dead] [--self-check]
 * The tree must carry dist-hosted/ and server/dist/ (build,
 * build:hosted, build:server). Exit 0 only on a whole clean pass.
 */
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createServer, request as httpRequest } from "node:http";
import { createReadStream, statSync } from "node:fs";
import { dirname, extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";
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
    const a = argv[i];
    if (a === "--self-check") args.selfCheck = true;
    else if (a === "--drawer") args.drawer = true;
    else if (a === "--skip-dead") args.skipDead = true;
    else if (a.startsWith("--") && i + 1 < argv.length) args[a.slice(2)] = argv[++i];
  }
}
const ROOT = resolve(args.root ?? join(HERE, "..", "..", ".."));
const OUT = resolve(args.out ?? join(ROOT, "evidence", "surface-form-out"));
const STATES = (args.states ?? "motor-t,common").split(",").map((s) => s.trim()).filter(Boolean);
const WIDTHS = (args.widths ?? "390,1440").split(",").map((s) => Number(s.trim())).filter(Boolean);
const ONLY_SURFACES = args.surfaces ? args.surfaces.split(",").map((s) => s.trim()).filter(Boolean) : null;
const SUBJECTS = args.subjects ? args.subjects.split(",").map((s) => s.trim()).filter(Boolean) : null;

const PACK_ROWS = {
  "motor-t": "Motor Transport / HMMWV Fleet Showcase",
  common: "Common Shop and Kit Library",
  eaf: "EAF Tracker",
  "generic-structures": "Generic Facility Structures",
};

// ---------- the form census (runs in the page) ----------

function formCensusInPage(scopeSelector) {
  const rootEl = scopeSelector ? document.querySelector(scopeSelector) : document;
  if (!rootEl) return { controls: [], paginations: [], groups: [], scopeMissing: true };
  const vis = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || cs.opacity === "0") return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const label = (el) => (el.getAttribute("aria-label") || el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60);
  const borderVisible = (cs) => ["Top", "Right", "Bottom", "Left"].some((s) => {
    const w = parseFloat(cs["border" + s + "Width"]) || 0;
    const st = cs["border" + s + "Style"];
    const col = cs["border" + s + "Color"] || "";
    if (w <= 0 || st === "none" || st === "hidden") return false;
    if (col === "transparent") return false;
    const m = /rgba?\(([^)]*)\)/.exec(col);
    if (m) {
      const parts = m[1].split(/[ ,/]+/).filter(Boolean);
      if (parts.length === 4 && parseFloat(parts[3]) === 0) return false;
    }
    return true;
  });
  const inPagination = (el) => !!el.closest("nav.ui-pagination, [aria-label='Pagination'], nav[class*='pagination' i]");
  const rowContext = (el) => {
    let node = el.parentElement;
    for (let d = 0; node && d < 6; d++, node = node.parentElement) {
      const ctrls = node.querySelectorAll("button, [role='button'], select, input, a[href]");
      if (ctrls.length === 1 && ctrls[0] === el) {
        const own = (el.textContent || "").trim();
        const all = (node.innerText || "").replace(/\s+/g, " ").trim();
        if (all.length > own.length + 2) return true;
      }
    }
    return false;
  };
  const controls = [];
  for (const el of rootEl.querySelectorAll("button, [role='button'], select, input, a[href], [role='tab']")) {
    if (el.disabled || !vis(el)) continue;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    controls.push({
      tag: el.tagName.toLowerCase(),
      label: label(el),
      bordered: borderVisible(cs),
      fontSize: parseFloat(cs.fontSize) || 0,
      height: Math.round(r.height * 10) / 10,
      paddingV: (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0),
      inPagination: inPagination(el),
      inRow: el.tagName === "BUTTON" ? rowContext(el) : false,
    });
  }
  const paginations = [];
  for (const nav of rootEl.querySelectorAll("nav.ui-pagination, [aria-label='Pagination'], nav[class*='pagination' i]")) {
    if (!vis(nav)) continue;
    const kids = [];
    for (const el of nav.querySelectorAll("button, [role='button'], select, input, a[href]")) {
      if (el.disabled || !vis(el)) continue;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      kids.push({ label: label(el), bordered: borderVisible(cs), height: Math.round(r.height * 10) / 10 });
    }
    paginations.push({ label: label(nav) || "Pagination", kids });
  }
  const groups = [];
  for (const g of rootEl.querySelectorAll("[role='group']")) {
    if (!vis(g)) continue;
    const opts = [];
    for (const el of g.querySelectorAll("button, [role='button']")) {
      if (el.disabled || !vis(el)) continue;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      opts.push({ label: label(el), bordered: borderVisible(cs), height: Math.round(r.height * 10) / 10, fontSize: parseFloat(cs.fontSize) || 0 });
    }
    if (opts.length >= 2) groups.push({ label: g.getAttribute("aria-label") || "", opts });
  }
  return { controls, paginations, groups, scopeMissing: false };
}

// ---------- convictions over one census ----------

export function convictCensus(census, cellName) {
  const out = [];
  const push = (rule, detail) => out.push({ cell: cellName, rule, detail });
  for (const c of census.controls) {
    if (c.tag === "button" && c.label && c.bordered && c.fontSize > 0 && c.fontSize < 11) {
      push("CHIP-FORM", `button "${c.label}" carries a visible rest border at ${c.fontSize}px text (below the kit's 11px floor: the smallest sanctioned labelled form is .ui-btn-compact at 11px)`);
    }
    if (c.tag === "button" && c.label && c.bordered && c.inRow) {
      push("ROW-ACT-FORM", `button "${c.label}" carries a visible rest border standing as its row's sole action`);
    }
  }
  for (const p of census.paginations) {
    for (const k of p.kids) {
      if (k.bordered) push("PAGINATION-BORDER", `pagination "${p.label}": act "${k.label}" carries a visible rest border; the bar stands borderless`);
    }
    const hs = [...new Set(p.kids.map((k) => k.height))];
    if (hs.length > 1) push("PAGINATION-UNITY", `pagination "${p.label}": its acts stand at heights ${hs.join(", ")}; the bar stands unified`);
  }
  for (const g of census.groups) {
    const borders = new Set(g.opts.map((o) => o.bordered));
    const hs = new Set(g.opts.map((o) => o.height));
    if (borders.size > 1 || hs.size > 1) {
      push("GROUP-FORM-MIX", `group "${g.label}": sibling acts disagree in form (bordered: ${g.opts.map((o) => `${o.label}=${o.bordered ? "y" : "n"}`).join(", ")}; heights: ${g.opts.map((o) => o.height).join(", ")})`);
    }
  }
  return out;
}

// ---------- serve the hosted form ----------

const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml",
  ".webp": "image/webp", ".ico": "image/x-icon", ".zip": "application/zip",
  ".woff": "font/woff", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".obj": "text/plain; charset=utf-8",
};

function freePort() {
  return new Promise((res, rej) => {
    const s = createServer();
    s.listen(0, "127.0.0.1", () => { const p = s.address().port; s.close(() => res(p)); });
    s.on("error", rej);
  });
}

async function startStack(root) {
  const apiPort = await freePort();
  const frontPort = await freePort();
  const statePath = join(OUT, "state-store.json");
  const api = spawn("node", [join(root, "server", "dist", "server", "src", "index.js")], {
    env: {
      ...process.env,
      PORT: String(apiPort),
      STATE_STORE_PATH: statePath,
      CARRIAGE_PACK_IDS: "motor-t,common,eaf,generic-structures",
    },
    stdio: ["ignore", "ignore", "pipe"],
  });
  let apiErr = "";
  api.stderr.on("data", (d) => { apiErr += d; });
  const front = createServer((req, res) => {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    if (url.pathname.startsWith("/api/")) {
      const up = httpRequest(
        { host: "127.0.0.1", port: apiPort, path: req.url, method: req.method, headers: req.headers },
        (upstream) => { res.writeHead(upstream.statusCode || 502, upstream.headers); upstream.pipe(res); },
      );
      up.on("error", () => { res.writeHead(502); res.end("api down"); });
      req.pipe(up);
      return;
    }
    const rel = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, "");
    let filePath = join(root, "dist-hosted", rel);
    if (!filePath.startsWith(join(root, "dist-hosted")) || !existsSync(filePath) || statSync(filePath).isDirectory()) {
      filePath = join(root, "dist-hosted", "tracker-app.html");
    }
    res.writeHead(200, { "content-type": TYPES[extname(filePath).toLowerCase()] || "application/octet-stream" });
    createReadStream(filePath).pipe(res);
  });
  await new Promise((res) => front.listen(frontPort, "127.0.0.1", res));
  // Wait for the API health face.
  const deadline = Date.now() + 60000;
  for (;;) {
    try {
      const r = await fetch(`http://127.0.0.1:${apiPort}/api/health`);
      if (r.ok) break;
    } catch { /* not up yet */ }
    if (Date.now() > deadline) throw new Error(`API did not come up: ${apiErr.slice(0, 400)}`);
    await new Promise((r) => setTimeout(r, 500));
  }
  return { api, front, url: `http://127.0.0.1:${frontPort}/tracker-app.html` };
}

async function launchBrowser() {
  // The full chromium binary first: the headless shell crashes under
  // this app's load (the standing drives' measured ground); the
  // full binary is the census apparatus's form.
  const LAUNCH_ARGS = ["--no-sandbox", "--disable-dev-shm-usage", "--renderer-process-limit=2", "--js-flags=--max-old-space-size=1024"];
  const cache = join(process.env.HOME || "/home/hatch", ".cache", "ms-playwright");
  const candidates = [];
  if (existsSync(cache)) {
    for (const d of readdirSync(cache).sort().reverse()) {
      for (const sub of ["chrome-linux64/chrome", "chrome-linux/chrome"]) {
        const p = join(cache, d, sub);
        if (existsSync(p)) candidates.push(p);
      }
    }
  }
  for (const executablePath of candidates) {
    try { return await chromium.launch({ executablePath, args: LAUNCH_ARGS }); } catch { /* next */ }
  }
  return chromium.launch({ args: LAUNCH_ARGS });
}

// ---------- drive acts ----------

async function mountPack(page, packId) {
  if (!PACK_ROWS[packId]) throw new Error(`unknown pack ${packId}`);
  const pillReads = () => page.evaluate(
    (id) => (document.querySelector('[data-testid="pack-status-pill"]')?.textContent || "").includes(id),
    packId,
  ).catch(() => false);
  // Boot settle: the face auto-mounts its default pack in the
  // background (measured at ~20s on this host) while the pill
  // still reads "No pack mounted"; a mount act taken before the
  // settle races that mount (the union critic's drive convicted
  // the same race in its finder). Poll the pill for up to 30s and
  // return the moment it names the target pack; a non-default
  // target takes the drawer route below.
  for (let i = 0; i < 30; i++) {
    if (await pillReads()) return;
    await page.waitForTimeout(1000);
  }
  if (await pillReads()) return;
  await page.evaluate(() => {
    // The header Packs button is retired on the consolidated shell;
    // the identity line's pack chip is the drawer's open.
    const b = document.querySelector('[data-testid="pack-status-pill"]');
    if (b) b.click();
  });
  // The row is found inside the drawer's own table body, by the
  // pack's display name in the row's name cell — never on a
  // name-matched wrapper element (a wrapper's first Switch
  // belongs to another pack: the finder form the union critic's
  // drive convicted and cured on this same face), and never by
  // the ID cell (the phone form drops the ID column from the
  // DOM). Poll for the row (up to 45s): the drawer's population
  // loads asynchronously.
  const rowReady = await page.waitForFunction((name) => {
    for (const t of document.querySelectorAll(".ui-overlay-drawer table")) {
      for (const tr of t.querySelectorAll("tbody tr")) {
        const first = (tr.querySelector("td")?.textContent || "").trim();
        if (first.startsWith(name)) return true;
      }
    }
    return false;
  }, PACK_ROWS[packId], { timeout: 45000 }).then(() => true).catch(() => false);
  if (!rowReady) {
    const dump = await page.evaluate(() => document.querySelector(".ui-overlay-drawer")?.innerText || "(no drawer)").catch(() => "(no drawer)");
    writeFileSync(join(OUT, `mount-fail-${packId}.txt`), dump.slice(0, 2000));
    await page.screenshot({ path: join(OUT, `mount-fail-${packId}.png`), timeout: 10000 }).catch(() => {});
    throw new Error(`no mount act for pack ${packId} in the packs drawer (drawer text dumped)`);
  }
  const acted = await page.evaluate((name) => {
    for (const t of document.querySelectorAll(".ui-overlay-drawer table")) {
      for (const tr of t.querySelectorAll("tbody tr")) {
        const first = (tr.querySelector("td")?.textContent || "").trim();
        if (!first.startsWith(name)) continue;
        const btn = [...tr.querySelectorAll("button")].find((b) => (b.textContent || "").trim() === "Switch");
        if (btn) { btn.click(); return "switch"; }
        tr.click();
        return "row";
      }
    }
    return null;
  }, PACK_ROWS[packId]);
  if (!acted) {
    await page.screenshot({ path: join(OUT, `mount-fail-${packId}.png`), timeout: 10000 }).catch(() => {});
    throw new Error(`no mount act for pack ${packId} in the packs drawer`);
  }
  const ok = await page.waitForFunction(
    (pill) => (document.querySelector('[data-testid="pack-status-pill"]')?.textContent || "").includes(pill),
    packId, { timeout: 90000 },
  ).then(() => true).catch(() => false);
  await page.keyboard.press("Escape").catch(() => {});
  await page.waitForTimeout(600);
  if (!ok) throw new Error(`pack ${packId} did not mount (pill never read ${packId})`);
}

async function censusCell(page, surface, scopeSelector) {
  // Settle before measuring: a fixed-beat read under this host's
  // load reads the pre-render face (shell controls only) as the
  // surface. Poll until the control count is stable across two
  // reads, capped. (A text-length term never stabilizes on this
  // face — live status text keeps it moving — and cost minutes
  // per cell; the count is the render's shape for this census.)
  let prev = -1;
  let last = null;
  for (let i = 0; i < 14; i++) {
    await page.waitForTimeout(700);
    last = await page.evaluate(formCensusInPage, scopeSelector ?? null);
    if (last.controls.length === prev) return last;
    prev = last.controls.length;
  }
  return last;
}

async function stageHash(page) {
  // The stage is the viewer's wrap region, not its canvas: the
  // 2D mode renders ortho SVGs and the canvas leaves the DOM, so
  // a canvas-keyed hash reads a working mode switch as a dead
  // control (convicted by probe on this face, 2026-12-26: the
  // region hash changed across 3D/2D while the canvas hash went
  // null). The wrap's pixels carry both the mode form and the
  // mesh the configuration options show or hide.
  const box = await page.evaluate(() => {
    const wrap = document.querySelector(".amv-wrap");
    if (wrap) {
      const r = wrap.getBoundingClientRect();
      if (r.width >= 40 && r.height >= 40) return { x: Math.max(0, r.x), y: Math.max(0, r.y), width: r.width, height: r.height };
    }
    let best = null; let bestArea = 0;
    for (const c of document.querySelectorAll("canvas")) {
      const r = c.getBoundingClientRect();
      const a = r.width * r.height;
      if (a > bestArea) { bestArea = a; best = { x: r.x, y: r.y, width: r.width, height: r.height }; }
    }
    return best;
  });
  if (!box || box.width < 40 || box.height < 40) return null;
  const buf = await page.screenshot({ clip: box, timeout: 10000 });
  return createHash("sha256").update(buf).digest("hex").slice(0, 16);
}

async function openToolsDrawer(page) {
  // The configuration group lives inside the Tools drawer; other
  // groups (Viewer mode) stand outside it, so the drawer's own
  // presence is the test, never any group's.
  const hasTools = await page.evaluate(() => !!document.querySelector("[data-testid='viewer-tools-drawer']"));
  if (hasTools) return;
  const btn = page.locator("button", { hasText: "Tools" }).first();
  await btn.click().catch(() => {});
  await page.waitForTimeout(700);
}

async function stableStageHash(page, tries = 12) {
  // A stage still loading its mesh reads identical across every
  // option and convicts working controls (the base-cell reading
  // that convicted the camera presets alongside the configuration
  // group, 2026-12-26). The act waits until the stage's own hash
  // is stable across two reads before it tests anything.
  let prev = null;
  for (let i = 0; i < tries; i++) {
    const h = await stageHash(page);
    if (h && h === prev) return h;
    prev = h;
    await page.waitForTimeout(900);
  }
  return prev;
}

const DEAD_UNEXERCISED = [];

async function deadControlAct(page, cellName) {
  await openToolsDrawer(page);
  // On the Models surface: for each segmented group, activate every
  // option and compare the subject stage's rendered pixels. A group
  // whose options all render the identical stage is dead for the
  // open subject.
  const out = [];
  const groups = await page.evaluate(() => {
    const res = [];
    for (const g of document.querySelectorAll("[role='group']")) {
      const cs = getComputedStyle(g);
      if (cs.display === "none") continue;
      const opts = [...g.querySelectorAll("button")].map((b) => (b.textContent || "").trim()).filter(Boolean);
      if (opts.length >= 2) res.push({ label: g.getAttribute("aria-label") || "", opts });
    }
    return res;
  });
  // A mode group (3D / 2D) is tested last: testing it first
  // leaves the stage in the other mode, where the remaining
  // groups' acts do not reach the stage they govern and read
  // dead spuriously (convicted by probe on this face,
  // 2026-12-26). A group convicts only when its options all
  // render the baseline stage AND re-selecting the first
  // option returns the stage to that baseline: this renderer's
  // pixels vary across a round trip on some subjects, and
  // where the round trip fails the instrument cannot settle
  // the group, which is recorded unexercised, never passed
  // and never convicted.
  const ordered = [...groups].sort((a, b) => {
    const am = a.opts.some((o) => o === "2D" || o === "3D") ? 1 : 0;
    const bm = b.opts.some((o) => o === "2D" || o === "3D") ? 1 : 0;
    return am - bm;
  });
  for (const g of ordered) {
    const before = await stableStageHash(page);
    if (!before) { DEAD_UNEXERCISED.push({ cell: cellName, group: g.label, ground: "stage never stabilized" }); continue; }
    const hashes = new Set([before]);
    for (const opt of g.opts) {
      const btn = page.locator("[role='group'] button", { hasText: opt }).first();
      await btn.click().catch(() => {});
      await page.waitForTimeout(650);
      const h = await stableStageHash(page, 6);
      if (h) hashes.add(h);
    }
    const firstBtn = page.locator("[role='group'] button", { hasText: g.opts[0] }).first();
    await firstBtn.click().catch(() => {});
    await page.waitForTimeout(650);
    const back = await stableStageHash(page, 6);
    if (back !== before) { DEAD_UNEXERCISED.push({ cell: cellName, group: g.label, ground: "stage does not round-trip; the pixel reading cannot settle this group" }); continue; }
    if (hashes.size === 1) {
      out.push({
        cell: cellName, rule: "DEAD-FOR-SUBJECT",
        detail: `group "${g.label}" (${g.opts.join(" / ")}): every option renders the identical stage for the open subject; the control is dead for this subject`,
      });
    }
  }
  return out;
}

// ---------- self-check (the §2.4 capability test) ----------

const FIXTURE_DIRTY = `<!doctype html><html><body>
<nav class="ui-pagination" aria-label="Pagination">
  <button style="border:1px solid #333; height:36px; font-size:12px">Prev</button>
  <span>Page 1 of 3</span>
  <button style="border:1px solid #333; height:36px; font-size:12px">Next</button>
  <select style="border:1px solid #333; height:26px"><option>10/pg</option></select>
</nav>
<div><span>Pack row name</span> <button style="border:1px solid #333; font-size:12px">Switch</button></div>
<button style="border:1px solid #333; font-size:10.5px">Wireframe</button>
<div role="group" aria-label="Asset configuration">
  <button onclick="void 0">MOBILE</button><button onclick="void 0">STATIONARY</button>
</div>
<canvas id="stage" width="300" height="200" style="width:300px;height:200px"></canvas>
<script>
  const ctx = document.getElementById("stage").getContext("2d");
  ctx.fillStyle = "#88a"; ctx.fillRect(0, 0, 300, 200);
</script>
</body></html>`;

const FIXTURE_CLEAN = `<!doctype html><html><body>
<nav class="ui-pagination" aria-label="Pagination">
  <button style="border:0; background:transparent; height:28px; font-size:12px">Prev</button>
  <span>Page 1 of 3</span>
  <button style="border:0; background:transparent; height:28px; font-size:12px">Next</button>
  <select style="border:0; height:28px"><option>10/pg</option></select>
</nav>
<div><span>Pack row name</span> <button style="border:0; background:transparent; font-size:12px">Switch</button></div>
<button style="border:0; background:transparent; font-size:12px">Wireframe</button>
<div role="group" aria-label="Asset configuration">
  <button onclick="paint('#a33')">MOBILE</button><button onclick="paint('#3a3')">STATIONARY</button>
</div>
<canvas id="stage" width="300" height="200" style="width:300px;height:200px"></canvas>
<script>
  const ctx = document.getElementById("stage").getContext("2d");
  window.paint = (c) => { ctx.fillStyle = c; ctx.fillRect(0, 0, 300, 200); };
  paint("#88a");
</script>
</body></html>`;

async function selfCheck(browser) {
  mkdirSync(OUT, { recursive: true });
  const dirtyPath = join(OUT, "fixture-dirty.html");
  const cleanPath = join(OUT, "fixture-clean.html");
  writeFileSync(dirtyPath, FIXTURE_DIRTY);
  writeFileSync(cleanPath, FIXTURE_CLEAN);
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const results = [];
  await page.goto(`file://${dirtyPath}`);
  await page.waitForTimeout(300);
  const dirtyCensus = await page.evaluate(formCensusInPage, null);
  const dirty = convictCensus(dirtyCensus, "fixture-dirty");
  dirty.push(...await deadControlAct(page, "fixture-dirty"));
  const dirtyRules = new Set(dirty.map((f) => f.rule));
  for (const rule of ["CHIP-FORM", "ROW-ACT-FORM", "PAGINATION-BORDER", "PAGINATION-UNITY", "DEAD-FOR-SUBJECT"]) {
    results.push({ check: `dirty convicts ${rule}`, ok: dirtyRules.has(rule) });
  }
  await page.goto(`file://${cleanPath}`);
  await page.waitForTimeout(300);
  const cleanCensus = await page.evaluate(formCensusInPage, null);
  const clean = convictCensus(cleanCensus, "fixture-clean");
  clean.push(...await deadControlAct(page, "fixture-clean"));
  results.push({ check: "clean fixture passes whole", ok: clean.length === 0 });
  results.push({ check: "clean fixture measured (presumption: no unmeasured pass)", ok: cleanCensus.controls.length > 0 });
  await page.close();
  return results;
}

// ---------- the run ----------

async function main() {
  mkdirSync(OUT, { recursive: true });
  let browser = await launchBrowser();
  const report = { root: ROOT, cells: [], findings: [], selfCheck: null, verdict: "FAIL" };
  try {
    if (args.selfCheck) {
      report.selfCheck = await selfCheck(browser);
      for (const r of report.selfCheck) console.log(`self-check ${r.ok ? "PASS" : "FAIL"}: ${r.check}`);
      if (report.selfCheck.some((r) => !r.ok)) {
        writeFileSync(join(OUT, "surface-form-report.json"), JSON.stringify(report, null, 1));
        console.log("[FAIL] self-check: the leg does not convict its own seeded specimens");
        process.exit(1);
      }
      if (!args.states && !args.surfaces) {
        report.verdict = "PASS";
        writeFileSync(join(OUT, "surface-form-report.json"), JSON.stringify(report, null, 1));
        console.log("[PASS] self-check whole");
        return;
      }
    }
    if (!existsSync(join(ROOT, "dist-hosted", "tracker-app.html")) || !existsSync(join(ROOT, "server", "dist"))) {
      console.error("the tree must carry dist-hosted/ and server/dist/ (build, build:hosted, build:server first)");
      process.exit(2);
    }
    const destSrc = readFileSync(join(ROOT, "src", "shell", "destinations.ts"), "utf8");
    const views = [...new Set([...destSrc.matchAll(/view:\s*"([^"]+)"/g)].map((m) => m[1]))];
    const surfaces = ONLY_SURFACES ? views.filter((v) => ONLY_SURFACES.includes(v)) : views;
    const { api, front, url } = await startStack(ROOT);
    // The browser can die under this app's load on this host (the
    // loaded gate's non-completion is the same family). The leg
    // survives it: a cell whose drive dies is recorded UNEXERCISED
    // with its ground, the browser relaunches, and the run
    // continues — one crash never voids the whole census.
    const openPage = async (state, width) => {
      const ctx = await browser.newContext({
        viewport: { width, height: width === 390 ? 844 : 900 },
        isMobile: width === 390, hasTouch: width === 390, deviceScaleFactor: 1,
      });
      const page = await ctx.newPage();
      page.setDefaultTimeout(30000);
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 120000 });
      await page.waitForTimeout(2500);
      await mountPack(page, state);
      return { ctx, page };
    };
    try {
      for (const state of STATES) {
        for (const width of WIDTHS) {
          let { ctx, page } = await openPage(state, width);
          const recover = async (failedCell) => {
            report.cells.push({ state, width, surface: failedCell, measured: 0, paginations: 0, groups: 0, error: "drive died mid-cell; recorded unexercised, run recovered" });
            console.log(`${state}/${width}/${failedCell}: DRIVE DIED — recorded unexercised, recovering`);
            await ctx.close().catch(() => {});
            try { await page.evaluate(() => 1); } catch { browser = await launchBrowser(); }
            ({ ctx, page } = await openPage(state, width));
          };
          for (const view of surfaces) {
            const cellName = `${state}/${width}/${view}`;
            try {
              await page.evaluate((v) => { window.location.hash = `#/${v}`; }, view);
              const census = await censusCell(page, view, null);
              const cell = { state, width, surface: view, measured: census.controls.length, paginations: census.paginations.length, groups: census.groups.length };
              report.cells.push(cell);
              const found = convictCensus(census, cellName);
              if (view === "inspect" && !args.skipDead) {
                found.push(...await deadControlAct(page, cellName));
              }
              report.findings.push(...found);
              console.log(`${cellName}: controls=${cell.measured} paginations=${cell.paginations} groups=${cell.groups} convictions=${found.length}`);
              for (const f of found) console.log(`  [${f.rule}] ${f.detail}`);
              await page.screenshot({ path: join(OUT, `shot-${state}-${width}-${view}.png`), timeout: 10000 }).catch(() => {});
              if (view === "inspect" && SUBJECTS && !args.skipDead) {
                for (const subject of SUBJECTS) {
                  // The viewer's model list loads asynchronously;
                  // poll for the subject's option (up to ~30s)
                  // before recording it not offered.
                  let pickInfo = null;
                  for (let tries = 0; tries < 15 && !pickInfo; tries++) {
                    pickInfo = await page.evaluate((pattern) => {
                      const sels = [...document.querySelectorAll("select")];
                      for (let i = 0; i < sels.length; i++) {
                        const opt = [...sels[i].options].find((o) => (o.textContent || "").toUpperCase().includes(pattern.toUpperCase()));
                        if (opt) return { index: i, value: opt.value, text: opt.textContent.trim() };
                      }
                      return null;
                    }, subject);
                    if (!pickInfo) await page.waitForTimeout(2000);
                  }
                  let picked = null;
                  if (pickInfo) {
                    picked = pickInfo.text;
                    await page.locator("select").nth(pickInfo.index).selectOption(pickInfo.value).catch(() => {});
                  }
                  const subCell = `${state}/${width}/inspect:${subject}`;
                  if (!picked) {
                    report.cells.push({ state, width, surface: `inspect:${subject}`, measured: 0, paginations: 0, groups: 0 });
                    console.log(`${subCell}: subject not offered by the viewer's select`);
                    continue;
                  }
                  await page.waitForTimeout(1600);
                  const subCensus = await censusCell(page, view, null);
                  report.cells.push({ state, width, surface: `inspect:${subject}`, measured: subCensus.controls.length, paginations: subCensus.paginations.length, groups: subCensus.groups.length });
                  const subFound = convictCensus(subCensus, subCell);
                  subFound.push(...await deadControlAct(page, subCell));
                  report.findings.push(...subFound);
                  console.log(`${subCell} (selected "${picked}"): controls=${subCensus.controls.length} convictions=${subFound.length}`);
                  for (const f of subFound) console.log(`  [${f.rule}] ${f.detail}`);
                  await page.screenshot({ path: join(OUT, `shot-${state}-${width}-inspect-${subject}.png`), timeout: 10000 }).catch(() => {});
                }
              }
            } catch (err) {
              await recover(view);
            }
          }
          if (args.drawer) {
            try {
              await page.evaluate(() => {
                const b = [...document.querySelectorAll("button")].find((x) => (x.textContent || "").trim().startsWith("Packs"));
                if (b) b.click();
              });
              const cellName = `${state}/${width}/packs-drawer`;
              const census = await censusCell(page, "packs-drawer", ".ui-overlay-drawer");
              const cell = { state, width, surface: "packs-drawer", measured: census.controls.length, paginations: census.paginations.length, groups: census.groups.length, scopeMissing: census.scopeMissing };
              report.cells.push(cell);
              const found = convictCensus(census, cellName);
              report.findings.push(...found);
              console.log(`${cellName}: controls=${cell.measured} paginations=${cell.paginations} convictions=${found.length}`);
              for (const f of found) console.log(`  [${f.rule}] ${f.detail}`);
              await page.screenshot({ path: join(OUT, `shot-${state}-${width}-packs-drawer.png`), timeout: 10000 }).catch(() => {});
              await page.keyboard.press("Escape").catch(() => {});
            } catch (err) {
              report.cells.push({ state, width, surface: "packs-drawer", measured: 0, paginations: 0, groups: 0, error: "drive died mid-cell; recorded unexercised" });
              console.log(`${state}/${width}/packs-drawer: DRIVE DIED — recorded unexercised`);
            }
          }
          await ctx.close().catch(() => {});
        }
      }
    } finally {
      front.close();
      api.kill("SIGTERM");
    }
    const unexercised = report.cells.filter((c) => c.measured === 0 || c.scopeMissing);
    for (const c of unexercised) {
      report.findings.push({
        cell: `${c.state}/${c.width}/${c.surface}`, rule: "UNEXERCISED",
        detail: c.error || "the cell measured no controls; under the presumption a capture set that finds nothing and measured nothing is a suspect result, never a pass",
      });
    }
    for (const d of DEAD_UNEXERCISED) {
      report.findings.push({
        cell: d.cell, rule: "UNEXERCISED",
        detail: `dead-control group "${d.group}": ${d.ground}; the group is recorded unexercised, never passed`,
      });
    }
    report.verdict = report.findings.length === 0 ? "PASS" : "FAIL";
    writeFileSync(join(OUT, "surface-form-report.json"), JSON.stringify(report, null, 1));
    console.log(`[${report.verdict}] cells=${report.cells.length} findings=${report.findings.length} report=${join(OUT, "surface-form-report.json")}`);
    process.exit(report.verdict === "PASS" ? 0 : 1);
  } finally {
    await browser.close().catch(() => {});
  }
}

await main();
