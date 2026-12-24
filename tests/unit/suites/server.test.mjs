/* Unit suite: the server state store, pack registry, and API router.
 * Covers server/src/store.ts (FileStateStore and the hash helpers),
 * packEnv.ts, packRegistry.ts, and router.ts. Stores stand in temp
 * dirs; the registry is read over the tree's own packs directory in
 * read-only form and every expectation is derived from what the
 * registry itself returns, so no pack id is named here. The router
 * is driven through fake request and response objects in-process.
 */
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Readable } from "node:stream";
import { test } from "node:test";
import { loadServer } from "../harness.mjs";

const { store, router, packRegistry, packEnv } = loadServer();

function tempStore() {
  const dir = mkdtempSync(join(tmpdir(), "tracker-unit-server-"));
  return new store.FileStateStore(join(dir, "state.json"));
}

test("store: computeStateHash is key-order independent and content sensitive", () => {
  const a = store.computeStateHash({ b: 2, a: { d: 4, c: 3 } });
  const b = store.computeStateHash({ a: { c: 3, d: 4 }, b: 2 });
  assert.equal(a, b);
  assert.match(a, /^sha256:[0-9a-f]{16}$/);
  assert.notEqual(a, store.computeStateHash({ b: 2, a: { d: 4, c: 9 } }));
  assert.equal(store.makeEtag(a), `"${a.slice("sha256:".length)}"`);
});

test("store: a fresh pack seeds at version 1 with the unversioned fallbacks", async () => {
  const s = tempStore();
  const record = await s.getState("fixture-pack");
  assert.equal(record.version, 1);
  assert.equal(record.pack_id, "fixture-pack");
  assert.equal(record.state.register_ver, "reg-unversioned");
  assert.deepEqual(record.state.items, []);
  assert.equal(record.updated_by, "seed");
});

test("store: pack keys follow the client's rule, the empty key landing on the default pack at the call site", async () => {
  const s = tempStore();
  const folded = await s.getState(" Pack_B ");
  assert.equal(folded.pack_id, "pack-b");
  const punctuated = await s.getState("pack.b");
  assert.equal(punctuated.pack_id, "pack.b");
  const empty = await s.getState("");
  assert.equal(empty.pack_id, "default");
  const blank = await s.getState("   ");
  assert.equal(blank.pack_id, "default");
  assert.equal(blank.version, empty.version);
});

test("store: putState advances the version and writes an audit entry", async () => {
  const s = tempStore();
  const written = await s.putState("fixture-pack", "default", { items: [1, 2] }, "operator-1");
  assert.equal(written.version, 2);
  assert.deepEqual(written.state, { items: [1, 2] });
  const audit = await s.listAudit("fixture-pack");
  assert.equal(audit.length, 1);
  assert.equal(audit[0].new_version, 2);
  assert.equal(audit[0].prev_version, 1);
  assert.equal(audit[0].actor, "operator-1");
});

test("store: CAS writes demand a precondition and convict stale writers", async () => {
  const s = tempStore();
  await assert.rejects(
    () => s.putStateIfMatch("fixture-pack", "default", { items: [] }),
    (err) => err instanceof store.MissingPreconditionError && err.statusCode === 428
  );
  const current = await s.getState("fixture-pack");
  const stale = await s.putStateIfMatch("fixture-pack", "default", { items: [9] }, { expectedVersion: 99 });
  assert.equal(stale.ok, false);
  assert.equal(stale.current.version, current.version);
  const fresh = await s.putStateIfMatch(
    "fixture-pack",
    "default",
    { items: [9] },
    { expectedHash: current.base_hash }
  );
  assert.equal(fresh.ok, true);
  assert.equal(fresh.record.version, current.version + 1);
});

test("store: state persists across store instances over the same file", async () => {
  const dir = mkdtempSync(join(tmpdir(), "tracker-unit-server-"));
  const file = join(dir, "state.json");
  const first = new store.FileStateStore(file);
  await first.putState("fixture-pack", "board", { cards: ["a"] });
  const second = new store.FileStateStore(file);
  const record = await second.getState("fixture-pack", "board");
  assert.deepEqual(record.state, { cards: ["a"] });
  assert.equal(record.version, 2);
});

