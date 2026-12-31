/* Geometry and SVG asset builders for packs/motor-t/ (split from
 * generate-motor-t-pack.mjs). JS port of motor_t_assets.py; output was
 * byte-identical to the Python form until the SVG zoom form landed
 * (2026-12-31): writeSvg now routes every view through the shared
 * transform (svg_zoom_form.mjs), so strokes are screen-priced under
 * non-scaling-stroke and texts stand in text-layer companions. The
 * port proof record covers the pre-form output. The Python form
 * validates each SVG with ElementTree before writing; the SVG bodies
 * are built from fixed templates here exactly as there, and the port
 * proof's byte comparison stands in for that parse check. */
import { mkdirSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { pyDumpsIndent2, pyFixed } from "./pyformat.mjs";
import { transformSvg, inventoryEnvelope, writeInventory, inventoryPathFor } from "./svg_zoom_form.mjs";

export const ROOT = resolve(process.env.EAF_REPO_ROOT ?? ".");
export const OUT = join(ROOT, "packs", "motor-t");
export const REF_DATE = "2026-12-20";

export function ensureDir(p) {
  mkdirSync(p, { recursive: true });
  return p;
}

export function writeJson(path, data) {
  ensureDir(join(path, ".."));
  writeFileSync(path, `${pyDumpsIndent2(data)}\n`, "utf8");
}

export function xmlEsc(s) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export class ObjBuilder {
  constructor(header) {
    this.lines = [`# ${header}`, "# basis: proxy, dimensional_claim: false"];
    this.vCount = 0;
  }

  addBox(name, cx, cy, cz, sx, sy, sz) {
    const hx = sx / 2.0, hy = sy / 2.0, hz = sz / 2.0;
    this.lines.push(`o ${name}`);
    const pts = [
      [cx - hx, cy - hy, cz - hz], [cx + hx, cy - hy, cz - hz],
      [cx + hx, cy + hy, cz - hz], [cx - hx, cy + hy, cz - hz],
      [cx - hx, cy - hy, cz + hz], [cx + hx, cy - hy, cz + hz],
      [cx + hx, cy + hy, cz + hz], [cx - hx, cy + hy, cz + hz],
    ];
    const base = this.vCount + 1;
    for (const [x, y, z] of pts) {
      this.lines.push(`v ${pyFixed(x, 3)} ${pyFixed(y, 3)} ${pyFixed(z, 3)}`);
    }
    this.vCount += 8;
    for (const [a, b, c, d] of [[0, 1, 2, 3], [4, 7, 6, 5], [0, 4, 5, 1], [2, 6, 7, 3], [1, 5, 6, 2], [0, 3, 7, 4]]) {
      this.lines.push(`f ${base + a} ${base + b} ${base + c} ${base + d}`);
    }
  }

  addCylX(name, cx, cy, cz, radius, width, segs = 8) {
    this.lines.push(`o ${name}`);
    const hx = width / 2.0;
    const base = this.vCount + 1;
    for (const side of [-hx, hx]) {
      for (let i = 0; i < segs; i++) {
        const ang = 2.0 * Math.PI * i / segs;
        this.lines.push(`v ${pyFixed(cx + side, 3)} ${pyFixed(cy + radius * Math.cos(ang), 3)} ${pyFixed(cz + radius * Math.sin(ang), 3)}`);
      }
    }
    this.vCount += 2 * segs;
    for (let i = 0; i < segs; i++) {
      const nxt = (i + 1) % segs;
      this.lines.push(`f ${base + i} ${base + nxt} ${base + segs + nxt} ${base + segs + i}`);
    }
    const capA = [];
    for (let i = segs - 1; i >= 0; i--) capA.push(base + i);
    this.lines.push(`f ${capA.join(" ")}`);
    const capB = [];
    for (let i = 0; i < segs; i++) capB.push(base + segs + i);
    this.lines.push(`f ${capB.join(" ")}`);
  }

  write(path) {
    ensureDir(join(path, ".."));
    writeFileSync(path, `${this.lines.join("\n")}\n`, "utf8");
  }
}

export function writeSvg(path, width, height, body, title, dataAttrs = "") {
  ensureDir(join(path, ".."));
  const extra = dataAttrs ? ` ${dataAttrs}` : "";
  const raw =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}"${extra}>\n` +
    `  <title>${xmlEsc(title)}</title>\n` +
    `${body}\n` +
    "</svg>\n";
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

function objSubdir(name) {
  if (name.startsWith("hmmwv_")) return "hmmwv";
  if (name.startsWith("m1102_")) return "trailers";
  return "mtvr-jltv";
}

function toolSubdir(name) {
  const m = name.match(/MT-TOOL-(\d+)-/);
  const idx = m ? parseInt(m[1], 10) : 1;
  if (idx <= 7) return "set-01-07";
  if (idx <= 14) return "set-08-14";
  if (idx <= 21) return "set-15-21";
  if (idx <= 28) return "set-22-28";
  if (idx <= 35) return "set-29-35";
  if (idx <= 42) return "set-36-42";
  return "set-43-48";
}
// Kept for parity with the Python module; neither helper is called there.
void objSubdir;
void toolSubdir;

export function generateVehicleAssets() {
  const objDir = join(OUT, "assets", "obj");
  const vehicles = [
    ["hmmwv_m1152_iter-1", "AM General M1152A1 Cargo", 4.93, 2.31, 1.91, 0.47, "#5c6b4d"],
    ["hmmwv_m1151_iter-1", "AM General M1151A1 B1", 4.93, 2.31, 1.99, 0.47, "#4f5e42"],
    ["hmmwv_m1165_iter-1", "AM General M1165A1 Cmd", 4.93, 2.21, 1.91, 0.47, "#647254"],
    ["mtvr-mk23", "Oshkosh MTVR MK23", 7.99, 2.49, 3.59, 0.65, "#4a563d"],
    ["jltv-m1279", "Oshkosh JLTV M1279", 6.22, 2.49, 2.60, 0.56, "#6b6e52"],
    ["m1102-trailer", "M1102 Trailer", 3.35, 2.13, 1.32, 0.44, "#58624b"],
    ["mtvr-mk36-wrecker", "Oshkosh MK36 Wrecker", 9.40, 2.49, 3.65, 0.65, "#444d38"],
  ];
  for (const [slug, label, length, width, height, wr, color] of vehicles) {
    const ob = new ObjBuilder(`${label} (LOD 0 proxy)`);
    ob.addBox("chassis", 0, 0, wr + 0.25, width, length * 0.92, 0.38);
    ob.addBox("cab", 0, length * 0.14, wr + 0.78, width * 0.90, length * 0.42, height - wr - 0.35);
    if (!slug.includes("trailer")) {
      ob.addBox("hood", 0, length * 0.34, wr + 0.55, width * 0.80, length * 0.24, 0.48);
    }
    if (slug.includes("wrecker")) {
      ob.addBox("boom", 0, -length * 0.18, height * 0.85, 0.70, length * 0.52, 0.62);
    }
    for (const sx of [-width * 0.46, width * 0.46]) {
      for (const sy of [-length * 0.32, length * 0.30]) {
        ob.addCylX(`wheel_${pyFixed(sx, 1)}_${pyFixed(sy, 1)}`, sx, sy, wr, wr, 0.30, 8);
      }
    }
    ob.write(join(objDir, `${slug}.obj`));
    const baseName = slug.replace("_iter-1", "").replaceAll("_", "-");
    writeSvg(join(objDir, `${baseName}-top.svg`), 240, 140,
      `  <rect x="20" y="25" width="200" height="90" rx="6" fill="${color}" stroke="#1f2920" stroke-width="2"/>\n` +
      `  <rect x="130" y="34" width="62" height="72" rx="4" fill="#3a4533" stroke="#1f2920" stroke-width="1.5"/>\n` +
      `  <text x="120" y="132" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#2b3328">${xmlEsc(label)} TOP (${pyFixed(length, 2)}x${pyFixed(width, 2)}m)</text>`,
      `${label} Top Ortho`);
    writeSvg(join(objDir, `${baseName}-side.svg`), 240, 140,
      `  <rect x="22" y="42" width="196" height="56" rx="4" fill="${color}" stroke="#1f2920" stroke-width="2"/>\n` +
      `  <rect x="122" y="26" width="64" height="32" rx="3" fill="#3a4533" stroke="#1f2920" stroke-width="1.5"/>\n` +
      `  <circle cx="66" cy="98" r="18" fill="#22252a" stroke="#111" stroke-width="2"/>\n` +
      `  <circle cx="176" cy="98" r="18" fill="#22252a" stroke="#111" stroke-width="2"/>\n` +
      `  <text x="120" y="132" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#2b3328">${xmlEsc(label)} SIDE (H=${pyFixed(height, 2)}m)</text>`,
      `${label} Side Ortho`);
    writeSvg(join(objDir, `${baseName}-front.svg`), 160, 140,
      `  <rect x="30" y="28" width="100" height="68" rx="5" fill="${color}" stroke="#1f2920" stroke-width="2"/>\n` +
      `  <rect x="42" y="38" width="76" height="24" rx="2" fill="#89a3b2" stroke="#1f2920" stroke-width="1.5"/>\n` +
      `  <rect x="28" y="88" width="22" height="26" rx="3" fill="#22252a"/>\n` +
      `  <rect x="110" y="88" width="22" height="26" rx="3" fill="#22252a"/>\n` +
      `  <text x="80" y="132" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#2b3328">${xmlEsc(label)} FRONT</text>`,
      `${label} Front Ortho`);
  }
}

export function generateBayAssets() {
  const bayDir = join(OUT, "assets", "bay");
  const shell = new ObjBuilder("Motor T Main Garage Shell 53.0 x 22.5 x 7.5 m (basis: proxy, dimensional_claim: false)");
  shell.addBox("floor_slab", 0, 0, -0.15, 53.0, 22.5, 0.30);
  shell.addBox("north_wall", 0, 11.15, 3.75, 53.0, 0.25, 7.50);
  shell.addBox("west_wall", -26.375, 0, 3.75, 0.25, 22.5, 7.50);
  shell.addBox("east_wall", 26.375, 0, 3.75, 0.25, 22.5, 7.50);
  shell.addBox("south_lintel", 0, -11.15, 6.20, 53.0, 0.25, 2.60);
  shell.write(join(bayDir, "mt-garage-shell.obj"));

  const bayItems = [
    ["mt-bay-lift-pit", "Stertil-Koni ST 1075 Lift & Pit", 6.5, 12.2, 4.2],
    ["mt-pol-berm-rack", "New Pig Berm & Shell Drum Rack", 5.0, 6.5, 2.2],
    ["mt-parts-cage", "Vidmar Class IX Parts Cage", 11.0, 6.5, 3.0],
    ["mt-tool-crib", "Snap-on / Fluke Tool Crib", 10.0, 6.5, 2.6],
    ["mt-battery-hazmat", "Justrite 894500 & NOCO Charging", 9.0, 6.5, 2.4],
    ["mt-dispatch-desk", "Admin / MMO / Dispatch Desk", 12.0, 6.5, 2.4],
  ];
  for (const [slug, title, w, d, h] of bayItems) {
    const ob = new ObjBuilder(`${title} (proxy, fastener-free)`);
    ob.addBox(slug, 0, 0, h / 2, w * 0.85, d * 0.85, h * 0.75);
    ob.write(join(bayDir, `${slug}.obj`));
  }

  const bays = [
    ["MT-BAY-01", "BAY 1 (PIT)", 6.0, "#dce5ee"], ["MT-BAY-02", "BAY 2 (LIFT)", 6.0, "#dce5ee"],
    ["MT-BAY-03", "BAY 3 (HMMWV)", 6.0, "#e2ece2"], ["MT-BAY-04", "BAY 4 (HMMWV)", 6.0, "#e2ece2"],
    ["MT-BAY-05", "BAY 5 (MTVR)", 7.0, "#e9e5d8"], ["MT-BAY-06", "BAY 6 (JLTV)", 7.0, "#e9e5d8"],
    ["MT-BAY-07", "BAY 7 (WRECKER)", 8.0, "#eadcd8"], ["MT-BAY-08W", "WELD / TIRE", 7.0, "#e6dde8"],
  ];
  const northCore = [
    ["MT-BAY-10", "CORE / ADMIN / MMO", 12.0, "#f1f3f5"],
    ["MT-BAY-07P", "VIDMAR PARTS CAGE", 11.0, "#eef3ec"],
    ["MT-BAY-08", "TOOL CRIB & TMDE", 10.0, "#edf2f7"],
    ["MT-BAY-09", "BATTERY / NOCO", 9.0, "#fdf2df"],
    ["MT-BAY-06P", "JUSTRITE POL", 11.0, "#fae6e3"],
  ];
  const elems = ['  <rect x="25" y="25" width="530" height="225" fill="#fafbfc" stroke="#22303c" stroke-width="2.5"/>'];
  let x = 25.0;
  for (const [zid, lbl, wm, fill] of northCore) {
    const pw = wm * 10;
    elems.push(`  <g data-zone="${zid}"><rect x="${pyFixed(x, 0)}" y="25" width="${pyFixed(pw, 0)}" height="65" fill="${fill}" stroke="#445666" stroke-width="1"/>` +
      `<text x="${pyFixed(x + pw / 2, 0)}" y="61" text-anchor="middle" font-family="sans-serif" font-size="8.5" font-weight="600" fill="#1e2a34">${xmlEsc(lbl)}</text></g>`);
    x += pw;
  }
  elems.push('  <g data-zone="MT-BAY-LANE"><rect x="25" y="90" width="530" height="30" fill="#fff6d6" stroke="#b59410" stroke-width="1" stroke-dasharray="4,2"/>' +
    '<text x="290" y="108" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#6b5605">EAST-WEST INTERIOR CIRCULATION &amp; EGRESS CORRIDOR (3.0 m)</text></g>');
  x = 25.0;
  for (const [zid, lbl, wm, fill] of bays) {
    const pw = wm * 10;
    elems.push(`  <g data-zone="${zid}"><rect x="${pyFixed(x, 0)}" y="120" width="${pyFixed(pw, 0)}" height="130" fill="${fill}" stroke="#445666" stroke-width="1"/>` +
      `<text x="${pyFixed(x + pw / 2, 0)}" y="182" text-anchor="middle" font-family="sans-serif" font-size="8.5" font-weight="600" fill="#1e2a34">${xmlEsc(lbl)}</text>` +
      `<text x="${pyFixed(x + pw / 2, 0)}" y="196" text-anchor="middle" font-family="sans-serif" font-size="7.5" fill="#516170">${pyFixed(wm, 1)}x13.0 m</text>` +
      `<line x1="${pyFixed(x + 8, 0)}" y1="250" x2="${pyFixed(x + pw - 8, 0)}" y2="250" stroke="#c87d1a" stroke-width="3"/></g>`);
    x += pw;
  }
  elems.push('  <text x="290" y="272" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#33414e">MOTOR T GARAGE BAY - 53.0 x 22.5 m (1,192.5 m²), basis: proxy, dimensional_claim: false, Zero Real Addresses/GPS</text>');
  writeSvg(join(bayDir, "mt-garage-shell-top.svg"), 580, 285, elems.join("\n"), "Motor T Garage Bay Floorplan", 'data-basis="proxy" data-dimensional-claim="false"');
  writeSvg(join(bayDir, "mt-garage-shell-elev.svg"), 580, 180,
    '  <rect x="25" y="40" width="530" height="90" fill="#eef2f5" stroke="#22303c" stroke-width="2"/>\n' +
    '  <rect x="45" y="62" width="44" height="68" fill="#cbd5df" stroke="#475569"/>\n' +
    '  <rect x="105" y="62" width="44" height="68" fill="#cbd5df" stroke="#475569"/>\n' +
    '  <rect x="165" y="62" width="44" height="68" fill="#cbd5df" stroke="#475569"/>\n' +
    '  <rect x="225" y="62" width="44" height="68" fill="#cbd5df" stroke="#475569"/>\n' +
    '  <rect x="285" y="55" width="54" height="75" fill="#cbd5df" stroke="#475569"/>\n' +
    '  <rect x="355" y="55" width="54" height="75" fill="#cbd5df" stroke="#475569"/>\n' +
    '  <rect x="425" y="50" width="64" height="80" fill="#cbd5df" stroke="#475569"/>\n' +
    '  <text x="290" y="156" text-anchor="middle" font-family="sans-serif" font-size="9.5" fill="#33414e">SOUTH ELEVATION - 7 OH Doors + Weld/Tire Bay, Clear H=7.5 m Proxy</text>',
    "Motor T Garage Elevation");
  for (const [slug, title, w, d, h] of bayItems) {
    writeSvg(join(bayDir, `${slug}-top.svg`), 180, 120,
      `  <rect x="20" y="20" width="140" height="72" rx="4" fill="#dfe7ee" stroke="#2f4050" stroke-width="2"/>\n` +
      `  <text x="90" y="60" text-anchor="middle" font-family="sans-serif" font-size="8.2" font-weight="600" fill="#1e2a34">${xmlEsc(title.slice(0, 28))}</text>\n` +
      `  <text x="90" y="108" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#516170">${pyFixed(w, 1)} x ${pyFixed(d, 1)} x ${pyFixed(h, 1)} m</text>`,
      `${title} Ortho`);
  }
}

export function generateYardAssets() {
  const yardDir = join(OUT, "assets", "yard");
  const yf = new ObjBuilder("Motor Pool Yard Frame 95 x 55 m (privacy-clean schematic)");
  yf.addBox("yard_apron", 0, 0, -0.10, 95.0, 55.0, 0.20);
  yf.addBox("wash_pad", -32.0, -18.0, 0.15, 16.0, 10.0, 0.30);
  yf.write(join(yardDir, "mt-yard-frame.obj"));
  const wf = new ObjBuilder("Wash Rack & Fuel Dispensing Island (proxy)");
  wf.addBox("fuel_island", 0, 0, 0.6, 8.0, 3.0, 1.2);
  wf.write(join(yardDir, "mt-wash-fuel-island.obj"));

  const yardSvg = [
    '  <rect x="20" y="20" width="560" height="310" fill="#f3f4f2" stroke="#2f3a32" stroke-width="2"/>',
    '  <g data-zone="MT-LOT-READY"><rect x="40" y="40" width="220" height="110" fill="#e1eee0" stroke="#3c6e47" stroke-width="1.5"/>' +
    '<text x="150" y="92" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="600" fill="#23442a">MT-LOT-READY (Dispatch Line)</text>' +
    '<text x="150" y="109" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#2f5a38">Cluster Badge: 36 FMC Platforms</text></g>',
    '  <g data-zone="MT-LOT-DEADLINE"><rect x="280" y="40" width="140" height="110" fill="#fae5e3" stroke="#9e2f24" stroke-width="1.5"/>' +
    '<text x="350" y="92" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="600" fill="#701c14">MT-LOT-DEADLINE</text>' +
    '<text x="350" y="109" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#8b281f">NMCM / NMCS / HOLD</text></g>',
    '  <g data-zone="MT-LOT-PMCS"><rect x="440" y="40" width="120" height="110" fill="#fff5d6" stroke="#a67c00" stroke-width="1.5"/>' +
    '<text x="500" y="92" text-anchor="middle" font-family="sans-serif" font-size="10.5" font-weight="600" fill="#6b5100">MT-LOT-PMCS</text>' +
    '<text x="500" y="109" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#856500">Operator PMCS Line</text></g>',
    '  <g data-zone="MT-YD-WASH"><rect x="40" y="210" width="110" height="90" fill="#dfecf5" stroke="#2d6387" stroke-width="1.5"/>' +
    '<text x="95" y="255" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="600" fill="#1e445e">MT-YD-WASH</text>' +
    '<text x="95" y="270" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#2d6387">UFC 4-214-03</text></g>',
    '  <g data-zone="MT-YD-FUEL"><rect x="170" y="210" width="110" height="90" fill="#fdebd4" stroke="#b35c00" stroke-width="1.5"/>' +
    '<text x="225" y="255" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="600" fill="#7a3e00">MT-YD-FUEL</text>' +
    '<text x="225" y="270" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#994e00">&gt;=50ft Standoff</text></g>',
    '  <g data-zone="MT-YD-STAGE"><rect x="300" y="210" width="140" height="90" fill="#eaeef2" stroke="#475569" stroke-width="1.5"/>' +
    '<text x="370" y="255" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="600" fill="#27323f">MT-YD-STAGE</text>' +
    '<text x="370" y="270" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#475569">Convoy Marshaling</text></g>',
    '  <g data-zone="MT-YD-TRAILER"><rect x="460" y="210" width="100" height="90" fill="#e9e4ef" stroke="#5b4573" stroke-width="1.5"/>' +
    '<text x="510" y="255" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="600" fill="#3d2b52">MT-YD-TRAILER</text>' +
    '<text x="510" y="270" text-anchor="middle" font-family="sans-serif" font-size="8.5" fill="#5b4573">M1102 / M105</text></g>',
    '  <text x="300" y="346" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#33414e">OUTSIDE MOTOR POOL SCHEMATIC (95x55 m proxy, Zero Satellite / Zero GPS / Zero Street Labels)</text>',
  ].join("\n");
  writeSvg(join(yardDir, "mt-yard-layout-top.svg"), 600, 355, yardSvg, "Outside Motor Pool Layout", 'data-privacy="clean" data-dimensional-claim="false"');
  for (const [fn, title, fill] of [
    ["mt-yard-wash-fuel.svg", "Wash Rack & Fuel Point Detail", "#dfecf5"],
    ["mt-lot-ready.svg", "MT-LOT-READY Stall Spacing (3ft side / 2ft end)", "#e1eee0"],
    ["mt-lot-deadline.svg", "MT-LOT-DEADLINE 12x30ft Stalls", "#fae5e3"],
    ["mt-yd-stage.svg", "Convoy Staging Lane Detail", "#eaeef2"],
    ["mt-yd-trailer.svg", "Trailer Row Back-In Detail", "#e9e4ef"],
  ]) {
    writeSvg(join(yardDir, fn), 240, 120,
      `  <rect x="16" y="16" width="208" height="76" rx="4" fill="${fill}" stroke="#33414e" stroke-width="1.5"/>\n` +
      `  <text x="120" y="58" text-anchor="middle" font-family="sans-serif" font-size="8.5" font-weight="600" fill="#1e2a34">${xmlEsc(title)}</text>\n` +
      `  <text x="120" y="108" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#516170">basis: proxy, privacy-clean</text>`, title);
  }
}

export function generateToolAssets() {
  const toolDir = join(OUT, "assets", "tools");
  const families = [
    ["GMTK", "GMTK Case", 0.65, 0.45, 0.35], ["TW50", "Snap-on ATECH3FR250B", 0.58, 0.05, 0.04],
    ["TW38", "Snap-on ATECH2FM100", 0.42, 0.04, 0.03], ["NXQ", "Nexiq USB-Link 3", 0.24, 0.14, 0.06],
    ["FLK", "Fluke 88V DMM", 0.19, 0.09, 0.05], ["JACK", "Hein-Werner HW93652", 0.18, 0.18, 0.28],
    ["STND", "ESCO 10498 Stand", 0.28, 0.28, 0.42], ["DRUM", "Shell Rotella 55-Gal", 0.58, 0.58, 0.88],
    ["CAB", "Justrite 894500", 1.09, 0.46, 1.65], ["PIG", "New Pig KIT211", 0.58, 0.58, 0.48],
    ["LIFT", "Stertil-Koni ST1075", 1.25, 1.15, 2.46], ["MIG", "Lincoln 210 MP", 0.27, 0.48, 0.36],
  ];
  let idx = 0;
  for (const [code, label, sx, sy, sz] of families) {
    for (let v = 1; v <= 4; v++) {
      idx += 1;
      const slug = `MT-TOOL-${String(idx).padStart(2, "0")}-${code}-v${v}`;
      const ob = new ObjBuilder(`${label} Variant ${v} (LOD 0 proxy)`);
      ob.addBox(slug, 0, 0, sz / 2, sx * (0.95 + 0.04 * v), sy, sz);
      ob.write(join(toolDir, `${slug}.obj`));
      writeSvg(join(toolDir, `${slug}.svg`), 96, 96,
        '  <rect x="14" y="14" width="68" height="68" rx="8" fill="#eef2f6" stroke="#3b4d5e" stroke-width="2"/>\n' +
        '  <rect x="26" y="34" width="44" height="24" rx="3" fill="#526576"/>\n' +
        `  <text x="48" y="76" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="600" fill="#1e2a34">${code} v${v}</text>`,
        `${label} v${v}`);
    }
  }
}
