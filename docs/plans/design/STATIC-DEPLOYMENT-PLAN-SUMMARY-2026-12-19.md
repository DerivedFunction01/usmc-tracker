# Static Deployment: Plan Summary and Build Record

The plan stands as a package document: `docs/STATIC-DEPLOYMENT.md`
in the tracker repo (commit `0d33f08`), carried in the handoff
package. This file is the build record: the sequence as priced,
each step's gate, and the results as executed.

## Decisions the plan records

- **Route: download-and-open.** One self-contained HTML file
  opened from disk in Edge or Chrome. No hosting anywhere;
  SharePoint is a place zips are downloaded from, never a host
  (its strict browser file handling serves HTML as downloads in
  any case). The file:// constraints are stated from verified
  behavior: opaque origin, module scripts and sibling fetch
  blocked, classic scripts and SubtleCrypto available, service
  workers unavailable.
- **Build form: compiled bundle.** Modular React + TypeScript
  source in `flavors/static/src/` (one behavior per module,
  adapters at the environment seams), compiled by esbuild into
  the single-file artifact. Measured artifact: 1,184,932 bytes,
  framework and libraries included, zero fetchable external
  references by content scan.
- **Two pack classes.** Asset pack (content-addressed payloads,
  stored not deflated; EAF 2,384,886 bytes, Motor Transport 398)
  and records pack (the tracker's own SQLite database plus a
  manifest with pack id, parent, lineage, exporter, counts;
  deflated; EAF 231,282 bytes, Motor Transport 20,814). Export
  is records-only (about 232 KB after a working session) plus an
  asset-delta pack for in-session payloads only (2,241 bytes for
  one attached photograph). Divergence between copies is
  detectable at import from lineage, never merged silently.
