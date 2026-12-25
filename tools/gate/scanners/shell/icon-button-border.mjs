/**
 * Scanner: icon-button-border
 * Rule: ICON-BUTTON-BORDER (docs/SCANNERS.md, Shell & Apparatus family).
 *
 * A button whose content is a lone icon carries no border in its rest
 * state (owner ruling, 2026-12-25; the overlay close button is the
 * named specimen). The kit's icon-button member (IconButton) and the
 * toolbar member (ToolbarButton) both stand in that form; this leg
 * keeps the class from recurring silently through any member or any
 * direct consumer.
 *
 * Form: source plus stylesheet, the css-coverage form. Icon-only
 * button elements are read from the component sources (src/**.tsx):
 * every IconButton element (icon-only by construction), ToolbarButton
 * elements with an icon and no labelled content, and Button or raw
 * button elements whose children are a lone icon (a Lucide element or
 * the kit Icon element, alone or as a ternary of icons). Each element's
 * class set is the component's own composition (Button: ui-btn plus
 * its variant and size classes; IconButton: ui-icon-btn plus its size
 * class; ToolbarButton: ui-toolbar-btn plus ui-toolbar-btn-icon when
 * icon-only) plus the standing tokens of its className expression
 * (tokens standing only in conditional positions are state tokens and
 * never enter the rest set).
 *
 * The rest border is computed from the loaded stylesheet set, derived
 * from the src/main.tsx import graph exactly as css-coverage derives
 * it: rest rules only (a selector carrying a pseudo-class, a
 * pseudo-element, an attribute selector, or a :not(...) mention is
 * state-qualified and never enters the rest cascade), subject-compound
 * class matching with the selector's ancestor compounds matched in
 * order against the element's JSX ancestor class sets in its own file
 * (combinators read as descendant), cascade by specificity then sheet
 * order. The IconButton class model is derived from the member's own
 * definition: while the member composes Button its elements carry the
 * Button stack beside the member class; standing on its own element
 * they carry the member's classes alone. A border is visible when some side
 * computes to a width above zero with a style other than none/hidden
 * and a color other than transparent or a zero-alpha form; var(...)
 * widths and colors read as declared (non-zero, non-transparent),
 * which is the sheets' own usage. An icon-only element whose computed
 * rest border is visible convicts.
 *
 * The members' own rendering elements (the button inside
 * IconButton.tsx, Button.tsx, ToolbarButton.tsx) are graded through
 * the class model above, not as raw consumers, and are excluded from
 * the raw-button population.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, relPath, runScannerCli, walkFiles, withTempDir, writeFile } from "../../common.mjs";

export const META = { name: "icon-button-border", rule: "ICON-BUTTON-BORDER" };

// ---------- loaded stylesheets: the entry import graph ----------

function resolveImport(fromFile, spec) {
  const base = path.resolve(path.dirname(fromFile), spec);
  const candidates = [
    base,
    `${base}.ts`, `${base}.tsx`, `${base}.css`, `${base}.mts`,
    path.join(base, "index.ts"), path.join(base, "index.tsx"),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

export function loadedSheets(root) {
  const entry = path.join(root, "src", "main.tsx");
  if (!fs.existsSync(entry)) return null;
  const seen = new Set();
  const sheets = [];
  const queue = [entry];
  while (queue.length > 0) {
    const file = queue.pop();
    if (seen.has(file)) continue;
    seen.add(file);
    const text = fs.readFileSync(file, "utf8");
    const re = /import\s+(?:[^"']*?\s+from\s+)?["']([^"']+)["']/g;
    let m;
    while ((m = re.exec(text)) !== null) {
      if (!m[1].startsWith(".")) continue;
      const resolved = resolveImport(file, m[1]);
      if (!resolved) continue;
      if (resolved.endsWith(".css")) {
        if (!sheets.includes(resolved)) sheets.push(resolved);
      } else {
        queue.push(resolved);
      }
    }
  }
  return sheets;
}

// ---------- CSS parsing: rules with declarations ----------

function splitTopLevel(s, ch) {
  const out = [];
  let depth = 0;
  let cur = "";
  for (const c of s) {
    if (c === "(" || c === "[") depth += 1;
    if (c === ")" || c === "]") depth -= 1;
    if (c === ch && depth === 0) { out.push(cur); cur = ""; } else cur += c;
  }
  if (cur) out.push(cur);
  return out;
}

function parseCompound(raw) {
  let s = raw;
  let prev = "";
  while (s !== prev) {
    prev = s;
    s = s.replace(/:not\((?:[^()]|\([^()]*\))*\)/g, " ");
  }
  const classes = [...s.matchAll(/\.(-?[_a-zA-Z]+[_a-zA-Z0-9-]*)/g)].map((x) => x[1]);
  const rest = s.replace(/\.[_a-zA-Z0-9-]+/g, "").replace(/\[[^\]]*\]/g, "").trim();
  const type = /^[a-zA-Z][a-zA-Z0-9-]*/.exec(rest)?.[0] ?? null;
  return { classes, pseudo: /::?[a-zA-Z-]/.test(rest), attr: raw.includes("["), type };
}

