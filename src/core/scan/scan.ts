/**
 * T13 Scan-to-Run (rebase plan step 6, wave 5, lane B5): the
 * scanned item is the surface — a session opens onto the code
 * entry and nothing else, and a held code (register key,
 * etched control number, or part number) resolves to its item
 * whole in 1 act — re-landed on GC4's layer in the round 12
 * lane L12.6 form, as graded CONTINUE at C12 (keeps K12.6a–e;
 * all six priced checks PASS; divergences D1 and D2 accepted
 * as declared and carried here in their accepted forms).
 *
 * The discipline, from the theme record and the C12 verdicts:
 *
 * - The home act is resolution: the item's record, its
 *   standing and custody as served, its open work standing,
 *   and the act of opening work on it, pre-identified by the
 *   item and its place. No home, index, queue, or search
 *   surface stands on this build; the code determines the
 *   destination and return is to the item's face.
 * - Etched numbers are codes, never identity: an etched
 *   control number resolves to the item as one of three code
 *   kinds; the item's identity on its face is its register
 *   key. The etched value the registers serve is the identity
 *   layer's assigned local number (layer 3: an item carrying
 *   neither part number nor NSN takes the register
 *   namespace's prefix plus its register key's digits, per
 *   the tracker importer's identity rule).
 * - The unpaired code is a defended fork with exactly two
 *   arms: attach the code to an existing item (the arm names
 *   the duplicate it defends against, whole, before its act),
 *   or a found-item capture standing as a proposal against
 *   the register. Neither arm mints a register record.
 * - Work standing derives from the procedure record's own
 *   step acts: Not started before the first step act, In
 *   progress after it, closed only by the completion act the
 *   gate allows. No status control stands anywhere.
 * - The gate: completion with a required field empty is
 *   refused, the refusal naming the field; with the field
 *   standing, the same work completes. The priced gate field
 *   is the procedure's own number step, "Final count at the
 *   gear", standing required in the fixture procedure.
 * - Consumption is inline: the part step consumes the part
 *   inside the step that uses it, with its place (from the
 *   part item's own register row) and quantity; after close
 *   the consumed part stands on the item's record with its
 *   place and quantity, read at the item's next opening from
 *   the persisted record.
 * - Unstated stands unstated: custody, part number, NSN,
 *   item standing, required quantity, and the procedure
 *   reference render as not stated where the register states
 *   none, never as a zero or a holder.
 *
 * Bounds standing on the surface's faces, in the contract
 * backlog's terms:
 *
 * - CB-SF2: decision acts are not served — no order,
 *   transfer, or accept act stands offered, and no decision
 *   act stands among this surface's acts. Creating a new
 *   register record is not a served act (IO-21, a CB-SF2
 *   member): the fork's create-new arm stands as a found-item
 *   capture, a proposal against the register, never a minted
 *   record.
 * - D1 (accepted at C12, bounded by SF2): the fork's attach
 *   arm is a working-state attachment, not a served register
 *   act — no served act attaches a code to a register item
 *   (IO-21, under CB-SF2). The attachment resolves the code
 *   within this surface's persisted record, its standing
 *   stated on the item's face, and no register record is
 *   created or altered (the register census stands 1,727 EAF
 *   items / 80 Motor Transport items, none added). At this
 *   re-land the attachment stands as persisted capture
 *   through the sanctioned path, not as a served act.
 * - D2 (accepted at C12, a register fact): the Motor
 *   Transport register's etched control number for its main
 *   item equals its register key in that register (the
 *   assigned local number's prefix and digits reproduce the
 *   key); the distinct-value etched form stands exercised on
 *   EAF only, and the MT etched check is priced at that
 *   weight.
 *
 * Writes: every scan record (work openings, step acts,
 * completion, the fork's capture and attachment standings,
 * closed-work history) lands only through the persistence
 * contract's sanctioned path, saveThroughAdapter
 * (src/core/contracts/persistence.ts), as a snapshot in the
 * population's own MOS namespace, keyed scan-<population>.
 * No record write touches a browser-local side store beside
 * the records pack.
 *
 * The data leg is a fixture composition over real register
 * rows, in the L12.6 composition: identifiers, names, part
 * numbers, NSNs, provenance, places, and required quantities
 * are taken from the registers of record and asserted by the
 * trace harness (tools/test-scan-t13.mjs); the procedure leg
 * is one fixture procedure per population (PROC-FIX-T13) in
 * the schema's requirement shapes over the population's main
 * item, on T10's fixture precedent — an inspection check, a
 * part step naming the population's consumed part with its
 * place from that item's own register row, and a number step
 * whose field "Final count at the gear" stands required.
 */
