/**
 * T20 Bench (rebase plan step 6, wave 4, lane A4): the bench
 * as the surface — items standing in the third state (present,
 * unavailable, recovering), grouped by recovery basis, dwell
 * order inside each basis — re-landed on GC4's layer in the
 * round 12 lane L12.3 form, as graded CONTINUE at C12 (keeps
 * K12.3a–f; all priced checks PASS; divergences D1 and D2
 * accepted as declared and carried here in their accepted
 * forms).
 *
 * The discipline, from the theme record and the C12 verdicts:
 *
 * - Three standings are never conflated: present-available,
 *   absent, benched. A benched item never renders as on-hand,
 *   zero, or missing.
 * - The bench state is a persistent second axis: an item
 *   returned damaged stands present-available on its presence
 *   line and Benched on its bench line, neither overwriting
 *   the other.
 * - The bench whole is the home act: every benched item
 *   stands grouped by its recovery basis, longest dwell first
 *   inside each basis, with its basis and dwell on its face.
 *   A returned item whose return condition the extract does
 *   not state stands basis-not-stated, its own standing, and
 *   its bench-adjusted kit line reads Not stated, never
 *   available.
 * - A custody return landing an item on the bench does so in
 *   the same act, with basis, since date, and dwell 0; a
 *   serviceable return restores present-available.
 * - The priced kit carries two reads standing together: the
 *   unadjusted read (presence only) and the bench-adjusted
 *   read; the difference between them falls exactly on the
 *   bench-standing lines, and the adjustment inputs are named
 *   on the face.
 * - A bench exit on a stated basis closes the dwell into the
 *   item's history with author and date. A disposition
 *   proposal is a recorded decision naming a disposition; it
 *   performs no lifecycle act.
 *
 * Bounds standing on the surface's face, in the contract
 * backlog's terms:
 *
 * - CB-SF6: the lifecycle acts — turn-ins, cannibalizations,
 *   installations, dispositions, calibration absence open and
 *   close — are not served on this base. The bench exit is a
 *   recorded overlay act and the disposition a recorded
 *   proposal; neither performs a lifecycle act.
 * - CB-SF2: no decision act stands offered anywhere on this
 *   surface — no order, transfer, accept, proceed, waive, or
 *   dispatch act stands among the bench's acts.
 * - D1, carried in C12's accepted form with its bound stated
 *   here rather than resolved: the served-custody leg stands
 *   in the fixture extract, not in served rows — custody
 *   rows, like calibration absences and AWP holds, serve zero
 *   rows in both starter populations (EAF 1,727 items, Motor
 *   Transport 80); the bench's custody leg stands in fixture
 *   extract until a served custody population lands.
 * - D2, carried in C12's accepted form: the bench exit act is
 *   recorded in the surface's persisted record (through the
 *   sanctioned path), not written to a served lifecycle
 *   table; its served form waits on CB-SF6's act set.
 *
 * Writes: every bench record (returns, exits, proposals)
 * lands only through the persistence contract's sanctioned
 * path, saveThroughAdapter (src/core/contracts/persistence.ts),
 * as a snapshot in the population's own MOS namespace, keyed
 * bench-<population>. No record write touches a browser-local
 * side store beside the records pack.
 *
 * The data leg is a fixture composition in the schema's
 * custody, calibration_absences, and awp_holds shapes over
 * real register rows, in the L12.3 composition: identifiers,
 * names, part numbers, provenance, locations, and required
 * quantities are taken from the registers of record and
 * asserted by the trace harness (tools/test-bench-t20.mjs);
 * the custody, calibration, and AWP rows are the fixture
 * extract's own record, composed in the L12.3 form, with the
 * as-of date 2026-12-18 carried in the extract — dwell
 * computes against it.
 */
import {
  checkRecordWrite,
  saveThroughAdapter,
  type RecordWrite,
} from "../contracts/persistence";
import type { StorageAdapter, StorageSaveResult } from "../../adapters/types";

export type BenchPopulation = "eaf" | "motor_t";

/** The persona who works the bench: returns, exits, and
 * disposition proposals are the Custodian's acts. */
export const CUSTODIAN = "Custodian";

/** The issuing and receiving hand on every fixture custody
 * row, as the extract states it. */
export const CUSTODY_HAND = "Custodian (fixture)";

export const SF6_BOUND =
  "The lifecycle acts are not served on this base (CB-SF6): turn-ins, cannibalizations, installations, dispositions, and calibration absence open/close stand unserved; the bench exit is a recorded overlay act and the disposition a recorded proposal, neither performs a lifecycle act.";

export const SF2_BOUND =
  "No decision act stands offered on this surface (CB-SF2): no order, transfer, accept, proceed, waive, or dispatch act stands among the bench's acts.";

