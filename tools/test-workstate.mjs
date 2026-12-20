/**
 * Adapter-level tests for the working-state composite
 * (src/core/workstate.ts): member selection by probed
 * availability, fallback on a member failing at open, the
 * selection evidence, and save/load delegation to the selected
 * member only. The real OPFS member is exercised against an
 * in-memory OPFS stub and against a getDirectory that throws
 * the SecurityError the file:// probe recorded.
 *
 *   node tools/test-workstate.mjs
 */
import { build } from "esbuild";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const out = join(mkdtempSync(join(tmpdir(), "workstate-test-")), "workstate.mjs");
await build({
  entryPoints: [join(HERE, "..", "src", "core", "workstate.ts")],
  bundle: true, format: "esm", platform: "neutral", outfile: out, logLevel: "silent",
});
writeFileSync(out + ".marker", "");
const ws = await import(pathToFileURL(out).href);
const { CompositeWorkingState, OpfsMember, MemoryMember } = ws;

let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
  if (!ok) failures += 1;
};

const sentinel = {
  packId: "pack-A", parentPackId: null, lineage: ["pack-A"], exporter: "test",
  exportedAt: "2026-01-01T00:00:00Z", population: "eaf",
  lastExportPackId: null, lastExportAt: null, dirty: false,
};
const state = { dbBytes: new Uint8Array([1, 2, 3, 4]), sentinel };

function fakeMember(name, behavior) {
  const store = {
    form: `fake ${name}`,
    saved: null,
    async save(s) { this.saved = s; },
    async load() { return this.saved; },
  };
  return {
    name,
    store,
    async open() {
      if (behavior === "throw") throw new Error(`${name} substrate absent`);
      if (behavior === "fail-open") throw new DOMException("denied", "SecurityError");
      return store;
    },
  };
}

/* 1. The first member that opens serves; later members are
 * never probed. */
{
  const a = fakeMember("first", "ok");
  const b = fakeMember("second", "ok");
  const composite = await new CompositeWorkingState([a, b]).open();
  check("selection: first opening member serves",
    composite.selection.selected === "first" &&
    composite.selection.attempts.length === 1,
    JSON.stringify(composite.selection));
  await composite.save(state);
  const loaded = await composite.load();
  check("delegation: save/load reach the selected member only",
    a.store.saved === state && b.store.saved === null &&
    loaded?.sentinel.packId === "pack-A");
}

/* 2. A member failing at open falls to the next member; the
 * failure and its reason stand in the evidence. */
{
  const a = fakeMember("opfs-like", "fail-open");
  const b = fakeMember("floor", "ok");
  const composite = await new CompositeWorkingState([a, b]).open();
  const attempts = composite.selection.attempts;
  check("fallback: a member failing at open falls to the next member",
    composite.selection.selected === "floor" && attempts.length === 2 &&
    attempts[0].ok === false && attempts[0].reason.includes("SecurityError"),
    JSON.stringify(attempts));
  check("form: the composite's form names the selection and the decline",
    composite.form.includes("floor") && composite.form.includes("declined"),
    composite.form);
}

/* 3. The real OPFS member against an in-memory OPFS: it opens,
 * serves, and round-trips the state. */
function fakeOpfsRoot() {
  const makeDir = () => {
    const files = new Map();
    const subdirs = new Map();
    return {
      async getDirectoryHandle(name, options) {
        if (!subdirs.has(name)) {
          if (!options?.create) throw new DOMException("missing", "NotFoundError");
          subdirs.set(name, makeDir());
        }
        return subdirs.get(name);
      },
      async getFileHandle(name, options) {
        if (!files.has(name)) {
          if (!options?.create) throw new DOMException("missing", "NotFoundError");
          files.set(name, { data: new Uint8Array(0) });
        }
        const record = files.get(name);
        return {
          async getFile() {
            return {
              arrayBuffer: async () => record.data.slice().buffer,
              text: async () => new TextDecoder().decode(record.data),
            };
          },
          async createWritable() {
            let staged = null;
            return {
              async write(data) {
                staged = typeof data === "string"
                  ? new TextEncoder().encode(data) : data;
              },
              async close() { if (staged) record.data = staged; },
            };
          },
        };
      },
    };
  };
  return makeDir();
}
const setNavigator = (value) =>
  Object.defineProperty(globalThis, "navigator",
    { value, configurable: true, writable: true });
{
  const root = fakeOpfsRoot();
  setNavigator({ storage: { getDirectory: async () => root } });
  const composite = await new CompositeWorkingState(
    [new OpfsMember(), new MemoryMember()]).open();
  check("opfs member: opens against a working OPFS and serves",
    composite.selection.selected === "opfs", JSON.stringify(composite.selection));
  await composite.save(state);
  const loaded = await composite.load();
  check("opfs member: state round-trips (bytes and sentinel)",
    loaded !== null && loaded.dbBytes.length === 4 &&
    loaded.dbBytes[3] === 4 && loaded.sentinel.packId === "pack-A");
}

/* 4. The real OPFS member where getDirectory throws the
 * SecurityError the file:// probe recorded: the composite
 * selects the floor, for that stated reason. */
{
  setNavigator({
    storage: {
      getDirectory: async () => {
        throw new DOMException("OPFS is not available", "SecurityError");
      },
    },
  });
  const composite = await new CompositeWorkingState(
    [new OpfsMember(), new MemoryMember()]).open();
  const first = composite.selection.attempts[0];
  check("opfs member: a SecurityError at open falls to the next member",
    composite.selection.selected === "memory" && first.ok === false &&
    first.reason.includes("SecurityError"),
    JSON.stringify(composite.selection));
  await composite.save(state);
  check("floor serves after the decline, with identical semantics",
    (await composite.load())?.sentinel.packId === "pack-A");
}

/* 5. The default member list in this (non-browser) environment:
 * OPFS and IndexedDB decline on absence, memory serves. */
{
  setNavigator(undefined);
  const composite = await ws.openWorkingState();
  check("default members: absence declines in order, memory serves",
    composite.selection.selected === "memory" &&
    composite.selection.attempts.length === 3 &&
    composite.selection.attempts.slice(0, 2).every((a) => !a.ok),
    JSON.stringify(composite.selection.attempts.map((a) => a.member)));
}

console.log(failures ? `${failures} FAILURES` : "ALL PASS");
process.exit(failures ? 1 : 0);
