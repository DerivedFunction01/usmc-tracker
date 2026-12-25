#!/usr/bin/env node
// Carriage-form scanner: the gate leg of the payload carriage
// design's D-7. It censuses the built hosted artifact and the
// client bundle so the monolith carriage cannot return by a side
// door:
//
// - No asset-pack zip stands under the served tree: any file named
//   asset-pack-<pack-id>.zip under dist-hosted/ convicts. The asset
//   zip is a transport and archive form; a served face never
//   fetches it and never mounts it whole.
// - No client code path fetches a pack zip outside the import act:
//   the client source (src/**) is censused for the asset-pack
//   filename form in any string or template (the import act never
//   names the file; it receives user-supplied bytes through
//   loadAssetPack) and for a fetch() call whose argument span
//   references a .zip. Either standing in client code convicts.
// - Every payload URL the carriage index emits matches the
//   content-addressed form of D-1: each entry of every
//   asset-payloads.json standing in the built artifact carries a
//   path whose tail is <2-hex>/<sha256>.<ext>, the 2-hex equal to
//   the first two characters of the entry's declared sha256 and
//   the filename's hash equal to it whole. A path-addressed entry,
//   or one whose address disagrees with its declared hash,
//   convicts.
//
// Readings, each narrow: the zip census reads the built hosted
// tree (dist-hosted/) and fails closed when it does not stand, as
// the rendered legs fail closed on a missing snapshot; the gate
// runs this leg on a built tree. The index census covers the
// carriage indexes standing in the built artifact; where none
// stands (the index's home moved to the server's read-time
// derivation), the census reports zero indexes read and convicts
// nothing on that leg, the count standing on the leg's face. The
// client census reads source text, not behavior: a zip reference
// in a comment or a test string convicts as standing text, the
// same reading the served-vocabulary leg takes of its population.
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { extname, join, relative, resolve } from "node:path";

const SERVED_TREE = "dist-hosted";
const CLIENT_EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs"]);
const SKIP_DIRS = new Set(["node_modules", ".git", "__pycache__", "dist", "dist-hosted"]);
const ASSET_PACK_NAME_RE = /^asset-pack-.+\.zip$/;
const CLIENT_ZIP_NAME_RE = /asset-pack-[\w${}./-]*\.zip|asset-pack-\$\{/;
const CONTENT_ADDRESSED_TAIL_RE = /(?:^|\/)([0-9a-f]{2})\/([0-9a-f]{64})\.[A-Za-z0-9]+$/;
const MAX_FINDINGS = 40;
const MAX_INDEX_EXAMPLES = 10;

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir).sort()) {
    if (SKIP_DIRS.has(name)) continue;
    const full = join(dir, name);
    let st;
    try {
      st = statSync(full);
    } catch {
      continue;
    }
    if (st.isDirectory()) walk(full, out);
    else if (st.isFile()) out.push(full);
  }
  return out;
}

function censusServedTree(root, findings) {
  const treeRoot = join(root, SERVED_TREE);
  const files = walk(treeRoot);
  let zips = 0;
  for (const full of files) {
    const name = full.split(/[\\/]/).pop();
    if (ASSET_PACK_NAME_RE.test(name)) {
      zips += 1;
      if (findings.length < MAX_FINDINGS) {
        findings.push({
          file: relative(root, full).replace(/\\/g, "/"),
          line: 0,
          type: "asset_zip_in_served_tree",
          rule_id: "CF-ZIP",
          text: "An asset-pack zip stands under the served tree; the asset zip is a transport form and no served face fetches it.",
        });
      }
    }
  }
  return { files: files.length, zips };
}

function censusClient(root, findings) {
  const srcDir = join(root, "src");
  const files = walk(srcDir).filter((f) => CLIENT_EXTENSIONS.has(extname(f).toLowerCase()));
  let named = 0;
  let fetches = 0;
  for (const full of files) {
    const rel = relative(root, full).replace(/\\/g, "/");
    let text;
    try {
      text = readFileSync(full, "utf8");
    } catch {
      continue;
    }
    const lines = text.split("\n");
    lines.forEach((line, i) => {
      if (CLIENT_ZIP_NAME_RE.test(line)) {
        named += 1;
        if (findings.length < MAX_FINDINGS) {
          findings.push({
            file: rel,
            line: i + 1,
            type: "asset_pack_named_in_client",
            rule_id: "CF-CLIENT",
            text: "Client code names the asset-pack filename form; the import act receives bytes and never names the file.",
          });
        }
      }
    });
    let idx = 0;
    for (;;) {
      const at = text.indexOf("fetch(", idx);
      if (at < 0) break;
      const span = text.slice(at, at + 240);
      if (span.includes(".zip") || span.includes("asset-pack")) {
        fetches += 1;
        if (findings.length < MAX_FINDINGS) {
          const line = text.slice(0, at).split("\n").length;
          findings.push({
            file: rel,
            line,
            type: "zip_fetch_in_client",
            rule_id: "CF-CLIENT",
            text: "A client fetch() call references a zip; payload carriage is per-payload through the adapter, and zip ingress is the import act's user-supplied bytes.",
          });
        }
      }
      idx = at + 6;
    }
  }
  return { files: files.length, named, fetches };
}

