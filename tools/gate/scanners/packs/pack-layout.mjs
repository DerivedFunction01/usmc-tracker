#!/usr/bin/env node
/**
 * Scanner: pack-layout
 * Rule: PACK-LAYOUT: the pack-asset layout specification
 * (specs/pack-asset-layout.md, adopted) enforced over
 * packs/: class-home placement (section 2), the naming grammar
 * (section 3), the LOD form (section 5), rendition-in-manifest
 * (section 4), reference-not-copy (section 8), the archetype
 * binding form (section 7), built-in placement (section 11), and
 * the directory cap inside packs/ (section 2: class manifests at
 * a pack's assets/ root are that subtree's index, not its
 * content, and stand outside the cap's count at any class count).
 *
 * Stated boundaries: the rendition leg reads parametric class
 * sources (section 13's letter); class-manifest file bindings are
 * the manifest families' ground, not this leg's. The naming leg's
 * banned-token class carries the mechanically separable filename
 * content (iteration, detail, version, LOD); size and color words
 * are not separable from slug words and stand under the charset
 * and prefix grammar instead. Declared prefixes are the
 * specification's class-kind prefixes (str-, fst-, plt-) unioned
 * with the prefixes the tree's own class manifests carry: a class
 * manifest's declared prefix field where one stands declared, and
 * otherwise the family-head derivation from its family_id values,
 * the fallback for a class manifest that declares no prefix field.
 */
import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import {
  SKIP_DIRS, formatResult, makeFinding, printResult,
  readJsonSafe, sha256Hex, walkFiles, withTempDir, writeFile,
} from "../../common.mjs";
import { discoverPackDirs } from "../../pack-discovery.mjs";
import { FOLDER_CREEP_FILES, FOLDER_MAX_FILES } from "../../pack-common.mjs";

export const META = { name: "pack-layout", rule: "PACK-LAYOUT" };
const MESH_EXTS = [".obj", ".glb", ".gltf"];
const ASSET_EXTS = [".obj", ".glb", ".gltf", ".svg", ".mtl"];
const SPEC_PREFIXES = ["str-", "fst-", "plt-"];
const KEBAB_STEM = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function rel(root, p) {
  return path.relative(root, p).split(path.sep).join("/");
}

function isClassSource(name) {
  return name.endsWith(".param.json") || name.endsWith(".spec.json");
}

function stemOf(name) {
  if (name.endsWith(".param.json")) return name.slice(0, -".param.json".length);
  if (name.endsWith(".spec.json")) return name.slice(0, -".spec.json".length);
  const ext = path.extname(name);
  return ext ? name.slice(0, -ext.length) : name;
}

function listDirs(base) {
  const out = [];
  if (!fs.existsSync(base)) return out;
  (function visit(dir) {
    out.push(dir);
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      if (e.isDirectory() && !SKIP_DIRS.has(e.name)) visit(path.join(dir, e.name));
    }
  })(base);
  return out;
}

function declaredPrefixes(root, packs) {
  const prefixes = new Set(SPEC_PREFIXES);
  for (const pack of packs) {
    const assetsDir = path.join(root, "packs", pack, "assets");
    for (const f of walkFiles(assetsDir, [".json"])) {
      if (!path.basename(f).endsWith("-manifest.json")) continue;
      const parsed = readJsonSafe(f);
      if (!parsed.ok || !parsed.data) continue;
      const declared = typeof parsed.data.prefix === "string" ? parsed.data.prefix.trim().toLowerCase() : "";
      if (/^[a-z0-9]+-$/.test(declared)) {
        prefixes.add(declared);
        continue;
      }
      const families = Array.isArray(parsed.data.families) ? parsed.data.families : [];
      for (const fam of families) {
        const id = typeof fam?.family_id === "string" ? fam.family_id : "";
        const m = /^([A-Za-z0-9]+)-/.exec(id);
        if (m) prefixes.add(`${m[1].toLowerCase()}-`);
      }
    }
  }
  return prefixes;
}

