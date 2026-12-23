/**
 * Scanner: header-actions
 * Rule: SHELL-HEADER-ACTIONS (docs/MAKING-PLAN.md §2.6).
 * Counts <button> controls inside <header> blocks in src/shell/ and surfaces a
 * notice if any single header block exceeds 6 inline actions.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, relPath, runScannerCli, stripComments, walkFiles, withTempDir, writeFile } from "../../common.mjs";

export const META = { name: "header-actions", rule: "SHELL-HEADER-ACTIONS" };
const HEADER_RE = /<header\b[\s\S]*?<\/header>/g;
const MAX_ACTIONS = 6;

export function scan(root) {
  const files = walkFiles(path.join(root, "src", "shell"), [".tsx"]);
  const findings = [];
  let headers = 0;

  for (const full of files) {
    const code = stripComments(fs.readFileSync(full, "utf8"));
    let m;
    while ((m = HEADER_RE.exec(code)) !== null) {
      headers += 1;
      const btns = (m[0].match(/<(?:button|IconButton|Button)\b/g) || []).length;
      if (btns > MAX_ACTIONS) {
        findings.push(makeFinding({
          rule: META.rule,
          path: relPath(root, full),
          severity: "notice",
          category: "crowded-header",
          detail: `<header> block contains ${btns} button actions (soft cap ${MAX_ACTIONS})`,
        }));
      }
    }
  }
  return formatResult({ name: META.name, population: { files: files.length, headers }, findings });
}

export function selfTest() {
  return withTempDir("gate_hdract_", (dir) => {
    writeFile(dir, "src/shell/ok.tsx", "<header><button>1</button><button>2</button></header>\n");
    assert.equal(scan(dir).notices, 0);
    writeFile(dir, "src/shell/crowded.tsx", "<header>" + "<button>x</button>".repeat(7) + "</header>\n");
    assert.equal(scan(dir).notices, 1);
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
