/* Humvee mesh-ref resolver harness (layout specification section 7):
 * the move of the three Humvee exteriors to the common pack stands or
 * falls on the pack-qualified reference form resolving. This harness
 * proves, over the three binding surfaces the specification names
 * (packs/motor-t/archetypes.json, the archetypes array embedded in
 * packs/motor-t/work_packages.json, and the ARCHETYPES table in
 * packs/motor-t/scripts/generate-motor-t-pack.mjs, which regenerates
 * the first two):
 *   1. the three HMMWV archetype records bind by mesh_ref / svg_ref
 *      in the "<pack>:<path>" form and carry no pack-local path field;
 *   2. every such reference resolves through Motor T's declared
 *      mounts closure to a file standing in the named pack, whose
 *      bytes and sha256 equal the home pack's class-manifest binding
 *      (packs/common/assets/vehicle-manifest.json);
 *   3. the three surfaces agree on every binding value, so a
 *      regeneration reproduces the reference form;
 *   4. the four archetypes whose meshes home in Motor T still bind
 *      pack-locally, and their targets stand;
 *   5. each moved mesh stands exactly once under packs/, in the
 *      common pack, and no iter-1 Humvee file stands anywhere.
 * Run with: npm run test:humvee-refs
 */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const PACKS = join(ROOT, "packs");
const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");
const readJson = (p) => JSON.parse(readFileSync(p, "utf8"));

const HMMWV_UIDS = ["ARCH-HMMWV-CARGO", "ARCH-HMMWV-ARM", "ARCH-HMMWV-CMD"];
const LOCAL_UIDS = ["ARCH-MTVR", "ARCH-JLTV", "ARCH-TRAILER", "ARCH-WRECKER"];

// Mounts closure of motor-t, read from the manifests themselves.
const mountsOf = (pack) => readJson(join(PACKS, pack, "pack-manifest.json")).mounts ?? [];
const closure = new Set(["motor-t"]);
for (const m of mountsOf("motor-t")) { closure.add(m); for (const t of mountsOf(m)) closure.add(t); }

// The home pack's class-manifest bindings, by pack-relative path.
const vm = readJson(join(PACKS, "common", "assets", "vehicle-manifest.json"));
const bindingByPath = new Map();
for (const fam of vm.families) {
  for (const entry of Object.values(fam.files ?? {})) {
    bindingByPath.set(`assets/${entry.path}`, entry);
  }
}

function resolveRef(ref, surface, uid) {
  const m = /^([a-z0-9-]+):(.+)$/.exec(ref);
  assert.ok(m, `${surface}/${uid}: '${ref}' is not in "<pack>:<path>" form`);
  const [, pack, path] = m;
  assert.ok(closure.has(pack), `${surface}/${uid}: pack '${pack}' is outside motor-t's mounts closure`);
  const file = join(PACKS, pack, path);
  assert.ok(existsSync(file), `${surface}/${uid}: '${ref}' does not stand in the tree`);
  const bytes = readFileSync(file);
  const binding = bindingByPath.get(path);
  assert.ok(binding, `${surface}/${uid}: no class-manifest binding stands for '${path}'`);
  assert.equal(binding.bytes, bytes.length, `${surface}/${uid}: byte count for '${path}' disagrees with its binding`);
  assert.equal(binding.sha256, sha256(bytes), `${surface}/${uid}: sha256 for '${path}' disagrees with its binding`);
  return ref;
}

