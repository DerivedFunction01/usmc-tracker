/* Unit suite: the canonical JSON and hashing fixture parity
 * (module-ownership census C-3, act MO-03). One fixture set
 * (tests/unit/fixtures/canonical-hash-cases.json) pins the three
 * runtimes that carry the concern: the client owner
 * (src/core/hash.ts canonicalJson and sha256HexSync, with the
 * governance chain form over it), the server store's restated form
 * (computeStateHash), and the seed script's restated form
 * (scripts/canonical-hash.mjs). The server and the seed cannot
 * import the client module; this suite is the parity proof that
 * their forms are the owner's semantics, one digest set for all.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { loadCore, loadServer } from "../harness.mjs";
import {
  canonicalJson as seedCanonicalJson,
  hashState as seedHashState,
} from "../../../scripts/canonical-hash.mjs";

const { hash, recordGovernance } = await loadCore();
const { store } = loadServer();

const HERE = dirname(fileURLToPath(import.meta.url));
const CASES = JSON.parse(
  readFileSync(join(HERE, "..", "fixtures", "canonical-hash-cases.json"), "utf8")
);

test("canonical-hash: the fixture set stands", () => {
  assert.ok(Array.isArray(CASES) && CASES.length >= 8);
  for (const c of CASES) {
    assert.match(c.sha256, /^[0-9a-f]{64}$/);
    assert.equal(c.stateHash, `sha256:${c.sha256.slice(0, 16)}`);
  }
});

for (const c of CASES) {
  test(`canonical-hash: client owner reproduces "${c.name}"`, () => {
    assert.equal(hash.canonicalJson(c.value), c.canonical);
    assert.equal(hash.sha256HexSync(c.canonical), c.sha256);
  });

  test(`canonical-hash: server form agrees on "${c.name}"`, () => {
    assert.equal(store.computeStateHash(c.value), c.stateHash);
    assert.equal(store.makeEtag(c.stateHash), `"${c.sha256.slice(0, 16)}"`);
  });

  test(`canonical-hash: seed form agrees on "${c.name}"`, () => {
    assert.equal(seedCanonicalJson(c.value), c.canonical);
    const seeded = seedHashState(c.value);
    assert.equal(seeded.baseHash, c.stateHash);
    assert.equal(seeded.etag, `"${c.sha256.slice(0, 16)}"`);
  });
}

test("canonical-hash: the governance chain form reproduces the fixture chain hash", () => {
  const chainCase = CASES.find((c) => c.chainHash);
  assert.ok(chainCase);
  assert.equal(
    recordGovernance.computeChainHash(recordGovernance.GENESIS_HASH, chainCase.value),
    chainCase.chainHash
  );
});

test("canonical-hash: sync and async client hashes agree", async () => {
  const enc = new TextEncoder();
  for (const c of CASES) {
    assert.equal(await hash.sha256Hex(enc.encode(c.canonical)), c.sha256);
  }
});

test("canonical-hash: undefined entries drop and array undefined reads null in every form", () => {
  const value = { keep: 1, drop: undefined, list: [undefined, 2] };
  const expected = `{"keep":1,"list":[null,2]}`;
  assert.equal(hash.canonicalJson(value), expected);
  assert.equal(seedCanonicalJson(value), expected);
  assert.equal(store.computeStateHash(value), seedHashState(value).baseHash);
});

test("canonical-hash: Date values read as their ISO string in the client and seed forms", () => {
  const value = { at: new Date("2026-01-01T00:00:00.000Z") };
  const expected = `{"at":"2026-01-01T00:00:00.000Z"}`;
  assert.equal(hash.canonicalJson(value), expected);
  assert.equal(seedCanonicalJson(value), expected);
});