import {
  checkRecordWrite,
  saveThroughAdapter,
  type RecordWrite,
} from "../contracts/persistence";
import type { StorageAdapter, StorageSaveResult } from "../../adapters/types";

export type ScanPopulation = "eaf" | "motor_t";

/** The persona at the gear: code resolution, the fork's arms,
 * and the work's step and completion acts are the
 * Maintainer's acts. */
export const MAINTAINER = "Maintainer";

export const SF2_BOUND =
  "Decision acts stand under CB-SF2, not served: no order, transfer, or accept act stands offered on this surface, and no decision act stands among its acts. Creating a new register record is not a served act (IO-21, a CB-SF2 member): the fork's create-new arm stands as a found-item capture, a proposal against the register, never a minted record.";

export const D1_BOUND =
  "D1 (accepted at C12, bounded by SF2): the fork's attach arm is a working-state attachment, not a served register act — no served act attaches a code to a register item (IO-21, under CB-SF2). The attachment resolves the code within this surface's persisted record, its standing stated on the item's face; no register record is created or altered (register census 1,727 EAF items / 80 Motor Transport items, none added). The attachment stands as persisted capture through the sanctioned path, not as a served act.";

export const D2_BOUND =
  "D2 (accepted at C12, a register fact): the Motor Transport etched control number equals its register key in that register; the distinct-value etched form stands exercised on EAF only (EAF-00606 against ITM-00606), and the Motor Transport etched check is priced at that weight.";

export const SERVED_ZEROS =
  "Served zeros: custody rows, AWP holds, count sessions, maintenance events, and maintenance requirements serve zero rows in both populations (EAF 1,727 register items, Motor Transport 80); an item's custody stands not stated and its served open work stands none.";

export const COVERAGE =
  "Coverage: 4 register items and 1 fixture procedure (PROC-FIX-T13) per population, over registers of 1,727 (EAF) and 80 (Motor Transport) items.";

export const REQUIRED_FIELD = "Final count at the gear";

export interface ItemProvenance {
  basisClass: string;
  verificationStatus: string;
  settledBy: string;
  sourceRef: string;
}

export interface ScanItem {
  itemId: string;
  itemName: string;
  registerPartNumber: string | null;
  nsn: string | null;
  /** The etched control number the register's identity layer
   * assigns (layer 3 only); null where the item carries a
   * part number or NSN. A code, never the item's identity. */
  etchedControlNumber: string | null;
  provenance: ItemProvenance;
  /** The register's location id for the item's place, through
   * the register's locations table; null where the register
   * states no location. */
  locationId: string | null;
  /** The register's location text, as served. */
  locationName: string | null;
  /** The register's stated required quantity; null where the
   * register states none — not stated, never filled. */
  required: number | null;
  /** The register's stated item standing (items.status); null
   * where the register states none — not stated. */
  standing: string | null;
}

export type ProcedureStepKind = "inspection" | "part" | "number";

export interface ProcedureStep {
  n: number;
  kind: ProcedureStepKind;
  label: string;
  /** The part step's consumed part item, named in the step. */
  partItemId: string | null;
  /** The part step's place, from the consumed part item's own
   * register row. */
  partPlaceId: string | null;
  partPlaceName: string | null;
  /** The number step's field; null on other steps. */
  field: string | null;
  required: boolean;
}

export interface FixtureProcedure {
  id: string;
  /** The item the procedure stands over. */
  itemId: string;
  /** Null: the register serves no procedure reference for the
   * item — not stated, never filled. */
  reference: string | null;
  /** The composition source, standing on the work panel's
   * face. */
  compositionSource: string;
  steps: readonly ProcedureStep[];
}

