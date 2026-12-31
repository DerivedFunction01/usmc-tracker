/* svg_zoom_form.mjs — the SVG zoom form (SPEC.md, section "SVG zoom
 * form", rules 1 to 8) as one shared transform: producers emit the
 * priced form through it, and the estate restyle runs the same code.
 *
 * The transform, applied to one SVG document:
 *   - every stroked element takes vector-effect="non-scaling-stroke"
 *     with its stroke-width repriced onto the screen-px class ladder
 *     (hairline 1, dimension 1.25, outline 1.5, wall 2, utility 2.5);
 *     a standing width of 4 prices to utility 2.5, and a standing
 *     width of 5 or more is drawn mass (the stroke is the shape, not
 *     line work), so it keeps its width and takes no effect: it
 *     scales as geometry.
 *   - dash rhythms keep their numbers; under the effect they render
 *     in screen px at every zoom.
 *   - <text> elements leave the document for the plate's overlay
 *     inventory (text_layer.json, pdf-text-layer-v1 envelope, spans
 *     carrying kind): title-band and badge texts are furniture, map
 *     and caption texts are labels, and prose, basis lines, and
 *     metadata lines standing as text are cut, never carried.
 */
import { writeFileSync } from "node:fs";

export function priceWidth(w) {
  if (w >= 5) return null; // drawn mass: geometry, no effect
  if (w >= 3.5) return 2.5; // utility (the trench-drain price)
  if (w > 2.25) return 2; // wall
  if (w > 1.65) return 1.5; // outline
  if (w > 1.2) return 1.25; // dimension
  return 1; // hairline
}

const CUT_MARKERS = [
  /dimensional_claim/i,
  /zero (gps|pii|satellite|street|real)/i,
  /^(width sum|depth sum)\b/i,
  /\bsum:\s*\d/i,
  /^basis: proxy/i,
];

export function isCutText(str) {
  if (CUT_MARKERS.some((re) => re.test(str))) return true;
  if (str.length > 90 && str.includes(". ")) return true; // prose sentence pair
  return false;
}

function decodeEntities(s) {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&amp;/g, "&");
}

function attr(attrs, name) {
  const m = attrs.match(new RegExp(`${name}="([^"]*)"`));
  return m ? m[1] : null;
}

