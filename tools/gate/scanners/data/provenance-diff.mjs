/**
 * Scanner: provenance-diff
 * Rule: PROV-DIFF (docs/MAKING-PLAN.md §2.4).
 * Checks that pack manifests with source_archive carry a valid 64-hex
 * source_archive_sha256 digest when declared, or notes its absence.
 * Where the named archive stands in the pack directory, the declared
 * digest must equal the archive's measured digest (DV-028): a digest
 * no standing archive verifies is a false provenance claim.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import assert from "node:assert/strict";
import { formatResult, makeFinding, readJsonSafe, runScannerCli, withTempDir, writeFile } from "../../common.mjs";
import { discoverPackDirs } from "../../pack-discovery.mjs";

export const META = { name: "provenance-diff", rule: "PROV-DIFF" };
const SHA256_RE = /^[a-f0-9]{64}$/i;

export function scan(root) {
  const packs = discoverPackDirs(root);
  const findings = [];
  let checks = 0;

  for (const pack of packs) {
    const rel = `packs/${pack}/manifest.json`;
    const altRel = `packs/${pack}/pack-manifest.json`;
    const mp = fs.existsSync(path.join(root, rel))
      ? path.join(root, rel)
      : path.join(root, altRel);
    if (!fs.existsSync(mp)) continue;
    const parsed = readJsonSafe(mp);
    if (!parsed.ok || !parsed.data) continue;
    const d = parsed.data;
    if (d.source_archive) {
      checks += 1;
      if (d.source_archive_sha256) {
        if (!SHA256_RE.test(String(d.source_archive_sha256))) {
          findings.push(makeFinding({
            rule: META.rule,
            path: rel,
            severity: "error",
            category: "malformed-sha256",
            detail: "source_archive_sha256 is not a valid 64-char hex digest",
          }));
        } else {
          const archivePath = path.join(root, "packs", pack, String(d.source_archive));
          if (fs.existsSync(archivePath)) {
            checks += 1;
            const measured = crypto
              .createHash("sha256")
              .update(fs.readFileSync(archivePath))
              .digest("hex");
            if (measured !== String(d.source_archive_sha256).toLowerCase()) {
              findings.push(makeFinding({
                rule: META.rule,
                path: rel,
                severity: "error",
                category: "archive-sha256-mismatch",
                detail: `source_archive_sha256 does not match the standing archive ${d.source_archive}`,
              }));
            }
          }
        }
      } else {
        findings.push(makeFinding({
          rule: META.rule,
          path: rel,
          severity: "notice",
          category: "missing-archive-sha256",
          detail: "source_archive declared without source_archive_sha256",
        }));
      }
    }
  }
  return formatResult({ name: META.name, population: { packs: packs.length, checks }, findings });
}

export function selfTest() {
  return withTempDir("gate_provdiff_", (dir) => {
    writeFile(dir, "packs/alpha/manifest.json", JSON.stringify({ source_archive: "a.zip", source_archive_sha256: "a".repeat(64) }));
    assert.equal(scan(dir).verdict, "PASS");
    writeFile(dir, "packs/alpha/manifest.json", JSON.stringify({ source_archive: "a.zip", source_archive_sha256: "not-a-hash" }));
    assert.equal(scan(dir).verdict, "FAIL");
    writeFile(dir, "packs/alpha/a.zip", "standing archive bytes");
    writeFile(dir, "packs/alpha/manifest.json", JSON.stringify({ source_archive: "a.zip", source_archive_sha256: "a".repeat(64) }));
    assert.equal(scan(dir).verdict, "FAIL");
    const measured = crypto.createHash("sha256").update("standing archive bytes").digest("hex");
    writeFile(dir, "packs/alpha/manifest.json", JSON.stringify({ source_archive: "a.zip", source_archive_sha256: measured }));
    assert.equal(scan(dir).verdict, "PASS");
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
