/** UI-BAN-EMDASH-MIDDOT hard-fail scanner (Wave 11). */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const EM_DASH = "\u2014";
const MIDDOT = "\u00B7";

const IGNORE_DIRS = new Set([
  ".git",
  "node_modules",
  "dist",
  "dist-hosted",
  "downloads",
  "__pycache__",
  "server",
]);

const CODE_EXTS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".css", ".html"]);
const PACK_EXTS = new Set([".json", ".svg"]);

function classifyChar(ch) {
  if (ch === EM_DASH) return "em_dash";
  if (ch === MIDDOT) return "middot";
  return null;
}

/**
 * Strip/mask comments character-by-character while preserving line breaks and
 * string literals, returning a parallel boolean mask `isComment[i]`.
 */
function buildCommentMask(text, ext) {
  const n = text.length;
  const mask = new Uint8Array(n); // 1 = comment, 0 = code/rendered

  if (ext === ".json") {
    return mask; // JSON has no comments
  }

  if (ext === ".html" || ext === ".svg") {
    let i = 0;
    while (i < n) {
      if (text.startsWith("<!--", i)) {
        const end = text.indexOf("-->", i + 4);
        const stop = end === -1 ? n : end + 3;
        for (let k = i; k < stop; k += 1) mask[k] = 1;
        i = stop;
      } else {
        i += 1;
      }
    }
    return mask;
  }

  // JS/TS/JSX/TSX/CSS comment & string state machine
  let i = 0;
  let inBlock = false;
  let inLine = false;
  let inStr = null; // "'", '"', "`"
  while (i < n) {
    const ch = text[i];
    const next = text[i + 1];

    if (inBlock) {
      mask[i] = 1;
      if (ch === "*" && next === "/") {
        mask[i + 1] = 1;
        inBlock = false;
        i += 2;
        continue;
      }
      i += 1;
      continue;
    }

    if (inLine) {
      if (ch === "\n") {
        inLine = false;
      } else {
        mask[i] = 1;
      }
      i += 1;
      continue;
    }

    if (inStr) {
      if (ch === "\\") {
        i += 2;
        continue;
      }
      if (ch === inStr) {
        inStr = null;
      }
      i += 1;
      continue;
    }

    // CSS only supports /* ... */ comments
    if (ext === ".css") {
      if (ch === "/" && next === "*") {
        mask[i] = 1;
        mask[i + 1] = 1;
        inBlock = true;
        i += 2;
        continue;
      }
      if (ch === "'" || ch === '"') {
        inStr = ch;
      }
      i += 1;
      continue;
    }

    // JS/TS/JSX/TSX
    if (ch === "/" && next === "*") {
      mask[i] = 1;
      mask[i + 1] = 1;
      inBlock = true;
      i += 2;
      continue;
    }
    if (ch === "/" && next === "/") {
      // Avoid treating URL schemes like https:// as line comments
      const prev = i > 0 ? text[i - 1] : "";
      if (prev !== ":") {
        mask[i] = 1;
        mask[i + 1] = 1;
        inLine = true;
        i += 2;
        continue;
      }
    }
    if (ch === "'" || ch === '"' || ch === "`") {
      inStr = ch;
    }
    i += 1;
  }

  return mask;
}

function collectFiles(root) {
  const out = [];
  const scanRoots = [
    { dir: path.join(root, "src"), exts: CODE_EXTS },
    { dir: path.join(root, "packs"), exts: PACK_EXTS },
  ];

  function walk(dir, exts) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (IGNORE_DIRS.has(entry.name)) continue;
        walk(path.join(dir, entry.name), exts);
      } else if (entry.isFile()) {
        const ext = path.extname(entry.name).toLowerCase();
        if (exts.has(ext)) {
          out.push(path.join(dir, entry.name));
        }
      }
    }
  }

  for (const { dir, exts } of scanRoots) {
    walk(dir, exts);
  }
  return out.sort();
}