export function scan(root) {
  const findings = [];
  const packsRoot = path.join(root, "packs");
  if (!fs.existsSync(packsRoot)) {
    return formatResult({
      name: META.name,
      population: { packs: 0, mode: "no-packs" },
      findings: [makeFinding({ rule: META.rule, path: "packs", severity: "error", category: "missing-packs", detail: "FAIL_CLOSED: no packs/ directory in the target" })],
    });
  }
  const packs = discoverPackDirs(root);
  if (packs.length === 0) {
    return formatResult({
      name: META.name,
      population: { packs: 0, mode: "no-packs" },
      findings: [makeFinding({ rule: META.rule, path: "packs", severity: "error", category: "missing-packs", detail: "FAIL_CLOSED: zero pack directories under packs/" })],
    });
  }
  const allFiles = walkFiles(packsRoot).map((p) => rel(root, p));
  const prefixes = declaredPrefixes(root, packs);
  const population = {
    packs: packs.length,
    asset_files: 0,
    naming_files: 0,
    param_classes: 0,
    meshes_hashed: 0,
    lod_dirs: 0,
    directories_judged: 0,
    archetype_binding: "inert",
  };

  // Section 2: class-home placement. Geometry-bearing and class
  // source files stand under the pack's assets/ subtree; a meshes/
  // home at pack level is a second mesh home, and the embedded
  // mesh index gathered at a pack root stands with it.
  for (const f of allFiles) {
    const parts = f.split("/");
    const name = parts[parts.length - 1];
    const ext = path.extname(name).toLowerCase();
    if (ASSET_EXTS.includes(ext) || isClassSource(name)) {
      population.asset_files += 1;
      if (parts[2] !== "assets") {
        findings.push(makeFinding({
          rule: META.rule, path: f, severity: "error", category: "asset-outside-assets-home",
          detail: "asset file stands outside the pack's assets/ subtree; section 2 homes every asset file under assets/",
        }));
      }
    }
    if (parts.length === 4 && parts[2] === "meshes") {
      findings.push(makeFinding({
        rule: META.rule, path: f, severity: "error", category: "second-mesh-home",
        detail: "a meshes/ home at pack level is a second mesh home beside assets/; section 2 states one asset subtree per pack",
      }));
    }
    if (parts.length === 3 && /^embedded-meshes.*\.json$/.test(name)) {
      findings.push(makeFinding({
        rule: META.rule, path: f, severity: "error", category: "second-mesh-home",
        detail: "the embedded-mesh index gathered at the pack root stands with the second mesh home; section 2 states one asset subtree per pack",
      }));
    }
  }

  // Section 3: the naming grammar over asset files under assets/,
  // outside the tool-set homes (the standing register-identity
  // exception) and outside class manifests (records, not assets).
  for (const f of allFiles) {
    const parts = f.split("/");
    if (parts[2] !== "assets") continue;
    if (parts[3] === "tools") continue;
    const name = parts[parts.length - 1];
    const ext = path.extname(name).toLowerCase();
    if (!ASSET_EXTS.includes(ext) && !isClassSource(name)) continue;
    population.naming_files += 1;
    const stem = stemOf(name);
    if (!KEBAB_STEM.test(stem)) {
      findings.push(makeFinding({
        rule: META.rule, path: f, severity: "error", category: "filename-charset",
        detail: "filename is not a lowercase hyphen-separated slug; section 3 states one grammar: no underscores, no uppercase, no suffix forms",
      }));
    } else if (![...prefixes].some((p) => stem.startsWith(p))) {
      findings.push(makeFinding({
        rule: META.rule, path: f, severity: "error", category: "filename-prefix",
        detail: `slug carries no declared class prefix (declared: ${[...prefixes].sort().join(", ")}); a class adopted later declares its prefix in its class manifest at intake`,
      }));
    }
    const segments = stem.toLowerCase().split(/[-_]/);
    const banned = segments.find((s) => s === "iter" || s === "detail" || /^(v|rev|lod)\d+$/.test(s));
    if (banned) {
      findings.push(makeFinding({
        rule: META.rule, path: f, severity: "error", category: "filename-banned-token",
        detail: `filename carries '${banned}' as content; a filename carries identity only, and iteration, detail, version, and LOD are never filename content (sections 3 and 5)`,
      }));
    }
  }

  // Section 5: the LOD form. LOD stands only as lod1 to lod3
  // directories inside an asset's or area's own home.
  for (const dirAbs of listDirs(packsRoot)) {
    const dirRel = rel(root, dirAbs);
    const parts = dirRel.split("/");
    const name = parts[parts.length - 1];
    const m = /^lod(\d+)$/i.exec(name);
    if (!m) continue;
    population.lod_dirs += 1;
    const level = Number(m[1]);
    if (level < 1 || level > 3) {
      findings.push(makeFinding({
        rule: META.rule, path: dirRel, severity: "error", category: "lod-form",
        detail: `LOD directory level ${level} stands outside the lod1 to lod3 form; the home mesh itself is LOD 0`,
      }));
    } else if (parts.length < 5) {
      findings.push(makeFinding({
        rule: META.rule, path: dirRel, severity: "error", category: "lod-form",
        detail: "LOD directory stands outside an asset or area home; section 5 homes LOD directories inside the asset's own home under assets/",
      }));
    }
  }

  // Section 4: the rendition relation lives in the class source.
  // Every declared file stands on disk at its declared path, and
  // every rendition standing on disk for the class is declared.
  for (const f of allFiles.filter((x) => x.endsWith(".param.json"))) {
    const parsed = readJsonSafe(path.join(root, f));
    if (!parsed.ok || !parsed.data) continue;
    const param = parsed.data;
    population.param_classes += 1;
    const assetsHome = path.join(root, path.dirname(path.dirname(f)));
    const slug = path.basename(f).replace(/\.param\.json$/, "");
    const declared = [];
    if (typeof param?.geometry_ref?.obj_path === "string" && param.geometry_ref.obj_path) {
      declared.push(["geometry", param.geometry_ref.obj_path]);
    }
    const svgRefs = param && typeof param.svg_refs === "object" && param.svg_refs ? param.svg_refs : {};
    for (const [role, p] of Object.entries(svgRefs)) {
      if (typeof p === "string" && p) declared.push([role, p]);
    }
    const declaredBasenames = new Set(declared.map(([, p]) => path.basename(p)));
    for (const [role, p] of declared) {
      if (!fs.existsSync(path.join(assetsHome, p))) {
        const elsewhere = allFiles.filter((x) => x.startsWith(`${f.split("/").slice(0, 3).join("/")}/`) && path.basename(x) === path.basename(p));
        findings.push(makeFinding({
          rule: META.rule, path: f, severity: "error", category: "rendition-declared-missing",
          detail: `declared ${role} path '${p}' does not stand on disk at that path${elsewhere.length ? `; the file stands at ${elsewhere[0].split("/").slice(3).join("/")}` : ""}; a declared rendition stands in its section 2 home at the declared path`,
        }));
      }
    }
    const packAssetsRel = f.split("/").slice(0, 3).join("/");
    for (const vf of allFiles) {
      if (!vf.startsWith(`${packAssetsRel}/`)) continue;
      if (!vf.endsWith(".svg")) continue;
      const base = path.basename(vf);
      const vStem = base.slice(0, -".svg".length);
      if (vStem !== slug && !vStem.startsWith(`${slug}-`)) continue;
      if (!declaredBasenames.has(base)) {
        findings.push(makeFinding({
          rule: META.rule, path: vf, severity: "error", category: "rendition-undeclared-on-disk",
          detail: `rendition stands on disk for class ${slug} but no declared path in its class source (${f}) names it; no consumer discovers renditions by filename pattern`,
        }));
      }
    }
  }

  // Section 8: reference, not copy. A mesh's bytes stand in
  // exactly one pack; byte identity across two packs is a finding
  // whatever the files are named.
  const byHash = new Map();
  for (const f of allFiles) {
    if (!MESH_EXTS.includes(path.extname(f).toLowerCase())) continue;
    population.meshes_hashed += 1;
    const h = sha256Hex(fs.readFileSync(path.join(root, f)));
    if (!byHash.has(h)) byHash.set(h, []);
    byHash.get(h).push(f);
  }
  for (const files of byHash.values()) {
    if (files.length < 2) continue;
    const packOf = (f) => f.split("/")[1];
    if (new Set(files.map(packOf)).size < 2) continue;
    const [first, ...copies] = files;
    for (const copy of copies) {
      findings.push(makeFinding({
        rule: META.rule, path: copy, severity: "error", category: "mesh-byte-copy-across-packs",
        detail: `mesh bytes stand identically at ${first} (pack ${packOf(first)}); an asset stands exactly once, in its home pack, and a working pack binds it by a pack-qualified reference`,
      }));
    }
  }

  // Section 7: the archetype binding form. The leg is inert until
  // the Humvee exteriors stand in a shared-substrate pack (the move's
  // precondition state, read from the tree); once they stand, an
  // archetype record binding a mesh homed in another pack by a
  // pack-local path field is a finding.
  // The shared-substrate packs (the packs the other packs mount) are
  // discovered from the manifests' mounts graph, never named: every
  // pack that stands in another pack's mounts and mounts nothing
  // itself. The standing fleet mounts two such packs, so the state
  // is read across all of them; no substrate standing, no
  // precondition.
  const mountsOf = new Map();
  for (const pack of packs) {
    const mf = readJsonSafe(path.join(root, "packs", pack, "pack-manifest.json"));
    mountsOf.set(pack, mf.ok && Array.isArray(mf.data?.mounts) ? mf.data.mounts.map(String) : []);
  }
  const mountedByOthers = new Set([...mountsOf.values()].flat());
  const substrates = packs.filter((p) => mountedByOthers.has(p) && (mountsOf.get(p) || []).length === 0);
  let humveeStands = false;
  for (const sub of substrates) {
    const subAssets = allFiles.filter((f) => f.startsWith(`packs/${sub}/assets/`));
    if (subAssets.some((f) => path.basename(f).startsWith("veh-hmmwv"))) { humveeStands = true; break; }
    const vm = readJsonSafe(path.join(root, "packs", sub, "assets", "vehicle-manifest.json"));
    if (vm.ok && Array.isArray(vm.data?.families)) {
      humveeStands = vm.data.families.some((fam) => String(fam?.family_id || "").startsWith("VEH-HMMWV"));
    }
    if (humveeStands) break;
  }
  if (humveeStands) {
    population.archetype_binding = "active";
    const basenameHome = new Map();
    for (const f of allFiles) {
      const b = path.basename(f);
      if (!basenameHome.has(b)) basenameHome.set(b, []);
      basenameHome.get(b).push(f);
    }
    const visitRecords = (node, pack, fileRel) => {
      if (Array.isArray(node)) { for (const n of node) visitRecords(n, pack, fileRel); return; }
      if (!node || typeof node !== "object") return;
      for (const key of ["mesh_path", "svg_path"]) {
        const target = node[key];
        if (typeof target !== "string" || !target) continue;
        if (fs.existsSync(path.join(root, "packs", pack, target))) continue;
        const homes = (basenameHome.get(path.basename(target)) || []).filter((h) => h.split("/")[1] !== pack);
        if (homes.length) {
          findings.push(makeFinding({
            rule: META.rule, path: fileRel, severity: "error", category: "archetype-path-binding",
            detail: `archetype record binds '${target}' by a pack-local path field, but the mesh stands at ${homes[0]} in another pack; section 7 states the pack-qualified mesh_ref form for cross-pack bindings`,
          }));
        }
      }
      for (const v of Object.values(node)) visitRecords(v, pack, fileRel);
    };
    for (const pack of packs) {
      for (const surface of ["archetypes.json", "work_packages.json"]) {
        const fileRel = `packs/${pack}/${surface}`;
        const parsed = readJsonSafe(path.join(root, fileRel));
        if (parsed.ok && parsed.data) visitRecords(parsed.data, pack, fileRel);
      }
    }
  }

  // Section 11: built-ins carry one declared home each. The SDS
  // bundle's declared end state is the synced home under
  // tools/gate/sds/; its superseded vendored home standing again
  // is a finding. Skills stand in the root skills/ home only, and
  // gate scanner data in its declared data home only.
  if (fs.existsSync(path.join(root, "scripts", "gates", "sds_bundle"))) {
    findings.push(makeFinding({
      rule: META.rule, path: "scripts/gates/sds_bundle", severity: "error", category: "builtin-superseded-home",
      detail: "the vendored SDS bundle home stands again; its declared end state is the synced set under tools/gate/sds/, and a built-in carries one declared home",
    }));
  }
  for (const dirAbs of listDirs(root)) {
    const dirRel = rel(root, dirAbs);
    if (path.basename(dirAbs) === "skills" && dirRel !== "skills") {
      findings.push(makeFinding({
        rule: META.rule, path: dirRel, severity: "error", category: "builtin-duplicate-home",
        detail: "a second skills home stands; synced skills carry one declared home, the root skills/ directory",
      }));
    }
  }
  const dataHome = path.join(root, "tools", "gate", "scanners", "data");
  if (fs.existsSync(dataHome)) {
    const dataNames = new Set(fs.readdirSync(dataHome).filter((n) => !n.endsWith(".mjs")));
    for (const f of walkFiles(path.join(root, "tools"))) {
      const fRel = rel(root, f);
      if (fRel.startsWith("tools/gate/scanners/data/")) continue;
      if (fRel.startsWith("tools/gate/sds/")) continue;
      if (dataNames.has(path.basename(f))) {
        findings.push(makeFinding({
          rule: META.rule, path: fRel, severity: "error", category: "builtin-duplicate-home",
          detail: "gate scanner data stands outside its declared home at tools/gate/scanners/data/; built-in material carries one declared home",
        }));
      }
    }
  }

  // The directory cap inside packs/: the pack suite's standing
  // constants (cap over, creep band as a notice). Section 2's
  // index exclusion: class manifests at a pack's assets/ root
  // (the *-manifest.json records the class homes stand under)
  // are that subtree's index, not its content, and stand outside
  // the count at any class count; content files at the same root
  // count in full.
  for (const dirAbs of listDirs(packsRoot)) {
    const dirRel = rel(root, dirAbs);
    if (dirRel === "packs") continue;
    const dirParts = dirRel.split("/");
    const isAssetsRoot = dirParts.length === 3 && dirParts[2] === "assets";
    const count = fs.readdirSync(dirAbs, { withFileTypes: true })
      .filter((e) => e.isFile())
      .filter((e) => !(isAssetsRoot && e.name.endsWith("-manifest.json")))
      .length;
    population.directories_judged += 1;
    if (count > FOLDER_MAX_FILES) {
      findings.push(makeFinding({
        rule: META.rule, path: dirRel, severity: "error", category: "packs-directory-over-cap",
        detail: `directory holds ${count} direct files against the cap of ${FOLDER_MAX_FILES} inside packs/; a class group that would breach the cap groups by sub-family under its home`,
      }));
    } else if (count > FOLDER_CREEP_FILES) {
      findings.push(makeFinding({
        rule: META.rule, path: dirRel, severity: "notice", category: "packs-directory-creep-band",
        detail: `directory holds ${count} direct files, inside the creep band ${FOLDER_CREEP_FILES} to ${FOLDER_MAX_FILES} inside packs/`,
      }));
    }
  }

  return formatResult({ name: META.name, population, findings });
}

