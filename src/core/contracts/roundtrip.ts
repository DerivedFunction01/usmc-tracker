/**
 * The pack round-trip discipline, ported as code (rebase plan
 * step 4): the records/asset pack is the persistence unit, a
 * staged change set applies only against the base it was
 * staged on, and an export re-imported cold must carry the
 * same records it carried out.
 *
 * The discipline, in the forms GC4's layer already speaks:
 * - A pack is a set of named byte files (packio's PackFiles),
 *   exportable as one zip and re-importable from its bytes.
 * - A change arrives as a StagingDiffEnvelope (the sync seam
 *   of docs/ADAPTER-BOUNDARY.md): entries staged REVIEW by
 *   default; only entries a review has promoted to APPLY may
 *   land, REJECT entries drop, and a set still carrying REVIEW
 *   entries cannot apply.
 * - Base-divergence blocking: a change set whose baseHash is
 *   not the hash of the pack in hand is refused whole, the
 *   same refusal the store's lineage check states for packs
 *   that do not descend from the held pack. Nothing applies
 *   partially against a diverged base.
 * - Identity: after export and re-import, every carried file
 *   is byte-identical to the applied pack, and every file the
 *   change set did not name is byte-identical to the base.
 *
 * tools/test-roundtrip.mjs runs this harness against the
 * re-grounded packs of both populations.
 */
import { zipSync } from "fflate";
import type { StagingDiffEnvelope } from "../../adapters/types";
import { sha256Hex } from "../hash";
import { readPack, type PackFiles } from "../packio";

const enc = new TextEncoder();
const dec = new TextDecoder();

/** Deterministic content hash of a pack: SHA-256 over the
 * sorted path list, each path bound to its bytes' SHA-256. */
export async function hashPackFiles(files: PackFiles): Promise<string> {
  const lines: string[] = [];
  for (const path of Object.keys(files).sort()) {
    lines.push(`${path}\n${await sha256Hex(files[path])}`);
  }
  return sha256Hex(enc.encode(lines.join("\n")));
}

export class BaseDivergenceError extends Error {
  constructor(baseHash: string, heldHash: string) {
    super(
      `staged change set is based on ${baseHash.slice(0, 12)}… but the pack in hand ` +
        `hashes to ${heldHash.slice(0, 12)}…; the lines have diverged from a shared ` +
        `base and the set is refused whole`,
    );
    this.name = "BaseDivergenceError";
  }
}

export class UnreviewedChangeError extends Error {
  constructor(keys: string[]) {
    super(
      `staged change set still carries REVIEW entries (${keys.join(", ")}); ` +
        `only entries a review has promoted to APPLY may land`,
    );
    this.name = "UnreviewedChangeError";
  }
}

/**
 * Apply a staged change set to a pack. Refuses whole on a
 * diverged base or on unreviewed entries; verifies the
 * result against the set's proposedHash when it carries one.
 */
export async function applyStagedChangeSet(
  files: PackFiles,
  diff: StagingDiffEnvelope,
): Promise<PackFiles> {
  const heldHash = await hashPackFiles(files);
  if (diff.baseHash !== heldHash) {
    throw new BaseDivergenceError(diff.baseHash, heldHash);
  }
  const unreviewed = diff.entries.filter((e) => e.action === "REVIEW").map((e) => e.key);
  if (unreviewed.length > 0) {
    throw new UnreviewedChangeError(unreviewed);
  }
  const next: PackFiles = { ...files };
  for (const entry of diff.entries) {
    if (entry.action !== "APPLY") continue;
    if (typeof entry.after !== "string") {
      throw new Error(
        `staged entry ${entry.key}: APPLY requires the after-content as a string`,
      );
    }
    next[entry.field] = enc.encode(entry.after);
  }
  const proposedHash = await hashPackFiles(next);
  if (diff.proposedHash && diff.proposedHash !== proposedHash) {
    throw new Error(
      `staged change set proposes ${diff.proposedHash.slice(0, 12)}… but applying it ` +
        `yields ${proposedHash.slice(0, 12)}…; the set does not describe its own result`,
    );
  }
  return next;
}

/** Export a pack to its zip bytes (payloads stored, as the
 * asset pack's carry rule states; the manifest travels as a
 * pack file like any other). */
export function exportPackBytes(files: PackFiles): Uint8Array {
  const zippable: Record<string, [Uint8Array, { level: 0 }]> = {};
  for (const [path, bytes] of Object.entries(files)) {
    zippable[path] = [bytes, { level: 0 }];
  }
  return zipSync(zippable, { level: 0 });
}

/** Re-import a pack from its exported bytes, cold. */
export function importPackBytes(bytes: Uint8Array): PackFiles {
  return readPack(bytes);
}

