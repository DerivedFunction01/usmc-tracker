#!/usr/bin/env node
// Served-vocabulary scanner: the internal-vocabulary census over the
// strings the app serves on its faces. Population: TS-AST text strings
// (string literals, template static parts, JSX text) over src/**/*.{ts,tsx},
// plus the display fields (display_name, short_label) of each pack's
// pack-manifest.json and manifest.json. Screens: (a) internal programme
// vocabulary (wave forms, checkpoint, stand-in, union, lane, fixture,
// synthetic, seed, register row ids), (b) version strings and assembled
// version/hash label fragments, (c) explanatory prose, position-scoped
// (any-position multi-sentence or long-sentence strings, HelpPopover
// children, hint/title attribute literals, static-only paragraphs).
// The vocabulary is carried as data in tools/gate/scanners/data/
// served-vocabulary.json. Readings, each narrow and mechanical in the
// SEP-004 sense: module specifiers are not text (AST position); a
// key-shaped string (no whitespace, key characters only) is a stored
// key, class name, path, or schema tag, never a served label; strings
// opening with a refusal or absence prefix carried in the data file
// are operative text fired on a refused act or an honest absence, not
// explanation; the checklist-template home (src/core/domain/plan/
// checklistTemplates/) is content of record, the manuals' own text;
// src/adapters/ is adapter protocol text, outside the face population.
// Deliberately not terms: "candidate" (the Identify surface's domain
// noun for a match candidate), "gate" (the work domains' own stage
// vocabulary), "proxy" (the register's basis classification family,
// served through the label home). server/ stands outside the face
// population: its health version field is the deployment's own
// version reading, consumed by tooling. Further readings, each
// narrow: a string opening with a SQL verb (or a template part of
// such a statement) is a database statement, not text; a template
// composing a *_PROMPT* export is a payload to the operator's model
// endpoint, not face text; string elements of a *LEGEND* array or a
// legendRows property are export-file metadata rows (the workbook's
// veryHidden _META sheet), exempt from the prose screens only; the
// stand-in term is the hyphenated noun form - the verb phrase
// "stand in" is the house absence idiom ("No X stand in this
// population"), not the term; a static paragraph opening with
// "Import a " is the absence-pointer form (the act that opens the
// surface standing in its empty state), not explanation; a hint/title string in list form
// (comma-separated segments of at most four words each, four or
// more segments) is a legend of names, not a sentence.
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { extname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const VOCAB_PATH = join(fileURLToPath(new URL(".", import.meta.url)), "data", "served-vocabulary.json");

const SKIP_DIRS = new Set(["node_modules", ".git", "__pycache__", ".venv", "dist", "dist-hosted", "dist-ssr"]);
const SCAN_EXTENSIONS = new Set([".ts", ".tsx"]);
const EXCLUDED_PREFIXES = [
  "src/adapters/",
  "src/core/domain/plan/checklistTemplates/",
];
const MANIFEST_DISPLAY_FIELDS = ["display_name", "short_label"];
const KEY_SHAPED_RE = /^[A-Za-z0-9][A-Za-z0-9\-_/.:#[\]]*$/;
const STATIC_PARA_TAGS = new Set(["p", "span", "div"]);

function loadVocabulary() {
  const data = JSON.parse(readFileSync(VOCAB_PATH, "utf8"));
  const compile = (list) => (list || []).map((e) => ({ name: e.name, rx: new RegExp(e.pattern, e.flags || "") }));
  return {
    internalPatterns: compile(data.internalPatterns),
    versionPatterns: compile((data.versionPatterns || []).filter((e) => !e.fragment)),
    fragmentPatterns: compile((data.versionPatterns || []).filter((e) => e.fragment)),
    refusalPrefixes: data.refusalPrefixes || [],
    absencePointerPrefixes: data.absencePointerPrefixes || [],
    codePrefixes: data.codePrefixes || [],
    prose: data.prose || {},
  };
}

function loadTs() {
  const require = createRequire(import.meta.url);
  return require("typescript");
}

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir).sort()) {
    if (SKIP_DIRS.has(name)) continue;
    const full = join(dir, name);
    let st;
    try {
      st = statSync(full);
    } catch {
      continue;
    }
    if (st.isDirectory()) walk(full, out);
    else if (st.isFile()) out.push(full);
  }
  return out;
}

