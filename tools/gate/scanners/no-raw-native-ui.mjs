#!/usr/bin/env node
/**
 * Fail-closed blocking scanner enforcing unified UI kit primitives in consumer
 * TSX/JSX files (zero raw native form/action elements outside src/ui/).
 *
 * Scanned directories: src/themes/, src/views/, src/features/, src/components/, src/pages/
 * Exempted directory:  src/ui/ (unified kit primitive wrappers)
 *
 * Strictly fail-closed: exits non-zero (1) if target directory does not exist
 * or files_scanned === 0.
 *
 * Usage:
 *   node no-raw-native-ui.mjs [--root DIR | --target DIR | DIR] [--json] [--strict-layout]
 *   node no-raw-native-ui.mjs --self-check
 */
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const SKIP_DIRS = new Set([
  "node_modules",
  ".git",
  "__pycache__",
  ".venv",
  "dist-ssr",
]);

const CONSUMER_SUBDIRS = [
  "src/themes",
  "src/views",
  "src/features",
  "src/components",
  "src/pages",
];

const EXEMPT_PREFIXES = ["src/ui"];

const SCAN_EXTENSIONS = new Set([".tsx", ".jsx"]);

const BANNED_ELEMENTS = {
  button: { replacement: "Button/IconButton", rule_id: "UI-RAW-001" },
  select: { replacement: "Select/DataSelect", rule_id: "UI-RAW-002" },
  input: { replacement: "Input/Field", rule_id: "UI-RAW-003" },
  textarea: { replacement: "Textarea/Field", rule_id: "UI-RAW-004" },
  dialog: { replacement: "Modal/Drawer/Sheet", rule_id: "UI-RAW-005" },
};

const LAYOUT_ELEMENTS = {
  header: { replacement: "ShellHeader/PageHeader", rule_id: "UI-RAW-101" },
  table: { replacement: "DataTable/Table", rule_id: "UI-RAW-102" },
};

const ALL_TRACKED_ELEMENTS = { ...BANNED_ELEMENTS, ...LAYOUT_ELEMENTS };

const TAG_OPEN_RE = /^<(button|select|input|textarea|dialog|header|table)(?=[\s>/]|$)/;

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name);
    let st;
    try {
      st = statSync(full);
    } catch {
      continue;
    }
    if (st.isDirectory()) {
      if (SKIP_DIRS.has(name)) continue;
      walk(full, out);
    } else if (st.isFile()) {
      out.push(full);
    }
  }
  return out;
}

function isExempt(rel) {
  return EXEMPT_PREFIXES.some((prefix) => rel === prefix || rel.startsWith(`${prefix}/`));
}

function collectFiles(repoRoot) {
  const seen = new Set();
  const files = [];

  for (const sub of CONSUMER_SUBDIRS) {
    const subDir = join(repoRoot, sub);
    if (!existsSync(subDir) || !statSync(subDir).isDirectory()) continue;
    for (const f of walk(subDir)) {
      const norm = resolve(f);
      if (seen.has(norm)) continue;
      if (!SCAN_EXTENSIONS.has(extname(norm).toLowerCase())) continue;
      const rel = relative(repoRoot, norm).replace(/\\/g, "/");
      if (isExempt(rel)) continue;
      seen.add(norm);
      files.push(norm);
    }
  }

  return files;
}

/**
 * Extract the opening tag slice from index `start` (at '<') through its
 * closing '>' (or up to maxLen chars), ignoring '>' inside quoted strings.
 */
function readTagSnippet(source, start, maxLen = 300) {
  let i = start;
  const limit = Math.min(source.length, start + maxLen);
  let quote = null;
  let braceDepth = 0;
  while (i < limit) {
    const ch = source[i];
    if (quote) {
      if (ch === "\\") {
        i += 2;
        continue;
      }
      if (ch === quote) quote = null;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === "{") {
      braceDepth += 1;
    } else if (ch === "}") {
      if (braceDepth > 0) braceDepth -= 1;
    } else if (ch === ">" && braceDepth === 0) {
      return source.slice(start, i + 1);
    }
    i += 1;
  }
  return source.slice(start, limit);
}

/**
 * Detect `type="hidden"` or `type="file"` (single, double, or JSX braced string)
 * on raw <input ...> opening tags.
 */