test("store: a corrupt store file is refused, never silently wiped", () => {
  const dir = mkdtempSync(join(tmpdir(), "tracker-unit-server-"));
  const file = join(dir, "state.json");
  writeFileSync(file, "{not json");
  assert.throws(() => new store.FileStateStore(file), /Corrupt FileStateStore JSON/);
});

test("store: triage holds are created, listed per pack, and versioned", async () => {
  const s = tempStore();
  const hold = await s.createTriageHold("fixture-pack", {
    asset_uid: "AST-1",
    hold_type: "NMCM",
    severity: "P2_HIGH",
    status: "OPEN",
    ero_sr: null,
    parts_eta: null,
    owner_role: "Chief",
    summary: "Fixture hold",
    evidence_note: "unit suite",
  });
  assert.equal(hold.version, 1);
  assert.equal(hold.pack_id, "fixture-pack");
  assert.ok(hold.hold_id.length > 0);
  const holds = await s.listTriageHolds("fixture-pack");
  assert.equal(holds.length, 1);
  assert.equal(holds[0].hold_id, hold.hold_id);
  assert.deepEqual(await s.listTriageHolds("other-pack"), []);
});

test("packEnv: the configured default pack id reads the environment trimmed and lowered", () => {
  const saved = process.env.DEFAULT_PACK_ID;
  try {
    delete process.env.DEFAULT_PACK_ID;
    assert.equal(packEnv.readConfiguredDefaultPackId(), "");
    process.env.DEFAULT_PACK_ID = "  FIXTURE-Pack ";
    assert.equal(packEnv.readConfiguredDefaultPackId(), "fixture-pack");
  } finally {
    if (saved === undefined) delete process.env.DEFAULT_PACK_ID;
    else process.env.DEFAULT_PACK_ID = saved;
  }
});

test("registry: summaries discover packs and ids resolve in both directions", () => {
  const summaries = packRegistry.listPackSummaries();
  assert.ok(summaries.length >= 1);
  for (const summary of summaries) {
    assert.equal(packRegistry.resolvePackId(summary.pack_id), summary.pack_id);
    assert.equal(packRegistry.resolvePackId(null, summary.mos_id), summary.pack_id);
    assert.equal(packRegistry.getPackSummaryIfExists(summary.pack_id).pack_id, summary.pack_id);
  }
  const first = summaries[0];
  const bundle = packRegistry.getPackBundle(first.pack_id);
  assert.equal(bundle.summary.pack_id, first.pack_id);
});

test("registry: unknown packs throw on resolve and read null on probe", () => {
  assert.throws(
    () => packRegistry.resolvePackId("pack-ghost-absent"),
    (err) => err instanceof packRegistry.UnknownPackError
  );
  assert.equal(packRegistry.getPackSummaryIfExists("pack-ghost-absent"), null);
  const fallback = packRegistry.resolvePackId();
  assert.ok(packRegistry.listPackSummaries().some((s) => s.pack_id === fallback));
  assert.ok(packRegistry.listPackSummaries().some((s) => s.pack_id === packRegistry.getDefaultPackId()));
});

function fakeReq({ method = "GET", url = "/", headers = {}, body = null }) {
  const req = body === null ? Readable.from([]) : Readable.from([Buffer.from(body)]);
  req.method = method;
  req.url = url;
  req.headers = headers;
  return req;
}

function fakeRes() {
  return {
    statusCode: 0,
    headers: {},
    payload: null,
    setHeader(name, value) {
      this.headers[name.toLowerCase()] = value;
    },
    end(chunk) {
      this.payload = chunk ?? null;
    },
    json() {
      return JSON.parse(this.payload);
    },
  };
}

async function callApi(storeInstance, reqInit) {
  const res = fakeRes();
  await router.handleApiRequest(fakeReq(reqInit), res, storeInstance);
  return res;
}