export interface ScanFixture {
  population: ScanPopulation;
  mosId: string;
  /** The extract's as-of date; the surface's acts carry it as
   * their act date. */
  asOf: string;
  items: readonly ScanItem[];
  mainItemId: string;
  partItemId: string;
  attachTargetId: string;
  consumedPartId: string;
  /** A code no register row holds under any code kind. */
  unpairedCode: string;
  procedure: FixtureProcedure;
  /** The extract composition, stated on the code entry's
   * face. */
  composition: string;
}

// ------------------------------------------------------------------
// Fixture composition, in the L12.6 form over real register rows.
// ------------------------------------------------------------------

const EAF_SETTLED =
  "The activity's IMRL extract (§1B) — NSN is absent package-wide (Lane F §5)";
const MT_SETTLED = "Unit GCSS-MC records and SL-3 / TAMCN inventory (gated-side)";
const MT_SOURCE = "TM 9-2320-280-10 Appendix B (public transcription, hmmwv.ai)";

function eafItem(
  sourceRef: string,
  settledBy: string,
  itemId: string,
  itemName: string,
  part: string | null,
  nsn: string | null,
  etched: string | null,
  locationId: string | null,
  locationName: string | null,
  required: number | null,
): ScanItem {
  return {
    itemId,
    itemName,
    registerPartNumber: part,
    nsn,
    etchedControlNumber: etched,
    provenance: { basisClass: "held", verificationStatus: "provisional", settledBy, sourceRef },
    locationId,
    locationName,
    required,
    standing: null,
  };
}

const dcpItem = (
  id: string, n: string, p: string | null, r: number | null,
) => eafItem(
  "Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json",
  EAF_SETTLED, id, n, p, null, null, "LOC-016", "DCP-F83 kit (Pelican 1720 case)", r,
);

function mtItem(
  itemId: string,
  itemName: string,
  part: string | null,
  nsn: string | null,
  etched: string | null,
  required: number | null,
): ScanItem {
  return {
    itemId,
    itemName,
    registerPartNumber: part,
    nsn,
    etchedControlNumber: etched,
    provenance: { basisClass: "documented", verificationStatus: "provisional", settledBy: MT_SETTLED, sourceRef: MT_SOURCE },
    locationId: "LOC-MT-010",
    locationName: "Vehicle stowage — HMMWV BII",
    required,
    standing: null,
  };
}

function fixtureProcedure(itemId: string, partItemId: string, partPlaceId: string, partPlaceName: string): FixtureProcedure {
  return {
    id: "PROC-FIX-T13",
    itemId,
    reference: null,
    compositionSource:
      "Fixture composition: PROC-FIX-T13, a fixture procedure in the schema's requirement shapes over this item, on T10's fixture precedent; the register serves no procedure for the item, and its procedure reference stands not stated.",
    steps: [
      { n: 1, kind: "inspection", label: "Inspection check", partItemId: null, partPlaceId: null, partPlaceName: null, field: null, required: false },
      { n: 2, kind: "part", label: `Part step: consume ${partItemId}`, partItemId, partPlaceId, partPlaceName, field: null, required: false },
      { n: 3, kind: "number", label: `Number step: ${REQUIRED_FIELD}`, partItemId: null, partPlaceId: null, partPlaceName: null, field: REQUIRED_FIELD, required: true },
    ],
  };
}

const EAF_FIXTURE: ScanFixture = {
  population: "eaf",
  mosId: "EAF-7011",
  asOf: "2026-12-18",
  items: [
    eafItem(
      "Lane F §2; F70.xlsx Sheet1",
      "Work-centre Tool Control Manual and container inventories (§1B)",
      "ITM-00606", "HOSE ASSEMBLY, HYDRAULIC, F70 AM2 TOOL KIT (SPEC A2.6.70)",
      null, null, "EAF-00606", "LOC-037", "F70 container (sheet 1, unnamed)", null,
    ),
    dcpItem("ITM-00749", "Upper Rod", "K-103", 2),
    dcpItem("ITM-00747", "Dual-Mass Hammer, 17.6-pound", "K200", 1),
    dcpItem("ITM-00755", "Quick-Connect Pin with Clip", "K450", 4),
  ],
  mainItemId: "ITM-00606",
  partItemId: "ITM-00749",
  attachTargetId: "ITM-00747",
  consumedPartId: "ITM-00755",
  unpairedCode: "EAF-99999",
  procedure: fixtureProcedure("ITM-00606", "ITM-00755", "LOC-016", "DCP-F83 kit (Pelican 1720 case)"),
  composition:
    "Fixture extract over real register items: ITM-00606 (etched EAF-00606, place LOC-037), ITM-00749 (part K-103, unique), ITM-00747 (part K200, place LOC-016), ITM-00755 (place LOC-016), and one fixture procedure PROC-FIX-T13 over ITM-00606, as of 2026-12-18.",
};

