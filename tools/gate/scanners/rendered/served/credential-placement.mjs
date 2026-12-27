/**
 * Scanner: credential-placement
 * Rule: RENDERED-CREDENTIAL-PLACEMENT (detection-gap audit 2, cure
 * C-4 / RP-323). The declared homes of a credential solicitation
 * stand as data (tools/gate/scanners/data/credential-homes.json,
 * from the flow design's settings boundary, section 3.6): the
 * settings surface, and the act that uses the value, mechanically
 * the form whose submit performs that act. The leg grades the
 * producer's rendered census of credential inputs across the
 * surfaces its drive opens (evidence/credential-placement.json):
 * an input standing in neither declared home is convicted. Fails
 * closed if the snapshot or the declarations are missing.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, readJsonSafe, runScannerCli, withTempDir, writeFile } from "../../../common.mjs";

export const META = { name: "credential-placement", rule: "RENDERED-CREDENTIAL-PLACEMENT" };
const SNAPSHOT_REL = "evidence/credential-placement.json";
const DATA_REL = "tools/gate/scanners/data/credential-homes.json";

export function isLawful(reading, input, homes) {
  if (homes.includes("settings-surface") && reading.surface_kind === "settings-surface") return true;
  if (homes.includes("write-act-form") && input.in_form && input.form_has_submit) return true;
  return false;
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
      detail: "Credential placement check - FAIL_CLOSED: required rendered census missing; generate and attach evidence/credential-placement.json",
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
      detail: parsed.error || "invalid credential-placement snapshot: readings[] missing",
    }));
    return formatResult({ name: META.name, population: { snapshot: 1, mode: "snapshot" }, findings });
  }
  const dataParsed = readJsonSafe(path.join(root, DATA_REL));
  if (!dataParsed.ok || !dataParsed.data || !Array.isArray(dataParsed.data.homes)) {
    findings.push(makeFinding({
      rule: META.rule,
      path: DATA_REL,
      severity: "error",
      category: "missing-declarations",
      detail: "credential solicitation homes missing or invalid; the leg grades placement against the declared homes and holds nothing without them",
    }));
    return formatResult({ name: META.name, population: { snapshot: 1, declarations: 0, mode: "snapshot" }, findings });
  }
  const homes = dataParsed.data.homes.map((h) => h.kind);
  let inputs = 0;
  for (const reading of parsed.data.readings) {
    const where = `pack ${reading.pack || "standalone"}, width ${reading.width}, surface ${reading.surface}`;
    for (const input of reading.inputs || []) {
      inputs += 1;
      if (!isLawful(reading, input, homes)) {
        findings.push(makeFinding({
          rule: META.rule,
          path: SNAPSHOT_REL,
          severity: "error",
          category: "credential-outside-declared-home",
          detail: `credential input stands outside its declared homes (${where}): ${input.kind} "${input.label || "unlabeled"}"${input.in_form ? " (in a form carrying no submit act)" : " (outside any act's form)"}`,
        }));
      }
    }
  }
  return formatResult({ name: META.name, population: { snapshot: 1, readings: parsed.data.readings.length, inputs, mode: "snapshot" }, findings });
}

const HOMES = JSON.stringify({ homes: [{ kind: "settings-surface" }, { kind: "write-act-form" }] });
const READING = (surface, surfaceKind, inputs) => JSON.stringify({
  schema: "tracker-rendered-evidence-v1",
  scanner: "credential-placement",
  readings: [{ pack: "eaf", width: 1440, surface, surface_kind: surfaceKind, root_found: true, inputs }],
});
const AT_PANEL_HEAD = { kind: "password", label: "Operator write token", in_form: false, form_testid: "", form_has_submit: false };
const AT_WRITE_ACT = { kind: "password", label: "Operator write token", in_form: true, form_testid: "board-write-token-form", form_has_submit: true };
const IN_SETTINGS = { kind: "credential-named", label: "Operator stamp", in_form: false, form_testid: "", form_has_submit: false };

export function selfTest() {
  return withTempDir("gate_credential_placement_", (dir) => {
    assert.equal(scan(dir).verdict, "FAIL");
    writeFile(dir, DATA_REL, HOMES);
    assert.equal(scan(dir).verdict, "FAIL");
    writeFile(dir, SNAPSHOT_REL, READING("packs-drawer", "panel", [AT_PANEL_HEAD]));
    const headResult = scan(dir);
    assert.equal(headResult.verdict, "FAIL");
    assert.ok(headResult.findings.some((f) => f.category === "credential-outside-declared-home"));
    writeFile(dir, SNAPSHOT_REL, READING("page:mmp", "page", [AT_WRITE_ACT]));
    assert.equal(scan(dir).verdict, "PASS");
    writeFile(dir, SNAPSHOT_REL, READING("settings", "settings-surface", [IN_SETTINGS]));
    assert.equal(scan(dir).verdict, "PASS");
    writeFile(dir, SNAPSHOT_REL, READING("page:home", "page", []));
    assert.equal(scan(dir).verdict, "PASS");
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) runScannerCli(META, scan, selfTest);