test("router: health answers ok with the file store backend named", async () => {
  const s = tempStore();
  const res = await callApi(s, { url: "/api/health" });
  assert.equal(res.statusCode, 200);
  const body = res.json();
  assert.equal(body.status, "ok");
  assert.equal(body.store_backend, "json-file-store");
  assert.equal(body.version, router.VERSION);
  assert.equal(typeof body.demo_read_only, "boolean");
});

test("router: the packs list carries the discovered set and the default", async () => {
  const s = tempStore();
  const res = await callApi(s, { url: "/api/packs" });
  assert.equal(res.statusCode, 200);
  const body = res.json();
  assert.equal(body.schema, "ops-packs-list-v1");
  assert.equal(body.packs.length, packRegistry.listPackSummaries().length);
  assert.equal(body.default_pack_id, packRegistry.getDefaultPackId());
});

test("router: state writes demand an OCC precondition and then stand", async () => {
  const s = tempStore();
  const before = await callApi(s, { url: "/api/state" });
  assert.equal(before.statusCode, 200);
  const current = before.json();
  const noPrecondition = await callApi(s, {
    method: "PUT",
    url: "/api/state",
    body: JSON.stringify({ state: { items: [1] } }),
  });
  assert.equal(noPrecondition.statusCode, 428);
  assert.equal(noPrecondition.json().code, "PRECONDITION_REQUIRED");
  const written = await callApi(s, {
    method: "PUT",
    url: "/api/state",
    body: JSON.stringify({ state: { items: [1] }, base_hash: current.base_hash, actor: "operator-1" }),
  });
  assert.equal(written.statusCode, 200);
  assert.equal(written.json().version, current.version + 1);
  const conflict = await callApi(s, {
    method: "PUT",
    url: "/api/state",
    body: JSON.stringify({ state: { items: [2] }, base_hash: current.base_hash }),
  });
  assert.equal(conflict.statusCode, 409);
  assert.equal(conflict.json().staging_diff.schema, "tracker-staging-diff-v1");
});

test("router: the read-only guard refuses tokenless writes and admits the token", async () => {
  const saved = {
    readOnly: process.env.DEMO_READ_ONLY,
    token: process.env.DEMO_WRITE_TOKEN,
    nodeEnv: process.env.NODE_ENV,
  };
  process.env.DEMO_READ_ONLY = "true";
  process.env.DEMO_WRITE_TOKEN = "fixture-write-token";
  try {
    const s = tempStore();
    const current = (await callApi(s, { url: "/api/state" })).json();
    const body = JSON.stringify({ state: { items: [1] }, base_hash: current.base_hash });
    const refused = await callApi(s, { method: "PUT", url: "/api/state", body });
    assert.equal(refused.statusCode, 403);
    assert.equal(refused.json().code, "DEMO_READ_ONLY");
    const wrong = await callApi(s, {
      method: "PUT",
      url: "/api/state",
      headers: { authorization: "Bearer wrong-token-value" },
      body,
    });
    assert.equal(wrong.statusCode, 403);
    const admitted = await callApi(s, {
      method: "PUT",
      url: "/api/state",
      headers: { authorization: "Bearer fixture-write-token" },
      body,
    });
    assert.equal(admitted.statusCode, 200);
    const health = (await callApi(s, { url: "/api/health" })).json();
    assert.equal(health.demo_read_only, true);
  } finally {
    if (saved.readOnly === undefined) delete process.env.DEMO_READ_ONLY;
    else process.env.DEMO_READ_ONLY = saved.readOnly;
    if (saved.token === undefined) delete process.env.DEMO_WRITE_TOKEN;
    else process.env.DEMO_WRITE_TOKEN = saved.token;
    if (saved.nodeEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = saved.nodeEnv;
  }
});

test("router: an unknown pack is a clean error, not a crash", async () => {
  const s = tempStore();
  const res = await callApi(s, { url: "/api/health?pack_id=pack-ghost-absent" });
  assert.ok(res.statusCode >= 400 && res.statusCode < 500);
});
