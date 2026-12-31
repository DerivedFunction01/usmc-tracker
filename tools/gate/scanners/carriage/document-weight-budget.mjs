#!/usr/bin/env node
// Document-weight-budget scanner: the gate leg of the payload
// carriage design's D-6 (document weight budgets, enforced). It
// reads each built document's identity bytes from the release
// artifact table (RELEASE-MANIFEST.json, kept fresh by the
// release-manifest-freshness leg) and the document's composition
// from the standing document file itself, and convicts over the
// design's ceilings:
//
// - Totals: the hosted document (the artifact table's
//   dist-hosted entries, the index naming the same file) stands at
//   most 2,000,000 B; the single-file standalone document (the
//   dist/ entry) at most 5,000,000 B. A folder-form document entry
//   in the table, when one stands, reads under the hosted budget:
//   its data stands in the layout, not the document.
// - Families: the build embeds data as base64 payloads in atob("...")
//   literals; the leg extracts every such payload of 256 chars or
//   more, decodes it, and classifies it by its decoded shape into
//   the census families (documents corpus, starter records,
//   embedded meshes, pack data in its subfamilies, the pack
//   registry, and an unclassified bucket for payloads no signature
//   reads). A family's carriage is the summed literal length of its
//   payloads as they stand in the document; the residual (document
//   bytes minus embedded carriage) is reported as code, CSS, and
//   shell. In the hosted document the corpus, the starter records,
//   the meshes, and every pack-data family stand at zero: they
//   never embed there. In the single-file document the corpus
//   stands at zero in any document, and the starter records stand
//   at most at their single-encoded carriage, computed from the
//   standing records zips in the tree (the base64 length of each
//   zip's bytes carried once, summed per pack): the standing
//   double-encoded form (a base64 of a JSON of base64 zips)
//   convicts against that ceiling, and a records payload whose
//   decoded bytes are a zip stands in the same family. Pack data
//   and the registry carry no family ceiling in the single-file
//   form and stand reported.
//
// Readings, each narrow: the totals come from the artifact table
// and the composition from the standing files. Where the two
// disagree on a document's bytes (the table is regenerated at
// release closes, so a development tree's table can lag its
// builds), the leg reads the standing file whole, for the total
// and the composition alike, and reports both figures with the
// disagreement standing on the document's entry; the staleness
// itself is the freshness leg's conviction, not this leg's. A
// document file the table names and the disk does not stand
// fails closed: the leg does not read what does not stand.
// Payload classification is by
// decoded shape only, never by position or name in the bundle, so
// a build that reorders its modules does not move a family.
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

export const HOSTED_DOCUMENT_MAX_BYTES = 2_000_000;
export const SINGLE_FILE_DOCUMENT_MAX_BYTES = 5_000_000;
const MIN_PAYLOAD_LITERAL = 256;
const MAX_FINDINGS = 40;

const ATOB_LITERAL_RE = /atob\("([A-Za-z0-9+/=]+)"\)/g;