- **Storage, reconciled to the browser storage research.**
  Rules R1 to R14 stand verbatim in the plan. The built records
  form is the R3 fallback: the database as a blob in IndexedDB,
  opened in memory by SQLite WASM, written back at save points
  (import, a mutating act's close, export), with the lineage
  sentinel beside it and a storage-status surface rendering the
  detection sequence at every open. SAHPool is not adopted; the
  adapter seam is where it lands if the settling test ever
  proves it on a target browser.
- **Dependencies.** sql.js (SQLite WASM, MIT; the WASM binary
  is 688,280 bytes and the artifact's dominant term), fflate
  (MIT), React (MIT), lucide-react (ISC, tree-shaken). DuckDB
  WASM rejected: tens of megabytes against a 1,727-row register,
  no named surface needs it; the door is left open in the plan.
- **JavaScript translation.** Built in this pass: the SQLite
  store, zip I/O, SHA-256, the pack builders, canvas rendition
  production, the import-time validator subset. Staying Python
  this pass, as named later steps in the plan's table: the
  derivations (materialized at bundle build into
  `served_derivations`), the CSV register importer (the builders
  read the Python-built base database), the full validator, the
  XLSX workbook flavor.

## Build sequence and gates, as executed

1. **Settling test.** The probe ships as
   `flavors/static/tools/file-origin-probe.html`. Partial result
   from this side (Chromium 156 headless, Linux, unmanaged
   profile; steps T1 and T2): IndexedDB writes on file:// and
   survives a full browser restart (previous reads sentinel-A at
   T2); localStorage writes but does not survive; OPFS errors
   (SecurityError) and Cache Storage errors on file://;
   crossOriginIsolated is false and SharedArrayBuffer undefined;
   persist() returns false and stays false; estimate() reports
   real usage (1,602 then 2,341 bytes) beside a synthetic quota
   of about 1 GiB, which no surface shows as headroom. The
   remaining steps (T3 to T8, the SAHPool sub-probe, the Edge
   leg) run on the target machine class; no design statement
   depends on them. Gate: results recorded; the records form
   follows R3. **Passed as far as this side can run it.**
2. **Bundle builders.** `tools/prep.py` (Python prep) plus
   `tools/build-packs.mjs` produce both pack classes for both
   populations. Gate: `tools/compare_packs.py` compares the JS
   packs against the Python-built base table by table (canonical
   row hashes): all 31 shared tables identical on both
   populations; the only differences are the tables the builder
   adds (`served_derivations`, `pack_lineage`,
   `sqlite_sequence`); manifest counts match the register
   counts (1727/71/49/50 and 80/2/10/0). **Passed.**
3. **The static app.** Gate: `npm run check` (tsc --noEmit,
   ESLint, build) clean; artifact content scan clean (zero
   fetchable external references; the only URL strings in the
   bundle are XML namespace identifiers and two inert library
   documentation strings); the artifact opens from file:// with
   no server and runs (storage form observed: IndexedDB;
   persisted() false; usage measured). **Passed.**
4. **The round trip.** `tools/roundtrip.mjs` drives the artifact
   in headless Chromium over the DevTools protocol, two separate
   browser processes per population. Gate: the six proof points
   (below). **Passed on both populations.** One harness note:
   the headless shell's `--virtual-time-budget` mode stalls on
   the app's real async storage work, so the harness polls over
   CDP in real time; the stall is a property of that test mode,
   not of the artifact (the same flows complete in about 3
   seconds of real time).
5. **Package integration.** The package builder gains the app
   area (the app bundle zip plus starter packs for both
   populations, built at packaging time); verify.py gains the
   static checks. Gate: full repo suite (149 tests OK) and the
   cold rebuild from the extracted package: **18/18 checks PASS**,
   including the app bundle scan and both starter-pack manifest
   verifications. Package: 204 files; zip 6,245.5 KiB.

## The six proof points, with evidence

1. **Open from disk, no network, no hosting; it runs.** Both
   round-trip phases open the artifact from file:// in a fresh
   headless Chromium process with no server; the app renders and
   its API answers. Content scan: zero fetchable external
   references.
2. **Packs upload through pickers; integrity verified; the
   database opens in-browser.** The harness hands pack bytes to
   the app's own import paths (the code the pickers call): EAF
   records pack imports with its database hash verified against
   the manifest (1,727 items, pack 6a9bc7eb03ea…); 10 payloads
   wanted, then the asset pack imports with every payload
   hash-verified (10 cached, 0 skipped); 0 missing after. Motor
   Transport likewise (80 items).
3. **Core surfaces render on both populations.** Served
   derivations read in-browser (EAF shortfall computed_total
   50); the plate surface resolves PLT-DCP's image from the
   cached asset set on EAF (Motor Transport holds no plate
   payload, and the check passes on the honest absence); the
   surfaces stand in aggregate and singular forms over the
   imported data (hold board, register, place with its
   no-location tray, plates, sessions, identify).
4. **One lifecycle act in-app.** A count session opens on a
   location scope (EAF: LOC-006, 14 lines generated at opening;
   Motor Transport: 20 lines), lines are counted, a variance
   adjustment is recorded where the register states an expected
   quantity (EAF: 1; the Motor Transport sources state no
   on-hand quantities, so its close records counted quantities
   and an unexpected line instead, which the harness asserts as
   such), the session closes, and a photograph attaches as an
   original plus a canvas-produced display rendition.
5. **Export: records only, plus the delta.** The exported
   records pack scans to exactly two entries (tracker.db,
   records-manifest.json): no asset payload inside. The
   asset-delta pack carries exactly the new photograph's two
   payloads (2,241 bytes). The asset pack is never re-exported.
6. **Fresh browser state: the act stands.** A second browser
   process imports the exported records pack; its lineage names
   the starter pack as parent (7c8da39abd03… descends from
   6a9bc7eb03ea… on EAF); the original asset pack and the delta
   pack supply the payloads; the closed session, its adjustment,
   the unexpected line, and the photograph's asset record all
   stand; the sentinel in the fresh state names the exported
   pack; no required payload is missing. **The round trip
   closes on both populations.**

## Scanner state

Type checking and lint are wired as the flavor's gate
(`npm run check` in `flavors/static/`, named in its README as
standing alongside the repo suite). The authored-text rules
were applied to the new documents as written (no em dashes, no
attributions, present tense; verified by scan of the new
files). The denylist environment variable is not provisioned
in this shell (`STARTER_DENYLIST_FILE` unset, and the repo
carries no denylist file), so the denylist leg runs when the
standing provisioning is present; the frontend tree is in
scope for that census by the plan's statement, and no content
in the tree was written against an unprovisioned list.
Generated output (dist/, packs/, node_modules/) is gitignored
and covered by the artifact content scan instead of the source
scanners, as the plan states.

## Remaining, priced by the plan

- The settling test's remaining steps on the target browsers
  (Edge leg, T3 to T8, SAHPool sub-probe): operator-run on the
  target machine class with the shipped probe; no build step
  waits on it, because the built form is the fallback the test
  would select on failure.
- Translation of the derivations and the CSV importer into the
  JavaScript builders: named later steps in the plan's
  translation table; until then the builders' prep is Python
  and the comparison gate binds every pack build.
- The in-browser 3D viewer check from the smoke test remains
  open on its own record and is untouched by this form.