const MT_FIXTURE: ScanFixture = {
  population: "motor_t",
  mosId: "MOTOR-T-3521-3531",
  asOf: "2026-12-18",
  items: [
    mtItem("MT-00066", "TM 9-2320-280-10 (OPERATOR'S MANUAL, IN PAMPHLET BAG)", null, null, "MT-00066", 1),
    mtItem("MT-00048", "BEARING,SLEEVE", "12340310", "3120-01-188-5082", null, 1),
    mtItem("MT-00050", "BAG,ASSEMBLY,PAMPHLET", "11676920", "2540-00-670-2459", null, 1),
    mtItem("MT-00049", "SETSCREW", "9428747", "5305-01-204-4190", null, 4),
  ],
  mainItemId: "MT-00066",
  partItemId: "MT-00048",
  attachTargetId: "MT-00050",
  consumedPartId: "MT-00049",
  unpairedCode: "MT-99999",
  procedure: fixtureProcedure("MT-00066", "MT-00049", "LOC-MT-010", "Vehicle stowage — HMMWV BII"),
  composition:
    "Fixture extract over real register items: MT-00066 (its etched control number equals its register key in this register, D2), MT-00048 (part 12340310, unique), MT-00050 (part 11676920, place LOC-MT-010), MT-00049 (place LOC-MT-010), and one fixture procedure PROC-FIX-T13 over MT-00066, as of 2026-12-18.",
};

export const SCAN_FIXTURES: Record<ScanPopulation, ScanFixture> = {
  eaf: EAF_FIXTURE,
  motor_t: MT_FIXTURE,
};

// ------------------------------------------------------------------
// State. The fixture's items stand at load; the surface's acts
// record attachments, found-item captures, work records, and
// closed-work history beside them.
// ------------------------------------------------------------------

export interface ConsumptionRecord {
  partItemId: string;
  placeId: string | null;
  placeName: string | null;
  quantity: number;
}

export interface WorkRecord {
  id: string;
  itemId: string;
  procedureId: string;
  openedOn: string;
  openedBy: string;
  inspectionActed: boolean;
  consumption: ConsumptionRecord | null;
  finalCount: number | null;
  closed: boolean;
}

export interface ClosedWorkEntry {
  workId: string;
  itemId: string;
  procedureId: string;
  consumption: ConsumptionRecord | null;
  finalCount: number | null;
  closedOn: string;
  author: string;
}

export interface AttachmentRecord {
  code: string;
  itemId: string;
  date: string;
  author: string;
}

export interface FoundCapture {
  code: string;
  name: string;
  place: string;
  date: string;
  author: string;
}

export type HistoryEntry = { kind: string; date: string; author: string; text: string };

export interface ScanState {
  fixture: ScanFixture;
  /** Working-state attachments (D1), by the attached code. */
  attachments: Record<string, AttachmentRecord>;
  /** Found-item captures standing as proposals. */
  captures: FoundCapture[];
  /** The latest work record per item. */
  work: Record<string, WorkRecord>;
  /** Closed work, read back at the item's next opening. */
  closed: ClosedWorkEntry[];
  /** Every recorded act, per item, in the order recorded. */
  history: Record<string, HistoryEntry[]>;
}

export function initialScanState(fixture: ScanFixture): ScanState {
  return { fixture, attachments: {}, captures: [], work: {}, closed: [], history: {} };
}

export function itemOf(fixture: ScanFixture, itemId: string): ScanItem {
  const item = fixture.items.find((i) => i.itemId === itemId);
  if (!item) throw new Error(`unknown item ${itemId}`);
  return item;
}

export function historyOf(state: ScanState, itemId: string): HistoryEntry[] {
  return state.history[itemId] ?? [];
}

