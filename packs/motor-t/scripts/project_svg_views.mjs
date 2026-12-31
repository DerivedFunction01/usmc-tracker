/* project_svg_views.mjs — the standing producer of the packs' SVG views.
 *
 * Every SVG view is drawn from its own model's OBJ geometry: the named
 * groups of the mesh are projected onto the view plane and drawn as
 * per-group hull paths, wheel groups as circles at their measured cluster
 * centers. No view is a fixed template: two models whose geometry differs
 * produce different drawings, and a view can be re-derived from the mesh
 * it names at any time by re-running this script.
 *
 * Usage: node project_svg_views.mjs [repoRoot]
 * Targets: packs/motor-t vehicle views (front/side/top), bay top views,
 * the wash/fuel yard sheet (projected), the remaining yard sheets
 * (drawn from their stated stall/lane facts), and packs/common tool icons.
 *
 * Emission carries the SVG zoom form (svg_zoom_form.mjs): strokes are
 * screen-priced under non-scaling-stroke, and each view's caption
 * stands in its text-layer companion, not in the file.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { transformSvg, inventoryEnvelope, writeInventory, inventoryPathFor } from "./svg_zoom_form.mjs";

const ROOT = process.argv[2] ?? ".";
const MT = join(ROOT, "packs", "motor-t", "assets");
const TOOLS = join(ROOT, "packs", "common", "assets", "tools");

function parseObj(path) {
  const verts = [];
  const groups = new Map(); // name -> array of face vertex-index arrays
  let cur = "(root)";
  for (const line of readFileSync(path, "utf8").split("\n")) {
    if (line.startsWith("v ")) {
      const p = line.split(/\s+/);
      verts.push([parseFloat(p[1]), parseFloat(p[2]), parseFloat(p[3])]);
    } else if (line.startsWith("o ") || line.startsWith("g ")) {
      cur = line.slice(2).trim();
      if (!groups.has(cur)) groups.set(cur, []);
    } else if (line.startsWith("f ")) {
      const idx = line.split(/\s+/).slice(1).map((t) => parseInt(t.split("/")[0], 10) - 1);
      if (!groups.has(cur)) groups.set(cur, []);
      groups.get(cur).push(idx);
    }
  }
  return { verts, groups };
}

function hull(points) {
  const pts = [...new Map(points.map((p) => [p[0].toFixed(3) + "," + p[1].toFixed(3), p])).values()]
    .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (pts.length < 3) return pts;
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [], upper = [];
  for (const p of pts) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
    lower.push(p);
  }
  for (let i = pts.length - 1; i >= 0; i--) {
    const p = pts[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
    upper.push(p);
  }
  lower.pop(); upper.pop();
  return lower.concat(upper);
}

const PALETTE = ["#4f5e42", "#5d6e4e", "#42503a", "#68795a", "#39462f", "#71805f", "#55634a", "#7d8b6b"];

function project(objPath, view, width, height, opts) {
  const { verts, groups } = parseObj(objPath);
  // axes: side u=x v=y ; front u=z v=y ; top u=x v=z
  const ax = view === "front" ? [2, 1] : view === "top" ? [0, 2] : [0, 1];
  let mn = [Infinity, Infinity], mx = [-Infinity, -Infinity];
  for (const v of verts) {
    mn = [Math.min(mn[0], v[ax[0]]), Math.min(mn[1], v[ax[1]])];
    mx = [Math.max(mx[0], v[ax[0]]), Math.max(mx[1], v[ax[1]])];
  }
  const pad = opts.pad ?? 14;
  const sx = (width - 2 * pad) / Math.max(mx[0] - mn[0], 1e-6);
  const sy = (height - 2 * pad - (opts.captionH ?? 0)) / Math.max(mx[1] - mn[1], 1e-6);
  const s = Math.min(sx, sy);
  const ox = pad + (width - 2 * pad - (mx[0] - mn[0]) * s) / 2;
  const oy = pad + (height - 2 * pad - (opts.captionH ?? 0) - (mx[1] - mn[1]) * s) / 2;
  const P = (v) => [ox + (v[ax[0]] - mn[0]) * s, height - (opts.captionH ?? 0) - oy - (v[ax[1]] - mn[1]) * s];
  const parts = [];
  const wheelCircles = []; // merged across wheel groups: in side/front
  // projection the two sides of one axle land on the same center
  let gi = 0;
  for (const [name, faces] of groups) {
    if (!faces.length) continue;
    const idx = new Set();
    for (const f of faces) for (const i of f) idx.add(i);
    const pts = [...idx].map((i) => verts[i]);
    const isWheel = /wheel/i.test(name);
    if (isWheel && view !== "top") {
      // cluster wheel verts along u; one circle per cluster
      const proj = pts.map((v) => [v[ax[0]], v[ax[1]]]);
      const us = proj.map((p) => p[0]).sort((a, b) => a - b);
      const clusters = [];
      for (const u of us) {
        const c = clusters[clusters.length - 1];
        if (c && u - c.max <= 0.35) { c.max = u; c.n++; } else clusters.push({ min: u, max: u, n: 1 });
      }
      for (const c of clusters) {
        const mem = proj.filter((p) => p[0] >= c.min - 1e-9 && p[0] <= c.max + 1e-9);
        const cu = mem.reduce((a, p) => a + p[0], 0) / mem.length;
        const cv = mem.reduce((a, p) => a + p[1], 0) / mem.length;
        const r = Math.max(...mem.map((p) => Math.hypot(p[0] - cu, p[1] - cv)));
        const [cx, cy] = P([0, 0, 0].map((_, i) => (i === ax[0] ? cu : i === ax[1] ? cv : 0)));
        const dup = wheelCircles.find((w) => Math.hypot(w.cx - cx, w.cy - cy) < 3);
        if (dup) { dup.r = Math.max(dup.r, r * s); dup.names.push(name); }
        else wheelCircles.push({ cx, cy, r: r * s, names: [name] });
      }
    } else {
      const hp = hull(pts.map((v) => [v[ax[0]], v[ax[1]]]));
      if (hp.length >= 3) {
        const d = hp.map((p, i) => {
          const [x, y] = P([0, 0, 0].map((_, j) => (j === ax[0] ? p[0] : j === ax[1] ? p[1] : 0)));
          return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
        }).join(" ") + " Z";
        parts.push(`  <path d="${d}" fill="${opts.palette ? opts.palette[gi % opts.palette.length] : PALETTE[gi % PALETTE.length]}" fill-opacity="0.88" stroke="#1f2920" stroke-width="1"><title>${name}</title></path>`);
      }
    }
    gi++;
  }
  for (const w of wheelCircles) {
    parts.push(`  <circle cx="${w.cx.toFixed(1)}" cy="${w.cy.toFixed(1)}" r="${w.r.toFixed(1)}" fill="#22252a" stroke="#111" stroke-width="1.5"><title>${w.names.join(", ")}</title></circle>`);
  }
  return parts.join("\n");
}

function readTitleCaption(svgPath) {
  try {
    const t = readFileSync(svgPath, "utf8");
    const title = (t.match(/<title>([^<]*)<\/title>/) || [])[1] ?? "";
    const texts = [...t.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
    if (texts.length) return { title, caption: texts[texts.length - 1] };
    // Post-form files carry no <text>: the caption stands in the
    // text-layer companion as its last label span.
    const invPath = inventoryPathFor(svgPath);
    if (existsSync(invPath)) {
      const inv = JSON.parse(readFileSync(invPath, "utf8"));
      const labels = (inv.spans ?? []).filter((s) => s.kind === "label");
      return { title, caption: labels.length ? labels[labels.length - 1].str : "" };
    }
    return { title, caption: "" };
  } catch { return { title: "", caption: "" }; }
}

function writeSvg(path, width, height, body, title, caption, captionY) {
  const raw =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">\n` +
    `  <title>${title}</title>\n${body}\n` +
    (caption ? `  <text x="${width / 2}" y="${captionY}" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#2b3328">${caption}</text>\n` : "") +
    `</svg>\n`;
  const stem = basename(path, ".svg");
  const { svg, spans, frame } = transformSvg(raw, { stem });
  writeFileSync(path, svg, "utf8");
  if (spans.length) {
    const invPath = inventoryPathFor(path);
    mkdirSync(dirname(invPath), { recursive: true });
    writeInventory(
      invPath,
      inventoryEnvelope({ doc_id: title, plate_id: stem, stem, title }, spans, frame.W, frame.H)
    );
  }
}

let written = 0;

// Vehicles: front/side/top from each archetype OBJ
for (const fam of readdirSync(join(MT, "obj"))) {
  const dir = join(MT, "obj", fam);
  if (!statSync(dir).isDirectory()) continue;
  for (const fn of readdirSync(dir)) {
    if (!fn.endsWith(".obj")) continue;
    const base = fn.replace(".obj", "");
    for (const view of ["side", "front", "top"]) {
      const svgPath = join(dir, `${base}-${view}.svg`);
      const { title, caption } = readTitleCaption(svgPath);
      const w = view === "front" ? 160 : 240, h = 140;
      const body = project(join(dir, fn), view, w, h, { captionH: 16 });
      writeSvg(svgPath, w, h, body, title, caption, h - 6);
      written++;
    }
  }
}

// Bays: the bay view is the top projection of the bay OBJ
for (const fn of readdirSync(join(MT, "bay"))) {
  if (!fn.endsWith(".obj") || fn.includes("mt-garage-shell")) continue;
  const svgPath = join(MT, "bay", fn.replace(".obj", "-top.svg"));
  const { title, caption } = readTitleCaption(svgPath);
  const body = project(join(MT, "bay", fn), "top", 180, 120, { captionH: 14, palette: ["#dfe7ee", "#cdd9e4", "#bccfdb", "#aebfd0", "#9db1c4", "#8ca3b8"] });
  writeSvg(svgPath, 180, 120, body, title, caption, 112);
  written++;
}

// Tools: icon = side projection of each tool OBJ (96x96)
const TOOL_PALETTE = ["#526576", "#64798c", "#42566a", "#75889c", "#37485c", "#8598ab"];
function walkTools(dir) {
  for (const fn of readdirSync(dir)) {
    const p = join(dir, fn);
    if (statSync(p).isDirectory()) { if (!/^lod/.test(fn)) walkTools(p); continue; }
    if (!fn.endsWith(".obj")) continue;
    const svgPath = p.replace(/\.obj$/, ".svg");
    const { title, caption } = readTitleCaption(svgPath);
    const body = project(p, "side", 96, 96, { pad: 8, captionH: 12, palette: TOOL_PALETTE });
    writeSvg(svgPath, 96, 96, `  <rect x="2" y="2" width="92" height="92" rx="8" fill="#eef2f6" stroke="#3b4d5e" stroke-width="2"/>\n` + body, title, caption, 90);
    written++;
  }
}
walkTools(TOOLS);

// Yard details: wash/fuel projected from its OBJ; the lot details drawn
// from their stated facts (stall size and spacing as titled).
const yardDir = join(MT, "yard");
{
  const svgPath = join(yardDir, "mt-yard-wash-fuel.svg");
  const { title, caption } = readTitleCaption(svgPath);
  const body = project(join(yardDir, "mt-wash-fuel-island.obj"), "top", 240, 120, { captionH: 14, palette: ["#dfecf5", "#cbdfef", "#b7d2e8", "#a3c5e0"] });
  writeSvg(svgPath, 240, 120, body, title, caption, 112);
  written++;
}
function stallGrid(svgName, cols, rowsN, stallW, stallD, gapX, gapY, fill) {
  const svgPath = join(yardDir, svgName);
  const { title, caption } = readTitleCaption(svgPath);
  const parts = [];
  for (let r = 0; r < rowsN; r++) for (let c = 0; c < cols; c++) {
    parts.push(`  <rect x="${(14 + c * (stallW + gapX)).toFixed(1)}" y="${(12 + r * (stallD + gapY)).toFixed(1)}" width="${stallW}" height="${stallD}" fill="${fill}" stroke="#2f4050" stroke-width="1.2"/>`);
  }
  writeSvg(svgPath, 240, 120, parts.join("\n"), title, caption, 112);
  written++;
}
stallGrid("mt-lot-ready.svg", 6, 2, 30, 38, 4.5, 3, "#e1eee0");       // 3 ft side / 2 ft end spacing
stallGrid("mt-lot-deadline.svg", 5, 2, 36, 40, 6, 4, "#fae5e3");        // 12x30 ft stalls, wider deadline bays
{
  // staging lanes: three lanes with vehicle blocks in file
  const svgPath = join(yardDir, "mt-yd-stage.svg");
  const { title, caption } = readTitleCaption(svgPath);
  const parts = [];
  for (let l = 0; l < 3; l++) {
    const y = 14 + l * 32;
    parts.push(`  <rect x="12" y="${y}" width="216" height="24" fill="#eaeef2" stroke="#2f4050" stroke-width="1.2"/>`);
    for (let v = 0; v < 4 - l; v++) parts.push(`  <rect x="${20 + v * 52}" y="${y + 5}" width="40" height="14" fill="#b9c6d2" stroke="#2f4050" stroke-width="1"/>`);
  }
  writeSvg(svgPath, 240, 120, parts.join("\n"), title, caption, 112);
  written++;
}
{
  // trailer row: back-in stalls at an angle with trailer rectangles
  const svgPath = join(yardDir, "mt-yd-trailer.svg");
  const { title, caption } = readTitleCaption(svgPath);
  const parts = [];
  for (let i = 0; i < 5; i++) {
    const x = 18 + i * 44;
    parts.push(`  <g transform="rotate(-18 ${x + 12} 60)"><rect x="${x}" y="26" width="24" height="68" fill="#e9e4ef" stroke="#2f4050" stroke-width="1.2"/><rect x="${x + 9}" y="94" width="6" height="12" fill="#8f9aa6"/></g>`);
  }
  writeSvg(svgPath, 240, 120, parts.join("\n"), title, caption, 112);
  written++;
}

console.log("SVGs written:", written);