function isKeyShaped(text) {
  return !/\s/.test(text) && KEY_SHAPED_RE.test(text);
}

function wordCount(text) {
  const t = text.trim();
  return t ? t.split(/\s+/).filter(Boolean).length : 0;
}

function sentenceCount(text) {
  const m = text.match(/[.!?]+(?=\s|$)/g);
  return m ? m.length : 0;
}

function opensWithReading(text, prefixes) {
  const t = text.trimStart();
  return prefixes.some((p) => t.startsWith(p));
}

function isModuleSpecifier(ts, node) {
  const parent = node.parent;
  if (!parent) return false;
  if ((ts.isImportDeclaration(parent) || ts.isExportDeclaration(parent)) && parent.moduleSpecifier === node) return true;
  if (ts.isCallExpression(parent) && parent.arguments[0] === node) {
    const expr = parent.expression;
    if (ts.isIdentifier(expr) && expr.text === "require") return true;
    if (expr.kind === ts.SyntaxKind.ImportKeyword) return true;
  }
  return false;
}

function opensWithCode(text, codePrefixes) {
  const t = text.replace(/^\s+/, "");
  return codePrefixes.some((p) => t.startsWith(p));
}

function extractStrings(ts, file, rel, sourceText, codePrefixes) {
  const kind = file.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(file, sourceText, ts.ScriptTarget.Latest, true, kind);
  const entries = [];
  const add = (text, node, position, kind, code) => {
    if (typeof text !== "string") return;
    const t = text.replace(/\s+/g, " ").trim();
    if (!t) return;
    const lc = sf.getLineAndCharacterOfPosition(node.getStart());
    entries.push({ text: t, file: rel, line: lc.line + 1, position, kind, code: !!code });
  };

  const visit = (node, ctx) => {
    let { position, code } = ctx;
    if (ts.isVariableDeclaration(node) && /PROMPT/.test(node.name.getText())) {
      position = "payload";
    }
    if (ts.isArrayLiteralExpression(node)) {
      const parent = node.parent;
      if (
        (parent && ts.isVariableDeclaration(parent) && /LEGEND/.test(parent.name.getText()))
        || (parent && ts.isPropertyAssignment(parent) && parent.name.getText() === "legendRows")
      ) {
        position = "file-meta";
      }
    }
    if (ts.isJsxElement(node)) {
      const tag = node.openingElement.tagName.getText();
      if (tag === "HelpPopover") position = "popover";
    }
    if (ts.isJsxAttribute(node)) {
      const name = node.name.getText();
      if (name === "hint" || name === "title") position = "attr";
    }
    if (ts.isStringLiteral(node)) {
      if (!isModuleSpecifier(ts, node)) add(node.text, node, position, "literal", code || opensWithCode(node.text, codePrefixes));
    } else if (ts.isNoSubstitutionTemplateLiteral(node)) {
      if (!isModuleSpecifier(ts, node)) add(node.text, node, position, "template", code || opensWithCode(node.text, codePrefixes));
    } else if (ts.isTemplateExpression(node)) {
      const stmtCode = code || opensWithCode(node.head.text, codePrefixes);
      add(node.head.text, node, position, "template", stmtCode);
      for (const span of node.templateSpans) add(span.literal.text, span.literal, position, "template", stmtCode);
    } else if (ts.isJsxText(node)) {
      let p = position;
      if (p === "general") {
        const parent = node.parent;
        if (
          parent && ts.isJsxElement(parent)
          && STATIC_PARA_TAGS.has(parent.openingElement.tagName.getText())
          && parent.children.every((c) => ts.isJsxText(c))
        ) {
          p = "static-para";
        }
      }
      add(node.text, node, p, "jsx", code);
    }
    node.forEachChild((child) => visit(child, { position, code }));
  };
  visit(sf, { position: "general", code: false });
  return entries;
}

