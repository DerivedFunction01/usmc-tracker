#!/usr/bin/env node
// Candidate-manifest identity leg (DV-050 class cure): a candidate's
// RELEASE-MANIFEST.json must be the manifest generated from the candidate's
// own build at candidate close (scripts/promote-release.mjs --close-candidate),
// never a table regenerated at landing from another tree's build. The hash
// leg: every recorded artifact's bytes and SHA-256 must equal the file
// standing in this tree, and the three required artifacts must stand in the
// table. The provenance leg: a close-form manifest (one carrying
// built_from_commit) must name a commit standing in this tree's ancestry.
// A manifest predating candidate close is reported as a notice, not a
// conviction: its identity rests on the hash leg alone. A finalized
// manifest is sealed at promotion and stands outside this leg.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const REQUIRED_ARTIFACTS = ["dist/tracker-app.html", "dist-hosted/tracker-app.html", "dist-hosted/index.html"];

function parseArgs(argv) {
  let target = process.cwd();
  let selfCheck = false;
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--target" && argv[i + 1]) target = resolve(argv[++i]);
    else if (a === "--self-check") selfCheck = true;
    else if (!a.startsWith("-")) target = resolve(a);
  }
  return { target, selfCheck };
}

function sha256File(p) {
  return createHash("sha256").update(readFileSync(p)).digest("hex");
}

function readArtifacts(manifest) {
  const artifacts = manifest?.artifacts;
  if (!artifacts || typeof artifacts !== "object") return [];
  const out = [];
  for (const [key, entry] of Object.entries(artifacts)) {
    if (!entry || typeof entry !== "object") continue;
    out.push({ path: typeof entry.path === "string" ? entry.path : key, bytes: entry.bytes, sha256: entry.sha256 });
  }
  return out;
}

