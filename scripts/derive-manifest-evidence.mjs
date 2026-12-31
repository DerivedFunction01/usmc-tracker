#!/usr/bin/env node
// Derive SHA-256 digests, byte counts, and pack manifest alignment for
// RELEASE-MANIFEST.json. JS port of scripts/derive_manifest_evidence.py
// (port-manifest-derive); output schema and verdict form unchanged.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

export const TRACKED_ARTIFACTS = [
  "dist/tracker-app.html",
  "dist-hosted/tracker-app.html",
  "dist-hosted/index.html",
  "server/src/router.ts",
  "server/dist/server/src/router.js",
];

export function sha256Bytes(data) {
  return createHash("sha256").update(data).digest("hex");
}

export function sha256File(path) {
  return sha256Bytes(readFileSync(path));
}

function fileMeta(path) {
  return { bytes: statSync(path).size, sha256: sha256File(path) };
}

export function deriveManifestEvidence(repo) {
  const artifacts = {};
  for (const rel of TRACKED_ARTIFACTS) {
    const p = join(repo, rel);
    if (existsSync(p) && statSync(p).isFile()) artifacts[rel] = fileMeta(p);
  }
  const packs = {};
  const packsDir = join(repo, "packs");
  if (existsSync(packsDir)) {
    const packIds = readdirSync(packsDir, { withFileTypes: true })
      .filter((e) => e.isDirectory() && existsSync(join(packsDir, e.name, "pack-manifest.json")))
      .map((e) => e.name)
      .sort();
    for (const packId of packIds) {
      const mp = join(packsDir, packId, "pack-manifest.json");
      if (existsSync(mp)) {
        const data = JSON.parse(readFileSync(mp, "utf8"));
        packs[packId] = {
          entry_count: data.entry_count ?? null,
          entry_count_convention: data.entry_count_convention ?? null,
          source_archive: data.source_archive ?? null,
        };
      }
    }
  }
  let axHeader = {};
  const axPath = join(repo, "evidence", "ax_skeleton.json");
  if (existsSync(axPath)) {
    const ax = JSON.parse(readFileSync(axPath, "utf8"));
    axHeader = {};
    for (const k of ["checkpoint", "candidate_revision", "version", "generated_at"]) {
      axHeader[k] = ax[k] ?? null;
    }
  }
  const loadedPngs = {};
  const loadedDir = join(repo, "evidence", "loaded");
  if (existsSync(loadedDir) && statSync(loadedDir).isDirectory()) {
    for (const name of readdirSync(loadedDir).sort()) {
      if (name.endsWith(".png")) loadedPngs[name] = fileMeta(join(loadedDir, name));
    }
  }
  return {
    schema: "ops-manifest-evidence-derivation-v1",
    artifacts,
    packs,
    ax_skeleton_header: axHeader,
    loaded_png_count: Object.keys(loadedPngs).length,
    loaded_pngs: loadedPngs,
  };
}

// The manifest entry standing for a path, in either standing form: the
// path-keyed stamped form ({ "<path>": {bytes, sha256} }) or the keyed
// candidate form ({ "<key>": {path, bytes, sha256} }).
export function manifestEntryForPath(manifest, relPath) {
  const artifacts = manifest?.artifacts;
  if (!artifacts || typeof artifacts !== "object") return undefined;
  if (artifacts[relPath] && typeof artifacts[relPath] === "object") return artifacts[relPath];
  for (const entry of Object.values(artifacts)) {
    if (entry && typeof entry === "object" && entry.path === relPath) return entry;
  }
  return undefined;
}

export function checkManifest(repo) {
  const result = deriveManifestEvidence(repo);
  const manifest = JSON.parse(readFileSync(join(repo, "RELEASE-MANIFEST.json"), "utf8"));
  const mismatches = [];
  for (const [rel, meta] of Object.entries(result.artifacts)) {
    const cur = manifestEntryForPath(manifest, rel);
    if (!cur || cur.bytes !== meta.bytes || cur.sha256 !== meta.sha256) {
      mismatches.push({ artifact: rel, manifest: cur ?? null, disk: meta });
    }
  }
  for (const [pid, pmeta] of Object.entries(result.packs)) {
    if (pmeta.entry_count_convention !== "assets_only_excluding_manifest") {
      mismatches.push({ pack: pid, issue: "missing_or_mismatched_entry_count_convention" });
    }
  }
  result.mismatches = mismatches;
  result.verdict = mismatches.length === 0 ? "PASS" : "FAIL";
  return result;
}

function parseArgs(argv) {
  let repo = ".";
  let check = false;
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--repo" && argv[i + 1]) repo = argv[++i];
    else if (argv[i] === "--check-manifest") check = true;
  }
  return { repo: resolve(repo), check };
}

const invokedDirectly = process.argv[1] && resolve(process.argv[1]) === resolve(new URL(import.meta.url).pathname);
if (invokedDirectly) {
  const { repo, check } = parseArgs(process.argv.slice(2));
  if (check) {
    const result = checkManifest(repo);
    console.log(JSON.stringify(result, null, 2));
    process.exit(result.mismatches.length === 0 ? 0 : 1);
  }
  console.log(JSON.stringify(deriveManifestEvidence(repo), null, 2));
}
