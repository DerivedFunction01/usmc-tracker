/**
 * The gate registry: the one registration form the runner discovers.
 * Leg kinds: js (discovered under tools/gate/scanners/**), py-carried
 * (unported Python, port todo named), internal, js-target.
 */
import { existsSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const JS_FAMILIES = {
  "tools/gate/scanners/adapter-runtime-sniff.mjs": "adapters",
  "tools/gate/scanners/ported/anti-slop-static.mjs": "anti-slop",
  "tools/gate/scanners/asset-detail-gate.mjs": "assets",
  "tools/gate/scanners/blocking/blocking-gate.mjs": "blocking",
  "tools/gate/scanners/contrast-pairs.mjs": "anti-slop",
  "tools/gate/scanners/ported/cp016-gate.mjs": "cp016",
  "tools/gate/scanners/css-aggregate.mjs": "css-aggregate",
  "tools/gate/scanners/folder-density.mjs": "directory-density",
  "tools/gate/scanners/ported/line-cap.mjs": "line-cap",
  "tools/gate/scanners/no-hardcoded-pack-names.mjs": "pack-leakage",
  "tools/gate/scanners/no-raw-native-ui.mjs": "shell-apparatus",
  "tools/gate/scanners/shell/icon-button-border.mjs": "shell-apparatus",
  "tools/gate/scanners/oh01-import-boundary-gate.mjs": "import-boundary",
  "tools/gate/scanners/pack/pack-completeness.mjs": "pack-suite",
  "tools/gate/scanners/ported/pack-constraints.mjs": "pack-suite",
  "tools/gate/scanners/pack/pack-isolation.mjs": "pack-suite",
  "tools/gate/scanners/pack/pack-layout.mjs": "pack-layout",
  "tools/gate/scanners/pack/parametric-duplication.mjs": "pack-suite",
  "tools/gate/scanners/ported/policy-static.mjs": "policy",
  "tools/gate/scanners/release/release-manifest-freshness.mjs": "release",
  "tools/gate/scanners/data/candidate-manifest-identity.mjs": "release",
  "tools/gate/scanners/release/repo-portability-denylist.mjs": "portability",
  "tools/gate/scanners/typographic-separators.mjs": "typographic-separators",
  "tools/gate/scanners/served-vocabulary.mjs": "served-vocabulary",
  "tools/gate/scanners/carriage/document-weight-budget.mjs": "document-weight",
  "tools/gate/scanners/carriage/carriage-form.mjs": "carriage-form",
  "tools/gate/scanners/release/version-parity.mjs": "release",
  "tools/gate/scanners/data/manifest-identity.mjs": "data",
  "tools/gate/scanners/data/privacy-gate-counted.mjs": "data",
  "tools/gate/scanners/data/provenance-diff.mjs": "data",
  "tools/gate/scanners/data/register-drift.mjs": "data",
  "tools/gate/scanners/data/stand-in-carriage.mjs": "data",
  "tools/gate/scanners/rendered/text-fit.mjs": "rendered-dom",
  "tools/gate/scanners/rendered/required-content.mjs": "rendered-dom",
  "tools/gate/scanners/rendered/credential-placement.mjs": "rendered-dom",
  "tools/gate/scanners/rendered/served-routes.mjs": "rendered-dom",
};

function listMjsRecursive(dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    if (name === "node_modules" || name === "__pycache__" || name === ".git") continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...listMjsRecursive(full));
    else if (name.endsWith(".mjs")) out.push(full);
  }
  return out.sort();
}

function jsArgForm(rel) {
  if (rel.endsWith("anti-slop-static.mjs")) return "positional";
  if (rel.endsWith("repo-portability-denylist.mjs")) return "denylist";
  return "target-flag";
}

// The blocking scanner's module is served decomposed, one leg per
// gate, by blockingLegs() below; generic discovery skips it so the
// family runs exactly once, in its decomposed form.
const BLOCKING_MODULE = "tools/gate/scanners/blocking/blocking-gate.mjs";

