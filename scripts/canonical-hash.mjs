/* The canonical JSON form and state hash for the seed script,
 * restated to the semantics owned by src/core/hash.ts (canonicalJson):
 * object keys sorted recursively, undefined-valued object entries
 * dropped, arrays in order, Date values as their ISO string,
 * primitives in their JSON.stringify form. The seed cannot import
 * the client module, so the form stands here as a string serializer
 * and is pinned to the owner's form by the fixture-parity suite
 * (tests/unit/suites/canonical-hash.test.mjs over
 * tests/unit/fixtures/canonical-hash-cases.json). */
import { createHash } from "node:crypto";

export function canonicalJson(value) {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value) ?? "null";
  }
  if (value instanceof Date) {
    return JSON.stringify(value.toISOString());
  }
  if (Array.isArray(value)) {
    return "[" + value.map((item) => canonicalJson(item)).join(",") + "]";
  }
  const keys = Object.keys(value)
    .filter((k) => value[k] !== undefined)
    .sort();
  return "{" + keys.map((k) => JSON.stringify(k) + ":" + canonicalJson(value[k])).join(",") + "}";
}

export function hashState(obj) {
  const hex = createHash("sha256").update(canonicalJson(obj)).digest("hex").slice(0, 16);
  return { baseHash: `sha256:${hex}`, etag: `"${hex}"` };
}