function splitCompounds(selector) {
  const parts = [];
  let depth = 0;
  let cur = "";
  for (const c of selector) {
    if (c === "(" || c === "[") depth += 1;
    if (c === ")" || c === "]") depth -= 1;
    if (depth === 0 && (c === ">" || c === "+" || c === "~" || /\s/.test(c))) {
      if (cur.trim()) parts.push(cur.trim());
      cur = "";
    } else cur += c;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts.map(parseCompound);
}

export function parseRules(cssText) {
  const text = cssText.replace(/\/\*[\s\S]*?\*\//g, "");
  const rules = [];
  const n = text.length;
  function blockEnd(openIdx) {
    let depth = 0;
    for (let j = openIdx; j < n; j += 1) {
      if (text[j] === "{") depth += 1;
      else if (text[j] === "}") { depth -= 1; if (depth === 0) return j + 1; }
    }
    return n;
  }
  function walk(from, to) {
    let j = from;
    while (j < to) {
      let k = j;
      while (k < to && text[k] !== "{" && text[k] !== ";" && text[k] !== "}") k += 1;
      const prelude = text.slice(j, k).trim();
      if (k >= to) break;
      if (text[k] === ";" || text[k] === "}") { j = k + 1; continue; }
      const end = blockEnd(k);
      if (/^@(media|supports|layer)\b/.test(prelude)) {
        walk(k + 1, end - 1);
      } else if (/^@/.test(prelude)) {
        // @keyframes, @font-face and kin carry no class selectors of record.
      } else if (prelude) {
        const body = text.slice(k + 1, end - 1);
        const selectors = splitTopLevel(prelude, ",").map((sel) => splitCompounds(sel.trim()));
        rules.push({ selectors, body });
      }
      j = end;
    }
  }
  walk(0, n);
  return rules;
}

// ---------- border model ----------

const STYLE_WORDS = new Set(["none", "hidden", "dotted", "dashed", "solid", "double", "groove", "ridge", "inset", "outset"]);
const SIDES = ["top", "right", "bottom", "left"];

function splitValueTokens(value) {
  const out = [];
  let depth = 0;
  let cur = "";
  for (const c of value) {
    if (c === "(") depth += 1;
    if (c === ")") depth -= 1;
    if (/\s/.test(c) && depth === 0) { if (cur) out.push(cur); cur = ""; } else cur += c;
  }
  if (cur) out.push(cur);
  return out;
}

function isWidthToken(tok) {
  return tok === "thin" || tok === "medium" || tok === "thick" || tok === "0"
    || /^-?[\d.]+(px|em|rem|pt|pc|in|cm|mm|%)$/.test(tok) || tok.startsWith("var(");
}
function widthValue(tok) {
  if (tok === "0") return 0;
  if (tok === "thin") return 1;
  if (tok === "medium") return 3;
  if (tok === "thick") return 5;
  if (tok.startsWith("var(")) return 1;
  const num = parseFloat(tok);
  return Number.isNaN(num) ? 1 : num;
}
function colorTransparent(tok) {
  if (tok === "transparent") return true;
  const m = /^(?:rgba|hsla)\(([^)]*)\)$/.exec(tok);
  if (m) {
    const parts = m[1].split(/[,/]/).map((p) => p.trim());
    const alpha = parts[parts.length - 1];
    if (alpha === "0" || alpha === "0%") return true;
  }
  return false;
}

// A rule's border contribution: per side, the width/style/color the
// rule's declarations set (shorthand first, then longhands in order).
function ruleBorder(body) {
  const per = {};
  for (const side of SIDES) per[side] = {};
  const decls = splitTopLevel(body, ";");
  for (const decl of decls) {
    const colon = decl.indexOf(":");
    if (colon < 0) continue;
    const prop = decl.slice(0, colon).trim().toLowerCase();
    const value = decl.slice(colon + 1).trim().replace(/\s*!important\s*$/, "");
    const applyShorthand = (sides, val) => {
      const toks = splitValueTokens(val);
      const width = toks.find(isWidthToken);
      const style = toks.find((t) => STYLE_WORDS.has(t));
      const color = toks.find((t) => t !== width && t !== style);
      for (const side of sides) {
        if (width !== undefined) per[side].width = width;
        if (style !== undefined) per[side].style = style;
        if (color !== undefined) per[side].color = color;
      }
    };
    if (prop === "border") applyShorthand(SIDES, value);
    else if (prop === "border-width") { for (const side of SIDES) per[side].width = splitValueTokens(value)[0]; }
    else if (prop === "border-style") { for (const side of SIDES) per[side].style = splitValueTokens(value)[0]; }
    else if (prop === "border-color") { for (const side of SIDES) per[side].color = splitValueTokens(value)[0]; }
    else {
      const m = /^border-(top|right|bottom|left)(?:-(width|style|color))?$/.exec(prop);
      if (!m) continue;
      if (m[2]) per[m[1]][m[2]] = splitValueTokens(value)[0];
      else applyShorthand([m[1]], value);
    }
  }
  return per;
}

function selectorRestForm(compounds) {
  return compounds.every((c) => !c.pseudo && !c.attr);
}
function selectorMatches(compounds, classSet, ancestors = []) {
  if (!selectorRestForm(compounds)) return false;
  const subject = compounds[compounds.length - 1];
  if (subject.type && subject.type !== "button" && subject.type !== "*") return false;
  if (!subject.classes.every((c) => classSet.has(c))) return false;
  // Ancestor compounds match in order against the ancestor chain.
  let ai = 0;
  for (const comp of compounds.slice(0, -1)) {
    let hit = false;
    while (ai < ancestors.length) {
      const set = ancestors[ai];
      ai += 1;
      if (comp.classes.every((c) => set.has(c))) { hit = true; break; }
    }
    if (!hit) return false;
  }
  return true;
}
function specificity(compounds) {
  let classes = 0;
  let types = 0;
  for (const c of compounds) { classes += c.classes.length; if (c.type && c.type !== "*") types += 1; }
  return [classes, types];
}

// The computed rest border for an element class set: per side, the
// winning declaration per property across matching rest rules.
export function computeRestBorder(rules, classSet, ancestors = []) {
  const winner = {};
  for (const side of SIDES) winner[side] = {};
  rules.forEach((rule, order) => {
    let best = null;
    for (const sel of rule.selectors) {
      if (!selectorMatches(sel, classSet, ancestors)) continue;
      const spec = specificity(sel);
      if (!best || spec[0] > best[0] || (spec[0] === best[0] && spec[1] > best[1])) best = spec;
    }
    if (!best) return;
    const per = ruleBorder(rule.body);
    for (const side of SIDES) {
      for (const prop of ["width", "style", "color"]) {
        if (per[side][prop] === undefined) continue;
        const cur = winner[side][prop];
        if (!cur || best[0] > cur.spec[0]
          || (best[0] === cur.spec[0] && best[1] > cur.spec[1])
          || (best[0] === cur.spec[0] && best[1] === cur.spec[1] && order >= cur.order)) {
          winner[side][prop] = { spec: best, order, value: per[side][prop], selector: rule.selectorText };
        }
      }
    }
  });
  for (const side of SIDES) {
    const w = winner[side].width;
    const s = winner[side].style;
    const c = winner[side].color;
    if (!w || !s) continue;
    if (widthValue(w.value) <= 0) continue;
    if (s.value === "none" || s.value === "hidden") continue;
    if (c && colorTransparent(c.value)) continue;
    return { visible: true, side, width: w.value, style: s.value, color: c?.value ?? "(default)", selector: w.selector ?? s.selector };
  }
  return { visible: false };
}

// ---------- element census: icon-only buttons in the sources ----------

function lucideNames(src) {
  const names = new Set();
  const re = /import\s*\{([^}]*)\}\s*from\s*"lucide-react"/g;
  let m;
  while ((m = re.exec(src))) {
    for (const part of m[1].split(",")) {
      const t = part.trim().split(/\s+as\s+/)[0].trim();
      if (t) names.add(t);
    }
  }
  return names;
}

