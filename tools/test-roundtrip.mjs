/**
 * The pack round-trip harness (rebase plan step 4): this
 * side's pack discipline ported onto GC4's layer, run against
 * the re-grounded packs of both populations.
 *
 * Per population: load the pack from its directory, verify
 * its index against the files it indexes, stage a change set
 * in the boundary's staging-diff form, exercise the two
 * refusals (an unreviewed set cannot land; a set staged
 * against a diverged base is blocked whole), then apply the
 * reviewed set, export the pack, re-import it cold, and
 * assert the identity of the carried records.
 *
 * Adapter level: the persistence contract
 * (src/core/contracts/persistence.ts) is exercised against
 * GC4's offline StorageAdapter (save / export round trip,
 * MOS-isolation refusal) and against write-path descriptors
 * (a record write to the eaf-wave-a-v1 side store stands
 * convicted; pack-layer and adapter writes pass).
 *
 * Wave A level (step 6, lane A): the waveA record writes
 * (triage decisions, custody events, turnover snapshots) land
 * through the same adapter path — put/list/delete per kind,
 * pack scoping, the records standing whole in the adapter's
 * exported snapshot bytes, and the JSON delta import/export
 * form round-tripping through the same write path. In Node
 * the offline adapter degrades to its session-memory fallback
 * (no IndexedDB), so the leg proves the write path and the
 * export form; the IndexedDB landing is the same code path in
 * the browser build.
 *
 *   node tools/test-roundtrip.mjs
 */
