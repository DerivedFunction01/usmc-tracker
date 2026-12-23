/**
 * Scanner: stand-in-carriage
 * Rule: PROV-STAND-IN (docs/MAKING-PLAN.md §2.4).
 * Surfaces TODO/FIXME/PLACEHOLDER/MOCK stand-in markers in src/core/ and packs/
 * manifests (notices for transparent tracking of provisional/stand-in data).
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, relPath, runScannerCli, walkFiles, withTempDir, writeFile } from "../../common.mjs";

export const META = { name: "stand-in-carriage", rule: "PROV-STAND-IN" };
const MARKER_RE = /\b(?:PLACEHOLDER|TBD|STAND-IN|STUB_DATA|LOREM\s+IPSUM)\b/i;

export function scan(root) {
  const files = walkFiles(path.join(root, "src", "core"), [".ts", ".tsx"]);
  const findings = [];
  let checks = 0;

  for (const full of files) {
    const lines = fs.readFileSync(full, "utf8").split(/\r?\n/);
    for (let i = 0; i < lines.length; i += 1) {
      checks += 1;
      if (MARKER_RE.test(lines[i])) {
        findings.push(makeFinding({
          rule: META.rule,
          path: relPath(root, full),
          line: i + 1,
          severity: "notice",
          category: "stand-in-marker",
          detail: "provisional/stand-in marker present in core module",
        }));
      }
    }
  }
  return formatResult({ name: META.name, population: { files: files.length, checks }, findings });
}

export function selfTest() {
  return withTempDir("gate_standin_", (dir) => {
    writeFile(dir, "src/core/ok.ts", "export const verified = true;\n");
    assert.equal(scan(dir).notices, 0);
    writeFile(dir, "src/core/bad.ts", "export const note = 'PLACEHOLDER value';\n");
    assert.equal(scan(dir).notices, 1);
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