export function closedWorkOf(state: ScanState, itemId: string): ClosedWorkEntry[] {
  return state.closed.filter((c) => c.itemId === itemId);
}

/** The attachment standing on an item's face, where a code
 * stands attached to it (D1). */
export function attachmentOn(state: ScanState, itemId: string): AttachmentRecord | null {
  return Object.values(state.attachments).find((a) => a.itemId === itemId) ?? null;
}

// ------------------------------------------------------------------
// Resolution. The home act: a held code opens its item whole
// in 1 act. Resolution reads the register's own code fields
// only — register key, etched control number, part number —
// then the surface's persisted attachments (D1). Resolution
// performs no act and writes no record.
// ------------------------------------------------------------------

export type CodeKind = "register key" | "etched control number" | "part number" | "attached code";

export type Resolution =
  | { kind: "item"; item: ScanItem; via: CodeKind }
  | { kind: "fork"; code: string }
  | { kind: "refused"; code: string; ground: string };

export function resolveCode(state: ScanState, rawCode: string): Resolution {
  const code = rawCode.trim();
  if (!code) return { kind: "refused", code, ground: "No code stands entered; the entry takes the item's own code and nothing else" };
  const items = state.fixture.items;
  const byKey = items.find((i) => i.itemId === code);
  if (byKey) return { kind: "item", item: byKey, via: "register key" };
  const byEtched = items.find((i) => i.etchedControlNumber !== null && i.etchedControlNumber === code);
  if (byEtched) return { kind: "item", item: byEtched, via: "etched control number" };
  const byPart = items.find((i) => i.registerPartNumber !== null && i.registerPartNumber === code);
  if (byPart) return { kind: "item", item: byPart, via: "part number" };
  const attached = state.attachments[code];
  if (attached) return { kind: "item", item: itemOf(state.fixture, attached.itemId), via: "attached code" };
  return { kind: "fork", code };
}

/** True where the register itself holds the code under any
 * code kind (attachments aside): a held code never forks. */
export function registerHoldsCode(fixture: ScanFixture, code: string): boolean {
  return fixture.items.some(
    (i) => i.itemId === code || i.etchedControlNumber === code || i.registerPartNumber === code,
  );
}

// ------------------------------------------------------------------
// The fork. Exactly two arms stand for an unpaired code; the
// arm set is stated here so the face and the trace read the
// same two arms.
// ------------------------------------------------------------------

export const FORK_ARMS: readonly string[] = [
  "Attach the code to an existing item",
  "Record a found-item capture standing as a proposal against the register",
];

export interface ActResult {
  state: ScanState;
  refusal: string | null;
}

function refusal(state: ScanState, ground: string): ActResult {
  return { state, refusal: ground };
}

function withHistory(state: ScanState, itemId: string, entry: HistoryEntry): ScanState {
  return {
    ...state,
    history: { ...state.history, [itemId]: [...(state.history[itemId] ?? []), entry] },
  };
}

/** The duplicate the attach arm defends against, named whole
 * before the attach act: the existing item the entered code
 * resolves to, with its part number and place standing. */
export function duplicateNamed(state: ScanState, targetCode: string): ScanItem | null {
  const res = resolveCode(state, targetCode);
  return res.kind === "item" ? res.item : null;
}

/** Fork arm 1: attach the unpaired code to an existing item.
 * A working-state attachment (D1): the code resolves to the
 * item within this surface's persisted record, its standing
 * stated on the item's face; no register record is created
 * or altered, and no served attach act is claimed. */
export function attachCode(
  state: ScanState,
  code: string,
  targetCode: string,
  actor: string,
): ActResult {
  if (actor !== MAINTAINER) {
    return refusal(state, `The fork's attach arm stands for the ${MAINTAINER}; ${actor} holds no attach act at the gear`);
  }
  const held = code.trim();
  if (!held || registerHoldsCode(state.fixture, held) || state.attachments[held]) {
    return refusal(state, `${held || "The code"} does not stand unpaired; the fork stands only for a code the register does not hold`);
  }
  const target = duplicateNamed(state, targetCode);
  if (!target) {
    return refusal(state, `No existing item stands named by "${targetCode.trim()}"; the attach arm names the duplicate it defends against before its act`);
  }
  const date = state.fixture.asOf;
  const record: AttachmentRecord = { code: held, itemId: target.itemId, date, author: actor };
  let next: ScanState = { ...state, attachments: { ...state.attachments, [held]: record } };
  next = withHistory(next, target.itemId, {
    kind: "code-attachment",
    date,
    author: actor,
    text: `Code ${held} attached to this item ${date} by ${actor}: a working-state attachment standing in this surface's persisted record (D1), not a served register act; no register record is created or altered (IO-21, CB-SF2).`,
  });
  return { state: next, refusal: null };
}