// Index just past the '>' closing the opening tag starting at `start`
// (the '<'), string and brace aware.
function openTagEnd(src, start) {
  let depth = 0;
  let quote = null;
  for (let i = start + 1; i < src.length; i++) {
    const c = src[i];
    if (quote) { if (c === quote && src[i - 1] !== "\\") quote = null; continue; }
    if (c === '"' || c === "'" || c === "`") { quote = c; continue; }
    if (c === "{") depth += 1;
    else if (c === "}") depth -= 1;
    else if (c === ">" && depth === 0) return i;
  }
  return src.length - 1;
}

function hasIconElement(inner, icons) {
  const re = new RegExp(`<(Icon|${[...icons].join("|")})(\\s[^>]*)?/?>`);
  return re.test(inner);
}

// Children classification: icon-only when, with icon elements removed,
// nothing remains but expression punctuation, keywords, and icon
// identifiers in render positions. A ternary or logical condition
// renders nothing, so its identifiers are not content; its branches
// render, so a branch carrying a non-icon identifier or a digit
// literal is content. Any literal text node at expression depth zero
// (a word, a digit, a glyph), any string literal inside an expression,
// or any non-icon element is content. A text node that happens to
// spell an imported icon's name is still text: the identifier
// allowance applies inside expressions only.
function classifyChildren(inner, icons) {
  let s = inner.replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
  const iconEl = new RegExp(`<(Icon|${[...icons].join("|")})(\\s[^>]*)?/>`, "g");
  s = s.replace(iconEl, "");
  s = s.replace(/<Icon(\s[^>]*)?>[\s\S]*?<\/Icon>/g, "");
  if (/<\/?[A-Za-z]/.test(s)) return false;
  if (/"[^"\s][^"]*"|'[^'\s][^']*'/.test(s)) return false;
  let depth = 0;
  let text = "";
  let expr = "";
  for (const c of s) {
    if (c === "{") { depth += 1; continue; }
    if (c === "}") { depth -= 1; continue; }
    if (depth === 0) text += c; else expr += c;
  }
  if (/\S/.test(text)) return false;
  const allowed = new Set(["true", "false", "null", "undefined", ...icons, "Icon"]);
  // Branch analysis: in a ternary or logical expression the leading
  // segment is the condition, which renders nothing; the branch
  // segments render, so their words must be icons or keywords and
  // they must carry no digit literal (a rendered number is text).
  const segs = [];
  let par = 0;
  let cur = "";
  for (let i = 0; i < expr.length; i++) {
    const c = expr[i];
    if (c === "(") par += 1;
    else if (c === ")") par -= 1;
    if (par === 0 && (c === "?" || c === ":" || (c === "&" && expr[i + 1] === "&") || (c === "|" && expr[i + 1] === "|"))) {
      segs.push(cur); cur = "";
      if (c === "&" || c === "|") i += 1;
      continue;
    }
    cur += c;
  }
  segs.push(cur);
  const branches = segs.length > 1 ? segs.slice(1) : segs;
  for (const seg of branches) {
    if (/\d/.test(seg)) return false;
    const words = seg.match(/[A-Za-z_$][\w$]*/g) ?? [];
    if (!words.every((w) => allowed.has(w))) return false;
  }
  return true;
}