function isListForm(text) {
  const segments = text.split(",").map((s) => s.trim()).filter(Boolean);
  return segments.length >= 4 && segments.every((s) => wordCount(s) <= 4);
}

function screenEntry(entry, vocab, hits) {
  const { text } = entry;
  if (entry.position === "payload" || entry.code) return;
  const base = { file: entry.file, line: entry.line, text: text.slice(0, 140) };
  // Assembled-label fragments stand in JSX text and template parts,
  // positions where a bare "Version"/"Hash" token is a label fragment
  // awaiting its interpolated value, never a stored key: the fragment
  // screen runs before the key-shaped reading.
  if (entry.kind === "jsx" || entry.kind === "template") {
    for (const { name, rx } of vocab.fragmentPatterns) {
      if (rx.test(text)) {
        hits.push({ ...base, type: name, rule_id: "VOCAB-002" });
        return;
      }
    }
  }
  if (isKeyShaped(text)) return;
  for (const { name, rx } of vocab.internalPatterns) {
    if (rx.test(text)) {
      hits.push({ ...base, type: name, rule_id: "VOCAB-001" });
      return;
    }
  }
  for (const { name, rx } of vocab.versionPatterns) {
    if (rx.test(text)) {
      hits.push({ ...base, type: name, rule_id: "VOCAB-002" });
      return;
    }
  }
  if (opensWithReading(text, vocab.refusalPrefixes)) return;
  if (entry.position === "file-meta") return;
  const prose = vocab.prose;
  const words = wordCount(text);
  const sentences = sentenceCount(text);
  if (sentences >= 2) {
    hits.push({ ...base, type: "prose_multi_sentence", rule_id: "VOCAB-003" });
    return;
  }
  if (sentences >= 1 && words >= (prose.longSentenceWords || 20)) {
    hits.push({ ...base, type: "prose_long_sentence", rule_id: "VOCAB-003" });
    return;
  }
  if (entry.position === "popover") {
    if ((words >= (prose.popoverSentenceWords || 5) && sentences >= 1) || words >= (prose.popoverMaxWords || 9)) {
      hits.push({ ...base, type: "prose_popover", rule_id: "VOCAB-003" });
    }
  } else if (entry.position === "attr") {
    if ((words >= (prose.attrSentenceWords || 4) && sentences >= 1) || /[.!?]\s+[A-Z]/.test(text) || (words >= (prose.attrMaxWords || 9) && !isListForm(text))) {
      hits.push({ ...base, type: "prose_attr", rule_id: "VOCAB-003" });
    }
  } else if (entry.position === "static-para") {
    if (opensWithReading(text, vocab.absencePointerPrefixes)) return;
    if (words >= (prose.staticParaWords || 10) && sentences >= 1) {
      hits.push({ ...base, type: "prose_static_paragraph", rule_id: "VOCAB-003" });
    }
  }
}