/** Fork arm 2: a found-item capture standing as a proposal
 * against the register. The capture records the name and
 * place as written by the person holding the gear; it mints
 * no register record (IO-21). */
export function captureFoundItem(
  state: ScanState,
  code: string,
  name: string,
  place: string,
  actor: string,
): ActResult {
  if (actor !== MAINTAINER) {
    return refusal(state, `The fork's capture arm stands for the ${MAINTAINER}; ${actor} holds no capture act at the gear`);
  }
  const held = code.trim();
  if (!held || registerHoldsCode(state.fixture, held) || state.attachments[held]) {
    return refusal(state, `${held || "The code"} does not stand unpaired; the fork stands only for a code the register does not hold`);
  }
  if (!name.trim() || !place.trim()) {
    return refusal(state, "A found-item capture records the item's name and place as written; both stand required on the capture");
  }
  if (state.captures.some((c) => c.code === held)) {
    return refusal(state, `A found-item capture already stands for code ${held}`);
  }
  const date = state.fixture.asOf;
  const capture: FoundCapture = { code: held, name: name.trim(), place: place.trim(), date, author: actor };
  return { state: { ...state, captures: [...state.captures, capture] }, refusal: null };
}

// ------------------------------------------------------------------
// Work. Standing derives from the record's own step acts;
// no act sets a standing and no standing control stands.
// ------------------------------------------------------------------

export type WorkStanding = "not-started" | "in-progress" | "closed";

export const WORK_STANDING_LABEL: Record<WorkStanding, string> = {
  "not-started": "Not started",
  "in-progress": "In progress",
  closed: "Closed",
};

/** The work's standing, derived from its own step acts alone:
 * Not started before the first step act, In progress after
 * it, Closed only where the completion act stands. */
export function workStanding(work: WorkRecord): WorkStanding {
  if (work.closed) return "closed";
  if (work.inspectionActed || work.consumption !== null || work.finalCount !== null) return "in-progress";
  return "not-started";
}

function openWorkRecord(state: ScanState, itemId: string): WorkRecord | null {
  const work = state.work[itemId];
  return work && !work.closed ? work : null;
}

/** Open work on the item, in the procedure's requirement
 * shapes, its item and place pre-filled from the resolution.
 * One open work stands per item. */
export function openWork(state: ScanState, itemId: string, actor: string): ActResult {
  if (actor !== MAINTAINER) {
    return refusal(state, `Work opens at the gear for the ${MAINTAINER}; ${actor} holds no work act on this surface`);
  }
  if (!state.fixture.items.some((i) => i.itemId === itemId)) {
    return refusal(state, `${itemId} stands in no extract for this population`);
  }
  if (state.fixture.procedure.itemId !== itemId) {
    return refusal(state, `No procedure stands for ${itemId} in the fixture extract; the population's fixture procedure stands over ${state.fixture.procedure.itemId}`);
  }
  if (openWorkRecord(state, itemId)) {
    return refusal(state, `Work already stands open on ${itemId}; one open work stands per item`);
  }
  const date = state.fixture.asOf;
  const record: WorkRecord = {
    id: `WRK-T13-${itemId}`,
    itemId,
    procedureId: state.fixture.procedure.id,
    openedOn: date,
    openedBy: actor,
    inspectionActed: false,
    consumption: null,
    finalCount: null,
    closed: false,
  };
  let next: ScanState = { ...state, work: { ...state.work, [itemId]: record } };
  next = withHistory(next, itemId, {
    kind: "work-opened",
    date,
    author: actor,
    text: `Work ${record.id} opened ${date} by ${actor} under procedure ${record.procedureId}, pre-identified by this item and its place. Standing: Not started.`,
  });
  return { state: next, refusal: null };
}