function detectInputSpecialType(tagSnippet) {
  const m = tagSnippet.match(/\btype\s*=\s*(?:"([^"]+)"|'([^']+)'|\{\s*(?:"([^"]+)"|'([^']+)')\s*\})/i);
  if (!m) return null;
  const val = (m[1] || m[2] || m[3] || m[4] || "").trim().toLowerCase();
  if (val === "hidden" || val === "file") return val;
  return null;
}

/**
 * Scan a TSX/JSX source string for raw native HTML opening tags while skipping:
 * - single-line comments (// ...)
 * - block comments (/* ... *\/, which also covers JSX {/* ... *\/})
 * - single-quoted and double-quoted string literals (reset on unescaped newline
 *   so prose apostrophes in JSX text never swallow following elements)
 * - template literal text outside ${...} expressions
 */
function scanSource(source, rel) {
  const findings = [];
  const layoutFindings = [];
  const lines = source.split(/\r?\n/);

  let i = 0;
  let line = 1;
  let inLineComment = false;
  let inBlockComment = false;
  let inQuote = null; // "'" | '"' | null
  // Stack tracks template literal nesting: each entry is the brace depth inside `${...}`.
  const templateBraceStack = [];
  let inTemplateText = false;

  const isWordChar = (c) => /[A-Za-z0-9]/.test(c || "");

  while (i < source.length) {
    const ch = source[i];
    const next = source[i + 1];

    if (ch === "\n") {
      line += 1;
      inLineComment = false;
      // JS single/double-quoted literals cannot span raw unescaped newlines.
      inQuote = null;
      i += 1;
      continue;
    }

    if (inLineComment) {
      i += 1;
      continue;
    }

    if (inBlockComment) {
      if (ch === "*" && next === "/") {
        inBlockComment = false;
        i += 2;
        continue;
      }
      i += 1;
      continue;
    }

    if (inQuote) {
      if (ch === "\\") {
        if (next === "\n") line += 1;
        i += 2;
        continue;
      }
      if (ch === inQuote) {
        inQuote = null;
      }
      i += 1;
      continue;
    }

    if (inTemplateText) {
      if (ch === "\\") {
        if (next === "\n") line += 1;
        i += 2;
        continue;
      }
      if (ch === "`") {
        inTemplateText = false;
        i += 1;
        continue;
      }
      if (ch === "$" && next === "{") {
        inTemplateText = false;
        templateBraceStack.push(0);
        i += 2;
        continue;
      }
      i += 1;
      continue;
    }

    // Inside a template expression `${...}`: track nested braces.
    if (templateBraceStack.length > 0) {
      if (ch === "{") {
        templateBraceStack[templateBraceStack.length - 1] += 1;
      } else if (ch === "}") {
        if (templateBraceStack[templateBraceStack.length - 1] === 0) {
          templateBraceStack.pop();
          inTemplateText = true;
          i += 1;
          continue;
        }
        templateBraceStack[templateBraceStack.length - 1] -= 1;
      }
    }

    // Comments
    if (ch === "/" && next === "/") {
      inLineComment = true;
      i += 2;
      continue;
    }
    if (ch === "/" && next === "*") {
      inBlockComment = true;
      i += 2;
      continue;
    }

    // Strings (skip prose apostrophes like `User's` or `don't` in JSX text)
    if (ch === '"' || ch === "'") {
      const prev = i > 0 ? source[i - 1] : "";
      if (ch === "'" && isWordChar(prev) && isWordChar(next)) {
        i += 1;
        continue;
      }
      inQuote = ch;
      i += 1;
      continue;
    }

    // Template literal start
    if (ch === "`") {
      inTemplateText = true;
      i += 1;
      continue;
    }

    // Raw HTML/JSX opening tag match
    if (ch === "<") {
      const slice = source.slice(i, i + 16);
      const m = slice.match(TAG_OPEN_RE);
      if (m) {
        const element = m[1];
        const meta = ALL_TRACKED_ELEMENTS[element];
        const snippet = readTagSnippet(source, i);
        const rawLine = (lines[line - 1] || "").trim().slice(0, 140);
        const entry = {
          file: rel,
          line,
          element: `<${element}>`,
          tag: element,
          rule_id: meta.rule_id,
          replacement: meta.replacement,
          text: rawLine,
        };
        if (element === "input") {
          const specialType = detectInputSpecialType(snippet);
          if (specialType) {
            entry.input_type = specialType;
            entry.note = `type="${specialType}"`;
          }
        }
        if (element in BANNED_ELEMENTS) {
          entry.severity = "error";
          findings.push(entry);
        } else {
          entry.severity = "warning";
          layoutFindings.push(entry);
        }
        i += m[0].length;
        continue;
      }
    }

    i += 1;
  }

  return { findings, layoutFindings };
}