import { build } from "esbuild";
import { mkdtempSync, readFileSync, readdirSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const outDir = mkdtempSync(join(tmpdir(), "roundtrip-harness-"));

async function bundle(entry, name) {
  const out = join(outDir, name);
  await build({
    entryPoints: [join(ROOT, entry)],
    bundle: true, format: "esm", platform: "neutral", outfile: out, logLevel: "silent",
    define: { __BUILD_TARGET__: '"offline-file"' },
  });
  return import(pathToFileURL(out).href);
}

const rt = await bundle("src/core/contracts/roundtrip.ts", "roundtrip.mjs");
const persist = await bundle("src/core/contracts/persistence.ts", "persistence.mjs");
const storageMod = await bundle("src/adapters/offline-file/storage.ts", "storage.mjs");
const syncMod = await bundle("src/adapters/offline-file/syncAuth.ts", "syncAuth.mjs");

let failures = 0;
const check = (name, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
  if (!ok) failures += 1;
};

function loadPackDir(popDir) {
  const files = {};
  const walk = (dir) => {
    for (const name of readdirSync(dir).sort()) {
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else files[relative(popDir, p)] = new Uint8Array(readFileSync(p));
    }
  };
  walk(popDir);
  return files;
}

const NOTE = "round-trip harness staged change (step 4)";

async function runPopulation(pop, mosId) {
  console.log(`\n== population: ${pop} ==`);
  const files = loadPackDir(join(ROOT, "packs", pop));
  const fileCount = Object.keys(files).length;
  const baseHash = await rt.hashPackFiles(files);

  const indexBefore = await rt.verifyPackIndex(files);
  check(`${pop}: pack index verifies against the files it indexes`,
    indexBefore.failures.length === 0,
    `${indexBefore.checked} entries checked` +
      (indexBefore.failures.length ? "; " + indexBefore.failures.map((f) => f.detail).join("; ") : ""));

  // Stage the change set in the boundary's staging-diff form:
  // the sync adapter stages it (entries REVIEW), the harness
  // review promotes the one entry to APPLY.
  const beforeText = new TextDecoder().decode(files["manifest.json"]);
  const manifest = JSON.parse(beforeText);
  manifest.roundtrip_harness_note = NOTE;
  const afterText = JSON.stringify(manifest, null, 1) + "\n";
  const appliedFiles = { ...files, "manifest.json": new TextEncoder().encode(afterText) };
  const proposedHash = await rt.hashPackFiles(appliedFiles);
  const sync = new syncMod.OfflineManualSyncAdapter(mosId);
  const staged = sync.buildStagingDiff(
    { "manifest.json": beforeText }, { "manifest.json": afterText }, baseHash, proposedHash);
  check(`${pop}: staging adapter stages the change in eaf-staging-diff-v1 form`,
    staged.schema === "eaf-staging-diff-v1" && staged.entries.length === 1 &&
      staged.entries[0].action === "REVIEW",
    `mosId ${staged.mosId}, base ${staged.baseHash.slice(0, 12)}…`);

  let unreviewedBlocked = false;
  try {
    await rt.applyStagedChangeSet(files, staged);
  } catch (e) {
    unreviewedBlocked = e instanceof rt.UnreviewedChangeError;
  }
  check(`${pop}: an unreviewed change set cannot land`, unreviewedBlocked);

  const diverged = { ...staged, baseHash: "0".repeat(64),
    entries: staged.entries.map((e) => ({ ...e, action: "APPLY" })) };
  let divergenceBlocked = false;
  try {
    await rt.applyStagedChangeSet(files, diverged);
  } catch (e) {
    divergenceBlocked = e instanceof rt.BaseDivergenceError;
  }
  check(`${pop}: base-divergence blocking refuses a set staged on another base`,
    divergenceBlocked);

  const reviewed = { ...staged,
    entries: staged.entries.map((e) => ({ ...e, action: "APPLY" })) };
  const report = await rt.roundTripPack(files, reviewed);
  check(`${pop}: round trip asserts the identity of the carried records`,
    report.identity.failures.length === 0,
    `${report.identity.checked} identity checks over ${fileCount} pack files` +
      (report.identity.failures.length ? "; " + report.identity.failures.join("; ") : ""));
  check(`${pop}: pack index still verifies after the round trip`,
    report.indexAfter.failures.length === 0 &&
      report.indexAfter.checked === report.indexBefore.checked,
    `${report.indexAfter.checked} entries checked`);
  const reManifest = JSON.parse(new TextDecoder().decode(
    rt.importPackBytes(rt.exportPackBytes(appliedFiles))["manifest.json"]));
  check(`${pop}: the staged change stands in the re-imported pack`,
    reManifest.roundtrip_harness_note === NOTE &&
      report.proposedHash === proposedHash,
    `proposed ${proposedHash.slice(0, 12)}…`);
  return { fileCount, indexChecked: indexBefore.checked, identityChecked: report.identity.checked };
}

const totals = {};
totals.eaf = await runPopulation("eaf", "EAF-7011");
totals.motor_t = await runPopulation("motor_t", "MOTOR-T-3521-3531");

console.log("\n== adapter level: the persistence contract ==");
{
  const adapter = new storageMod.OfflineFileStorageAdapter("EAF-7011");
  const envelope = {
    mosId: "EAF-7011", baseHash: "b".repeat(64),
    updatedAt: "2026-12-20T00:00:00Z", state: { records: 1727 },
  };
  const saved = await persist.saveThroughAdapter(adapter, envelope, "records");
  const exported = await adapter.exportBytes("records");
  const decoded = exported
    ? JSON.parse(new TextDecoder().decode(exported)) : null;
  check("adapter: a snapshot saved through the StorageAdapter exports back whole",
    saved.ok && decoded?.state?.records === 1727 && decoded?.mosId === "EAF-7011",
    saved.message);
  const refused = await persist.saveThroughAdapter(adapter,
    { ...envelope, mosId: "MOTOR-T-3521-3531" }, "records");
  check("adapter: a snapshot from another MOS namespace is refused",
    refused.ok === false, refused.message);

  const sideStore = persist.checkRecordWrite({
    act: "triage decision", target: "side-store",
    storeName: "eaf-wave-a-v1", carriesRecord: true,
  });
  check("contract: a record write to the eaf-wave-a-v1 side store is a violation",
    !sideStore.ok && sideStore.violations.length === 2,
    sideStore.violations[0] ?? "");
  const relabeled = persist.checkRecordWrite({
    act: "custody loan", target: "storage-adapter",
    storeName: "eaf-wave-a-v1", carriesRecord: true,
  });
  check("contract: a side-store database is convicted under any target label",
    !relabeled.ok, relabeled.violations[0] ?? "");
  const packWrite = persist.checkRecordWrite({
    act: "decision", target: "records-pack", carriesRecord: true,
  });
  const adapterWrite = persist.checkRecordWrite({
    act: "custody loan", target: "storage-adapter",
    storeName: "eaf-adapter-storage-v1", carriesRecord: true,
  });
  const nonRecord = persist.checkRecordWrite({
    act: "bookmark", target: "side-store",
    storeName: "eaf-wave-a-v1", carriesRecord: false,
  });
  check("contract: pack-layer and adapter record writes pass; non-record writes stand outside",
    packWrite.ok && adapterWrite.ok && nonRecord.ok);
}

console.log("\n== wave A records: the persistence rewiring (step 6) ==");
{
  const wavea = await bundle("src/core/waveA/packRecords.ts", "packrecords.mjs");
  const delta = await bundle("src/core/waveA/deltaIo.ts", "deltaio.mjs");
  const pack = "harness-wavea-pack";
  const otherPack = "harness-other-pack";
  const triage = {
    id: `${pack}:ITM-00001`, packSha256: pack, itemId: "ITM-00001",
    status: "assigned", suggestedLocationId: "LOC-1", assignedLocationId: "LOC-1",
    note: "harness triage", operatorId: null, updatedAtIso: "2026-12-20T00:00:00Z",
  };
  const custody = {
    eventId: "CHK-HARNESS-1", packSha256: pack, itemId: "ITM-00002",
    kind: "checkout", fromPerson: null, toPerson: "Harness Operator",
    locationId: "LOC-1", dueBackAtIso: "2026-12-20T08:00:00Z",
    note: "harness loaner", recordedAtIso: "2026-12-20T00:00:00Z",
    resolvedByEventId: null,
  };
  const turnover = {
    snapshotId: "TRN-HARNESS-1", packSha256: pack, shiftFrom: "Outgoing RO",
    shiftTo: "Incoming RO", signedAtIso: null, itemCountSnapshot: 1727,
    openLoanerIds: ["CHK-HARNESS-1"], damagedItemIds: [],
    unlocatedCountSnapshot: 3, deltaSummaryNote: "harness turnover",
    createdAtIso: "2026-12-20T00:00:00Z",
  };
  await wavea.putTriageDecision(triage);
  await wavea.putCustodyEvent(custody);
  await wavea.putTurnoverSnapshot(turnover);
  const [tList, cList, sList, otherList] = await Promise.all([
    wavea.listTriageDecisions(pack),
    wavea.listCustodyEvents(pack),
    wavea.listTurnoverSnapshots(pack),
    wavea.listTriageDecisions(otherPack),
  ]);
  check("wavea: triage, custody, and turnover writes read back through the pack layer",
    tList.length === 1 && tList[0].status === "assigned" &&
      cList.length === 1 && cList[0].kind === "checkout" &&
      sList.length === 1 && sList[0].itemCountSnapshot === 1727,
    `triage ${tList.length}, custody ${cList.length}, turnover ${sList.length}`);
  check("wavea: records stay scoped to their pack",
    otherList.length === 0, `other pack holds ${otherList.length}`);

  const adapter = wavea.waveARecordsAdapter();
  const bytes = await adapter.exportBytes(`wave-a-records:${pack}`);
  const envelope = bytes ? JSON.parse(new TextDecoder().decode(bytes)) : null;
  check("wavea: the records stand whole in the adapter's exported snapshot",
    envelope?.mosId === adapter.mosId && envelope?.baseHash === pack &&
      envelope?.state?.triageDecisions?.[0]?.id === triage.id &&
      envelope?.state?.custodyEvents?.[0]?.eventId === custody.eventId &&
      envelope?.state?.turnoverSnapshots?.[0]?.snapshotId === turnover.snapshotId,
    `adapter ${adapter.backendLabel}`);

  await wavea.deleteTriageDecision(triage.id);
  const afterDelete = await wavea.listTriageDecisions(pack);
  check("wavea: a triage delete lands through the same path",
    afterDelete.length === 0, `${afterDelete.length} remaining`);

  const bundleJson = JSON.stringify({
    schema: "eaf-wave-a-deltas-v1", exportedAtIso: "2026-12-20T00:00:00Z",
    packSha256: otherPack,
    triageDecisions: [{ ...triage, id: `${otherPack}:ITM-00009`, packSha256: otherPack, itemId: "ITM-00009" }],
    custodyEvents: [{ ...custody, eventId: "CHK-HARNESS-2", packSha256: otherPack }],
    turnoverSnapshots: [],
  });
  const imported = await delta.importWaveADeltasJson(bundleJson);
  const exportedBack = JSON.parse(await delta.exportWaveADeltasJson(otherPack));
  check("wavea: the JSON delta import/export form round-trips through the adapter path",
    imported.imported === 2 &&
      exportedBack.triageDecisions.length === 1 &&
      exportedBack.triageDecisions[0].itemId === "ITM-00009" &&
      exportedBack.custodyEvents.length === 1 &&
      exportedBack.custodyEvents[0].eventId === "CHK-HARNESS-2",
    `imported ${imported.imported}`);
}

console.log(
  `\nsummary: eaf ${totals.eaf.identityChecked} identity checks / ` +
  `${totals.eaf.indexChecked} index entries; motor_t ` +
  `${totals.motor_t.identityChecked} identity checks / ` +
  `${totals.motor_t.indexChecked} index entries`);
console.log(failures ? `${failures} FAILURES` : "ALL PASS");
process.exit(failures ? 1 : 0);
