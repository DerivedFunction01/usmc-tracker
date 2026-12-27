/**
 * Scanner: required-content
 * Rule: SHELL-REQUIRED-CONTENT (detection-gap audit 2, cure C-3 / RP-322).
 * Required content per form, held as data: the declarations at
 * tools/gate/scanners/data/required-content.json name, per form and
 * width, the contents the flow design prescribes for the form (the
 * seed: the phone compact bar carries the current destination's
 * name, design section 3.3). The leg grades the producer's rendered
 * content readings (evidence/required-content.json) against the
 * declarations: a declared content absent from its form's standing
 * content is convicted, a declaration no reading measures is
 * convicted as unmeasured, and a reading that cannot state the
 * current destination at all is convicted as unstated. Fails
 * closed if the snapshot or the declarations are missing.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, readJsonSafe, runScannerCli, withTempDir, writeFile } from "../../../common.mjs";

export const META = { name: "required-content", rule: "SHELL-REQUIRED-CONTENT" };
const SNAPSHOT_REL = "evidence/required-content.json";
const DATA_REL = "tools/gate/scanners/data/required-content.json";

function normalize(text) {
  return String(text || "").replace(/\s+/g, " ").trim().toLowerCase();
}

export function scan(root) {
  const sp = path.join(root, SNAPSHOT_REL);
  const findings = [];
  if (!fs.existsSync(sp)) {
    findings.push(makeFinding({
      rule: META.rule,
      path: SNAPSHOT_REL,
      severity: "error",
      category: "missing-snapshot",
      detail: "Required content check - FAIL_CLOSED: required rendered snapshot missing; generate and attach evidence/required-content.json",
    }));
    return formatResult({ name: META.name, population: { snapshot: 0, mode: "missing-snapshot" }, findings });
  }
  const parsed = readJsonSafe(sp);
  if (!parsed.ok || !parsed.data || !Array.isArray(parsed.data.readings)) {
    findings.push(makeFinding({
      rule: META.rule,
      path: SNAPSHOT_REL,
      severity: "error",
      category: "invalid-snapshot",
      detail: parsed.error || "invalid required-content snapshot: readings[] missing",
    }));
    return formatResult({ name: META.name, population: { snapshot: 1, mode: "snapshot" }, findings });
  }
  const dataParsed = readJsonSafe(path.join(root, DATA_REL));
  if (!dataParsed.ok || !dataParsed.data || !Array.isArray(dataParsed.data.declarations)) {
    findings.push(makeFinding({
      rule: META.rule,
      path: DATA_REL,
      severity: "error",
      category: "missing-declarations",
      detail: "required content declarations missing or invalid; the leg grades standing content against the declared set and holds nothing without it",
    }));
    return formatResult({ name: META.name, population: { snapshot: 1, declarations: 0, mode: "snapshot" }, findings });
  }
  const readings = parsed.data.readings;
  let graded = 0;
  for (const decl of dataParsed.data.declarations) {
    const matching = readings.filter((r) => r.form === decl.form && (decl.widths || []).includes(r.width));
    if (matching.length === 0) {
      findings.push(makeFinding({
        rule: META.rule,
        path: SNAPSHOT_REL,
        severity: "error",
        category: "required-content-unmeasured",
        detail: `declared form stands unmeasured by any reading: ${decl.form} at widths ${(decl.widths || []).join(", ")}`,
      }));
      continue;
    }
    for (const reading of matching) {
      const where = `pack ${reading.pack || "standalone"}, width ${reading.width}, form ${reading.form}`;
      for (const req of decl.requires || []) {
        graded += 1;
        if (req.kind === "destination-name") {
          const destination = normalize(reading.destination_name);
          if (!destination) {
            findings.push(makeFinding({
              rule: META.rule,
              path: SNAPSHOT_REL,
              severity: "error",
              category: "destination-name-unstated",
              detail: `the reading cannot state the current destination's name from the shell's own faces (${where})`,
            }));
          } else if (!(reading.bar_texts || []).some((t) => normalize(t) === destination)) {
            findings.push(makeFinding({
              rule: META.rule,
              path: SNAPSHOT_REL,
              severity: "error",
              category: "required-content-absent",
              detail: `the form does not carry its required destination name "${reading.destination_name}" as standing content (${where}); bar carries: ${(reading.bar_texts || []).slice(0, 8).join(" / ")}`,
            }));
          }
        }
      }
    }
  }
  return formatResult({ name: META.name, population: { snapshot: 1, readings: readings.length, declarations: dataParsed.data.declarations.length, graded, mode: "snapshot" }, findings });
}

const DECL = JSON.stringify({
  declarations: [{ form: "compact-bar", widths: [390], requires: [{ kind: "destination-name" }] }],
});
const READING = (barTexts, destination = "Home") => JSON.stringify({
  schema: "tracker-rendered-evidence-v1",
  scanner: "required-content",
  readings: [{ pack: "eaf", width: 390, form: "compact-bar", bar_texts: barTexts, destination_name: destination, destination_source: "nav-toggle-label" }],
});

export function selfTest() {
  return withTempDir("gate_required_content_", (dir) => {
    assert.equal(scan(dir).verdict, "FAIL");
    writeFile(dir, DATA_REL, DECL);
    assert.equal(scan(dir).verdict, "FAIL");
    writeFile(dir, SNAPSHOT_REL, READING(["EAF", "149 items", "Home", "Search", "Packs"]));
    assert.equal(scan(dir).verdict, "PASS");
    writeFile(dir, SNAPSHOT_REL, READING(["EAF", "149 items", "Search", "Packs"]));
    const absent = scan(dir);
    assert.equal(absent.verdict, "FAIL");
    assert.ok(absent.findings.some((f) => f.category === "required-content-absent"));
    writeFile(dir, SNAPSHOT_REL, READING([], ""));
    const unstated = scan(dir);
    assert.equal(unstated.verdict, "FAIL");
    assert.ok(unstated.findings.some((f) => f.category === "destination-name-unstated"));
    writeFile(dir, SNAPSHOT_REL, JSON.stringify({ readings: [] }));
    const unmeasured = scan(dir);
    assert.equal(unmeasured.verdict, "FAIL");
    assert.ok(unmeasured.findings.some((f) => f.category === "required-content-unmeasured"));
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
