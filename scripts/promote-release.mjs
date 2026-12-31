#!/usr/bin/env node
// Promote a candidate RELEASE-MANIFEST.json to FINALIZED_IMMUTABLE and
// optionally repackage the release tarball with the stamped manifest inside
// the archive. JS port of scripts/promote_release.py (port-promote-release),
// with the two Step 7 class cures built into the machinery:
//
// - DV-050 class (manifest identity at candidate close): the artifact table
//   is generated from the candidate's own build at candidate close
//   (--close-candidate) and promotion VERIFIES it, never refreshes it. The
//   Python form refreshed artifact hashes at promotion time from whatever
//   tree it ran in, which is the landing-time regeneration this cure retires.
// - DV-051/RP-252 class (cure survival): promotion verifies descent - every
//   cure the candidate claims (descent_claims, recorded at close) must stand
//   in the ancestry of the commit the candidate was built from, and that
//   commit must stand in the ancestry of the tree being promoted. A claim
//   whose cure is absent fails the promotion with the cure named.
//
// Supports standalone --check immutability and SHA-256 parity inspection
// without requiring promotion-only flags (--release-id, --critic-ref).
import { execFileSync } from "node:child_process";
import {
  existsSync, lstatSync, readFileSync, readdirSync, statSync, writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { gzipSync, gunzipSync } from "node:zlib";
import { manifestEntryForPath, sha256Bytes, sha256File } from "./derive-manifest-evidence.mjs";
import { loadDeclaredPackTerms } from "../tools/gate/scanners/packs/no-hardcoded-pack-names.mjs";

const EXCLUDE_DIRS = new Set([".git", "node_modules", "__pycache__", ".pytest_cache"]);
const EXCLUDE_EXTS = new Set([".pyc", ".pyo"]);
const REQUIRED_ARTIFACTS = ["dist/tracker-app.html", "dist-hosted/tracker-app.html", "dist-hosted/index.html"];
const STANDING_KEYS = {
  "dist/tracker-app.html": "offline_html",
  "dist-hosted/tracker-app.html": "hosted_html",
  "dist-hosted/index.html": "hosted_index",
};

// Python json.dumps(data, indent=2) + "\n": two-space indent, and non-ASCII
// escaped as XXXX (ensure_ascii). JSON.stringify leaves non-ASCII raw;
// escape it per code unit, which reproduces the Python form byte for byte
// (raw non-ASCII can only stand inside string literals in stringify output).
export function pyJsonStringify(data) {
  const raw = JSON.stringify(data, null, 2);
  let out = "";
  for (let i = 0; i < raw.length; i += 1) {
    const code = raw.charCodeAt(i);
    out += code > 0x7f ? `\\u${code.toString(16).padStart(4, "0")}` : raw[i];
  }
  return out + "\n";
}

function nowIso(nowOverride) {
  if (nowOverride) return nowOverride;
  return new Date().toISOString().replace(/\.\d{3}Z$/, "Z");
}

// The manifest's artifact table normalized to [{path, bytes, sha256}] in
// standing order, from either standing form (keyed entries carrying a path,
// or the path-keyed stamped form).
export function readArtifacts(data) {
  const artifacts = data?.artifacts;
  if (!artifacts || typeof artifacts !== "object") return [];
  const out = [];
  for (const [key, entry] of Object.entries(artifacts)) {
    if (!entry || typeof entry !== "object") continue;
    const path = typeof entry.path === "string" ? entry.path : key;
    out.push({ key, path, bytes: entry.bytes, sha256: entry.sha256 });
  }
  return out;
}

// ---------------------------------------------------------------- tar leg
// A minimal ustar writer mirroring tarfile's build order and exclusions:
// os.walk top-down, directory names and file names sorted, a directory's
// files added before descending into its subdirectories. Entry metadata
// comes from the source files' stat, as tarfile's does; the gzip header
// and sub-second mtime precision are packaging-time facts, not form.

function byteCompare(a, b) {
  return Buffer.compare(Buffer.from(a, "utf8"), Buffer.from(b, "utf8"));
}

function shouldSkip(relPosix) {
  const parts = relPosix.split("/");
  if (parts.some((p) => EXCLUDE_DIRS.has(p))) return true;
  const name = parts[parts.length - 1];
  const dot = name.lastIndexOf(".");
  if (dot > 0 && EXCLUDE_EXTS.has(name.slice(dot))) return true;
  return false;
}

export function collectTarEntries(repo) {
  const entries = [];
  function walk(dirAbs, dirRel) {
    const names = readdirSync(dirAbs).sort(byteCompare);
    const dirs = [];
    for (const name of names) {
      const abs = join(dirAbs, name);
      const st = lstatSync(abs);
      const rel = dirRel ? `${dirRel}/${name}` : name;
      if (st.isSymbolicLink()) continue;
      if (st.isDirectory()) {
        if (!EXCLUDE_DIRS.has(name)) dirs.push([abs, rel]);
        continue;
      }
      if (!st.isFile()) continue;
      if (shouldSkip(rel)) continue;
      entries.push({ abs, rel, stat: statSync(abs) });
    }
    for (const [abs, rel] of dirs) walk(abs, rel);
  }
  walk(repo, "");
  return entries;
}

function octal(value, width) {
  return value.toString(8).padStart(width - 1, "0") + "\0";
}

function tarHeader({ name, mode, uid, gid, size, mtime, typeflag }) {
  const buf = Buffer.alloc(512, 0);
  const writeStr = (offset, width, s) => {
    buf.write(s.slice(0, width), offset, "ascii");
  };
  let nameField = name;
  let prefixField = "";
  if (Buffer.byteLength(name) > 100) {
    const cut = name.lastIndexOf("/", 156);
    if (cut > 0 && Buffer.byteLength(name.slice(cut + 1)) <= 100 && Buffer.byteLength(name.slice(0, cut)) <= 155) {
      prefixField = name.slice(0, cut);
      nameField = name.slice(cut + 1);
    }
  }
  writeStr(0, 100, nameField);
  buf.write(octal(mode, 8), 100, "ascii");
  buf.write(octal(uid, 8), 108, "ascii");
  buf.write(octal(gid, 8), 116, "ascii");
  buf.write(octal(size, 12), 124, "ascii");
  buf.write(octal(mtime, 12), 136, "ascii");
  buf.fill(0x20, 148, 156);
  buf.write(typeflag, 156, "ascii");
  buf.write("ustar\0", 257, "ascii");
  buf.write("00", 263, "ascii");
  if (prefixField) writeStr(345, 155, prefixField);
  let sum = 0;
  for (const byte of buf) sum += byte;
  buf.write(sum.toString(8).padStart(6, "0") + "\0 ", 148, "ascii");
  return { header: buf, needsPax: Buffer.byteLength(name) > 100 && !prefixField };
}

function paxHeaderFor(name) {
  const record = `path=${name}\n`;
  let len = record.length + String(record.length).length + 1;
  while (String(len).length + 1 + record.length !== len) len = String(len).length + 1 + record.length;
  const data = Buffer.from(`${len} ${record}`, "utf8");
  const base = name.split("/").pop() || "PaxHeader";
  const { header } = tarHeader({ name: `./PaxHeaders/${base}`.slice(0, 100), mode: 0o644, uid: 0, gid: 0, size: data.length, mtime: 0, typeflag: "x" });
  const padded = Buffer.alloc(Math.ceil(data.length / 512) * 512, 0);
  data.copy(padded);
  return [header, padded];
}

export function buildTarball(repo, outTar) {
  const files = collectTarEntries(repo);
  const chunks = [];
  for (const f of files) {
    const content = readFileSync(f.abs);
    const name = f.rel;
    const meta = {
      name,
      mode: f.stat.mode & 0o7777,
      uid: f.stat.uid,
      gid: f.stat.gid,
      size: content.length,
      mtime: Math.floor(f.stat.mtimeMs / 1000),
      typeflag: "0",
    };
    const { header, needsPax } = tarHeader(meta);
    if (needsPax) chunks.push(...paxHeaderFor(name));
    chunks.push(header);
    const padded = Buffer.alloc(Math.ceil(content.length / 512) * 512, 0);
    content.copy(padded);
    chunks.push(padded);
  }
  chunks.push(Buffer.alloc(1024, 0));
  let tar = Buffer.concat(chunks);
  const remainder = tar.length % 10240;
  if (remainder !== 0) tar = Buffer.concat([tar, Buffer.alloc(10240 - remainder, 0)]);
  const gz = gzipSync(tar, { level: 9 });
  writeFileSync(outTar, gz);
  return { bytes: gz.length, sha256: sha256Bytes(gz), entries: files.length };
}

export function readTarball(tarPath) {
  const tar = gunzipSync(readFileSync(tarPath));
  const entries = [];
  let offset = 0;
  let paxPath = null;
  let longName = null;
  while (offset + 512 <= tar.length) {
    const block = tar.subarray(offset, offset + 512);
    if (block.every((b) => b === 0)) break;
    const readStr = (o, w) => block.subarray(o, o + w).toString("utf8").split("\0")[0];
    const size = parseInt(readStr(124, 12).trim() || "0", 8) || 0;
    const typeflag = String.fromCharCode(block[156]);
    let name = readStr(0, 100);
    const prefix = readStr(345, 155);
    if (prefix) name = `${prefix}/${name}`;
    const dataStart = offset + 512;
    const data = tar.subarray(dataStart, dataStart + size);
    if (typeflag === "x") {
      const text = data.toString("utf8");
      const m = /(?:^|\n)\d+ path=([^\n]*)\n/.exec(`\n${text}`);
      if (m) paxPath = m[1];
    } else if (typeflag === "L") {
      longName = data.toString("utf8").split("\0")[0];
    } else if (typeflag === "0" || typeflag === "\0" || typeflag === "") {
      entries.push({ name: paxPath || longName || name, size, content: Buffer.from(data) });
      paxPath = null;
      longName = null;
    } else {
      paxPath = null;
      longName = null;
    }
    offset = dataStart + Math.ceil(size / 512) * 512;
  }
  return entries;
}

export function verifyTarballParity(manifestPath, tarPath) {
  if (!existsSync(tarPath)) return { ok: false, message: `Missing tarball: ${tarPath}` };
  const diskSha = sha256File(manifestPath);
  const entries = readTarball(tarPath);
  const member = entries.find((e) => e.name === "RELEASE-MANIFEST.json");
  if (!member) return { ok: false, message: `RELEASE-MANIFEST.json missing inside tarball: ${tarPath}` };
  const tarSha = sha256Bytes(member.content);
  if (diskSha !== tarSha) return { ok: false, message: `SHA-256 mismatch: disk=${diskSha} vs tarball=${tarSha}` };
  return { ok: true, message: `SHA-256 parity OK (${diskSha})` };
}

// ---------------------------------------------------------------- descent
function git(repo, args, { allowFail = false } = {}) {
  try {
    return execFileSync("git", ["-C", repo, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
  } catch (err) {
    if (allowFail) return null;
    throw err;
  }
}

function isAncestor(repo, maybeAncestor, descendant) {
  try {
    execFileSync("git", ["-C", repo, "merge-base", "--is-ancestor", maybeAncestor, descendant], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function resolveCommit(repo, ref) {
  return git(repo, ["rev-parse", "--verify", `${ref}^{commit}`], { allowFail: true });
}

// The promotion-time descent check (DV-051/RP-252 class cure). Applicable
// to close-form manifests (those carrying built_from_commit). Verifies the
// build commit stands in the promoted tree's ancestry and every claimed
// cure's commit stands in the build commit's ancestry.
export function verifyDescent(repo, data) {
  if (typeof data?.built_from_commit !== "string" || data.built_from_commit === "") {
    return { applicable: false, ok: true, failures: [], notices: ["manifest predates candidate close; no descent claims stand"] };
  }
  const failures = [];
  const buildCommit = resolveCommit(repo, data.built_from_commit);
  if (!buildCommit) {
    failures.push({ claim: null, reason: `built_from_commit does not resolve: ${data.built_from_commit}` });
    return { applicable: true, ok: false, failures, notices: [] };
  }
  const head = resolveCommit(repo, "HEAD");
  if (!head || !isAncestor(repo, buildCommit, head)) {
    failures.push({ claim: null, reason: `built_from_commit ${buildCommit} is not in the ancestry of the tree being promoted (HEAD ${head})` });
  }
  if (!Array.isArray(data.descent_claims)) {
    failures.push({ claim: null, reason: "descent_claims missing on a close-form manifest" });
    return { applicable: true, ok: false, failures, notices: [] };
  }
  for (const claim of data.descent_claims) {
    const commit = resolveCommit(repo, claim?.commit ?? "");
    if (!commit) {
      failures.push({ claim: claim?.id ?? null, reason: `claimed cure commit does not resolve: ${claim?.commit}` });
    } else if (!isAncestor(repo, commit, buildCommit)) {
      failures.push({ claim: claim?.id ?? null, commit, reason: `cure ${claim?.id} (commit ${commit}) is absent from the candidate's ancestry: built_from_commit ${buildCommit} does not descend from it` });
    }
  }
  return { applicable: true, ok: failures.length === 0, failures, notices: [] };
}

// ------------------------------------------------------------- de-naming
// The text family's de-naming restatement, applied at the candidate
// manifest write. A candidate manifest is generated prose standing
// outside packs/, and the pack-leak legs read it as core content:
// the descent account and the claim identifiers the prep emits must
// therefore carry no pack-declared name variant. The write restates
// every variant the leak derivation of record carries
// (loadDeclaredPackTerms in tools/gate/scanners/
// no-hardcoded-pack-names.mjs; its excluded terms - shared substrate
// and pre-existing machinery vocabulary - are not variants and stand
// as authored) to the owning pack's declared short label, the form
// the standing candidate manifests already use for pack references.
// Applied in closeCandidate to the descent prose and every claim id
// it emits, so every future candidate generates clean by
// construction.
export function denameManifestText(repo, text) {
  if (typeof text !== "string" || text === "") return text;
  const { termEntries } = loadDeclaredPackTerms(repo);
  const labels = new Map();
  const labelFor = (packId) => {
    if (!labels.has(packId)) {
      let label = null;
      try {
        const mf = JSON.parse(readFileSync(join(repo, "packs", packId, "pack-manifest.json"), "utf8"));
        if (typeof mf?.short_label === "string" && mf.short_label.trim()) {
          label = mf.short_label.trim();
        }
      } catch {
        label = null;
      }
      labels.set(packId, label);
    }
    return labels.get(packId);
  };
  const entries = [...termEntries].sort((a, b) => b.variant.length - a.variant.length);
  let out = text;
  for (const entry of entries) {
    const label = labelFor(entry.packId);
    if (!label) continue;
    out = out.replace(new RegExp(entry.rx.source, "gi"), label);
  }
  return out;
}

// ---------------------------------------------------------- candidate close
// The DV-050 class cure's machinery half: the artifact table is generated
// from the candidate's own build, in the candidate's own tree, at close.
export function closeCandidate(repo, data, { now, candidateRevision, claims }) {
  if (data.immutable === true) {
    return { error: `Refusing to close an immutable release ${data.release_id} (immutable: true, status: ${data.status}).` };
  }
  const head = resolveCommit(repo, "HEAD");
  if (!head) return { error: "candidate close requires a git tree with a resolvable HEAD" };
  const standing = readArtifacts(data);
  const byPath = new Map(standing.map((a) => [a.path, a]));
  const orderedPaths = [...REQUIRED_ARTIFACTS];
  for (const a of standing) if (!orderedPaths.includes(a.path)) orderedPaths.push(a.path);
  const missing = [];
  const artifacts = {};
  for (const path of orderedPaths) {
    const fp = join(repo, path);
    if (!existsSync(fp)) {
      missing.push(path);
      continue;
    }
    const prior = byPath.get(path);
    const key = prior?.key && prior.key !== path ? prior.key : (STANDING_KEYS[path] ?? path);
    artifacts[key] = { path, bytes: statSync(fp).size, sha256: sha256File(fp) };
  }
  if (missing.length > 0) return { error: `Missing required artifact file(s): ${missing.join(", ")}` };
  data.artifacts = artifacts;
  if (candidateRevision != null) data.candidate_revision = candidateRevision;
  data.built_from_commit = head;
  if (claims != null) {
    const normalized = [];
    for (const claim of claims) {
      if (!claim || typeof claim.id !== "string" || typeof claim.commit !== "string") {
        return { error: `descent claim entries must be {id, commit} strings: ${JSON.stringify(claim)}` };
      }
      const resolved = resolveCommit(repo, claim.commit);
      if (!resolved) return { error: `descent claim ${claim.id}: commit does not resolve: ${claim.commit}` };
      normalized.push({ id: claim.id, commit: resolved });
    }
    data.descent_claims = normalized;
  } else if (!Array.isArray(data.descent_claims)) {
    data.descent_claims = [];
  }
  if (typeof data.descent === "string") {
    data.descent = denameManifestText(repo, data.descent);
  }
  for (const claim of data.descent_claims) {
    if (claim && typeof claim.id === "string") {
      claim.id = denameManifestText(repo, claim.id);
    }
  }
  data.built_at = now;
  data.generated_at = now;
  return { artifacts: Object.keys(artifacts).length, built_from_commit: head, descent_claims: data.descent_claims.length };
}

// ------------------------------------------------------------------- stamp
// Verify-never-refresh: the artifact table the candidate closed with is the
// table the stamp carries. A stale table refuses the promotion and names
// the artifacts, directing the operator to candidate close.
export function verifyArtifactTable(repo, data) {
  const standing = readArtifacts(data);
  const present = new Set(standing.map((a) => a.path));
  const problems = [];
  for (const rel of REQUIRED_ARTIFACTS) {
    if (!present.has(rel)) problems.push(`absent:${rel}`);
  }
  for (const a of standing) {
    const fp = join(repo, a.path);
    if (!existsSync(fp)) problems.push(`missing:${a.path}`);
    else if (a.bytes !== statSync(fp).size || a.sha256 !== sha256File(fp)) problems.push(`stale:${a.path}`);
  }
  return problems;
}

export function stampManifest(data, args, now, pngCount) {
  const priorRev = data.candidate_revision;
  if (priorRev) data.promoted_from_candidate_revision = priorRev;
  data.release_id = args.releaseId;
  data.candidate_revision = null;
  data.candidate = null;
  data.immutable = true;
  data.staging_status = args.stagingStatus;
  data.status = args.status;
  if (args.parentCandidate != null) data.parent_candidate = args.parentCandidate;
  data.critic_verdict = args.criticVerdict;
  if (args.criticReportId) data.critic_report_id = args.criticReportId;
  data.critic_reference = args.criticRef;
  data.deadline_iso = null;
  data.promoted_at = now;
  data.finalized_at = now;
  data.generated_at = now;
  if (pngCount != null) {
    if (!data.screenshots || typeof data.screenshots !== "object") data.screenshots = {};
    data.screenshots.count = pngCount;
    data.screenshots_count = pngCount;
  }
  // The stamped form carries the artifact table path-keyed, as
  // published; each entry also declares its path, as the manifest
  // entry contract (path, bytes, sha256) requires.
  const stamped = {};
  for (const a of readArtifacts(data)) stamped[a.path] = { path: a.path, bytes: a.bytes, sha256: a.sha256 };
  data.artifacts = stamped;
  return data;
}

// ------------------------------------------------------------- index entry
export function buildIndexEntry({ seq, checkpointId, driveFolderId, lineage, form, disposition, dispositionNote, manifestSha256 }) {
  return {
    checkpoint_id: checkpointId,
    disposition,
    disposition_note: dispositionNote,
    drive_folder_id: driveFolderId,
    form,
    lineage,
    manifest_sha256: manifestSha256,
    seq,
  };
}

// --------------------------------------------------------------------- CLI
function parseArgs(argv) {
  const args = {
    repo: ".", releaseId: null, criticRef: null, criticVerdict: "PASS_WITH_P2_NOTES",
    criticReportId: null, parentCandidate: null, status: "FINALIZED_IMMUTABLE",
    stagingStatus: "finalized", screenshotsDir: null, minScreenshots: 32,
    gateReport: null, packageTarball: null, check: false, now: null,
    closeCandidate: false, candidateRevision: null, claimsFile: null,
    verifyDescent: false, emitIndexEntry: false, seq: null, checkpointId: null,
    driveFolderId: null, lineage: "adopted", entryForm: "v2", disposition: "standing",
    dispositionNote: null,
  };
  const valueFlags = {
    "--repo": "repo", "--release-id": "releaseId", "--critic-ref": "criticRef",
    "--critic-verdict": "criticVerdict", "--critic-report-id": "criticReportId",
    "--parent-candidate": "parentCandidate", "--status": "status",
    "--staging-status": "stagingStatus", "--screenshots-dir": "screenshotsDir",
    "--gate-report": "gateReport", "--package-tarball": "packageTarball",
    "--now": "now", "--candidate-revision": "candidateRevision",
    "--claims": "claimsFile", "--checkpoint-id": "checkpointId",
    "--drive-folder-id": "driveFolderId", "--lineage": "lineage",
    "--form": "entryForm", "--disposition": "disposition",
    "--disposition-note": "dispositionNote",
  };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--check") args.check = true;
    else if (a === "--close-candidate") args.closeCandidate = true;
    else if (a === "--verify-descent") args.verifyDescent = true;
    else if (a === "--emit-index-entry") args.emitIndexEntry = true;
    else if (a === "--min-screenshots") args.minScreenshots = parseInt(argv[++i], 10);
    else if (a === "--seq") args.seq = parseInt(argv[++i], 10);
    else if (valueFlags[a]) args[valueFlags[a]] = argv[++i];
    else {
      console.error(`ERROR: unrecognized argument: ${a}`);
      process.exit(2);
    }
  }
  return args;
}

function fail(message) {
  console.error(`ERROR: ${message}`);
  return 2;
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const repo = resolve(args.repo);
  const manifestPath = join(repo, "RELEASE-MANIFEST.json");
  if (!existsSync(manifestPath)) return fail(`Missing ${manifestPath}`);
  const data = JSON.parse(readFileSync(manifestPath, "utf8"));
  const now = nowIso(args.now);
  const isImmutable = data.immutable === true;

  if (args.closeCandidate) {
    let claims = null;
    if (args.claimsFile) {
      claims = JSON.parse(readFileSync(resolve(args.claimsFile), "utf8"));
      if (!Array.isArray(claims)) return fail("--claims must name a JSON array of {id, commit} entries");
    }
    const res = closeCandidate(repo, data, { now, candidateRevision: args.candidateRevision, claims });
    if (res.error) return fail(res.error);
    writeFileSync(manifestPath, pyJsonStringify(data));
    console.log(JSON.stringify({ closed: true, release_id: data.release_id, ...res }, null, 2));
    return 0;
  }

  if (args.verifyDescent) {
    const res = verifyDescent(repo, data);
    console.log(JSON.stringify({ verdict: res.ok ? "PASS" : "FAIL", applicable: res.applicable, failures: res.failures, notices: res.notices }, null, 2));
    return res.ok ? 0 : 1;
  }

  if (args.emitIndexEntry) {
    if (args.seq == null || !args.checkpointId || !args.driveFolderId || !args.dispositionNote) {
      return fail("--emit-index-entry requires --seq, --checkpoint-id, --drive-folder-id, and --disposition-note");
    }
    let manifestSha256;
    if (args.packageTarball && existsSync(resolve(args.packageTarball))) {
      const entries = readTarball(resolve(args.packageTarball));
      const member = entries.find((e) => e.name === "RELEASE-MANIFEST.json");
      if (!member) return fail(`RELEASE-MANIFEST.json missing inside tarball: ${args.packageTarball}`);
      manifestSha256 = sha256Bytes(member.content);
    } else {
      manifestSha256 = sha256File(manifestPath);
    }
    const entry = buildIndexEntry({
      seq: args.seq, checkpointId: args.checkpointId, driveFolderId: args.driveFolderId,
      lineage: args.lineage, form: args.entryForm, disposition: args.disposition,
      dispositionNote: args.dispositionNote, manifestSha256,
    });
    console.log(pyJsonStringify(entry));
    return 0;
  }

  // Standalone --check: immutability and SHA-256 parity, no promotion flags.
  if (args.check && !args.releaseId && !args.criticRef) {
    const bad = [];
    for (const a of readArtifacts(data)) {
      const fp = join(repo, a.path);
      if (!existsSync(fp)) bad.push(`missing:${a.path}`);
      else if (a.sha256 && sha256File(fp) !== a.sha256) bad.push(`sha_mismatch:${a.path}`);
    }
    if (bad.length > 0) {
      console.error(`CHECK FAIL: artifact mismatch(es): ${bad.join(", ")}`);
      return 2;
    }
    let tarMsg = "";
    if (args.packageTarball) {
      const parity = verifyTarballParity(manifestPath, resolve(args.packageTarball));
      if (!parity.ok) {
        console.error(`CHECK FAIL: ${parity.message}`);
        return 2;
      }
      tarMsg = `, ${parity.message}`;
    }
    const stateLabel = isImmutable ? "IMMUTABLE (re-promotion refused)" : "MUTABLE_CANDIDATE (eligible for promotion)";
    console.log(`CHECK PASS: RELEASE-MANIFEST.json release_id=${data.release_id} status=${data.status} state=${stateLabel} artifacts=${readArtifacts(data).length}${tarMsg}`);
    return 0;
  }

  if (!args.releaseId || !args.criticRef) {
    return fail("--release-id and --critic-ref are required when promoting (omit both for standalone --check).");
  }
  if (args.releaseId.toLowerCase().includes("candidate")) {
    return fail(`--release-id must not contain 'candidate': ${args.releaseId}`);
  }
  if (isImmutable) {
    return fail(`Refusing to re-promote immutable release ${data.release_id} (immutable: true, status: ${data.status}).`);
  }

  const problems = verifyArtifactTable(repo, data);
  if (problems.length > 0) {
    return fail(`Artifact table does not match the candidate's own build (${problems.join(", ")}). Promotion verifies the closed table and never regenerates it; run --close-candidate in the candidate's own tree first.`);
  }

  const descent = verifyDescent(repo, data);
  if (!descent.ok) {
    const named = descent.failures.map((f) => (f.claim ? `${f.claim}: ${f.reason}` : f.reason)).join("; ");
    return fail(`Descent check failed; promotion refused. ${named}`);
  }
  for (const notice of descent.notices) console.error(`NOTE: ${notice}`);

  let pngCount = null;
  if (args.screenshotsDir) {
    const sdir = resolve(args.screenshotsDir);
    if (!existsSync(sdir) || !statSync(sdir).isDirectory()) return fail(`--screenshots-dir does not exist: ${args.screenshotsDir}`);
    pngCount = readdirSync(sdir).filter((n) => n.endsWith(".png")).length;
    if (pngCount < args.minScreenshots) {
      return fail(`Only ${pngCount} PNG screenshots found in ${sdir} (minimum required: ${args.minScreenshots})`);
    }
  }

  if (args.gateReport) {
    const gp = resolve(args.gateReport);
    if (!existsSync(gp)) return fail(`--gate-report does not exist: ${args.gateReport}`);
    const gdata = JSON.parse(readFileSync(gp, "utf8"));
    const failedGates = (gdata.gates ?? []).filter((g) => g.status !== "PASS").map((g) => g.gate);
    if ((gdata.verdict !== "PASS" && gdata.overall !== "PASS") || failedGates.length > 0) {
      return fail(`Gate report did not PASS (verdict=${gdata.verdict}, overall=${gdata.overall}, failed=${failedGates})`);
    }
  }

  if (args.check) {
    console.log(`CHECK PASS: ready to promote ${manifestPath} -> ${args.releaseId} (status=${args.status}, staging_status=${args.stagingStatus}, critic_verdict=${args.criticVerdict}, artifacts=${readArtifacts(data).length}, screenshots=${pngCount})`);
    return 0;
  }

  stampManifest(data, args, now, pngCount);
  writeFileSync(manifestPath, pyJsonStringify(data));
  console.log(`Stamped ${manifestPath} -> ${args.releaseId} (${args.status}, immutable=true)`);

  if (args.packageTarball) {
    const outTar = resolve(args.packageTarball);
    const res = buildTarball(repo, outTar);
    console.log(JSON.stringify({
      tarball: outTar,
      bytes: res.bytes,
      sha256: res.sha256,
      entries: res.entries,
      in_tree_manifest_status: args.status,
      in_tree_manifest_immutable: true,
    }, null, 2));
  }
  return 0;
}

const invokedDirectly = process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname);
if (invokedDirectly) process.exit(main());