function isAncestor(repo, maybeAncestor, descendant) {
  try {
    execFileSync("git", ["-C", repo, "merge-base", "--is-ancestor", maybeAncestor, descendant], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
}

function gitHead(repo) {
  try {
    return execFileSync("git", ["-C", repo, "rev-parse", "HEAD"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
}

function checkCandidate(root) {
  const manifestPath = join(root, "RELEASE-MANIFEST.json");
  const findings = [];
  const notices = [];
  if (!existsSync(manifestPath)) {
    return { ok: false, checked: 0, findings: [{ rule: "MANIFEST-MISSING", message: "RELEASE-MANIFEST.json not found" }], notices };
  }
  let manifest;
  try {
    manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  } catch (err) {
    return { ok: false, checked: 0, findings: [{ rule: "MANIFEST-PARSE", message: String(err) }], notices };
  }
  if (manifest.status === "FINALIZED_IMMUTABLE" || manifest.immutable === true) {
    return { ok: true, checked: 0, findings, notices: [{ rule: "SEALED-AT-PROMOTION", message: "finalized manifest stands outside the candidate identity leg" }] };
  }
  const standing = readArtifacts(manifest);
  if (standing.length === 0) {
    findings.push({ rule: "MANIFEST-ARTIFACTS-EMPTY", message: "artifacts map missing or empty" });
    return { ok: false, checked: 0, findings, notices };
  }
  const present = new Set(standing.map((a) => a.path));
  for (const rel of REQUIRED_ARTIFACTS) {
    if (!present.has(rel)) findings.push({ rule: "MANIFEST-ARTIFACT-ABSENT", path: rel, message: `required artifact absent from the candidate table: ${rel}` });
  }
  let checked = 0;
  for (const a of standing) {
    checked += 1;
    const full = join(root, a.path);
    if (!existsSync(full)) {
      findings.push({ rule: "MANIFEST-ARTIFACT-MISSING", path: a.path, message: `missing artifact file ${a.path}` });
      continue;
    }
    const buf = readFileSync(full);
    if (buf.length !== a.bytes) findings.push({ rule: "MANIFEST-BYTES-STALE", path: a.path, expected: a.bytes, actual: buf.length });
    const actualSha = createHash("sha256").update(buf).digest("hex");
    if (actualSha !== a.sha256) findings.push({ rule: "MANIFEST-SHA256-STALE", path: a.path, expected: a.sha256, actual: actualSha });
  }
  if (typeof manifest.built_from_commit === "string" && manifest.built_from_commit !== "") {
    const head = gitHead(root);
    if (!head) {
      findings.push({ rule: "MANIFEST-PROVENANCE-UNVERIFIABLE", message: "built_from_commit stands but the tree has no resolvable git HEAD" });
    } else if (!isAncestor(root, manifest.built_from_commit, head)) {
      findings.push({
        rule: "MANIFEST-PROVENANCE-FOREIGN",
        built_from_commit: manifest.built_from_commit,
        head,
        message: "the manifest was generated in a tree this candidate does not descend from (landing-time regeneration form)",
      });
    }
  } else {
    notices.push({ rule: "PRE-CLOSE-FORM", message: "manifest predates candidate close; identity rests on the hash leg alone" });
  }
  return { ok: findings.length === 0, checked, findings, notices };
}

function git(dir, args) {
  return execFileSync("git", ["-C", dir, ...args], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
}

function runSelfCheck() {
  const dir = mkdtempSync(join(tmpdir(), "candidate-identity-selftest-"));
  try {
    git(dir, ["init", "-q"]);
    git(dir, ["config", "user.email", "selfcheck@example.invalid"]);
    git(dir, ["config", "user.name", "self-check"]);
    const html = "<!doctype html><title>candidate</title>";
    const write = (rel, content) => {
      const p = join(dir, rel);
      execFileSync("mkdir", ["-p", join(p, "..")]);
      writeFileSync(p, content);
    };
    write("dist/tracker-app.html", html);
    write("dist-hosted/tracker-app.html", html);
    write("dist-hosted/index.html", html);
    const sha = sha256File(join(dir, "dist/tracker-app.html"));
    const table = () => ({
      offline_html: { path: "dist/tracker-app.html", bytes: html.length, sha256: sha },
      hosted_html: { path: "dist-hosted/tracker-app.html", bytes: html.length, sha256: sha },
      hosted_index: { path: "dist-hosted/index.html", bytes: html.length, sha256: sha },
    });
    const manifestPath = join(dir, "RELEASE-MANIFEST.json");
    const base = { release_id: "SELF-CHECK-CANDIDATE", status: "READY_FOR_AUDIT", candidate_revision: "sc1" };

    // A manifest generated at close in its own tree passes.
    writeFileSync(manifestPath, JSON.stringify({ ...base, artifacts: table() }));
    git(dir, ["add", "-A"]);
    git(dir, ["commit", "-qm", "candidate close"]);
    const head = git(dir, ["rev-parse", "HEAD"]);
    writeFileSync(manifestPath, JSON.stringify({ ...base, artifacts: table(), built_from_commit: head }));
    const good = checkCandidate(dir);

    // A stale table (the artifact changed after close) convicts on the hash leg.
    write("dist/tracker-app.html", html + " ");
    const stale = checkCandidate(dir);
    write("dist/tracker-app.html", html);

    // A table regenerated in a foreign tree convicts on the provenance leg:
    // a commit this tree does not descend from.
    const foreign = "0".repeat(40);
    writeFileSync(manifestPath, JSON.stringify({ ...base, artifacts: table(), built_from_commit: foreign }));
    const foreignRes = checkCandidate(dir);

    const pass = good.ok && !stale.ok && stale.findings.some((f) => f.rule === "MANIFEST-SHA256-STALE")
      && !foreignRes.ok && foreignRes.findings.some((f) => f.rule === "MANIFEST-PROVENANCE-FOREIGN");
    console.log(JSON.stringify({ verdict: pass ? "PASS" : "FAIL", self_check: true, good: good.ok, stale_findings: stale.findings.length, foreign_findings: foreignRes.findings.length }, null, 2));
    process.exit(pass ? 0 : 1);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const { target, selfCheck } = parseArgs(process.argv.slice(2));
if (selfCheck) {
  runSelfCheck();
} else {
  const res = checkCandidate(target);
  console.log(JSON.stringify({ verdict: res.ok ? "PASS" : "FAIL", rule: "CANDIDATE-MANIFEST-IDENTITY", artifacts_checked: res.checked, findings: res.findings, notices: res.notices }, null, 2));
  process.exit(res.ok ? 0 : 1);
}