function censusIndexes(root, findings) {
  const treeRoot = join(root, SERVED_TREE);
  const indexFiles = walk(treeRoot).filter((f) => f.split(/[\\/]/).pop() === "asset-payloads.json");
  let entries = 0;
  let convicted = 0;
  let examples = 0;
  for (const full of indexFiles) {
    const rel = relative(root, full).replace(/\\/g, "/");
    let data;
    try {
      data = JSON.parse(readFileSync(full, "utf8"));
    } catch {
      convicted += 1;
      if (examples < MAX_INDEX_EXAMPLES && findings.length < MAX_FINDINGS) {
        examples += 1;
        findings.push({ file: rel, line: 0, type: "carriage_index_unreadable", rule_id: "CF-INDEX", text: "The carriage index does not parse." });
      }
      continue;
    }
    const table = data && typeof data === "object" ? data.entries : null;
    if (!table || typeof table !== "object") continue;
    for (const [key, entry] of Object.entries(table)) {
      entries += 1;
      const path = entry && typeof entry.path === "string" ? entry.path : "";
      const sha = entry && typeof entry.sha256 === "string" ? entry.sha256 : "";
      const m = path.match(CONTENT_ADDRESSED_TAIL_RE);
      const ok = Boolean(m) && sha.length === 64 && m[1] === sha.slice(0, 2) && m[2] === sha;
      if (!ok) {
        convicted += 1;
        if (examples < MAX_INDEX_EXAMPLES && findings.length < MAX_FINDINGS) {
          examples += 1;
          findings.push({
            file: rel,
            line: 0,
            type: "payload_url_not_content_addressed",
            rule_id: "CF-INDEX",
            text: `Index entry ${key} carries path "${path}" against declared sha256 ${sha || "(none)"}; the served form is <2-hex>/<sha256>.<ext> of the declared hash.`,
          });
        }
      }
    }
  }
  return { indexes: indexFiles.length, entries, convicted };
}

export function scanCarriageForm(repoRoot) {
  const root = resolve(repoRoot);
  const fail = (error, text) => ({
    verdict: "FAIL",
    rule: "CARRIAGE-FORM",
    error,
    findings: [{ file: root, line: 0, type: "fail_closed", rule_id: "CF-000", text }],
  });
  if (!existsSync(root) || !statSync(root).isDirectory()) {
    return fail("FAIL_CLOSED_TARGET_NOT_FOUND", `Target directory does not exist: ${root}`);
  }
  if (!existsSync(join(root, SERVED_TREE))) {
    return fail("FAIL_CLOSED_SERVED_TREE_MISSING", "dist-hosted/ does not stand in the target; the leg censuses the built hosted artifact.");
  }
  if (!existsSync(join(root, "src"))) {
    return fail("FAIL_CLOSED_NO_CLIENT_SOURCE", "src/ does not stand in the target; the leg censuses the client source.");
  }
  const findings = [];
  const served = censusServedTree(root, findings);
  const client = censusClient(root, findings);
  if (client.files === 0) {
    return fail("FAIL_CLOSED_ZERO_CLIENT_FILES", "Fail-closed: 0 client source files scanned under src/.");
  }
  const indexes = censusIndexes(root, findings);
  const counts = {};
  for (const f of findings) counts[f.type] = (counts[f.type] || 0) + 1;
  return {
    verdict: findings.length === 0 ? "PASS" : "FAIL",
    rule: "CARRIAGE-FORM",
    served_tree: served,
    client,
    indexes,
    counts,
    findings,
  };
}

const SHA_A = "a".repeat(64);
const SHA_B = "0123456789abcdef".repeat(4);

function writeIndex(dir, entries) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "asset-payloads.json"), JSON.stringify({ pack_id: "p1", entries }, null, 2) + "\n");
}