function withWork(state: ScanState, work: WorkRecord): ScanState {
  return { ...state, work: { ...state.work, [work.itemId]: work } };
}

/** Step 1: the inspection check act. The first step act flips
 * the work's standing to In progress in the same act. */
export function actInspection(state: ScanState, itemId: string, actor: string): ActResult {
  if (actor !== MAINTAINER) {
    return refusal(state, `A step act stands for the ${MAINTAINER}; ${actor} holds no step act at the gear`);
  }
  const work = openWorkRecord(state, itemId);
  if (!work) return refusal(state, `No work stands open on ${itemId}; a step act stands only on open work`);
  if (work.inspectionActed) return refusal(state, `Step 1 (inspection check) already stands acted on ${work.id}`);
  const next = withWork(state, { ...work, inspectionActed: true });
  return {
    state: withHistory(next, itemId, {
      kind: "step-act", date: state.fixture.asOf, author: actor,
      text: `Step 1 acted ${state.fixture.asOf} by ${actor}: inspection check recorded on ${work.id}; the work stands In progress from this act.`,
    }),
    refusal: null,
  };
}

/** Step 2: the part consumed inline, inside the step that
 * uses it, with its place (from the part item's own register
 * row, as the procedure step names it) and quantity. */
export function consumePartInline(
  state: ScanState,
  itemId: string,
  quantity: number,
  actor: string,
): ActResult {
  if (actor !== MAINTAINER) {
    return refusal(state, `A step act stands for the ${MAINTAINER}; ${actor} holds no step act at the gear`);
  }
  const work = openWorkRecord(state, itemId);
  if (!work) return refusal(state, `No work stands open on ${itemId}; a step act stands only on open work`);
  const step = state.fixture.procedure.steps.find((s) => s.kind === "part");
  if (!step || !step.partItemId) return refusal(state, "The procedure names no part step");
  if (work.consumption) return refusal(state, `Step 2 (part step) already stands acted on ${work.id}`);
  if (!Number.isFinite(quantity) || quantity <= 0) {
    return refusal(state, "Inline consumption stands at a stated quantity; none was stated");
  }
  const consumption: ConsumptionRecord = {
    partItemId: step.partItemId,
    placeId: step.partPlaceId,
    placeName: step.partPlaceName,
    quantity,
  };
  const next = withWork(state, { ...work, consumption });
  return {
    state: withHistory(next, itemId, {
      kind: "step-act", date: state.fixture.asOf, author: actor,
      text: `Step 2 acted ${state.fixture.asOf} by ${actor}: part ${step.partItemId} consumed inline at quantity ${quantity}, from ${step.partPlaceId ?? "not stated"} (${step.partPlaceName ?? "not stated"}).`,
    }),
    refusal: null,
  };
}

/** Step 3: the number step's field recorded. The field stands
 * required for completion; recording it is the record's own
 * act, and the gate reads the record, nothing else. */
export function recordFinalCount(
  state: ScanState,
  itemId: string,
  value: number,
  actor: string,
): ActResult {
  if (actor !== MAINTAINER) {
    return refusal(state, `A step act stands for the ${MAINTAINER}; ${actor} holds no step act at the gear`);
  }
  const work = openWorkRecord(state, itemId);
  if (!work) return refusal(state, `No work stands open on ${itemId}; a step act stands only on open work`);
  if (!Number.isFinite(value)) {
    return refusal(state, `${REQUIRED_FIELD} takes a number; none was recorded`);
  }
  const next = withWork(state, { ...work, finalCount: value });
  return {
    state: withHistory(next, itemId, {
      kind: "step-act", date: state.fixture.asOf, author: actor,
      text: `Step 3 acted ${state.fixture.asOf} by ${actor}: ${REQUIRED_FIELD} recorded as ${value} on ${work.id}.`,
    }),
    refusal: null,
  };
}

/** The completion act, gated by the procedure record itself:
 * every step acted, and the required field standing. A
 * refusal names what stands missing — for the required
 * field, the field itself. On completion the closed work
 * enters the item's history, read at its next opening. */