function normKey(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

const VIEW_WORDS = new Set([
  "side", "front", "rear", "top", "plan", "elevation", "profile", "view", "sheet", "down",
  "ortho", "orthographic",
]);

function stripViewWords(s) {
  const words = s.trim().split(/\s+/);
  while (words.length > 1 && VIEW_WORDS.has(words[words.length - 1].toLowerCase())) words.pop();
  return words.join(" ");
}

/* A caption echo of the document title. A verbatim repeat of the
 * title or the file stem is a caption artifact wherever it stands.
 * The looser forms, the title carrying a dimensions parenthetical
 * and the item name the title extends with view words, count only
 * in the foot zone, where the sheet's caption line stands: mid-figure
 * the same strings are dimensioned item labels. */
function isTitleEcho(str, frame, y) {
  const key = normKey(str);
  if (frame.title && key === normKey(frame.title)) return true;
  if (frame.stem && key === normKey(frame.stem)) return true;
  if (!frame.title || y < 0.78 * frame.H) return false;
  const raw = str.trim();
  const captionName = raw.replace(/\s*\([\d\s.xa-z=/]+\)\s*$/i, "");
  if (normKey(stripViewWords(captionName)) === normKey(stripViewWords(frame.title))) return true;
  if (raw.toLowerCase().startsWith(frame.title.trim().toLowerCase())) {
    const rest = raw.slice(frame.title.trim().length).trim();
    if (/^\([\d\s.xa-z=/]+\)$/i.test(rest)) return true;
  }
  return false;
}

/* Classify and measure one text element against the document frame.
 * frame: { W, H, band: [y0, y1] | null, title: string, stem: string }
 * The cut rules govern first, wherever the text stands: a basis line
 * inside the title band is still a basis line. Furniture is what the
 * frame renders outside the zoom surface: the title band's contents,
 * the basis badge, and title echoes (the head title and the foot
 * caption alike). Everything else carried is a label. */
export function classifyText(t, frame) {
  if (isCutText(t.str)) return "cut";
  const inBand = frame.band && t.y >= frame.band[0] - 2 && t.y <= frame.band[1] + t.size * 0.4;
  if (inBand) return "furniture";
  if (t.str.trim() === "PROVISIONAL PROXY") return "furniture";
  if (isTitleEcho(t.str, frame, t.y)) return "furniture";
  return "label";
}

export function textSpan(t, frame) {
  const factor = t.mono ? 0.6 : 0.5;
  const estW = t.str.length * t.size * factor;
  let x0 = t.x;
  if (t.anchor === "middle") x0 = t.x - estW / 2;
  else if (t.anchor === "end") x0 = t.x - estW;
  const span = {
    str: t.str,
    x: +(x0 / frame.W).toFixed(4),
    y: +((t.y - t.size) / frame.H).toFixed(4),
    w: +(estW / frame.W).toFixed(4),
    h: +(t.size / frame.H).toFixed(4),
    kind: t.kind,
    size: t.size,
    weight: t.weight,
    anchor: t.anchor,
    fill: t.fill,
    mono: t.mono,
  };
  if (t.rotate != null) span.rotate = t.rotate;
  return span;
}

/* Detect the title band: a wide rect standing at the document head. */
export function detectBand(svg, W, H) {
  const re = /<rect\b[^>]*>/g;
  let m;
  while ((m = re.exec(svg))) {
    const g = m[0];
    const w = parseFloat(attr(g, "width") ?? "0");
    const h = parseFloat(attr(g, "height") ?? "0");
    const y = parseFloat(attr(g, "y") ?? "0");
    if (w >= 0.8 * W && y <= 0.05 * H && h >= 24 && h <= 0.22 * H) return [y, y + h];
  }
  return null;
}

const SHAPE_TAGS = new Set([
  "rect", "line", "path", "polyline", "polygon", "circle", "ellipse", "g",
]);

/* Apply the stroke form to every stroked element in the document.
 * A shape takes the effect when a stroke is in effect for it, its own
 * or inherited from an ancestor group: vector-effect is not inherited,
 * so the effect must land on the shape itself. A width is priced
 * wherever it stands, on shapes and on groups alike, so an inherited
 * width arrives priced. A shape with no width of its own takes no
 * width attribute: the priced inherited width, or the default 1,
 * governs it. Mass widths (5 or more) are drawn geometry: they stand
 * unpriced and take no effect. */
export function applyStrokeForm(svg, stats) {
  const stack = [];
  const priceOwnWidth = (attrs) => {
    const wRaw = attr(attrs, "stroke-width");
    if (wRaw === null) return { attrs, mass: false, changed: false };
    const priced = priceWidth(parseFloat(wRaw));
    if (priced === null) return { attrs, mass: true, changed: false };
    return {
      attrs: attrs.replace(/stroke-width="[^"]*"/, `stroke-width="${priced}"`),
      mass: false,
      changed: String(priced) !== wRaw,
    };
  };
  return svg.replace(/<(\/?)([a-zA-Z][\w:-]*)((?:\s+[^<>]*?)?)(\/?)>/g, (whole, close, tag, attrs, slash) => {
    if (tag === "g") {
      if (close) {
        stack.pop();
        return whole;
      }
      const priced = priceOwnWidth(attrs);
      if (priced.changed) stats.repriced += 1;
      if (!slash) stack.push(attr(attrs, "stroke"));
      return `<g${priced.attrs}${slash}>`;
    }
    if (close || !SHAPE_TAGS.has(tag)) return whole;
    let effective = attr(attrs, "stroke");
    if (effective === null) {
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i] !== null) {
          effective = stack[i];
          break;
        }
      }
    }
    if (effective === null || effective === "none") return whole;
    if (/\bvector-effect="/.test(attrs)) return whole;
    const priced = priceOwnWidth(attrs);
    if (priced.mass) {
      stats.mass += 1;
      return whole; // drawn mass: scales as geometry, untouched
    }
    stats.repriced += 1;
    return `<${tag}${priced.attrs} vector-effect="non-scaling-stroke"${slash}>`;
  });
}

