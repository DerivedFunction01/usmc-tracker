#!/usr/bin/env node
/**
 * Scanner: parametric-duplication
 * Rule: PARAMETRIC-DUPLICATION: geometry stands once per form for
 * one parametric class; parameter-differing meshes duplicate it.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { formatResult, makeFinding, printResult, readJsonSafe, walkFiles, withTempDir, writeFile } from "../../common.mjs";

export const META = { name: "parametric-duplication", rule: "PARAMETRIC-DUPLICATION" };
const MESH_EXTS = [".obj", ".glb", ".gltf"];

function tokensOf(value) {
  return String(value).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}

function tokenSet(values) {
  const out = new Set();
  for (const v of values) for (const t of tokensOf(v)) out.add(t);
  return out;
}

function classTokens(param) {
  const paramValues = [];
  const params = param && typeof param.parameters === "object" && param.parameters ? param.parameters : {};
  for (const spec of Object.values(params)) {
    if (spec && Array.isArray(spec.enum)) paramValues.push(...spec.enum);
  }
  const finishes = Array.isArray(param?.finish_variants) ? param.finish_variants : [];
  for (const f of finishes) {
    if (!f) continue;
    if (f.finish_id) paramValues.push(f.finish_id);
    if (f.label) paramValues.push(f.label);
    if (f.material) paramValues.push(f.material);
  }
  const formValues = [];
  const forms = Array.isArray(param?.sizing_variants) ? param.sizing_variants : [];
  for (const v of forms) {
    if (!v) continue;
    if (typeof v === "string") formValues.push(v);
    else {
      if (v.variant_id) formValues.push(v.variant_id);
      if (v.id) formValues.push(v.id);
      if (v.label) formValues.push(v.label);
    }
  }
  return { paramTokens: tokenSet(paramValues), formTokens: tokenSet(formValues) };
}

export function scan(root) {
  const packsRoot = path.join(root, "packs");
  const findings = [];
  if (!fs.existsSync(packsRoot)) {
    return formatResult({
      name: META.name,
      population: { classes: 0, meshes: 0, mode: "no-packs" },
      findings: [makeFinding({ rule: META.rule, path: "packs", severity: "error", category: "missing-packs", detail: "FAIL_CLOSED: no packs/ directory in the target" })],
    });
  }
  const paramFiles = walkFiles(packsRoot, [".json"]).filter((f) => f.endsWith(".param.json"));
  const meshFiles = walkFiles(packsRoot, MESH_EXTS);
  const meshByPackStem = new Map();
  for (const mf of meshFiles) {
    const rel = path.relative(root, mf).split(path.sep).join("/");
    const packId = rel.split("/")[1] || "";
    const stem = path.basename(mf).replace(/\.(obj|glb|gltf)$/i, "");
    const key = `${packId}::${stem}`;
    if (!meshByPackStem.has(key)) meshByPackStem.set(key, []);
    meshByPackStem.get(key).push(rel);
  }

  let classes = 0;
  let meshesJudged = 0;
  for (const pf of paramFiles) {
    const parsed = readJsonSafe(pf);
    if (!parsed.ok || !parsed.data) continue;
    const param = parsed.data;
    const paramRel = path.relative(root, pf).split(path.sep).join("/");
    const packId = paramRel.split("/")[1] || "";
    const classStem = path.basename(pf).replace(/\.param\.json$/i, "");
    classes += 1;
    const { paramTokens, formTokens } = classTokens(param);

    // The sanctioned mesh: the source's own geometry reference,
    // resolved against the assets home (the param file's grandparent).
    let sanctioned = null;
    const objPath = param?.geometry_ref?.obj_path;
    if (typeof objPath === "string" && objPath) {
      const assetsHome = path.dirname(path.dirname(pf));
      sanctioned = path.relative(root, path.join(assetsHome, objPath)).split(path.sep).join("/");
    }

    for (const [key, rels] of meshByPackStem) {
      const [mPack, mStem] = key.split("::");
      if (mPack !== packId) continue;
      if (mStem !== classStem && !mStem.startsWith(`${classStem}-`)) continue;
      for (const rel of rels) {
        meshesJudged += 1;
        if (sanctioned && rel === sanctioned) continue;
        const segments = rel.split("/");
        const inLodDir = segments.some((s) => /^lod\d+$/i.test(s));
        if (mStem === classStem && inLodDir) continue; // the sanctioned form's own LOD chain
        if (mStem === classStem && !sanctioned) continue; // the one mesh standing under the class's own name
        const remainder = mStem === classStem ? [] : tokensOf(mStem.slice(classStem.length + 1));
        const isParamDup = remainder.some((t) => paramTokens.has(t));
        const isDeclaredForm = remainder.length > 0 && remainder.every((t) => formTokens.has(t));
        if (isDeclaredForm && !isParamDup) continue;
        findings.push(makeFinding({
          rule: META.rule,
          path: rel,
          severity: "error",
          category: isParamDup ? "parameter-duplicated-mesh" : "undeclared-second-mesh",
          detail: isParamDup
            ? `mesh stands more than once for class ${classStem} (${paramRel}) with a parameter value as its difference - size, thread, and color are parameter values of the class's source, resolved through parameters and the material layer, never separate meshes`
            : `second mesh standing for class ${classStem} (${paramRel}) with no form ground declared in the class's parametric source - geometry stands once per form, and the form must be declared in the source`,
        }));
      }
    }
  }
  if (classes === 0) {
    findings.push(makeFinding({ rule: META.rule, path: "packs", severity: "error", category: "zero-classes", detail: "FAIL_CLOSED: zero parametric sources (.param.json) found under packs/" }));
  }
  return formatResult({
    name: META.name,
    population: { classes, meshes_judged: meshesJudged },
    findings,
  });
}

export function selfTest() {
  return withTempDir("gate_param_dup_", (dir) => {
    const param = {
      family_id: "VEH-BUS",
      parameters: {
        length_m: { unit: "m", enum: [9, 12] },
        drive: { unit: "option", enum: ["flathead", "phillips"] },
      },
      sizing_variants: [{ variant_id: "long-wheelbase" }],
      finish_variants: [
        { finish_id: "FIN-FLEET-WHITE", label: "Fleet White", material: "gloss_enamel" },
        { finish_id: "FIN-SERVICE-GREEN", label: "Service Green", material: "matte" },
      ],
      geometry_ref: { obj_path: "obj/veh-bus.obj" },
    };
    writeFile(dir, "packs/common/assets/geometry/veh-bus.param.json", JSON.stringify(param));
    writeFile(dir, "packs/common/assets/obj/veh-bus.obj", "o bus\n");
    // Declared form variant: stands.
    writeFile(dir, "packs/common/assets/obj/veh-bus-long-wheelbase.obj", "o bus-lwb\n");
    let res = scan(dir);
    assert.equal(res.verdict, "PASS");
    // Size-duplicated mesh: convicts.
    writeFile(dir, "packs/common/assets/obj/veh-bus-12.obj", "o bus-12\n");
    // Color-duplicated mesh: convicts in the same class.
    writeFile(dir, "packs/common/assets/obj/veh-bus-fin-service-green.obj", "o bus-green\n");
    // Undeclared second mesh: convicts.
    writeFile(dir, "packs/common/assets/obj/veh-bus-mystery.obj", "o bus-x\n");
    res = scan(dir);
    assert.equal(res.verdict, "FAIL");
    const cats = res.findings.map((f) => f.category).sort();
    assert.deepEqual(cats, ["parameter-duplicated-mesh", "parameter-duplicated-mesh", "undeclared-second-mesh"]);
    // Clean tree passes.
    const clean = withTempDir("gate_param_dup_clean_", (d2) => {
      writeFile(d2, "packs/common/assets/geometry/veh-bus.param.json", JSON.stringify(param));
      writeFile(d2, "packs/common/assets/obj/veh-bus.obj", "o bus\n");
      return scan(d2);
    });
    assert.equal(clean.verdict, "PASS");
    return true;
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args.includes("--self-test") || args.includes("--self-check")) {
    let ok = false;
    try {
      ok = selfTest();
    } catch (err) {
      console.error(`parametric-duplication self-test: ${err.message}`);
    }
    console.log(`[${ok ? "PASS" : "FAIL"}] parametric-duplication --self-test`);
    process.exit(ok ? 0 : 1);
  }
  const targetIdx = args.indexOf("--target");
  const root = targetIdx >= 0 && args[targetIdx + 1] ? path.resolve(args[targetIdx + 1]) : path.resolve(process.cwd());
  const res = scan(root);
  if (args.includes("--json")) console.log(JSON.stringify(res, null, 2));
  else printResult(res);
  process.exit(res.verdict === "PASS" ? 0 : 1);
}