export function completeWork(state: ScanState, itemId: string, actor: string): ActResult {
  if (actor !== MAINTAINER) {
    return refusal(state, `Completion stands for the ${MAINTAINER}; ${actor} holds no completion act at the gear`);
  }
  const work = state.work[itemId];
  if (!work) return refusal(state, `No work stands on ${itemId}; completion stands only on opened work`);
  if (work.closed) return refusal(state, `Work ${work.id} already stands closed`);
  if (!work.inspectionActed) {
    return refusal(state, "Completion refused: step 1 (inspection check) stands unacted.");
  }
  if (!work.consumption) {
    return refusal(state, "Completion refused: step 2 (part step) stands unacted; no part stands consumed.");
  }
  if (work.finalCount === null) {
    return refusal(state, `Completion refused: ${REQUIRED_FIELD} stands empty.`);
  }
  const date = state.fixture.asOf;
  const closedWork: WorkRecord = { ...work, closed: true };
  const entry: ClosedWorkEntry = {
    workId: work.id,
    itemId,
    procedureId: work.procedureId,
    consumption: work.consumption,
    finalCount: work.finalCount,
    closedOn: date,
    author: actor,
  };
  let next: ScanState = {
    ...withWork(state, closedWork),
    closed: [...state.closed, entry],
  };
  next = withHistory(next, itemId, {
    kind: "work-closed",
    date,
    author: actor,
    text: `Work ${work.id} completed and closed ${date} by ${actor}: ${REQUIRED_FIELD} ${work.finalCount}; part ${work.consumption.partItemId} consumed at quantity ${work.consumption.quantity}, from ${work.consumption.placeId ?? "not stated"}. The closed work stands in this item's history at its next opening.`,
  });
  return { state: next, refusal: null };
}

// ------------------------------------------------------------------
// Persistence: the sanctioned write path only.
// ------------------------------------------------------------------

export function scanWriteDescriptor(): RecordWrite {
  return {
    act: "scan record",
    target: "storage-adapter",
    storeName: "eaf-adapter-storage-v1",
    carriesRecord: true,
  };
}

export interface ScanSnapshotState {
  population: ScanPopulation;
  attachments: Record<string, AttachmentRecord>;
  captures: FoundCapture[];
  work: Record<string, WorkRecord>;
  closed: ClosedWorkEntry[];
  history: Record<string, HistoryEntry[]>;
}

export function scanSnapshotOf(state: ScanState): ScanSnapshotState {
  return {
    population: state.fixture.population,
    attachments: state.attachments,
    captures: state.captures,
    work: state.work,
    closed: state.closed,
    history: state.history,
  };
}

/** Restore a state from a persisted snapshot over the
 * population's fixture, so standings persist across the
 * save/read-back with no silent reset — the closed work read
 * back at the item's next opening reads this record, not
 * session memory. */
export function scanStateFromSnapshot(fixture: ScanFixture, snap: ScanSnapshotState): ScanState {
  return {
    fixture,
    attachments: snap.attachments ?? {},
    captures: snap.captures ?? [],
    work: snap.work ?? {},
    closed: snap.closed ?? [],
    history: snap.history ?? {},
  };
}

/**
 * The scan surface's only write: the scan record (work
 * openings, step acts, completion, the fork's capture and
 * attachment standings, closed-work history) saved as a
 * snapshot through the persistence contract's sanctioned
 * path, in the population's MOS namespace, keyed
 * scan-<population>. A snapshot from another namespace is
 * refused by the contract, as the trace harness proves at
 * adapter level.
 */
export async function persistScan(
  adapter: StorageAdapter,
  state: ScanState,
): Promise<StorageSaveResult> {
  const verdict = checkRecordWrite(scanWriteDescriptor());
  if (!verdict.ok) {
    return {
      ok: false,
      baseHash: `scan-population:${state.fixture.population}`,
      message: verdict.violations.join("; "),
    };
  }
  return saveThroughAdapter<ScanSnapshotState>(
    adapter,
    {
      mosId: state.fixture.mosId,
      baseHash: `scan-population:${state.fixture.population}`,
      updatedAt: new Date().toISOString(),
      state: scanSnapshotOf(state),
    },
    `scan-${state.fixture.population}`,
  );
}