// Standing class tokens from a className attribute value expression:
// literals in plain strings and in template static segments stand;
// literals inside ${...} branches are conditional (state) tokens.
function classTokens(openTag) {
  const m = /className\s*=\s*/.exec(openTag);
  if (!m) return { standing: [], conditional: [] };
  const i = m.index + m[0].length;
  const standing = [];
  const conditional = [];
  const push = (arr, str) => { for (const t of str.split(/\s+/)) if (t) arr.push(t); };
  if (openTag[i] === '"' || openTag[i] === "'") {
    const end = openTag.indexOf(openTag[i], i + 1);
    push(standing, openTag.slice(i + 1, end < 0 ? undefined : end));
    return { standing, conditional };
  }
  if (openTag[i] !== "{") return { standing, conditional };
  let depth = 0;
  let j = i;
  for (; j < openTag.length; j++) {
    if (openTag[j] === "{") depth += 1;
    else if (openTag[j] === "}") { depth -= 1; if (depth === 0) break; }
  }
  const expr = openTag.slice(i + 1, j);
  // Template literals: static segments stand, ${...} literals are conditional.
  let k = 0;
  while (k < expr.length) {
    const c = expr[k];
    if (c === "`") {
      let seg = "";
      k += 1;
      while (k < expr.length && expr[k] !== "`") {
        if (expr[k] === "$" && expr[k + 1] === "{") {
          push(standing, seg); seg = "";
          let d = 0;
          const start = k + 1;
          for (; k < expr.length; k++) {
            if (expr[k] === "{") d += 1;
            else if (expr[k] === "}") { d -= 1; if (d === 0) break; }
          }
          const innerExpr = expr.slice(start + 1, k);
          for (const lit of innerExpr.matchAll(/"([^"]*)"|'([^']*)'/g)) push(conditional, lit[1] ?? lit[2]);
          k += 1;
        } else { seg += expr[k]; k += 1; }
      }
      push(standing, seg);
      k += 1;
    } else if (c === '"' || c === "'") {
      const close = expr.indexOf(c, k + 1);
      const lit = expr.slice(k + 1, close < 0 ? undefined : close);
      // A bare string expression is standing; one inside a ternary or
      // logical branch is conditional. The plain forms in the tree are
      // a lone literal or a template; anything with operators reads
      // conditional.
      if (/^\s*$/.test(expr.slice(0, k)) && /^\s*$/.test(expr.slice((close < 0 ? expr.length : close + 1)))) push(standing, lit);
      else push(conditional, lit);
      k = (close < 0 ? expr.length : close + 1);
    } else {
      k += 1;
    }
  }
  return { standing, conditional };
}