export function scanServedVocabulary(repoRoot) {
  const root = resolve(repoRoot);
  const fail = (error, text) => ({
    verdict: "FAIL",
    error,
    files_scanned: 0,
    strings_scanned: 0,
    counts: {},
    hits: [{ file: root, line: 0, type: "fail_closed", rule_id: "VOCAB-000", text }],
  });
  if (!existsSync(root) || !statSync(root).isDirectory()) {
    return fail("FAIL_CLOSED_TARGET_NOT_FOUND", `Target directory does not exist: ${root}`);
  }
  let vocab;
  try {
    vocab = loadVocabulary();
  } catch {
    return fail("FAIL_CLOSED_NO_VOCABULARY", `Vocabulary data file unreadable: ${VOCAB_PATH}`);
  }
  let ts;
  try {
    ts = loadTs();
  } catch {
    return fail("FAIL_CLOSED_NO_PARSER", "The typescript module is not resolvable from the scanner home.");
  }

  const srcDir = join(root, "src");
  const files = walk(srcDir).filter((f) => SCAN_EXTENSIONS.has(extname(f).toLowerCase()));
  if (files.length === 0) {
    return fail("FAIL_CLOSED_ZERO_FILES_SCANNED", "Fail-closed: 0 source files scanned under src/.");
  }

  const entries = [];
  let filesScanned = 0;
  for (const file of files) {
    const rel = relative(root, file).replace(/\\/g, "/");
    if (EXCLUDED_PREFIXES.some((p) => rel.startsWith(p))) continue;
    let text;
    try {
      text = readFileSync(file, "utf8");
    } catch {
      continue;
    }
    filesScanned += 1;
    entries.push(...extractStrings(ts, file, rel, text, vocab.codePrefixes));
  }

  // Pack display fields: the names a pack serves on the face.
  const packsDir = join(root, "packs");
  if (existsSync(packsDir) && statSync(packsDir).isDirectory()) {
    for (const pack of readdirSync(packsDir).sort()) {
      for (const manifestName of ["pack-manifest.json", "manifest.json"]) {
        const mp = join(packsDir, pack, manifestName);
        if (!existsSync(mp)) continue;
        let data;
        try {
          data = JSON.parse(readFileSync(mp, "utf8"));
        } catch {
          continue;
        }
        const rel = relative(root, mp).replace(/\\/g, "/");
        for (const field of MANIFEST_DISPLAY_FIELDS) {
          if (typeof data[field] === "string" && data[field].trim()) {
            entries.push({ text: data[field].replace(/\s+/g, " ").trim(), file: rel, line: 1, position: "general" });
          }
        }
      }
    }
  }

  if (entries.length === 0) {
    return fail("FAIL_CLOSED_EMPTY_POPULATION", "Fail-closed: the served-string population is empty.");
  }

  const hits = [];
  for (const entry of entries) screenEntry(entry, vocab, hits);
  const counts = {};
  for (const h of hits) counts[h.type] = (counts[h.type] || 0) + 1;
  return {
    verdict: hits.length === 0 ? "PASS" : "FAIL",
    files_scanned: filesScanned,
    strings_scanned: entries.length,
    counts,
    hits,
  };
}

