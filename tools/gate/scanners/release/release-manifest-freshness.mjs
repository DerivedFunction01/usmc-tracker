#!/usr/bin/env node
// Fail-closed in-tree RELEASE-MANIFEST.json artifact hash-freshness gate (DV-050 cure).
import { createHash } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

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

function checkManifest(root) {
  const manifestPath = join(root, "RELEASE-MANIFEST.json");
  const findings = [];
  if (!existsSync(manifestPath)) {
    return { ok: false, checked: 0, findings: [{ rule: "MANIFEST-MISSING", message: "RELEASE-MANIFEST.json not found" }] };
  }
  let manifest;
  try {
    manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  } catch (err) {
    return { ok: false, checked: 0, findings: [{ rule: "MANIFEST-PARSE", message: String(err) }] };
  }
  for (const field of ["release_id", "version", "generated_at", "built_at", "base_candidate"]) {
    if (typeof manifest[field] !== "string" || manifest[field].trim() === "") {
      findings.push({ rule: "MANIFEST-FIELD", field, message: `missing or empty scalar field: ${field}` });
    }
  }
  const artifacts = manifest.artifacts;
  if (!artifacts || typeof artifacts !== "object" || Object.keys(artifacts).length === 0) {
    findings.push({ rule: "MANIFEST-ARTIFACTS-EMPTY", message: "artifacts map missing or empty" });
    return { ok: false, checked: 0, findings };
  }
  let checked = 0;
  for (const [key, entry] of Object.entries(artifacts)) {
    checked += 1;
    if (!entry || typeof entry.path !== "string" || typeof entry.bytes !== "number" || typeof entry.sha256 !== "string") {
      findings.push({ rule: "MANIFEST-ENTRY-INVALID", key, message: "entry must declare path, bytes, and sha256" });
      continue;
    }
    const full = join(root, entry.path);
    if (!existsSync(full)) {
      findings.push({ rule: "MANIFEST-ARTIFACT-MISSING", key, path: entry.path, message: `missing artifact file ${entry.path}` });
      continue;
    }
    const buf = readFileSync(full);
    const actualBytes = buf.length;
    const actualSha = createHash("sha256").update(buf).digest("hex");
    if (actualBytes !== entry.bytes) {
      findings.push({ rule: "MANIFEST-BYTES-STALE", key, path: entry.path, expected: entry.bytes, actual: actualBytes });
    }
    if (actualSha !== entry.sha256) {
      findings.push({ rule: "MANIFEST-SHA256-STALE", key, path: entry.path, expected: entry.sha256, actual: actualSha });
    }
  }
  return { ok: findings.length === 0, checked, findings };
}

function runSelfCheck() {
  const dir = mkdtempSync(join(tmpdir(), "manifest-freshness-selftest-"));
  try {
    const html = "<!doctype html><title>ok</title>";
    writeFileSync(join(dir, "app.html"), html);
    const sha = sha256File(join(dir, "app.html"));
    writeFileSync(join(dir, "RELEASE-MANIFEST.json"), JSON.stringify({
      release_id: "r1",
      version: "1.0.0",
      generated_at: "2026-12-23T00:00:00Z",
      built_at: "2026-12-23T00:00:00Z",
      base_candidate: "base",
      artifacts: { app: { path: "app.html", bytes: html.length, sha256: sha } },
    }));
    const good = checkManifest(dir);
    writeFileSync(join(dir, "app.html"), html + " ");
    const bad = checkManifest(dir);
    if (!good.ok || bad.ok) {
      console.error(JSON.stringify({ verdict: "FAIL", good, bad }, null, 2));
      process.exit(1);
    }
    console.log(JSON.stringify({ verdict: "PASS", self_check: true, negative_caught: bad.findings.length }));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const { target, selfCheck } = parseArgs(process.argv.slice(2));
if (selfCheck) {
  runSelfCheck();
} else {
  const res = checkManifest(target);
  console.log(JSON.stringify({ verdict: res.ok ? "PASS" : "FAIL", rule: "RELEASE-MANIFEST-FRESHNESS", artifacts_checked: res.checked, findings: res.findings }, null, 2));
  process.exit(res.ok ? 0 : 1);
}
