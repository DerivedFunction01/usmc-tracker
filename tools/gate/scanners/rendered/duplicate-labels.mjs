/**
 * Scanner: duplicate-labels
 * Rule: SHELL-DUP-LABELS (docs/MAKING-PLAN.md §2.6).
 * Detects duplicate literal aria-label strings inside a single component file
 * in src/shell/ (notices).
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, relPath, runScannerCli, stripComments, walkFiles, withTempDir, writeFile } from "../../common.mjs";

export const META = { name: "duplicate-labels", rule: "SHELL-DUP-LABELS" };
const LABEL_RE = /aria-label="([^"]{3,})"/g;

export function scan(root) {
  const files = walkFiles(path.join(root, "src", "shell"), [".tsx"]);
  const findings = [];
  let labels = 0;

  for (const full of files) {
    const code = stripComments(fs.readFileSync(full, "utf8"));
    const counts = new Map();
    let m;
    while ((m = LABEL_RE.exec(code)) !== null) {
      labels += 1;
      const lbl = m[1].trim();
      counts.set(lbl, (counts.get(lbl) || 0) + 1);
    }
    for (const [lbl, cnt] of counts.entries()) {
      if (cnt > 1) {
        findings.push(makeFinding({
          rule: META.rule,
          path: relPath(root, full),
          severity: "notice",
          category: "duplicate-aria-label",
          detail: `aria-label "${lbl}" appears ${cnt} times in file`,
        }));
      }
    }
  }
  return formatResult({ name: META.name, population: { files: files.length, labels }, findings });
}

export function selfTest() {
  return withTempDir("gate_duplbl_", (dir) => {
    writeFile(dir, "src/shell/ok.tsx", '<button aria-label="Open menu"/><button aria-label="Close menu"/>\n');
    assert.equal(scan(dir).notices, 0);
    writeFile(dir, "src/shell/dup.tsx", '<button aria-label="Close"/><button aria-label="Close"/>\n');
    assert.equal(scan(dir).notices, 1);
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