export function runSelfCheck() {
  const td = mkdtempSync(join(tmpdir(), "carriage-form-check-"));
  const checks = {};
  try {
    const missing = scanCarriageForm(join(td, "does-not-exist"));
    checks.fail_closed_missing_dir = missing.verdict === "FAIL" && missing.error === "FAIL_CLOSED_TARGET_NOT_FOUND";

    const noTree = join(td, "no-tree");
    mkdirSync(join(noTree, "src"), { recursive: true });
    const noTreeRes = scanCarriageForm(noTree);
    checks.fail_closed_no_served_tree = noTreeRes.verdict === "FAIL" && noTreeRes.error === "FAIL_CLOSED_SERVED_TREE_MISSING";

    // Clean fixture: the served tree carries a document and a
    // carriage index whose entries stand in the D-1 form; the
    // client carries the import act in its bytes-receiving form.
    const clean = join(td, "clean");
    mkdirSync(join(clean, "dist-hosted"), { recursive: true });
    writeFileSync(join(clean, "dist-hosted", "index.html"), "<!DOCTYPE html><html></html>\n");
    writeIndex(join(clean, "dist-hosted", "packs", "p1"), {
      "assets/plates/one.svg": { path: `packs/p1/aa/${SHA_A}.svg`, sha256: SHA_A, byte_size: 10, kind: "svg" },
      "assets/plates/two.svg": { path: `packs/p1/01/${SHA_B}.svg`, sha256: SHA_B, byte_size: 10, kind: "svg" },
    });
    mkdirSync(join(clean, "src", "core"), { recursive: true });
    writeFileSync(
      join(clean, "src", "core", "store.ts"),
      [
        "export class Store {",
        "  async loadAssetPack(bytes: Uint8Array) { return this.ingest(bytes); }",
        "  async payloadFor(key: string) { return fetch(`/packs/p1/asset-payloads.json`); }",
        "}",
        "",
      ].join("\n")
    );
    const cleanRes = scanCarriageForm(clean);
    checks.clean_fixture_passes = cleanRes.verdict === "PASS" && cleanRes.findings.length === 0;
    checks.clean_index_read = cleanRes.indexes.entries === 2 && cleanRes.indexes.convicted === 0;

    // Seeded conviction 1: an asset-pack zip standing in the
    // served tree.
    const zipTree = join(td, "zip-tree");
    mkdirSync(join(zipTree, "dist-hosted", "packs", "p1"), { recursive: true });
    mkdirSync(join(zipTree, "src"), { recursive: true });
    writeFileSync(join(zipTree, "dist-hosted", "index.html"), "<!DOCTYPE html><html></html>\n");
    writeFileSync(join(zipTree, "dist-hosted", "packs", "p1", "asset-pack-p1.zip"), Buffer.alloc(64, 3));
    writeFileSync(join(zipTree, "src", "a.ts"), "export const a = 1;\n");
    const zipRes = scanCarriageForm(zipTree);
    checks.catches_zip_in_served_tree = zipRes.verdict === "FAIL" && zipRes.findings.some((f) => f.type === "asset_zip_in_served_tree");

    // Seeded conviction 2: a client code path naming and fetching
    // the pack zip at mount, outside the import act.
    const fetchTree = join(td, "fetch-tree");
    mkdirSync(join(fetchTree, "dist-hosted"), { recursive: true });
    mkdirSync(join(fetchTree, "src"), { recursive: true });
    writeFileSync(join(fetchTree, "dist-hosted", "index.html"), "<!DOCTYPE html><html></html>\n");
    writeFileSync(
      join(fetchTree, "src", "mount.ts"),
      "export async function mount(id: string) {\n  const res = await fetch(`packs/${id}/asset-pack-${id}.zip`);\n  return res;\n}\n"
    );
    const fetchRes = scanCarriageForm(fetchTree);
    checks.catches_zip_named_in_client = fetchRes.findings.some((f) => f.type === "asset_pack_named_in_client");
    checks.catches_zip_fetch_in_client = fetchRes.verdict === "FAIL" && fetchRes.findings.some((f) => f.type === "zip_fetch_in_client");

    // Seeded conviction 3: carriage index entries in the
    // path-addressed form, and an entry whose address disagrees
    // with its declared hash.
    const idxTree = join(td, "index-tree");
    mkdirSync(join(idxTree, "dist-hosted"), { recursive: true });
    mkdirSync(join(idxTree, "src"), { recursive: true });
    writeFileSync(join(idxTree, "dist-hosted", "index.html"), "<!DOCTYPE html><html></html>\n");
    writeFileSync(join(idxTree, "src", "a.ts"), "export const a = 1;\n");
    writeIndex(join(idxTree, "dist-hosted", "packs", "p1"), {
      "assets/plates/one.svg": { path: "packs/p1/assets/plates/one.svg", sha256: SHA_A, byte_size: 10, kind: "svg" },
      "assets/plates/two.svg": { path: `packs/p1/ff/${SHA_A}.svg`, sha256: SHA_B, byte_size: 10, kind: "svg" },
    });
    const idxRes = scanCarriageForm(idxTree);
    checks.catches_path_addressed_entry = idxRes.verdict === "FAIL" && idxRes.indexes.convicted === 2
      && idxRes.findings.some((f) => f.type === "payload_url_not_content_addressed");

    const allOk = Object.values(checks).every(Boolean);
    return { verdict: allOk ? "PASS" : "FAIL", checks };
  } finally {
    rmSync(td, { recursive: true, force: true });
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  if (args.includes("--self-check") || args.includes("--self-test")) {
    const res = runSelfCheck();
    console.log(JSON.stringify(res, null, 2));
    process.exit(res.verdict === "PASS" ? 0 : 1);
  }
  const tIdx = args.indexOf("--target");
  const root = tIdx >= 0 && args[tIdx + 1] ? args[tIdx + 1] : args.find((a) => !a.startsWith("-")) || process.cwd();
  const res = scanCarriageForm(root);
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.verdict === "PASS" ? 0 : 1);
}
