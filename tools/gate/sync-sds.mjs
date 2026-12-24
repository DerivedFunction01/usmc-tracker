#!/usr/bin/env node
// SDS sync: copies the starter's gate-family scanner set into
// tools/gate/sds/ byte-identical, provenance in sds/SYNC.json.
// Re-run after any starter gate change; --check verifies only.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(HERE, "..", "..");
const SUPPORT = ["tools/gate/common.mjs", "tools/gate/population.mjs", "tools/gate/pyast.mjs"];

function parseArgs(argv) {
  let starter = process.env.SDS_STARTER_DIR || resolve(REPO_ROOT, "..", "spec-driven-starter");
  let check = false;
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--starter" && argv[i + 1]) starter = resolve(argv[++i]);
    else if (argv[i] === "--check") check = true;
  }
  return { starter, check };
}

function sha256(buf) {
  return createHash("sha256").update(buf).digest("hex");
}

function catalogSelection(starter) {
  const registryPath = join(starter, "var", "config", "spec-sync.json");
  const registry = JSON.parse(readFileSync(registryPath, "utf8"));
  const catalog = registry.gate_catalog || [];
  const picked = [];
  for (const source of catalog) {
    if (SUPPORT.includes(source)) {
      picked.push({ source, dest: `tools/gate/sds/${source.split("/").pop()}` });
    } else if (source.startsWith("tools/gate/scanners/") && source.split("/").length === 4) {
      picked.push({ source, dest: `tools/gate/sds/scanners/${source.split("/").pop()}` });
    }
  }
  return picked;
}

function main() {
  const { starter, check } = parseArgs(process.argv.slice(2));
  if (!existsSync(join(starter, "tools", "gate"))) {
    console.error(`starter gate family not found under ${starter}`);
    process.exit(2);
  }
  const starterCommit = execFileSync("git", ["-C", starter, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  const picked = catalogSelection(starter);
  if (picked.length === 0) {
    console.error("gate catalog selection is empty; nothing to sync");
    process.exit(2);
  }
  const files = [];
  let drift = 0;
  for (const { source, dest } of picked) {
    const bytes = readFileSync(join(starter, source));
    const destFull = join(REPO_ROOT, dest);
    const digest = sha256(bytes);
    files.push({ source, dest, sha256: digest });
    if (check) {
      if (!existsSync(destFull) || sha256(readFileSync(destFull)) !== digest) {
        console.log(`  [DRIFT] ${dest}`);
        drift += 1;
      }
    } else {
      mkdirSync(dirname(destFull), { recursive: true });
      writeFileSync(destFull, bytes);
    }
  }
  if (check) {
    const syncPath = join(REPO_ROOT, "tools", "gate", "sds", "SYNC.json");
    let recorded = null;
    if (existsSync(syncPath)) recorded = JSON.parse(readFileSync(syncPath, "utf8"));
    if (!recorded || recorded.starter_commit !== starterCommit) {
      console.log(`  [DRIFT] SYNC.json starter_commit ${recorded ? recorded.starter_commit : "missing"} != ${starterCommit}`);
      drift += 1;
    }
    console.log(`[${drift === 0 ? "PASS" : "FAIL"}] sync-sds --check: ${files.length} files, drift=${drift}, starter=${starterCommit.slice(0, 7)}`);
    process.exit(drift === 0 ? 0 : 1);
  }
  const record = {
    schema: "sds-sync-v1",
    starter_commit: starterCommit,
    catalog_source: "var/config/spec-sync.json gate_catalog",
    selection: "gate support modules (common, population, pyast) plus the non-rendered scanner modules; the rendered family syncs under its own family's acts, not the SDS bundle's",
    files,
  };
  writeFileSync(join(REPO_ROOT, "tools", "gate", "sds", "SYNC.json"), JSON.stringify(record, null, 2) + "\n");
  console.log(`[PASS] sync-sds: ${files.length} files synced from starter ${starterCommit.slice(0, 7)} into tools/gate/sds/`);
}

main();