function summarizeByFile(items) {
  const byFile = new Map();
  for (const item of items) {
    byFile.set(item.file, (byFile.get(item.file) || 0) + 1);
  }
  return Array.from(byFile.entries())
    .map(([file, count]) => ({ file, count }))
    .sort((a, b) => b.count - a.count || a.file.localeCompare(b.file));
}

export function scanNoRawNativeUi(repoRoot, options = {}) {
  const strictLayout = Boolean(options.strictLayout);
  const root = resolve(repoRoot);

  const counts = {
    button: 0,
    select: 0,
    input: 0,
    input_hidden: 0,
    input_file: 0,
    textarea: 0,
    dialog: 0,
  };
  const layout_counts = {
    header: 0,
    table: 0,
  };

  if (!existsSync(root) || !statSync(root).isDirectory()) {
    return {
      verdict: "FAIL",
      error: "FAIL_CLOSED_TARGET_NOT_FOUND",
      files_scanned: 0,
      strict_layout: strictLayout,
      counts,
      layout_counts,
      top_offending_files: [],
      hits: [
        {
          file: root,
          line: 0,
          element: "fail_closed",
          rule_id: "UI-RAW-000",
          severity: "error",
          replacement: "Provide an existing target directory",
          text: `Target directory does not exist: ${root}`,
        },
      ],
      layout_warnings: [],
    };
  }

  const files = collectFiles(root);
  if (files.length === 0) {
    return {
      verdict: "FAIL",
      error: "FAIL_CLOSED_ZERO_FILES_SCANNED",
      files_scanned: 0,
      strict_layout: strictLayout,
      counts,
      layout_counts,
      top_offending_files: [],
      hits: [
        {
          file: root,
          line: 0,
          element: "fail_closed",
          rule_id: "UI-RAW-000",
          severity: "error",
          replacement: `Ensure consumer .tsx/.jsx files exist under ${CONSUMER_SUBDIRS.join(", ")}`,
          text: "Fail-closed: 0 consumer .tsx/.jsx files scanned outside src/ui/.",
        },
      ],
      layout_warnings: [],
    };
  }

  const hits = [];
  const layoutWarnings = [];

  for (const file of files) {
    const rel = relative(root, file).replace(/\\/g, "/");
    let text;
    try {
      text = readFileSync(file, "utf8");
    } catch {
      continue;
    }
    const { findings, layoutFindings } = scanSource(text, rel);
    for (const f of findings) {
      hits.push(f);
      counts[f.tag] = (counts[f.tag] || 0) + 1;
      if (f.tag === "input" && f.input_type === "hidden") counts.input_hidden += 1;
      if (f.tag === "input" && f.input_type === "file") counts.input_file += 1;
    }
    for (const lf of layoutFindings) {
      if (strictLayout) {
        lf.severity = "error";
        hits.push(lf);
      } else {
        layoutWarnings.push(lf);
      }
      layout_counts[lf.tag] = (layout_counts[lf.tag] || 0) + 1;
    }
  }

  const blockingCount = hits.length;
  const topOffending = summarizeByFile(hits).slice(0, 15);
  const topLayoutFiles = summarizeByFile(layoutWarnings).slice(0, 10);

  return {
    verdict: blockingCount === 0 ? "PASS" : "FAIL",
    files_scanned: files.length,
    scanned_dirs: CONSUMER_SUBDIRS.filter((d) => existsSync(join(root, d))),
    exempt_dirs: EXEMPT_PREFIXES,
    strict_layout: strictLayout,
    counts,
    total_banned_hits: hits.filter((h) => h.tag in BANNED_ELEMENTS).length,
    layout_counts,
    total_layout_hits: layout_counts.header + layout_counts.table,
    top_offending_files: topOffending,
    top_layout_files: topLayoutFiles,
    hits,
    layout_warnings: layoutWarnings,
  };
}