function isPlainObject(v) {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

function decodePayload(literal) {
  try {
    return Buffer.from(literal, "base64");
  } catch {
    return null;
  }
}

function classifyDecoded(buf) {
  if (!buf) return "unclassified_embedded";
  if (buf.length >= 4 && buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04) {
    return "starter_records";
  }
  let parsed;
  try {
    parsed = JSON.parse(buf.toString("utf8"));
  } catch {
    return "unclassified_embedded";
  }
  if (Array.isArray(parsed)) {
    const first = parsed.find((e) => isPlainObject(e));
    if (first && typeof first.pack_id === "string" && typeof first.mos_id === "string") return "pack_registry";
    return "unclassified_embedded";
  }
  if (!isPlainObject(parsed)) return "unclassified_embedded";
  const values = Object.values(parsed);
  if (values.length === 0) return "unclassified_embedded";
  if (values.every((v) => typeof v === "string")) {
    const anyZip = values.some((v) => {
      const inner = decodePayload(v);
      return inner && inner.length >= 4 && inner[0] === 0x50 && inner[1] === 0x4b && inner[2] === 0x03 && inner[3] === 0x04;
    });
    return anyZip ? "starter_records" : "unclassified_embedded";
  }
  if (values.every((v) => isPlainObject(v) && Array.isArray(v.manuals) && isPlainObject(v.texts))) {
    return "documents_corpus";
  }
  if (isPlainObject(parsed.models)) return "embedded_meshes";
  if (values.every((v) => Array.isArray(v))) return "pack_data_tasks";
  if (values.every((v) => isPlainObject(v) && ("blobs_embedded" in v || "relations_allowed" in v))) {
    return "pack_data_media_mappings";
  }
  if (values.every((v) => v === null || (isPlainObject(v) && Array.isArray(v.vehicles)))) {
    return "pack_data_vehicle_state";
  }
  if (values.every((v) => isPlainObject(v) || Array.isArray(v))) return "pack_data_other";
  return "unclassified_embedded";
}

const PACK_DATA_FAMILIES = new Set([
  "pack_data_tasks",
  "pack_data_media_mappings",
  "pack_data_vehicle_state",
  "pack_data_other",
]);

function measureComposition(documentText) {
  const families = {};
  let payloads = 0;
  let embedded = 0;
  for (const m of documentText.matchAll(ATOB_LITERAL_RE)) {
    const literal = m[1];
    if (literal.length < MIN_PAYLOAD_LITERAL) continue;
    payloads += 1;
    embedded += literal.length;
    const family = classifyDecoded(decodePayload(literal));
    families[family] = (families[family] || 0) + literal.length;
  }
  return { payloads, embedded_bytes: embedded, families };
}

function recordsSingleEncodedCeiling(root) {
  const packsDir = join(root, "packs");
  let ceiling = 0;
  let zips = 0;
  if (existsSync(packsDir)) {
    for (const pack of readdirSync(packsDir).sort()) {
      const dir = join(packsDir, pack);
      if (!statSync(dir).isDirectory()) continue;
      for (const name of readdirSync(dir).sort()) {
        if (/^records-pack-.+\.zip$/.test(name)) {
          const bytes = statSync(join(dir, name)).size;
          ceiling += 4 * Math.ceil(bytes / 3);
          zips += 1;
        }
      }
    }
  }
  return { ceiling, zips };
}

function documentEntries(manifest) {
  const artifacts = manifest && isPlainObject(manifest.artifacts) ? manifest.artifacts : {};
  const byPath = new Map();
  const add = (key, form, ceiling) => {
    const entry = artifacts[key];
    if (!entry || typeof entry.path !== "string" || typeof entry.bytes !== "number") return;
    if (!byPath.has(entry.path)) byPath.set(entry.path, { keys: [], path: entry.path, table_bytes: entry.bytes, form, ceiling });
    byPath.get(entry.path).keys.push(key);
  };
  // The artifact table stands path-keyed in its published form
  // (the promote tooling's stamped entries, each declaring path,
  // bytes, and sha256); the document roles resolve to the paths
  // the builds publish: the hosted document under dist-hosted/
  // (its index naming the same file), the single-file standalone
  // under dist/. A folder-form document entry, when one stands in
  // the table, reads under the hosted budget.
  add("dist-hosted/tracker-app.html", "hosted", HOSTED_DOCUMENT_MAX_BYTES);
  add("dist-hosted/index.html", "hosted", HOSTED_DOCUMENT_MAX_BYTES);
  add("dist/tracker-app.html", "single-file", SINGLE_FILE_DOCUMENT_MAX_BYTES);
  return [...byPath.values()];
}

export function scanDocumentWeight(repoRoot) {
  const root = resolve(repoRoot);
  const fail = (error, text) => ({
    verdict: "FAIL",
    rule: "DOCUMENT-WEIGHT-BUDGET",
    error,
    documents: [],
    findings: [{ file: root, line: 0, type: "fail_closed", rule_id: "DWB-000", text }],
  });
  if (!existsSync(root) || !statSync(root).isDirectory()) {
    return fail("FAIL_CLOSED_TARGET_NOT_FOUND", `Target directory does not exist: ${root}`);
  }
  const manifestPath = join(root, "RELEASE-MANIFEST.json");
  if (!existsSync(manifestPath)) {
    return fail("FAIL_CLOSED_NO_ARTIFACT_TABLE", "RELEASE-MANIFEST.json does not stand in the target.");
  }
  let manifest;
  try {
    manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  } catch {
    return fail("FAIL_CLOSED_ARTIFACT_TABLE_UNREADABLE", "RELEASE-MANIFEST.json does not parse.");
  }
  const entries = documentEntries(manifest);
  const forms = new Set(entries.map((e) => e.form));
  if (!forms.has("hosted") || !forms.has("single-file")) {
    return fail(
      "FAIL_CLOSED_ARTIFACT_TABLE_INCOMPLETE",
      "The artifact table names no hosted or no single-file document entry; the leg reads both."
    );
  }

  const { ceiling: recordsCeiling } = recordsSingleEncodedCeiling(root);
  const findings = [];
  const documents = [];
  const push = (f) => {
    if (findings.length < MAX_FINDINGS) findings.push(f);
  };

  // The build stands the hosted document under two names (the
  // document file and the index copy of it); entries of one form
  // whose standing files carry identical bytes are one document
  // standing twice and read once, their keys unioned.
  const readEntries = [];
  for (const entry of entries) {
    const full = join(root, entry.path);
    if (!existsSync(full)) {
      return fail("FAIL_CLOSED_DOCUMENT_MISSING", `The artifact table names ${entry.path}, which does not stand.`);
    }
    const buf = readFileSync(full);
    const prior = readEntries.find((e) => e.form === entry.form && e.buf.equals(buf));
    if (prior) {
      prior.keys.push(...entry.keys);
      prior.paths.push(entry.path);
      continue;
    }
    readEntries.push({ ...entry, paths: [entry.path], buf });
  }

  for (const entry of readEntries) {
    const buf = entry.buf;
    const fileBytes = buf.length;
    const tableDisagrees = fileBytes !== entry.table_bytes;
    const totalBytes = fileBytes;
    const composition = measureComposition(buf.toString("utf8"));
    composition.residual_code_css_shell_bytes = fileBytes - composition.embedded_bytes;
    if (totalBytes > entry.ceiling) {
      push({
        file: entry.path,
        line: 0,
        type: "document_over_budget",
        rule_id: "DWB-TOTAL",
        text: `${entry.path} (${entry.form}) stands at ${totalBytes} B against the ${entry.ceiling} B budget.`,
      });
    }
    const fam = composition.families;
    const corpus = fam.documents_corpus || 0;
    if (corpus > 0) {
      push({
        file: entry.path,
        line: 0,
        type: "corpus_embedded",
        rule_id: "DWB-FAMILY",
        text: `The documents corpus stands embedded in ${entry.path} at ${corpus} B of carriage; it embeds in no document.`,
      });
    }
    if (entry.form === "hosted") {
      for (const [family, bytes] of Object.entries(fam)) {
        if (family === "pack_registry" || family === "documents_corpus" || bytes === 0) continue;
        push({
          file: entry.path,
          line: 0,
          type: "data_embedded_in_hosted",
          rule_id: "DWB-FAMILY",
          text: `${family} stands embedded in the hosted document ${entry.path} at ${bytes} B of carriage; the hosted document embeds no data family.`,
        });
      }
    } else {
      const records = fam.starter_records || 0;
      if (records > recordsCeiling) {
        push({
          file: entry.path,
          line: 0,
          type: "starter_records_over_single_encoded",
          rule_id: "DWB-FAMILY",
          text: `Starter records stand embedded in ${entry.path} at ${records} B of carriage against the ${recordsCeiling} B single-encoded ceiling of the standing records zips.`,
        });
      }
    }
    documents.push({
      keys: entry.keys,
      path: entry.path,
      paths: entry.paths,
      form: entry.form,
      table_bytes: entry.table_bytes,
      file_bytes: fileBytes,
      table_bytes_disagree: tableDisagrees,
      ceiling: entry.ceiling,
      composition,
    });
  }

  const counts = {};
  for (const f of findings) counts[f.type] = (counts[f.type] || 0) + 1;
  return {
    verdict: findings.length === 0 ? "PASS" : "FAIL",
    rule: "DOCUMENT-WEIGHT-BUDGET",
    budgets: { hosted: HOSTED_DOCUMENT_MAX_BYTES, single_file: SINGLE_FILE_DOCUMENT_MAX_BYTES },
    records_single_encoded_ceiling: recordsCeiling,
    documents,
    counts,
    findings,
  };
}

function b64Of(text) {
  return Buffer.from(text, "utf8").toString("base64");
}

function writeFixtureDocument(dir, rel, payloads, padChars = 0) {
  const parts = ["<!DOCTYPE html><html><body><script>"];
  for (const p of payloads) parts.push(`const _b=atob("${p}");`);
  if (padChars > 0) parts.push(`/*${"x".repeat(padChars)}*/`);
  parts.push("</script></body></html>");
  const text = parts.join("\n");
  mkdirSync(join(dir, rel, ".."), { recursive: true });
  writeFileSync(join(dir, rel), text);
  return Buffer.byteLength(text);
}

function writeFixtureManifest(dir, entries) {
  const artifacts = {};
  for (const [key, rel, bytes] of entries) artifacts[key] = { path: rel, bytes, sha256: "0".repeat(64) };
  writeFileSync(join(dir, "RELEASE-MANIFEST.json"), JSON.stringify({ artifacts }, null, 2) + "\n");
}

function registryPayload() {
  return b64Of(JSON.stringify([{ pack_id: "p1", mos_id: "P1", display_name: "Pack One", counts: {}, mounts: [] }]).padEnd(400, " "));
}

function corpusPayload() {
  const texts = { "documents/manual.txt": "Figure text and task prose. ".repeat(60) };
  return b64Of(JSON.stringify({ p1: { manuals: [{ id: "m1" }], texts } }));
}

export function runSelfCheck() {
  const td = mkdtempSync(join(tmpdir(), "doc-weight-check-"));
  const checks = {};
  try {
    const missing = scanDocumentWeight(join(td, "does-not-exist"));
    checks.fail_closed_missing_dir = missing.verdict === "FAIL" && missing.error === "FAIL_CLOSED_TARGET_NOT_FOUND";

    const bare = join(td, "bare");
    mkdirSync(bare, { recursive: true });
    const bareRes = scanDocumentWeight(bare);
    checks.fail_closed_no_table = bareRes.verdict === "FAIL" && bareRes.error === "FAIL_CLOSED_NO_ARTIFACT_TABLE";

    // Clean fixture: both documents carry only the pack registry,
    // totals under budget; the records zip stands unembedded.
    const clean = join(td, "clean");
    mkdirSync(join(clean, "packs", "p1"), { recursive: true });
    writeFileSync(join(clean, "packs", "p1", "records-pack-p1.zip"), Buffer.alloc(300, 7));
    const cleanHosted = writeFixtureDocument(clean, "dist-hosted/index.html", [registryPayload()]);
    const cleanOffline = writeFixtureDocument(clean, "dist/tracker-app.html", [registryPayload()]);
    writeFixtureManifest(clean, [
      ["hosted_html", "dist-hosted/index.html", cleanHosted],
      ["hosted_index", "dist-hosted/index.html", cleanHosted],
      ["offline_html", "dist/tracker-app.html", cleanOffline],
    ]);
    const cleanRes = scanDocumentWeight(clean);
    checks.clean_fixture_passes = cleanRes.verdict === "PASS" && cleanRes.findings.length === 0;
    checks.hosted_dedupes_index = cleanRes.documents.filter((d) => d.form === "hosted").length === 1;

    // A lagging artifact table (its bytes disagreeing with the
    // standing files) is reported on the documents' entries and
    // does not convict: the leg reads the standing files, and the
    // staleness is the freshness leg's conviction.
    const lag = join(td, "lagging-table");
    mkdirSync(join(lag, "packs", "p1"), { recursive: true });
    const lagHosted = writeFixtureDocument(lag, "dist-hosted/index.html", [registryPayload()]);
    const lagOffline = writeFixtureDocument(lag, "dist/tracker-app.html", [registryPayload()]);
    writeFixtureManifest(lag, [
      ["hosted_html", "dist-hosted/index.html", lagHosted + 5000],
      ["offline_html", "dist/tracker-app.html", lagOffline + 5000],
    ]);
    const lagRes = scanDocumentWeight(lag);
    checks.table_disagreement_reported_not_convicted = lagRes.verdict === "PASS"
      && lagRes.documents.every((d) => d.table_bytes_disagree === true);

    // Seeded conviction 1: the hosted document over its total budget.
    const over = join(td, "over");
    mkdirSync(join(over, "packs", "p1"), { recursive: true });
    const overHosted = writeFixtureDocument(over, "dist-hosted/index.html", [registryPayload()], HOSTED_DOCUMENT_MAX_BYTES + 10);
    const overOffline = writeFixtureDocument(over, "dist/tracker-app.html", [registryPayload()]);
    writeFixtureManifest(over, [
      ["hosted_html", "dist-hosted/index.html", overHosted],
      ["offline_html", "dist/tracker-app.html", overOffline],
    ]);
    const overRes = scanDocumentWeight(over);
    checks.catches_hosted_over_total = overRes.verdict === "FAIL" && overRes.findings.some((f) => f.rule_id === "DWB-TOTAL");

    // Seeded conviction 2: the corpus embedded in the hosted document.
    const corp = join(td, "corpus-hosted");
    mkdirSync(join(corp, "packs", "p1"), { recursive: true });
    const corpHosted = writeFixtureDocument(corp, "dist-hosted/index.html", [registryPayload(), corpusPayload()]);
    const corpOffline = writeFixtureDocument(corp, "dist/tracker-app.html", [registryPayload()]);
    writeFixtureManifest(corp, [
      ["hosted_html", "dist-hosted/index.html", corpHosted],
      ["offline_html", "dist/tracker-app.html", corpOffline],
    ]);
    const corpRes = scanDocumentWeight(corp);
    checks.catches_corpus_in_hosted = corpRes.verdict === "FAIL" && corpRes.findings.some((f) => f.type === "corpus_embedded");

    // Seeded conviction 3: the corpus embedded in the single-file
    // document (it embeds in no document).
    const corpOff = join(td, "corpus-offline");
    mkdirSync(join(corpOff, "packs", "p1"), { recursive: true });
    const coHosted = writeFixtureDocument(corpOff, "dist-hosted/index.html", [registryPayload()]);
    const coOffline = writeFixtureDocument(corpOff, "dist/tracker-app.html", [registryPayload(), corpusPayload()]);
    writeFixtureManifest(corpOff, [
      ["hosted_html", "dist-hosted/index.html", coHosted],
      ["offline_html", "dist/tracker-app.html", coOffline],
    ]);
    const coRes = scanDocumentWeight(corpOff);
    checks.catches_corpus_in_single_file = coRes.verdict === "FAIL" && coRes.findings.some((f) => f.type === "corpus_embedded");

    // Seeded conviction 4: starter records double-encoded in the
    // single-file document, over the single-encoded ceiling of the
    // standing records zip (300 B of zip, ceiling 400 B of
    // carriage; the double-encoded form stands over it). The
    // single-encoded control (the zip's own bytes carried once)
    // stands under the ceiling and does not convict.
    const rec = join(td, "records");
    mkdirSync(join(rec, "packs", "p1"), { recursive: true });
    const zipBytes = Buffer.concat([Buffer.from([0x50, 0x4b, 0x03, 0x04]), Buffer.alloc(296, 9)]);
    writeFileSync(join(rec, "packs", "p1", "records-pack-p1.zip"), zipBytes);
    const doubleEncoded = b64Of(JSON.stringify({ p1: zipBytes.toString("base64") }));
    const recHosted = writeFixtureDocument(rec, "dist-hosted/index.html", [registryPayload()]);
    const recOffline = writeFixtureDocument(rec, "dist/tracker-app.html", [registryPayload(), doubleEncoded]);
    writeFixtureManifest(rec, [
      ["hosted_html", "dist-hosted/index.html", recHosted],
      ["offline_html", "dist/tracker-app.html", recOffline],
    ]);
    const recRes = scanDocumentWeight(rec);
    checks.catches_double_encoded_records = recRes.verdict === "FAIL"
      && recRes.findings.some((f) => f.type === "starter_records_over_single_encoded");
    checks.records_ceiling_computed = recRes.records_single_encoded_ceiling === 400;

    const recOk = join(td, "records-ok");
    mkdirSync(join(recOk, "packs", "p1"), { recursive: true });
    writeFileSync(join(recOk, "packs", "p1", "records-pack-p1.zip"), zipBytes);
    const singleEncoded = zipBytes.toString("base64");
    const okHosted = writeFixtureDocument(recOk, "dist-hosted/index.html", [registryPayload()]);
    const okOffline = writeFixtureDocument(recOk, "dist/tracker-app.html", [registryPayload(), singleEncoded]);
    writeFixtureManifest(recOk, [
      ["hosted_html", "dist-hosted/index.html", okHosted],
      ["offline_html", "dist/tracker-app.html", okOffline],
    ]);
    const okRes = scanDocumentWeight(recOk);
    checks.single_encoded_records_pass = okRes.verdict === "PASS";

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
  const res = scanDocumentWeight(root);
  console.log(JSON.stringify(res, null, 2));
  process.exit(res.verdict === "PASS" ? 0 : 1);
}
