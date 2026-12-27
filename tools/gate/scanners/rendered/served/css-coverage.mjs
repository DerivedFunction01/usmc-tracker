/**
 * Scanner: css-coverage
 * Rule: RENDERED-CSS-COVERAGE (docs/SCANNERS.md, Shell & Apparatus family).
 *
 * Every class a shipped component carries must stand as a rule in a
 * stylesheet the build loads. The loaded set is derived, not listed:
 * the .css modules reachable from the src/main.tsx import graph,
 * which is exactly the set the build inlines as text and injectStyle
 * injects (build.mjs loads .css as text through the same graph). A
 * sheet standing on disk that no module imports is not loaded and
 * covers nothing.
 *
 * Carried classes are read from the component sources (src/**.tsx):
 * className attribute expressions, the same-file compositions that
 * feed them (array/ternary/template compositions assigned to a
 * variable a className expression uses), and *ClassName object
 * properties carrying literals. A token applied only in conditional
 * positions (ternary branches, template interpolations, && operands)
 * is a state token; any other token is standing-carried.
 *
 * A standing-carried class is covered only by a rest rule: a loaded
 * selector compound that names it positively (never inside :not(...)),
 * carries no pseudo-class or attribute selector, and names no state
 * token beside it. A class standing only in a :not(...) mention, only
 * in state-qualified rules (an .active companion, a :hover or
 * [aria-pressed] form), or in no rule at all convicts - the
 * ui-toolbar-btn case (RP-300), whose only rules were an active-state
 * tint and a :not mention, so the control rendered at the browser
 * default. A state token is covered by any positive mention in a
 * loaded selector; a state token no rule mentions convicts in the
 * same form. A dynamically suffixed family (a template fragment
 * ending at an interpolation, e.g. `ui-toast-${tone}`) is covered
 * when at least one class carrying that head stands under a rest
 * rule in the loaded sheets; a family with no ruled member convicts.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, relPath, runScannerCli, walkFiles, withTempDir, writeFile } from "../../../common.mjs";

export const META = { name: "css-coverage", rule: "RENDERED-CSS-COVERAGE" };
const CLASS_TOKEN = /^-?[_a-zA-Z][_a-zA-Z0-9-]*$/;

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

// ---------- CSS parsing: selector compounds of record ----------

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

function parseCompound(rawCompound) {
  // :not(...) mentions never cover; remove them before reading classes.
  let s = rawCompound;
  let prev = "";
  while (s !== prev) {
    prev = s;
    s = s.replace(/:not\((?:[^()]|\([^()]*\))*\)/g, " ");
  }
  const classes = [...s.matchAll(/\.(-?[_a-zA-Z]+[_a-zA-Z0-9-]*)/g)].map((x) => x[1]);
  const withoutClasses = s.replace(/\.[_a-zA-Z0-9-]+/g, "").replace(/\[[^\]]*\]/g, "");
  return { classes, pseudo: /::?[a-zA-Z-]/.test(withoutClasses), attr: s.includes("[") };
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
    } else {
      cur += c;
    }
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts.map(parseCompound);
}

export function parseCompounds(cssText) {
  const text = cssText.replace(/\/\*[\s\S]*?\*\//g, "");
  const compounds = [];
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
        for (const sel of splitTopLevel(prelude, ",")) {
          for (const comp of splitCompounds(sel)) compounds.push(comp);
        }
        // Nested rules (a body holding its own blocks) define their
        // classes too; & reads as the parent element, classless here.
        const body = text.slice(k + 1, end - 1);
        if (body.includes("{")) {
          const nested = body.replace(/&/g, "*");
          for (const comp of parseCompounds(nested)) compounds.push(comp);
        }
      }
      j = end;
    }
  }
  walk(0, n);
  return compounds;
}

// ---------- carried classes: the component sources ----------

// Index of the '}' matching the '{' at openIdx, string/template aware.
function matchBrace(text, openIdx) {
  let depth = 0;
  for (let j = openIdx; j < text.length; j += 1) {
    const c = text[j];
    if (c === '"' || c === "'" || c === "`") {
      j = skipString(text, j) - 1;
      continue;
    }
    if (c === "{") depth += 1;
    else if (c === "}") { depth -= 1; if (depth === 0) return j; }
  }
  return text.length;
}

function skipString(text, start) {
  const q = text[start];
  let j = start + 1;
  if (q === "`") {
    while (j < text.length) {
      if (text[j] === "\\") { j += 2; continue; }
      if (text[j] === "$" && text[j + 1] === "{") { j = matchBrace(text, j + 1) + 1; continue; }
      if (text[j] === "`") return j + 1;
      j += 1;
    }
    return j;
  }
  while (j < text.length && text[j] !== q) {
    if (text[j] === "\\") j += 1;
    j += 1;
  }
  return j + 1;
}

// Index of the bracket matching the one at openIdx (any of ( [ {),
// string/template aware.
function matchBracket(text, openIdx) {
  const open = text[openIdx];
  const close = open === "(" ? ")" : open === "[" ? "]" : "}";
  let depth = 0;
  for (let j = openIdx; j < text.length; j += 1) {
    const c = text[j];
    if (c === '"' || c === "'" || c === "`") { j = skipString(text, j) - 1; continue; }
    if (c === open) depth += 1;
    else if (c === close) { depth -= 1; if (depth === 0) return j; }
  }
  return text.length;
}

function makeCollector() {
  return { standing: new Set(), conditional: new Set(), heads: new Set(), tails: new Set(), idents: new Set() };
}

function addTokens(collector, str, conditional) {
  for (const tok of str.split(/\s+/)) {
    if (tok && CLASS_TOKEN.test(tok)) {
      (conditional ? collector.conditional : collector.standing).add(tok);
    }
  }
}

const IDENT_STOP = new Set(["true", "false", "null", "undefined", "this"]);

// Walk one expression, collecting the class tokens it carries.
// Literals are held in a pending buffer per comma segment: a '?' at
// this level discards the buffer (it was the ternary's condition,
// whose strings are comparisons, never carried classes) and marks
// the branches conditional; '&&'/'||' discard the buffer (the left
// operand gates) and mark the rest of the segment conditional.
// Bracketed groups recurse as single operands. An identifier is
// registered for one-hop resolution only when it stands at a whole
// token position (the expression itself, an array element, a call
// argument, a ternary branch) and role allows it; an identifier
// interpolated into the middle of a template token is a value
// fragment (a tone, a variant) and is never resolved.
function walkExpr(collector, expr, conditional, role) {
  let buffer = [];
  let inBranch = false;
  let colonPending = false;
  let nestedQ = 0;
  let segCond = false;
  const effective = () => conditional || inBranch || segCond;
  const commit = () => {
    for (const item of buffer) addTokens(collector, item.str, item.cond);
    buffer = [];
  };
  let i = 0;
  while (i < expr.length) {
    const c = expr[i];
    if (c === '"' || c === "'") {
      const end = skipString(expr, i);
      buffer.push({ str: expr.slice(i + 1, end - 1), cond: effective() });
      i = end;
    } else if (c === "`") {
      const end = skipString(expr, i);
      processTemplate(collector, expr.slice(i + 1, end - 1), effective());
      i = end;
    } else if (c === "(" || c === "[" || c === "{") {
      const end = matchBracket(expr, i);
      walkExpr(collector, expr.slice(i + 1, end), effective(), role);
      i = end + 1;
    } else if (c === "?" && expr[i + 1] !== "." && expr[i + 1] !== "?") {
      if (!inBranch) {
        buffer = [];
        inBranch = true;
        colonPending = true;
      } else {
        nestedQ += 1;
      }
      i += 1;
    } else if (c === ":" && inBranch) {
      if (nestedQ > 0) nestedQ -= 1;
      else if (colonPending) colonPending = false;
      i += 1;
    } else if (c === ",") {
      commit();
      inBranch = false;
      colonPending = false;
      nestedQ = 0;
      segCond = false;
      i += 1;
    } else if ((c === "&" && expr[i + 1] === "&") || (c === "|" && expr[i + 1] === "|")) {
      buffer = [];
      segCond = true;
      i += 2;
    } else if (/[_a-zA-Z$]/.test(c)) {
      let j = i;
      while (j < expr.length && /[\w$]/.test(expr[j])) j += 1;
      const ident = expr.slice(i, j);
      if (role === "whole" && !IDENT_STOP.has(ident)) {
        let b = i - 1;
        while (b >= 0 && /\s/.test(expr[b])) b -= 1;
        let a = j;
        while (a < expr.length && /\s/.test(expr[a])) a += 1;
        const before = b < 0 ? "start" : expr[b];
        const after = a >= expr.length ? "end" : expr[a];
        if ("start,[(?:{=".includes(before) && "end,]):?}".includes(after)) {
          collector.idents.add(ident);
        }
      }
      i = j;
    } else {
      i += 1;
    }
  }
  commit();
}

function processTemplate(collector, body, conditional) {
  // Split into static segments and ${...} interpolations.
  const parts = [];
  let seg = "";
  let i = 0;
  while (i < body.length) {
    if (body[i] === "$" && body[i + 1] === "{") {
      parts.push({ str: seg });
      seg = "";
      const end = matchBrace(body, i + 1);
      parts.push({ expr: body.slice(i + 2, end) });
      i = end + 1;
    } else {
      seg += body[i];
      i += 1;
    }
  }
  parts.push({ str: seg });
  parts.forEach((part, idx) => {
    if (part.expr !== undefined) {
      const prevStr = idx > 0 ? parts[idx - 1].str ?? "" : "";
      const nextStr = idx + 1 < parts.length ? parts[idx + 1].str ?? "" : "";
      const atTokenStart = idx === 0 || prevStr === "" || /\s$/.test(prevStr);
      const atTokenEnd = idx + 1 >= parts.length || nextStr === "" || /^\s/.test(nextStr) || nextStr.startsWith("${");
      walkExpr(collector, part.expr, true, atTokenStart && atTokenEnd ? "whole" : "fragment");
      return;
    }
    let str = part.str;
    const fromInterp = idx > 0 && parts[idx - 1].expr !== undefined;
    const toInterp = idx + 1 < parts.length && parts[idx + 1].expr !== undefined;
    if (fromInterp && str && !/^\s/.test(str)) {
      const first = str.split(/\s+/)[0];
      if (first && CLASS_TOKEN.test(`${first}x`)) collector.tails.add(first);
      str = str.slice(first.length);
    }
    if (toInterp && str && !/\s$/.test(str)) {
      const segs = str.split(/\s+/);
      const lastTok = segs[segs.length - 1];
      if (lastTok) collector.heads.add(lastTok);
      str = segs.slice(0, -1).join(" ");
    }
    addTokens(collector, str, conditional);
  });
}

export function extractCarried(text) {
  const collector = makeCollector();
  // className attribute expressions.
  const cnRe = /className\s*=\s*/g;
  let m;
  while ((m = cnRe.exec(text)) !== null) {
    const i = cnRe.lastIndex;
    if (text[i] === "{") {
      const end = matchBrace(text, i);
      walkExpr(collector, text.slice(i + 1, end), false, "whole");
      cnRe.lastIndex = end;
    } else if (text[i] === '"' || text[i] === "'") {
      const end = skipString(text, i);
      addTokens(collector, text.slice(i + 1, end - 1), false);
      cnRe.lastIndex = end;
    }
  }
  // *ClassName object properties carrying a literal.
  const propRe = /[A-Za-z_$][\w$]*[Cc]lass[Nn]ame\s*:\s*/g;
  while ((m = propRe.exec(text)) !== null) {
    const i = propRe.lastIndex;
    if (text[i] === '"' || text[i] === "'" || text[i] === "`") {
      const end = skipString(text, i);
      if (text[i] === "`") processTemplate(collector, text.slice(i + 1, end - 1), false);
      else addTokens(collector, text.slice(i + 1, end - 1), false);
      propRe.lastIndex = end;
    }
  }
  // One hop: same-file variables a className expression names.
  const resolved = new Set();
  const queue = [...collector.idents];
  while (queue.length > 0) {
    const ident = queue.pop();
    if (resolved.has(ident)) continue;
    resolved.add(ident);
    const declRe = new RegExp(`(?:const|let|var)\\s+${ident.replace(/\$/g, "\\$")}\\s*(?::[^=;]+)?=\\s*`);
    const dm = declRe.exec(text);
    if (!dm) continue;
    const start = dm.index + dm[0].length;
    // Capture the initializer: to the semicolon at depth 0, bounded.
    let depth = 0;
    let end = start;
    for (; end < Math.min(text.length, start + 2000); end += 1) {
      const ch = text[end];
      if (ch === '"' || ch === "'" || ch === "`") { end = skipString(text, end) - 1; continue; }
      if (ch === "(" || ch === "[" || ch === "{") depth += 1;
      else if (ch === ")" || ch === "]" || ch === "}") depth -= 1;
      else if (ch === ";" && depth <= 0) break;
    }
    // Shape gate: an initializer is walked as a class composition
    // only in the forms that carry classes - an array, a string or
    // template, a call, or a top-level ternary. A boolean or value
    // derivation (mono || type === "number") carries none, and its
    // comparison literals are values, not classes.
    const init = text.slice(start, end).trim();
    let initDepth = 0;
    let topTernary = false;
    for (let k = 0; k < init.length; k += 1) {
      const ch = init[k];
      if (ch === '"' || ch === "'" || ch === "`") { k = skipString(init, k) - 1; continue; }
      if (ch === "(" || ch === "[" || ch === "{") initDepth += 1;
      else if (ch === ")" || ch === "]" || ch === "}") initDepth -= 1;
      else if (ch === "?" && initDepth === 0 && init[k + 1] !== "." && init[k + 1] !== "?") { topTernary = true; break; }
    }
    const classForm = /^[[("'`]/.test(init) || /^[A-Za-z_$][\w$]*\s*\(/.test(init) || topTernary;
    if (!classForm) continue;
    walkExpr(collector, text.slice(start, end), false, "whole");
    for (const id of collector.idents) if (!resolved.has(id)) queue.push(id);
  }
  return collector;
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
  let compounds = [];
  for (const sheet of sheets) {
    compounds = compounds.concat(parseCompounds(fs.readFileSync(sheet, "utf8")));
  }
  const sheetClasses = new Set();
  for (const comp of compounds) for (const cl of comp.classes) sheetClasses.add(cl);

  const standing = new Map(); // token -> first carrying file (rel)
  const conditional = new Map();
  const heads = new Map();
  const tails = new Map();
  const files = walkFiles(path.join(root, "src"), [".tsx"]);
  for (const file of files) {
    const rel = relPath(root, file);
    const got = extractCarried(fs.readFileSync(file, "utf8"));
    for (const t of got.standing) if (!standing.has(t)) standing.set(t, rel);
    for (const t of got.conditional) if (!conditional.has(t)) conditional.set(t, rel);
    for (const h of got.heads) if (!heads.has(h)) heads.set(h, rel);
    for (const t of got.tails) if (!tails.has(t)) tails.set(t, rel);
  }
  const stateOnly = new Set([...conditional.keys()].filter((t) => !standing.has(t)));

  const hasRestRule = (cls) => compounds.some((comp) =>
    comp.classes.includes(cls) && !comp.pseudo && !comp.attr &&
    comp.classes.every((d) => d === cls || !stateOnly.has(d)));
  const hasAnyMention = (cls) => compounds.some((comp) => comp.classes.includes(cls));

  for (const [cls, rel] of [...standing.entries()].sort()) {
    if (hasRestRule(cls)) continue;
    findings.push(makeFinding({
      rule: META.rule, path: rel, severity: "error",
      category: hasAnyMention(cls) ? "state-qualified-only" : "undefined-class",
      detail: `class ${cls} is carried by a shipped component but stands as no rest rule in any loaded stylesheet (${sheets.length} sheets derived from the entry import graph); it renders at the browser default or only in a state the sheets qualify`,
    }));
  }
  for (const cls of [...stateOnly].sort()) {
    if (hasAnyMention(cls)) continue;
    findings.push(makeFinding({
      rule: META.rule, path: conditional.get(cls), severity: "error", category: "undefined-state-class",
      detail: `state class ${cls} is applied conditionally by a shipped component but stands in no rule in any loaded stylesheet`,
    }));
  }
  for (const [head, rel] of [...heads.entries()].sort()) {
    const covered = [...sheetClasses].some((k) => k.startsWith(head) && hasRestRule(k));
    if (covered) continue;
    findings.push(makeFinding({
      rule: META.rule, path: rel, severity: "error", category: "undefined-dynamic-family",
      detail: `dynamically suffixed class family ${head}* is rendered by a shipped component but no class carrying that head stands under a rest rule in any loaded stylesheet`,
    }));
  }
  for (const [tail, rel] of [...tails.entries()].sort()) {
    const covered = [...sheetClasses].some((k) => k.endsWith(tail) && hasRestRule(k));
    if (covered) continue;
    findings.push(makeFinding({
      rule: META.rule, path: rel, severity: "error", category: "undefined-dynamic-family",
      detail: `dynamically prefixed class family *${tail} is rendered by a shipped component but no class carrying that tail stands under a rest rule in any loaded stylesheet`,
    }));
  }

  return formatResult({
    name: META.name,
    population: {
      sheets: sheets.length,
      files: files.length,
      carried: standing.size + stateOnly.size,
      standing: standing.size,
      state_only: stateOnly.size,
      dynamic_heads: heads.size + tails.size,
      compounds: compounds.length,
    },
    findings,
  });
}

export function selfTest() {
  return withTempDir("gate_csscov_", (dir) => {
    writeFile(dir, "src/main.tsx", [
      'import kitCss from "./ui/kit.css";',
      'import { Seed } from "./views/Seed";',
      "void kitCss; void Seed;",
      "",
    ].join("\n"));
    writeFile(dir, "src/ui/kit.css", [
      ".ok-btn { display: inline-flex; border: 0; }",
      ".stateful-btn.active { background: rgb(1 2 3 / 0.1); }",
      ".wrap:not(.ghost-btn) { margin: 0; }",
      ".phantom-btn:hover { background: rgb(1 2 3 / 0.1); }",
      ".dyn-ok { color: inherit; }",
      "",
    ].join("\n"));
    // A sheet standing on disk but never imported covers nothing.
    writeFile(dir, "src/ui/unloaded.css", ".absent-btn { color: red; }\n");
    writeFile(dir, "src/views/Seed.tsx", [
      "export function Seed({ on, tone }: { on: boolean; tone: string }) {",
      "  return (<div>",
      '    <button className="ok-btn">ok</button>',
      '    <button className="stateful-btn">stateful</button>',
      '    <button className="ghost-btn">ghost</button>',
      '    <button className="phantom-btn">phantom</button>',
      '    <button className="absent-btn">absent</button>',
      '    <span className={on ? "active" : ""} />',
      '    <span className={on ? "is-lit" : ""} />',
      "    <span className={`dyn-${tone}`} />",
      "    <span className={`void-${tone}`} />",
      "  </div>);",
      "}",
      "",
    ].join("\n"));
    const res = scan(dir);
    assert.equal(res.verdict, "FAIL");
    const convicted = res.findings.map((f) => f.detail).join("\n");
    for (const name of ["stateful-btn", "ghost-btn", "phantom-btn", "absent-btn", "is-lit", "void-"]) {
      assert.ok(convicted.includes(name), `seeded conviction missing: ${name}`);
    }
    assert.equal(res.errors, 6);
    // The clean tree: every carried class under a rest rule.
    writeFile(dir, "src/ui/kit.css", [
      ".ok-btn { display: inline-flex; border: 0; }",
      ".stateful-btn { display: inline-flex; }",
      ".stateful-btn.active { background: rgb(1 2 3 / 0.1); }",
      ".ghost-btn { color: inherit; }",
      ".phantom-btn { color: inherit; }",
      ".absent-btn { color: inherit; }",
      ".is-lit { color: inherit; }",
      ".dyn-ok { color: inherit; }",
      ".void-ok { color: inherit; }",
      "",
    ].join("\n"));
    const clean = scan(dir);
    assert.equal(clean.verdict, "PASS");
    assert.equal(clean.errors, 0);
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