function formatHumanSummary(res) {
  const lines = [];
  lines.push(`no-raw-native-ui: ${res.verdict}`);
  lines.push(`files_scanned: ${res.files_scanned}`);
  if (res.error) lines.push(`error: ${res.error}`);
  lines.push(
    `banned_counts: button=${res.counts.button}, select=${res.counts.select}, input=${res.counts.input} (hidden=${res.counts.input_hidden}, file=${res.counts.input_file}), textarea=${res.counts.textarea}, dialog=${res.counts.dialog}`
  );
  lines.push(
    `layout_counts (${res.strict_layout ? "blocking" : "warning/info"}): header=${res.layout_counts.header}, table=${res.layout_counts.table}`
  );

  if (res.top_offending_files && res.top_offending_files.length > 0) {
    lines.push("top_offending_files:");
    for (const f of res.top_offending_files) {
      lines.push(`  - ${f.file}: ${f.count}`);
    }
  }

  if (res.hits.length > 0) {
    lines.push(`blocking_findings (${res.hits.length}):`);
    for (const h of res.hits.slice(0, 50)) {
      const note = h.note ? ` [${h.note}]` : "";
      lines.push(`  - ${h.file}:${h.line} ${h.element}${note} -> use ${h.replacement}`);
    }
    if (res.hits.length > 50) {
      lines.push(`  ... (${res.hits.length - 50} more; pass --json for full list)`);
    }
  }

  if (res.layout_warnings && res.layout_warnings.length > 0) {
    lines.push(`layout_warnings (${res.layout_warnings.length}):`);
    for (const w of res.layout_warnings.slice(0, 20)) {
      lines.push(`  - ${w.file}:${w.line} ${w.element} -> consider ${w.replacement}`);
    }
    if (res.layout_warnings.length > 20) {
      lines.push(`  ... (${res.layout_warnings.length - 20} more; pass --json for full list)`);
    }
  }

  return lines.join("\n");
}

