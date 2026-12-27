/**
 * Scanner: text-fit
 * Rule: RENDERED-TEXT-FIT (detection-gap audit 2, cure C-2 / RP-321).
 * Reads evidence/text-fit.json: the capture producer's opened-surface
 * drive (the standing panels and drawers opened in both pack states)
 * recording every labelled control's fit facts. A control label is
 * convicted clipped (scrollWidth over clientWidth with overflow
 * hidden, the truncation leg's form) or wrapped (its text rendering
 * on more than one line against the control's single-line form).
 * The standing truncation leg grades a nav and header selector
 * population for clipping only; this leg's population is every
 * control in every opened surface, and wrapping is in its form.
 * Fails closed if the snapshot is missing.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, readJsonSafe, runScannerCli, withTempDir, writeFile } from "../../../common.mjs";

export const META = { name: "text-fit", rule: "RENDERED-TEXT-FIT" };
const SNAPSHOT_REL = "evidence/text-fit.json";

export function classifyControl(control) {
  if (control.scrollWidth > control.clientWidth + 4 && control.overflowX === "hidden") return "clipped";
  if (typeof control.lines === "number" && control.lines > 1) return "wrapped";
  return null;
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
      detail: "Control label fit check - FAIL_CLOSED: required live browser snapshot missing; generate and attach evidence/text-fit.json",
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
      detail: parsed.error || "invalid text-fit snapshot: readings[] missing",
    }));
    return formatResult({ name: META.name, population: { snapshot: 1, mode: "snapshot" }, findings });
  }
  let controls = 0;
  for (const reading of parsed.data.readings) {
    const where = `pack ${reading.pack || "standalone"}, width ${reading.width}, surface ${reading.surface}`;
    if (reading.root_found === false) {
      findings.push(makeFinding({
        rule: META.rule,
        path: SNAPSHOT_REL,
        severity: "error",
        category: "surface-not-opened",
        detail: `an opened surface the drive names did not stand to be measured (${where})`,
      }));
      continue;
    }
    for (const control of reading.controls || []) {
      controls += 1;
      const form = classifyControl(control);
      if (form === "clipped") {
        findings.push(makeFinding({
          rule: META.rule,
          path: SNAPSHOT_REL,
          severity: "error",
          category: "label-clipped",
          detail: `control label clipped (${control.scrollWidth}px over ${control.clientWidth}px) (${where}): ${control.tag} "${control.label}"`,
        }));
      } else if (form === "wrapped") {
        findings.push(makeFinding({
          rule: META.rule,
          path: SNAPSHOT_REL,
          severity: "error",
          category: "label-wrapped",
          detail: `control label wrapped on ${control.lines} lines against its single-line form (${where}): ${control.tag} "${control.label}"`,
        }));
      }
    }
  }
  return formatResult({ name: META.name, population: { snapshot: 1, readings: parsed.data.readings.length, controls, mode: "snapshot" }, findings });
}

const READING = (controls) => JSON.stringify({
  schema: "tracker-rendered-evidence-v1",
  scanner: "text-fit",
  readings: [{ pack: "eaf", width: 1440, surface: "packs-drawer", root_found: true, controls }],
});
const CLEAN = { tag: "button", role: "", label: "Switch", lines: 1, scrollWidth: 52, clientWidth: 64, scrollHeight: 20, clientHeight: 20, overflowX: "visible", whiteSpace: "nowrap" };
const CLIPPED = { ...CLEAN, label: "Switch pack", scrollWidth: 88, clientWidth: 41, overflowX: "hidden" };
const WRAPPED = { ...CLEAN, label: "Switch", lines: 2, scrollHeight: 34, clientHeight: 34 };

export function selfTest() {
  return withTempDir("gate_text_fit_", (dir) => {
    assert.equal(scan(dir).verdict, "FAIL");
    assert.equal(scan(dir).errors, 1);
    writeFile(dir, SNAPSHOT_REL, READING([CLEAN]));
    assert.equal(scan(dir).verdict, "PASS");
    writeFile(dir, SNAPSHOT_REL, READING([CLIPPED]));
    const clippedResult = scan(dir);
    assert.equal(clippedResult.verdict, "FAIL");
    assert.ok(clippedResult.findings.some((f) => f.category === "label-clipped"));
    writeFile(dir, SNAPSHOT_REL, READING([WRAPPED]));
    const wrappedResult = scan(dir);
    assert.equal(wrappedResult.verdict, "FAIL");
    assert.ok(wrappedResult.findings.some((f) => f.category === "label-wrapped"));
    writeFile(dir, SNAPSHOT_REL, READING([CLEAN, WRAPPED, CLIPPED]));
    assert.equal(scan(dir).errors, 2);
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