export function discoverJsLegs(target) {
  const scannersDir = join(target, "tools", "gate", "scanners");
  const legs = listMjsRecursive(scannersDir)
    .map((full) => {
      const rel = relative(target, full).replace(/\\/g, "/");
      const family = JS_FAMILIES[rel] || (rel.includes("/rendered/") ? "rendered-dom" : "scanner");
      return { id: rel, family, kind: "js", module: rel, argForm: jsArgForm(rel) };
    })
    .filter((leg) => leg.module !== BLOCKING_MODULE);
  // The SDS bundle's end state: the starter's scanner set synced
  // byte-identical under tools/gate/sds/ by tools/gate/sync-sds.mjs
  // (provenance in tools/gate/sds/SYNC.json), discovered here as
  // the sds-bundle family. Support modules stand beside the
  // scanners, outside this discovery root, and are never legs.
  const sdsDir = join(target, "tools", "gate", "sds", "scanners");
  for (const full of listMjsRecursive(sdsDir)) {
    const rel = relative(target, full).replace(/\\/g, "/");
    legs.push({ id: `sds:${rel.split("/").pop()}`, family: "sds-bundle", kind: "js", module: rel, argForm: "target-flag" });
  }
  return legs;
}

// No carried Python legs remain: every family stands discovered
// as JS (the five ported scanner families, the blocking scanner,
// and the sds-bundle as the synced set under tools/gate/sds/).
export const CARRIED_PY_LEGS = [];

// Ported families: JS scanner discovered; Python modules retired on
// the ports' combined proof, deletion by the heritage act at the union.
export const RETIRED_PY_PORTS = [
  { family: "line-cap", port_todo: "port-line-cap", js: "tools/gate/scanners/ported/line-cap.mjs", retired: ["scripts/gates/line_cap_scanner.py"], proof: "standing tree and seeded tree: summary, violations, creep_notices, excluded_immutable_fixtures equal" },
  { family: "anti-slop", port_todo: "port-anti-slop", js: "tools/gate/scanners/ported/anti-slop-static.mjs", retired: ["scripts/gates/anti_slop_static_scan.py"], proof: "standing tree and seeded tree: verdict, 10 gates, metrics, hot files, findings equal" },
  { family: "policy", port_todo: "port-policy-static", js: "tools/gate/scanners/ported/policy-static.mjs", retired: ["scripts/gates/policy_static_scanner.py"], proof: "standing tree and seeded tree: verdict, files_scanned, summary, rules equal" },
  { family: "cp016", port_todo: "port-cp016-trio", js: "tools/gate/scanners/ported/cp016-gate.mjs", retired: ["scripts/gates/scanner/cp016_gate_scanner.py", "scripts/gates/scanner/scanner_extensions.py", "scripts/gates/scanner/release_integrity_checks.py"], proof: "standing tree: overall, summary, 8 checks with metrics, findings equal; self-check behavior identical" },
  { family: "pack-suite", port_todo: "port-pack-constraints", js: "tools/gate/scanners/ported/pack-constraints.mjs", retired: ["scripts/gates/scan_pack_constraints.py", "scripts/gates/scan_pack_common.py"], proof: "standing tree and seeded tree: overall, summary, 19 checks with metrics, findings equal (svg parse message text differs, ElementTree wording has no JS form)" },
];

// The blocking scanner, decomposed per gate (--gate <name>,
// repeatable); two legs are input-gated (--plan / --personas).
// The Markdown leg is not carried: typographic-separators owns it.
export const BLOCKING_GATES = [
  { gate: "fake_fixtures", input_gated: false },
  { gate: "ui_typographic_separators", input_gated: false },
  { gate: "no_hardcoded_pack_names", input_gated: false },
  { gate: "autodiscovered_scanners", input_gated: false },
  { gate: "closure_and_ax_integrity", input_gated: false },
  { gate: "release_bundle_hygiene", input_gated: false },
  { gate: "plan_register_integrity", input_gated: true, input: "--plan" },
  { gate: "persona_discovery_fields", input_gated: true, input: "--personas" },
];

export function blockingLegs() {
  return BLOCKING_GATES.map((g) => ({
    id: `blocking:${g.gate}`,
    family: "blocking",
    kind: "js",
    module: "tools/gate/scanners/blocking/blocking-gate.mjs",
    argForm: "blocking-gate",
    gate: g.gate,
    input_gated: g.input_gated,
    input: g.input || null,
    note: g.note || null,
  }));
}

export const INTERNAL_LEGS = [
  { id: "dv041:server-compile", family: "dv041", kind: "internal" },
  { id: "dv041:zero-byte-source", family: "dv041", kind: "internal" },
];

export const TARGET_LEGS = [
  {
    id: "folder-density:records",
    family: "directory-density",
    kind: "js-target",
    module: "tools/gate/scanners/folder-density.mjs",
    argForm: "records-target",
    flag: "--records-target",
    counts: "cap 15 direct files per directory over a records-branch checkout, band register enforced",
  },
];