export function scan(targetDir, { maxSamples = 40 } = {}) {
  const files = collectFiles(targetDir);
  const renderedHits = [];
  const commentHits = [];
  const fileStats = new Map();

  let renderedEmDash = 0;
  let renderedMiddot = 0;
  let commentEmDash = 0;
  let commentMiddot = 0;

  for (const filePath of files) {
    const rel = path.relative(targetDir, filePath).replace(/\\/g, "/");
    const ext = path.extname(filePath).toLowerCase();
    const text = fs.readFileSync(filePath, "utf8");
    const hasBanned = text.includes(EM_DASH) || text.includes(MIDDOT);
    if (!hasBanned) continue;

    const mask = buildCommentMask(text, ext);
    const lines = text.split(/\r?\n/);
    let offset = 0;

    for (let li = 0; li < lines.length; li += 1) {
      const line = lines[li];
      for (let ci = 0; ci < line.length; ci += 1) {
        const ch = line[ci];
        const kind = classifyChar(ch);
        if (!kind) continue;

        const isComment = mask[offset + ci] === 1;
        const snippet = line.trim().slice(0, 140);
        const rec = {
          file: rel,
          line: li + 1,
          col: ci + 1,
          char: kind === "em_dash" ? "U+2014" : "U+00B7",
          kind,
          scope: isComment ? "comment" : "rendered",
          snippet,
        };

        if (isComment) {
          commentHits.push(rec);
          if (kind === "em_dash") commentEmDash += 1;
          else commentMiddot += 1;
        } else {
          renderedHits.push(rec);
          if (kind === "em_dash") renderedEmDash += 1;
          else renderedMiddot += 1;
        }

        const st = fileStats.get(rel) || { file: rel, rendered: 0, comments: 0, em_dash: 0, middot: 0 };
        if (isComment) st.comments += 1;
        else st.rendered += 1;
        if (kind === "em_dash") st.em_dash += 1;
        else st.middot += 1;
        fileStats.set(rel, st);
      }
      offset += line.length + (text[offset + line.length] === "\r" ? 2 : 1);
    }
  }

  const topFiles = [...fileStats.values()]
    .sort((a, b) => b.rendered - a.rendered || b.comments - a.comments || a.file.localeCompare(b.file))
    .slice(0, 20);

  return {
    scanner: "typographic-separators",
    rule: "UI-BAN-EMDASH-MIDDOT",
    banned: ["U+2014 (—)", "U+00B7 (·)"],
    verdict: renderedHits.length === 0 ? "PASS" : "FAIL",
    files_scanned: files.length,
    errors: renderedHits.length,
    rendered_em_dash: renderedEmDash,
    rendered_middot: renderedMiddot,
    comment_hits: commentHits.length,
    comment_em_dash: commentEmDash,
    comment_middot: commentMiddot,
    files_with_hits: fileStats.size,
    top_files: topFiles,
    sample_rendered_hits: renderedHits.slice(0, maxSamples),
    sample_comment_hits: commentHits.slice(0, 15),
  };
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

function selfCheck() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "typographic-sep-"));
  try {
    // 1. Positive (green) fixture: clean ASCII separators only
    const cleanDir = path.join(tmp, "clean");
    fs.mkdirSync(path.join(cleanDir, "src", "ui"), { recursive: true });
    fs.mkdirSync(path.join(cleanDir, "packs", "demo"), { recursive: true });
    fs.writeFileSync(
      path.join(cleanDir, "src", "ui", "App.tsx"),
      `export const App = () => <div>Status: Ready | 12 items - OK</div>;\n`
    );
    fs.writeFileSync(
      path.join(cleanDir, "src", "ui", "app.css"),
      `.badge::after { content: " | "; }\n`
    );
    fs.writeFileSync(
      path.join(cleanDir, "packs", "demo", "manifest.json"),
      JSON.stringify({ label: "Demo - Clean Pack | v1" }, null, 2) + "\n"
    );
    const rClean = scan(cleanDir);
    assert(rClean.verdict === "PASS" && rClean.errors === 0 && rClean.comment_hits === 0, `clean failed: ${JSON.stringify(rClean)}`);

    // 2. Negative (red) fixture: em-dash & middot across TSX, TS, CSS, HTML, JSON, SVG
    const dirtyDir = path.join(tmp, "dirty");
    fs.mkdirSync(path.join(dirtyDir, "src", "ui"), { recursive: true });
    fs.mkdirSync(path.join(dirtyDir, "packs", "demo"), { recursive: true });
    fs.writeFileSync(
      path.join(dirtyDir, "src", "ui", "Card.tsx"),
      `// comment with em-dash ${EM_DASH} and middot ${MIDDOT}\n` +
        `{/* jsx comment ${EM_DASH} ok */}\n` +
        `export const Card = () => <p>Ready ${MIDDOT} Live ${EM_DASH} Now</p>;\n`
    );
    fs.writeFileSync(
      path.join(dirtyDir, "src", "ui", "labels.ts"),
      `export const TITLE = "Item ${MIDDOT} Detail";\n`
    );
    fs.writeFileSync(
      path.join(dirtyDir, "src", "ui", "card.css"),
      `/* css comment ${EM_DASH} */\n.sep::before { content: "${MIDDOT}"; }\n`
    );
    fs.writeFileSync(
      path.join(dirtyDir, "src", "ui", "index.html"),
      `<!-- html comment ${MIDDOT} -->\n<title>EAF ${EM_DASH} Tracker</title>\n`
    );
    fs.writeFileSync(
      path.join(dirtyDir, "packs", "demo", "copy.json"),
      JSON.stringify({ note: `Proxy ${EM_DASH} 10 items ${MIDDOT} ready` }) + "\n"
    );
    const rDirty = scan(dirtyDir);
    assert(rDirty.verdict === "FAIL", `dirty expected FAIL, got ${rDirty.verdict}`);
    assert(rDirty.errors === 7, `dirty expected 7 rendered errors, got ${rDirty.errors}`);
    assert(rDirty.rendered_em_dash === 3, `dirty expected 3 rendered em-dashes, got ${rDirty.rendered_em_dash}`);
    assert(rDirty.rendered_middot === 4, `dirty expected 4 rendered middots, got ${rDirty.rendered_middot}`);
    assert(rDirty.comment_hits === 5, `dirty expected 5 comment hits, got ${rDirty.comment_hits}`);

    console.log(
      "[PASS] typographic-separators --self-check (clean=PASS/0, dirty=FAIL/7 rendered [3 em-dash, 4 middot] + 5 comment)"
    );
    return 0;
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

const args = process.argv.slice(2);
if (args.includes("--self-check") || args.includes("--self-test")) {
  process.exit(selfCheck());
} else {
  const tIdx = args.indexOf("--target");
  const target = tIdx >= 0 && args[tIdx + 1] ? path.resolve(args[tIdx + 1]) : process.cwd();
  const res = scan(target);
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.errors === 0 ? 0 : 1);
}