export const D1_BOUND =
  "D1 (accepted at C12, bound stated): the served-custody leg stands in the fixture extract, not in served rows — the registers serve zero custody rows, zero calibration absence rows, and zero AWP hold rows in both populations (EAF 1,727 items, Motor Transport 80); the bench's custody leg stands in fixture extract until a served custody population lands.";

export const D2_BOUND =
  "D2 (accepted at C12): the bench exit act is recorded in the surface's persisted record through the sanctioned path, not written to a served lifecycle table; its served form waits on CB-SF6's act set.";

export const SERVED_ZEROS =
  "Served zeros: the registers serve zero custody rows, zero calibration absence rows, and zero AWP hold rows in both populations (EAF 1,727 items, Motor Transport 80); the whole bench leg stands in this fixture extract (D1).";

export interface ItemProvenance {
  basisClass: string;
  verificationStatus: string;
  settledBy: string;
  sourceRef: string;
}

export interface BenchItem {
  itemId: string;
  itemName: string;
  registerPartNumber: string | null;
  provenance: ItemProvenance;
  location: string | null;
  /** The register's stated required quantity; null where the
   * register states none — not stated, never filled. */
  required: number | null;
}

/** A custody row in the schema's custody shape. A row standing
 * "returned" with a return_condition of null states no return
 * condition: the item's bench basis stands not stated. */
export interface CustodyRow {
  id: string;
  itemId: string;
  holder: string;
  hand: string;
  issuedOn: string;
  dueOn: string | null;
  state: "out" | "returned";
  returnedOn: string | null;
  returnCondition: string | null;
}

/** A calibration absence in the schema's shape: sent out,
 * expected back, returned_on null while the absence stands. */
export interface CalibrationAbsence {
  id: string;
  itemId: string;
  sentOn: string;
  expectedBackOn: string;
  returnedOn: string | null;
}

/** An awaiting-parts hold in the schema's awp_holds shape. */
export interface AwpHold {
  id: string;
  itemId: string;
  openedOn: string;
  state: "open" | "closed";
}

export interface PricedKit {
  id: string;
  label: string;
  /** The register's system_or_kit value naming the members,
   * stated exactly as the register serves it. */
  systemOrKit: string;
  memberIds: readonly string[];
}

export interface BenchFixture {
  population: BenchPopulation;
  mosId: string;
  /** The extract's as-of date; dwell computes against it and
   * the surface's acts carry it as their act date. */
  asOf: string;
  items: readonly BenchItem[];
  custody: readonly CustodyRow[];
  calibrationAbsences: readonly CalibrationAbsence[];
  awpHolds: readonly AwpHold[];
  kit: PricedKit;
  /** The extract composition, stated on the home face. */
  composition: string;
}

// ------------------------------------------------------------------
// Fixture composition, in the L12.3 form over real register rows.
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
  location: string | null,
  required: number | null,
): BenchItem {
  return {
    itemId,
    itemName,
    registerPartNumber: part,
    provenance: { basisClass: "held", verificationStatus: "provisional", settledBy, sourceRef },
    location,
    required,
  };
}

const dcpItem = (id: string, n: string, p: string | null, l: string | null, r: number | null) =>
  eafItem("Lane F §5; se-checklist-generator/checklists/dcp-f83/dcp-f83.json", EAF_SETTLED, id, n, p, l, r);
const vipirItem = (id: string, n: string, p: string | null, l: string | null, r: number | null) =>
  eafItem("Lane F §5; se-checklist-generator/checklists/vipir-l204/vipir-l204.json", EAF_SETTLED, id, n, p, l, r);

function mtItem(itemId: string, itemName: string, part: string | null, location: string | null, required: number | null): BenchItem {
  return {
    itemId,
    itemName,
    registerPartNumber: part,
    provenance: { basisClass: "documented", verificationStatus: "provisional", settledBy: MT_SETTLED, sourceRef: MT_SOURCE },
    location,
    required,
  };
}

function custodyRow(
  id: string,
  itemId: string,
  holder: string,
  issuedOn: string,
  dueOn: string | null,
  state: "out" | "returned",
  returnedOn: string | null,
  returnCondition: string | null,
): CustodyRow {
  return { id, itemId, holder, hand: CUSTODY_HAND, issuedOn, dueOn, state, returnedOn, returnCondition };
}