function literalProp(openTag, name) {
  const m = new RegExp(`${name}="([^"]+)"`).exec(openTag);
  return m?.[1] ?? null;
}

// The members' own rendering elements are graded through the class
// model, not as raw consumers: file -> the tags that render the member.
const MEMBER_INNER = new Map([
  ["src/ui/primitives/IconButton.tsx", new Set(["Button", "button"])],
  ["src/ui/primitives/Button.tsx", new Set(["button"])],
  ["src/ui/primitives/ToolbarButton.tsx", new Set(["button"])],
]);

// The IconButton member's composition, read from its own definition:
// while it composes Button, its elements carry the Button stack beside
// the member class; standing on its own element, the member's classes
// alone.
export function memberComposition(root) {
  const f = path.join(root, "src", "ui", "primitives", "IconButton.tsx");
  if (!fs.existsSync(f)) return "standalone";
  return /<Button(?=[\s/>])/.test(fs.readFileSync(f, "utf8")) ? "composes-button" : "standalone";
}

// Tolerant JSX tag events for one file, for ancestor derivation.
function jsxEvents(src) {
  const events = [];
  let i = 0;
  while (i < src.length) {
    const lt = src.indexOf("<", i);
    if (lt < 0) break;
    const c = src[lt + 1];
    if (c === "/") {
      const gt = src.indexOf(">", lt);
      if (gt < 0) break;
      events.push({ start: lt, kind: "close", name: src.slice(lt + 2, gt).trim() });
      i = gt + 1;
    } else if (c && /[A-Za-z]/.test(c)) {
      const end = openTagEnd(src, lt);
      const openTag = src.slice(lt, end + 1);
      events.push({
        start: lt,
        kind: openTag.endsWith("/>") ? "self" : "open",
        name: /^<([A-Za-z][\w.]*)/.exec(openTag)?.[1] ?? "",
        openTag,
      });
      i = end + 1;
    } else {
      i = lt + 1;
    }
  }
  return events;
}