function checkRecords(records, surface) {
  const byUid = new Map(records.map((r) => [r.archetype_uid, r]));
  const bindings = {};
  for (const uid of HMMWV_UIDS) {
    const rec = byUid.get(uid);
    assert.ok(rec, `${surface}: ${uid} missing`);
    assert.ok(!("mesh_path" in rec) && !("svg_path" in rec),
      `${surface}/${uid}: still binds by a pack-local path field`);
    bindings[uid] = {
      mesh_ref: resolveRef(rec.mesh_ref, surface, uid),
      svg_ref: resolveRef(rec.svg_ref, surface, uid),
    };
  }
  for (const uid of LOCAL_UIDS) {
    const rec = byUid.get(uid);
    assert.ok(rec, `${surface}: ${uid} missing`);
    for (const key of ["mesh_path", "svg_path"]) {
      assert.ok(existsSync(join(PACKS, "motor-t", rec[key])),
        `${surface}/${uid}: pack-local target '${rec[key]}' does not stand`);
    }
  }
  return bindings;
}

const fromArchetypes = checkRecords(readJson(join(PACKS, "motor-t", "archetypes.json")), "archetypes.json");
const wp = readJson(join(PACKS, "motor-t", "work_packages.json"));
const fromWorkPackages = checkRecords(wp.archetypes, "work_packages.json");

// The generator surface: the ARCHETYPES table's binding literals.
const genSrc = readFileSync(join(PACKS, "motor-t", "scripts", "generate-motor-t-pack.mjs"), "utf8");
const genRecords = [];
for (const block of genSrc.split("archetype_uid:").slice(1)) {
  const head = /^\s*"([^"]+)"/.exec(block);
  if (!head) continue;
  const rec = { archetype_uid: head[1] };
  for (const key of ["mesh_ref", "svg_ref", "mesh_path", "svg_path"]) {
    const hit = new RegExp(`${key}:\\s*"([^"]+)"`).exec(block.slice(0, 800));
    if (hit) rec[key] = hit[1];
  }
  if ("mesh_ref" in rec || "mesh_path" in rec) genRecords.push(rec);
}
assert.equal(genRecords.length, 7, "the generator table does not carry all seven archetypes");
const fromGenerator = checkRecords(genRecords, "generate-motor-t-pack.mjs");

assert.deepEqual(fromWorkPackages, fromArchetypes, "work_packages.json bindings disagree with archetypes.json");
assert.deepEqual(fromGenerator, fromArchetypes, "the generator table disagrees with archetypes.json");

// One copy: the moved meshes stand exactly once, in common; the
// iter-1 names stand nowhere under packs/.
const allFiles = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p); else allFiles.push(p);
  }
})(PACKS);
for (const uid of HMMWV_UIDS) {
  const ref = fromArchetypes[uid].mesh_ref;
  const target = join(PACKS, ref.split(":")[0], ref.split(":")[1]);
  const hash = sha256(readFileSync(target));
  const copies = allFiles.filter((f) => f.endsWith(".obj") && sha256(readFileSync(f)) === hash);
  assert.deepEqual(copies.map((f) => relative(ROOT, f)), [relative(ROOT, target)],
    `${uid}: the moved mesh does not stand exactly once at its common home`);
}
assert.ok(!allFiles.some((f) => /hmmwv_m11\d\d.*iter-1/i.test(f)),
  "an iter-1 Humvee file still stands under packs/");

// Motor T's manifest carries no moved file; the class manifest is gone.
const mtManifest = readJson(join(PACKS, "motor-t", "pack-manifest.json"));
assert.ok(!mtManifest.files.some((f) => f.path.includes("hmmwv")), "motor-t files[] still binds a Humvee file");
assert.ok(!existsSync(join(PACKS, "motor-t", "assets", "hmmwv-manifest.json")), "motor-t's hmmwv class manifest still stands");
assert.equal(vm.families.filter((f) => f.family_id.startsWith("VEH-HMMWV")).length, 3,
  "common's vehicle manifest does not carry the three VEH-HMMWV families");

console.log("HUMVEE MESH-REF RESOLUTION PASS over 3 surfaces: " +
  "3 HMMWV archetypes resolve by mesh_ref/svg_ref through motor-t's mounts closure " +
  `(${[...closure].join(", ")}); surfaces agree; each mesh stands exactly once, in common`);
