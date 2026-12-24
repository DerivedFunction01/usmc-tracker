/**
 * The gate registry: the one registration form the runner discovers.
 * Leg kinds: js (discovered under tools/gate/scanners/**), py-carried
 * (unported Python, port todo named), internal, js-target.
 */
import { existsSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const JS_FAMILIES = {
  "tools/gate/scanners/adapter-runtime-sniff.mjs": "adapters",
  "tools/gate/scanners/asset-detail-gate.mjs": "assets",
  "tools/gate/scanners/blocking/blocking-gate.mjs": "blocking",
  "tools/gate/scanners/contrast-pairs.mjs": "anti-slop",
  "tools/gate/scanners/css-aggregate.mjs": "css-aggregate",
  "tools/gate/scanners/folder-density.mjs": "directory-density",
  "tools/gate/scanners/no-hardcoded-pack-names.mjs": "pack-leakage",
  "tools/gate/scanners/no-raw-native-ui.mjs": "shell-apparatus",
  "tools/gate/scanners/oh01-import-boundary-gate.mjs": "import-boundary",
  "tools/gate/scanners/pack-completeness.mjs": "pack-suite",
  "tools/gate/scanners/pack-isolation.mjs": "pack-suite",
  "tools/gate/scanners/parametric-duplication.mjs": "pack-suite",
  "tools/gate/scanners/release-manifest-freshness.mjs": "release",
  "tools/gate/scanners/repo-portability-denylist.mjs": "portability",
  "tools/gate/scanners/typographic-separators.mjs": "typographic-separators",
  "tools/gate/scanners/version-parity.mjs": "release",
  "tools/gate/scanners/data/manifest-identity.mjs": "data",
  "tools/gate/scanners/data/privacy-gate-counted.mjs": "data",
  "tools/gate/scanners/data/provenance-diff.mjs": "data",
  "tools/gate/scanners/data/register-drift.mjs": "data",
  "tools/gate/scanners/data/stand-in-carriage.mjs": "data",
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
  if (rel.endsWith("typographic-separators.mjs")) return "positional";
  if (rel.endsWith("repo-portability-denylist.mjs")) return "denylist";
  return "target-flag";
}

// The blocking scanner's module is served decomposed, one leg per
// gate, by blockingLegs() below; generic discovery skips it so the
// family runs exactly once, in its decomposed form.
const BLOCKING_MODULE = "tools/gate/scanners/blocking/blocking-gate.mjs";

export function discoverJsLegs(target) {
  const scannersDir = join(target, "tools", "gate", "scanners");
  return listMjsRecursive(scannersDir)
    .map((full) => {
      const rel = relative(target, full).replace(/\\/g, "/");
      const family = JS_FAMILIES[rel] || (rel.includes("/rendered/") ? "rendered-dom" : "scanner");
      return { id: rel, family, kind: "js", module: rel, argForm: jsArgForm(rel) };
    })
    .filter((leg) => leg.module !== BLOCKING_MODULE);
}

export const CARRIED_PY_LEGS = [
  { id: "line-cap", family: "line-cap", kind: "py-carried", module: "scripts/gates/line_cap_scanner.py", argForm: "target-flag", port_todo: "port-line-cap", counts: "cap 800 / creep 700, constants in tools/gate/scanners/data/line-cap.json" },
  { id: "anti-slop-static", family: "anti-slop", kind: "py-carried", module: "scripts/gates/anti_slop_static_scan.py", argForm: "positional", port_todo: "port-anti-slop", counts: "10 static gates over the shared tokens.contract.json" },
  { id: "sds-bundle", family: "sds-bundle", kind: "py-carried", module: "scripts/gates/run_sds_scanners.py", argForm: "target-flag", port_todo: "port-sds-bundle", counts: "30 vendored scanners; replaced by a JS sync on the end state, never ported line-by-line" },
  { id: "policy-static", family: "policy", kind: "py-carried", module: "scripts/gates/policy_static_scanner.py", argForm: "target-flag", port_todo: "port-policy-static", counts: "1 suite (version-suffix, pack-name vendor checks)" },
  { id: "cp016-trio", family: "cp016", kind: "py-carried", module: "scripts/gates/scanner/cp016_gate_scanner.py", argForm: "target-flag", port_todo: "port-cp016-trio", counts: "8 checks" },
  { id: "pack-constraints", family: "pack-suite", kind: "py-carried", module: "scripts/gates/scan_pack_constraints.py", argForm: "target-flag", port_todo: "port-pack-constraints", counts: "19 checks (the one standing CB-0 copy; scripts/scanner/ dropped)" },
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