function ancestorsAt(events, start) {
  const stack = [];
  for (const ev of events) {
    if (ev.start >= start) break;
    if (ev.kind === "open") stack.push(ev);
    else if (ev.kind === "close") {
      for (let k = stack.length - 1; k >= 0; k--) {
        if (stack[k].name === ev.name) { stack.length = k; break; }
      }
    }
  }
  return stack.map((ev) => new Set(classTokens(ev.openTag).standing));
}

export function iconOnlyElements(root) {
  const out = [];
  const composition = memberComposition(root);
  const files = walkFiles(path.join(root, "src"), [".tsx"]);
  for (const file of files) {
    const rel = relPath(root, file);
    const src = fs.readFileSync(file, "utf8");
    const icons = lucideNames(src);
    const events = jsxEvents(src);
    for (const tag of ["IconButton", "ToolbarButton", "Button", "button"]) {
      const re = new RegExp(`<${tag}(?=[\\s/>])`, "g");
      let m;
      while ((m = re.exec(src))) {
        const start = m.index;
        const end = openTagEnd(src, start);
        const openTag = src.slice(start, end + 1);
        const line = src.slice(0, start).split("\n").length;
        const selfClosing = openTag.endsWith("/>");
        let inner = "";
        if (!selfClosing) {
          const closeIdx = src.indexOf(`</${tag}>`, end + 1);
          inner = closeIdx >= 0 ? src.slice(end + 1, closeIdx) : "";
        }
        const hasIconProp = /\sicon=\{?[A-Za-z]/.test(openTag);
        let iconOnly;
        if (tag === "IconButton") iconOnly = true;
        else if (selfClosing) iconOnly = tag === "ToolbarButton" && hasIconProp;
        else iconOnly = hasIconElement(inner, icons) && classifyChildren(inner, icons);
        if (!iconOnly) continue;
        if (MEMBER_INNER.get(rel)?.has(tag)) continue;
        const { standing } = classTokens(openTag);
        const classes = new Set(standing);
        if (tag === "Button") {
          classes.add("ui-btn");
          const variant = literalProp(openTag, "variant");
          if (variant && variant !== "default") classes.add(`ui-btn-${variant}`);
          else if (/variant=\{/.test(openTag)) { classes.add("ui-btn-primary"); classes.add("ui-btn-danger"); classes.add("ui-btn-ghost"); }
          const size = literalProp(openTag, "size");
          if (size && size !== "default") classes.add(`ui-btn-${size}`);
        } else if (tag === "IconButton") {
          classes.add("ui-icon-btn");
          const size = literalProp(openTag, "size");
          if (composition === "composes-button") {
            classes.add("ui-btn");
            if (size && size !== "default") classes.add(`ui-btn-${size}`);
          } else if (size && size !== "default") {
            classes.add(`ui-icon-btn-${size}`);
          }
        } else if (tag === "ToolbarButton") {
          classes.add("ui-toolbar-btn");
          classes.add("ui-toolbar-btn-icon");
        }
        out.push({
          file: rel, line, tag,
          label: literalProp(openTag, "aria-label") ?? literalProp(openTag, "label") ?? literalProp(openTag, "data-testid") ?? "",
          classes: [...classes],
          ancestors: ancestorsAt(events, start),
        });
      }
    }
  }
  return out;
}

// ---------- the scan ----------

export function scan(root) {
  const findings = [];
  const sheets = loadedSheets(root);
  if (sheets === null) {
    findings.push(makeFinding({
      rule: META.rule, path: "src/main.tsx", severity: "error", category: "missing-entry",
      detail: "entry src/main.tsx missing; the loaded stylesheet set cannot be derived",
    }));
    return formatResult({ name: META.name, population: { sheets: 0 }, findings });
  }
  let rules = [];
  for (const sheet of sheets) {
    const sheetRel = relPath(root, sheet);
    for (const rule of parseRules(fs.readFileSync(sheet, "utf8"))) {
      rules.push({ ...rule, selectorText: rule.selectors.map((sel) => sel.map((c) => (c.type ?? "") + c.classes.map((x) => `.${x}`).join("")).join(" ")).join(", "), sheet: sheetRel });
    }
  }
  const elements = iconOnlyElements(root);
  let bordered = 0;
  for (const el of elements) {
    const res = computeRestBorder(rules, new Set(el.classes), el.ancestors);
    if (!res.visible) continue;
    bordered += 1;
    findings.push(makeFinding({
      rule: META.rule, path: el.file, line: el.line, severity: "error", category: "bordered-icon-only",
      detail: `icon-only button (${el.tag}${el.label ? ` "${el.label}"` : ""}, classes ${el.classes.join(" ")}) carries a visible rest border: ${res.width} ${res.style} ${res.color} on the ${res.side} side, winning declaration from selector "${res.selector}"`,
    }));
  }
  return formatResult({
    name: META.name,
    population: { sheets: sheets.length, icon_only: elements.length, bordered },
    findings,
  });
}

export function selfTest() {
  return withTempDir("gate_iconbtn_", (dir) => {
    writeFile(dir, "src/main.tsx", [
      'import kitCss from "./ui/kit.css";',
      'import { Seed } from "./views/Seed";',
      "void kitCss; void Seed;",
      "",
    ].join("\n"));
    writeFile(dir, "src/ui/kit.css", [
      ".ui-btn { display: inline-flex; border: 1px solid rgb(0 0 0); background: rgb(255 255 255); }",
      ".ui-btn-ghost { border-color: transparent; }",
      ".ui-icon-btn { display: inline-flex; border: 0; background: transparent; }",
      ".ui-toolbar-btn { display: inline-flex; border: 0; background: transparent; }",
      ".mini { border: 1px solid rgb(0 0 0); }",
      ".plain { border: 0; }",
      ".zoned .plain { border: 2px dashed rgb(0 0 0); }",
      "",
    ].join("\n"));
    writeFile(dir, "src/views/Seed.tsx", [
      'import { ChevronDown, ChevronRight, Minus, Plus, X } from "lucide-react";',
      "export function Seed() {",
      "  return (<div>",
      '    <Button size="compact"><Minus size={14} aria-hidden="true" /></Button>',
      "    <Button>Save</Button>",
      '    <ToolbarButton icon={X} label="Close" />',
      '    <IconButton icon={X} label="Close" />',
      '    <Button className="mini"><Plus size={14} aria-hidden="true" /></Button>',
      '    <button type="button" className="mini"><X size={14} aria-hidden="true" /></button>',
      '    <Button variant="ghost"><Plus size={14} aria-hidden="true" /></Button>',
      '    <Button className="mini"><Plus size={10} aria-hidden="true" />1</Button>',
      '    <Button className="mini"><X size={12} aria-hidden="true" /> X</Button>',
      '    <div className="zoned"><Button className="plain"><Plus size={14} aria-hidden="true" /></Button></div>',
      '    <Button className="plain"><Plus size={14} aria-hidden="true" /></Button>',
      '    <button type="button" className="plain" aria-label="Toggle plain">{open ? <ChevronDown size={14} aria-hidden="true" /> : <ChevronRight size={14} aria-hidden="true" />}</button>',
      '    <button type="button" className="mini" aria-label="Toggle mini">{open ? <ChevronDown size={14} aria-hidden="true" /> : <ChevronRight size={14} aria-hidden="true" />}</button>',
      "  </div>);",
      "}",
      "",
    ].join("\n"));
    const res = scan(dir);
    assert.equal(res.verdict, "FAIL");
    assert.equal(res.errors, 5);
    assert.equal(res.population.icon_only, 10, "the ternary-icon specimens must stand in the census");
    const convicted = res.findings.map((f) => `${f.path}:${f.line}`).join("\n");
    assert.ok(convicted.includes("Seed.tsx:4"), "bordered Button icon-only specimen must convict");
    assert.ok(convicted.includes("Seed.tsx:8"), "bordered class-carried icon-only specimen must convict");
    assert.ok(convicted.includes("Seed.tsx:9"), "bordered raw icon-only specimen must convict");
    assert.ok(convicted.includes("Seed.tsx:13"), "ancestor-scoped border must convict only inside its scope");
    assert.ok(convicted.includes("Seed.tsx:16"), "bordered ternary-icon specimen must convict");
    // The clean tree: the bordered forms lose their borders.
    writeFile(dir, "src/ui/kit.css", [
      ".ui-btn { display: inline-flex; border: 0; background: transparent; }",
      ".ui-btn-ghost { border-color: transparent; }",
      ".ui-icon-btn { display: inline-flex; border: 0; background: transparent; }",
      ".ui-toolbar-btn { display: inline-flex; border: 0; background: transparent; }",
      ".mini { border: 0; }",
      ".plain { border: 0; }",
      ".zoned .plain { border: 0; }",
      "",
    ].join("\n"));
    const clean = scan(dir);
    assert.equal(clean.verdict, "PASS");
    assert.equal(clean.errors, 0);
    return true;
  }) && withTempDir("gate_iconbtn_member_", (dir) => {
    // The member-composition form: while IconButton composes Button,
    // its consumers carry the Button stack and convict on its border
    // even when the member's own class carries none.
    writeFile(dir, "src/main.tsx", [
      'import kitCss from "./ui/kit.css";',
      'import { Seed } from "./views/Seed";',
      "void kitCss; void Seed;",
      "",
    ].join("\n"));
    writeFile(dir, "src/ui/kit.css", [
      ".ui-btn { display: inline-flex; border: 1px solid rgb(0 0 0); }",
      ".ui-icon-btn { min-width: 36px; padding: 0; }",
      "",
    ].join("\n"));
    writeFile(dir, "src/ui/primitives/IconButton.tsx", [
      'import { Button } from "./Button";',
      'import { Icon } from "./Icon";',
      "export function IconButton({ icon, label }: { icon: unknown; label: string }) {",
      '  return (<Button aria-label={label} className="ui-icon-btn"><Icon as={icon} size={14} /></Button>);',
      "}",
      "",
    ].join("\n"));
    writeFile(dir, "src/views/Seed.tsx", [
      'import { X } from "lucide-react";',
      'import { IconButton } from "../ui/primitives/IconButton";',
      "export function Seed() {",
      '  return (<div><IconButton icon={X} label="Close" /></div>);',
      "}",
      "",
    ].join("\n"));
    const res = scan(dir);
    assert.equal(res.verdict, "FAIL");
    assert.equal(res.errors, 1);
    assert.ok(res.findings[0].detail.includes("ui-btn"), "the composed Button stack must be the convicted ground");
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