export function runSelfCheck() {
  const td = mkdtempSync(join(tmpdir(), "no-raw-native-ui-check-"));
  const checks = {};
  try {
    // (a) Fail-closed on missing target directory.
    const missingRes = scanNoRawNativeUi(join(td, "does-not-exist"));
    checks.fail_closed_missing_dir =
      missingRes.verdict === "FAIL" &&
      missingRes.files_scanned === 0 &&
      missingRes.error === "FAIL_CLOSED_TARGET_NOT_FOUND";

    // (b) Fail-closed on 0 .tsx/.jsx files.
    const emptyDir = join(td, "empty");
    mkdirSync(join(emptyDir, "src", "views"), { recursive: true });
    writeFileSync(join(emptyDir, "src", "views", "helper.ts"), "export const x = 1;\n");
    const emptyRes = scanNoRawNativeUi(emptyDir);
    checks.fail_closed_zero_files =
      emptyRes.verdict === "FAIL" &&
      emptyRes.files_scanned === 0 &&
      emptyRes.error === "FAIL_CLOSED_ZERO_FILES_SCANNED";

    // (c) Clean fixture using <Button>/<Select>/<Input> passes rc=0.
    const cleanDir = join(td, "clean");
    mkdirSync(join(cleanDir, "src", "views"), { recursive: true });
    writeFileSync(
      join(cleanDir, "src", "views", "CleanForm.tsx"),
      [
        `import { Button, Input, Select, Textarea, Modal } from "../ui";`,
        `// <button> inside line comment should be ignored`,
        `/* <select> inside block comment should be ignored */`,
        `export function CleanForm() {`,
        `  const example = "<input type=\\"text\\" /> <textarea /> <dialog />";`,
        `  const tmpl = \`<button>ignore me</button>\`;`,
        `  return (`,
        `    <div>`,
        `      {/* <dialog> inside JSX comment should be ignored */}`,
        `      <p>User's settings</p>`,
        `      <Input label="Name" />`,
        `      <Select label="Role" />`,
        `      <Textarea label="Notes" />`,
        `      <Modal title="Info">{example}{tmpl}</Modal>`,
        `      <Button>Save</Button>`,
        `    </div>`,
        `  );`,
        `}`,
        ``,
      ].join("\n")
    );
    const cleanRes = scanNoRawNativeUi(cleanDir);
    checks.clean_fixture_passes =
      cleanRes.verdict === "PASS" && cleanRes.files_scanned === 1 && cleanRes.hits.length === 0;

    // (d) Native <button> inside src/ui/Button.tsx passes rc=0.
    const uiKitDir = join(td, "ui-kit");
    mkdirSync(join(uiKitDir, "src", "ui"), { recursive: true });
    mkdirSync(join(uiKitDir, "src", "views"), { recursive: true });
    writeFileSync(
      join(uiKitDir, "src", "ui", "Button.tsx"),
      `export function Button(props: any) { return <button {...props} />; }\n`
    );
    writeFileSync(
      join(uiKitDir, "src", "views", "Home.tsx"),
      `import { Button } from "../ui/Button";\nexport function Home() { return <Button>Go</Button>; }\n`
    );
    const uiKitRes = scanNoRawNativeUi(uiKitDir);
    checks.exempt_src_ui_passes =
      uiKitRes.verdict === "PASS" && uiKitRes.files_scanned === 1 && uiKitRes.hits.length === 0;

    // (e) Dirty fixture with raw <button>, <select>, <input>, <textarea>, <dialog> in src/views/ fails rc=1 and catches all 5.
    const dirtyDir = join(td, "dirty");
    mkdirSync(join(dirtyDir, "src", "views"), { recursive: true });
    writeFileSync(
      join(dirtyDir, "src", "views", "DirtyView.tsx"),
      [
        `export function DirtyView() {`,
        `  return (`,
        `    <section>`,
        `      <header>Title</header>`,
        `      <button type="button">Raw</button>`,
        `      <select><option>A</option></select>`,
        `      <input type="text" />`,
        `      <textarea rows={2} />`,
        `      <dialog open>Hi</dialog>`,
        `      <table><tbody><tr><td>Cell</td></tr></tbody></table>`,
        `    </section>`,
        `  );`,
        `}`,
        ``,
      ].join("\n")
    );
    const dirtyRes = scanNoRawNativeUi(dirtyDir);
    checks.dirty_fixture_fails =
      dirtyRes.verdict === "FAIL" &&
      dirtyRes.files_scanned === 1 &&
      dirtyRes.counts.button === 1 &&
      dirtyRes.counts.select === 1 &&
      dirtyRes.counts.input === 1 &&
      dirtyRes.counts.textarea === 1 &&
      dirtyRes.counts.dialog === 1;
    checks.layout_warnings_reported =
      dirtyRes.layout_counts.header === 1 &&
      dirtyRes.layout_counts.table === 1 &&
      dirtyRes.layout_warnings.length === 2;

    // Strict layout mode turns <header> and <table> into blocking errors.
    const strictRes = scanNoRawNativeUi(dirtyDir, { strictLayout: true });
    checks.strict_layout_blocks =
      strictRes.verdict === "FAIL" &&
      strictRes.hits.length === 7 &&
      strictRes.layout_warnings.length === 0;

    const allOk = Object.values(checks).every(Boolean);
    return {
      verdict: allOk ? "PASS" : "FAIL",
      checks,
      dirty_counts: dirtyRes.counts,
      dirty_layout_counts: dirtyRes.layout_counts,
    };
  } finally {
    rmSync(td, { recursive: true, force: true });
  }
}

function parseCliArgs(args) {
  let root = null;
  let jsonMode = false;
  let strictLayout = false;
  let selfCheck = false;

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === "--self-check" || a === "--self-test") {
      selfCheck = true;
    } else if (a === "--json") {
      jsonMode = true;
    } else if (a === "--strict-layout") {
      strictLayout = true;
    } else if ((a === "--root" || a === "--target") && i + 1 < args.length) {
      root = args[i + 1];
      i += 1;
    } else if (a.startsWith("--root=")) {
      root = a.slice("--root=".length);
    } else if (a.startsWith("--target=")) {
      root = a.slice("--target=".length);
    } else if (!a.startsWith("-") && !root) {
      root = a;
    }
  }

  return { root: root || process.cwd(), jsonMode, strictLayout, selfCheck };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const { root, jsonMode, strictLayout, selfCheck } = parseCliArgs(process.argv.slice(2));
  if (selfCheck) {
    const res = runSelfCheck();
    console.log(JSON.stringify(res, null, 2));
    process.exit(res.verdict === "PASS" ? 0 : 1);
  }
  const res = scanNoRawNativeUi(root, { strictLayout });
  if (jsonMode) {
    console.log(JSON.stringify(res, null, 2));
  } else {
    console.log(formatHumanSummary(res));
  }
  process.exit(res.verdict === "PASS" ? 0 : 1);
}