export interface PackIndexFailure {
  entry: string;
  detail: string;
}

export interface PackIndexResult {
  checked: number;
  failures: PackIndexFailure[];
}

interface IndexEntry {
  path: string;
  bytes: number;
  sha256: string;
}

/**
 * Verify a pack's own index against the files it indexes:
 * every entry's byte count and SHA-256 must agree with the
 * file in hand. Two index forms stand in the packs: the asset
 * index (entries resolved under assets/) and the manifest's
 * own assets list (entries resolved at the pack root).
 */
export async function verifyPackIndex(files: PackFiles): Promise<PackIndexResult> {
  const failures: PackIndexFailure[] = [];
  let checked = 0;
  const verify = async (entry: IndexEntry, resolved: string, source: string) => {
    checked += 1;
    const bytes = files[resolved];
    if (!bytes) {
      failures.push({ entry: entry.path, detail: `${source}: indexed file ${resolved} is absent` });
      return;
    }
    const digest = await sha256Hex(bytes);
    if (bytes.length !== entry.bytes || digest !== entry.sha256) {
      failures.push({
        entry: entry.path,
        detail:
          `${source}: index states ${entry.bytes} bytes / sha256 ${entry.sha256.slice(0, 12)}… ` +
          `but the file in hand is ${bytes.length} bytes / sha256 ${digest.slice(0, 12)}…`,
      });
    }
  };
  for (const [path, bytes] of Object.entries(files)) {
    if (!path.endsWith(".json")) continue;
    let parsed: unknown;
    try {
      parsed = JSON.parse(dec.decode(bytes));
    } catch {
      continue;
    }
    const doc = parsed as { entries?: IndexEntry[]; assets?: IndexEntry[] };
    if (Array.isArray(doc.entries) && path.startsWith("assets/")) {
      for (const entry of doc.entries) {
        await verify(entry, `assets/${entry.path}`, path);
      }
    }
    if (path === "manifest.json" && Array.isArray(doc.assets)) {
      for (const entry of doc.assets) {
        await verify(entry, entry.path, path);
      }
    }
  }
  return { checked, failures };
}

export interface IdentityResult {
  checked: number;
  failures: string[];
}

/**
 * Assert the identity of the carried records across a round
 * trip: the re-imported pack holds exactly the applied pack's
 * paths; files the change set named carry the staged content;
 * every other file is byte-identical to the base pack.
 */
export async function verifyRoundTripIdentity(
  base: PackFiles,
  applied: PackFiles,
  reimported: PackFiles,
  changedPaths: string[],
): Promise<IdentityResult> {
  const failures: string[] = [];
  let checked = 0;
  const rePaths = Object.keys(reimported).sort();
  checked += 1;
  if (JSON.stringify(rePaths) !== JSON.stringify(Object.keys(applied).sort())) {
    failures.push("re-imported pack's path set differs from the applied pack's");
  }
  for (const path of rePaths) {
    checked += 1;
    if (!applied[path]) {
      failures.push(`${path}: re-imported pack carries a path the applied pack does not`);
      continue;
    }
    const digest = await sha256Hex(reimported[path]);
    if (digest !== (await sha256Hex(applied[path]))) {
      failures.push(`${path}: re-imported bytes differ from the applied pack`);
      continue;
    }
    if (!changedPaths.includes(path)) {
      if (!base[path] || digest !== (await sha256Hex(base[path]))) {
        failures.push(`${path}: untouched by the change set but not identical to the base`);
      }
    }
  }
  return { checked, failures };
}

export interface RoundTripReport {
  baseHash: string;
  proposedHash: string;
  indexBefore: PackIndexResult;
  indexAfter: PackIndexResult;
  identity: IdentityResult;
}

/** The full discipline over one pack and one staged change
 * set: index verified, change applied, pack exported,
 * re-imported cold, identity asserted, index re-verified. */
export async function roundTripPack(
  files: PackFiles,
  diff: StagingDiffEnvelope,
): Promise<RoundTripReport> {
  const indexBefore = await verifyPackIndex(files);
  const applied = await applyStagedChangeSet(files, diff);
  const reimported = importPackBytes(exportPackBytes(applied));
  const changedPaths = diff.entries
    .filter((e) => e.action === "APPLY")
    .map((e) => e.field);
  const identity = await verifyRoundTripIdentity(files, applied, reimported, changedPaths);
  const indexAfter = await verifyPackIndex(reimported);
  return {
    baseHash: diff.baseHash,
    proposedHash: await hashPackFiles(applied),
    indexBefore,
    indexAfter,
    identity,
  };
}