export function selfTest() {
  return withTempDir("gate_pack_layout_", (dir) => {
    // Conforming tree: the annex's conforming forms and named
    // exceptions, which must pass whole.
    writeFile(dir, "packs/shared/pack-manifest.json", JSON.stringify({ id: "shared", mounts: [] }));
    writeFile(dir, "packs/shared/assets/fastener-manifest.json", JSON.stringify({ schema: "fastener-assets-manifest", families: [{ family_id: "FST-HEX-BOLT", files: {} }] }));
    writeFile(dir, "packs/shared/assets/geometry/fst-hex-bolt.param.json", JSON.stringify({
      family_id: "FST-HEX-BOLT",
      geometry_ref: { obj_path: "obj/fst-hex-bolt.obj" },
      svg_refs: { top_down: "svg/plan/fst-hex-bolt-top.svg", front_elevation: "svg/elev/fst-hex-bolt-elev.svg" },
    }));
    // A class whose declared prefix is digit-bearing: the class
    // manifest's prefix field declares it in the contract form,
    // and its family_id head (Q5-FAM-01) is not letters alone, so
    // the family-head derivation could never state it.
    writeFile(dir, "packs/shared/assets/q5-grouped-manifest.json", JSON.stringify({ schema: "q5-grouped-assets-manifest", prefix: "q5-", families: [{ family_id: "Q5-FAM-01", files: {} }] }));
    writeFile(dir, "packs/shared/assets/geometry/q5-grouped/q5-fam-01.spec.json", "{}\n");
    writeFile(dir, "packs/shared/assets/obj/fst-hex-bolt.obj", "o bolt\n");
    writeFile(dir, "packs/shared/assets/svg/plan/fst-hex-bolt-top.svg", "<svg/>\n");
    writeFile(dir, "packs/shared/assets/svg/elev/fst-hex-bolt-elev.svg", "<svg/>\n");
    // The section 3 standing exception: register-identity tool
    // filenames under the tool-set homes.
    writeFile(dir, "packs/shared/assets/tools/set-01-07/MT-TOOL-01-GMTK-v1.obj", "o tool\n");
    // Plates in the grammar, an area home with its LOD chain, and
    // a generated distribution zip at the pack root (section 1).
    writeFile(dir, "packs/shared/assets/plates/plt-mt-f144-plate.svg", "<svg/>\n");
    writeFile(dir, "packs/shared/assets/yard/str-crane-pad.obj", "o pad\n");
    writeFile(dir, "packs/shared/assets/yard/lod1/str-crane-pad.obj", "o pad lod1\n");
    writeFile(dir, "packs/shared/asset-pack-shared.zip", "generated\n");
    // A second shared-substrate pack stands beside the first
    // (mounted by the working packs, mounting nothing, carrying
    // no Humvee state): the section 7 precondition reads across
    // every substrate, so the leg stays inert here whole.
    writeFile(dir, "packs/extra/pack-manifest.json", JSON.stringify({ id: "extra", mounts: [] }));
    writeFile(dir, "packs/extra/assets/geometry/str-x.param.json", JSON.stringify({
      family_id: "STR-X",
      geometry_ref: { obj_path: "obj/str-x.obj" },
      svg_refs: { top_down: "svg/plan/str-x-top.svg", front_elevation: "svg/elev/str-x-elev.svg" },
    }));
    writeFile(dir, "packs/extra/assets/obj/str-x.obj", "o x\n");
    writeFile(dir, "packs/extra/assets/svg/plan/str-x-top.svg", "<svg/>\n");
    writeFile(dir, "packs/extra/assets/svg/elev/str-x-elev.svg", "<svg/>\n");
    writeFile(dir, "packs/alpha/pack-manifest.json", JSON.stringify({ id: "alpha", mounts: ["shared", "extra"] }));
    writeFile(dir, "packs/alpha/archetypes.json", JSON.stringify([{ archetype_uid: "ARCH-1", archetype_ref: "shared:FST-HEX-BOLT" }]));
    writeFile(dir, "packs/beta/pack-manifest.json", JSON.stringify({ id: "beta", mounts: ["shared", "extra"] }));
    writeFile(dir, "packs/beta/archetypes.json", JSON.stringify([{ archetype_uid: "ARCH-HMMWV-CARGO", mesh_path: "assets/obj/hmmwv/str-hmmwv-shell.obj" }]));
    writeFile(dir, "packs/beta/assets/obj/hmmwv/str-hmmwv-shell.obj", "o shell\n");
    // Section 2's index exclusion: a many-classed pack whose
    // assets/ root carries more class manifests than the cap,
    // its content standing under the cap, passes whole.
    writeFile(dir, "packs/many/pack-manifest.json", JSON.stringify({ id: "many", mounts: [] }));
    for (let i = 1; i <= 22; i += 1) {
      writeFile(dir, `packs/many/assets/class-${String(i).padStart(2, "0")}-manifest.json`, JSON.stringify({ families: [] }));
    }
    writeFile(dir, "packs/many/assets/notes-a.txt", "x\n");
    writeFile(dir, "packs/many/assets/notes-b.txt", "x\n");
    writeFile(dir, "skills/design/asset_modeling_qa/SKILL.md", "x\n");
    let res = scan(dir);
    assert.equal(res.verdict, "PASS", JSON.stringify(res.findings, null, 2));
    assert.equal(res.findings.length, 0);

    // Violating tree: the annex's recorded nonconformance forms,
    // one specimen per leg, which must convict by category.
    const bad = withTempDir("gate_pack_layout_bad_", (d2) => {
      writeFile(d2, "packs/shared/pack-manifest.json", JSON.stringify({ id: "shared", mounts: [] }));
      writeFile(d2, "packs/shared/assets/fastener-manifest.json", JSON.stringify({ schema: "fastener-assets-manifest", families: [{ family_id: "FST-HEX-BOLT", files: {} }] }));
      writeFile(d2, "packs/shared/assets/vehicle-manifest.json", JSON.stringify({ schema: "vehicle-assets-manifest", families: [{ family_id: "VEH-HMMWV-M1151", files: {} }] }));
      writeFile(d2, "packs/shared/assets/obj/fst-dup-bolt.obj", "o dup\n");
      writeFile(d2, "packs/shared/assets/obj/vehicles/veh-hmmwv-m1151.obj", "o hmmwv\n");
      for (let i = 1; i <= 21; i += 1) writeFile(d2, `packs/shared/data/blob/blob-${String(i).padStart(2, "0")}.txt`, "x\n");
      for (let i = 1; i <= 19; i += 1) writeFile(d2, `packs/shared/data/creep/creep-${String(i).padStart(2, "0")}.txt`, "x\n");
      // The Humvee state stands in shared while a second
      // substrate (structures, mounted here, mounting nothing)
      // stands beside it: the section 7 leg reads across every
      // substrate and still activates.
      writeFile(d2, "packs/alpha/pack-manifest.json", JSON.stringify({ id: "alpha", mounts: ["shared", "structures"] }));
      writeFile(d2, "packs/alpha/assets/obj/fst-dup-bolt.obj", "o dup\n");
      writeFile(d2, "packs/alpha/assets/q4/par-01/PAR-01-v1.obj", "o par\n");
      writeFile(d2, "packs/alpha/str-stray.obj", "o stray\n");
      writeFile(d2, "packs/alpha/assets/lod1/str-lod-home.obj", "o lod\n");
      writeFile(d2, "packs/alpha/assets/q4/lod0/str-lod-level.obj", "o lod0\n");
      writeFile(d2, "packs/beta/pack-manifest.json", JSON.stringify({ id: "beta", mounts: ["shared"] }));
      writeFile(d2, "packs/beta/assets/obj/hmmwv/hmmwv_m1151_iter-1.obj", "o iter\n");
      writeFile(d2, "packs/beta/meshes/arch-hmmwv-arm.json", "{}\n");
      // The exclusion shields the index only: an assets/ root
      // whose content files alone breach the cap still convicts,
      // however many class manifests stand beside them.
      for (let i = 1; i <= 21; i += 1) writeFile(d2, `packs/beta/assets/blob-${String(i).padStart(2, "0")}.txt`, "x\n");
      for (let i = 1; i <= 3; i += 1) writeFile(d2, `packs/beta/assets/class-${String(i).padStart(2, "0")}-manifest.json`, JSON.stringify({ families: [] }));
      writeFile(d2, "packs/beta/archetypes.json", JSON.stringify([{ archetype_uid: "ARCH-HMMWV-ARMT", mesh_path: "assets/obj/hmmwv/veh-hmmwv-m1151.obj" }]));
      writeFile(d2, "packs/structures/pack-manifest.json", JSON.stringify({ id: "structures", mounts: [] }));
      writeFile(d2, "packs/structures/assets/geometry/str-x.param.json", JSON.stringify({
        family_id: "STR-X",
        geometry_ref: { obj_path: "obj/str-x.obj" },
        svg_refs: { top_down: "svg/str-x-top.svg", front_elevation: "svg/str-x-elev.svg" },
      }));
      writeFile(d2, "packs/structures/assets/obj/str-x.obj", "o x\n");
      writeFile(d2, "packs/structures/assets/svg/plan/str-x-top.svg", "<svg/>\n");
      writeFile(d2, "packs/structures/assets/svg/elev/str-x-elev.svg", "<svg/>\n");
      writeFile(d2, "scripts/gates/sds_bundle/leftover.txt", "x\n");
      return scan(d2);
    });
    assert.equal(bad.verdict, "FAIL");
    const cats = [...new Set(bad.findings.map((f) => f.category))].sort();
    assert.deepEqual(cats, [
      "archetype-path-binding",
      "asset-outside-assets-home",
      "builtin-superseded-home",
      "filename-banned-token",
      "filename-charset",
      "lod-form",
      "mesh-byte-copy-across-packs",
      "packs-directory-creep-band",
      "packs-directory-over-cap",
      "rendition-declared-missing",
      "second-mesh-home",
    ]);
    const missing = bad.findings.filter((f) => f.category === "rendition-declared-missing");
    assert.equal(missing.length, 2);
    assert.equal(bad.findings.filter((f) => f.category === "rendition-undeclared-on-disk").length, 0);

    // Declared-prefix conviction: on a tree whose only class
    // declares the digit-bearing prefix, a file under that prefix
    // validates (the conforming tree above) and a file outside it
    // still convicts by filename-prefix, exactly once.
    const outside = withTempDir("gate_pack_layout_prefix_", (d4) => {
      writeFile(d4, "packs/shared/pack-manifest.json", JSON.stringify({ id: "shared", mounts: [] }));
      writeFile(d4, "packs/shared/assets/q5-grouped-manifest.json", JSON.stringify({ schema: "q5-grouped-assets-manifest", prefix: "q5-", families: [{ family_id: "Q5-FAM-01", files: {} }] }));
      writeFile(d4, "packs/shared/assets/geometry/q5-grouped/q5-fam-01.spec.json", "{}\n");
      writeFile(d4, "packs/shared/assets/geometry/q5-grouped/zz-fam-01.spec.json", "{}\n");
      return scan(d4);
    });
    assert.equal(outside.verdict, "FAIL");
    assert.equal(outside.findings.length, 1, JSON.stringify(outside.findings, null, 2));
    assert.equal(outside.findings[0].category, "filename-prefix");
    assert.ok(outside.findings[0].path.endsWith("zz-fam-01.spec.json"));

    // Fail-closed: no packs population at all.
    const empty = withTempDir("gate_pack_layout_empty_", (d3) => scan(d3));
    assert.equal(empty.verdict, "FAIL");
    assert.equal(empty.findings[0].category, "missing-packs");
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
      console.error(`pack-layout self-test: ${err.message}`);
    }
    console.log(`[${ok ? "PASS" : "FAIL"}] pack-layout --self-test`);
    process.exit(ok ? 0 : 1);
  }
  const targetIdx = args.indexOf("--target");
  const root = targetIdx >= 0 && args[targetIdx + 1] ? path.resolve(args[targetIdx + 1]) : path.resolve(process.cwd());
  const res = scan(root);
  if (args.includes("--json")) console.log(JSON.stringify(res, null, 2));
  else printResult(res);
  process.exit(res.verdict === "PASS" ? 0 : 1);
}