export function runSelfCheck() {
  const td = mkdtempSync(join(tmpdir(), "served-vocab-check-"));
  const checks = {};
  try {
    // 1. Fail-closed on missing target.
    const missingRes = scanServedVocabulary(join(td, "does-not-exist"));
    checks.fail_closed_missing_dir = missingRes.verdict === "FAIL" && missingRes.error === "FAIL_CLOSED_TARGET_NOT_FOUND";

    // 2. Fail-closed on zero source files.
    const emptyDir = join(td, "empty");
    mkdirSync(join(emptyDir, "src"), { recursive: true });
    const emptyRes = scanServedVocabulary(emptyDir);
    checks.fail_closed_zero_files = emptyRes.verdict === "FAIL" && emptyRes.error === "FAIL_CLOSED_ZERO_FILES_SCANNED";

    // 3. Clean fixture passes whole: shippable labels, an absence
    // sentence, a refusal message, key-shaped strings (including the
    // wave-a storage keys), a waveA module specifier, a class list.
    const cleanDir = join(td, "clean");
    mkdirSync(join(cleanDir, "src", "views"), { recursive: true });
    mkdirSync(join(cleanDir, "packs", "any-pack"), { recursive: true });
    writeFileSync(
      join(cleanDir, "src", "views", "Panel.tsx"),
      [
        'import { bundle } from "../../core/ports/waveA/waveABundle";',
        'export const stateKey = "tracker-wave-a-state-v2";',
        'export const snapshotKey = "wave-a";',
        "export function Panel() {",
        "  return (",
        '    <section className="ui-panel is-active">',
        "      <h2>Backup .json</h2>",
        "      <p>No records pack stands loaded.</p>",
        "      <p>Cycle programme</p>",
        "      <p>Import a records pack to open sessions.</p>",
        '      <span title="Paper">Paper</span>',
        "    </section>",
        "  );",
        "}",
        'export const refusal = "Upload refused: the file is not a pack.";',
        'export const lockout = "CAL OVERDUE - LOCKED. Enter a supervisor waiver reference to override calibration lockout.";',
        "",
      ].join("\n")
    );
    writeFileSync(
      join(cleanDir, "packs", "any-pack", "pack-manifest.json"),
      JSON.stringify({ pack_id: "any-pack", display_name: "Generic Facility Structures" }) + "\n"
    );
    const cleanRes = scanServedVocabulary(cleanDir);
    checks.clean_fixture_passes = cleanRes.verdict === "PASS" && cleanRes.hits.length === 0;

    // 4. Seeded convictions, one file per class instance.
    const dirtyDir = join(td, "dirty");
    mkdirSync(join(dirtyDir, "src"), { recursive: true });
    writeFileSync(
      join(dirtyDir, "src", "popover.tsx"),
      'export const a = () => <HelpPopover label="Storage help">Browser storage is a cache, not the record. Export records and asset-delta packs to save changes.</HelpPopover>;\n'
    );
    writeFileSync(
      join(dirtyDir, "src", "paragraph.tsx"),
      "export const b = () => <p>Review is a second role's act: the counter cannot review their own count.</p>;\n"
    );
    writeFileSync(
      join(dirtyDir, "src", "rowid.ts"),
      'export const c = "Register row RP-123 stands open";\n'
    );
    writeFileSync(
      join(dirtyDir, "src", "version.tsx"),
      'export const d = "Build 3.35.0 stands";\nexport const e = () => <span>Version {props.v}</span>;\n'
    );
    writeFileSync(
      join(dirtyDir, "src", "wave.ts"),
      'export const f = "Wave B pull sheets";\n'
    );
    writeFileSync(
      join(dirtyDir, "src", "standin.ts"),
      'export const g = "Stand-in photo";\n'
    );
    writeFileSync(
      join(dirtyDir, "src", "seed.ts"),
      'export const h = "Seed pull sheet";\n'
    );
    const dirtyRes = scanServedVocabulary(dirtyDir);
    const dirtyTypes = new Set(dirtyRes.hits.map((h) => h.type));
    checks.dirty_fixture_fails = dirtyRes.verdict === "FAIL";
    checks.catches_popover_prose = dirtyRes.hits.some((h) => h.file === "src/popover.tsx" && h.rule_id === "VOCAB-003");
    checks.catches_static_paragraph_prose = dirtyRes.hits.some((h) => h.file === "src/paragraph.tsx" && h.type === "prose_static_paragraph");
    checks.catches_row_id = dirtyTypes.has("register_row_id");
    checks.catches_version_string = dirtyTypes.has("semver");
    checks.catches_version_fragment = dirtyTypes.has("version_label_fragment");
    checks.catches_wave_term = dirtyTypes.has("wave_term");
    checks.catches_stand_in_term = dirtyTypes.has("stand_in_term");
    checks.catches_seed_term = dirtyTypes.has("seed_term");

    const allOk = Object.values(checks).every(Boolean);
    return {
      verdict: allOk ? "PASS" : "FAIL",
      checks,
      clean_strings_scanned: cleanRes.strings_scanned,
      dirty_counts: dirtyRes.counts,
    };
  } finally {
    rmSync(td, { recursive: true, force: true });
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args.includes("--self-check") || args.includes("--self-test")) {
    const res = runSelfCheck();
    console.log(JSON.stringify(res, null, 2));
    process.exit(res.verdict === "PASS" ? 0 : 1);
  }
  const tIdx = args.indexOf("--target");
  const root = (tIdx >= 0 && args[tIdx + 1]) ? args[tIdx + 1] : (args.find((a) => !a.startsWith("-")) || process.cwd());
  const res = scanServedVocabulary(root);
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.verdict === "PASS" ? 0 : 1);
}