const EAF_FIXTURE: BenchFixture = {
  population: "eaf",
  mosId: "EAF-7011",
  asOf: "2026-12-18",
  items: [
    dcpItem("ITM-00747", "Dual-Mass Hammer, 17.6-pound", "K200", "DCP-F83 kit (Pelican 1720 case)", 1),
    dcpItem("ITM-00748", "Handle", "K102", "DCP-F83 kit (Pelican 1720 case)", 2),
    dcpItem("ITM-00749", "Upper Rod", "K-103", "DCP-F83 kit (Pelican 1720 case)", 2),
    dcpItem("ITM-00750", "Drive Rod", "K133775", "DCP-F83 kit (Pelican 1720 case)", 2),
    dcpItem("ITM-00751", "Ball Ended Hex Key 4-inch", "4218.420", "DCP-F83 kit (Pelican 1720 case)", 1),
    dcpItem("ITM-00752", "Wrench, 9/16-inch Open End, Black", "4218.445", "DCP-F83 kit (Pelican 1720 case)", 2),
    dcpItem("ITM-00753", "3-IN-ONE Oil", "4218.430", "DCP-F83 kit (Pelican 1720 case)", 1),
    dcpItem("ITM-00754", "Permanent Marker", "K555", "DCP-F83 kit (Pelican 1720 case)", 1),
    dcpItem("ITM-00755", "Quick-Connect Pin with Clip", "K450", "DCP-F83 kit (Pelican 1720 case)", 4),
    dcpItem("ITM-00756", "Drive Rod - Marking Tape", "K560", "DCP-F83 kit (Pelican 1720 case)", 1),
    dcpItem("ITM-00757", "Vertical Scale, 40-inch", "K500", "DCP-F83 kit (Pelican 1720 case)", 1),
    dcpItem("ITM-00758", "Vertical Scale Foot", "K510", "DCP-F83 kit (Pelican 1720 case)", 2),
    dcpItem("ITM-00759", "Vertical Scale Upper Attachment", "K530", "DCP-F83 kit (Pelican 1720 case)", 2),
    dcpItem("ITM-00760", "Hardened Point with Flats", "K700", "DCP-F83 kit (Pelican 1720 case)", 2),
    dcpItem("ITM-00761", "Cone Adapters with Flats", "K800", "DCP-F83 kit (Pelican 1720 case)", 3),
    dcpItem("ITM-00762", "Thread-Locking Compound", null, "DCP-F83 kit (Pelican 1720 case)", 1),
    dcpItem("ITM-00763", "Disposable Cones (Pack of 25)", "4218.900", "DCP-F83 kit (Pelican 1720 case)", 1),
    dcpItem("ITM-00764", "Manufacturer's User's Manual and CD", "K010", "DCP-F83 kit (Pelican 1720 case)", 2),
    dcpItem("ITM-00765", "NAVAIR Operation and Maintenance for the DCP", null, "DCP-F83 kit (Pelican 1720 case)", 2),
    dcpItem("ITM-00766", "Pelican 1720 Case with Custom Foam", "P-1720", "DCP-F83 kit (Pelican 1720 case)", 1),
    vipirItem("ITM-00799", "Entrenching Tool, Tri-Fold (E-Tool)", "5120-01-476-7556", "VIPIR-L204 kit (ILBE pack + pouches)", 2),
    vipirItem("ITM-00772", "Remote Control Transmitter", "67003", "VIPIR-L204 kit (ILBE pack + pouches)", 2),
    vipirItem("ITM-00771", "Remote Control Receiver (Includes 10 spares)", "68002", "VIPIR-L204 kit (ILBE pack + pouches)", 30),
    vipirItem("ITM-00792", "Hand-Held Rock Drill", "P26", "VIPIR-L204 kit (ILBE pack + pouches)", 2),
    vipirItem("ITM-00791", "Safety Wire Twister", "B107.18 TY I, CL 2, ST B", "VIPIR-L204 kit (ILBE pack + pouches)", 2),
    eafItem(
      "Lane F batch 2 §6; General_Maintenance_Toolkit.docx",
      "Work-centre Tool Control Manual and container inventories (§1B)",
      "ITM-01456", "Red Multimeter", "EEDM504D",
      "Tool room — GM-1 kit (General Maintenance Toolkit, 'Missing/Cannibalized'), drawer 1, slot K", 1,
    ),
  ],
  custody: [
    custodyRow("CU-FIX-EAF-T20-1", "ITM-00799", "M. Okafor", "2026-10-12", null, "returned", "2026-10-30", "Damaged"),
    custodyRow("CU-FIX-EAF-T20-2", "ITM-00772", "J. Park", "2026-10-28", null, "returned", "2026-11-12", "Damaged"),
    custodyRow("CU-FIX-EAF-T20-3", "ITM-00755", "D. Whitfield", "2026-11-18", null, "returned", "2026-12-02", "Damaged"),
    custodyRow("CU-FIX-EAF-T20-4", "ITM-00751", "R. Singh", "2026-11-21", null, "returned", "2026-12-05", null),
    custodyRow("CU-FIX-EAF-T20-5", "ITM-00747", "M. Okafor", "2026-11-10", null, "returned", "2026-12-01", "Serviceable"),
    custodyRow("CU-FIX-EAF-T20-6", "ITM-00748", "J. Park", "2026-12-09", "2026-12-19", "out", null, null),
    custodyRow("CU-FIX-EAF-T20-7", "ITM-00766", "D. Whitfield", "2026-12-14", "2026-12-21", "out", null, null),
  ],
  calibrationAbsences: [
    { id: "CA-FIX-EAF-T20-1", itemId: "ITM-00771", sentOn: "2026-11-03", expectedBackOn: "2026-12-20", returnedOn: null },
    { id: "CA-FIX-EAF-T20-2", itemId: "ITM-00750", sentOn: "2026-11-20", expectedBackOn: "2026-12-22", returnedOn: null },
    { id: "CA-FIX-EAF-T20-3", itemId: "ITM-01456", sentOn: "2026-12-08", expectedBackOn: "2027-01-06", returnedOn: null },
  ],
  awpHolds: [
    { id: "AWP-FIX-EAF-T20-1", itemId: "ITM-00792", openedOn: "2026-11-25", state: "open" },
    { id: "AWP-FIX-EAF-T20-2", itemId: "ITM-00791", openedOn: "2026-12-11", state: "open" },
  ],
  kit: {
    id: "KIT-DCP-F83",
    label: "DCP-F83 soil testing kit",
    systemOrKit: "DCP-F83 soil testing kit (Kessler K-100 family)",
    memberIds: [
      "ITM-00747", "ITM-00748", "ITM-00749", "ITM-00750", "ITM-00751",
      "ITM-00752", "ITM-00753", "ITM-00754", "ITM-00755", "ITM-00756",
      "ITM-00757", "ITM-00758", "ITM-00759", "ITM-00760", "ITM-00761",
      "ITM-00762", "ITM-00763", "ITM-00764", "ITM-00765", "ITM-00766",
    ],
  },
  composition:
    "Fixture extract in the schema's custody, calibration_absences, and awp_holds shapes over real register items: 26 register items (the 20 KIT-DCP-F83 members, and ITM-00799, ITM-00772, ITM-00771, ITM-00792, ITM-00791, ITM-01456), as of 2026-12-18. Fixture custody holders are fixture persons (M. Okafor, J. Park, D. Whitfield, R. Singh); the issuing and receiving hand is Custodian (fixture).",
};

