/* Unit tests for src/core/domain/governance/recordGovernance.ts (CAND-FR-04, CAND-FR-05)
 * and src/core/domain/governance/workflowContracts.ts (CP-18/IO-14/IO-15, CP-19/IO-18, CP-24, CP-32)
 * and src/core/domain/governance/countContracts.ts (C9/OH-07: the variance machine) */
import { build } from "esbuild";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const tmpDir = mkdtempSync(join(tmpdir(), "record-gov-test-"));
const outGov = join(tmpDir, "recordGovernance.mjs");
const outWf = join(tmpDir, "workflowContracts.mjs");
const outCc = join(tmpDir, "countContracts.mjs");

try {
  await build({
    entryPoints: [join(HERE, "..", "src", "core", "domain", "governance", "recordGovernance.ts")],
    bundle: true,
    format: "esm",
    platform: "neutral",
    outfile: outGov,
    logLevel: "silent",
  });
  await build({
    entryPoints: [join(HERE, "..", "src", "core", "domain", "governance", "workflowContracts.ts")],
    bundle: true,
    format: "esm",
    platform: "neutral",
    outfile: outWf,
    logLevel: "silent",
  });
  await build({
    entryPoints: [join(HERE, "..", "src", "core", "domain", "governance", "countContracts.ts")],
    bundle: true,
    format: "esm",
    platform: "neutral",
    outfile: outCc,
    logLevel: "silent",
  });
  writeFileSync(outGov + ".marker", "");

  const gov = await import(pathToFileURL(outGov).href);
  const wf = await import(pathToFileURL(outWf).href);
  const cc = await import(pathToFileURL(outCc).href);
  const { buildCountLineAct, classifyVariance, DEFAULT_COUNT_POLICY } = cc;
  const {
    GENESIS_HASH,
    deepFreeze,
    createCustodyEvent,
    applyCustodyOverride,
    verifyCustodyChain,
    reopenClosedRecord,
    appendAmendment,
    verifyAmendmentChain,
  } = gov;
  const {
    resolveAuthorshipIdentity,
    buildCustodyEventRecord,
    buildLifecycleActRecord,
    buildBrokenToolReport,
    buildLocationMovementRecord,
    buildQueueResolutionAct,
    buildDowntimePeriodRecord,
    buildDowntimeRegisterLine,
    buildDowntimeBackfitProposal,
    decideDowntimeBackfitProposal,
    deriveDowntimeReconciliation,
    buildDowntimeClosing,
  } = wf;

  let failures = 0;
  const check = (name, ok, detail = "") => {
    console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ": " + detail : ""}`);
    if (!ok) failures += 1;
  };
  const throwsWith = (name, fn, substr) => {
    try {
      fn();
      check(name, false, "expected error was not thrown");
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      check(name, msg.includes(substr), msg);
    }
  };
  const isMutationBlocked = (fn) => {
    try {
      fn();
      return false;
    } catch (err) {
      return err instanceof TypeError;
    }
  };

  // 1. deepFreeze tests
  const nested = { a: 1, b: { c: [1, 2, { d: "x" }] } };
  deepFreeze(nested);
  check(
    "deepFreeze blocks nested object mutation",
    isMutationBlocked(() => {
      nested.b.c[2].d = "mutated";
    })
  );
  check(
    "deepFreeze blocks nested array push",
    isMutationBlocked(() => {
      nested.b.c.push(99);
    })
  );
  const cyclic = { name: "root" };
  cyclic.self = cyclic;
  deepFreeze(cyclic);
  check(
    "deepFreeze handles cyclic references",
    Object.isFrozen(cyclic) && Object.isFrozen(cyclic.self)
  );

  // 2. CAND-FR-04 custody override + audit fields + hash-chain integrity
  const ev1 = createCustodyEvent({
    eventId: "ev-1",
    recordId: "REC-1042",
    action: "check_out",
    actor: "Operator B",
    actorRole: "technician",
    holder: "Section Lead A",
    timestamp: "2026-12-20T12:00:00Z",
    prevHash: GENESIS_HASH,
  });
  const checkedOut = {
    recordId: "REC-1042",
    status: "checked_out",
    currentHolder: "Section Lead A",
    events: [ev1],
  };

  throwsWith(
    "override requires reasonNote",
    () =>
      applyCustodyOverride(checkedOut, {
        actor: "Sup C",
        actorRole: "supervisor",
        reasonCode: "SHIFT_TURNOVER",
        reasonNote: "   ",
      }),
    "reasonNote"
  );
  throwsWith(
    "override requires actor",
    () =>
      applyCustodyOverride(checkedOut, {
        actor: "",
        actorRole: "supervisor",
        reasonCode: "SHIFT_TURNOVER",
        reasonNote: "Handover verified",
      }),
    "actor"
  );
  throwsWith(
    "override requires actorRole",
    () =>
      applyCustodyOverride(checkedOut, {
        actor: "Sup C",
        actorRole: "  ",
        reasonCode: "SHIFT_TURNOVER",
        reasonNote: "Handover verified",
      }),
    "actorRole"
  );

  const overridden = applyCustodyOverride(checkedOut, {
    actor: "Sup C",
    actorRole: "supervisor",
    reasonCode: "SHIFT_TURNOVER",
    reasonNote: "Confirmed item physically in crib during turnover",
    timestamp: "2026-12-22T18:00:00Z",
    eventId: "ev-2",
  });
  check(
    "override sets status available",
    overridden.status === "available" && overridden.currentHolder === null
  );
  check(
    "override preserves prior custody history",
    overridden.events.length === 2 && overridden.events[0].eventId === "ev-1"
  );
  check(
    "override populates full audit fields",
    overridden.events[1].action === "override_check_in" &&
      overridden.events[1].previousHolder === "Section Lead A" &&
      overridden.events[1].actorRole === "supervisor" &&
      overridden.events[1].eventId === "ev-2" &&
      overridden.events[1].timestamp === "2026-12-22T18:00:00Z" &&
      overridden.events[1].prevHash === ev1.entryHash &&
      overridden.events[1].entryHash.length === 64
  );
  check(
    "override result is deeply frozen",
    isMutationBlocked(() => {
      overridden.events.push(ev1);
    }) &&
      isMutationBlocked(() => {
        overridden.events[1].reasonNote = "tampered";
      })
  );
  const custodyCheck = verifyCustodyChain(overridden.events);
  check("verifyCustodyChain passes on valid chain", custodyCheck.ok && custodyCheck.checkedCount === 2);

  // Tamper detection for custody chain
  const tamperedCustody = overridden.events.map((e, i) =>
    i === 1 ? { ...e, reasonNote: "Silent edit" } : e
  );
  const tamperedCustodyCheck = verifyCustodyChain(tamperedCustody);
  check(
    "verifyCustodyChain detects content tamper",
    !tamperedCustodyCheck.ok && tamperedCustodyCheck.brokenAtIndex === 1
  );
  const brokenLinkCustody = overridden.events.map((e, i) =>
    i === 1 ? { ...e, prevHash: "f".repeat(64) } : e
  );
  const brokenLinkCheck = verifyCustodyChain(brokenLinkCustody);
  check(
    "verifyCustodyChain detects broken prevHash link",
    !brokenLinkCheck.ok && brokenLinkCheck.brokenAtIndex === 1
  );
  throwsWith(
    "cannot override already available record",
    () =>
      applyCustodyOverride(overridden, {
        actor: "Sup C",
        actorRole: "supervisor",
        reasonCode: "SHIFT_TURNOVER",
        reasonNote: "Duplicate",
      }),
    "not currently checked out"
  );

  // 3. CAND-FR-05 reopen & amend + deep immutability + hash-chain integrity
  const closedRec = {
    recordId: "WP-308",
    status: "closed",
    current: {
      title: "Brake line inspection",
      qty: 4,
      notes: "Closed on initial pass",
      meta: { tags: ["brake", "hydraulic"], checks: { torque: 42 } },
    },
    originalClosedSnapshot: null,
    closedAt: "2026-12-21T15:00:00Z",
    amendments: [],
  };
  throwsWith(
    "reopen requires reason",
    () => reopenClosedRecord(closedRec, { actor: "QA D", actorRole: "qa_inspector", reason: "" }),
    "reason"
  );
  throwsWith(
    "reopen requires actorRole",
    () => reopenClosedRecord(closedRec, { actor: "QA D", actorRole: "", reason: "Recount" }),
    "actorRole"
  );
  const reopened = reopenClosedRecord(closedRec, {
    actor: "QA D",
    actorRole: "qa_inspector",
    reason: "Quantity recount identified one additional clamp",
    timestamp: "2026-12-22T18:10:00Z",
    eventId: "reopen-1",
  });
  check(
    "reopen sets status reopened and freezes nested snapshot",
    reopened.status === "reopened" &&
      reopened.originalClosedSnapshot.qty === 4 &&
      isMutationBlocked(() => {
        reopened.originalClosedSnapshot.meta.tags.push("mutated");
      }) &&
      isMutationBlocked(() => {
        reopened.originalClosedSnapshot.meta.checks.torque = 999;
      })
  );
  check(
    "reopen entry carries full audit fields and GENESIS prevHash",
    reopened.amendments[0].action === "reopen" &&
      reopened.amendments[0].actorRole === "qa_inspector" &&
      reopened.amendments[0].eventId === "reopen-1" &&
      reopened.amendments[0].prevHash === GENESIS_HASH
  );

  // Caller mutation after reopen must not affect frozen snapshot
  closedRec.current.meta.tags.push("caller-mutated");
  check(
    "caller mutation does not leak into originalClosedSnapshot",
    reopened.originalClosedSnapshot.meta.tags.length === 2
  );

  throwsWith(
    "amend requires non-empty changes",
    () =>
      appendAmendment(reopened, {
        actor: "QA D",
        actorRole: "qa_inspector",
        reason: "No-op",
        changes: {},
      }),
    "changes"
  );
  const amendChanges = {
    qty: 5,
    notes: "Amended after blind recount",
    meta: { tags: ["brake", "recounted"], checks: { torque: 45 } },
  };
  const amended = appendAmendment(reopened, {
    actor: "QA D",
    actorRole: "qa_inspector",
    reason: "Corrected verified clamp count",
    changes: amendChanges,
    timestamp: "2026-12-22T18:12:00Z",
    eventId: "amend-1",
  });
  amendChanges.meta.tags.push("late-caller-edit");
  check(
    "amend updates current record without leaking caller mutation",
    amended.current.qty === 5 && amended.current.meta.tags.length === 2
  );
  check(
    "amend leaves originalClosedSnapshot intact",
    amended.originalClosedSnapshot.qty === 4 && amended.originalClosedSnapshot.meta.checks.torque === 42
  );
  check(
    "amend entry is deeply frozen",
    isMutationBlocked(() => {
      amended.amendments[1].changes.meta.checks.torque = 0;
    })
  );
  check(
    "amend appends linked hash-chain entry",
    amended.amendments.length === 2 &&
      amended.amendments[1].action === "amend" &&
      amended.amendments[1].prevHash === reopened.amendments[0].entryHash
  );
  const amendChainCheck = verifyAmendmentChain(amended.amendments);
  check(
    "verifyAmendmentChain passes on valid chain",
    amendChainCheck.ok && amendChainCheck.checkedCount === 2
  );
  const tamperedAmend = amended.amendments.map((entry, idx) =>
    idx === 0 ? { ...entry, actorRole: "forged_admin" } : entry
  );
  const tamperedAmendCheck = verifyAmendmentChain(tamperedAmend);
  check(
    "verifyAmendmentChain detects tamper at index 0",
    !tamperedAmendCheck.ok && tamperedAmendCheck.brokenAtIndex === 0
  );

  // 4. WS-2/WS-4 workflowContracts tests (CP-18, CP-19, CP-24, CP-32)
  const id = resolveAuthorshipIdentity("  Sgt. Miller ", " tool_room_lead ");
  check("CP-32 resolveAuthorshipIdentity trims values", id.actor === "Sgt. Miller" && id.actorRole === "tool_room_lead");
  throwsWith(
    "CP-32 resolveAuthorshipIdentity rejects blank role",
    () => resolveAuthorshipIdentity("Sgt. Miller", "  "),
    "actorRole"
  );
  throwsWith(
    "CP-19 loan requires directingAuthority",
    () =>
      buildCustodyEventRecord({
        eventId: "c-1",
        packSha256: "abc123",
        itemId: "ITM-1",
        kind: "loan",
        toPerson: "Section B",
      }),
    "directingAuthority"
  );
  const loanRec = buildCustodyEventRecord({
    eventId: "c-2",
    packSha256: "abc123",
    itemId: "ITM-1",
    kind: "loan",
    toPerson: "Section B",
    directingAuthority: "OPS-DIR-04",
    recordsTravel: true,
    recordedAtIso: "2026-12-22T10:00:00Z",
    dueBackAtIso: "2026-12-23T10:00:00Z",
  });
  check(
    "CP-19 loan records authority, travel, and dueBackAtIso",
    loanRec.directingAuthority === "OPS-DIR-04" && loanRec.recordsTravel === true && Object.isFrozen(loanRec)
  );
  throwsWith(
    "CP-19 rejects dueBackAtIso before recordedAtIso",
    () =>
      buildCustodyEventRecord({
        eventId: "c-3",
        packSha256: "abc123",
        itemId: "ITM-1",
        kind: "loan",
        directingAuthority: "OPS-DIR-04",
        recordedAtIso: "2026-12-22T10:00:00Z",
        dueBackAtIso: "2026-12-21T10:00:00Z",
      }),
    "dueBackAtIso"
  );
  throwsWith(
    "CP-18 cannibalization requires targetItemId",
    () =>
      buildLifecycleActRecord({
        actId: "la-1",
        packSha256: "abc123",
        itemId: "ITM-1",
        kind: "cannibalization",
        author: "Sgt. Miller",
        note: "Removed valve",
      }),
    "targetItemId"
  );
  const calClose = buildLifecycleActRecord({
    actId: "la-2",
    packSha256: "abc123",
    itemId: "ITM-2",
    kind: "calibration_close",
    author: "Cal Lab",
    note: "Verified against standard",
    calibrationDueIso: "2027-06-30T00:00:00Z",
    fodCount: 0,
  });
  check("CP-18 calibration_close builds frozen record", calClose.kind === "calibration_close" && Object.isFrozen(calClose));
  throwsWith(
    "CP-18 broken tool report requires linkedMtrId when missingPieces true",
    () =>
      buildBrokenToolReport({
        btrId: "btr-1",
        packSha256: "abc123",
        itemId: "ITM-3",
        reportedBy: "Tech A",
        conditionSummary: "Cracked jaw, tip missing",
        missingPieces: true,
        retentionUntil: "2029-12-22T00:00:00Z",
      }),
    "linkedMtrId"
  );
  throwsWith(
    "CP-24 location movement rejects no-op same location",
    () =>
      buildLocationMovementRecord({
        movementId: "mv-1",
        packSha256: "abc123",
        itemId: "ITM-4",
        fromLocationId: "LOC-A",
        toLocationId: "LOC-A",
        author: "Tech A",
        reason: "No-op",
      }),
    "matches fromLocationId"
  );
  const mv = buildLocationMovementRecord({
    movementId: "mv-2",
    packSha256: "abc123",
    itemId: "ITM-4",
    fromLocationId: "LOC-A",
    toLocationId: "LOC-B",
    author: "Tech A",
    reason: "Shelf consolidation",
  });
  check("CP-24 location movement creates frozen record", mv.toLocationId === "LOC-B" && Object.isFrozen(mv));
  throwsWith(
    "CB-SF7 queue resolution rejects empty settled value",
    () =>
      buildQueueResolutionAct({
        resolutionId: "qr-1",
        packSha256: "abc123",
        itemId: "ITM-4",
        queue: "location",
        settledValue: "  ",
        settledBy: "Clerk",
      }),
    "settledValue is required"
  );
  throwsWith(
    "CB-SF7 queue resolution rejects unknown queue",
    () =>
      buildQueueResolutionAct({
        resolutionId: "qr-2",
        packSha256: "abc123",
        itemId: "ITM-4",
        queue: "other",
        settledValue: "LOC-A",
        settledBy: "Clerk",
      }),
    "queue must be nomenclature or location"
  );
  const qr = buildQueueResolutionAct({
    resolutionId: "qr-3",
    packSha256: "abc123",
    itemId: "ITM-4",
    queue: "nomenclature",
    settledValue: "WRENCH, TORQUE",
    settledBy: "Clerk",
    note: "verified against the plate",
  });
  check(
    "CB-SF7 queue resolution creates frozen record",
    qr.settledValue === "WRENCH, TORQUE" && qr.queue === "nomenclature" && Object.isFrozen(qr)
  );

  const actDraft = (over) => ({
    actId: "cla-1",
    sessionId: "CS-1",
    itemId: "ITM-9",
    actor: "Counter A",
    sessionCounter: "Counter A",
    idempotencyKey: "k-1",
    actedOn: "2026-12-24",
    ...over,
  });
  throwsWith(
    "C9 count act refuses an act the line state does not admit",
    () => buildCountLineAct(actDraft({ kind: "approve", currentState: "counted", actor: "Reviewer B" })),
    "does not stand on a line in state counted"
  );
  throwsWith(
    "C9 count act refuses the counter reviewing their own count",
    () => buildCountLineAct(actDraft({ kind: "approve", currentState: "pending_review" })),
    "cannot review their own count"
  );
  throwsWith(
    "C9 damaged act refuses a split with no condition",
    () =>
      buildCountLineAct(actDraft({
        kind: "damaged", currentState: "uncounted", expectedQty: 6, countedQty: 6, damagedQty: 2, conditionCode: " ",
      })),
    "conditionCode is required"
  );
  throwsWith(
    "C9 damaged act refuses a damaged quantity over the counted quantity",
    () =>
      buildCountLineAct(actDraft({
        kind: "damaged", currentState: "uncounted", expectedQty: 6, countedQty: 2, damagedQty: 5, conditionCode: "bent",
      })),
    "cannot exceed the counted quantity"
  );
  throwsWith(
    "C9 skip act refuses to stand without its coded reason",
    () => buildCountLineAct(actDraft({ kind: "skip", currentState: "uncounted", reasonCode: null })),
    "names its coded reason"
  );
  const confirmAct = buildCountLineAct(actDraft({ kind: "confirm", currentState: "uncounted", expectedQty: 7 }));
  check(
    "C9 confirm act builds a frozen counted record at the expected quantity",
    confirmAct.countedQty === 7 && confirmAct.resultingState === "counted" && Object.isFrozen(confirmAct)
  );
  check(
    "C9 tolerance classification follows the served policy",
    classifyVariance(10, 9, DEFAULT_COUNT_POLICY) === "within_tolerance" &&
      classifyVariance(10, 5, DEFAULT_COUNT_POLICY) === "variance" &&
      classifyVariance(10, 10, DEFAULT_COUNT_POLICY) === "exact" &&
      classifyVariance(null, 3, DEFAULT_COUNT_POLICY) === "variance"
  );

  // CP-44 downtime arc (D-1 to D-5): period record, reserved block,
  // register minting, back-fit segregation, closing reconciliation.
  const dtInput = {
    periodId: "DTP-1",
    packSha256: "abc123",
    openedBy: "Supervisor",
    scopeKind: "location",
    scopeRef: "LOC-A",
    severity: "over_threshold",
    reason: "System down for upgrade",
    identifierPrefix: "DT",
    reservedRanges: [
      { workCenter: "WC-1", fromSeq: 1, toSeq: 50 },
      { workCenter: "WC-2", fromSeq: 51, toSeq: 100 },
    ],
    retention: "Conditional-inspection paper 6 months",
  };
  const period = buildDowntimePeriodRecord(dtInput);
  check(
    "CP-44 D-1 period opens frozen with its block reserved",
    period.state === "open" && period.reservedRanges.length === 2 && Object.isFrozen(period)
  );
  throwsWith(
    "CP-44 D-3 overlapping reserved ranges refused",
    () =>
      buildDowntimePeriodRecord({
        ...dtInput,
        periodId: "DTP-2",
        reservedRanges: [
          { workCenter: "WC-1", fromSeq: 1, toSeq: 60 },
          { workCenter: "WC-2", fromSeq: 51, toSeq: 100 },
        ],
      }),
    "pairwise disjoint"
  );
  throwsWith(
    "CP-44 D-1 period requires a stated reason",
    () => buildDowntimePeriodRecord({ ...dtInput, periodId: "DTP-3", reason: "  " }),
    "reason is required"
  );
  const line = buildDowntimeRegisterLine(period, {
    workCenter: "WC-1",
    seq: 7,
    subjectRef: "ITM-4",
    action: "Counted on paper",
    initiator: "Tech A",
  });
  check(
    "CP-44 D-3 register line mints its identifier from the block",
    line.lineId === "DT-7" && Object.isFrozen(line)
  );
  const periodWithLine = { ...period, registerLines: [line] };
  throwsWith(
    "CP-44 D-3 duplicate identifier refused (DC-1)",
    () =>
      buildDowntimeRegisterLine(periodWithLine, {
        workCenter: "WC-1",
        seq: 7,
        subjectRef: "ITM-5",
        action: "Second mint",
        initiator: "Tech B",
      }),
    "already stands on the period register"
  );
  throwsWith(
    "CP-44 D-3 sequence outside the center range refused",
    () =>
      buildDowntimeRegisterLine(period, {
        workCenter: "WC-1",
        seq: 75,
        subjectRef: "ITM-5",
        action: "Out of block",
        initiator: "Tech B",
      }),
    "outside the reserved range"
  );
  const proposal = buildDowntimeBackfitProposal(periodWithLine, {
    proposalId: "DBP-1",
    registerLineId: "DT-7",
    itemId: "ITM-4",
    countedQty: 3,
    originator: "Tech A",
    provenance: "Period register sheet, form copy 1",
  });
  check(
    "CP-44 D-4 proposal carries its register line and provenance",
    proposal.state === "proposed" && proposal.registerLineId === "DT-7" && Object.isFrozen(proposal)
  );
  throwsWith(
    "CP-44 D-4 confirmer is never the originator (OC-D2)",
    () => decideDowntimeBackfitProposal(proposal, "confirmed", "Tech A"),
    "never the action's originator"
  );
  throwsWith(
    "CP-44 D-4 held decision names the filing it waits on",
    () => decideDowntimeBackfitProposal(proposal, "held", "Supervisor"),
    "heldReason"
  );
  const confirmed = decideDowntimeBackfitProposal(proposal, "confirmed", "Supervisor");
  check(
    "CP-44 D-4 confirmation lands under a second name",
    confirmed.state === "confirmed" && confirmed.decidedBy === "Supervisor"
  );
  const illegible = buildDowntimeBackfitProposal(periodWithLine, {
    proposalId: "DBP-2",
    registerLineId: "DT-7",
    itemId: "ITM-9",
    countedQty: null,
    illegible: true,
    originator: "Tech A",
    provenance: "Period register sheet, form copy 2",
  });
  check(
    "CP-44 D-4 illegible is a carried value, not a quantity (DC-6)",
    illegible.illegible === true && illegible.countedQty === null
  );
  const periodStanding = {
    ...periodWithLine,
    proposals: [confirmed, { ...illegible, state: "held", decidedBy: "Supervisor", heldReason: "SF6 lifecycle act" }],
  };
  const rec = deriveDowntimeReconciliation(periodStanding);
  check(
    "CP-44 D-5 reconciliation counts matched, held, and gaps from the register",
    rec.matchedCount === 1 && rec.held.length === 1 && rec.held[0].heldReason === "SF6 lifecycle act" && rec.orphanLineIds.length === 0
  );
  throwsWith(
    "CP-44 D-5 closing refuses an undispositioned proposal",
    () => buildDowntimeClosing({ ...periodWithLine, proposals: [proposal] }, { closedBy: "Supervisor", attestation: "Reconciled" }),
    "undispositioned"
  );
  const closing = buildDowntimeClosing(periodStanding, {
    closedBy: "Supervisor",
    attestation: "Register reconciled against the period file",
  });
  check(
    "CP-44 D-5 closing standing is computed and frozen",
    closing.matchedCount === 1 && closing.conflictCount === 0 && Object.isFrozen(closing)
  );

  if (failures > 0) process.exit(1);
  console.log("ALL recordGovernance and workflowContracts tests PASSED");
} finally {
  rmSync(tmpDir, { recursive: true, force: true });
}
