/**
 * Scanner: nav-form
 * Rule: SHELL-NAV (docs/MAKING-PLAN.md §2.6).
 * Static check that src/shell/ defines navigation landmarks with accessible
 * labels (aria-label / aria-labelledby) on <nav> elements.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, relPath, runScannerCli, stripComments, walkFiles, withTempDir, writeFile } from "../../common.mjs";

export const META = { name: "nav-form", rule: "SHELL-NAV" };
const NAV_RE = /<nav\b([^>]*)>/g;

export function scan(root) {
  const files = walkFiles(path.join(root, "src", "shell"), [".tsx"]);
  const findings = [];
  let navs = 0;

  for (const full of files) {
    const code = stripComments(fs.readFileSync(full, "utf8"));
    let m;
    while ((m = NAV_RE.exec(code)) !== null) {
      navs += 1;
      const attrs = m[1] || "";
      if (!/aria-label|aria-labelledby/.test(attrs)) {
        findings.push(makeFinding({
          rule: META.rule,
          path: relPath(root, full),
          severity: "notice",
          category: "unlabeled-nav",
          detail: "<nav> element lacks aria-label or aria-labelledby",
        }));
      }
    }
  }
  return formatResult({ name: META.name, population: { files: files.length, navs }, findings });
}

export function selfTest() {
  return withTempDir("gate_nav_", (dir) => {
    writeFile(dir, "src/shell/ok.tsx", "<nav aria-label='Main'>a</nav>\n");
    assert.equal(scan(dir).notices, 0);
    writeFile(dir, "src/shell/bad.tsx", "<nav>a</nav>\n");
    assert.equal(scan(dir).notices, 1);
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