const MT_FIXTURE: BenchFixture = {
  population: "motor_t",
  mosId: "MOTOR-T-3521-3531",
  asOf: "2026-12-18",
  items: [
    mtItem("MT-00048", "BEARING,SLEEVE", "12340310", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00049", "SETSCREW", "9428747", "Vehicle stowage — HMMWV BII", 4),
    mtItem("MT-00050", "BAG,ASSEMBLY,PAMPHLET", "11676920", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00051", "BAG,TOOL,ENVELOPE TYPE", "MIL-B-43648-4", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00052", "BINDER,LOOSE-LEAF", "11677003", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00053", "EXTINGUISHER,FIRE", "12255633-1", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00054", "FIRST AID KIT,GENERAL PURPOSE", "11677011", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00055", "FOLDER,FILE", "43986-1", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00056", "HANDLE,JACK", "12255298", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00057", "JACK,SCISSORS,HAND", "11640481", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00058", "MAX TOOL KIT", "57K3528", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00059", "CASE,CARRYING", "595-030", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00060", "AX,HAND", "595-010", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00061", "SHOVEL ATTACHMENT", "595-040", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00062", "PLIERS,SLIP JOINT", "11655775-3", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00063", "SCREWDRIVER,CROSS TIP", "11655777-12", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00064", "SCREWDRIVER,FLAT TIP", "SSDE-66", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00065", "SPREADER BAR ASSEMBLY", "12342102", "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00066", "TM 9-2320-280-10 (OPERATOR'S MANUAL, IN PAMPHLET BAG)", null, "Vehicle stowage — HMMWV BII", 1),
    mtItem("MT-00067", "HOSE ASSEMBLY,AIR BREATHING, 6 FT (BII assembly)", null, "Vehicle stowage — HMMWV BII", 1),
  ],
  custody: [
    custodyRow("CU-FIX-MT-T20-1", "MT-00060", "R. Singh", "2026-11-02", null, "returned", "2026-11-16", "Damaged"),
    custodyRow("CU-FIX-MT-T20-2", "MT-00054", "J. Park", "2026-11-25", null, "returned", "2026-12-10", null),
    custodyRow("CU-FIX-MT-T20-3", "MT-00057", "M. Okafor", "2026-12-12", "2026-12-20", "out", null, null),
  ],
  calibrationAbsences: [
    { id: "CA-FIX-MT-T20-1", itemId: "MT-00053", sentOn: "2026-11-27", expectedBackOn: "2026-12-29", returnedOn: null },
  ],
  awpHolds: [
    { id: "AWP-FIX-MT-T20-1", itemId: "MT-00058", openedOn: "2026-12-04", state: "open" },
  ],
  kit: {
    id: "KIT-MT-BII",
    label: "HMMWV M998 series BII/COEI",
    systemOrKit: "HMMWV M998 series — BII/COEI (TM 9-2320-280-10 App B)",
    memberIds: [
      "MT-00048", "MT-00049", "MT-00050", "MT-00051", "MT-00052",
      "MT-00053", "MT-00054", "MT-00055", "MT-00056", "MT-00057",
      "MT-00058", "MT-00059", "MT-00060", "MT-00061", "MT-00062",
      "MT-00063", "MT-00064", "MT-00065", "MT-00066", "MT-00067",
    ],
  },
  composition:
    "Fixture extract in the schema's custody, calibration_absences, and awp_holds shapes over real register items: the 20 KIT-MT-BII members (MT-00048 to MT-00067), as of 2026-12-18. Fixture custody holders are fixture persons; the issuing and receiving hand is Custodian (fixture).",
};

export const BENCH_FIXTURES: Record<BenchPopulation, BenchFixture> = {
  eaf: EAF_FIXTURE,
  motor_t: MT_FIXTURE,
};

// ------------------------------------------------------------------
// State. The fixture's rows stand at load; the surface's acts
// record returns, exits, and proposals beside them, and the
// item histories carry every recorded act in order.
// ------------------------------------------------------------------

export interface ReturnRecord {
  itemId: string;
  condition: string;
  date: string;
  author: string;
}

export interface ExitRecord {
  itemId: string;
  /** The bench basis the item stood under. */
  basis: BenchBasis;
  since: string;
  exitDate: string;
  exitBasis: string;
  /** The dwell closed by the exit, in days. */
  dwellClosed: number;
  author: string;
}

export interface ProposalRecord {
  itemId: string;
  disposition: string;
  date: string;
  author: string;
}

export type HistoryEntry =
  | { kind: "return"; date: string; author: string; text: string }
  | { kind: "bench-exit"; date: string; author: string; text: string }
  | { kind: "disposition-proposal"; date: string; author: string; text: string };

export interface BenchState {
  fixture: BenchFixture;
  /** Custody returns performed on the surface, by item. */
  returns: Record<string, ReturnRecord>;
  /** Bench exits performed on the surface, by item. */
  exits: Record<string, ExitRecord>;
  /** Disposition proposals recorded on the surface, by item. */
  proposals: Record<string, ProposalRecord[]>;
  /** Every recorded act, per item, in the order recorded. */
  history: Record<string, HistoryEntry[]>;
}

export function initialBenchState(fixture: BenchFixture): BenchState {
  return { fixture, returns: {}, exits: {}, proposals: {}, history: {} };
}

export function itemOf(fixture: BenchFixture, itemId: string): BenchItem {
  const item = fixture.items.find((i) => i.itemId === itemId);
  if (!item) throw new Error(`unknown item ${itemId}`);
  return item;
}

export function historyOf(state: BenchState, itemId: string): HistoryEntry[] {
  return state.history[itemId] ?? [];
}

// ------------------------------------------------------------------
// Standings. Dwell is whole days from the bench entry's since
// date to the extract's as-of date.
// ------------------------------------------------------------------

export function dwellDays(since: string, asOf: string): number {
  const a = Date.parse(`${since}T00:00:00Z`);
  const b = Date.parse(`${asOf}T00:00:00Z`);
  return Math.round((b - a) / 86_400_000);
}

export type BenchBasis = "damaged-on-return" | "due-calibration" | "awaiting-parts" | "not-stated";

export const BASIS_LABEL: Record<BenchBasis, string> = {
  "damaged-on-return": "Damaged on return",
  "due-calibration": "Due calibration",
  "awaiting-parts": "Awaiting parts",
  "not-stated": "Basis not stated",
};

/** Basis order on the bench face: the three stated bases in
 * the theme's order, basis-not-stated standing last as its
 * own standing. */
export const BASIS_ORDER: readonly BenchBasis[] = [
  "damaged-on-return",
  "due-calibration",
  "awaiting-parts",
  "not-stated",
];

export interface BenchEntry {
  itemId: string;
  basis: BenchBasis;
  /** The date the item came to stand on the bench. */
  since: string;
  dwell: number;
  /** The bench leg's source row, named on the entry's face. */
  source: string;
  /** The expected return, where the leg states one. */
  expectedBackOn: string | null;
}

function isDamaged(condition: string | null): boolean {
  return condition !== null && /^damaged\b/i.test(condition.trim());
}

/** The item's bench entry as it stands: a custody return in a
 * damaged condition, an open calibration absence, an open
 * AWP hold, or a custody return stating no condition (basis
 * not stated). An exited item stands in no entry; its closed
 * dwell stands in its history. */
export function benchEntryOf(state: BenchState, itemId: string): BenchEntry | null {
  if (state.exits[itemId]) return null;
  const fixture = state.fixture;
  const asOf = fixture.asOf;
  const acted = state.returns[itemId];
  if (acted) {
    if (isDamaged(acted.condition)) {
      return { itemId, basis: "damaged-on-return", since: acted.date, dwell: dwellDays(acted.date, asOf), source: `custody return by ${acted.author}, ${acted.date}`, expectedBackOn: null };
    }
    return null;
  }
  const row = fixture.custody.find((c) => c.itemId === itemId && c.state === "returned");
  if (row && row.returnedOn) {
    if (isDamaged(row.returnCondition)) {
      return { itemId, basis: "damaged-on-return", since: row.returnedOn, dwell: dwellDays(row.returnedOn, asOf), source: `custody row ${row.id}`, expectedBackOn: null };
    }
    if (row.returnCondition === null) {
      return { itemId, basis: "not-stated", since: row.returnedOn, dwell: dwellDays(row.returnedOn, asOf), source: `custody row ${row.id} (return_condition not stated)`, expectedBackOn: null };
    }
    return null;
  }
  const absence = fixture.calibrationAbsences.find((a) => a.itemId === itemId && a.returnedOn === null);
  if (absence) {
    return { itemId, basis: "due-calibration", since: absence.sentOn, dwell: dwellDays(absence.sentOn, asOf), source: `calibration absence ${absence.id}`, expectedBackOn: absence.expectedBackOn };
  }
  const hold = fixture.awpHolds.find((h) => h.itemId === itemId && h.state === "open");
  if (hold) {
    return { itemId, basis: "awaiting-parts", since: hold.openedOn, dwell: dwellDays(hold.openedOn, asOf), source: `AWP hold ${hold.id}`, expectedBackOn: null };
  }
  return null;
}

/** The bench whole: every standing entry grouped by recovery
 * basis, dwell order inside each basis (longest first, item
 * order breaking ties). */
export function benchGroups(state: BenchState): { basis: BenchBasis; entries: BenchEntry[] }[] {
  const groups = BASIS_ORDER.map((basis) => ({ basis, entries: [] as BenchEntry[] }));
  for (const item of state.fixture.items) {
    const entry = benchEntryOf(state, item.itemId);
    if (entry) groups[BASIS_ORDER.indexOf(entry.basis)].entries.push(entry);
  }
  for (const g of groups) {
    g.entries.sort((a, b) => b.dwell - a.dwell || a.itemId.localeCompare(b.itemId));
  }
  return groups;
}

export function benchCount(state: BenchState): number {
  return benchGroups(state).reduce((n, g) => n + g.entries.length, 0);
}

/** The presence line: absent only where a custody row stands
 * out and no return stands recorded; present-available
 * otherwise. The bench line never writes onto this line. */
export type PresenceStanding = "present-available" | "absent";

export function presenceOf(state: BenchState, itemId: string): PresenceStanding {
  if (state.returns[itemId]) return "present-available";
  const row = state.fixture.custody.find((c) => c.itemId === itemId);
  return row && row.state === "out" ? "absent" : "present-available";
}

/** The counted standing: exactly one of the three standings,
 * with basis-not-stated standing as its own standing beside
 * them. A benched item's counted standing is Benched (or Not
 * stated) even where its presence line stands
 * present-available — the two axes stand together. */
export type ItemStanding = "present-available" | "absent" | "benched" | "basis-not-stated";

export const STANDING_LABEL: Record<ItemStanding, string> = {
  "present-available": "Present, available",
  absent: "Absent",
  benched: "Benched",
  "basis-not-stated": "Basis not stated",
};

export function standingOf(state: BenchState, itemId: string): ItemStanding {
  const entry = benchEntryOf(state, itemId);
  if (entry) return entry.basis === "not-stated" ? "basis-not-stated" : "benched";
  return presenceOf(state, itemId);
}

/** Three-state counts over the extract, stated as counts:
 * present-available, absent, benched, and basis-not-stated
 * standing as its own standing. */
export function extractCounts(state: BenchState): Record<ItemStanding, number> {
  const counts: Record<ItemStanding, number> = {
    "present-available": 0,
    absent: 0,
    benched: 0,
    "basis-not-stated": 0,
  };
  for (const item of state.fixture.items) counts[standingOf(state, item.itemId)]++;
  return counts;
}

// ------------------------------------------------------------------
// The priced kit's two reads. The unadjusted read counts
// presence only; the bench-adjusted read counts the standing.
// The difference falls exactly on the bench-standing lines;
// the adjustment inputs are the bench entries themselves,
// named by ADJUSTMENT_INPUTS on the face.
// ------------------------------------------------------------------

export const ADJUSTMENT_INPUTS =
  "Adjustment inputs: the bench entries standing on the kit's lines — custody returns in a damaged condition, open calibration absences, open AWP holds, and custody returns stating no condition (basis not stated) — as the bench groups state them.";

export interface KitRead {
  available: number;
  absent: number;
  benched: number;
  notStated: number;
}

export function unadjustedKitRead(state: BenchState): KitRead {
  const read: KitRead = { available: 0, absent: 0, benched: 0, notStated: 0 };
  for (const id of state.fixture.kit.memberIds) {
    if (presenceOf(state, id) === "absent") read.absent++;
    else read.available++;
  }
  return read;
}

export function adjustedKitRead(state: BenchState): KitRead {
  const read: KitRead = { available: 0, absent: 0, benched: 0, notStated: 0 };
  for (const id of state.fixture.kit.memberIds) {
    const standing = standingOf(state, id);
    if (standing === "present-available") read.available++;
    else if (standing === "absent") read.absent++;
    else if (standing === "benched") read.benched++;
    else read.notStated++;
  }
  return read;
}

/** The kit lines on which the two reads differ: exactly the
 * kit's bench-standing lines, basis-not-stated included. */
export function kitDifferenceLines(state: BenchState): string[] {
  return state.fixture.kit.memberIds.filter((id) => benchEntryOf(state, id) !== null);
}

// ------------------------------------------------------------------
// Acts. Every act is a pure transition by the Custodian; a
// non-Custodian is refused. The port persists the resulting
// state through persistBench below.
// ------------------------------------------------------------------

export interface ActResult {
  state: BenchState;
  refusal: string | null;
}

function refusal(state: BenchState, ground: string): ActResult {
  return { state, refusal: ground };
}

function withHistory(state: BenchState, entry: HistoryEntry & { itemId: string }): BenchState {
  const { itemId, ...rest } = entry;
  return {
    ...state,
    history: { ...state.history, [itemId]: [...(state.history[itemId] ?? []), rest] },
  };
}

/** Weighted interaction 1: a custody return. The return lands
 * in the same act on both axes: the presence line stands
 * present-available, and where the returned condition is
 * damaged the bench line stands Benched (Damaged on return,
 * since the act date, dwell 0). A serviceable return restores
 * present-available and stands in no bench entry. */
export function returnItem(
  state: BenchState,
  itemId: string,
  condition: string,
  actor: string,
): ActResult {
  if (actor !== CUSTODIAN) {
    return refusal(state, `A custody return stands for the ${CUSTODIAN}; ${actor} holds no return act on the bench`);
  }
  if (!state.fixture.items.some((i) => i.itemId === itemId)) {
    return refusal(state, `${itemId} stands in no extract for this population`);
  }
  if (presenceOf(state, itemId) !== "absent") {
    return refusal(state, `${itemId} does not stand absent; no custody return stands open for it`);
  }
  const date = state.fixture.asOf;
  const record: ReturnRecord = { itemId, condition, date, author: actor };
  let next: BenchState = { ...state, returns: { ...state.returns, [itemId]: record } };
  next = withHistory(next, {
    itemId,
    kind: "return",
    date,
    author: actor,
    text: isDamaged(condition)
      ? `Returned ${date} by ${actor} in condition "${condition}": present-available on the presence line and Benched (Damaged on return, since ${date}, dwell 0) on the bench line, in the same act.`
      : `Returned ${date} by ${actor} in condition "${condition}": present-available restored.`,
  });
  return { state: next, refusal: null };
}

/** Weighted interaction 3: a bench exit on a stated basis.
 * The exit closes the item's dwell into its history — since
 * date, exit date, dwell closed, act and author named — and
 * the item stands in no bench entry from the act on. The
 * exit is a recorded overlay act (D2); it performs no
 * lifecycle act (CB-SF6). */
export function exitBench(
  state: BenchState,
  itemId: string,
  exitBasis: string,
  actor: string,
): ActResult {
  if (actor !== CUSTODIAN) {
    return refusal(state, `A bench exit stands for the ${CUSTODIAN}; ${actor} holds no exit act on the bench`);
  }
  const entry = benchEntryOf(state, itemId);
  if (!entry) {
    return refusal(state, `${itemId} does not stand on the bench; no exit stands for it`);
  }
  if (!exitBasis.trim()) {
    return refusal(state, "A bench exit stands on a stated basis; no basis was stated");
  }
  const date = state.fixture.asOf;
  const record: ExitRecord = {
    itemId,
    basis: entry.basis,
    since: entry.since,
    exitDate: date,
    exitBasis: exitBasis.trim(),
    dwellClosed: entry.dwell,
    author: actor,
  };
  let next: BenchState = { ...state, exits: { ...state.exits, [itemId]: record } };
  next = withHistory(next, {
    itemId,
    kind: "bench-exit",
    date,
    author: actor,
    text: `Bench exit ${date} by ${actor} on basis ${record.exitBasis}: on bench since ${entry.since} (${BASIS_LABEL[entry.basis]}), dwell closed at ${entry.dwell} days.`,
  });
  return { state: next, refusal: null };
}

/** The disposition proposal: a decision recorded in the
 * item's history naming a disposition. It performs no
 * lifecycle act — the item's standings do not move — and
 * CB-SF6 stands stated on the proposal's face. */
export function proposeDisposition(
  state: BenchState,
  itemId: string,
  disposition: string,
  actor: string,
): ActResult {
  if (actor !== CUSTODIAN) {
    return refusal(state, `A disposition proposal stands for the ${CUSTODIAN}; ${actor} holds no proposal act on the bench`);
  }
  if (!state.fixture.items.some((i) => i.itemId === itemId)) {
    return refusal(state, `${itemId} stands in no extract for this population`);
  }
  if (!disposition.trim()) {
    return refusal(state, "A disposition proposal names a disposition; none was named");
  }
  const date = state.fixture.asOf;
  const record: ProposalRecord = { itemId, disposition: disposition.trim(), date, author: actor };
  let next: BenchState = {
    ...state,
    proposals: { ...state.proposals, [itemId]: [...(state.proposals[itemId] ?? []), record] },
  };
  next = withHistory(next, {
    itemId,
    kind: "disposition-proposal",
    date,
    author: actor,
    text: `Disposition proposal recorded ${date} by ${actor}: ${record.disposition}. A recorded decision only; no lifecycle act is performed (CB-SF6).`,
  });
  return { state: next, refusal: null };
}

// ------------------------------------------------------------------
// Persistence: the sanctioned write path only.
// ------------------------------------------------------------------

export function benchWriteDescriptor(): RecordWrite {
  return {
    act: "bench record",
    target: "storage-adapter",
    storeName: "eaf-adapter-storage-v1",
    carriesRecord: true,
  };
}

export interface BenchSnapshotState {
  population: BenchPopulation;
  returns: Record<string, ReturnRecord>;
  exits: Record<string, ExitRecord>;
  proposals: Record<string, ProposalRecord[]>;
  history: Record<string, HistoryEntry[]>;
}

export function benchSnapshotOf(state: BenchState): BenchSnapshotState {
  return {
    population: state.fixture.population,
    returns: state.returns,
    exits: state.exits,
    proposals: state.proposals,
    history: state.history,
  };
}

/** Restore a state from a persisted snapshot over the
 * population's fixture, so standings persist across the
 * save/read-back with no silent reset. */
export function benchStateFromSnapshot(fixture: BenchFixture, snap: BenchSnapshotState): BenchState {
  return {
    fixture,
    returns: snap.returns ?? {},
    exits: snap.exits ?? {},
    proposals: snap.proposals ?? {},
    history: snap.history ?? {},
  };
}

/**
 * The bench surface's only write: the bench record (returns,
 * exits, proposals, histories) saved as a snapshot through
 * the persistence contract's sanctioned path, in the
 * population's MOS namespace, keyed bench-<population>. A
 * snapshot from another namespace is refused by the
 * contract, as the trace harness proves at adapter level.
 */
export async function persistBench(
  adapter: StorageAdapter,
  state: BenchState,
): Promise<StorageSaveResult> {
  const verdict = checkRecordWrite(benchWriteDescriptor());
  if (!verdict.ok) {
    return {
      ok: false,
      baseHash: `bench-population:${state.fixture.population}`,
      message: verdict.violations.join("; "),
    };
  }
  return saveThroughAdapter<BenchSnapshotState>(
    adapter,
    {
      mosId: state.fixture.mosId,
      baseHash: `bench-population:${state.fixture.population}`,
      updatedAt: new Date().toISOString(),
      state: benchSnapshotOf(state),
    },
    `bench-${state.fixture.population}`,
  );
}
