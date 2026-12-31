/* Humvee mesh-ref resolver harness (layout specification section 7):
 * the move of the three Humvee exteriors to their home pack stands or
 * falls on the pack-qualified reference form resolving. This harness
 * proves, over the three binding surfaces the specification names
 * (the subject pack's archetypes table, the archetypes array embedded
 * in its work-packages table, and the archetypes table in its pack
 * generator script, which regenerates the first two):
 *   1. the three moved archetype records bind by mesh_ref / svg_ref
 *      in the "<pack>:<path>" form and carry no pack-local path field;
 *   2. every such reference resolves through the subject pack's
 *      declared mounts closure to a file standing in the named pack,
 *      whose bytes and sha256 equal the home pack's class-manifest
 *      binding for that path;
 *   3. the three surfaces agree on every binding value, so a
 *      regeneration reproduces the reference form;
 *   4. the four archetypes whose meshes home in the subject pack
 *      still bind pack-locally, and their targets stand;
 *   5. each moved mesh stands exactly once under packs/, in the home
 *      pack, and no iter-1 Humvee file stands anywhere.
 * The subject pack, the home pack, and every surface are derived at
 * run time from the packs' own manifests and records; this file
 * names no pack.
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

const packIds = readdirSync(PACKS, { withFileTypes: true })
  .filter((e) => e.isDirectory() && existsSync(join(PACKS, e.name, "pack-manifest.json")))
  .map((e) => e.name)
  .sort();
const mountsOf = (pack) => readJson(join(PACKS, pack, "pack-manifest.json")).mounts ?? [];

// The subject pack: the one pack whose archetypes table carries
// records binding by pack-qualified reference into another pack.
const subjects = [];
for (const pack of packIds) {
  const tablePath = join(PACKS, pack, "archetypes.json");
  if (!existsSync(tablePath)) continue;
  if (readJson(tablePath).some((r) => typeof r.mesh_ref === "string")) subjects.push(pack);
}
assert.equal(subjects.length, 1,
  `expected exactly one pack binding archetypes by pack-qualified reference, found ${subjects.length}`);
const SUBJECT = subjects[0];
const archetypes = readJson(join(PACKS, SUBJECT, "archetypes.json"));
const movedRecords = archetypes.filter((r) => typeof r.mesh_ref === "string");
const localRecords = archetypes.filter((r) => typeof r.mesh_path === "string");
assert.equal(movedRecords.length, 3, "the subject pack does not carry three moved archetypes");
assert.equal(localRecords.length, 4, "the subject pack does not carry four pack-local archetypes");
const MOVED_UIDS = movedRecords.map((r) => r.archetype_uid);
const LOCAL_UIDS = localRecords.map((r) => r.archetype_uid);

// The home pack: the single pack every moved reference names.
const homePacks = new Set(
  movedRecords.flatMap((r) => [r.mesh_ref, r.svg_ref].map((ref) => ref.split(":")[0])),
);
assert.equal(homePacks.size, 1, "the moved references do not name one home pack");
const HOME = [...homePacks][0];

// Mounts closure of the subject pack, read from the manifests.
const closure = new Set([SUBJECT]);
for (const m of mountsOf(SUBJECT)) { closure.add(m); for (const t of mountsOf(m)) closure.add(t); }
assert.ok(closure.has(HOME), "the home pack stands outside the subject pack's mounts closure");

// The home pack's class manifest binding the moved paths: the one
// class manifest under the home pack's assets/ whose families bind
// every moved reference path.
const movedPaths = new Set(
  movedRecords.flatMap((r) => [r.mesh_ref, r.svg_ref].map((ref) => ref.split(":")[1])),
);
const bindingKeysOf = (cm) => new Set(
  (cm.families ?? []).flatMap((fam) => Object.values(fam.files ?? {}).map((e) => `assets/${e.path}`)),
);
const classManifests = readdirSync(join(PACKS, HOME, "assets"))
  .filter((n) => n.endsWith("-manifest.json"))
  .map((n) => readJson(join(PACKS, HOME, "assets", n)));
const bindingManifests = classManifests.filter((cm) => [...movedPaths].every((p) => bindingKeysOf(cm).has(p)));
assert.equal(bindingManifests.length, 1,
  "the home pack does not carry exactly one class manifest binding the moved paths");
const vm = bindingManifests[0];
const bindingByPath = new Map();
for (const fam of vm.families) {
  for (const entry of Object.values(fam.files ?? {})) {
    bindingByPath.set(`assets/${entry.path}`, entry);
  }
}

// The moved class token, read from the moved families' own ids.
const movedFamilies = vm.families.filter(
  (fam) => Object.values(fam.files ?? {}).some((e) => movedPaths.has(`assets/${e.path}`)),
);
assert.equal(movedFamilies.length, 3, "the home class manifest does not carry the three moved families");
const classToken = movedFamilies[0].family_id.split("-")[1].toLowerCase();
assert.ok(
  movedFamilies.every((f) => f.family_id.split("-")[1].toLowerCase() === classToken),
  "the moved families do not share one class token",
);

function resolveRef(ref, surface, uid) {
  const m = /^([a-z0-9-]+):(.+)$/.exec(ref);
  assert.ok(m, `${surface}/${uid}: '${ref}' is not in "<pack>:<path>" form`);
  const [, pack, path] = m;
  assert.ok(closure.has(pack), `${surface}/${uid}: pack '${pack}' is outside the subject pack's mounts closure`);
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
  for (const uid of MOVED_UIDS) {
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
      assert.ok(existsSync(join(PACKS, SUBJECT, rec[key])),
        `${surface}/${uid}: pack-local target '${rec[key]}' does not stand`);
    }
  }
  return bindings;
}

const fromArchetypes = checkRecords(archetypes, "archetypes.json");
const wp = readJson(join(PACKS, SUBJECT, "work_packages.json"));
const fromWorkPackages = checkRecords(wp.archetypes, "work_packages.json");

// The generator surface: the archetypes table's binding literals in
// the subject pack's pack generator script.
const genName = readdirSync(join(PACKS, SUBJECT, "scripts"))
  .find((n) => /^generate-.+-pack\.mjs$/.test(n));
assert.ok(genName, "the subject pack carries no pack generator script");
const genSrc = readFileSync(join(PACKS, SUBJECT, "scripts", genName), "utf8");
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
assert.equal(genRecords.length, archetypes.length, "the generator table does not carry every archetype");
const fromGenerator = checkRecords(genRecords, genName);

assert.deepEqual(fromWorkPackages, fromArchetypes, "work_packages.json bindings disagree with archetypes.json");
assert.deepEqual(fromGenerator, fromArchetypes, "the generator table disagrees with archetypes.json");

// One copy: the moved meshes stand exactly once, in the home pack;
// the iter-1 names stand nowhere under packs/.
const allFiles = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p); else allFiles.push(p);
  }
})(PACKS);
for (const uid of MOVED_UIDS) {
  const ref = fromArchetypes[uid].mesh_ref;
  const target = join(PACKS, ref.split(":")[0], ref.split(":")[1]);
  const hash = sha256(readFileSync(target));
  const copies = allFiles.filter((f) => f.endsWith(".obj") && sha256(readFileSync(f)) === hash);
  assert.deepEqual(copies.map((f) => relative(ROOT, f)), [relative(ROOT, target)],
    `${uid}: the moved mesh does not stand exactly once at its home`);
}
assert.ok(!allFiles.some((f) => new RegExp(`${classToken}_m11\\d\\d.*iter-1`, "i").test(f)),
  "an iter-1 Humvee file still stands under packs/");

// The subject pack's manifest carries no moved file; its moved-class
// manifest is gone; the home class manifest carries the three
// moved-class families.
const subjectManifest = readJson(join(PACKS, SUBJECT, "pack-manifest.json"));
assert.ok(!subjectManifest.files.some((f) => f.path.includes(classToken)),
  "the subject pack's files[] still binds a moved-class file");
assert.ok(!existsSync(join(PACKS, SUBJECT, "assets", `${classToken}-manifest.json`)),
  "the subject pack's moved-class manifest still stands");
const movedFamilyIds = new Set(movedFamilies.map((f) => f.family_id));
assert.equal(
  vm.families.filter((f) => movedFamilyIds.has(f.family_id)).length, 3,
  "the home class manifest does not carry the three moved-class families");

console.log("HUMVEE MESH-REF RESOLUTION PASS over 3 surfaces: " +
  `${MOVED_UIDS.length} moved archetypes resolve by mesh_ref/svg_ref through the subject pack's mounts closure ` +
  `(${[...closure].join(", ")}); surfaces agree; each mesh stands exactly once, in the home pack`);
