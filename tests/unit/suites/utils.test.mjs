/* Unit suite: core utilities and hash routing.
 * Covers src/core/utils/csv.ts, src/core/utils/dates.ts,
 * src/core/utils/naturalCompare.ts, src/core/hash.ts, and
 * src/core/routing.ts. Fixtures are fixed literals throughout.
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { loadCore } from "../harness.mjs";

const { csv, dates, naturalCompare, hash, routing } = await loadCore();

test("csv: splitDelimitedLine splits a plain comma line and trims cells", () => {
  assert.deepEqual(csv.splitDelimitedLine("alpha, beta ,gamma", ","), ["alpha", "beta", "gamma"]);
});

test("csv: splitDelimitedLine keeps commas inside quoted cells", () => {
  assert.deepEqual(csv.splitDelimitedLine('"wrench, large",3', ","), ["wrench, large", "3"]);
});

test("csv: splitDelimitedLine unescapes doubled quotes inside quoted cells", () => {
  assert.deepEqual(csv.splitDelimitedLine('"say ""hi""",x', ","), ['say "hi"', "x"]);
});

test("csv: splitDelimitedLine splits tab lines without quote handling", () => {
  assert.deepEqual(csv.splitDelimitedLine("a\tb\t c ", "\t"), ["a", "b", "c"]);
});

test("csv: formulaGuardCell prefixes formula-leading cells and leaves plain cells", () => {
  assert.equal(csv.formulaGuardCell("=2+5"), "'=2+5");
  assert.equal(csv.formulaGuardCell("+SUM(A1)"), "'+SUM(A1)");
  assert.equal(csv.formulaGuardCell("-10"), "'-10");
  assert.equal(csv.formulaGuardCell("@handle"), "'@handle");
  assert.equal(csv.formulaGuardCell("plain text"), "plain text");
  assert.equal(csv.formulaGuardCell(""), "");
});

test("csv: csvEscape quotes cells carrying separators and doubles inner quotes", () => {
  assert.equal(csv.csvEscape("plain"), "plain");
  assert.equal(csv.csvEscape("a,b"), '"a,b"');
  assert.equal(csv.csvEscape('say "hi"'), '"say ""hi"""');
  assert.equal(csv.csvEscape("=1,2"), '"\'=1,2"');
});

test("dates: isValidIsoDate accepts real dates and rejects rollovers and shapes", () => {
  assert.equal(dates.isValidIsoDate("2026-02-28"), true);
  assert.equal(dates.isValidIsoDate("2024-02-29"), true);
  assert.equal(dates.isValidIsoDate("2026-02-29"), false);
  assert.equal(dates.isValidIsoDate("2026-13-01"), false);
  assert.equal(dates.isValidIsoDate("2026-1-05"), false);
  assert.equal(dates.isValidIsoDate("not-a-date"), false);
});

test("dates: addDaysIso crosses month and year boundaries", () => {
  assert.equal(dates.addDaysIso("2026-01-31", 1), "2026-02-01");
  assert.equal(dates.addDaysIso("2026-12-31", 1), "2027-01-01");
  assert.equal(dates.addDaysIso("2026-03-01", -1), "2026-02-28");
  assert.equal(dates.addDaysIso("2026-06-15", 0), "2026-06-15");
});

test("dates: diffDaysIso is signed and exact", () => {
  assert.equal(dates.diffDaysIso("2026-06-10", "2026-06-01"), 9);
  assert.equal(dates.diffDaysIso("2026-06-01", "2026-06-10"), -9);
  assert.equal(dates.diffDaysIso("2026-06-01", "2026-06-01"), 0);
});

test("dates: icsEscape escapes backslash, semicolon, comma, and newlines", () => {
  assert.equal(dates.icsEscape("a;b,c"), "a\\;b\\,c");
  assert.equal(dates.icsEscape("a\\b"), "a\\\\b");
  assert.equal(dates.icsEscape("one\ntwo"), "one\\ntwo");
});

test("dates: formatIcsDtStamp compacts an ISO stamp", () => {
  assert.equal(dates.formatIcsDtStamp("2026-12-20T15:00:00Z"), "20261220T150000Z");
  assert.equal(dates.formatIcsDtStamp("2026-12-20T15:00:00.250Z"), "20261220T150000Z");
});

test("naturalCompare: orders embedded numbers numerically", () => {
  assert.ok(naturalCompare.naturalCompare("item-2", "item-10") < 0);
  assert.ok(naturalCompare.naturalCompare("item-10", "item-2") > 0);
  assert.equal(naturalCompare.naturalCompare("item-2", "item-2"), 0);
});

test("naturalCompare: null and undefined sort as empty", () => {
  assert.equal(naturalCompare.naturalCompare(null, ""), 0);
  assert.equal(naturalCompare.naturalCompare(undefined, null), 0);
  assert.ok(naturalCompare.naturalCompare(null, "a") < 0);
});

test("hash: sha256Hex matches the known empty-input vector", async () => {
  assert.equal(hash.subtleAvailable(), true);
  assert.equal(
    await hash.sha256Hex(new Uint8Array([])),
    "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"
  );
});

test("hash: sha256Hex matches the known abc vector", async () => {
  assert.equal(
    await hash.sha256Hex(new TextEncoder().encode("abc")),
    "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"
  );
});

test("routing: parseHash reads view and param, defaulting to register", () => {
  assert.deepEqual(routing.parseHash(""), { view: "register", param: null });
  assert.deepEqual(routing.parseHash("#/"), { view: "register", param: null });
  assert.deepEqual(routing.parseHash("#/register"), { view: "register", param: null });
  assert.deepEqual(routing.parseHash("#/bogus-view"), { view: "register", param: null });
  // The retired Home hash lands on its re-homed standing.
  assert.deepEqual(routing.parseHash("#/home"), { view: "register", param: null });
});

test("routing: parseHash decodes an encoded param and keeps slashes in it", () => {
  assert.deepEqual(routing.parseHash("#/register/a%20b"), { view: "register", param: "a b" });
  assert.deepEqual(routing.parseHash("#/register/set/plate-1"), { view: "register", param: "set/plate-1" });
});

test("routing: retired hashes land on Register carrying their param and fold seed", () => {
  assert.deepEqual(routing.parseHash("#/inspect/ITM-9"), { view: "register", param: "ITM-9" });
  assert.deepEqual(routing.parseHash("#/plates/PLT-1"), { view: "register", param: "PLT-1" });
  assert.deepEqual(routing.parseHash("#/media/AST-1"), { view: "register", param: "AST-1" });
  assert.deepEqual(routing.foldSeedForHash("#/plates/PLT-1"), { standing: "plates", segment: "record", scan: false });
  assert.deepEqual(routing.foldSeedForHash("#/media/AST-1"), { standing: "media", segment: "record", scan: false });
  assert.deepEqual(routing.foldSeedForHash("#/inspect/ITM-9"), { standing: "items", segment: "model", scan: false });
  assert.deepEqual(routing.foldSeedForHash("#/visual/ITM-9"), { standing: "items", segment: "model", scan: false });
  assert.deepEqual(routing.foldSeedForHash("#/identify"), { standing: "items", segment: "record", scan: true });
  assert.equal(routing.foldSeedForHash("#/register"), null);
});

test("routing: the retired audit hash lands on Readiness carrying its packet seed", () => {
  assert.deepEqual(routing.parseHash("#/audit"), { view: "readiness", param: null });
  assert.equal(routing.readinessSeedForHash("#/audit"), "packet");
  assert.equal(routing.readinessSeedForHash("#/readiness"), null);
  assert.equal(routing.readinessSeedForHash("#/register"), null);
});

test("routing: the retired print-studio hash lands on the Data destination", () => {
  assert.deepEqual(routing.parseHash("#/print-studio"), { view: "io", param: null });
});

test("routing: formatHash and parseHash round-trip", () => {
  assert.equal(routing.formatHash("register"), "#/register");
  assert.equal(routing.formatHash("register", "ITM 9"), "#/register/ITM%209");
  assert.deepEqual(routing.parseHash(routing.formatHash("register", "PLT 1/2")), {
    view: "register",
    param: "PLT 1/2",
  });
});

test("routing: readCurrentRoute without a window reads register", () => {
  assert.deepEqual(routing.readCurrentRoute(), { view: "register", param: null });
});