/* Full transform: strokes priced, texts extracted to spans.
 * Returns { svg, spans, cuts, stats }. */
export function transformSvg(svgText, meta = {}) {
  const vb = svgText.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  const W = vb ? parseFloat(vb[1]) : 0;
  const H = vb ? parseFloat(vb[2]) : 0;
  if (!W || !H) return { svg: svgText, spans: [], cuts: [], stats: { repriced: 0, mass: 0, texts: 0 }, frame: { W, H, band: null, title: "", stem: meta.stem ?? "" }, unframed: true };
  const titleM = svgText.match(/<title>([^<]*)<\/title>/);
  const frame = {
    W,
    H,
    band: W && H ? detectBand(svgText, W, H) : null,
    title: titleM ? decodeEntities(titleM[1]) : "",
    stem: meta.stem ?? "",
  };
  const stats = { repriced: 0, mass: 0, texts: 0 };
  const spans = [];
  const cuts = [];
  const textRe = /<text\b([^>]*)>([^<]*)<\/text>/g;
  let svg = svgText.replace(textRe, (whole, attrs, inner) => {
    const str = decodeEntities(inner.replace(/<[^>]+>/g, ""));
    const rotM = (attr(attrs, "transform") ?? "").match(/rotate\((-?[\d.]+)/);
    const t = {
      str,
      x: parseFloat(attr(attrs, "x") ?? "0"),
      y: parseFloat(attr(attrs, "y") ?? "0"),
      size: parseFloat(attr(attrs, "font-size") ?? "12"),
      weight: attr(attrs, "font-weight") ?? "400",
      anchor: attr(attrs, "text-anchor") ?? "start",
      fill: attr(attrs, "fill") ?? "#0f172a",
      mono: (attr(attrs, "font-family") ?? "").includes("monospace"),
      rotate: rotM ? parseFloat(rotM[1]) : null,
    };
    stats.texts += 1;
    t.kind = W && H ? classifyText(t, frame) : "label";
    if (t.kind === "cut") {
      cuts.push(str);
      return "";
    }
    spans.push(textSpan(t, frame));
    return "";
  });
  svg = applyStrokeForm(svg, stats);
  return { svg, spans, cuts, stats, frame };
}

/* The overlay inventory envelope, in the standing pdf-text-layer-v1
 * form the media substrate resolves. */
export function inventoryEnvelope(meta, spans, W, H) {
  return {
    schema: "pdf-text-layer-v1",
    doc_id: meta.doc_id ?? meta.title ?? "",
    plate_id: meta.plate_id ?? meta.stem ?? "",
    page_num: 1,
    width_pt: W,
    height_pt: H,
    has_text_layer: spans.length > 0,
    full_text: spans.map((s) => s.str).join(" "),
    spans,
  };
}

export function writeInventory(path, envelope) {
  writeFileSync(path, JSON.stringify(envelope, null, 2) + "\n", "utf8");
}

/* Where a plate's inventory stands: the plates' standing home is
 * packs/motor-t/assets/plates/text/; every other inventory stands in
 * a text/ folder inside its SVG's own directory (the pack-layout
 * directory cap counts a beside-file per SVG against its directory). */
export function inventoryPathFor(svgPath) {
  const base = svgPath.split("/").pop().replace(/\.svg$/, ".text_layer.json");
  if (svgPath.includes("/assets/plates/")) {
    return svgPath.replace(/\/assets\/plates\/.*$/, "/assets/plates/text/") + base;
  }
  return svgPath.replace(/\/[^/]+$/, "/text/") + base;
}
