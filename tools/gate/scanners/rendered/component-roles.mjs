/**
 * Scanner: component-roles
 * Rule: SHELL-ROLES (docs/MAKING-PLAN.md §2.6).
 * Flags clickable non-interactive elements (<div onClick / <span onClick)
 * without an explicit role attribute in src/shell/ and src/surfaces/.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, relPath, runScannerCli, stripComments, walkFiles, withTempDir, writeFile } from "../../common.mjs";

export const META = { name: "component-roles", rule: "SHELL-ROLES" };
const DIV_CLICK_RE = /<(?:div|span)\b([^>]*onClick[^>]*)>/g;

export function scan(root) {
  const files = [
    ...walkFiles(path.join(root, "src", "shell"), [".tsx"]),
    ...walkFiles(path.join(root, "src", "surfaces"), [".tsx"]),
  ];
  const findings = [];
  let matches = 0;

  for (const full of files) {
    const code = stripComments(fs.readFileSync(full, "utf8"));
    let m;
    while ((m = DIV_CLICK_RE.exec(code)) !== null) {
      matches += 1;
      if (!/\brole=/.test(m[1] || "")) {
        findings.push(makeFinding({
          rule: META.rule,
          path: relPath(root, full),
          severity: "notice",
          category: "clickable-without-role",
          detail: "clickable <div>/<span> lacks explicit role attribute",
        }));
      }
    }
  }
  return formatResult({ name: META.name, population: { files: files.length, clickable_non_button: matches }, findings });
}

export function selfTest() {
  return withTempDir("gate_roles_", (dir) => {
    writeFile(dir, "src/shell/ok.tsx", "<div role='button' onClick={() => {}}>ok</div>\n");
    assert.equal(scan(dir).notices, 0);
    writeFile(dir, "src/shell/bad.tsx", "<div onClick={() => {}}>bad</div>\n");
    assert.equal(scan(dir).notices, 1);
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
